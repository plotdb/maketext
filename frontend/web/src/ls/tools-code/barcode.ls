# 條碼產生器 ( /tools/barcode-generator/, 頁面 src/pug/tools/barcode-generator.pug ).
# 以 JsBarcode 畫成 SVG ( 預覽與 SVG 下載 ) 或 canvas ( PNG, 依倍率放大重畫, 不是把小圖放大 ).
# EAN-13 / EAN-8 / UPC-A / ITF-14 是 GS1 號碼: 少一碼時自動補檢查碼, 給完整號碼時驗證檢查碼.
# Code 128 只能放 ASCII, Code 39 檢查可用的字元.
# Codabar 沒有提供: ZXing ( js ) 與 macOS 的 BarcodeDetector 都讀不回 JsBarcode 產生的 Codabar, 無法驗證. 全部在瀏覽器裡執行.

do ->
  root = document.getElementById \tc-bar
  L = JSON.parse(document.getElementById(\tc-i18n).textContent)
  $ = (s) -> root.querySelector s
  val = (name) -> root.querySelector("[name=#name]")
  v = (name) -> val(name).value
  chk = (name) -> val(name).checked
  fmt = (s, o) -> s.replace /\{(\w+)\}/g, (m, k) -> if o[k]? => o[k] else m

  # GS1 檢查碼: 由右往左, 權重 3, 1, 3, 1 ...
  gs1-check = (body) ->
    sum = 0
    for d, i in body.split('').reverse! => sum += (+d) * (if i % 2 == 0 => 3 else 1)
    (10 - sum % 10) % 10

  # n: 不含檢查碼的位數
  gs1 = (n) -> (raw) ->
    s = raw.replace /[\s-]/g, ''
    if !s => return {}
    if !/^\d+$/.test(s) => return err: L['err-digits']
    if s.length == n =>
      c = gs1-check s
      return value: s + c, note: fmt(L['note-added'], d: c)
    if s.length == n + 1 =>
      c = gs1-check s.slice(0, n)
      if +s[n] != c => return err: fmt(L['err-check'], d: s[n], c: c, v: s.slice(0, n) + c)
      return value: s, note: fmt(L['note-ok'], d: c)
    err: fmt(L['err-len'], n: n, m: n + 1)

  formats =
    CODE128: (raw) ->
      if !raw => return {}
      if !/^[\x20-\x7E]+$/.test(raw) => return err: L['err-ascii']
      value: raw
    EAN13: gs1 12
    UPC: gs1 11
    EAN8: gs1 7
    ITF14: gs1 13
    CODE39: (raw) ->
      s = raw.toUpperCase!
      if !s => return {}
      if !/^[0-9A-Z\-. $\/+%]+$/.test(s) => return err: L['err-code39']
      value: s, note: if s != raw => L['note-upper'] else ''

  # JsBarcode 的選項. k: PNG 倍率
  opts = (k = 1) ->
    format: v(\format)
    width: +v(\barWidth) * k
    height: +v(\barHeight) * k
    displayValue: chk(\showText)
    fontSize: +v(\fontSize) * k
    textMargin: 2 * k
    margin: +v(\margin) * k
    lineColor: v(\fg)
    background: if chk(\transparent) => \transparent else v(\bg)
    font: \monospace
    mod43: v(\format) == \CODE39 and chk(\mod43)

  # JsBarcode 畫在不掛在頁面上的 svg, 預覽用 <img> 顯示 ( inline SVG 的文字會被站上的樣式影響 )
  svg = document.createElementNS 'http://www.w3.org/2000/svg', \svg
  preview = $('.tc-bar-preview img')
  preview-url = null
  show-preview = ->
    [w, h] = [parseFloat(svg.getAttribute \width), parseFloat(svg.getAttribute \height)]
    svg.setAttribute \viewBox, "0 0 #w #h"
    if preview-url => URL.revokeObjectURL preview-url
    preview-url := URL.createObjectURL new Blob([new XMLSerializer!serializeToString svg], type: 'image/svg+xml')
    preview.src = preview-url
    preview.style.width = "#{w}px"
  cur = null
  note = (text, err) ->
    n = $('.tc-check-digit')
    n.textContent = text or ''
    n.classList.toggle \err, !!err
  enable-dl = (ok) -> root.querySelectorAll('.tc-dl .btn, .tc-dl select').forEach (n) ->
    n.classList.toggle \disabled, !ok
    n.disabled = !ok

  update = ->
    f = v \format
    # 各格式的說明與範例
    $('.tc-format-hint').textContent = L["h-#f"] or ''
    val(\text).placeholder = L["p-#f"] or ''
    $('.tc-mod43').classList.toggle \d-none, f != \CODE39
    r = formats[f](val(\text).value)
    cur := null
    if r.err or !r.value =>
      note r.err, true
      preview.style.display = \none
      $('.tc-empty').classList.toggle \d-none, !!r.err
      return enable-dl false
    ok = true
    try
      JsBarcode svg, r.value, opts! <<< valid: (-> ok := it)
    catch e
      ok = false
    if !ok =>
      note L['err-invalid'], true
      preview.style.display = \none
      return enable-dl false
    show-preview!
    preview.style.display = ''
    $('.tc-empty').classList.add \d-none
    note r.note
    cur := r.value
    enable-dl true

  save = (blob, name) ->
    a = document.createElement \a
    a <<< href: URL.createObjectURL(blob), download: name
    document.body.appendChild a
    a.click!
    setTimeout (-> URL.revokeObjectURL a.href; a.remove!), 1000
  file-name = -> "barcode-#{v(\format).toLowerCase!}-#{cur.replace(/[^a-zA-Z0-9-]+/g, '_').slice(0, 40)}"
  track = (kind) -> if typeof gtag == \function => gtag \event, \barcode_download, {kind, format: v(\format)}
  png-blob = ->
    cv = document.createElement \canvas
    JsBarcode cv, cur, opts(+v(\pngScale))
    new Promise (res) -> cv.toBlob res, 'image/png'

  $('.tc-dl-png').addEventListener \click, ->
    if !cur => return
    png-blob!then (b) -> save b, "#{file-name!}.png"
    track \png
  $('.tc-dl-svg').addEventListener \click, ->
    if !cur => return
    s = new XMLSerializer!serializeToString svg
    save new Blob(["<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" + s], type: 'image/svg+xml'), "#{file-name!}.svg"
    track \svg
  $('.tc-copy-img').addEventListener \click, ->
    if !cur or !(window.ClipboardItem and navigator.clipboard?write) => return
    btn = @
    navigator.clipboard.write [new ClipboardItem('image/png': png-blob!)]
      .then ->
        btn.innerHTML = "<i class=\"fa fa-check\"></i> #{L.copied}"
        setTimeout (-> btn.innerHTML = '<i class="fa fa-copy"></i>'), 1500
      .catch -> console.warn it
    track \copy

  # 換格式時帶入該格式的範例 ( 原本的內容不合格式時 )
  val(\format).addEventListener \change, ->
    f = v \format
    r = formats[f](val(\text).value)
    if r.err and L["p-#f"] => val(\text).value = L["p-#f"]
  root.addEventListener \input, (e) -> if e.target.name != \pngScale => update!
  root.addEventListener \change, (e) -> if e.target.name != \pngScale => update!
  update!
