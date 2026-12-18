# 海報編輯 POC ( /poster/, src/pug/poster/index.pug ): 背景 + 插圖 ( art.ls ) + 文字效果 ( src/effects ) 組成一張海報.
#
# 海報是一個 svg ( #pt-svg, viewBox 為海報尺寸 ), 每個圖層一個 g.pt-layer, 以 translate / rotate / scale 擺放, 中心點在 ( x, y ):
#  - 插圖: viewBox 200 的 svg 內容, 往左上移 100 使中心在原點. s = 寬度 / 200
#  - 文字: 效果的 svg 內容 ( 文字在 250, 75 ), 往左上移 ( 250, 75 ). s = 字級 / 64 ( 效果的 text 都是 64px )
#    效果裡的 id ( filter / gradient 等 ) 加上圖層的前綴, 同一個效果用兩次也不會互相影響
# 選取框畫在 #pt-sel ( 海報座標, 手把大小不隨縮放改變 ), 拖曳圖層移動, 右下角縮放, 上方的圓點旋轉.
# 下載 PNG: 複製 svg, 文字轉成 path ( opentype, 同 editor 的 download.ls ), 畫到 canvas
SVGNS = \http://www.w3.org/2000/svg
XLINK = \http://www.w3.org/1999/xlink
FONT-LINKS = 'https://xlfont.maketext.io/links'
ART = window.poster-art
TEMPLATES = window.poster-templates
SIZES =
  * key: \square, name: 'Square 1:1', w: 1080, h: 1080
  * key: \portrait, name: 'Portrait 4:5', w: 1080, h: 1350
  * key: \story, name: 'Story 9:16', w: 1080, h: 1920
  * key: \wide, name: 'Wide 16:9', w: 1920, h: 1080
XFL-BASE = 'https://xlfont.maketext.io'
# 有背景矩形或外層 g 的效果, 疊在海報上會蓋住下面的東西, 先不列
SKIP = <[brick-neon cloud confetti echo frosted galaxy groovy highlighter led love manga pumpkin rain sakura shadow sunset synthwave underwater vintage goldstamp]>

$$ = (s, n = document) -> Array.from n.querySelectorAll(s)
$1 = (s, n = document) -> n.querySelector s
el = (tag, attrs = {}) ->
  n = document.createElementNS SVGNS, tag
  for k, v of attrs => n.setAttribute k, v
  n

# 字型 ( 同 editor 的 font.ls ): 等字型檔真的可用再回傳
font-cache = {}
load-font = (name) ->
  if font-cache[name] => return that
  path = if '/' in name => name else "#name/normal/400.ttf"
  font-cache[name] = xfl.load {path: "#FONT-LINKS/#{encodeURI path}", name}
    .then (f) -> document.fonts.load("64px \"#{f.cssName}\"").then -> f
    .catch (e) ->
      delete font-cache[name]
      Promise.reject e

# 效果 svg 裡的 id 加上前綴, 連同參照 ( url(#id), href="#id" ) 一起改
scope-ids = (html, pre) ->
  ids = Array.from(html.matchAll /\sid="([^"]+)"/g).map (m) -> m.1
  for id in ids
    esc = id.replace /[.*+?^${}()|[\]\\]/g, '\\$&'
    html = html
      .replace new RegExp('id="' + esc + '"', 'g'), 'id="' + pre + id + '"'
      .replace new RegExp('#' + esc + '(?=[)"\'\\s])', 'g'), '#' + pre + id
  html

# 效果名稱: effect.yaml 沒寫 name 的用 key ( 例: retro-chrome -> Retro Chrome )
fx-name = (k) -> effects[k]?name or k.split('-').map(-> it.0.toUpperCase! + it.slice 1).join(' ')

paint = (s, cs) -> s.replace /\{(\d)\}/g, (m, i) -> cs[+i - 1] or '#000'

st = w: 1080, h: 1350, bg: {c1: '#ffffff', c2: '#ffffff'}, layers: [], sel: null
uid = 0
svg = $1 \#pt-svg
layer-root = $1 \#pt-layers
sel-root = $1 \#pt-sel
cur = -> st.layers.find (-> it.id == st.sel)

# ---- 圖層 ----
place = (l) ->
  # 翻轉 ( fh / fv ) 以負的縮放, 透明度 ( op ) 放在圖層的 g 上
  l.node.setAttribute \transform, "translate(#{l.x} #{l.y}) rotate(#{l.r or 0}) scale(#{l.s * (if l.fh => -1 else 1)} #{l.s * (if l.fv => -1 else 1)})"
  if l.op? and l.op < 1 => l.node.setAttribute \opacity, l.op else l.node.removeAttribute \opacity
  if l.id == st.sel =>
    draw-sel!
    sync-transform!

fill-art = (l) ->
  l.inner.setAttribute \transform, 'translate(-100 -100)'
  l.inner.innerHTML = paint(ART[l.key].svg, l.colors)

