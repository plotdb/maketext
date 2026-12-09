# 符號區頁面的互動 ( 頁面結構見 src/pug/symbols/_mixins.pug )
#  - 點 .mt-sym ( data-c: 要複製的內容, data-n: 名稱 ) 就複製, 下方顯示提示, 並記入最近複製
#  - 最近複製存在 localStorage ( mt-sym-recent, 全區共用 ), 讀寫失敗 ( 無痕模式等 ) 就只是不顯示
#  - 搜尋: 比對 data-q ( 字元, 碼位, 各語言名稱與關鍵字 ), 以空白分開的每個字都要出現; 沒有符號的分類一起隱藏
#  - 分類跳轉: 捲到該分類 ( 扣掉固定在上方的搜尋列 )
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

  # 提示: 頁面下方, 1.6 秒後消失
  toast = document.createElement \div
  toast.className = \mt-sym-toast
  toast.setAttribute \role, \status
  document.body.appendChild toast
  handle = null
  show-toast = (html) ->
    toast.innerHTML = html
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
      b <<< {type: \button, className: \mt-sym, title: (if it.n => "#{it.n} · " else '') + hex(it.c)}
      b.dataset <<< {c: it.c, n: it.n or ''}
      s = document.createElement \span
      s.className = \mt-sym-c
      # 看不見的字元以碼位表示
      if INV.test it.c =>
        s.textContent = hex(it.c).split(' ').0.slice(2)
        b.classList.add \is-code
      else s.textContent = it.c
      b.appendChild s
      box.appendChild b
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
        show-toast(
          "<span class=\"mt-sym-toast-c\">#{esc c}</span><span><b>#{esc recent.dataset.copied}</b>" +
          (if name => " · #{esc name}" else '') + " <small>#{hex c}</small></span>"
        )
      .catch -> show-toast "<span>#{esc recent.dataset.failed}</span>"
    add-recent c, name
    if typeof(gtag) == \function => gtag \event, \symbol_copy, {page: location.pathname, symbol: c}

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
)!
