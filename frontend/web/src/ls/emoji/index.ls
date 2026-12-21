# Emoji GIF 產生器 ( /emoji/, src/pug/emoji/index.pug ): 圖 ( Noto Emoji 或上傳 ) + 文字, 套上動態效果輸出 GIF.
#
# 畫面以 S x S 的設計座標排版 ( layout ), 輸出時縮放到實際尺寸. 圖與文字先合成一張 ( comp, 2 倍解析度 ),
# 一般的動態只對整張做位移 / 旋轉 / 縮放; 文字專屬的動態 ( 波浪 / 彩虹 / 打字 / 跑馬燈 ) 每一格重畫文字.
# 每個動態是 frames 格的循環, draw(c, t) 畫 t ( 0 ~ 1 ) 的那一格. 預覽以 rAF 依時間挑格, 所有動態同時播.
# GIF 以 gifenc 編碼: 透明背景時半透明的邊緣混上亮 / 暗底色 ( GIF 只有全透明或不透明 ), 超過平台大小限制就依序減色 / 減格 / 縮小
# 包在函式裡: 編譯後不留全域變數 ( $ 會蓋掉 jquery, status 會撞到 window.status )
do ->
  S = 256
  TAU = Math.PI * 2
  XFL-BASE = 'https://xlfont.maketext.io'
  PLATFORMS =
    slack: {size: 128, limit: 128 * 1024, matte: \light, note: 'Slack: 128 × 128, up to 128 KB'}
    discord: {size: 128, limit: 256 * 1024, matte: \dark, note: 'Discord: 128 × 128, up to 256 KB'}
    custom: {limit: 0, note: 'Any size, no file size limit'}
  # 字型: 英文 5 個 + 中文 2 個 ( 中文是 xlfont 的分割字型, 依文字載入需要的部分 )
  FONTS =
    * n: 'Lilita One'
    * n: 'Luckiest Guy'
    * n: 'Bangers'
    * n: 'Permanent Marker'
    * n: 'Fredoka'
    * n: 'jf-openhuninn-1-1', d: '粉圓', cjk: true
    * n: 'Noto Sans CJK TC', d: '思源黑體', w: 900, cjk: true

  $ = (s, n = document) -> n.querySelector s
  $$ = (s, n = document) -> Array.from n.querySelectorAll(s)
  sin = (t) -> Math.sin t * TAU

  state =
    code: '1f602', img: null, text: 'LOL', pos: \below, font: FONTS.0
    fill: '#ffffff', stroke: '#111111', outline: 0.2, bg: '', bgc: '#ffd84d'
    plat: \slack, size: 128, speed: 1, matte: \light, motion: \bounce

  # 字型載入: 回傳 css 名稱. 分割字型每次文字變動都要 sync 需要的字
  fonts = {}
  load-font = (f, text) ->
    p = fonts[f.n] or= xfl.load {
      path: "#XFL-BASE/links/#{encodeURIComponent f.n}/normal/#{f.w or 400}#{if f.cjk => '' else '.ttf'}"
      name: f.n
    }
    p.then (font) ->
      (if f.cjk and font.sync => Promise.resolve(font.sync text) else Promise.resolve!)
        .then -> document.fonts.load "100px \"#{font.cssName}\"", text
        .then -> font.cssName
  font-css = {}
  # 文字的字型: 選的字型, 有中文 ( 非 ascii ) 但字型只有英文時, 後面接粉圓
  sync-fonts = ->
    text = state.text or 'A'
    wide = /[^\x00-\x7f]/.test text
    jobs = [load-font state.font, text]
    if wide and !state.font.cjk => jobs.push load-font(FONTS.5, text)
    Promise.all jobs .then (names) ->
      font-css.family = names.map(-> "\"#it\"").join(', ')
      rebuild!
    .catch -> rebuild!
  family = -> font-css.family or 'sans-serif'

  # 圖: emoji 的 svg 或上傳的圖
  imgs = {}
  load-img = (src) -> imgs[src] or= new Promise (res, rej) ->
    i = new Image!
    i.onload = -> res i
    i.onerror = rej
    i.src = src

  # 排版 ( 設計座標 ): 圖的框 ( contain ) 與文字每個字的位置
  L = null
  mc = document.createElement(\canvas).getContext \2d
  layout = ->
    pad = S * 0.04
    lines = (state.text or '').split(/\n/).map(-> it.trim!).filter(-> it)
    img = state.img
    ib = tb = null
    if img and lines.length
      if state.pos == \over
        ib = {x: pad, y: pad, w: S - 2 * pad, h: S - 2 * pad}
        tb = {x: pad, y: S * 0.56, w: S - 2 * pad, h: S * 0.4}
      else
        ih = S * 0.6
        top = if state.pos == \above => S - pad - ih else pad
        ib = {x: (S - ih) / 2, y: top, w: ih, h: ih}
        tb = {x: pad, y: (if state.pos == \above => pad else top + ih), w: S - 2 * pad, h: S - 2 * pad - ih}
    else if img => ib = {x: pad, y: pad, w: S - 2 * pad, h: S - 2 * pad}
    else if lines.length => tb = {x: pad, y: pad, w: S - 2 * pad, h: S - 2 * pad}
    if ib
      r = Math.min ib.w / img.width, ib.h / img.height
      ib = {x: ib.x + (ib.w - img.width * r) / 2, y: ib.y + (ib.h - img.height * r) / 2, w: img.width * r, h: img.height * r}
    L := {ib, tb, lines: [], n: 0, size: 0, lw: 0}
    if !tb => return L
    ow = +state.outline
    # 先以 100px 量, 再依框的寬高縮放
    mc.font = "#{state.font.w or 400} 100px #{family!}"
    ms = lines.map -> mc.measureText it
    A = Math.max.apply null, ms.map(-> it.actualBoundingBoxAscent or 75)
    D = Math.max.apply null, ms.map(-> it.actualBoundingBoxDescent or 10)
    W = Math.max.apply null, ms.map(-> it.width)
    lh = 105
    bh = (lines.length - 1) * lh + A + D
    f = Math.min(100 * tb.w / (W + ow * 100), 100 * tb.h / (bh + ow * 100), 160)
    k = f / 100
    L.size = f
    L.lw = f * ow
    L.font = "#{state.font.w or 400} #{f}px #{family!}"
    y = tb.y + (tb.h - bh * k) / 2 + A * k
    n = 0
    for line, i in lines
      chars = Array.from line
      x0 = S / 2 - ms[i].width * k / 2
      pre = ''
      cs = chars.map (ch) ->
        o = {c: ch, x: x0 + mc.measureText(pre).width * k}
        pre += ch
        o
      L.lines.push {y: y + i * lh * k, chars: cs}
      n += chars.length
    L.n = n
    L.A = A * k
    L.D = D * k
    L.text = lines.join '  '
    L

  # 文字: 先畫所有外框再填色 ( 字與字的外框才不會蓋到前一個字 ). fx(i, n) 回傳 {dx, dy, alpha, color, hide}
  draw-text = (c, fx) ->
    if !L.lines.length => return
    c.save!
    c.font = L.font
    c.textBaseline = \alphabetic
    c.lineJoin = \round
    c.miterLimit = 2
    os = []
    i = 0
    for line in L.lines
      for ch in line.chars
        os.push {ch, y: line.y, o: (if fx => fx(i, L.n) else {})}
        i++
    for pass in (if L.lw > 0 => [0, 1] else [1])
      for {ch, y, o} in os
        if o.hide => continue
        c.globalAlpha = o.alpha ? 1
        x = ch.x + (o.dx or 0)
        yy = y + (o.dy or 0)
        if pass == 0
          c.lineWidth = L.lw
          c.strokeStyle = state.stroke
          c.strokeText ch.c, x, yy
        else
          c.fillStyle = o.color or state.fill
          c.fillText ch.c, x, yy
    c.restore!

  draw-img = (c) -> if L.ib => c.drawImage state.img, L.ib.x, L.ib.y, L.ib.w, L.ib.h

  # 合成好的整張 ( 2 倍解析度 )
  comp = document.createElement \canvas
  comp.width = comp.height = S * 2
  rebuild = ->
    status ''
    layout!
    c = comp.getContext \2d
    c.setTransform 2, 0, 0, 2, 0, 0
    c.clearRect 0, 0, S, S
    draw-img c
    draw-text c
    draw-motions!

  # 整張套上變形 ( 以中心為原點 )
  all = (c, tf, alpha = 1) ->
    c.save!
    c.translate S / 2, S / 2
    tf? c
    c.globalAlpha = alpha
    c.drawImage comp, -S / 2, -S / 2, S, S
    c.restore!
  # 以底部中心為支點
  bottom = (c, fn) ->
    c.translate 0, S * 0.46
    fn!
    c.translate 0, -S * 0.46
  # 只畫圖 ( 文字另外畫 )
  img-only = (c, tf) ->
    if !L.ib => return
    c.save!
    tf? c
    draw-img c
    c.restore!
  beat = (t, at) -> Math.exp(-(((t - at) / 0.06) ** 2))

  MOTIONS =
    * key: \none, name: 'Still', frames: 1, draw: (c) -> all c
    * key: \shake, name: 'Shake', frames: 8, draw: (c, t) ->
        p = [[0 0] [-1 1] [1 -1] [-1 -1] [1 1] [1 0] [-1 0] [0 1]][Math.floor(t * 8) % 8]
        all c, -> c.translate p.0 * S * 0.04, p.1 * S * 0.04; c.rotate p.0 * 0.03
    * key: \jam, name: 'Jam', frames: 12, draw: (c, t) ->
        all c, -> bottom c, ->
          c.translate sin(t) * S * 0.05, 0
          c.transform 1, 0, sin(t) * -0.25, 1 - Math.abs(sin(t * 2)) * 0.08, 0, 0
    * key: \tilt, name: 'Tilt', frames: 16, draw: (c, t) ->
        all c, -> bottom c, -> c.rotate sin(t) * 0.28
    * key: \bounce, name: 'Bounce', frames: 14, draw: (c, t) ->
        h = Math.abs Math.sin(t * Math.PI)
        sq = Math.max 0, 1 - h * 6
        all c, ->
          c.scale 0.84, 0.84
          bottom c, ->
            c.translate 0, -h * S * 0.2
            c.scale 1 + sq * 0.12, 1 - sq * 0.14
    * key: \zoom, name: 'Zoom', frames: 14, draw: (c, t) ->
        z = if t < 0.7 => 0.5 + 1.1 * ((t / 0.7) ** 2.2) else 1.6 - (t - 0.7) / 0.3 * 1.1
        all c, (-> c.scale z, z), Math.min(1, 2.6 - z)
    * key: \spin, name: 'Spin', frames: 16, draw: (c, t) ->
        all c, -> c.scale 0.86, 0.86; c.rotate t * TAU
    * key: \flip, name: 'Flip', frames: 16, draw: (c, t) ->
        x = Math.cos t * TAU
        all c, -> c.scale (if Math.abs(x) < 0.04 => 0.04 * Math.sign(x or 1) else x), 1
    * key: \party, name: 'Party', frames: 12, draw: (c, t) ->
        all c, -> c.scale 1 + sin(t * 2) * 0.03, 1 + sin(t * 2) * 0.03
        c.save!
        c.globalCompositeOperation = \source-atop
        c.fillStyle = "hsla(#{Math.round t * 360}, 100%, 55%, 0.5)"
        c.fillRect 0, 0, S, S
        c.restore!
    * key: \heartbeat, name: 'Heartbeat', frames: 16, draw: (c, t) ->
        z = 0.86 + 0.16 * Math.max(beat(t, 0.12), 0.75 * beat(t, 0.34))
        all c, -> c.scale z, z
    * key: \wobble, name: 'Jelly', frames: 12, draw: (c, t) ->
        all c, -> bottom c, ->
          c.scale 1 + sin(t) * 0.12, 1 - sin(t) * 0.12
    * key: \blink, name: 'Blink', frames: 4, draw: (c, t) -> if t < 0.5 => all c
    * key: \float, name: 'Float', frames: 20, draw: (c, t) ->
        all c, -> c.scale 0.9, 0.9; c.translate 0, sin(t) * S * 0.05; c.rotate sin(t + 0.25) * 0.06
    # 文字專屬 ( 有文字才顯示 )
    * key: \wave, name: 'Wave', text: true, frames: 16, draw: (c, t) ->
        img-only c
        draw-text c, (i, n) -> dy: sin(t - i / Math.max(n, 6)) * L.size * 0.22
    * key: \rainbow, name: 'Rainbow', text: true, frames: 12, draw: (c, t) ->
        img-only c
        draw-text c, (i) -> color: "hsl(#{Math.round(t * 360 + i * 40) % 360}, 95%, 58%)"
    * key: \typing, name: 'Typing', text: true, frames: (-> L.n + 6), draw: (c, t) ->
        img-only c
        k = Math.floor t * (L.n + 6)
        draw-text c, (i) -> hide: i >= k
    * key: \marquee, name: 'Marquee', text: true, frames: 40, draw: (c, t) ->
        img-only c
        tb = L.tb
        c.save!
        c.font = L.font.replace /[\d.]+px/, "#{L.size2}px"
        c.lineJoin = \round
        w = c.measureText(L.text).width
        x = tb.x + tb.w - t * (tb.w + w)
        y = tb.y + tb.h / 2 + L.size2 * 0.36
        if L.lw > 0
          c.lineWidth = L.size2 * +state.outline
          c.strokeStyle = state.stroke
          c.strokeText L.text, x, y
        c.fillStyle = state.fill
        c.fillText L.text, x, y
        c.restore!

  frames-of = (m) -> Math.max 1, Math.round(if typeof m.frames == \function => m.frames! else m.frames)
  by-key = (k) -> MOTIONS.find -> it.key == k
  has-text = -> L and L.n > 0

  # 畫一格到 canvas ( 實際尺寸 N )
  render = (c, N, m, t, bg = bg-color!) ->
    c.setTransform 1, 0, 0, 1, 0, 0
    c.clearRect 0, 0, N, N
    if bg
      c.fillStyle = bg
      c.fillRect 0, 0, N, N
    c.setTransform N / S, 0, 0, N / S, 0, 0
    c.imageSmoothingQuality = \high
    if m.key == \marquee => L.size2 = L.tb.h * 0.62
    # 背景色在 party 的 source-atop 下會被染色, 所以背景另外畫在下面一層
    if bg and m.key == \party
      tmp = render-tmp N
      render tmp.getContext(\2d), N, m, t, ''
      c.setTransform 1, 0, 0, 1, 0, 0
      c.drawImage tmp, 0, 0
      return
    m.draw c, t
  tmps = {}
  render-tmp = (N) -> tmps[N] or= (document.createElement(\canvas) <<< {width: N, height: N})
  bg-color = -> if state.bg == \custom => state.bgc else state.bg

  # 動態效果格子
  cells = []
  build-motions = ->
    box = $ \.em-motions
    box.innerHTML = ''
    cells := MOTIONS.map (m) ->
      b = document.createElement \button
      b.type = \button
      b.className = \em-m + (if m.key == state.motion => ' active' else '')
      b.dataset.key = m.key
      cv = document.createElement \canvas
      cv.width = cv.height = 192
      s = document.createElement \span
      s.textContent = m.name
      b.append cv, s
      b.addEventListener \click, ->
        state.motion = m.key
        $$ '.em-m' .map -> it.classList.toggle \active, it.dataset.key == m.key
      box.append b
      {m, b, cv}
  draw-motions = -> cells.map ({m, b}) -> b.classList.toggle \d-none, (!!m.text and !has-text!)

  # 預覽: 依時間挑格
  big = $ \.em-big
  chats = $$ '.em-chat canvas'
  delay-of = (m) -> Math.max 20, Math.round(50 * state.speed / 10) * 10
  tick = (now) ->
    requestAnimationFrame tick
    if !L => return
    m = by-key state.motion
    if m.text and !has-text! => m = by-key \bounce
    frame = (m) ->
      n = frames-of m
      Math.floor(now / delay-of(m)) % n / n
    render big.getContext(\2d), big.width, m, frame(m)
    for cv in chats
      c = cv.getContext \2d
      c.clearRect 0, 0, cv.width, cv.height
      c.drawImage big, 0, 0, cv.width, cv.height
    for {m, cv} in cells
      if m.text and !has-text! => continue
      render cv.getContext(\2d), cv.width, m, frame(m)

  # GIF 編碼
  gifenc = null
  gifenc-load = -> gifenc or= (new Function('u', 'return import(u)'))('/assets/lib/gifenc/main/gifenc.esm.js')
  MATTE = light: [255 255 255], dark: [49 51 56]
  encode = (m, N, colors, skip) -> gifenc-load!then ({GIFEncoder, quantize, applyPalette}) ->
    cv = document.createElement(\canvas) <<< {width: N, height: N}
    c = cv.getContext \2d, {willReadFrequently: true}
    n = frames-of m
    enc = GIFEncoder!
    bg = bg-color!
    mt = MATTE[state.matte] or MATTE.light
    delay = delay-of(m) * skip
    i = 0
    while i < n
      render c, N, m, i / n
      {data} = c.getImageData 0, 0, N, N
      if !bg
        # 半透明的邊緣混上底色, 太淡的直接透明
        j = 0
        while j < data.length
          a = data[j + 3]
          if a < 100 => data[j] = data[j + 1] = data[j + 2] = data[j + 3] = 0
          else if a < 255
            r = a / 255
            data[j] = data[j] * r + mt.0 * (1 - r)
            data[j + 1] = data[j + 1] * r + mt.1 * (1 - r)
            data[j + 2] = data[j + 2] * r + mt.2 * (1 - r)
            data[j + 3] = 255
          j += 4
        palette = quantize data, colors, {format: \rgba4444, oneBitAlpha: true}
        index = applyPalette data, palette, \rgba4444
        ti = palette.findIndex -> it.3 == 0
        enc.writeFrame index, N, N, {palette, delay, transparent: ti >= 0, transparent-index: Math.max(0, ti), dispose: 2}
      else
        palette = quantize data, colors
        enc.writeFrame applyPalette(data, palette), N, N, {palette, delay}
      i += skip
    enc.finish!
    new Blob [enc.bytes!], {type: \image/gif}

  status = (s) -> $(\.em-status).textContent = s
  kb = -> "#{Math.round(it / 102.4) / 10} KB"
  save = (blob, name) ->
    a = document.createElement \a
    a.href = URL.createObjectURL blob
    a.download = name
    document.body.append a
    a.click!
    a.remove!
    setTimeout (-> URL.revokeObjectURL a.href), 5000
  export-gif = ->
    m = by-key state.motion
    if m.text and !has-text! => m = by-key \bounce
    p = PLATFORMS[state.plat]
    N = if state.plat == \custom => state.size else p.size
    limit = p.limit
    # 超過大小限制: 減色 -> 減格 -> 縮小
    tries = [[N, 256, 1], [N, 128, 1], [N, 64, 1], [N, 64, 2], [N, 32, 2], [Math.round(N * 0.875), 32, 2], [Math.round(N * 0.75), 32, 2], [Math.round(N * 0.5), 32, 2]]
    btn = $ \.em-gif
    btn.disabled = true
    status 'Encoding…'
    step = (k) ->
      [n, colors, skip] = tries[k]
      encode(m, n, colors, skip).then (blob) ->
        if limit and blob.size > limit and k < tries.length - 1 => return step k + 1
        save blob, "emoji-#{m.key}.gif"
        note = if k > 0 => " (reduced to fit #{kb limit})" else ''
        status "#{n} × #{n}, #{Math.ceil(frames-of(m) / skip)} frames, #{kb blob.size}#{note}" + (if limit and blob.size > limit => ' — still over the limit, try a simpler motion' else '')
    step 0
      .catch (e) -> status 'Export failed'; console.error e
      .finally -> btn.disabled = false
  export-png = ->
    p = PLATFORMS[state.plat]
    N = if state.plat == \custom => state.size else p.size
    cv = document.createElement(\canvas) <<< {width: N, height: N}
    render cv.getContext(\2d), N, by-key(\none), 0
    cv.toBlob (b) -> save b, 'emoji.png'

  # 來源: emoji / 上傳
  set-code = (code) ->
    state.code = code
    state.upload = null
    $$ '.em-pick button' .map -> it.classList.toggle \active, it.dataset.code == code
    if !code
      state.img = null
      return rebuild!
    load-img "/assets/emoji/noto/#code.svg" .then (i) ->
      if state.code != code => return
      state.img = i
      rebuild!
  set-file = (file) ->
    if !file or !/^image\//.test(file.type) => return
    url = URL.createObjectURL file
    load-img url .then (i) ->
      state.code = null
      state.img = i
      $$ '.em-pick button' .map -> it.classList.remove \active
      rebuild!

  $$ '.em-pick button' .map (b) -> b.addEventListener \click, -> set-code b.dataset.code
  $('.em-upload input').addEventListener \change, -> set-file @files.0; @value = ''
  document.addEventListener \dragover, (e) -> e.preventDefault!
  document.addEventListener \drop, (e) ->
    e.preventDefault!
    set-file e.dataTransfer?files?0
  document.addEventListener \paste, (e) ->
    f = Array.from(e.clipboardData?files or []).find -> /^image\//.test it.type
    if f => e.preventDefault!; set-file f

  # 文字與選項
  text-timer = null
  $(\.em-text).addEventListener \input, ->
    state.text = @value
    rebuild!
    clearTimeout text-timer
    text-timer := setTimeout sync-fonts, 250
  $$ '[data-opt]' .map (n) ->
    n.addEventListener (if n.type == \color => \input else \change), ->
      k = n.dataset.opt
      state[k] = if k in <[size speed]> => +n.value else n.value
      if k == \bg => $('[data-opt=bgc]').classList.toggle \d-none, n.value != \custom
      rebuild!

  # 字型按鈕 ( 以各自的字型顯示 )
  fbox = $ \.em-fonts
  FONTS.map (f) ->
    b = document.createElement \button
    b.type = \button
    b.textContent = f.d or f.n
    b.classList.toggle \active, f == state.font
    b.addEventListener \click, ->
      state.font = f
      ($$ 'button', fbox).map -> it.classList.toggle \active, it == b
      sync-fonts!
    fbox.append b
    load-font f, (f.d or f.n) .then (css) -> b.style.fontFamily = "\"#css\", sans-serif"

  # 平台
  set-plat = (k) ->
    state.plat = k
    p = PLATFORMS[k]
    $$ '.em-plat button' .map -> it.classList.toggle \active, it.dataset.plat == k
    $(\.em-custom).classList.toggle \d-none, k != \custom
    $(\.em-plat-note).textContent = p.note
    if p.matte
      state.matte = p.matte
      $('[data-opt=matte]').value = p.matte
  $$ '.em-plat button' .map (b) -> b.addEventListener \click, -> set-plat b.dataset.plat
  $(\.em-gif).addEventListener \click, export-gif
  $(\.em-png).addEventListener \click, export-png

  build-motions!
  set-plat \slack
  set-code state.code
  sync-fonts!
  requestAnimationFrame tick