fill-text = (l) ->
  ver = l.ver = (l.ver or 0) + 1
  fx = effects[l.effect]
  # 字型: 字型選擇器選的 ( font-pick, xfl 的字型物件 ) > 樣版寫的名稱 ( font ) > 效果的預設字型
  font = if l.font-pick => document.fonts.load("64px \"#{that.cssName}\"").then(-> l.font-pick) else load-font(l.font or fx.font)
  Promise.all [mteffect.load(l.effect), font.catch(-> null)]
    .then ([e, f]) ->
      if ver != l.ver => return
      body = scope-ids(e.html, "pt#{l.id}-").replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
      l.inner.setAttribute \transform, 'translate(-250 -75)'
      l.inner.innerHTML = body
      l.fx = e
      l.font-obj = f
      texts = $$ \text, l.inner
      texts.map -> mt-set-text it, l.text
      if f => texts.map -> it.style.fontFamily = "\"#{f.cssName}\""
      if e.js and e.js.watch and Object.keys(l.params).length =>
        try e.js.watch l.params, {}, l.inner
        catch err => console.warn "[poster] watch", err
      if l.id == st.sel =>
        draw-sel!
        panel!
    .catch (e) -> console.warn "[poster] effect", e

# AI 生成的插圖 ( tool/maketext/gen-poster-art.py, static/assets/poster/art/ ): 以 <image> 放 svg ( 沒有 svg 的用 png ),
# 中心在原點. 匯出時由 download-png 轉成 data url
ART-BASE = '/assets/poster/art'
LIB = {art: {}, bg: {}}
art-url = (a) -> "#ART-BASE/#{a.key}.#{if a.svg => 'svg' else 'png'}"
fill-img = (l) ->
  a = LIB.art[l.key]
  l.inner.innerHTML = ''
  l.inner.appendChild el \image, {href: art-url(a), x: -a.w / 2, y: -a.h / 2, width: a.w, height: a.h}

fill = (l) ->
  switch l.type
  | \art => fill-art l
  | \img => fill-img l
  | otherwise => fill-text l

add-layer = (o, opt = {}) ->
  l = {id: ++uid, x: st.w / 2, y: st.h / 2, r: 0, params: {}} <<< o
  if l.type == \art =>
    l.colors = (l.colors or ART[l.key].colors).slice!
    l.s = (l.w or 300) / 200
  else if l.type == \img =>
    l.s = (l.w or 300) / LIB.art[l.key].w
  else
    l.s = (l.size or 96) / 64
    l.text ?= 'Your Text'
  delete l.w; delete l.size
  l.node = el \g, {class: "pt-layer pt-#{l.type}", 'data-id': l.id}
  l.inner = el \g
  l.node.appendChild l.inner
  layer-root.appendChild l.node
  st.layers.push l
  place l
  fill l
  if opt.select => select l.id
  l

remove-layer = (l) ->
  l.node.remove!
  st.layers.splice st.layers.indexOf(l), 1
  if st.sel == l.id => select null else if st.tab == \layers => panel!

reorder = (l, d) ->
  i = st.layers.indexOf l
  j = Math.max 0, Math.min(st.layers.length - 1, i + d)
  if i == j => return
  st.layers.splice i, 1
  st.layers.splice j, 0, l
  st.layers.map -> layer-root.appendChild it.node
  if st.tab == \layers => panel!

duplicate = (l) ->
  o = {} <<< l{type, key, effect, text, font, font-pick, r, fh, fv, op}
  o <<< {x: l.x + 40, y: l.y + 40, params: {} <<< l.params}
  if l.type == \art => o <<< {colors: l.colors.slice!, w: l.s * 200}
  else if l.type == \img => o.w = l.s * base-w(l)
  else o.size = l.s * 64
  add-layer o, {select: true}

# ---- 背景與尺寸 ----
set-bg = ->
  stops = $$ '#pt-grad stop'
  stops.0.setAttribute \stop-color, st.bg.c1
  stops.1.setAttribute \stop-color, st.bg.c2
  # 背景圖 ( 選用, 蓋滿海報, 超出的裁掉 )
  img = $1 \#pt-bgimg
  if st.bg.img => img.setAttribute \href, "#ART-BASE/bg/#{st.bg.img}.webp" else img.removeAttribute \href
  img.style.display = if st.bg.img => '' else \none

