# QR Code / 條碼辨識 ( /tools/qr-code-scanner/, /tools/barcode-scanner/, 頁面 src/pug/tools/<page>.pug 的 +tcScanner ).
# #tc-scan 的 data-mode: qr ( 只讀 QR Code ) 或 barcode ( 一維條碼與各種二維碼 ).
# 來源: 相機 ( getUserMedia, 每 0.2 秒取一張 ), 上傳 / 拖放 / 貼上 ( clipboard ) 圖片.
# 辨識: 瀏覽器有 BarcodeDetector 就用它; 沒有時 qr 用 jsQR, barcode 用 ZXing ( 都是本站的檔案, 用到時才載入 ).
# 網址 ?engine=js 強制用 js 版 ( 測試用 ). 結果可複製, 網址只顯示, 由使用者自己點開. 影像不離開瀏覽器.

do ->
  root = document.getElementById \tc-scan
  mode = root.dataset.mode
  L = JSON.parse(document.getElementById(\tc-i18n).textContent)
  $ = (s) -> root.querySelector s

  loaded = {}
  load-script = (url) -> loaded[url] ?= new Promise (res, rej) ->
    s = document.createElement \script
    s <<< {src: url, onload: res, onerror: -> rej new Error("load #url failed")}
    document.head.appendChild s

  # --- 辨識引擎 ----------------------------------------------------------------
  # BarcodeDetector ( Chrome / Edge / Android / Safari 17+ 部分平台 ). 回傳 detector 或 null
  native = do ->
    if !window.BarcodeDetector or /[?&]engine=js\b/.test(location.search) => return Promise.resolve null
    BarcodeDetector.getSupportedFormats!
      .then (fs) ->
        f = if mode == \qr => fs.filter(-> it == \qr_code) else fs
        if f.length => new BarcodeDetector(formats: f) else null
      .catch -> null

  # ZXing 的格式名 ( EAN_13 ) 轉成 BarcodeDetector 的寫法 ( ean_13 )
  zx-reader = null
  zxing = ->
    load-script('/assets/lib/@zxing/library/main/index.min.js').then ->
      if zx-reader => return zx-reader
      Z = window.ZXing
      hints = new Map!
      hints.set Z.DecodeHintType.TRY_HARDER, true
      hints.set Z.DecodeHintType.POSSIBLE_FORMATS, <[
        QR_CODE DATA_MATRIX AZTEC PDF_417 EAN_13 EAN_8 UPC_A UPC_E CODE_128 CODE_39 CODE_93 ITF CODABAR RSS_14
      ]>.map(-> Z.BarcodeFormat[it])
      zx-reader := new Z.MultiFormatReader!
      zx-reader.setHints hints
      zx-reader

  # canvas -> 灰階 -> ZXing
  zx-decode = (cv) -> zxing!then (reader) ->
    Z = window.ZXing
    {width: w, height: h} = cv
    d = cv.getContext(\2d).getImageData(0, 0, w, h).data
    g = new Uint8ClampedArray w * h
    for i from 0 til w * h => g[i] = (d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29) .>>. 8
    try
      r = reader.decode new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.RGBLuminanceSource(g, w, h)))
      [{format: Z.BarcodeFormat[r.getBarcodeFormat!].toLowerCase!, text: r.getText!}]
    catch
      []

  # jsQR 1.4 在部分圖片會丟例外, 當成讀不到
  js-qr = (cv) -> load-script('/assets/lib/jsqr/main/jsQR.js').then ->
    d = cv.getContext(\2d).getImageData 0, 0, cv.width, cv.height
    r = try
      jsQR d.data, cv.width, cv.height, inversionAttempts: \attemptBoth
    catch
      null
    if r and r.data => [{format: \qr_code, text: r.data}] else []

  js-decode = (cv) -> if mode == \qr => js-qr(cv) else zx-decode(cv)

  # 把來源 ( video / image ) 畫成最長邊 max 的 canvas
  to-canvas = (src, w, h, max) ->
    k = Math.min 1, max / Math.max(w, h)
    cv = document.createElement \canvas
    cv <<< width: Math.round(w * k), height: Math.round(h * k)
    ctx = cv.getContext \2d, willReadFrequently: true
    ctx.fillStyle = \#fff
    ctx.fillRect 0, 0, cv.width, cv.height
    ctx.drawImage src, 0, 0, cv.width, cv.height
    cv

  # 圖片: 原生的先試; 讀不到再用 js 版以幾種大小試 ( jsQR 對太大或太小的圖都容易失敗 )
  decode-image = (img, w, h) ->>
    det = await native
    if det =>
      try
        rs = await det.detect img
        if rs.length => return rs.map -> {format: it.format, text: it.rawValue}
      catch
    sizes = [1000, 800, 640, 480, 360, 1600].filter -> it <= Math.max(w, h) * 1.5
    if !sizes.length => sizes = [Math.max(w, h)]
    for max in sizes
      rs = await js-decode to-canvas(img, w, h, max)
      if rs.length => return rs
    # QR Code: jsQR 讀不到 ( 例: 圓角的點 ) 時再用 ZXing 試
    if mode == \qr => for max in sizes
      rs = (await zx-decode to-canvas(img, w, h, max)).filter(-> it.format == \qr_code)
      if rs.length => return rs
    []

  # --- 結果 -------------------------------------------------------------------
  pretty = (f) ->
    m = qr_code: 'QR Code', ean_13: 'EAN-13', ean_8: 'EAN-8', upc_a: 'UPC-A', upc_e: 'UPC-E', code_128: 'Code 128'
    m <<< code_39: 'Code 39', code_93: 'Code 93', itf: 'ITF', codabar: 'Codabar', data_matrix: 'Data Matrix', aztec: 'Aztec', pdf417: 'PDF417', pdf_417: 'PDF417', rss_14: 'GS1 DataBar'
    m[f] or (f or '').toUpperCase!replace(/_/g, '-')

  el = (tag, cls, text) ->
    n = document.createElement tag
    if cls => n.className = cls
    if text? => n.textContent = text
    n

  # Wi-Fi 字串 ( WIFI:T:WPA;S:name;P:pass;; ) 拆成欄位, 處理反斜線跳脫
  parse-wifi = (s) ->
    ret = {}
    body = s.replace /^WIFI:/i, ''
    re = /([A-Z]+):((?:\\.|[^;])*);/gi
    while (m = re.exec body) => ret[m.1.toUpperCase!] = m.2.replace /\\(.)/g, '$1'
    ret

  # 內容的種類與顯示的欄位
  describe = (text) ->
    t = text.trim!
    if /^https?:\/\//i.test(t) => kind: \url
    else if /^WIFI:/i.test(t) =>
      w = parse-wifi t
      kind: \wifi, kv: [[L['wifi-ssid'], w.S or ''], [L['wifi-pass'], w.P or '—'], [L['wifi-sec'], w.T or 'nopass']] ++ (if w.H == \true => [[L['wifi-hidden'], '✓']] else [])
    else if /^BEGIN:VCARD/i.test(t) => kind: \vcard
    else if /^mailto:/i.test(t) => kind: \email
    else if /^tel:/i.test(t) => kind: \phone
    else if /^(smsto|sms):/i.test(t) => kind: \sms
    else if /^geo:/i.test(t) => kind: \geo
    else kind: \text

  results = $('.tc-results')
  last = {}
  add-result = (r, src) ->
    # macOS 等平台把 UPC-A 讀成 0 開頭的 EAN-13, 改回 UPC-A
    if r.format == \ean_13 and /^0\d{12}$/.test(r.text) => r = format: \upc_a, text: r.text.slice(1)
    # 相機連續讀到同一個時不重複加 ( 3 秒內 )
    key = "#{r.format}|#{r.text}"
    now = Date.now!
    if src == \cam and last[key] and now - last[key] < 3000 => last[key] = now; return
    last[key] = now
    d = describe r.text
    card = el \div, 'tc-result'
    head = el \div, 'tc-r-head'
    head.appendChild el(\span, 'badge badge-dark', pretty r.format)
    head.appendChild el(\span, 'badge badge-light', L["k-#{d.kind}"] or d.kind)
    head.appendChild el(\span, 'tc-r-time', new Date!toLocaleTimeString!)
    card.appendChild head
    if d.kv =>
      dl = el \dl, 'tc-r-kv'
      for [k, v] in d.kv => dl.appendChild el(\dt, null, k); dl.appendChild el(\dd, null, v)
      card.appendChild dl
    card.appendChild el(\pre, 'tc-r-text', r.text)
    act = el \div, 'tc-r-act'
    copy = el \button, 'btn btn-sm btn-dark', ''
    copy.innerHTML = "<i class=\"fa fa-copy\"></i> #{L.copy}"
    copy.addEventListener \click, ->
      done = -> copy.innerHTML = "<i class=\"fa fa-check\"></i> #{L.copied}"; setTimeout (-> copy.innerHTML = "<i class=\"fa fa-copy\"></i> #{L.copy}"), 1500
      if navigator.clipboard?writeText =>
        navigator.clipboard.writeText(r.text).then done, ->
          fallback-copy r.text
          done!
      else
        fallback-copy r.text
        done!
    act.appendChild copy
    # 網址: 顯示主機名稱, 由使用者自己決定要不要打開 ( 不自動開啟 )
    if d.kind == \url =>
      try
        u = new URL r.text.trim!
        info = el \div, 'tc-r-url'
        info.appendChild document.createTextNode "#{L['link-check']} "
        info.appendChild el(\b, null, u.hostname)
        card.appendChild info
        a = el \a, 'btn btn-sm btn-outline-dark', ''
        a <<< href: u.href, target: \_blank, rel: 'noopener noreferrer nofollow'
        a.innerHTML = "<i class=\"fa fa-external-link\"></i> #{L['open-link']}"
        act.appendChild a
      catch
    card.appendChild act
    results.insertBefore card, results.firstChild
    $('.tc-results-head').classList.remove \d-none
    if src == \cam and navigator.vibrate => navigator.vibrate 60
    if typeof gtag == \function => gtag \event, \code_scan, {mode, src, format: r.format}

  fallback-copy = (text) ->
    ta = el \textarea
    ta.value = text
    document.body.appendChild ta
    ta.select!
    document.execCommand \copy
    ta.remove!

  msg = (text, err) ->
    m = $('.tc-msg')
    m.textContent = text or ''
    m.classList.toggle \err, !!err

  $('.tc-clear').addEventListener \click, ->
    results.innerHTML = ''
    last := {}
    $('.tc-results-head').classList.add \d-none

  # --- 圖片 ( 上傳 / 拖放 / 貼上 ) --------------------------------------------------
  handle-file = (file) ->
    if !file or !/^image\//.test(file.type) => return msg L['err-notimg'], true
    msg ''
    url = URL.createObjectURL file
    img = new Image!
    img.onload = ->>
      $('.tc-shot').src = url
      $('.tc-shot').classList.remove \d-none
      rs = await decode-image img, img.naturalWidth, img.naturalHeight
      if !rs.length => return msg L["none-found-#mode"]
      rs.map -> add-result it, \img
    img.onerror = -> msg L['err-notimg'], true
    img.src = url

  drop = $('.tc-drop')
  input = $('[name=file]')
  drop.addEventListener \click, -> input.click!
  drop.addEventListener \keydown, (e) -> if e.key in [\Enter ' '] =>
      e.preventDefault!
      input.click!
  input.addEventListener \change, -> handle-file @files.0; @value = ''
  drop.addEventListener \dragover, (e) -> e.preventDefault!; drop.classList.add \over
  drop.addEventListener \dragleave, -> drop.classList.remove \over
  drop.addEventListener \drop, (e) ->
    e.preventDefault!
    drop.classList.remove \over
    handle-file e.dataTransfer?files?0
  document.addEventListener \paste, (e) ->
    items = Array.from(e.clipboardData?items or [])
    if !(item = items.find(-> it.kind == \file and /^image\//.test it.type)) => return
    e.preventDefault!
    handle-file item.getAsFile!

  # --- 相機 --------------------------------------------------------------------
  video = $('video')
  stream = null
  timer = null
  busy = false
  cam-ui = (show) ->
    $('.tc-cam').classList.toggle \d-none, !show
    $('.tc-cam-start').classList.toggle \d-none, show
  stop-cam = ->
    clearTimeout timer
    if stream => stream.getTracks!forEach -> it.stop!
    stream := null
    video.srcObject = null
    cam-ui false
  cam-error = (e) ->
    stop-cam!
    key = switch e?name
    | \NotAllowedError, \SecurityError => \err-denied
    | \NotFoundError, \OverconstrainedError, \DevicesNotFoundError => \err-nocam
    | \NotReadableError, \TrackStartError, \AbortError => \err-busy
    | \Insecure => \err-insecure
    | \NoApi => \err-noapi
    | otherwise => \err-other
    msg L[key], true

  # 每 0.2 秒取一張辨識; 相機持續開著, 讀到的結果加到下方
  tick = ->>
    if !stream => return
    if !busy and video.readyState >= 2 and video.videoWidth =>
      busy := true
      try
        det = await native
        rs = if det => (await det.detect video).map(-> {format: it.format, text: it.rawValue})
        else await js-decode to-canvas(video, video.videoWidth, video.videoHeight, 800)
        rs.map -> add-result it, \cam
      catch e
        console.warn e
      busy := false
    timer := setTimeout tick, 200

  start-cam = (device-id) ->>
    msg ''
    $('.tc-shot').classList.add \d-none
    if !window.isSecureContext => return cam-error name: \Insecure
    if !navigator.mediaDevices?getUserMedia => return cam-error name: \NoApi
    if stream => stream.getTracks!forEach -> it.stop!
    try
      video-c = if device-id => {deviceId: {exact: device-id}} else {facingMode: {ideal: \environment}}
      video-c <<< width: {ideal: 1280}, height: {ideal: 720}
      stream := await navigator.mediaDevices.getUserMedia {video: video-c, audio: false}
      video.srcObject = stream
      video.setAttribute \playsinline, ''
      video.muted = true
      cam-ui true
      await video.play!
      # 多個相機時可以切換 ( 取得權限後才看得到名稱 )
      devs = (await navigator.mediaDevices.enumerateDevices!).filter(-> it.kind == \videoinput)
      sel = $('[name=camera]')
      cur-id = stream.getVideoTracks!0?getSettings!?deviceId
      sel.innerHTML = ''
      devs.forEach (d, i) ->
        o = el \option, null, d.label or "#{L.camera} #{i + 1}"
        o.value = d.deviceId
        if d.deviceId == cur-id => o.selected = true
        sel.appendChild o
      sel.classList.toggle \d-none, devs.length < 2
      clearTimeout timer
      tick!
    catch e
      cam-error e

  $('.tc-cam-start').addEventListener \click, -> start-cam!
  $('.tc-cam-stop').addEventListener \click, stop-cam
  $('[name=camera]').addEventListener \change, -> start-cam @value
  # 切到別的分頁時關掉相機
  document.addEventListener \visibilitychange, -> if document.hidden and stream => stop-cam!
