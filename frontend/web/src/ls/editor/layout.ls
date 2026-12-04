# 編輯中效果的位置與匯出範圍
#
# - 位置: 在預覽上拖曳文字可微調位置 ( 修正字型基線造成的偏移 ). 效果的圖形 ( defs 以外 ) 包進
#   g.mt-offset, 以 translate 移動整組, 效果內部的座標 ( filter / gradient / getBBox ) 都不受影響.
#   換效果時歸零.
# - 匯出範圍 ( download.ls 的 prepare ): 以文字的外框為準, 四周加上 padding.
#   範圍跟著「拖曳前」的文字走, 拖曳就是在範圍內移動文字. 預覽上以虛線框標出.
# - 匯出尺寸 ( size ): 選了固定尺寸 ( 例: YouTube 縮圖 1280 x 720, 清單見 src/pug/modules/mt/sizes.pug ) 時,
#   範圍以文字 ( 含 padding ) 為中心往外補到該比例, 匯出的圖就是那個尺寸 ( 不用倍率 ).
#   網址的 ?sz=<key> 會選好尺寸 ( 例: 樣版的連結 )
# - 匯出設定 ( padding / 倍率 / 尺寸 ) 記在 localStorage.
SVGNS = \http://www.w3.org/2000/svg
# 這些不是圖形, 不包進 g.mt-offset
NON-GRAPHIC = <[defs style filter linearGradient radialGradient pattern mask clipPath symbol title desc metadata script]>

load-opt = ->
  try JSON.parse(localStorage.getItem(\mt-export) or '{}') catch e => {}

