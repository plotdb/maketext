# 符號區頁面的互動 ( 頁面結構見 src/pug/symbols/_mixins.pug )
#  - 點 .mt-sym ( data-c: 要複製的內容, data-n: 名稱 ) 就複製, 下方顯示提示, 並記入最近複製
#  - 最近複製存在 localStorage ( mt-sym-recent, 全區共用 ), 讀寫失敗 ( 無痕模式等 ) 時只記在這一頁
#  - 最近複製與分類選單在 .mt-sym-bar ( 固定在畫面上方 ). 還沒複製過時 .mt-sym-recent 加 is-empty, 顯示提示
#  - 分類選單 ( .mt-sym-spy ): 以 IntersectionObserver 標示目前捲到的分類 ( 不在 scroll 事件裡量位置 ), 點了捲到該分類 ( 扣掉固定的那列 )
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
  # localStorage 不能用 ( 無痕模式、封鎖網站資料等 ) 時記在這一頁 ( mem ), 換頁就沒了
  mem = null
  load = ->
    if mem => return mem
    try JSON.parse(localStorage.getItem(KEY) or '[]').filter(-> it and it.c) catch e => []
  save = (list) ->
    try
      localStorage.setItem KEY, JSON.stringify(list)
      if localStorage.getItem(KEY) != JSON.stringify(list) => mem := list
    catch e => mem := list
  render-recent = ->
    if !recent => return
    list = load!
    recent.classList.toggle \is-empty, !list.length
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
  if recent => recent.querySelector(\.mt-sym-all)?.addEventListener \click, ->
    list = load!
    if !list.length => return
    c = list.map(-> it.c).join(if list.some(-> is-ml it.c) => '\n' else ' ')
    copy(c)
      .then ->
        cls = if is-ml(c) => "is-ml#{if FW.test c => ' is-fw' else ''}" else \is-long
        show-toast "<span class=\"mt-sym-toast-c\">#{esc c}</span><span class=\"mt-sym-toast-t\"><b>#{esc recent.dataset.copied}</b> · #{list.length}</span>", cls
      .catch -> show-toast "<span>#{esc recent.dataset.failed}</span>"
  if recent => recent.querySelector(\.mt-sym-reset).addEventListener \click, ->
    try localStorage.removeItem KEY catch e
    mem := null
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

  # 分類選單 ( scrollspy )
  spy = bar and bar.querySelector \.mt-sym-spy
  if spy
    # 頁面上沒有的錨點拿掉 ( 例: emoji 資料裡沒有的大分類 ); 剩不到三個就不顯示
    links = Array.from(spy.querySelectorAll 'a[href^="#"]').filter (a) ->
      if document.getElementById(a.getAttribute(\href).slice 1) => return true
      a.remove!
      false
    if links.length < 3 => spy.remove!; spy = null
  if spy
    targets = links.map -> document.getElementById it.getAttribute(\href).slice(1)
    # 目前的分類: 選單裡的連結加 .on, 並捲到選單看得到的地方 ( 只捲選單本身, 不動頁面 )
    cur = null
    set-active = (i) ->
      if cur == i => return
      if cur? => links[cur].classList.remove \on; links[cur].removeAttribute \aria-current
      cur := i
      a = links[i]
      a.classList.add \on
      a.setAttribute \aria-current, \true
      if spy.scrollWidth > spy.clientWidth + 1 => spy.scrollTo {left: a.offsetLeft - (spy.clientWidth - a.offsetWidth) / 2, behavior: \smooth}
      else if spy.scrollHeight > spy.clientHeight + 1 => spy.scrollTo {top: a.offsetTop - (spy.clientHeight - a.offsetHeight) / 2, behavior: \smooth}
    # 畫面上方 ( 扣掉固定的那列 ) 到 40% 高度之間有出現的分類, 取第一個. 分類之間的空隙沒有分類時維持原狀
    seen = new Set!
    # 點選單捲動時, 途中經過的分類不標示 ( 捲完或 1.5 秒後恢復 )
    lock = null
    unlock = -> clearTimeout lock; lock := null
    if window.IntersectionObserver
      io = new IntersectionObserver (es) ->
        for e in es => if e.isIntersecting => seen.add e.target else seen.delete e.target
        if lock => return
        i = targets.findIndex -> seen.has it
        if i >= 0 => set-active i
      , {rootMargin: '-120px 0px -60% 0px'}
      targets.map -> io.observe it
      # 分類區整個捲出畫面 ( 頁尾說明 ) 時, 桌機左側的選單淡出, 不疊到頁尾
      if (box = targets.0.closest \.mt-sym-groups) or (box = targets.0.parentNode)
        new IntersectionObserver((es) -> spy.classList.toggle \is-off, !es[* - 1].isIntersecting).observe box
    window.addEventListener \scrollend, unlock
    spy.addEventListener \click, (e) ->
      if !(a = e.target.closest \a) => return
      if (i = links.indexOf a) < 0 => return
      e.preventDefault!
      top = targets[i].getBoundingClientRect!top + window.pageYOffset - bar.offsetHeight - 12
      clearTimeout lock
      lock := set-timeout unlock, 1500
      window.scrollTo {top, behavior: \smooth}
      set-active i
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
