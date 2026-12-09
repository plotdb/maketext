# 符號區頁面的互動 ( 頁面結構見 src/pug/symbols/_mixins.pug )
#  - 點 .mt-sym ( data-c: 要複製的內容, data-n: 名稱 ) 就複製, 下方顯示提示, 並記入最近複製
#  - 最近複製存在 localStorage ( mt-sym-recent, 全區共用 ), 讀寫失敗 ( 無痕模式等 ) 就只是不顯示
#  - 搜尋: 比對 data-q ( 字元, 碼位, 各語言名稱與關鍵字 ), 以空白分開的每個字都要出現; 沒有符號的分類一起隱藏
#  - 分類跳轉: 捲到該分類 ( 扣掉固定在上方的搜尋列 )
#  - 多行 ( ASCII 圖 ) / 很長的內容: 提示與最近複製改用等寬字型並縮小到放得下, 不列碼位
#  - 格子 ( +symGroup 的 .mt-sym-c ) 放不下的寬符號 ( ﷽、長顏文字 ): 跨 2~3 格, 再縮小字, 還放不下就換行
(->
  # 介面文字在最近複製的區塊上 ( +symRecent ), 沒有就不是符號頁
  recent = document.querySelector '.mt-sym-recent[data-copied]'
  if !recent => return
  bar = document.querySelector \.mt-sym-bar
  KEY = \mt-sym-recent
  MAX = 32
  # 看不見 ( 或只是空白 ) 的字元, 同 _mixins.pug
  INV = /^[\s\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u2800\u3000\u3164\uFEFF\uFFA0]+$/
  root = document

  # 複製 ( 不支援 clipboard API 或非 https 時改用 execCommand )
  copy = (text) ->
    if navigator.clipboard and window.isSecureContext => return navigator.clipboard.writeText text
    new Promise (res, rej) ->
      ta = document.createElement \textarea
      ta.value = text
      ta.style <<< {position: \fixed, top: 0, opacity: 0}
      document.body.appendChild ta
      ta.select!
      ok = try document.execCommand \copy catch e => false
      document.body.removeChild ta
      if ok => res! else rej!

  # 碼位 ( U+2665 ), 給提示用
  hex = (c) -> Array.from(c).map(-> h = it.codePointAt(0).toString(16).toUpperCase!; "U+" + (\000 + h).slice(-(h.length >? 4))).join ' '
  # 短的才列碼位, 同 _mixins.pug 的 brief
  is-ml = (c) -> /\n/.test c
  brief = (c) -> if is-ml(c) or Array.from(c).length > 8 => '' else hex c
  # 含全形字的圖用中文字型 ( 每個字一樣寬 ), 否則用等寬字型
  FW = /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/
  # 以 zoom 縮小到 w x h 之內 ( zoom 會影響排版, transform 不會 )
  shrink = (n, w, h, min = 0.2) ->
    n.style.zoom = ''
    k = Math.min 1, w / (n.scrollWidth or 1), h / (n.scrollHeight or 1)
    if k < 1 => n.style.zoom = Math.max(min, k)

  # 提示: 頁面下方, 1.6 秒後消失
  toast = document.createElement \div
  toast.className = \mt-sym-toast
  toast.setAttribute \role, \status
  document.body.appendChild toast
  handle = null
  # cls: is-ml ( 多行 ) / is-long ( 長字串 ) / is-fw ( 全形 )
  show-toast = (html, cls = '') ->
    toast.className = "mt-sym-toast #cls"
    toast.innerHTML = html
    # 多行: 縮小到畫面寬度與 40% 高度之內
    if (c = toast.querySelector '.is-ml .mt-sym-toast-c') => shrink c, window.innerWidth - 72, window.innerHeight * 0.4
    toast.classList.add \on
    if handle => clearTimeout handle
    handle := set-timeout (-> toast.classList.remove \on), 1600
  esc = -> (it or '').replace /[&<>"]/g, -> {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[it]

  # 最近複製
  load = -> try JSON.parse(localStorage.getItem(KEY) or '[]').filter(-> it and it.c) catch e => []
  save = (list) -> try localStorage.setItem KEY, JSON.stringify(list) catch e
  render-recent = ->
    if !recent => return
    list = load!
    recent.hidden = !list.length
    box = recent.querySelector \.mt-sym-recent-list
    box.innerHTML = ''
    for it in list
      b = document.createElement \button
      b <<< {type: \button, className: \mt-sym, title: [it.n, brief(it.c)].filter(-> it).join(' · ')}
      b.dataset <<< {c: it.c, n: it.n or ''}
      s = document.createElement \span
      s.className = \mt-sym-c
      # 看不見的字元以碼位表示
      if INV.test it.c =>
        s.textContent = hex(it.c).split(' ').0.slice(2)
        b.classList.add \is-code
      else s.textContent = it.c
      # 多行的圖: 等寬字型, 縮成小圖
      if is-ml it.c
        b.classList.add \is-ml
        if FW.test it.c => b.classList.add \is-fw
      b.appendChild s
      box.appendChild b
    # 放不下的 ( 長字串 ) 加寬, 字縮小並以 ... 截斷; 多行的縮到格子高度內. 先全部讀完再改, 避免反覆排版
    cs = Array.from box.querySelectorAll '.mt-sym:not(.is-ml):not(.is-code) .mt-sym-c'
    cs.filter(-> it.scrollWidth > it.clientWidth + 1).map(-> it.parentNode.classList.add \is-long)
    for s in box.querySelectorAll '.is-ml .mt-sym-c' => shrink s, 160, 36
  add-recent = (c, n) ->
    list = [{c, n}] ++ load!.filter(-> it.c != c)
    save list.slice(0, MAX)
    render-recent!
  if recent => recent.querySelector(\.mt-sym-clear).addEventListener \click, ->
    try localStorage.removeItem KEY catch e
    render-recent!
  render-recent!

  # 複製: 整頁的 .mt-sym ( 包含別的 view 自己加的區塊 )
  document.addEventListener \click, (e) ->
    if !(n = e.target.closest '.mt-sym[data-c]') => return
    c = n.dataset.c
    name = n.dataset.n or ''
    copy(c)
      .then ->
        n.classList.add \copied
        set-timeout (-> n.classList.remove \copied), 800
        u = brief c
        cls = if is-ml(c) => "is-ml#{if FW.test c => ' is-fw' else ''}" else if !u => \is-long else ''
        show-toast(
          "<span class=\"mt-sym-toast-c\">#{esc c}</span><span class=\"mt-sym-toast-t\"><b>#{esc recent.dataset.copied}</b>" +
          (if name => " · #{esc name}" else '') + (if u => " <small>#{u}</small>" else '') + "</span>",
          cls
        )
      .catch -> show-toast "<span>#{esc recent.dataset.failed}</span>"
    add-recent c, name
    if typeof(gtag) == \function => gtag \event, \symbol_copy, {page: location.pathname, symbol: c.slice(0, 100)}

  # 搜尋
  input = bar and bar.querySelector 'input[type=search]'
  items = Array.from root.querySelectorAll '.mt-sym-groups .mt-sym'
  groups = Array.from root.querySelectorAll '.mt-sym-groups .mt-sym-group'
  blocks = Array.from root.querySelectorAll '.mt-sym-groups .mt-sym-block'
  none = root.querySelector \.mt-sym-none
  filter = ->
    words = input.value.toLowerCase!trim!split(/\s+/).filter(-> it)
    # 貼上的看不見字元 ( 空白也算 ): 找出是哪些字元
    hide = Array.from(input.value).filter(-> INV.test it)
    for n in items
      hit = words.length and words.every((w) -> (n.dataset.q or '').indexOf(w) >= 0)
      hit = hit or (hide.length and n.dataset.c in hide)
      n.hidden = (words.length or hide.length) and !hit
    count = 0
    for g in groups
      vis = Array.from(g.querySelectorAll \.mt-sym).some(-> !it.hidden)
      g.hidden = !vis
      if vis => count++
    for b in blocks => b.hidden = !Array.from(b.querySelectorAll \.mt-sym-group).some(-> !it.hidden)
    if none => none.hidden = !!count
  if input => input.addEventListener \input, filter

  # 分類跳轉: 捲到該分類, 扣掉固定的搜尋列
  if bar => bar.querySelector(\.mt-sym-chips).addEventListener \click, (e) ->
    if !(a = e.target.closest \a) => return
    if !(n = document.getElementById a.getAttribute(\href).slice(1)) => return
    e.preventDefault!
    # 搜尋中跳到被隱藏的分類: 先清掉搜尋
    if n.hidden and input => input.value = ''; filter!
    top = n.getBoundingClientRect!top + window.pageYOffset - bar.offsetHeight - 12
    window.scrollTo {top, behavior: \smooth}
    if history.replaceState => history.replaceState null, '', a.getAttribute(\href)

  # 格子放不下的寬符號 ( 只處理 +symGroup 的一般格子; list 卡片與其它 view 自己的版面不動 ):
  # 寬很多的跨 2~3 格, 再把字縮小到放得下 ( 最小 13px ), 還是放不下就換行. 視窗寬度改變 ( 手機轉向 ) 時重算
  fit = ->
    cs = Array.from root.querySelectorAll '.mt-sym-groups .mt-sym-grid:not(.mt-sym-list) > .mt-sym:not(.is-inv) > .mt-sym-c'
    for s in cs when s.dataset.fit =>
      s.style.fontSize = s.parentNode.style.gridColumn = ''
      s.parentNode.classList.remove \is-wrap
      delete s.dataset.fit
    over = cs.filter(-> it.offsetParent and it.scrollWidth > it.clientWidth + 1).map(-> [it, it.scrollWidth / it.clientWidth])
    for [s, r] in over
      s.dataset.fit = 1
      if r > 1.6 => s.parentNode.style.gridColumn = "span #{Math.min 3, Math.ceil(r / 1.4)}"
    # 字寬不一定與字級成正比 ( emoji 等 ), 縮小後再量, 最多三次; 到最小字級還放不下就換行
    for i from 0 til 3
      over = over.map(([s]) -> s).filter(-> it.scrollWidth > it.clientWidth + 1)
      if !over.length => break
      over = over.map(-> [it, it.clientWidth / it.scrollWidth, parseFloat(getComputedStyle(it).fontSize)])
      for [s, k, f] in over
        if f <= 13 => s.parentNode.classList.add \is-wrap; continue
        s.style.fontSize = "#{Math.max 13, Math.floor(f * k * 0.95)}px"
    for [s] in over when s.scrollWidth > s.clientWidth + 1 => s.parentNode.classList.add \is-wrap
  fit!
  if document.fonts and document.fonts.ready => document.fonts.ready.then fit
  vw = window.innerWidth
  fit-handle = null
  window.addEventListener \resize, ->
    if window.innerWidth == vw => return
    vw := window.innerWidth
    clearTimeout fit-handle
    fit-handle := set-timeout fit, 200
)!