window.mt-frame = frame = do
  offset: {x: 0, y: 0}
  opt: {padding: 20, scale: 1, size: '', interval: 1000} <<< load-opt!
  # 目前選的固定尺寸 {key, w, h}, 沒有 ( 依文字大小 ) 時為 null. 尺寸由 Size 選單的 option 讀出
  size: ->
    if !(@opt.size and o = document.querySelector "\#export-size [data-value=\"#{@opt.size}\"]") => return null
    {key: @opt.size, w: +o.dataset.w, h: +o.dataset.h}
  svg: -> document.querySelector '#cooltext svg'
  # 打開效果時 ( index.ls 的 open-effect ) 呼叫: 把圖形包進 g.mt-offset, 位置歸零
  init: (svg) ->
    g = document.createElementNS SVGNS, \g
    g.setAttribute \class, \mt-offset
    for n in Array.from(svg.childNodes) when !(n.nodeType == 1 and n.localName in NON-GRAPHIC) => g.appendChild n
    svg.appendChild g
    # 效果原本的 viewBox ( 通常 0 0 500 150 ), 預覽高度依匯出範圍延伸時以它為準 ( fit )
    svg.dataset.vb = svg.getAttribute(\viewBox) or '0 0 500 150'
    # 虛線框: 深色實線上疊白色虛線, 任何背景都看得到 ( css: .mt-crop )
    crop = document.createElementNS SVGNS, \g
    crop.setAttribute \class, \mt-crop
    crop.innerHTML = '<rect class="under"/><rect class="over"/>'
    svg.appendChild crop
    @offset = {x: 0, y: 0}
    @apply!
  # 文字的外框 ( 根座標, 含效果內部的 transform ), 扣掉拖曳的位移 = 匯出範圍的中心
  box: (svg = @svg!) ->
    if !(svg and ctm = svg.getScreenCTM!) => return null
    rs = Array.from(svg.querySelectorAll \text).map(-> it.getBoundingClientRect!).filter(-> it.width and it.height)
    if !rs.length => return null
    [x1, y1] = [Math.min(...rs.map (.left)), Math.min(...rs.map (.top))]
    [x2, y2] = [Math.max(...rs.map (.right)), Math.max(...rs.map (.bottom))]
    [x1, x2] = [x1, x2].map -> (it - ctm.e) / ctm.a
    [y1, y2] = [y1, y2].map -> (it - ctm.f) / ctm.d
    p = +@opt.padding or 0
    b = {x: x1 - p - @offset.x, y: y1 - p - @offset.y, width: x2 - x1 + 2 * p, height: y2 - y1 + 2 * p}
    if !(s = @size!) => return b
    # 固定尺寸: 以中心為準, 較短的一邊補到 s.w : s.h
    [cx, cy, r] = [b.x + b.width / 2, b.y + b.height / 2, s.w / s.h]
    [w, h] = if b.width / b.height < r => [b.height * r, b.height] else [b.width, b.width / r]
    {x: cx - w / 2, y: cy - h / 2, width: w, height: h}
  apply: ->
    if !(svg = @svg!) => return
    if (g = svg.querySelector \.mt-offset) => g.setAttribute \transform, "translate(#{@offset.x},#{@offset.y})"
    if (btn = document.querySelector \#editor-reset-offset) => btn.classList.toggle \d-none, !(@offset.x or @offset.y)
    @refresh!
  # 更新虛線框. 字型載入 / 參數改變後外框會變, 這裡 debounce
  refresh: ->
    clearTimeout @_timer
    @_timer = setTimeout (~>
      if !((svg = @svg!) and crop = svg.querySelector \.mt-crop) => return
      rects = Array.from(crop.children)
      if !(b = @box svg) => return rects.map -> it.setAttribute \width, 0
      for r in rects => for k,v of b => r.setAttribute k, v
      @fit svg, b
      # 多張圖的按鈕對齊虛線框 ( frames.ls )
      window.mt-frames?place!
      window.mt-frames?touch!
    ), 60
  # 預覽的高度: 匯出範圍 ( padding 大 / 多行文字 / 固定尺寸 ) 超出效果原本的畫面時, 延伸 viewBox 與 #cooltext 的高度,
  # 縮放比例不變 ( 預設高度 170px 對應 viewBox 的 150 單位 ). 左右也超出 ( 例: 長文字 ) 時整個縮小.
  # 高度最多到視窗的一半 ( 例: 直式的 story ), 超過時 svg 以 meet 縮小放進去
  fit: (svg, b) ->
    [x, y, w, h] = svg.dataset.vb.split(/[\s,]+/).map(-> +it)
    x1 = Math.min(x, b.x - 10)
    x2 = Math.max(x + w, b.x + b.width + 10)
    y1 = Math.min(y, b.y - 10)
    y2 = Math.max(y + h, b.y + b.height + 10)
    svg.setAttribute \viewBox, [x1, y1, x2 - x1, y2 - y1].join(' ')
    height = 170 * (y2 - y1) / h * Math.min(1, w / (x2 - x1))
    if (n = document.querySelector \#cooltext) => n.style.height = "#{Math.round Math.min(height, Math.max(170, window.innerHeight * 0.5))}px"
  reset: -> @offset = {x: 0, y: 0}; @apply!
  set-opt: (k, v) ->
    @opt[k] = v
    try localStorage.setItem \mt-export, JSON.stringify(@opt) catch e => null
    @refresh!

# 拖曳 ( 只在編輯時, #cooltext 的 svg 上 ). script 在頁面內容之前載入, DOM 好了才綁定
drag = null
<- document.addEventListener \DOMContentLoaded, _
if (cooltext = document.querySelector \#cooltext) =>
  cooltext.addEventListener \pointerdown, (e) ->
    if !(document.body.classList.contains(\editing) and (svg = frame.svg!) and ctm = svg.getScreenCTM!) => return
    # 多張圖的按鈕 ( frames.ls ) 不拖曳: pointer capture 會讓 click 落在 #cooltext 上
    if e.target.closest \.mt-frames => return
    drag := {x: e.clientX, y: e.clientY, o: {} <<< frame.offset, s: ctm.a}
    cooltext.setPointerCapture e.pointerId
    cooltext.classList.add \dragging
    e.preventDefault!
  cooltext.addEventListener \pointermove, (e) ->
    if !drag => return
    frame.offset = x: drag.o.x + (e.clientX - drag.x) / drag.s, y: drag.o.y + (e.clientY - drag.y) / drag.s
    frame.apply!
  end = (e) ->
    if !drag => return
    drag := null
    cooltext.classList.remove \dragging
    mt-track \offset, {effect: editor.effects.type}
  cooltext.addEventListener \pointerup, end
  cooltext.addEventListener \pointercancel, end

if document.fonts => document.fonts.addEventListener \loadingdone, -> frame.refresh!

# 匯出設定的輸入框 ( src/pug/modules/mt/editor.pug )
if (n = document.querySelector '#export-padding-slider .irs-input input') =>
  $(n)
    ..val frame.opt.padding
    ..ionRangeSlider do
      min: 0, max: 200, step: 1
      onChange: (data) -> frame.set-opt \padding, data.from
if (n = document.querySelector \#export-scale) =>
  n.value = "#{frame.opt.scale}"
  n.addEventListener \change, -> frame.set-opt \scale, +n.value or 1
if (n = document.querySelector \#export-size) =>
  item = (v) -> n.querySelector "[data-value=\"#v\"]"
  # 網址指定的尺寸 ( ?sz=<key> ) 優先
  if (m = /[?&]sz=([^&]+)/.exec location.search) and item(decodeURIComponent m.1) =>
    frame.opt.size = decodeURIComponent m.1
  if !item(frame.opt.size) => frame.opt.size = ''
  # 按鈕顯示目前的尺寸, 選單標出選中的項目
  size-changed = ->
    cur = item(frame.opt.size) or item("")
    n.querySelector(\.dropdown-toggle).textContent = cur.dataset.name
    Array.from(n.querySelectorAll \.dropdown-item).map -> it.classList.toggle \active, it == cur
    if (s = document.querySelector \.mt-export-scale) => s.classList.toggle \disabled, !!frame.opt.size
  size-changed!
  n.addEventListener \click, (e) ->
    if !(d = e.target.closest \.dropdown-item) => return
    e.preventDefault!
    frame.set-opt \size, d.dataset.value
    size-changed!
    mt-track \export_size, {size: d.dataset.value or \fit, effect: editor.effects.type}
  frame.on-size = size-changed