set-size = (w, h, rescale = true) ->
  if rescale =>
    [kx, ky] = [w / st.w, h / st.h]
    k = Math.min kx, ky
    st.layers.map (l) ->
      l <<< {x: l.x * kx, y: l.y * ky, s: l.s * k}
      place l
  st <<< {w, h}
  svg.setAttribute \viewBox, "0 0 #w #h"
  $1(\#pt-bg).setAttribute \width, w
  $1(\#pt-bg).setAttribute \height, h
  $1(\#pt-bgimg).setAttribute \width, w
  $1(\#pt-bgimg).setAttribute \height, h
  $$('.pt-sizes button').map -> it.classList.toggle \active, (it.dataset.w == "#w" and it.dataset.h == "#h")
  fit-stage!
  draw-sel!

load-template = (t) ->
  st.layers.slice!map -> it.node.remove!
  st.layers = []
  select null
  st.bg = {img: null} <<< t.bg
  set-bg!
  set-size t.w, t.h, false
  t.layers.map -> add-layer({} <<< it)
  $$('.pt-tpl').map -> it.classList.toggle \active, it.dataset.key == t.key
  panel!

# 畫面上的大小: 塞進中間區域
fit-stage = ->
  box = $1 \.pt-stage
  pad = 32
  k = Math.min (box.clientWidth - pad * 2) / st.w, (box.clientHeight - pad * 2) / st.h
  svg.style.width = "#{Math.floor st.w * k}px"
  svg.style.height = "#{Math.floor st.h * k}px"

# ---- 選取框 ----
# 圖層的內容外框 ( 圖層座標, 中心在原點 )
local-box = (l) ->
  b = try l.inner.getBBox!
  catch
    null
  if !b => return null
  if !b.width and !b.height => return null
  [ox, oy] = switch l.type | \art => [-100, -100] | \img => [0, 0] | _ => [-250, -75]
  b = {x: b.x + ox, y: b.y + oy, width: b.width, height: b.height}
  if l.fh => b.x = -(b.x + b.width)
  if l.fv => b.y = -(b.y + b.height)
  b

to-stage = (l, px, py) ->
  a = (l.r or 0) * Math.PI / 180
  [x, y] = [px * l.s, py * l.s]
  [l.x + x * Math.cos(a) - y * Math.sin(a), l.y + x * Math.sin(a) + y * Math.cos(a)]

# 螢幕上 1px 等於海報上幾 px
unit = -> st.w / (svg.clientWidth or st.w)

draw-sel = ->
  sel-root.innerHTML = ''
  if !(l = cur!) or !(b = local-box l) => return
  u = unit!
  pad = 8 * u / l.s
  b = {x: b.x - pad, y: b.y - pad, width: b.width + pad * 2, height: b.height + pad * 2}
  pts = [[b.x, b.y], [b.x + b.width, b.y], [b.x + b.width, b.y + b.height], [b.x, b.y + b.height]].map ([x, y]) -> to-stage l, x, y
  sel-root.appendChild el \polygon, {points: pts.map(-> it.join ',').join(' '), class: \pt-sel-box, 'stroke-width': 2 * u}
  top = to-stage l, b.x + b.width / 2, b.y
  knob = to-stage l, b.x + b.width / 2, b.y - 28 * u / l.s
  sel-root.appendChild el \line, {x1: top.0, y1: top.1, x2: knob.0, y2: knob.1, class: \pt-sel-box, 'stroke-width': 2 * u}
  sel-root.appendChild el \circle, {cx: knob.0, cy: knob.1, r: 9 * u, class: 'pt-handle pt-rotate', 'stroke-width': 2 * u, 'data-act': \rotate}
  # 四個角都可以縮放 ( 以中心為準, 見 pointermove 的 scale ). 游標方向依角度換成 nwse / nesw
  pts.map (p, i) ->
    a = ((l.r or 0) + [225 315 45 135][i] + 360) % 180
    cursor = if a < 22.5 or a >= 157.5 => \ew-resize else if a < 67.5 => \nwse-resize else if a < 112.5 => \ns-resize else \nesw-resize
    sel-root.appendChild el \rect, {x: p.0 - 8 * u, y: p.1 - 8 * u, width: 16 * u, height: 16 * u, rx: 3 * u, class: 'pt-handle pt-scale', 'stroke-width': 2 * u, 'data-act': \scale, style: "cursor:#cursor"}

select = (id) ->
  st.sel = id
  $$('.pt-layer').map -> it.classList.toggle \selected, +it.dataset.id == id
  draw-sel!
  panel!

# ---- 拖曳 ----
to-svg = (e) ->
  p = svg.createSVGPoint!
  p <<< {x: e.clientX, y: e.clientY}
  p.matrixTransform svg.getScreenCTM!inverse!

drag = null
svg.addEventListener \pointerdown, (e) ->
  p = to-svg e
  if (act = e.target.dataset.act) and (l = cur!) =>
    drag := {act, l, p, x: l.x, y: l.y, s: l.s, r: l.r or 0}
  else if (n = e.target.closest \.pt-layer) =>
    l = st.layers.find (-> it.id == +n.dataset.id)
    if st.sel != l.id => select l.id
    drag := {act: \move, l, p, x: l.x, y: l.y}
  else
    select null
    return
  svg.setPointerCapture e.pointerId
  e.preventDefault!
svg.addEventListener \pointermove, (e) ->
  if !drag => return
  p = to-svg e
  {l} = drag
  switch drag.act
  | \move => l <<< {x: drag.x + p.x - drag.p.x, y: drag.y + p.y - drag.p.y}
  | \scale =>
    d0 = Math.hypot drag.p.x - drag.x, drag.p.y - drag.y
    d1 = Math.hypot p.x - drag.x, p.y - drag.y
    l.s = Math.max 0.05, drag.s * d1 / (d0 or 1)
  | \rotate =>
    a0 = Math.atan2 drag.p.y - drag.y, drag.p.x - drag.x
    a1 = Math.atan2 p.y - drag.y, p.x - drag.x
    r = drag.r + (a1 - a0) * 180 / Math.PI
    r = ((r % 360) + 540) % 360 - 180
    # 接近水平 / 每 45 度時吸附
    snap = Math.round(r / 45) * 45
    l.r = if Math.abs(r - snap) < 4 => snap else Math.round r
  place l
svg.addEventListener \pointerup, ->
  if !drag => return
  drag := null
  panel!
svg.addEventListener \dblclick, (e) -> if e.target.closest('.pt-text') => $1('#pt-panel textarea')?focus!

document.addEventListener \keydown, (e) ->
  if /input|textarea|select/i.test(document.activeElement?tagName) or !(l = cur!) => return
  step = if e.shiftKey => 20 else 2
  switch e.key
  | \Delete, \Backspace => remove-layer l
  | \ArrowLeft => l.x -= step
  | \ArrowRight => l.x += step
  | \ArrowUp => l.y -= step
  | \ArrowDown => l.y += step
  | \Escape => select null
  | otherwise => return
  if st.layers.includes(l) => place l
  e.preventDefault!

# ---- 右側面板 ----
esc = (s) -> "#s".replace /[&<>"']/g, (c) -> {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]

# 右側面板的分頁 ( 面板左緣的直立分頁 ): edit 內容 / transform 位置大小角度 / layers 圖層列表
st.tab = \edit
# 圖層的基準寬度: 插圖 200 ( viewBox ), 文字是字級 64
base-w = (l) -> switch l.type | \text => 64 | \img => LIB.art[l.key].w | _ => 200
layer-name = (l) -> switch l.type
  | \text => l.text.split('\n').0 or 'Text'
  | \img => LIB.art[l.key].name
  | _ => ART[l.key].name

# 顏色元件: 同 editor ( +color-input, src/ls/editor/index.ls 的 init-colorpicker ), 色碼輸入框 + 右側色塊, 點了開 ldcolorpicker.
# data-c ( 插圖的第幾色 ) / data-p ( 效果參數 ) / data-bg ( 背景 ) 標示要改的值, 由 init-colors 建立選擇器
color-field = (label, attr, value) -> """
  <div class="pt-f"><label>#{esc label}</label><div class="color"><input class="form-control form-control-sm" #attr value="#value" data-classname="no-button compact-palette flat" data-exclusive="true"><div class="inner" style="background:#value"></div></div></div>
  """

poster-html = -> """
  <h6>Poster</h6>
  <label>Size</label>
  <div class="pt-sizes">#{SIZES.map((s) -> "<button type='button' data-w='#{s.w}' data-h='#{s.h}' class='#{if s.w == st.w and s.h == st.h => 'active' else ''}'>#{s.name}<small>#{s.w}×#{s.h}</small></button>").join('')}</div>
  <div class="pt-grid">
    #{color-field 'Background top', "data-bg='c1'", st.bg.c1}
    #{color-field 'Background bottom', "data-bg='c2'", st.bg.c2}
  </div>
  <p class="pt-hint">Click anything on the poster to edit it, or drag an illustration onto it. Drag to move, use the corners to resize and the dot to rotate. Double-click a text to type.</p>
  """

# 共用: 透明度與翻轉
common-html = (l) -> """
  <div class="pt-grid">
    <div class="pt-f"><label>Opacity <span data-v="op">#{Math.round((l.op ? 1) * 100)}%</span></label><input type="range" min="0" max="100" value="#{Math.round((l.op ? 1) * 100)}" data-k="op"></div>
    <div class="pt-f"><label>Flip</label><div class="btn-group btn-group-sm d-flex">
      <button type="button" class="btn btn-outline-secondary#{if l.fh => ' active' else ''}" data-act="fh" title="Flip horizontally"><i class="fa fa-arrows-h"></i></button>
      <button type="button" class="btn btn-outline-secondary#{if l.fv => ' active' else ''}" data-act="fv" title="Flip vertically"><i class="fa fa-arrows-v"></i></button>
    </div></div>
  </div>
  """

edit-html = (l) ->
  html = "<h6>#{esc(if l.type == \text => fx-name(l.effect) else layer-name(l))}</h6>"
  if l.type == \text =>
    fname = l.font-pick?cssName or l.font or effects[l.effect]?font or ''
    html += """
    <label>Text</label>
    <textarea rows="3" class="form-control" data-k="text">#{esc l.text}</textarea>
    <div class="pt-grid">
    <div class="pt-f"><label>Font#{if l.font-pick or l.font => ' <a href="#" data-act="font-reset">reset</a>' else ''}</label><button type="button" class="btn btn-sm btn-outline-secondary btn-block pt-font" data-act="font" title="#{esc fname}">#{esc fname}</button></div>
    """
    # 效果的參數 ( effect.yaml 的 edit ): 顏色與數值, 跟字型排在同一個兩欄的格子裡
    edit = l.fx?js?edit or {}
    for k, v of edit when v.type in <[color number]>
      val = l.params[k] ? v.default
      if v.type == \color => html += color-field(v.name or k, "data-p='#k'", val)
      else html += "<div class='pt-f'><label>#{esc(v.name or k)}</label><input type='range' data-p='#k' min='#{v.min ? 0}' max='#{v.max ? 10}' step='#{v.step ? 1}' value='#{val}'></div>"
    html += "</div>"
  else if l.type == \img =>
    html += "<p class='pt-hint'>#{LIB.art[l.key].tags.map(esc).join(' · ')}</p>"
  else
    html += "<div class='pt-grid'>#{l.colors.map((c, i) -> color-field("Color #{i + 1}", "data-c='#i'", c)).join('')}</div>"
  html + common-html(l)

# 位置 ( 中心點 ) / 大小 ( 插圖是寬度, 文字是字級 ) / 角度. 拖曳時由 sync-transform 更新數值
transform-html = (l) -> """
  <h6>#{esc layer-name l}</h6>
  <div class="pt-grid">
    <div class="pt-f"><label>X</label><input type="number" class="form-control form-control-sm" data-t="x"></div>
    <div class="pt-f"><label>Y</label><input type="number" class="form-control form-control-sm" data-t="y"></div>
    <div class="pt-f"><label>#{if l.type == \text => 'Font size' else 'Width'}</label><input type="number" min="1" class="form-control form-control-sm" data-t="w"></div>
    <div class="pt-f"><label>Rotate</label><input type="number" min="-180" max="180" class="form-control form-control-sm" data-t="r"></div>
  </div>
  """

# 圖層列表: 上面的在前面. 拖曳排序 ( layer-drag ), 每列有複製與刪除
layers-html = ->
  rows = st.layers.slice!reverse!map (l) ->
    icon = if l.type == \text => 'fa-font' else 'fa-picture-o'
    """<div class="pt-li#{if l.id == st.sel => ' active' else ''}" data-id="#{l.id}" draggable="true">
    <i class="fa fa-bars pt-grip"></i><i class="fa #icon"></i><span>#{esc layer-name l}</span>
    <button type="button" data-act="dup" title="Duplicate"><i class="fa fa-clone"></i></button>
    <button type="button" data-act="del" title="Delete"><i class="fa fa-trash-o"></i></button></div>"""
  "<h6>Layers</h6><div class='pt-lis'>#{rows.join('')}</div><p class='pt-hint'>Drag to reorder. Top of the list is in front.</p>"

sync-transform = ->
  if st.tab != \transform or !(l = cur!) => return
  v = {x: Math.round(l.x), y: Math.round(l.y), w: Math.round(l.s * base-w l), r: Math.round(l.r or 0)}
  for n in $$('[data-t]', panel-root) => if document.activeElement != n => n.value = v[n.dataset.t]

pickers = []
picker-id = 0
# 面板重畫前清掉舊的選擇器 ( 各自在 body 放了一個浮出的面板 )
init-colors = ->
  pickers.map ->
    try it.toggle false
    try it.destroy!
  pickers := []
  # 色盤: 海報上用到的顏色 ( 背景, 插圖, 效果參數 ), 方便配色一致
  pal = [st.bg.c1, st.bg.c2]
  for l in st.layers
    if l.colors => pal ++= l.colors
    for k, v of l.params when /^#/.test(v) => pal.push v
  pal = Array.from(new Set pal.map(-> it.toLowerCase!)).slice 0, 10
  # 每個選擇器各自的 context: 同一個 context 共用色盤, 改一個會連動其它欄位
  $$('.color input', panel-root).map (input, i) ->
    input.dataset.context = "pt-#{++picker-id}"
    value = input.value
    p = new ldcolorpicker input
    p <<< {_input: input, _init: true}
    p.on \change, (c) -> if !p._init => color-change p, ldcolor.web(c)
    pickers.push p
    # 建立後 ( 新的 context ) 會先塞一個隨機色, 下一輪再設回原本的顏色
    setTimeout (->
      p.setPalette {colors: pal.map -> {hex: it}}
      p.setColor value
      input.value = value
      p._init = false
    ), 0

color-change = (p, c) ->
  input = p._input
  input.value = c
  input.nextElementSibling.style.background = c
  l = cur!
  if input.dataset.bg =>
    st.bg[input.dataset.bg] = c
    return set-bg!
  if !l => return
  if input.dataset.c? =>
    l.colors[+input.dataset.c] = c
    return fill-art l
  if input.dataset.p =>
    l.params[input.dataset.p] = c
    if l.fx?js?watch =>
      try l.fx.js.watch {(input.dataset.p): c}, {}, l.inner
      catch err => console.warn "[poster] watch", err

panel = ->
  root = $1 \#pt-panel
  $$('.pt-rtabs button').map -> it.classList.toggle \active, it.dataset.tab == st.tab
  l = cur!
  root.innerHTML = switch
  | st.tab == \layers => layers-html!
  | !l => poster-html!
  | st.tab == \transform => transform-html l
  | otherwise => edit-html l
  sync-transform!
  init-colors!

panel-root = $1 \#pt-panel
panel-root.addEventListener \input, (e) ->
  t = e.target
  l = cur!
  # 顏色欄位直接打色碼
  if t.closest '.color' =>
    if /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(t.value) and (p = pickers.find -> it._input == t) =>
      p.setColor t.value
      color-change p, t.value
    return
  if !l => return
  if t.dataset.p =>
    v = if t.type == \range => +t.value else t.value
    l.params[t.dataset.p] = v
    if l.fx?js?watch =>
      try l.fx.js.watch {(t.dataset.p): v}, {}, l.inner
      catch err => console.warn "[poster] watch", err
    return
  if t.dataset.t and t.value != '' =>
    v = +t.value
    switch t.dataset.t
    | \x => l.x = v
    | \y => l.y = v
    | \w => l.s = Math.max(1, v) / base-w(l)
    | \r => l.r = v
    return place l
  switch t.dataset.k
  | \op =>
    l.op = +t.value / 100
    $1('[data-v=op]', panel-root).textContent = "#{t.value}%"
    place l
  | \text =>
    l.text = t.value
    $$(\text, l.inner).map -> mt-set-text it, l.text
    draw-sel!

panel-root.addEventListener \click, (e) ->
  if (li = e.target.closest '.pt-li') =>
    l = st.layers.find (-> it.id == +li.dataset.id)
    switch e.target.closest('button')?dataset.act
    | \dup => duplicate l
    | \del => remove-layer l
    | otherwise => select l.id
    return
  if !(b = e.target.closest 'button, a') => return
  e.preventDefault!
  if b.dataset.w => return set-size +b.dataset.w, +b.dataset.h
  l = cur!
  switch b.dataset.act
  | \bg-same =>
    st.bg.c2 = st.bg.c1
    set-bg!; panel!
  | \font => choose-font l
  | \font-reset =>
    l <<< {font: null, font-pick: null}
    fill-text l
  | \fh, \fv =>
    l[b.dataset.act] = !l[b.dataset.act]
    b.classList.toggle \active, !!l[b.dataset.act]
    place l

# ---- 字型選擇器 ( 同 editor 的 font.ls, 第一次打開才建立 ) ----
chooser = null
choose-font = (l) ->
  if !chooser =>
    overlay = document.createElement \div
    overlay.className = 'mt-xfc-overlay mt-xfc-hidden'
    overlay.innerHTML = $1(\#mt-xfc-tpl).innerHTML
    document.body.appendChild overlay
    hide = -> overlay.classList.add \mt-xfc-hidden
    overlay.addEventListener \mousedown, (e) -> if e.target == overlay => hide!
    chooser := {overlay, hide, target: null, xfc: new xfc do
      root: overlay.querySelector(\.xfc), meta: "#XFL-BASE/meta", links: "#XFL-BASE/links", init-render: false
    }
    chooser.xfc.on \choose, (font) ->
      chooser.hide!
      if font and (t = chooser.target) and st.layers.includes(t) =>
        t <<< {font-pick: font, font: null}
        fill-text t
    chooser.xfc.init!then ->
      chooser.xfc.meta.family = chooser.xfc.meta.family.filter -> !/^jsMath /.test(it.n)
      chooser.xfc.render!
  chooser.target = l
  chooser.overlay.classList.remove \mt-xfc-hidden

# ---- 左側: 樣版 / 插圖 / 文字 ----
show-tab = (k) ->
  $$('.pt-tabs button').map -> it.classList.toggle \active, it.dataset.tab == k
  $$('.pt-pane').map -> it.classList.toggle \d-none, it.dataset.pane != k

# 樣版的縮圖: 背景與插圖照畫, 文字以一般字型代替 ( 不載入效果 )
tpl-thumb = (t) ->
  body = t.layers.map (l) ->
    if l.type == \img =>
      a = LIB.art[l.key]
      if !a => return ''
      h = l.w * a.h / a.w
      return "<image href='#ART-BASE/#{a.key}.png' x='#{l.x - l.w / 2}' y='#{l.y - h / 2}' width='#{l.w}' height='#h' transform='rotate(#{l.r or 0} #{l.x} #{l.y})'/>"
    if l.type == \art =>
      a = ART[l.key]
      s = l.w / 200
      "<g transform='translate(#{l.x} #{l.y}) rotate(#{l.r or 0}) scale(#s) translate(-100 -100)'>#{paint a.svg, (l.colors or a.colors)}</g>"
    else
      lines = l.text.split '\n'
      lines.map((line, i) -> "<text x='#{l.x}' y='#{l.y + (i - (lines.length - 1) / 2) * l.size * 1.1}' font-size='#{l.size}' font-weight='900' fill='\#fff' stroke='\#000' stroke-width='#{l.size / 14}' paint-order='stroke' style='font-family:Arial Black,sans-serif'>#{esc line}</text>").join('')
  .join ''
  "<svg viewBox='0 0 #{t.w} #{t.h}'><defs><linearGradient id='tg-#{t.key}' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#{t.bg.c1}'/><stop offset='1' stop-color='#{t.bg.c2}'/></linearGradient></defs><rect width='#{t.w}' height='#{t.h}' fill='url(\#tg-#{t.key})'/>#{if t.bg.img => "<image href='#ART-BASE/bg/#{t.bg.img}.webp' width='#{t.w}' height='#{t.h}' preserveAspectRatio='xMidYMid slice'/>" else ''}#body</svg>"

init-panes = ->
  # 用到還沒生成的素材的樣版先不列
  ok = (t) -> (!t.bg.img or LIB.bg[t.bg.img]) and t.layers.every((l) -> l.type != \img or LIB.art[l.key])
  $1('[data-pane=template]').innerHTML = TEMPLATES.filter(ok).map((t) ->
    "<button type='button' class='pt-tpl' data-key='#{t.key}'>#{tpl-thumb t}<span>#{esc t.name}</span></button>"
  ).join('')
  # 插圖: 搜尋框 ( 名稱 / 標籤 ) + 背景圖 + AI 生成的插圖 + 內建的簡單圖形 ( art.ls, 可換色 )
  q = (name, tags = []) -> esc(([name] ++ tags).join(' ').toLowerCase!)
  bgs = [v for k, v of LIB.bg].map((b) -> "<button type='button' draggable='true' class='pt-bgi' data-bg='#{b.key}' data-q='#{q b.name, b.tags}' title='#{esc b.name}'><img src='#ART-BASE/bg/#{b.key}.webp' loading='lazy' draggable='false' alt=''></button>").join('')
  gen = [v for k, v of LIB.art].map((a) -> "<button type='button' draggable='true' class='pt-art' data-img='#{a.key}' data-q='#{q a.name, a.tags}' title='#{esc a.name}'><img src='#ART-BASE/#{a.key}.png' loading='lazy' draggable='false' alt=''></button>").join('')
  basic = [[k, a] for k, a of ART].map(([k, a]) ->
    "<button type='button' draggable='true' class='pt-art' data-key='#k' data-q='#{q a.name}' title='#{esc a.name}'><svg viewBox='0 0 200 200'>#{paint a.svg, a.colors}</svg></button>"
  ).join('')
  $1('[data-pane=art]').innerHTML = """
  <input type="search" class="form-control form-control-sm pt-art-q" placeholder="Search illustrations">
  #{if bgs => "<h6 class='pt-sec'>Backgrounds</h6><div class='pt-bgs'>#bgs<button type='button' class='pt-bgi pt-bg-none' data-bg=''>None</button></div>" else ''}
  #{if gen => "<h6 class='pt-sec'>Christmas</h6><div class='pt-arts'>#gen</div>" else ''}
  <h6 class="pt-sec">Shapes <small>( recolor )</small></h6><div class="pt-arts">#basic</div>
  """
  list = [k for k of effects when !(k in SKIP)]
  $1('[data-pane=text] .pt-fx-list').innerHTML = list.map((k) ->
    "<button type='button' draggable='true' class='pt-fx' data-fx='#k' title='#{esc fx-name k}'><img src='/assets/thumb/#k.webp' loading='lazy' draggable='false' alt=''><span>#{esc fx-name k}</span></button>"
  ).join('')

$1('.pt-tabs').addEventListener \click, (e) -> if (b = e.target.closest 'button') => show-tab b.dataset.tab
$1('.pt-side').addEventListener \click, (e) ->
  if !(b = e.target.closest 'button') => return
  if b.classList.contains \pt-tpl => return load-template TEMPLATES.find(-> it.key == b.dataset.key)
  if b.dataset.img => return add-layer {type: \img, key: b.dataset.img, w: Math.min(st.w, st.h) * 0.35}, {select: true}
  if b.dataset.bg? =>
    st.bg.img = b.dataset.bg or null
    return set-bg!
  if b.classList.contains \pt-art => return add-layer {type: \art, key: b.dataset.key, w: Math.min(st.w, st.h) * 0.35}, {select: true}
  if b.dataset.act == \add-text => return add-layer {type: \text, effect: \pop-stack, text: 'Your Text', size: Math.round(st.w / 9)}, {select: true}
  if b.dataset.fx =>
    # 選著文字時換效果 ( 效果參數不沿用 ), 否則新增一段文字
    if (l = cur!) and l.type == \text =>
      l <<< {effect: b.dataset.fx, params: {}}
      fill-text l
    else add-layer {type: \text, effect: b.dataset.fx, text: 'Your Text', size: Math.round(st.w / 9)}, {select: true}

# ---- 下載 PNG ----
blob-to-dataurl = (blob) -> new Promise (res, rej) ->
  r = new FileReader!
  r.onload = -> res r.result
  r.onerror = rej
  r.readAsDataURL blob

# 文字轉 path: 每行水平置中, 整段的中心對齊原本 text 外框的中心 ( 同 download.ls )
# 字型裡沒有的字 ( 例: 中文配英文字型 ) 不轉, 留給瀏覽器以替代字型畫
text-to-path = (text, otf) ->
  if Array.from(mt-text-lines(text).join('')).some((c) -> c.trim! and !otf.charToGlyphIndex(c)) =>
    # 頁面 css 的文字樣式 ( effect-base.styl ) 帶不進圖片裡, 寫在元素上; 字型改用系統的粗體字
    cs = getComputedStyle text
    text.style.cssText = "font-size:#{cs.fontSize};font-weight:bold;text-anchor:middle;dominant-baseline:central;font-family:#{cs.fontFamily},'PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif"
    return
  box = text.getBBox!
  fs = parseFloat(getComputedStyle(text).fontSize) or 64
  lh = mt-text-style.line-height
  d = mt-text-lines(text).map((line, i) ->
    otf.getPath(line, -otf.getAdvanceWidth(line, fs) / 2, i * fs * lh, fs).toPathData!
  ).join ' '
  g1 = el \g
  g2 = el \g
  path = el \path, {d}
  for name in <[fill fill-opacity stroke stroke-width stroke-opacity stroke-dasharray stroke-linejoin paint-order mask]> =>
    if text.getAttribute(name) => path.setAttribute name, that
  if text.getAttribute(\filter) => g1.setAttribute \filter, that
  if text.getAttribute(\transform) => g1.setAttribute \transform, that
  text.parentNode.insertBefore g1, text
  g1.appendChild g2
  g2.appendChild path
  text.remove!
  pb = path.getBBox!
  x = -pb.width / 2 - pb.x + box.width / 2 + box.x
  y = -pb.height / 2 - pb.y + box.height / 2 + box.y
  g2.setAttribute \transform, "translate(#x #y)"

download-png = ->
  btn = $1 \#pt-download
  btn.disabled = true
  select null
  clone = svg.cloneNode true
  clone.setAttributeNS \http://www.w3.org/2000/xmlns/, \xmlns:xlink, XLINK
  clone.removeAttribute \style
  clone.setAttribute \width, st.w
  clone.setAttribute \height, st.h
  $1('#pt-sel', clone).remove!
  work = document.createElement \div
  work.style.cssText = 'position:fixed;left:-20000px;top:0;width:10px;height:10px;overflow:hidden'
  work.appendChild clone
  document.body.appendChild work
  # feImage 的 data url 統一轉 base64 ( 未編碼的 svg data url 在 img 裡不一定能用 )
  $$('feImage', clone).map (n) ->
    href = n.getAttributeNS(XLINK, \href) or n.getAttribute(\href)
    if !(m = /^(data:image\/svg\+xml[^,]*?),([^]+)$/.exec(href)) or /base64/.test(m.1) => return
    raw = try decodeURIComponent(m.2)
    catch
      m.2
    url = "#{m.1};base64,#{btoa unescape(encodeURIComponent raw)}"
    if n.hasAttribute(\href) => n.setAttribute \href, url else n.setAttributeNS XLINK, \href, url
  images = $$('image', clone).map (n) ->
    href = n.getAttributeNS(XLINK, \href) or n.getAttribute(\href)
    if !href or /^data:/.test(href) => return
    fetch(href).then(-> it.blob!).then(blob-to-dataurl).then (url) ->
      if n.hasAttribute(\href) => n.setAttribute \href, url else n.setAttributeNS XLINK, \href, url
  texts = st.layers.filter(-> it.type == \text and it.font-obj).map (l) ->
    l.font-obj.getotf!then (otf) ->
      $$("[data-id='#{l.id}'] text", clone).map -> text-to-path it, otf
  Promise.all(images ++ texts)
    .then ->
      src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer!serializeToString clone)
      new Promise (res, rej) ->
        img = new Image!
        img.onload = -> res img
        img.onerror = rej
        img.src = src
    .then (img) ->
      canvas = document.createElement \canvas
      canvas <<< {width: st.w, height: st.h}
      canvas.getContext(\2d).drawImage img, 0, 0, st.w, st.h
      new Promise (res) -> canvas.toBlob res, 'image/png'
    .then (blob) ->
      a = document.createElement \a
      a <<< {href: URL.createObjectURL(blob), download: 'poster.png'}
      document.body.appendChild a
      a.click!
      a.remove!
    .catch (e) -> console.warn "[poster] download", e
    .finally ->
      work.remove!
      btn.disabled = false

$1(\#pt-download).addEventListener \click, download-png
window.addEventListener \resize, -> fit-stage!; draw-sel!

$1('.pt-side').addEventListener \input, (e) ->
  if !e.target.classList.contains \pt-art-q => return
  v = e.target.value.trim!toLowerCase!
  $$('[data-pane=art] [data-q]').map -> it.classList.toggle \d-none, !!v and !it.dataset.q.includes(v)

# 素材清單載入後 ( 沒有也照常 ) 才建立左側與第一個樣版
fetch("#ART-BASE/index.json").then((r) -> if r.ok => r.json! else {}).catch(-> {})
  .then (d = {}) ->
    for a in (d.art or []) => LIB.art[a.key] = a
    for b in (d.bg or []) => LIB.bg[b.key] = b
    init-panes!
    load-template (TEMPLATES.find((t) -> $1(".pt-tpl[data-key='#{t.key}']")) or TEMPLATES.0)
    show-tab \template

$1('.pt-rtabs').addEventListener \click, (e) ->
  if !(b = e.target.closest 'button') => return
  st.tab = b.dataset.tab
  panel!

# 圖層列表拖曳排序: 放到某列的上半 / 下半, 插在它的前 / 後 ( 列表是反序, 上面的在前面 )
layer-drag = null
panel-root.addEventListener \dragstart, (e) ->
  if !(li = e.target.closest '.pt-li') => return
  layer-drag := +li.dataset.id
  e.dataTransfer.effectAllowed = \move
  e.dataTransfer.setData \text/plain, ''
panel-root.addEventListener \dragover, (e) ->
  if !layer-drag or !(li = e.target.closest '.pt-li') => return
  e.preventDefault!
  r = li.getBoundingClientRect!
  $$('.pt-li', panel-root).map -> it.classList.remove \drop-above, \drop-below
  li.classList.add(if e.clientY < r.top + r.height / 2 => \drop-above else \drop-below)
panel-root.addEventListener \drop, (e) ->
  if !layer-drag or !(li = e.target.closest '.pt-li') => return
  e.preventDefault!
  l = st.layers.find (-> it.id == layer-drag)
  t = st.layers.find (-> it.id == +li.dataset.id)
  above = li.classList.contains \drop-above
  layer-drag := null
  if !l or !t or l == t => return panel!
  st.layers.splice st.layers.indexOf(l), 1
  # 列表的「上面」= 陣列的後面
  st.layers.splice st.layers.indexOf(t) + (if above => 1 else 0), 0, l
  st.layers.map -> layer-root.appendChild it.node
  panel!
panel-root.addEventListener \dragend, ->
  layer-drag := null
  $$('.pt-li', panel-root).map -> it.classList.remove \drop-above, \drop-below

# 從左側拖插圖 / 背景 / 文字效果到海報上: 放在放開的位置
side = $1 \.pt-side
side.addEventListener \dragstart, (e) ->
  if !(b = e.target.closest '.pt-art, .pt-bgi, .pt-fx') => return
  e.dataTransfer.effectAllowed = \copy
  e.dataTransfer.setData \application/x-poster, JSON.stringify(b.dataset{img, key, bg, fx})
svg.addEventListener \dragover, (e) ->
  if \application/x-poster in e.dataTransfer.types => e.preventDefault!
svg.addEventListener \drop, (e) ->
  d = try JSON.parse e.dataTransfer.getData(\application/x-poster)
  catch
    null
  if !d => return
  e.preventDefault!
  p = to-svg e
  w = Math.min(st.w, st.h) * 0.35
  if d.bg? =>
    st.bg.img = d.bg or null
    return set-bg!
  o = if d.img => {type: \img, key: d.img, w}
  else if d.key => {type: \art, key: d.key, w}
  else {type: \text, effect: d.fx, text: 'Your Text', size: Math.round(st.w / 9)}
  add-layer o <<< {x: p.x, y: p.y}, {select: true}
