# 符號區頁面的互動 ( 頁面結構見 src/pug/symbols/_mixins.pug )
#  - 點 .mt-sym ( data-c: 要複製的內容, data-n: 名稱 ) 就複製, 下方顯示提示, 並記入最近複製
#  - 最近複製存在 localStorage ( mt-sym-recent, 全區共用 ), 讀寫失敗 ( 無痕模式等 ) 時只記在這一頁
#  - 排序控制與分類選單在 .mt-sym-bar ( 固定在畫面上方 ), 最近複製 .mt-sym-recent 固定在畫面下方 ( 高度寫進 --mt-sym-dock-h )
#    還沒複製過時 .mt-sym-recent 加 is-empty, 顯示提示; 每個符號滑過時右上角有 x, 點了移除那一個
#  - 排序控制 ( .mt-sym-ctrl ): 找符號 ( 比對名稱 / 關鍵字 data-k / 碼位 / 符號 / 所在分類的名稱 ), 依樣式 ( 原本順序 ) / 依 Unicode ( data-u ) / 依名稱 ( data-n, 依語言排 ),
#    分組開關 ( 不分組時全部卡片排在一起, 重複的只留一個; 分類選單的分類變灰, 「回到上面」與「說明」仍可以點 )
#  - 區首頁: 大分類篩選 ( .mt-sym-cats ) 與搜尋 ( .mt-sym-search, 比對卡片的 data-q )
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
      # 外層包一個 span, 放移除鈕 ( 按鈕裡不能再放按鈕 )
      w = document.createElement \span
      w.className = \mt-sym-ri
      x = document.createElement \button
      x <<< {type: \button, className: \mt-sym-x, title: recent.dataset.remove or '', innerHTML: '&times;'}
      x.setAttribute \aria-label, recent.dataset.remove or ''
      x.dataset.c = it.c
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
      w.appendChild b
      w.appendChild x
      box.appendChild w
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
  # 移除一個
  recent.addEventListener \click, (e) ->
    if !(x = e.target.closest \.mt-sym-x) => return
    e.stopPropagation!
    save load!.filter(-> it.c != x.dataset.c)
    render-recent!
  render-recent!
  # 最近複製的高度 ( 固定在下方 ), 給頁尾留空間, 並讓其它固定在下方的東西停在它上面
  set-dock = -> document.documentElement.style.setProperty \--mt-sym-dock-h, "#{recent.offsetHeight}px"
  set-dock!
  if window.ResizeObserver => new ResizeObserver(set-dock).observe recent

  # 複製: 整頁的 .mt-sym ( 包含別的 view 自己加的區塊 )
  document.addEventListener \click, (e) ->
    if !(n = e.target.closest '.mt-sym[data-c]') or e.target.closest(\.mt-sym-x) => return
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
    # 回到上面 / 說明 ( .mt-sym-spy-x ): 不是分類, 點了捲到該處 ( 說明扣掉固定的那列 )
    for a in spy.querySelectorAll \.mt-sym-spy-x
      a.addEventListener \click, (e) ->
        if !(t = document.getElementById @getAttribute(\href).slice 1) => return
        e.preventDefault!
        top = if t.id == \landing => 0 else t.getBoundingClientRect!top + window.pageYOffset - bar.offsetHeight - 12
        window.scrollTo {top, behavior: \smooth}
    # 頁面上沒有的錨點拿掉 ( 例: emoji 資料裡沒有的大分類 ); 剩不到三個就不顯示
    links = Array.from(spy.querySelectorAll 'a[href^="#"]:not(.mt-sym-spy-x)').filter (a) ->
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
      # 分類區整個捲過頭 ( 到了頁尾說明 ) 時, 桌機左側的選單淡出, 不疊到頁尾.
      # 分類區還在下面 ( 上面有產生器等 ) 時照常顯示
      if (box = targets.0.closest \.mt-sym-groups) or (box = targets.0.parentNode)
        new IntersectionObserver((es) ->
          e = es[* - 1]
          spy.classList.toggle \is-off, (!e.isIntersecting and e.boundingClientRect.top < 0)
        ).observe box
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

  # 排序與分組 ( 符號卡片 .mt-sym-list 的格子 ). 記下每個卡片原本的格子與順序, 切換時搬動 DOM ( 不複製 )
  ctrl = bar and bar.querySelector \.mt-sym-ctrl
  groups-box = document.querySelector \.mt-sym-groups
  # 符號卡片的格子; emoji 頁是精簡的 .mt-emo-grid ( 小分類巢狀在大分類裡 ), 顏文字 / 分隔線 / 模板是 .mt-s2-grid ( symbols/_s2.pug )
  GRID = '.mt-sym-grid.mt-sym-list, .mt-emo-grid, .mt-s2-grid'
  grids = if groups-box => Array.from(groups-box.querySelectorAll GRID) else []
  # 區首頁 ( 熱門符號 ) 不需要
  if ctrl and !document.querySelector(\.mt-sym-home) and grids.length and grids.reduce(((a, g) -> a + g.children.length), 0) > 1
    ctrl.hidden = false
    orig = grids.map -> [it, Array.from it.children]
    # 全是顏文字 / 分隔線這類沒有名稱的格子時, 不給排序 ( 只有找符號與分組 )
    if !grids.some(-> !it.classList.contains \mt-s2-grid) => ctrl.querySelector('[data-sort]').parentNode.hidden = true
    # 每個符號所在分類的名稱 ( 大分類與小分類 ), 找符號時也比對 ( 顏文字沒有各自的名稱, 可以用分類找 )
    gname = (g) ->
      ret = []
      sec = g
      while (sec = sec.parentNode.closest \.mt-sym-group) and groups-box.contains(sec)
        if (h = sec.querySelector ':scope > .mt-sym-gname, :scope > .mt-emo-sname') => ret.push h.textContent
      ret.join ' '
    for [g, list] in orig
      gn = gname g
      for b in list
        b._g = gn
    flat = null
    state = {sort: \style, group: true}
    by-code = (a, b) -> (+a.dataset.u or 0) - (+b.dataset.u or 0)
    lang = document.documentElement.lang or \en
    collator = try new Intl.Collator(lang) catch e => null
    by-name = (a, b) ->
      [x, y] = [a.dataset.n or '', b.dataset.n or '']
      # 沒有名稱的排在最後
      if !x or !y => return (if x => -1 else if y => 1 else 0) or by-code(a, b)
      (if collator => collator.compare x, y else if x < y => -1 else if x > y => 1 else 0) or by-code(a, b)
    sorter = -> if state.sort == \code => by-code else if state.sort == \name => by-name else null
    apply = ->
      if state.group
        if flat => flat.hidden = true
        groups-box.classList.remove \is-flat
        for [g, list] in orig
          (if sorter! => list.slice!.sort(that) else list).map -> g.appendChild it
          # 連到獨立頁面的連結 ( symbols/_s2.pug 的 g.more ) 保持在最後一格
          if (m = g.querySelector ':scope > .mt-s2-more') => g.appendChild m
      else
        if !flat
          flat := document.createElement \section
          flat.className = 'mt-sym-group mt-sym-flat'
          # 不同樣式的格子 ( 例: 自介頁的模板與符號 ) 各自一格, 依原本出現的順序
          cls = Array.from(new Set grids.map(-> it.className))
          flat.innerHTML = cls.map(-> "<div class=\"#it\"></div>").join('')
          groups-box.insertBefore flat, groups-box.firstChild
        flat.hidden = false
        groups-box.classList.add \is-flat
        # 同一個符號出現在好幾組時只留第一個, 其它的放回原本的格子 ( 隱藏的那組裡 )
        seen = new Set!
        all = []
        for [g, list] in orig => for n in list
          if seen.has n.dataset.c => g.appendChild n; continue
          seen.add n.dataset.c
          all.push n
        if sorter! => all.sort that
        fgs = {}
        for x in flat.children => fgs[x.className] = x
        for n in all => fgs[n.parentNode.className].appendChild n
      # 不分組: 分類選單的分類變灰 ( 不能點 )
      if spy => spy.classList.toggle \is-flat, !state.group
      find!
    ctrl.addEventListener \click, (e) ->
      if !(b = e.target.closest '[data-sort]') => return
      state.sort = b.dataset.sort
      for x in ctrl.querySelectorAll '[data-sort]'
        x.classList.toggle \active, x == b
        x.setAttribute \aria-pressed, if x == b => \true else \false
      apply!
    sw = ctrl.querySelector \.mt-sym-ctrl-g
    sw.addEventListener \click, ->
      state.group = !state.group
      sw.setAttribute \aria-checked, if state.group => \true else \false
      sw.querySelector(\.switch).classList.toggle \on, state.group
      apply!
    # 找符號: 名稱 / 碼位 ( 2665, U+2665 ) / 符號本身, 以空白分開的每個字都要有. 沒有符合的分類整組藏起來
    input = ctrl.querySelector \.mt-sym-find
    nores = null
    find = ->
      qs = input.value.trim!.toLowerCase!.replace(/\bu\+/g, '').split(/\s+/).filter(-> it)
      n = 0
      for [g, list] in orig => for b in list
        # 膚色會換掉 data-c, 每次重算
        txt = [b.dataset.n, b.dataset.k, b.dataset.c, b.title, (if b.dataset.u => (+b.dataset.u).toString(16) else ''), b._g].join(' ').toLowerCase!
        show = qs.every(-> txt.indexOf(it) >= 0)
        b.hidden = !show
        if show => n++
      for sec in groups-box.querySelectorAll \.mt-sym-group
        # 大分類 ( 裡面是小分類 ) 也一樣: 裡面沒有看得到的符號就藏起來. 沒有符號格子的區塊不動
        if !sec.querySelector(GRID) => continue
        sec.hidden = (qs.length and !sec.querySelector('.mt-sym:not([hidden])')) or (sec.classList.contains(\mt-sym-flat) and state.group)
      if !nores
        nores := document.createElement \p
        nores.className = 'mt-sym-nores text-muted'
        nores.textContent = ctrl.dataset.none or ''
        groups-box.parentNode.insertBefore nores, groups-box
      nores.hidden = !qs.length or n > 0
    input.addEventListener \input, find

  # 區首頁: 大分類篩選與搜尋 ( 比對卡片的 data-q, 以空白分開的每個字都要有 )
  if (search = document.querySelector \.mt-sym-search)
    cards = Array.from document.querySelectorAll '.mt-sym-cards .mt-sym-card'
    # 頁首下方的大分類圖卡: 點了選下面的大分類, 並捲到分類列表
    for a in document.querySelectorAll \.mt-sym-feat-c
      a.addEventListener \click, (e) ->
        if !(b = document.querySelector ".mt-sym-cats button[data-cat=\"#{@dataset.cat}\"]") => return
        e.preventDefault!
        b.click!
        if (h = document.getElementById \browse) => window.scrollTo {top: h.getBoundingClientRect!top + window.pageYOffset - 16, behavior: \smooth}
    cat-box = document.querySelector \.mt-sym-cats
    nores = document.querySelector \.mt-sym-nores
    cat = ''
    filter = ->
      qs = search.value.trim!.toLowerCase!.split(/\s+/).filter(-> it)
      n = 0
      for c in cards
        show = (!cat or c.dataset.cat == cat) and qs.every(-> (c.dataset.q or '').indexOf(it) >= 0)
        c.hidden = !show
        if show => n++
      if nores => nores.hidden = n > 0
    search.addEventListener \input, filter
    # 清除鈕, 常用關鍵字 ( 點了帶入搜尋 )
    set-q = (q) -> search.value = q; filter!; search.focus!
    document.querySelector(\.mt-sym-search-x)?.addEventListener \click, -> set-q ''
    document.querySelector(\.mt-sym-keys)?.addEventListener \click, (e) ->
      if (b = e.target.closest 'button[data-q]') => set-q b.dataset.q
    if cat-box => cat-box.addEventListener \click, (e) ->
      if !(b = e.target.closest 'button[data-cat]') => return
      cat := b.dataset.cat
      for x in cat-box.querySelectorAll \button
        x.classList.toggle \on, x == b
        x.setAttribute \aria-pressed, if x == b => \true else \false
      filter!

  # 固定在上方的列 ( 排序控制 / 首頁的篩選 ) 貼到頂端時加 .is-stuck ( 上面兩角改成直角 ). 這兩列的 top 是 -1px, 貼住時會有 1px 在畫面外
  if window.IntersectionObserver
    for n in document.querySelectorAll '.mt-sym-bar, .mt-sym-filter'
      new IntersectionObserver(((es) -> for e in es => e.target.classList.toggle \is-stuck, e.intersectionRatio < 1 and e.boundingClientRect.top < 1), {threshold: [1]}).observe n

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
  # 系統字型缺字的格子藏起來 ( 加 .is-missing ): 以 canvas 用同樣的字型畫出該字, 沒有任何像素 ( macOS 缺字時畫空白 ),
  # 或與一定缺字的字 ( U+10FFFD ) 畫得一樣 ( 方框 tofu ) 就是缺字. 只檢查單一字元 ( 可帶變體選擇符 ) 的格子, 看不見的字元不檢查.
  # Unicode 補充資料 ( unicode/<page>.json ) 整區收錄, 較新的區塊 ( 例: Supplemental Arrows-C ) 很多裝置沒有, 靠這裡藏掉
  hide-missing = ->
    cv = document.createElement \canvas
    cv.width = cv.height = 40
    if !(ctx = cv.getContext \2d, {willReadFrequently: true}) => return
    ctx.textBaseline = \middle
    draw = (c, font) ->
      ctx.clearRect 0, 0, 40, 40
      ctx.font = "28px #font"
      ctx.fillText c, 4, 20
      d = ctx.getImageData(0, 0, 40, 40).data
      [n, h] = [0, 0]
      for i from 3 til d.length by 4 when d[i] => n++; h = (h * 31 + i + d[i]) .|. 0
      if n => "#n:#h" else ''
    refs = {}
    for b in root.querySelectorAll '.mt-sym-groups .mt-sym[data-c]:not(.is-inv)'
      c = b.dataset.c.replace /[︎️]/g, ''
      if Array.from(c).length != 1 or !(s = b.querySelector \.mt-sym-c) => continue
      font = getComputedStyle(s).fontFamily
      if !(font of refs) => refs[font] = draw String.fromCodePoint(0x10FFFD), font
      p = draw c, font
      if !p or p == refs[font] => b.classList.add \is-missing
    # 整組都缺字的分類 ( 與分類選單的連結 ) 也藏起來
    for sec in root.querySelectorAll '.mt-sym-groups .mt-sym-group'
      bs = Array.from sec.querySelectorAll \.mt-sym
      if !bs.length or !bs.every(-> it.classList.contains \is-missing) => continue
      sec.classList.add \is-missing
      if sec.id and (a = document.querySelector ".mt-sym-spy a[href=\"##{sec.id}\"]") => a.classList.add \is-missing
  try hide-missing! catch e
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
