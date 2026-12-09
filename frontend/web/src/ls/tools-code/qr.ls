# QR Code 產生器 ( /tools/qr-code-generator/, 頁面 src/pug/tools/qr-code-generator.pug ).
# 欄位組成要編碼的字串 ( 網址 / 文字 / Wi-Fi / vCard / mailto / tel / SMSTO / 地圖 ), 以 qrcode-generator 算出點陣,
# 再自己畫成 SVG: 點的形狀, 三個定位點 ( eye ) 的外框與中心, 中央 logo, 外框與文字.
# PNG 由 SVG 畫到 canvas ( logo 另外以 drawImage 疊上, 避免 SVG 內嵌圖片在部分瀏覽器汙染 canvas ).
# 每次更新後以 jsQR ( 用到時才載入, 讀不到時再用 BarcodeDetector 或 ZXing ) 讀回一次, 確認內容一致; 讀不出 / 只能反色讀出 / 對比太低都會提示.
# 全部在瀏覽器裡執行, 不送出任何資料.

# 包在函式裡, 不汙染全域 ( 例: $ 是 jquery, status 是 window.status )
do ->
  root = document.getElementById \tc-qr
  L = JSON.parse(document.getElementById(\tc-i18n).textContent)
  $ = (s) -> root.querySelector s
  $$ = (s) -> Array.from root.querySelectorAll(s)
  qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']

  # 數字輸出到 SVG: 最多 3 位小數
  f = -> +it.toFixed(3)

  # 載入外部 script ( 本站的套件 ), 同一個網址只載一次
  loaded = {}
  load-script = (url) -> loaded[url] ?= new Promise (res, rej) ->
    s = document.createElement \script
    s <<< {src: url, onload: res, onerror: -> rej new Error("load #url failed")}
    document.head.appendChild s

  # 目前的內容類型與形狀選項
  state = type: \url, dots: \square, eyeOuter: \square, eyeInner: \square, logo: null

  # 表單值
  val = (name) -> root.querySelector("[name=#name]")
  v = (name) -> (val(name)?value or '').trim!
  chk = (name) -> !!val(name)?checked

  # --- 組成要編碼的字串 --------------------------------------------------------
  # Wi-Fi ( zxing 的 WIFI: 格式 ): \ ; , : " 前加反斜線
  esc-wifi = -> (it or '').replace /([\\;,:"])/g, '\\$1'
  # vCard 3.0 的值: \ , ; 前加反斜線, 換行寫成 \n
  esc-vc = -> (it or '').replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\r?\n/g, '\\n')

  # 回傳 {data} 或 {error: ui key}; 內容是空的時 data 為 ''
  build-data = ->
    switch state.type
    | \url =>
      u = v \url
      if u and !/^[a-z][a-z0-9+.-]*:/i.test(u) => u = "https://#u"
      data: u
    | \text => data: val(\text).value
    | \wifi =>
      if !(ssid = val(\ssid).value) => return data: ''
      enc = v \enc
      data: "WIFI:T:#enc;S:#{esc-wifi ssid};" +
        (if enc != \nopass and val(\pass).value => "P:#{esc-wifi val(\pass).value};" else '') +
        (if chk(\hidden) => "H:true;" else '') + ";"
    | \vcard =>
      [first, last] = [v(\first), v(\last)]
      fields = <[org job tel mail site addr]>.map(-> v it)
      if !(first or last or fields.some(-> it)) => return data: ''
      [org, job, tel, mail, site, addr] = fields
      lines = [
        "BEGIN:VCARD", "VERSION:3.0"
        "N:#{esc-vc last};#{esc-vc first};;;"
        "FN:#{esc-vc [first, last].filter(-> it).join(' ') or org}"
      ]
      if org => lines.push "ORG:#{esc-vc org}"
      if job => lines.push "TITLE:#{esc-vc job}"
      if tel => lines.push "TEL;TYPE=CELL:#{tel.replace /[^\d+*#]/g, ''}"
      if mail => lines.push "EMAIL:#{esc-vc mail}"
      if site => lines.push "URL:#{esc-vc site}"
      if addr => lines.push "ADR:;;#{esc-vc addr};;;;"
      lines.push "END:VCARD"
      data: lines.join "\n"
    | \email =>
      if !(to = v \to) => return data: ''
      q = [[\subject, v(\subject)], [\body, val(\body).value]]
        .filter(-> it.1)
        .map(-> "#{it.0}=#{encodeURIComponent it.1}")
      data: "mailto:#to" + (if q.length => "?" + q.join('&') else '')
    | \phone =>
      n = v(\phone).replace /[^\d+*#]/g, ''
      data: if n => "tel:#n" else ''
    | \sms =>
      n = v(\smsto).replace /[^\d+*#]/g, ''
      data: if n => "SMSTO:#n:#{val(\smsbody).value}" else ''
    | \geo =>
      [lat, lng] = [v(\lat), v(\lng)]
      if !lat and !lng => return data: ''
      [a, b] = [+lat, +lng]
      if !(lat and lng and isFinite(a) and isFinite(b) and Math.abs(a) <= 90 and Math.abs(b) <= 180) => return error: \bad-geo
      if v(\geofmt) == \geo => data: "geo:#lat,#lng" else data: "https://maps.google.com/?q=#lat,#lng"

  # --- 點陣 --------------------------------------------------------------------
  make-matrix = (data, ec) ->
    qr = qrcode 0, ec
    qr.addData data, \Byte
    qr.make!
    n = qr.getModuleCount!
    {n, version: (n - 17) / 4, dark: (r, c) -> r >= 0 and c >= 0 and r < n and c < n and qr.isDark(r, c)}

  # --- SVG 形狀 ----------------------------------------------------------------
  # 圓角矩形, r 為一個數字或 [左上, 右上, 右下, 左下]
  rrect = (x, y, w, h, r) ->
    [tl, tr, br, bl] = if Array.isArray(r) => r else [r, r, r, r]
    arc = (rr, x1, y1) -> if rr => "A#{f rr} #{f rr} 0 0 1 #{f x1} #{f y1}" else ''
    "M#{f x + tl} #{f y}H#{f x + w - tr}#{arc tr, x + w, y + tr}" +
    "V#{f y + h - br}#{arc br, x + w - br, y + h}" +
    "H#{f x + bl}#{arc bl, x, y + h - bl}" +
    "V#{f y + tl}#{arc tl, x + tl, y}Z"

  # 一個點 ( 在 (c, r) 的 1x1 格 ). nb(dr, dc) 是鄰格是否為暗點 ( smooth 用 )
  dot-path = (style, c, r, nb) ->
    switch style
    | \rounded => rrect c + 0.05, r + 0.05, 0.9, 0.9, 0.3
    | \dots => "M#{f c + 0.05} #{f r + 0.5}a.45 0.45 0 1 0 0.9 0a.45 0.45 0 1 0 -0.9 0Z"
    | \diamond => "M#{f c + 0.5} #{f r - 0.02}L#{f c + 1.02} #{f r + 0.5}L#{f c + 0.5} #{f r + 1.02}L#{f c - 0.02} #{f r + 0.5}Z"
    | \smooth =>
      [u, d, l, rt] = [nb(-1, 0), nb(1, 0), nb(0, -1), nb(0, 1)]
      rrect c, r, 1, 1, [(if !u and !l => 0.5 else 0), (if !u and !rt => 0.5 else 0), (if !d and !rt => 0.5 else 0), (if !d and !l => 0.5 else 0)]
    | otherwise => "M#c #{r}h1v1h-1Z"

  # 定位點: 7x7 外框 ( 厚 1 ) 與 3x3 中心. leaf 為左上與右下圓角
  eye-outer-path = (style, x, y) ->
    [ro, ri] = switch style
    | \rounded => [2.2, 1.3]
    | \circle => [3.5, 2.5]
    | \leaf => [[3, 0, 3, 0], [2, 0, 2, 0]]
    | otherwise => [0, 0]
    rrect(x, y, 7, 7, ro) + rrect(x + 1, y + 1, 5, 5, ri)
  eye-inner-path = (style, x, y) ->
    r = switch style
    | \rounded => 0.9
    | \circle => 1.5
    | \leaf => [1.4, 0, 1.4, 0]
    | otherwise => 0
    rrect x + 2, y + 2, 3, 3, r

  xml-esc = -> (it or '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

  # 外框文字約略寬度 ( em ): 全形字 1, 其他 0.62
  text-em = (s) -> Array.from(s).reduce ((a, ch) -> a + (if /[ᄀ-￿]/.test(ch) => 1 else 0.62)), 0

  # 組成 SVG. o: 選項 ( 見 read-opts ). raster: 給 canvas 用 ( 不含 logo 圖片 )
  # 回傳 {svg, w, h, logo: {x, y, w, h} ( svg 座標 ) 或 null}
  build-svg = (m, o, raster) ->
    {n} = m
    q = o.margin
    S = n + q * 2
    # 外框: below 只在下方加文字; bottom / top 加一圈框與標籤
    [bw, lh] = [0, 0]
    if o.frame != \none =>
      lh = Math.max 4, S * 0.17
      if o.frame != \below => bw = Math.max 1, Math.round(S * 0.035)
    W = S + bw * 2
    H = S + bw * 2 + lh
    qy = bw + (if o.frame == \top => lh else 0)
    x0 = bw + q
    y0 = qy + q
    out = []
    if o.frame in <[bottom top]> =>
      # 外框挖空 QR 的範圍 ( 透明背景時裡面也是透明的 )
      out.push "<path fill=\"#{o.frameColor}\" fill-rule=\"evenodd\" d=\"#{rrect(0, 0, W, H, bw * 1.6)}#{rrect(bw, qy, S, S, bw * 0.6)}\"/>"
      if !o.transparent => out.push "<rect x=\"#bw\" y=\"#{f qy}\" width=\"#S\" height=\"#S\" rx=\"#{f bw * 0.6}\" fill=\"#{o.bg}\"/>"
    else if !o.transparent =>
      out.push "<rect x=\"0\" y=\"0\" width=\"#{f W}\" height=\"#{f H}\" fill=\"#{o.bg}\"/>"
    # logo 的範圍 ( 模組座標 ) 與要清空的點
    logo = null
    if o.logo =>
      lw = n * o.logoSize
      [iw, ih] = [o.logo.width, o.logo.height]
      [w, h] = if iw >= ih => [lw, lw * ih / iw] else [lw * iw / ih, lw]
      logo = {x: (n - w) / 2, y: (n - h) / 2, w, h}
    pad = 0.6
    cleared = (r, c) -> logo and o.logoClear and c + 1 > logo.x - pad and c < logo.x + logo.w + pad and r + 1 > logo.y - pad and r < logo.y + logo.h + pad
    in-eye = (r, c) -> (r < 7 and c < 7) or (r < 7 and c >= n - 7) or (r >= n - 7 and c < 7)
    nb = (r, c) -> (dr, dc) -> m.dark(r + dr, c + dc) and !in-eye(r + dr, c + dc) and !cleared(r + dr, c + dc)
    d = []
    for r from 0 til n => for c from 0 til n
      if m.dark(r, c) and !in-eye(r, c) and !cleared(r, c) => d.push dot-path(o.dots, c, r, nb(r, c))
    eyes = [[0, 0], [n - 7, 0], [0, n - 7]]
    eo = eyes.map(([x, y]) -> eye-outer-path o.eyeOuter, x, y).join ''
    ei = eyes.map(([x, y]) -> eye-inner-path o.eyeInner, x, y).join ''
    crisp = if o.dots == \square => ' shape-rendering="crispEdges"' else ''
    out.push "<g transform=\"translate(#{f x0} #{f y0})\">"
    out.push "<path fill=\"#{o.fg}\"#crisp d=\"#{d.join ''}\"/>"
    out.push "<path fill=\"#{o.eye}\" fill-rule=\"evenodd\" d=\"#eo\"/>"
    out.push "<path fill=\"#{o.eye}\" d=\"#ei\"/>"
    out.push "</g>"
    # 外框文字: 字級依標籤高度, 太長時壓縮到寬度內
    if o.frame != \none and o.frameText =>
      fs = lh * 0.52
      ty = if o.frame == \top => bw + lh * 0.5 else qy + S + lh * 0.5 - (if o.frame == \below => lh * 0.08 else 0)
      maxw = W - bw * 2 - 2
      fit = if text-em(o.frameText) * fs > maxw => " textLength=\"#{f maxw}\" lengthAdjust=\"spacingAndGlyphs\"" else ''
      color = if o.frame == \below => o.frameColor else o.frameTextColor
      out.push "<text x=\"#{f W / 2}\" y=\"#{f ty}\" font-family=\"Helvetica, Arial, 'PingFang TC', 'Noto Sans CJK TC', 'Hiragino Sans', sans-serif\" font-weight=\"700\" font-size=\"#{f fs}\" fill=\"#color\" text-anchor=\"middle\" dominant-baseline=\"central\"#fit>#{xml-esc o.frameText}</text>"
    logo-box = if logo => {x: x0 + logo.x, y: y0 + logo.y, w: logo.w, h: logo.h} else null
    if logo-box and !raster =>
      out.push "<image x=\"#{f logo-box.x}\" y=\"#{f logo-box.y}\" width=\"#{f logo-box.w}\" height=\"#{f logo-box.h}\" preserveAspectRatio=\"none\" href=\"#{o.logo.src}\"/>"
    svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 #{f W} #{f H}\" width=\"#{f W * 10}\" height=\"#{f H * 10}\">#{out.join ''}</svg>"
    {svg, w: W, h: H, logo: logo-box}

  # 畫成 canvas, 寬 size px. bg: 底色 ( 掃描測試時以白色墊底, 透明背景才看得出點 )
  to-canvas = (m, o, size, bg) ->
    {svg, w, h, logo} = build-svg m, o, true
    url = URL.createObjectURL new Blob([svg], type: 'image/svg+xml')
    img = new Image!
    new Promise (res, rej) ->
      img.onload = res
      img.onerror = -> rej new Error('svg render failed')
      img.src = url
    .then ->
      URL.revokeObjectURL url
      k = size / w
      cv = document.createElement \canvas
      cv <<< width: Math.round(size), height: Math.round(h * k)
      ctx = cv.getContext \2d
      if bg => ctx.fillStyle = bg; ctx.fillRect 0, 0, cv.width, cv.height
      ctx.drawImage img, 0, 0, cv.width, cv.height
      if logo => ctx.drawImage o.logo.img, logo.x * k, logo.y * k, logo.w * k, logo.h * k
      cv

  # --- 顏色對比 ( WCAG 相對亮度 ) --------------------------------------------------
  lum = (hex) ->
    [r, g, b] = [1 3 5].map (i) ->
      c = parseInt(hex.substr(i, 2), 16) / 255
      if c <= 0.03928 => c / 12.92 else Math.pow((c + 0.055) / 1.055, 2.4)
    0.2126 * r + 0.7152 * g + 0.0722 * b
  contrast = (a, b) -> [x, y] = [lum(a), lum(b)].sort((p, q) -> q - p); (x + 0.05) / (y + 0.05)

  # --- 讀取選項 / 更新 -----------------------------------------------------------
  read-opts = ->
    fg = v \fg
    ec: v(\ec), fg: fg, bg: v(\bg), transparent: chk(\transparent)
    eye: if chk(\eyesame) => fg else v(\eye)
    dots: state.dots, eyeOuter: state.eyeOuter, eyeInner: state.eyeInner
    logo: state.logo, logoSize: +v(\logoSize) / 100, logoClear: chk(\logoClear)
    margin: +v(\margin)
    frame: v(\frame), frameText: v(\frameText), frameColor: v(\frameColor), frameTextColor: v(\frameTextColor)

  preview-url = null
  cur = null # 目前的 {m, o, data}
  set-status = (cls, msg) ->
    el = $('.tc-status')
    el.className = "tc-status #{cls or ''}"
    el.textContent = msg or ''
  enable-dl = (ok) -> $$(".tc-dl .btn, .tc-dl select").map (n) -> n.classList.toggle \disabled, !ok; n.disabled = !ok

  update = ->
    ret = build-data!
    o = read-opts!
    $('.tc-logo-pct').textContent = "#{Math.round o.logoSize * 100}%"
    $('.tc-margin-v').textContent = o.margin
    $('.tc-frame-opts').classList.toggle \d-none, o.frame == \none
    $('[name=eye]').disabled = chk(\eyesame)
    if chk(\eyesame) => val(\eye).value = val(\fg).value
    cur := null
    show-empty = (msg) ->
      $('.tc-canvas').innerHTML = ''
      $('.tc-empty').classList.remove \d-none
      $('.tc-empty').textContent = msg
      $('.tc-raw').textContent = ''
      $('.tc-info').textContent = ''
      set-status null, ''
      enable-dl false
    if ret.error => return show-empty L[ret.error]
    if !ret.data => return show-empty L.empty
    try
      m = make-matrix ret.data, o.ec
    catch e
      return show-empty L.overflow
    $('.tc-empty').classList.add \d-none
    {svg} = build-svg m, o, false
    # 預覽用 <img> 而非 inline SVG: 站上其它樣式 ( 效果的 css ) 會影響 inline SVG 的 path / text
    if preview-url => URL.revokeObjectURL preview-url
    preview-url := URL.createObjectURL new Blob([svg], type: 'image/svg+xml')
    $('.tc-canvas').innerHTML = "<img alt=\"QR code\" src=\"#preview-url\">"
    $('.tc-raw').textContent = ret.data
    $('.tc-info').textContent = L.info.replace('{c}', Array.from(ret.data).length).replace('{v}', m.version).replace(/\{n\}/g, m.n)
    cur := {m, o, data: ret.data}
    enable-dl true
    verify!

  # --- 掃描測試 --------------------------------------------------------------------
  # 以 jsQR 讀回 ( 先不反色, 讀不到再試反色 ). 連續輸入時只測最後一次
  vtimer = null
  verify = ->
    set-status \checking, L.checking
    clearTimeout vtimer
    vtimer := setTimeout (-> run-verify cur), 350
  # jsQR 1.4 在部分圖片會丟例外 ( locate 找不到定位點時 ), 當成讀不到
  read-qr = (cv) ->
    img = cv.getContext(\2d).getImageData 0, 0, cv.width, cv.height
    try
      jsQR img.data, cv.width, cv.height, inversionAttempts: \dontInvert
    catch
      null
  # ZXing ( QR Code ) 讀 canvas, 讀不到回傳 null
  zx-read = (cv) ->
    Z = window.ZXing
    {width: w, height: h} = cv
    d = cv.getContext(\2d).getImageData(0, 0, w, h).data
    g = new Uint8ClampedArray w * h
    for i from 0 til w * h => g[i] = (d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29) .>>. 8
    reader = new Z.QRCodeReader!
    try
      data: reader.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.RGBLuminanceSource(g, w, h)))).getText!
    catch
      null
  # 兩種解析度各試一次, 都讀不到時有 BarcodeDetector 的瀏覽器再用它試一次.
  # 點比背景亮 ( 反色 ) 時不測, 直接提示: 很多手機相機讀不到反色的 QR Code
  run-verify = (c) ->>
    if !c => return
    if lum(c.o.fg) > lum(if c.o.transparent => '#ffffff' else c.o.bg) => return set-status \warn, L.inverted
    try
      await load-script '/assets/lib/jsqr/main/jsQR.js'
      fill = if c.o.transparent => '#ffffff' else null
      bg = if c.o.transparent => '#ffffff' else c.o.bg
      [r, cv] = [null, null]
      for size in [Math.min(1200, Math.max(360, c.m.n * 6 + 60)), Math.min(1800, c.m.n * 10 + 100)]
        cv = await to-canvas c.m, c.o, size, fill
        if c != cur => return
        if (r = read-qr cv) => break
      if !r and window.BarcodeDetector =>
        try
          rs = await new BarcodeDetector(formats: [\qr_code]).detect cv
          if rs.0 => r = data: rs.0.rawValue
        catch
      # 沒有 BarcodeDetector 的瀏覽器 ( Firefox 等 ) 再用 ZXing 試一次, 避免圓角等樣式被 jsQR 誤判為讀不到
      if !r =>
        await load-script '/assets/lib/@zxing/library/main/index.min.js'
        r = zx-read cv
      if c != cur => return
      low = contrast(c.o.fg, bg) < 3 or contrast(c.o.eye, bg) < 3
      if !r => set-status \fail, L.fail
      else if r.data != c.data => set-status \fail, L.mismatch
      else if low => set-status \warn, L['low-contrast']
      else set-status \ok, L.ok
    catch e
      console.error e
      set-status null, ''

  # --- 下載 -------------------------------------------------------------------------
  save = (blob, name) ->
    a = document.createElement \a
    a <<< href: URL.createObjectURL(blob), download: name
    document.body.appendChild a
    a.click!
    setTimeout (-> URL.revokeObjectURL a.href; a.remove!), 1000
  png-blob = (size) ->
    to-canvas cur.m, cur.o, size, null
      .then (cv) -> new Promise (res) -> cv.toBlob res, 'image/png'
  track = (kind) -> if typeof gtag == \function => gtag \event, \qr_download, {kind, type: state.type}

  $('.tc-dl-png').addEventListener \click, ->
    if !cur => return
    png-blob(+v(\pngSize)).then (b) -> save b, 'qr-code.png'
    track \png
  $('.tc-dl-svg').addEventListener \click, ->
    if !cur => return
    save new Blob(["<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" + build-svg(cur.m, cur.o, false).svg], type: 'image/svg+xml'), 'qr-code.svg'
    track \svg
  $('.tc-copy-img').addEventListener \click, ->
    if !cur or !(window.ClipboardItem and navigator.clipboard?write) => return
    btn = @
    # Safari 要在點擊當下呼叫 clipboard.write, 內容可以是 promise
    navigator.clipboard.write [new ClipboardItem('image/png': png-blob(1024))]
      .then ->
        btn.innerHTML = "<i class=\"fa fa-check\"></i> #{L.copied}"
        setTimeout (-> btn.innerHTML = '<i class="fa fa-copy"></i>'), 1500
      .catch -> console.warn it
    track \copy

  # --- 介面 -------------------------------------------------------------------------
  # 類型
  set-type = (t) ->
    state.type = t
    $$('.tc-types [data-type]').map -> it.classList.toggle(\btn-dark, it.dataset.type == t); it.classList.toggle(\btn-outline-dark, it.dataset.type != t)
    $$('.tc-fields').map -> it.classList.toggle \d-none, it.dataset.for != t
    update!
  $('.tc-types').addEventListener \click, (e) -> if e.target.dataset.type => set-type that

  # 形狀選項
  $$('.tc-opts').map (g) -> g.addEventListener \click, (e) ->
    if !(o = e.target.closest '.tc-opt') => return
    g.querySelectorAll('.tc-opt').forEach -> it.classList.toggle \on, it == o
    state[g.dataset.name] = o.dataset.v
    update!

  # logo: 讀成 data URL ( 本機處理 ), 預設把容錯調到 H
  $('[name=logo]').addEventListener \change, ->
    if !(file = @files.0) => return
    @value = ''
    reader = new FileReader!
    reader.onload = ->
      img = new Image!
      img.onload = ->
        w = img.naturalWidth or 300
        h = img.naturalHeight or 300
        state.logo = {src: reader.result, img, width: w, height: h}
        $('.tc-logo-thumb').src = reader.result
        <[.tc-logo-thumb .tc-logo-remove .tc-logo-opts]>.map -> $(it).classList.remove \d-none
        val(\ec).value = \H
        update!
      img.onerror = -> alert L['bad-img']
      img.src = reader.result
    reader.readAsDataURL file
  $('.tc-logo-remove').addEventListener \click, ->
    state.logo = null
    <[.tc-logo-thumb .tc-logo-remove .tc-logo-opts]>.map -> $(it).classList.add \d-none
    update!

  # 外框顏色預設跟著點的顏色
  val(\fg).addEventListener \input, ->
    if !root.dataset.frameColorSet => val(\frameColor).value = @value
  val(\frameColor).addEventListener \input, -> root.dataset.frameColorSet = 1

  root.addEventListener \input, (e) -> if e.target.name != \logo => update!
  root.addEventListener \change, (e) -> if e.target.name not in <[logo pngSize]> => update!

  set-type \url
