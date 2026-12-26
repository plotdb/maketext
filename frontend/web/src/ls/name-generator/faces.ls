# 名字產生器的結果區, 主題頁 ( src/ls/name-generator/index.ls ) 與各國名字頁 ( src/ls/tools-names/index.ls ) 共用. 介面見 src/pug/name-generator/_face.pug
#  - 一般頁: 名字格子, 點了複製
#  - 有 AI 人像的頁 ( 對照表有內容 ) 可切換清單 / 圖牆:
#    清單: 格子左邊放頭像, 右邊一張拍立得卡顯示選到的那位 ( 中等寬度改方卡, 手機不顯示, 點頭像直接開大圖 )
#    圖牆: 圖鋪滿, 名字壓在圖上; 滑鼠移上去顯示說明與複製 / 說明 / 頁面附加的按鈕, 點說明開大圖與完整說明
#  - 人像對照表 /assets/name-generator/face/<page>.json ( {鍵: id}, tool/maketext/build-name-faces.ls ), 圖在 face/<page>/<id>.webp
#  - 全部複製: 主按鈕用上次選的格式 ( 預設空白分隔 ), 旁邊的箭頭選格式, 選了直接複製
# ng-face(opts) 傳回 {set, load}. opts:
#   el: 結果區 ( data-ui 是介面文字 ), copy: (s, label) -> 複製並提示, menu: 全部複製的外框, view: 清單 / 圖牆按鈕組, view-box: 它的外框 ( 沒有人像時隱藏 )
#   extra: (x, i) -> 每格附加的按鈕 html, act: (e, x, i) -> 處理附加按鈕的點擊 ( 處理了傳回 true ), meta: (x) -> 大圖說明的補充文字
#   label: (n) -> 全部複製的提示文字
# items: [{text ( 顯示與複製的字 ), note, face ( 人像鍵的候選, 依序找第一個有圖的 ), cls ( 前面帶空白 ), tail ( 名字下方附加的 html )}]
window.ng-face = (o) ->
  ui = try JSON.parse(o.el.dataset.ui) catch e => {}
  esc = -> String(it).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  store = (k, v) -> try (if v? => localStorage.setItem(k, v) else localStorage.getItem(k)) catch e => null
  idx = {}
  page = null
  items = []
  got = false
  hl = 0
  mode = store(\ng-view) or \wall
  if mode != \list => mode = \wall

  # 人像對照表 ( 每頁載入一次; 沒有就當作無圖 )
  cache = {}
  load = (p) ->
    page := p
    if !p => idx := {}; render!; return Promise.resolve!
    cache[p] ||= fetch("/assets/name-generator/face/#p.json")
      .then (r) -> if r.ok => r.json! else {}
      .catch -> {}
    cache[p].then (m) -> if page == p => idx := m or {}; render!
  face-of = (x) ->
    for k in (x.face or []) => if idx[k] => return "/assets/name-generator/face/#page/#{idx[k]}.webp"
    null
  has-face = -> Object.keys(idx).length > 0
  narrow = -> window.innerWidth < 768

  # 沒有圖的名字: 依名字算出底色, 放第一個字 ( 略過前面的符號 )
  lead = new RegExp '^[^\\p{L}\\p{N}]+', \u
  ph = (x) ->
    h = 0
    for c in Array.from(x.text) => h = (h * 31 + c.codePointAt(0)) % 360
    ch = Array.from(x.text.replace(lead, '') or x.text).0 or ''
    "<span class=\"mt-ng2-ph\" style=\"background:linear-gradient(135deg,hsl(#h,70%,90%),hsl(#h,55%,76%));color:hsl(#h,45%,28%)\">#{esc ch}</span>"
  pic = (x, f) -> if f => "<img src=\"#f\" alt=\"\" loading=\"lazy\" decoding=\"async\">" else ph(x)
  note = (x) -> if x.note => "<small>#{esc x.note}</small>" else ''

  cell = (x, i, face) ->
    av = if face => "<button type=\"button\" class=\"mt-ng2-av\" data-a=\"pick\" aria-label=\"#{esc ui.zoom}\">#{pic x, face-of(x)}</button>" else ''
    sel = if face and i == hl => ' is-on' else ''
    """<div class="mt-ng2-it#{x.cls or ''}#sel" data-i="#i">#av<button type="button" class="mt-ng2-name" data-a="copy"><b>#{esc x.text}</b>#{note x}#{x.tail or ''}<i class="fa fa-copy mt-ng2-cp" aria-hidden="true"></i></button>#{o.extra?(x, i) or ''}</div>"""
  # 清單右邊選到的那位 ( 寬螢幕拍立得, 中等寬度方卡 ), 點了開大圖
  pola = (i) ->
    if !(x = items[i]) => return ''
    """<button type="button" class="mt-ng2-pola" data-a="zoom" data-i="#i" title="#{esc ui.zoom}">#{pic x, face-of(x)}<b>#{esc x.text}</b>#{note x}<i class="fa fa-search-plus mt-ng2-zoom" aria-hidden="true"></i></button>"""
  tile = (x, i) ->
    big = if i % 7 == 0 => ' is-big' else ''
    btn = (a, icon, label) -> "<button type=\"button\" data-a=\"#a\" title=\"#{esc label}\" aria-label=\"#{esc label}\"><i class=\"fa fa-#icon\"></i></button>"
    """<div class="mt-ng2-tile#{x.cls or ''}#big" data-i="#i"><button type="button" class="mt-ng2-tb" data-a="copy">#{pic x, face-of(x)}<span class="mt-ng2-tt"><b>#{esc x.text}</b>#{note x}</span></button><span class="mt-ng2-tact">#{btn \copy, \copy, ui.copy}#{btn \info, \info, ui.info}#{o.extra?(x, i) or ''}</span></div>"""

  render = ->
    face = has-face!
    if hl >= items.length => hl := 0
    if o.view-box => o.view-box.hidden = !face
    ai = if face => "<p class=\"mt-ng2-ai\">#{esc ui.ai}</p>" else ''
    o.el.className = "mt-ng2-res#{if face => ' has-face is-' + mode else ''}"
    # 還沒有名字時 ( 載入中 ) 留著原本的提示
    if !got => return
    if face and mode == \wall
      html = "<div class=\"mt-ng2-wall\">#{items.map(tile).join ''}</div>#ai"
    else
      html = "<div class=\"mt-ng2-list\">#{items.map((x, i) -> cell x, i, face).join ''}</div>"
      if face => html += "<aside class=\"mt-ng2-hl\">#{pola hl}</aside>#ai"
    o.el.innerHTML = html

  # 清單模式選一位: 只換右邊的卡和選取框, 不重畫整個清單
  pick = (i) ->
    if !has-face! or mode != \list or i == hl => return
    hl := i
    for c in o.el.querySelectorAll(\.mt-ng2-it) => c.classList.toggle \is-on, +c.dataset.i == i
    if (a = o.el.querySelector \.mt-ng2-hl) => a.innerHTML = pola i

  # 大圖與完整說明
  dlg = null
  close = -> dlg.classList.remove \on
  dialog = (x) ->
    if !dlg
      dlg := document.createElement \div
      dlg.className = \mt-ng2-dlg
      dlg.setAttribute \role, \dialog
      dlg.setAttribute \aria-modal, \true
      document.body.appendChild dlg
      dlg.addEventListener \click, (e) ->
        if e.target == dlg or e.target.closest(\.mt-ng2-dx) => return close!
        if e.target.closest(\.mt-ng2-dc) => o.copy dlg._x.text
      document.addEventListener \keydown, (e) -> if e.key == \Escape and dlg.classList.contains(\on) => close!
    dlg._x = x
    f = face-of x
    meta = o.meta?(x) or ''
    img = if f => "<img src=\"#f\" alt=\"#{esc (ui.alt or '%s').replace('%s', x.text)}\" width=\"512\" height=\"512\">" else ph(x)
    dlg.innerHTML = """<div class="mt-ng2-dbox"><button type="button" class="mt-ng2-dx" aria-label="#{esc ui.close}">&times;</button>#img<div class="mt-ng2-dt"><b>#{esc x.text}</b>#{if x.note => "<p>#{esc x.note}</p>" else ''}#{if meta => "<p class=\"mt-ng2-dm\">#{esc meta}</p>" else ''}<button type="button" class="btn mt-ng2-dc"><i class="fa fa-copy"></i> #{esc ui.copy}</button>#{if f => "<p class=\"mt-ng2-ai\">#{esc ui.ai}</p>" else ''}</div></div>"""
    dlg.classList.add \on
    dlg.querySelector(\.mt-ng2-dx).focus!

  o.el.addEventListener \click, (e) ->
    if !(el = e.target.closest '[data-i]') => return
    i = +el.dataset.i
    if !(x = items[i]) => return
    if o.act?(e, x, i) => return
    a = (e.target.closest('[data-a]') or {}).dataset?a
    if a == \copy => o.copy x.text; pick i
    else if a == \pick => (if narrow! then dialog x else pick i)
    else if a in <[zoom info]> => dialog x

  # 清單 / 圖牆
  if (g = o.view)
    sync = -> for b in g.querySelectorAll(\button) => y = b.dataset.v == mode; b.classList.toggle \on, y; b.setAttribute \aria-pressed, "#y"
    sync!
    g.addEventListener \click, (e) ->
      if !(b = e.target.closest \button) or b.dataset.v == mode => return
      mode := b.dataset.v
      store \ng-view, mode
      sync!
      render!

  # 全部複製的格式 ( idk: 不知道選哪個, 用空白分隔 )
  fmt = store(\ng-copy-fmt) or \space
  format = (k, xs) ->
    t = xs.map (.text)
    notes = xs.some (.note)
    q = (s) -> if /[",\n]/.test(s) => '"' + s.replace(/"/g, '""') + '"' else s
    switch k
    | \comma => t.join ', '
    | \line => t.join '\n'
    | \tsv => xs.map((x) -> if notes => "#{x.text}\t#{x.note or ''}" else x.text).join '\n'
    | \csv => xs.map((x) -> if notes => q(x.text) + ',' + q(x.note or '') else q(x.text)).join '\n'
    | \json => JSON.stringify((if notes => xs.map(-> {name: it.text, note: it.note or ''}) else t), null, 2)
    | otherwise => t.join ' '
  copy-all = (k) -> if items.length => o.copy format(k, items), o.label?(items.length)
  if (w = o.menu)
    menu = w.querySelector \.mt-ng2-allm
    caret = w.querySelector \.mt-ng2-allc
    mark = -> for b in menu.querySelectorAll('[data-f]') => b.setAttribute \aria-checked, "#{b.dataset.f == fmt}"
    toggle = (v) -> menu.hidden = !v; caret.setAttribute \aria-expanded, "#v"
    mark!
    w.querySelector(\.mt-ng2-all).addEventListener \click, -> copy-all fmt
    caret.addEventListener \click, -> toggle menu.hidden
    menu.addEventListener \click, (e) ->
      if !(b = e.target.closest '[data-f]') => return
      fmt := b.dataset.f
      store \ng-copy-fmt, fmt
      mark!
      toggle false
      copy-all fmt
    document.addEventListener \click, (e) -> if !menu.hidden and !w.contains(e.target) => toggle false
    document.addEventListener \keydown, (e) -> if e.key == \Escape and !menu.hidden => toggle false

  set: (xs) -> items := xs; got := true; render!
  load: load
