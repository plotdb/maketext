
# 正在編輯的效果實際使用的字型 ( font.ls: 使用者選的字型, 或效果自己的預設字型 ).
# 文字轉成 path 時用它的 opentype 字形外框,
# 介面同舊版用的 text-to-svg: getD(text, {fontSize}) 以 (0, 0) 為 baseline 起點
load-font = ->
  mt-font.of(editor.effects.type).then (f) -> f.getotf!
  .then (otf) ->
    # 多行: 每行水平置中, 以 mt-text-style.line-height ( util.ls ) 往下排. 整段的位置之後再對齊到 text 的外框
    # spacing: 字距 ( px, 同 css letter-spacing ). 不為 0 時逐字排 ( 含 kerning )
    getD: (lines, {fontSize, spacing = 0}) ->
      lines.map (line, i) ->
        y = i * fontSize * mt-text-style.line-height
        if !spacing =>
          x = -otf.getAdvanceWidth(line, fontSize) / 2
          return otf.getPath(line, x, y, fontSize).toPathData!
        scale = fontSize / otf.unitsPerEm
        glyphs = otf.stringToGlyphs line
        pos = []
        x = 0
        for g, j in glyphs
          if j > 0 => x += spacing + otf.getKerningValue(glyphs[j - 1], g) * scale
          pos.push x
          x += (g.advanceWidth or 0) * scale
        glyphs.map((g, j) -> g.getPath(pos[j] - x / 2, y, fontSize).toPathData!).join ' '
      .join ' '

window.convert = do
  # fit: {width, height}, 匯出範圍以原本的中心改成這個大小 ( 多張圖統一大小, 見 frames )
  prepare: (fit) -> new Promise (res, rej) ->
    # 匯出範圍與倍率 ( layout.ls ): 文字外框加 padding, 拖曳的位移在範圍內移動文字
    live = document.querySelector '#cooltext svg'
    box = mt-frame.box(live) or {x: 0, y: 0, width: 500, height: 150}
    if fit and !mt-frame.size! => box = {x: box.x + (box.width - fit.width) / 2, y: box.y + (box.height - fit.height) / 2} <<< fit{width, height}
    scale = +mt-frame.opt.scale or 1
    svg = live.cloneNode true
    # 效果裡的 xlink:href 要有 namespace 宣告, 序列化後才是合法的 svg
    svg.setAttributeNS \http://www.w3.org/2000/xmlns/, \xmlns:xlink, \http://www.w3.org/1999/xlink
    if (n = svg.querySelector \.mt-crop) => n.remove!
    # 圖樣填色: 預覽換格用的是解碼後的單格, 匯出放回原本的 gif ( svg 內嵌; 點陣格式取第一格 )
    if mt-pattern.cur and (n = svg.querySelector 'pattern image') => n.setAttribute \href, mt-pattern.cur.url
    svg-width = document.querySelector '#cooltext' .getBoundingClientRect!width

    svg.setAttribute \width, "#{svg-width}px"
    svg.setAttribute \height, \170px
    feImages = Array.from( svg.querySelectorAll \feImage )
      .map (d,i) ->
        href = d.getAttributeNS(\http://www.w3.org/1999/xlink, \href) or d.getAttribute(\href)
        ret = /^(data:image\/svg\+xml[^,]*?),([^]+)$/gm.exec(href)
        if ret and !/base64/.exec(ret.1) =>
          href = "#{ret.1};base64,#{btoa(ret.2)}"
          d.setAttributeNS \http://www.w3.org/1999/xlink, \href, href

    style = document.createElement("style")
    style.textContent = """
    text {
      font-size: 64px;
      font-family: Arial Black;
      dominant-baseline: central;
      text-anchor: middle;
    }
    """
    svg.appendChild(style)
    node = document.querySelector('#svg-work-area')
    if !node =>
      node = document.createElement("div")
      node.setAttribute(\id, 'svg-work-area')
      document.body.appendChild(node)
    node.appendChild(svg)

    # 圖樣填色 ( pattern.ls ) 的 gif 轉成 data url, 匯出的 svg 才帶得走
    ([tts]) <- Promise.all([load-font!, inline-images(svg)]).then _
    (text, i) <~ Array.from(svg.querySelectorAll(\text)).map _
    #text = svg.querySelector('text')

    textbox = text.getBBox!

    fontSize = getComputedStyle(text).fontSize
    fontSize = +(/(\d+)/.exec(fontSize) or [0,64]).1
    lines = mt-text-lines text
    text-value = lines.join(' ').trim! or 'Hello World'
    spacing = parseFloat(getComputedStyle(text).letterSpacing) or 0
    d = tts.getD lines, {fontSize, spacing}
    g1 = document.createElementNS("http://www.w3.org/2000/svg", "g")
    g2 = document.createElementNS("http://www.w3.org/2000/svg", "g")
    path = document.createElementNS("http://www.w3.org/2000/svg", "path")
    parent = text.parentNode
    path.setAttribute \d, d
    # text 上的外觀屬性搬到 path ( 例: 透明度 / 虛線 / 遮罩 ), 位移放在外層的 g1
    for name in <[fill fill-opacity stroke stroke-width stroke-opacity stroke-dasharray stroke-linejoin paint-order mask]> =>
      if text.getAttribute(name) => path.setAttribute name, that
    parent.insertBefore(g1, text)
    # put path in two g, one for filter, one for transform.
    # this can fix some issue in firefox / safari when using feImage
    g1.appendChild(g2)
    g2.appendChild(path)
    if text.getAttribute(\filter) => g1.setAttribute \filter, that
    if text.getAttribute(\transform) => g1.setAttribute \transform, that
    parent.removeChild(text)
    pbox = path.getBBox!

    x = -path.getBBox!width * 0.5 - path.getBBox!x + textbox.width * 0.5 + textbox.x
    # 字形外框的中心對齊 text 外框的中心 ( 多行時字形不只在基線上方, 不能假設 pbox.y = -高度 )
    y = -path.getBBox!height * 0.5 - path.getBBox!y + textbox.height * 0.5 + textbox.y

    g2.setAttribute("transform", "translate(#x, #y)")
    # 固定尺寸 ( layout.ls 的 size ) 時就是該尺寸, 否則依範圍乘上倍率
    [width, height] = if mt-frame.size! => [that.w, that.h] else [box.width, box.height].map -> Math.round(it * scale)
    svg.setAttribute \viewBox, [box.x, box.y, box.width, box.height].join(' ')
    svg.setAttribute \preserveAspectRatio, \xMidYMid
    svg.setAttribute \width, "#{width}px"
    svg.setAttribute \height, "#{height}px"
    res {svg, text: text-value, width, height}

  download: (option = {}) ->
    busy null
    $(\#download).modal \show

    if option.blob => blob = that
    else if option.content => blob = new Blob [option.content], {type: option.type}
    else null
    url = URL.createObjectURL blob
    # 影片以 <video> 預覽 ( 對話框裡 img 與 video 擇一顯示 )
    img = document.querySelector('#download img')
    video = document.querySelector('#download video')
    img.classList.toggle \d-none, !!option.video
    video.classList.toggle \d-none, !option.video
    if option.video => video.src = url else
      video.removeAttribute \src
      # 沒有預覽的檔案 ( 例: 多張圖的 zip ) 以第一張當預覽
      img.setAttribute \src, (option.preview or url)
    filename = "#{option.name or 'output'}.#{option.postfix or 'png'}"
    document.querySelector('#download .mt-download-save')
      ..setAttribute \href, url
      ..setAttribute \download, filename
    # 複製 / 分享用的檔案. 檔名去掉路徑不允許的字元 ( 文字可能有 / 或換行 )
    @_file = {blob, type: blob.type or option.type, name: filename.replace(/[\\\/:*?"<>|\r\n]+/g, ' ').trim! or "output.png"}
    root = document.querySelector \#download
    root.querySelector(\.mt-download-copy).classList.toggle \d-none, !can-copy(@_file.type)
    root.querySelector(\.mt-download-share).classList.toggle \d-none, !can-share(@_file)
    maketext.editor.fire \image.ready, {url} <<< option{name, type, dataurl}

  # 複製圖片到剪貼簿 ( 下載對話框 ). 剪貼簿普遍只收 png, 其它格式不顯示這個按鈕 ( can-copy )
  copy: ->
    if !(f = @_file) => return
    mt-track \copy_image, {effect: editor.effects.type, type: f.type}
    btn = document.querySelector '#download .mt-download-copy'
    navigator.clipboard.write [new ClipboardItem {"#{f.type}": f.blob}]
      .then ->
        btn.classList.add \tip-on
        setTimeout (-> btn.classList.remove \tip-on), 1200
      .catch (e) -> console.warn "[maketext] copy:", e
  # 以系統的分享選單分享檔案 ( 手機: 直接傳到 IG / LINE / Discord 等 ). 使用者取消時不算錯誤
  share: ->
    if !(f = @_file) => return
    mt-track \share_image, {effect: editor.effects.type, type: f.type}
    navigator.share {files: [to-file f]}
      .catch (e) -> if e and e.name != \AbortError => console.warn "[maketext] share:", e

  svg: ->
    mt-track \download, {format: \svg, effect: editor.effects.type}
    local = {}
    @prepare!
      .then (ret = {}) ~>
        local <<< ret{svg, text, width, height}
        smiltool.svg-to-dataurl """<?xml version="1.0" encoding="utf-8"?>#{local.svg.outerHTML}"""
      .then ~>
        @download {
          dataurl: it
          name: local.text, content: local.svg.outerHTML,
          type: 'image/svg+xml', postfix: \svg
        } <<< local{width, height}
  # svg 原始碼 ( effect.yaml 有 code: true 的效果, 例: font to svg ): 同下載的 svg, 顯示在對話框裡可複製
  code: ->
    mt-track \download, {format: \code, effect: editor.effects.type}
    root = document.querySelector \#svg-code-panel
    @_code-ldcv = @_code-ldcv or new ldcover root: root
    textarea = root.querySelector \textarea
    textarea.value = ''
    @_code-ldcv.toggle true
    @prepare!then ({svg}) ->
      # 轉成 path 後不需要給 text 用的樣式
      Array.from(svg.querySelectorAll \style).map -> it.remove!
      textarea.value = svg.outerHTML
      svg.remove!
  code-copy: ->
    root = document.querySelector \#svg-code-panel
    textarea = root.querySelector \textarea
    p = if navigator.clipboard => navigator.clipboard.writeText(textarea.value) else
      textarea.select!
      Promise.resolve document.execCommand(\copy)
    p.then ->
      btn = root.querySelector \.mt-svg-code-copy
      btn.classList.add \tip-on
      setTimeout (-> btn.classList.remove \tip-on), 1200
  # 點陣格式 ( 下載按鈕旁的下拉選單, src/pug/modules/mt/editor.pug ). API 使用者會用到 png ( 見 index.ls 的說明 )
  png: -> @raster \png
  raster: (format = \png) ->
    if !(fmt = RASTER[format]) => return
    # 有圖樣填色時, gif / webp 輸出動態的 ( 瀏覽器能逐格解碼 gif 時 )
    if format in <[gif webp]> and mt-pattern.cur and window.ImageDecoder => return @animated format
    mt-track \download, {format, effect: editor.effects.type}
    local = {}
    @prepare!
      .then ({svg, text, width, height}) ->
        local <<< {text, width, height}
        smiltool.svg-to-dataurl svg.outerHTML
      .then (url) -> new Promise (res, rej) ->
        img = new Image!
        img.onload = -> res img
        img.onerror = rej
        img.src = url
      .then (img) ->
        canvas = document.createElement \canvas
        canvas <<< local{width, height}
        ctx = canvas.getContext \2d
        # 沒有透明的格式先鋪上 editor 的背景色 ( gif 只有全透明 / 不透明, 半透明的光暈會有鋸齒, 也鋪底 )
        if fmt.opaque =>
          ctx.fillStyle = background-color!
          ctx.fillRect 0, 0, local.width, local.height
        ctx.drawImage img, 0, 0, local.width, local.height
        if format == \gif => return gif-blob(ctx, local.width, local.height)
        new Promise (res) -> canvas.toBlob res, fmt.type, 0.92
      .then (blob) -> blob-to-dataurl(blob).then (dataurl) -> {blob, dataurl}
      .then ({blob, dataurl}) ~>
        @download {
          dataurl, blob, name: local.text, postfix: fmt.ext, type: fmt.type
        } <<< local{width, height}

  # 影片 ( 下載選單的 mp4 / webm, 只在有圖樣填色時出現 )
  video: (format) -> if mt-pattern.cur => @animated format
  # 動態格式: 圖樣的 gif 逐格解碼, 每一格換進 svg 的 <pattern> 再 render 成一格, 交給各格式的 sink 編碼.
  # gif ( gifenc ) / webp ( 每格以 canvas 編成 webp 再組成動態 webp ) / mp4, webm ( WebCodecs, mediabunny )
  animated: (format) ->
    mt-track \download, {format, effect: editor.effects.type, animated: true}
    fmt = ANIMATED[format]
    progress = busy
    $(\#download).modal \show
    document.querySelector('#download img').removeAttribute \src
    progress "rendering ...", 0
    local = {}
    Promise.all [@prepare!, decode-frames(mt-pattern.cur.url)]
      .then ([{svg, text, width, height}, frames]) ->
        # h.264 / vp9 的尺寸要是偶數
        if fmt.video => [width, height] = [width, height].map -> Math.ceil(it / 2) * 2
        local <<< {text, width, height}
        # 影片不會自己循環播放, 重複到至少 3 秒
        if fmt.video =>
          total = frames.reduce ((a, f) -> a + f.delay), 0
          frames = [0 til Math.max(1, Math.ceil(3000 / total))].reduce ((a) -> a ++ frames), []
        canvas = document.createElement \canvas
        canvas <<< {width, height}
        ctx = canvas.getContext \2d
        bk = background-color!
        image = svg.querySelector "pattern image"
        fmt.sink(width, height).then (sink) ->
          render = (i) ->
            if i >= frames.length => return
            progress "rendering frame #{i + 1} / #{frames.length} ...", i / frames.length * 0.9
            image.setAttribute \href, frames[i].url
            smiltool.svg-to-dataurl svg.outerHTML
              .then (url) -> load-image url
              .then (img) ->
                ctx.clearRect 0, 0, width, height
                if fmt.opaque =>
                  ctx.fillStyle = bk
                  ctx.fillRect 0, 0, width, height
                ctx.drawImage img, 0, 0, width, height
                sink.add canvas, frames[i].delay
              .then -> render i + 1
          render(0).then ->
            progress "encoding ...", 0.95
            sink.finish!
      .then (blob) ->
        if !blob => return Promise.reject new Error "#format is not supported by this browser"
        if fmt.video => return {blob, dataurl: null}
        blob-to-dataurl(blob).then (dataurl) -> {blob, dataurl}
      .then ({blob, dataurl}) ~>
        busy null
        @download {dataurl, blob, name: local.text, postfix: fmt.ext, type: fmt.type, video: fmt.video} <<< local{width, height}
      .catch (e) ->
        console.warn "[maketext] #format:", e
        busy "failed to render the animated #{format.toUpperCase!}: #{e.message or e}", 1, true

  # 多張圖 ( frames.ls ): 逐張切換到編輯中再 render. zip: 各張的 png; gif / mp4 / webm: 每張 interval 毫秒, 循環播放.
  # 依文字大小 ( 非固定尺寸 ) 時各張的範圍不同: 先逐張量出範圍, 再都以最大的範圍 ( 各自的中心 ) 畫, 每張一樣大,
  # 背景也是效果自己畫的 ( 不必補色 ). 有圖樣填色時, 動態格式的每一張在顯示的時間內圖樣照常動 ( zip 取第一格 )
  frames: (format) ->
    fmt = if format == \zip => {type: 'application/zip', ext: \zip} else ANIMATED[format]
    if !fmt => return
    list = mt-frames.all!
    back = mt-frames.idx
    # 逐張切換時不要更新縮圖 ( frames.ls 的 touch )
    mt-frames.busy = true
    delay = +mt-frame.opt.interval or 1000
    mt-track \download, {format, effect: editor.effects.type, frames: list.length}
    progress = busy
    $(\#download).modal \show
    document.querySelector('#download img').removeAttribute \src
    shots = []
    fit = null
    measure = (i, acc) ->
      if mt-frame.size! => return null
      if i >= list.length => return acc
      progress "measuring frame #{i + 1} / #{list.length} ...", i / list.length * 0.1
      mt-frames.show(i).then ->
        b = mt-frame.box! or {width: 0, height: 0}
        measure i + 1, {width: Math.max(acc.width, b.width), height: Math.max(acc.height, b.height)}
    step = (i) ~>
      if i >= list.length => return
      progress "rendering frame #{i + 1} / #{list.length} ...", 0.1 + i / list.length * 0.5
      mt-frames.show i
        .then ~> @prepare fit
        .then ({svg, text, width, height}) ->
          bk = background-of!
          image = svg.querySelector 'pattern image'
          # 圖樣填色 ( 動態格式 ): 這一張顯示的時間內照圖樣 gif 的節奏換格 ( 最多 50 格 ); 否則一格
          pat = if format != \zip and image and mt-pattern.cur and window.ImageDecoder => mt-pattern.cur.url else null
          (if pat => (pattern-frames[pat] or (pattern-frames[pat] = decode-frames(pat))) else Promise.resolve(null))
            .catch -> null
            .then (pf) ->
              subs = []
              if pf and pf.length > 1 =>
                t = 0
                while t < delay and subs.length < 50
                  f = pf[subs.length % pf.length]
                  subs.push [f.url, Math.min(f.delay, delay - t)]
                  t += f.delay
              else subs.push [null, delay]
              render = (k) ->
                if k >= subs.length => return
                if subs[k].0 => image.setAttribute \href, subs[k].0
                smiltool.svg-to-dataurl svg.outerHTML
                  .then (url) -> load-image url
                  .then (img) ->
                    canvas = document.createElement \canvas
                    canvas <<< {width, height}
                    canvas.getContext(\2d).drawImage img, 0, 0, width, height
                    shots.push {canvas, text, width, height, bk, delay: subs[k].1, frame: i}
                    render k + 1
              render 0
            .then -> svg.remove!
        .then -> step i + 1
    name = ''
    Promise.resolve!
      .then -> measure 0, {width: 0, height: 0}
      .then (f) -> fit := (if f and f.width and f.height => f else null); step 0
      # 回到原本編輯的那一張 ( 失敗時也是 )
      .then (-> mt-frames.show back), (e) -> mt-frames.show(back).then -> Promise.reject e
      .finally -> mt-frames.busy = false
      .then ->
        name := safe-name shots.0.text
        if format == \zip =>
          return Promise.all(shots.map (s, i) ->
            new Promise (res) -> s.canvas.toBlob res, 'image/png'
              .then (b) -> b.arrayBuffer!
              .then (buf) -> {name: "#name-#{i + 1}.png", data: new Uint8Array(buf), blob: new Blob([buf], {type: 'image/png'})}
          ).then (files) ->
            {blob: zip-blob(files), preview: URL.createObjectURL(files.0.blob), width: shots.0.width, height: shots.0.height}
        [w, h] = [Math.max(...shots.map (.width)), Math.max(...shots.map (.height))]
        # h.264 / vp9 的尺寸要是偶數
        if fmt.video => [w, h] = [w, h].map -> Math.ceil(it / 2) * 2
        seq = shots
        # 影片不會自己循環播放, 重複到至少 3 秒
        if fmt.video =>
          total = shots.reduce ((a, s) -> a + s.delay), 0
          seq = [0 til Math.max(1, Math.ceil(3000 / total))].reduce ((a) -> a ++ shots), []
        canvas = document.createElement \canvas
        canvas <<< {width: w, height: h}
        ctx = canvas.getContext \2d
        fmt.sink(w, h).then (sink) ->
          add = (i) ->
            if i >= seq.length => return
            s = seq[i]
            ctx.clearRect 0, 0, w, h
            if s.bk or fmt.opaque =>
              ctx.fillStyle = s.bk or '#fff'
              ctx.fillRect 0, 0, w, h
            ctx.drawImage s.canvas, Math.round((w - s.width) / 2), Math.round((h - s.height) / 2)
            progress "encoding frame #{i + 1} / #{seq.length} ...", 0.6 + i / seq.length * 0.35
            Promise.resolve(sink.add canvas, s.delay).then -> add i + 1
          add(0)
            .then ->
              progress "encoding ...", 0.97
              sink.finish!
            .then (blob) ->
              if !blob => return Promise.reject new Error "#format is not supported by this browser"
              {blob, width: w, height: h}
      .then (ret) ->
        if fmt.video or format == \zip => return ret
        blob-to-dataurl(ret.blob).then (dataurl) -> ret <<< {dataurl}
      .then (ret) ~>
        busy null
        @download {name, postfix: fmt.ext, type: fmt.type, video: fmt.video} <<< ret{blob, dataurl, preview, width, height}
      .catch (e) ->
        console.warn "[maketext] frames #format:", e
        busy "failed to render the frames: #{e.message or e}", 1, true

# 檔名去掉路徑不允許的字元 ( 文字可能有 / 或換行 )
safe-name = (s) -> "#s".replace(/[\\\/:*?"<>|\r\n]+/g, ' ').trim!substring(0, 40).trim! or \output

# 多張圖 ( frames.ls ) 的 png 打包: 不壓縮 ( png 本身已壓縮 ) 的 zip. 格式見 APPNOTE.TXT
crc-table = null
crc32 = (d) ->
  if !crc-table =>
    crc-table := [0 til 256].map (n) ->
      c = n
      for k from 0 til 8 => c = if c .&. 1 => 0xEDB88320 .^. (c .>>>. 1) else c .>>>. 1
      c
  c = -1
  for i from 0 til d.length => c = crc-table[(c .^. d[i]) .&. 255] .^. (c .>>>. 8)
  (c .^. -1) .>>>. 0
zip-blob = (files) ->
  u16 = (v) -> [v .&. 255, (v .>>>. 8) .&. 255]
  u32 = (v) -> [v .&. 255, (v .>>>. 8) .&. 255, (v .>>>. 16) .&. 255, (v .>>>. 24) .&. 255]
  [parts, central, offset, cd-size] = [[], [], 0, 0]
  for f in files
    name = new TextEncoder!encode f.name
    [crc, size] = [crc32(f.data), f.data.length]
    # version 2.0, flag 0x0800 ( 檔名是 utf-8 ), 不壓縮, 時間 0 / 日期 1980-01-01
    common = u16(0x0800) ++ u16(0) ++ u16(0) ++ u16(0x21) ++ u32(crc) ++ u32(size) ++ u32(size) ++ u16(name.length) ++ u16(0)
    head = new Uint8Array([0x50, 0x4b, 0x03, 0x04] ++ u16(20) ++ common)
    cd = new Uint8Array([0x50, 0x4b, 0x01, 0x02] ++ u16(20) ++ u16(20) ++ common ++ u16(0) ++ u16(0) ++ u16(0) ++ u32(0) ++ u32(offset))
    parts.push head, name, f.data
    central.push cd, name
    offset += head.length + name.length + size
    cd-size += cd.length + name.length
  n = files.length
  end = new Uint8Array([0x50, 0x4b, 0x05, 0x06] ++ u16(0) ++ u16(0) ++ u16(n) ++ u16(n) ++ u32(cd-size) ++ u32(offset) ++ u16(0))
  new Blob parts ++ central ++ [end], {type: 'application/zip'}

# 產生中 ( 動態格式 / 多張圖 ): 下載對話框顯示進度條與目前的步驟, 結果與下載按鈕先藏起來 ( css: #download .card.busy ).
# text 為 null 時結束; failed: 進度條變紅, 留著訊息
busy = (text, ratio = 0, failed) ->
  root = document.querySelector '#download .card'
  root.classList.toggle \busy, text?
  if !text? => return
  bar = root.querySelector \.progress-bar
  bar.style.width = "#{Math.round(ratio * 100)}%"
  bar.classList.toggle \bg-danger, !!failed
  bar.classList.toggle \progress-bar-animated, !failed
  root.querySelector(\.mt-download-progress-text).textContent = text

to-file = (f) -> new File [f.blob], f.name, {type: f.type}
can-copy = (type) -> !!(navigator.clipboard and navigator.clipboard.write and window.ClipboardItem) and type == 'image/png'
can-share = (f) ->
  if !(navigator.share and navigator.canShare) => return false
  try navigator.canShare {files: [to-file f]} catch e => false

RASTER =
  png: {type: 'image/png', ext: \png}
  jpg: {type: 'image/jpeg', ext: \jpg, opaque: true}
  webp: {type: 'image/webp', ext: \webp}
  gif: {type: 'image/gif', ext: \gif, opaque: true}

# 匯出時的底色: editor 設定的背景, 沒有 ( 透明 ) 時用白色
background-color = -> background-of! or '#fff'
# editor 設定的背景, 透明時為 null
background-of = ->
  c = getComputedStyle(document.querySelector '#cooltext svg').backgroundColor
  if !c or c == \transparent or /rgba\(.*,\s*0\)$/.exec(c) => null else c

blob-to-dataurl = (blob) -> new Promise (res, rej) ->
  fr = new FileReader!
  fr.onload = -> res fr.result
  fr.onerror = rej
  fr.readAsDataURL blob

# gif 以 gifenc 編碼. 只有選 gif 時才載入 ( esm, 以 dynamic import 載入 )
gifenc = null
gifenc-load = ->
  gifenc := gifenc or (new Function('u', 'return import(u)'))('/assets/lib/gifenc/main/gifenc.esm.js')
# 靜態 gif
gif-blob = (ctx, w, h) ->
  gifenc-load!then ({GIFEncoder, quantize, applyPalette}) ->
    {data} = ctx.getImageData 0, 0, w, h
    palette = quantize data, 256
    enc = GIFEncoder!
    enc.writeFrame applyPalette(data, palette), w, h, {palette}
    enc.finish!
    new Blob [enc.bytes!], {type: 'image/gif'}

# 瀏覽器不支援輸出 webp ( 例: Safari, toBlob 會改給 png ) 時不提供這個選項
if !/^data:image\/webp/.exec(document.createElement(\canvas).toDataURL 'image/webp') =>
  document.addEventListener \DOMContentLoaded, ->
    Array.from(document.querySelectorAll '#editor-download-btn [data-type=webp]').map -> it.remove!

load-image = (url) -> new Promise (res, rej) ->
  img = new Image!
  img.onload = -> res img
  img.onerror = rej
  img.src = url

# svg 內 <image> 的外部網址 ( 圖樣的 gif ) 換成 data url
dataurl-cache = {}
inline-images = (svg) ->
  Promise.all(Array.from(svg.querySelectorAll \image).map (img) ->
    href = img.getAttributeNS(\http://www.w3.org/1999/xlink, \href) or img.getAttribute(\href)
    if !href or /^data:/.exec(href) => return
    (dataurl-cache[href] or (dataurl-cache[href] = fetch(href).then(-> it.blob!).then(blob-to-dataurl)))
      .then (url) ->
        if img.hasAttribute(\href) => img.setAttribute \href, url
        else img.setAttributeNS \http://www.w3.org/1999/xlink, \href, url
  )

# 多張圖匯出時解碼過的圖樣 ( convert.frames ), 依網址
pattern-frames = {}
# 動態 gif ( 或其它圖片 ) 逐格解碼成 png data url 與每格的時間 ( ms ). 最多 60 格
decode-frames = (url) ->
  # 整個檔案讀完再解碼: 給 stream 的話 frameCount 會是當下已收到的格數
  fetch(url).then (r) -> r.blob!
  .then (blob) -> blob.arrayBuffer!then (data) -> {data, type: blob.type or 'image/gif'}
  .then ({data, type}) ->
    dec = new ImageDecoder {data, type}
    Promise.all([dec.tracks.ready, dec.completed]).then ->
      count = Math.min(60, dec.tracks.selectedTrack.frameCount or 1)
      canvas = document.createElement \canvas
      frames = []
      step = (i) ->
        if i >= count => return frames
        dec.decode({frameIndex: i}).then ({image}) ->
          canvas <<< {width: image.displayWidth, height: image.displayHeight}
          canvas.getContext(\2d).drawImage image, 0, 0
          frames.push {url: canvas.toDataURL!, delay: Math.max(20, Math.round((image.duration or 100000) / 1000))}
          image.close!
          step i + 1
      step 0

# 各動態格式的編碼 ( sink ): add(canvas, delay ms), finish() -> blob
ANIMATED =
  gif:
    type: 'image/gif', ext: \gif, opaque: true
    sink: (w, h) -> gifenc-load!then ({GIFEncoder, quantize, applyPalette}) ->
      enc = GIFEncoder!
      add: (canvas, delay) ->
        {data} = canvas.getContext(\2d).getImageData 0, 0, w, h
        palette = quantize data, 256
        enc.writeFrame applyPalette(data, palette), w, h, {palette, delay}
      finish: -> enc.finish!; new Blob [enc.bytes!], {type: 'image/gif'}
  webp:
    type: 'image/webp', ext: \webp
    sink: (w, h) -> Promise.resolve do
      frames: []
      add: (canvas, delay) ->
        new Promise (res) -> canvas.toBlob res, 'image/webp', 0.9
          .then (b) -> b.arrayBuffer!
          .then (buf) ~> @frames.push {data: new Uint8Array(buf), delay}
      finish: -> webp-animate @frames, w, h
  mp4: {type: 'video/mp4', ext: \mp4, video: true, opaque: true, sink: (w, h) -> video-sink \mp4, w, h}
  webm: {type: 'video/webm', ext: \webm, video: true, sink: (w, h) -> video-sink \webm, w, h}

# mediabunny ( WebCodecs ): mp4 是 h.264 ( 不透明 ), webm 是 vp9 ( 保留透明 ). 不支援時 finish 回 null
# nginx 可能把 .mjs 當 application/octet-stream ( 瀏覽器不肯當模組載入 ), 抓回來包成 blob 再 import ( 同 loading.io )
mediabunny = null
mediabunny-load = ->
  mediabunny := mediabunny or fetch('/assets/lib/mediabunny/main/mediabunny.min.mjs')
    .then (r) -> if r.ok => r.text! else Promise.reject new Error "cannot load mediabunny ( #{r.status} )"
    .then (code) -> (new Function('u', 'return import(u)'))(URL.createObjectURL new Blob([code], {type: \text/javascript}))
    .catch (e) -> mediabunny := null; Promise.reject e
video-sink = (format, w, h) ->
  if !window.VideoEncoder => return Promise.resolve {add: (->), finish: -> null}
  codec = if format == \mp4 => \avc else \vp9
  mediabunny-load!then (M) ->
    M.canEncodeVideo(codec, {width: w, height: h}).then (ok) ->
      if !ok => return {add: (->), finish: -> null}
      canvas = document.createElement \canvas
      canvas <<< {width: w, height: h}
      ctx = canvas.getContext \2d
      output = new M.Output do
        format: if format == \mp4 => new M.Mp4OutputFormat({fastStart: \in-memory}) else new M.WebMOutputFormat!
        target: new M.BufferTarget!
      source = new M.CanvasSource canvas, {codec, quality: M.QUALITY_HIGH, alpha: (if format == \mp4 => \discard else \keep)}
      output.addVideoTrack source
      t = 0
      started = output.start!
      add: (src, delay) ->
        started.then ->
          ctx.clearRect 0, 0, w, h
          ctx.drawImage src, 0, 0
          source.add(t / 1000, delay / 1000).then -> t := t + delay
      finish: ->
        started.then -> output.finalize!
          .then -> new Blob [output.target.buffer], {type: if format == \mp4 => \video/mp4 else \video/webm}

# 動態 webp: 每格是 canvas 編出的 webp ( RIFF, 內有 ALPH / VP8 或 VP8L chunk ), 取出 chunk 包成 ANMF,
# 前面加 VP8X ( 動畫 + 透明 ) 與 ANIM ( 無限循環 ). 格式見 https://developers.google.com/speed/webp/docs/riff_container
webp-animate = (frames, w, h) ->
  u24 = (v) -> [v .&. 255, (v .>>. 8) .&. 255, (v .>>. 16) .&. 255]
  u32 = (v) -> [v .&. 255, (v .>>. 8) .&. 255, (v .>>. 16) .&. 255, (v .>>. 24) .&. 255]
  str = (s) -> [s.charCodeAt(i) for i from 0 til 4]
  chunk = (id, data) ->
    out = str(id) ++ u32(data.length) ++ Array.from(data)
    if data.length % 2 => out.push 0
    out
  # 一格 webp 裡的影像 chunk ( 原樣, 含 header 與補位 )
  image-chunks = (bytes) ->
    out = []
    o = 12
    while o + 8 <= bytes.length
      id = String.fromCharCode bytes[o], bytes[o + 1], bytes[o + 2], bytes[o + 3]
      size = bytes[o + 4] .|. (bytes[o + 5] .<<. 8) .|. (bytes[o + 6] .<<. 16) .|. (bytes[o + 7] .<<. 24)
      end = o + 8 + size + (size % 2)
      if id in ['ALPH', 'VP8 ', 'VP8L'] => out ++= Array.from(bytes.subarray o, end)
      o = end
    out
  body = str(\WEBP)
  body ++= chunk \VP8X, [0x12, 0, 0, 0] ++ u24(w - 1) ++ u24(h - 1)
  body ++= chunk \ANIM, [0, 0, 0, 0, 0, 0]
  for f in frames
    # 不與前一格混合 ( flags bit 1 ), 透明的地方才不會留下前一格
    body ++= chunk \ANMF, u24(0) ++ u24(0) ++ u24(w - 1) ++ u24(h - 1) ++ u24(f.delay) ++ [0x02] ++ image-chunks(f.data)
  new Blob [new Uint8Array(str(\RIFF) ++ u32(body.length) ++ body)], {type: 'image/webp'}
