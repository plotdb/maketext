# 顏文字小劇場 ( /symbols/kaomoji/story/, 頁面與資料在 src/pug/symbols/kaomoji.pug, 劇本在 kaomoji.yaml 的 stories )
#  - 主頁 ( /symbols/kaomoji/ ) 也載入這支, 只畫 hero 右側的示範圖 ( 沒有編輯區, 用一份不放進頁面的空殼代替 )
#  - 開啟時隨機挑一個劇本: 每一步是 [分組 key, 台詞, 泡泡種類], 顏文字從該分組隨機挑
#    ( 小劇場頁的資料帶有各組的顏文字 items; 主頁沒帶, 讀頁面上該分組 ( #g-<key> ) 的格子 )
#  - 左邊編輯: 標題; 情緒流程 ( 拖動排序: pointer events, 手機也能拖; × 刪除; 選單新增 );
#    每一步: 點顏文字換一個, 泡泡種類 ( 💬 對話 / 💭 想法 / 📜 旁白框 ) 輪流切換, 台詞可以改
#  - 右邊即時合成多格漫畫 ( canvas, draw-comic ): 每一步一格, 依情緒加背景 ( 集中線 / 網點 / 陰影線 )
#  - 換個劇本 / 重新生成顏文字 ( 台詞不變 ) / 複製文字 ( 一行一步: 顏文字 + 台詞 ) / 下載漫畫 ( PNG )
(->
  if !(data-node = document.getElementById \km-story-data) => return
  # 頂部的示範圖 ( 主頁 )
  demo = document.querySelector \.mt-km-demo
  demo-cv = demo?querySelector \canvas
  if !(dlg = document.querySelector \.mt-km-story) =>
    if !demo-cv => return
    dlg = document.createElement \div
    dlg.innerHTML = '''
      <div class="mt-km-story-flow"></div><ol class="mt-km-story-lines"></ol>
      <input class="mt-km-story-name"><input class="mt-km-story-author">
      <button class="mt-km-font" data-target="all"></button><select class="mt-km-size"><option value="30" selected></option></select>
      <canvas class="mt-km-comic"></canvas><div class="mt-km-story-f"></div>'''
  data = JSON.parse data-node.textContent
  {ui, secs, groups, stories} = data
  gmap = {}
  for g in groups => gmap[g.key] = g
  flow = dlg.querySelector \.mt-km-story-flow
  lines = dlg.querySelector \.mt-km-story-lines
  name-box = dlg.querySelector \.mt-km-story-name
  author-box = dlg.querySelector \.mt-km-story-author
  font-btn = dlg.querySelector '.mt-km-font[data-target=all]'
  size-sel = dlg.querySelector \.mt-km-size
  cv = dlg.querySelector \.mt-km-comic

  # 泡泡種類, 依序切換
  BUBBLES = <[say think note]>
  BICON = say: '💬', think: '💭', note: '📜'

  # 分組的顏文字 ( 讀頁面上的格子, 第一次用到時才讀 )
  cache = {}
  items-of = (g) -> cache[g] ?= gmap[g]?items or Array.from(document.querySelectorAll "\#g-#g .mt-sym").map(-> it.dataset.c)
  # 隨機挑一個, 盡量不跟 avoid 一樣
  pick = (g, avoid) ->
    l = items-of g
    if !l.length => return ''
    if l.length > 1 and avoid => l = l.filter(-> it != avoid)
    l[Math.floor(Math.random! * l.length)]

  # font / font-name: 整份的字型 ( CSS 字型名稱 / 顯示名稱 )
  # size: 泡泡的字級
  state = {si: -1, name: '', author: '', font: null, font-name: null, size: 30, steps: []}
  uid = 0
  # 故事是一格一格 ( steps ), 每一格有一到多個顏文字 ( items ), 每個顏文字可以說話.
  # item: g 情緒 ( 分組 ), k 顏文字, t 台詞, b 泡泡種類, f / fn 這個泡泡的字型 ( CSS 名稱 / 顯示名稱 ),
  #   fx / fy 在格子裡的位置 ( 0~1, null 是自動並排 ), r 角度, sc 縮放. 第一個顏文字決定這一格的背景
  item = (g, t = '', b = \say) -> {g, k: pick(g), t, b: (if b in BUBBLES => b else \say), f: null, fn: null, fx: null, fy: null, r: 0, sc: 1}
  step = (g, t, b) -> {id: "s#{++uid}", items: [item g, t, b]}
  # emoji ( Noto Emoji 的 svg, 跟 /emoji/ 同一組, 清單見 src/pug/emoji/index.pug ): g 是 EMO, k 是 emoji 字元 ( 複製文字用 ),
  # ec 是圖檔的碼. 跟顏文字一樣可以拖動 / 說話 ( 沒打字就沒泡泡 )
  EMO = \_emoji
  ECODES = '1f602 1f923 1f62d 1f979 1f60d 1f970 1f60e 1f914 1f643 1f605 1f60a 1f601 1f606 1f609 1f618 1f60b 1f92a 1f61c 1f929 1f973 1f60f 1f612 1f644 1f62c 1f634 1f924 1f637 1f92f 1f631 1f633 1f97a 1f622 1f624 1f621 1f92c 1f480 1f921 1f47b 1f916 1f47d 1f4a9 1f607 1f917 1fae1 1fae0 1f92b 1f92d 1f610 1f611 1fae3 1f635 1f972 1f608 1f44d 1f44e 1f44f 1f64c 1f64f 1f44b 1f44c 270c 1f91e 1f4aa 1faf6 1f440 1f91d 261d 1f449 1f918 2764 1f494 1f496 1f4af 1f525 2728 2b50 1f389 1f38a 1f381 2705 274c 2757 2753 1f4a1 1f4a5 1f4a4 1f4a6 1f680 1f3c6 1f4b0 2615 1f355 1f37a 1f382 1f308 2600 1f319 26a1 1f384 1f436 1f431 1f438 1f427 1f984 1f43b 1f43c 1f422 1f41b 1f37f 1f4cc 1f4e2 23f0 1f451'.split ' '
  ech = (c) -> String.fromCodePoint.apply(null, c.split('-').map(-> parseInt it, 16))
  eitem = (c) -> {g: EMO, k: ech(c), ec: c, t: '', b: \say, f: null, fn: null, fx: null, fy: null, r: 0, sc: 1}
  # emoji 的圖, 載入後重畫
  EIMG = {}
  eimg = (c) ->
    if !EIMG[c] => EIMG[c] = new Image!; EIMG[c].onload = (-> draw!); EIMG[c].src = "/assets/emoji/noto/#c.svg"
    EIMG[c]
  load = (si) ->
    state.si = si
    state.name = stories[si].name
    state.steps = stories[si].steps.map ([g, t, b]) -> step g, t, b
    name-box.value = state.name
    render!
  shuffle = ->
    si = Math.floor(Math.random! * stories.length)
    if stories.length > 1 => while si == state.si => si = Math.floor(Math.random! * stories.length)
    load si

  el = (tag, cls, text) ->
    n = document.createElement tag
    if cls => n.className = cls
    if text? => n.textContent = text
    n

  gof = (it) -> if it.ec => {icon: it.k, name: ui.emoji} else gmap[it.g] or {icon: '', name: it.g}
  # 選情緒的下拉選單: 按鈕 ( label + ▾ ), 按了在按鈕下方 ( 下方空間不夠時改往上 ) 開清單, 依大類分組, 有最大高度
  # 清單用 position: fixed 掛在對話框裡 ( 不會被捲動區塊切掉 ), 捲動 / 點外面 / Esc 就關
  mood-btn = (cls, label, aria) ->
    b = el \button, cls
    b.type = \button
    b.title = b.ariaLabel = aria
    b.setAttribute \aria-haspopup, \listbox
    b.appendChild el(\span, '', label)
    b.appendChild el(\i, 'fa fa-caret-down')
    b
  menu = null
  close-menu = -> if menu => menu.m.remove!; menu.b.setAttribute(\aria-expanded, \false); menu := null
  # 把清單 m 掛到按鈕 b 下方 ( 下方空間不夠時改往上 ), 寬 W; 同一個按鈕再按一次就關
  popup = (b, m, W) ->
    if menu and menu.b == b => close-menu!; return false
    close-menu!
    dlg.appendChild m
    r = b.getBoundingClientRect!
    MAX = 320; below = innerHeight - r.bottom - 12; above = r.top - 12
    m.style <<< {left: "#{Math.max(8, Math.min(r.left, innerWidth - W - 8))}px", width: "#{W}px"}
    if below >= Math.min(MAX, 200) or below >= above
      m.style <<< {top: "#{r.bottom + 4}px", maxHeight: "#{Math.min(MAX, below)}px"}
    else
      m.style <<< {bottom: "#{innerHeight - r.top + 4}px", maxHeight: "#{Math.min(MAX, above)}px"}
    b.setAttribute \aria-expanded, \true
    menu := {m, b}
    true
  open-menu = (b, pick-it) ->
    m = el \div, \mt-km-menu
    m.setAttribute \role, \listbox
    # 第一項是 emoji ( 選了再打開 emoji 對話框 )
    o = el \button, 'mt-km-menu-i mt-km-menu-emo'
    o.type = \button
    o.dataset.g = EMO
    o.appendChild el(\span, \mt-km-menu-e, '😀')
    o.appendChild el(\span, '', ui.emoji)
    m.appendChild o
    for sec in secs
      m.appendChild el(\div, \mt-km-menu-h, sec.name)
      for g in groups when g.sec == sec.key
        o = el \button, \mt-km-menu-i
        o.type = \button
        o.dataset.g = g.key
        o.appendChild el(\span, \mt-km-menu-e, g.icon)
        o.appendChild el(\span, '', g.name)
        m.appendChild o
    m.addEventListener \click, (e) ->
      if !(o = e.target.closest \.mt-km-menu-i) => return
      close-menu!
      pick-it o.dataset.g
    popup b, m, 240
  # 挑顏文字的對話框: 左邊是所有分組 ( 依大類 ), 右邊是那一組的顏文字, 一開始是目前這一組, 目前的標示出來.
  # 選了別組的顏文字時, 這個顏文字的情緒也跟著換. 點外面 / × / Esc 關閉
  # 對話框的外殼: 遮罩 + 面板 ( 標題列 + 內容 bd ); 點遮罩 / × / Esc 關閉 ( hide 也清掉 pick )
  shell = (title) ->
    ov = el \div, 'mt-km-kdlg mt-km-hidden'
    ov.setAttribute \role, \dialog
    ov.setAttribute \aria-modal, \true
    p = el \div, \mt-km-kdlg-p
    hd = el \div, \mt-km-kdlg-h
    hd.appendChild el(\b, '', title)
    x = el \button, \mt-km-kdlg-x, '×'
    x.type = \button
    x.title = x.ariaLabel = ui.close
    hd.appendChild x
    p.appendChild hd
    bd = el \div, \mt-km-kdlg-b
    p.appendChild bd
    ov.appendChild p
    dlg.appendChild ov
    o = {ov, bd, pick: null}
    o.hide = -> ov.classList.add \mt-km-hidden; o.pick = null
    o.show = (pick) -> close-menu!; o.pick = pick; ov.classList.remove \mt-km-hidden
    ov.addEventListener \click, (e) -> if e.target == ov or e.target.closest(\.mt-km-kdlg-x) => o.hide!
    document.addEventListener \keydown, (e) -> if e.key == \Escape and !ov.classList.contains(\mt-km-hidden) => o.hide!
    o
  # 選好時: 先關掉再呼叫 pick
  done = (d, ...args) -> f = d.pick; d.hide!; f? ...args
  kdlg = null
  open-kdlg = (it, pick-it) ->
    if !kdlg
      kdlg := shell ui.choose
      {ov, bd} = kdlg
      side = el \div, \mt-km-kdlg-g
      for sec in secs
        side.appendChild el(\div, \mt-km-menu-h, sec.name)
        for g in groups when g.sec == sec.key
          o = el \button, \mt-km-menu-i
          o.type = \button
          o.dataset.g = g.key
          o.appendChild el(\span, \mt-km-menu-e, g.icon)
          o.appendChild el(\span, '', g.name)
          side.appendChild o
      grid = el \div, \mt-km-kgrid
      bd.appendChild side
      bd.appendChild grid
      kdlg <<< {side, grid}
      kdlg.show-group = (g) ->
        kdlg.g = g
        for o in side.querySelectorAll \.mt-km-menu-i => o.classList.toggle \on, o.dataset.g == g
        grid.innerHTML = ''
        for k in items-of g
          o = el \button, (if k == kdlg.cur => 'mt-km-ki on' else \mt-km-ki), k
          o.type = \button
          grid.appendChild o
        grid.scrollTop = 0
      ov.addEventListener \click, (e) ->
        if (o = e.target.closest '.mt-km-kdlg-g .mt-km-menu-i') => return kdlg.show-group o.dataset.g
        if (o = e.target.closest \.mt-km-ki) => done kdlg, kdlg.g, o.textContent
    kdlg.cur = it.k
    kdlg.show pick-it
    kdlg.show-group it.g
    kdlg.side.querySelector('.mt-km-menu-i.on')?scrollIntoView block: \nearest
    kdlg.grid.querySelector(\.on)?scrollIntoView block: \nearest
  # 挑 emoji 的對話框: 一個格子, cur 是目前的 ( 換 emoji 時 ), 新增時是 null
  edlg = null
  open-edlg = (cur, pick-it) ->
    if !edlg
      edlg := shell ui['choose-emoji']
      grid = el \div, 'mt-km-kgrid mt-km-egrid'
      for c in ECODES
        o = el \button, \mt-km-ei
        o.type = \button
        o.dataset.c = c
        o.title = ech c
        img = el \img
        img <<< {src: "/assets/emoji/noto/#c.svg", alt: ech(c), loading: \lazy, width: 40, height: 40}
        o.appendChild img
        grid.appendChild o
      edlg.bd.appendChild grid
      edlg.grid = grid
      grid.addEventListener \click, (e) -> if (o = e.target.closest \.mt-km-ei) => done edlg, o.dataset.c
    for o in edlg.grid.children => o.classList.toggle \on, o.dataset.c == cur
    edlg.show pick-it
    edlg.grid.querySelector(\.on)?scrollIntoView block: \nearest
  # 從「+ 情緒」選單選了 g: emoji 要先挑一個, 顏文字直接隨機一個
  new-item = (g, cb) -> if g == EMO => open-edlg null, (c) -> cb eitem(c) else cb item(g)
  dlg.addEventListener \pointerdown, (e) -> if menu and !menu.m.contains(e.target) and !menu.b.contains(e.target) => close-menu!
  window.addEventListener \scroll, (-> if menu and !menu.m.contains(it.target) => close-menu!), true
  # Esc 先關清單, 不關對話框
  dlg.addEventListener \cancel, (e) -> if menu => e.preventDefault!; close-menu!

  # 故事流程: 每一格一個標籤 ( 這一格所有情緒的 emoji, 第一個情緒的名稱, 多的以 +n 表示, × ), 最後是新增一格的選單
  render-flow = ->
    flow.innerHTML = ''
    for s in state.steps
      gs = s.items.map gof
      name = gs.0.name + (if gs.length > 1 => " +#{gs.length - 1}" else '')
      c = el \span, \mt-km-chip
      c.dataset.id = s.id
      c.appendChild el(\span, \mt-km-chip-i, gs.map(-> it.icon).join(''))
      c.appendChild el(\span, \mt-km-chip-n, name)
      c.title = gs.map(-> it.name).join(' + ')
      x = el \button, \mt-km-chip-x, '×'
      x.type = \button
      x.setAttribute \aria-label, "#{ui.remove} #{gs.0.name}"
      c.appendChild x
      flow.appendChild c
    flow.appendChild mood-btn(\mt-km-add, "+ #{ui.add}", ui.add)

  # 每一格一列: 左邊是格數, 右邊每個顏文字一行 ( 顏文字 / 泡泡種類 / 字型 / 台詞 / 刪除 ), 最後是「+ 情緒」. 各行欄寬一樣, 上下對齊
  render-lines = ->
    lines.innerHTML = ''
    if !state.steps.length => lines.appendChild el(\li, \mt-km-story-empty, ui.empty)
    for s, n in state.steps
      li = el \li, \mt-km-panel
      li.dataset.id = s.id
      # 左邊: 格數與刪掉這一格
      pn = el \div, \mt-km-pn
      pn.appendChild el(\b, '', "#{n + 1}")
      pd = el \button, \mt-km-pdel, '×'
      pd.type = \button
      pd.title = pd.ariaLabel = "#{ui.remove} #{n + 1}"
      pn.appendChild pd
      li.appendChild pn
      body = el \div, \mt-km-pb
      for it, j in s.items
        row = el \div, \mt-km-row
        row.dataset.i = j
        k = el \button, \mt-km-k, (if it.ec => '' else it.k)
        k.type = \button
        k.title = if it.ec => ui['choose-emoji'] else "#{gof(it).name} · #{ui.reroll}"
        if it.ec
          k.classList.add \is-e
          img = el \img
          img <<< {src: "/assets/emoji/noto/#{it.ec}.svg", alt: it.k, width: 26, height: 26}
          k.appendChild img
        # 顏文字 ( 點了隨機換一個 ) + ▾ ( 打開對話框挑 )
        kbox = el \div, \mt-km-kw
        kbox.appendChild k
        kl = el \button, \mt-km-kl
        kl.type = \button
        kl.title = kl.ariaLabel = if it.ec => ui['choose-emoji'] else ui.choose
        kl.setAttribute \aria-haspopup, \dialog
        kl.appendChild el(\i, 'fa fa-caret-down')
        kbox.appendChild kl
        row.appendChild kbox
        b = el \button, \mt-km-b, BICON[it.b]
        b.type = \button
        b.title = b.ariaLabel = ui[it.b]
        row.appendChild b
        # 這個泡泡的字型 ( 有指定時顯示為選取狀態 )
        f = el \button, \mt-km-f, 'Aa'
        f.type = \button
        f.title = f.ariaLabel = if it.fn => "#{ui['font-one']}: #{it.fn}" else ui['font-one']
        if it.f => f.classList.add \on; f.style.fontFamily = "\"#{it.f}\""
        row.appendChild f
        t = el \input, 'form-control form-control-sm mt-km-t'
        t.value = it.t
        t.placeholder = ui.line
        t.setAttribute \aria-label, ui.line
        row.appendChild t
        # 刪除 ( 刪掉最後一個就是刪掉這一格 )
        x = el \button, \mt-km-kx
        x.type = \button
        x.title = x.ariaLabel = ui.remove
        x.appendChild el(\i, 'fa fa-trash-o')
        row.appendChild x
        body.appendChild row
      body.appendChild mood-btn(\mt-km-kadd, "+ #{ui['add-mood']}", ui['add-k'])
      li.appendChild body
      lines.appendChild li

  render = -> render-flow!; render-lines!; draw!
  find = (id) -> state.steps.find(-> it.id == id)

  flow.addEventListener \click, (e) ->
    if !(x = e.target.closest \.mt-km-chip-x) => return
    id = x.closest(\.mt-km-chip).dataset.id
    state.steps = state.steps.filter(-> it.id != id)
    render!
  flow.addEventListener \click, (e) ->
    if !(b = e.target.closest \.mt-km-add) => return
    open-menu b, (g) -> new-item g, (x) ->
      state.steps.push {id: "s#{++uid}", items: [x]}
      render!
      # 新的一格直接可以打台詞
      lines.querySelector('li:last-child .mt-km-t')?focus!

  # 點到的那一格與那一個顏文字
  at = (e) ->
    if !(li = e.target.closest \.mt-km-panel) or !(s = find li.dataset.id) => return null
    row = e.target.closest \.mt-km-row
    {s, j: (if row => +row.dataset.i else -1), it: (if row => s.items[+row.dataset.i] else null)}
  lines.addEventListener \click, (e) ->
    if !(o = at e) => return
    if e.target.closest \.mt-km-pdel =>
      state.steps = state.steps.filter(-> it != o.s)
      state.sel = null
      return render!
    # 這一格再加一個情緒 ( 自動跟其它沒拖過的並排 ), 直接可以打它的台詞
    if (b = e.target.closest \.mt-km-kadd) =>
      return open-menu b, (g) -> new-item g, (x) ->
        o.s.items.push x
        state.sel = {id: o.s.id, j: o.s.items.length - 1}
        render-flow!; render-lines!; draw!
        lines.querySelector("[data-id=#{o.s.id}] .mt-km-row:last-of-type .mt-km-t")?focus!
    if !o.it => return
    {s, j, it} = o
    if e.target.closest \.mt-km-kx =>
      s.items.splice j, 1
      if !s.items.length => state.steps = state.steps.filter(-> it != s)
      state.sel = null
      render-flow!; render-lines!; draw!
    else if it.ec and e.target.closest '.mt-km-k, .mt-km-kl' =>
      open-edlg it.ec, (c) ->
        it <<< {k: ech(c), ec: c}
        render-flow!; render-lines!; draw!
    else if e.target.closest \.mt-km-k =>
      it.k = pick it.g, it.k
      render-lines!; draw!
    else if (b = e.target.closest \.mt-km-kl) =>
      open-kdlg it, (g, k) ->
        it <<< {g, k}
        render-flow!; render-lines!; draw!
    else if e.target.closest \.mt-km-f => choose-font it
    else if (b = e.target.closest \.mt-km-b) =>
      it.b = BUBBLES[(BUBBLES.indexOf(it.b) + 1) % BUBBLES.length]
      b.textContent = BICON[it.b]
      b.title = b.ariaLabel = ui[it.b]
      draw!
  lines.addEventListener \input, (e) ->
    if !(t = e.target.closest \.mt-km-t) or !(o = at e) or !o.it => return
    o.it.t = t.value
    draw!
  name-box.addEventListener \input, -> state.name = name-box.value; draw!
  author-box.addEventListener \input, -> state.author = author-box.value; draw!
  font-btn.addEventListener \click, -> choose-font null
  size-sel.addEventListener \change, -> state.size = +size-sel.value or 30; draw!

  # ---- 字型選擇器 ( @xlfont/choose, 同 poster 的 choose-font ), 第一次打開才建立 ----
  # target: null 是整份的字型, 不然是那一步. 選到的字型等瀏覽器載入後再重畫
  XFL-BASE = 'https://xlfont.maketext.io'
  chooser = null
  set-font = (target, font) ->
    [css, name] = if font => [font.cssName, font.name or font.cssName] else [null, null]
    if target => target <<< {f: css, fn: name} else state <<< {font: css, font-name: name}
    font-btn.textContent = state.font-name or ui['font-default']
    if state.font => font-btn.style.fontFamily = "\"#{state.font}\"" else font-btn.style.fontFamily = ''
    render-lines!
    if css => document.fonts.load("30px \"#css\"").then(-> draw!).catch(-> draw!) else draw!
  choose-font = (target) ->
    if !chooser =>
      overlay = document.createElement \div
      overlay.className = 'mt-xfc-overlay mt-xfc-hidden'
      overlay.innerHTML = document.getElementById(\mt-xfc-tpl).innerHTML
      dlg.appendChild overlay
      hide = -> overlay.classList.add \mt-xfc-hidden
      overlay.addEventListener \mousedown, (e) -> if e.target == overlay => hide!
      reset = overlay.querySelector '[data-act=font-reset]'
      reset.addEventListener \click, -> hide!; set-font chooser.target, null
      chooser := {overlay, hide, reset, target: null, xfc: new xfc do
        root: overlay.querySelector(\.xfc), meta: "#XFL-BASE/meta", links: "#XFL-BASE/links", init-render: false
      }
      chooser.xfc.on \choose, (font) ->
        chooser.hide!
        if font => set-font chooser.target, font
      chooser.xfc.init!then ->
        chooser.xfc.meta.family = chooser.xfc.meta.family.filter -> !/^jsMath /.test(it.n)
        chooser.xfc.render!
    chooser.target = target
    chooser.reset.textContent = if target => ui['font-reset-one'] else ui['font-reset']
    chooser.overlay.classList.remove \mt-xfc-hidden

  # 拖動排序: 按住標籤移動, 經過其它標籤時插到它前面 / 後面; 放開後依新的順序重畫
  drag = null
  flow.addEventListener \pointerdown, (e) ->
    if e.button != 0 or e.target.closest(\.mt-km-chip-x) or !(c = e.target.closest \.mt-km-chip) => return
    drag := {c, id: e.pointerId, moved: false}
    c.setPointerCapture e.pointerId
  flow.addEventListener \pointermove, (e) ->
    if !drag or e.pointerId != drag.id => return
    o = document.elementFromPoint(e.clientX, e.clientY)?closest \.mt-km-chip
    if !drag.moved => drag.moved = true; drag.c.classList.add \is-drag
    if !o or o == drag.c or o.parentNode != flow => return
    r = o.getBoundingClientRect!
    after = e.clientX > r.left + r.width / 2
    flow.insertBefore drag.c, (if after => o.nextSibling else o)
  end-drag = (e) ->
    if !drag or e.pointerId != drag.id => return
    drag.c.classList.remove \is-drag
    if drag.moved
      ids = Array.from(flow.querySelectorAll \.mt-km-chip).map(-> it.dataset.id)
      state.steps = ids.map(find).filter(-> it)
      render-lines!
      draw!
    drag := null
  flow.addEventListener \pointerup, end-drag
  flow.addEventListener \pointercancel, end-drag

  # ---- 漫畫 ( canvas ) ----
  # 寬 1080. 一格一步: 三步以內一欄, 否則兩欄 ( 單數時最後一格佔滿整列 ). 上方標題, 下方網址
  W = 1080; PAD = 28; GAP = 18; PH = 380; HEAD = 78; FOOT = 44
  FONT = '"PingFang TC", "Noto Sans TC", "Hiragino Sans", "Microsoft JhengHei", "Apple Color Emoji", "Segoe UI Emoji", sans-serif'
  # 情緒 -> 背景: focus 集中線, love 粉紅網點, gloom 陰影線, happy 黃色網點
  MOOD =
    focus: <[surprise angry table fear fight run cheer sports]>
    love: <[love kiss hug shy friends flowers]>
    gloom: <[sad cry tired sick annoyed weather]>
    happy: <[joy laugh celebrate dance money holiday cool]>
  mood-of = (g) -> [k for k, l of MOOD when g in l].0
  # 固定的亂數 ( 同一格每次畫出來一樣, 打字時背景不會跳 )
  rng = (seed) ->
    h = 2166136261
    for i from 0 til seed.length => h = Math.imul(h .^. seed.charCodeAt(i), 16777619)
    -> h := Math.imul(h .^. (h .>>>. 15), 2246822507); h := Math.imul(h .^. (h .>>>. 13), 3266489909); ((h .^. (h .>>>. 16)) .>>>. 0) / 4294967296

  # 斷行: 中日文一個字一段, 英文一個字 ( word ) 一段
  wrap = (ctx, text, max) ->
    toks = text.match(/[⺀-鿿豈-﫿＀-￯]|[^\s⺀-鿿豈-﫿＀-￯]+|\s+/g) or []
    out = []; cur = ''
    for t in toks
      if ctx.measureText(cur + t).width > max and cur.trim! => out.push cur.trim!; cur = t.trimStart!
      else cur += t
    if cur.trim! => out.push cur.trim!
    # 標點不放行首: 接回上一行
    for n from out.length - 1 til 0 by -1
      if (m = /^[，,。.、！!？?」』）)：:；;…~～]+/.exec out[n]) and out[n].length > m.0.length
        out[n - 1] += m.0; out[n] = out[n].slice(m.0.length).trim!
    out

  # 平均斷行: 先以 max 斷, 再把寬度縮到行數不變的最小值 ( 避免最後一行只剩一個字 )
  wrap-even = (ctx, text, max) ->
    ls = wrap ctx, text, max
    if ls.length < 2 => return ls
    n = ls.length
    w = ctx.measureText(text).width / n
    while w < max and (r = wrap ctx, text, w).length > n => w += 8
    if w < max => r else ls

  # 網點
  dots = (ctx, x, y, w, h, color, gap = 12, r = 1.8) ->
    ctx.fillStyle = color
    for j from 0 til Math.ceil(h / gap) + 1
      for i from 0 til Math.ceil(w / gap) + 1
        ctx.beginPath!
        ctx.arc x + i * gap + (if j % 2 => gap / 2 else 0), y + j * gap, r, 0, Math.PI * 2
        ctx.fill!

  draw-bg = (ctx, x, y, w, h, s, kx, ky, rand) ->
    switch mood-of s.items.0?g
    | \focus =>
      # 集中線: 從格子外圍往顏文字收的細長三角形
      ctx.fillStyle = 'rgba(0,0,0,.16)'
      R = Math.hypot(w, h); r0 = Math.min(w, h) * 0.34
      for i from 0 til 110
        a = rand! * Math.PI * 2; da = 0.004 + rand! * 0.01; r1 = r0 + rand! * r0 * 0.5
        ctx.beginPath!
        ctx.moveTo kx + Math.cos(a) * r1, ky + Math.sin(a) * r1
        ctx.lineTo kx + Math.cos(a - da) * R, ky + Math.sin(a - da) * R
        ctx.lineTo kx + Math.cos(a + da) * R, ky + Math.sin(a + da) * R
        ctx.fill!
    | \love =>
      ctx.fillStyle = '#fff0f5'; ctx.fillRect x, y, w, h
      dots ctx, x, y, w, h, 'rgba(255,120,170,.28)', 14, 2.2
    | \gloom =>
      ctx.fillStyle = '#eef2f7'; ctx.fillRect x, y, w, h
      # 陰影線: 從上方垂下的直線
      ctx.strokeStyle = 'rgba(70,90,130,.28)'; ctx.lineWidth = 2
      for i from 0 til Math.floor(w / 9)
        ctx.beginPath!
        ctx.moveTo x + i * 9 + 4, y
        ctx.lineTo x + i * 9 + 4, y + h * (0.25 + rand! * 0.35)
        ctx.stroke!
    | \happy =>
      ctx.fillStyle = '#fffbe6'; ctx.fillRect x, y, w, h
      dots ctx, x, y, w, h, 'rgba(255,190,40,.32)', 16, 2.6

  # 泡泡: measure-bubble 算大小 ( 位置在 draw-panel 依顏文字的位置排 ), draw-bubble 畫
  # say: 橢圓 ( 扁的時候改圓角矩形 ) + 尾巴朝自己的顏文字; think: 雲朵 + 小圓點; note: 左上角的旁白框
  # 字型: 這個泡泡的 f, 沒有時用整份的 state.font, 再沒有用 FONT
  # 泡泡的字級 ( 整份共用, 對話框的字級選單 ), 行高跟著字級
  bub-size = -> state.size or 30
  LH = -> Math.round(bub-size! * 1.27)
  bub-font = (it) ->
    f = it.f or state.font
    "bold #{bub-size!}px " + (if f => "\"#f\", #FONT" else FONT)
  # nb: 這一格有幾個對話 / 想法泡泡 ( 寬度要分著用 )
  measure-bubble = (ctx, it, w, nb) ->
    if !it.t.trim! => return null
    ctx.font = bub-font it
    if it.b == \note
      ls = wrap-even ctx, it.t.trim!, w * 0.62
      bw = Math.max.apply(null, ls.map(-> ctx.measureText(it).width)) + 28
      return {type: \note, ls, w: bw, h: ls.length * LH! + 18, font: ctx.font}
    # 想法泡泡斷窄一點, 比較圓; 好幾個泡泡時每個只能用一份寬度
    share = (w - 32) / Math.max(nb, 1)
    max = Math.min(w * (if it.b == \think => 0.4 else 0.5), 420, (share - 28) / 1.42)
    ls = wrap-even ctx, it.t.trim!, Math.max(max, 90)
    tw = Math.max.apply(null, ls.map(-> ctx.measureText(it).width)); th = ls.length * LH!
    if it.b == \say and th / tw < 0.3
      # 扁的對話泡泡: 圓角矩形
      bw = Math.min(tw + 48, w - 32)
      return {type: \say, shape: \rect, ls, rx: bw / 2, ry: (th + 30) / 2, m: 0, font: ctx.font}
    # 包住文字的橢圓: 半徑是文字框的 1/√2 倍再加一點. 雲朵外圍的小圓會凸出去, 要多留邊
    rx = tw / 2 * 1.42 + 14; ry = th / 2 * 1.42 + 12
    m = if it.b == \think => bump-r(rx, ry) + 2 else 0
    {type: it.b, shape: \ellipse, ls, rx: Math.min(rx, w / 2 - 16 - m), ry, m, font: ctx.font}

  # 雲朵小圓的半徑: 跟著泡泡的高度 ( 扁的泡泡小圓也小 )
  bump-r = (rx, ry) -> Math.max(12, Math.min(26, Math.min(rx, ry) * 0.42))

  # (x, y) 往 (tx, ty) 的單位向量, 至少往下
  toward = (x, y, tx, ty) ->
    dx = tx - x; dy = Math.max(ty - y, 20)
    d = Math.hypot(dx, dy)
    [dx / d, dy / d]

  TAIL_W = 16
  # 對話泡泡連同尾巴是一條路徑 ( 尾巴從外框長出來, 沒有接縫 )
  say-path = (ctx, b, kx, ktop) ->
    {cx, cy, rx, ry} = b
    L = ry * 0.15 + 40
    ctx.beginPath!
    if b.shape == \rect
      x0 = cx - rx; x1 = cx + rx; y0 = cy - ry; y1 = cy + ry
      r = Math.min ry, 22
      # 尾巴在底邊, 偏向顏文字那一側
      bx = Math.max(x0 + r + 18, Math.min(x1 - r - 18, cx + (kx - cx) * 0.4))
      [ux, uy] = toward bx, y1, kx, ktop
      ctx.moveTo x0 + r, y0
      ctx.arcTo x1, y0, x1, y1, r
      ctx.arcTo x1, y1, x0, y1, r
      ctx.lineTo bx + TAIL_W / 2, y1
      ctx.lineTo bx + ux * L, y1 + uy * L
      ctx.lineTo bx - TAIL_W / 2, y1
      ctx.arcTo x0, y1, x0, y0, r
      ctx.arcTo x0, y0, x1, y0, r
    else
      # 橢圓上朝顏文字方向的那一點 ( 參數角 t ), 尾巴的根部在 t 的左右兩側
      t = Math.atan2((ktop - cy) / ry, (kx - cx) / rx)
      t = Math.max(Math.PI * 0.2, Math.min(Math.PI * 0.8, t))
      # 根部固定寬 TAIL_W: 參數角的偏移 = 半寬 / 該點的弧長速度
      d = TAIL_W / 2 / Math.hypot(rx * Math.sin(t), ry * Math.cos(t))
      px = cx + Math.cos(t) * rx; py = cy + Math.sin(t) * ry
      [ux, uy] = toward px, py, kx, ktop
      ctx.ellipse cx, cy, rx, ry, 0, t + d, t - d + Math.PI * 2
      ctx.lineTo px + ux * L, py + uy * L
    ctx.closePath!

  draw-bubble = (ctx, b, kx, ktop) ->
    ctx.font = b.font
    ctx.lineWidth = 3; ctx.lineJoin = \round; ctx.strokeStyle = '#111'; ctx.fillStyle = '#fff'
    if b.type == \note
      ctx.fillStyle = '#fff3b0'
      ctx.fillRect b.x, b.y, b.w, b.h
      ctx.strokeRect b.x, b.y, b.w, b.h
      ctx.fillStyle = '#111'; ctx.textAlign = \left; ctx.textBaseline = \middle
      for l, j in b.ls => ctx.fillText l, b.x + 14, b.y + 9 + LH! * j + LH! / 2
      return
    {cx, cy, rx, ry} = b
    if b.type == \think
      # 雲朵: 沿著橢圓一圈小圓 ( 圓心稍微往內 ), 先描邊再整個填白蓋掉內側的線
      r = bump-r rx, ry
      per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)))
      n = Math.max 8, Math.round(per / (r * 1.5))
      bumps = for j from 0 til n
        a = j / n * Math.PI * 2
        [cx + Math.cos(a) * (rx - r * 0.3), cy + Math.sin(a) * (ry - r * 0.3), r]
      for [px, py, pr] in bumps => ctx.beginPath!; ctx.arc px, py, pr, 0, Math.PI * 2; ctx.fill!; ctx.stroke!
      for [px, py, pr] in bumps => ctx.beginPath!; ctx.arc px, py, pr - 1.5, 0, Math.PI * 2; ctx.fill!
      ctx.beginPath!; ctx.ellipse cx, cy, rx - r * 0.3, ry - r * 0.3, 0, 0, Math.PI * 2; ctx.fill!
      # 往顏文字方向的兩個小圓點 ( 只要方向對, 不用碰到顏文字 )
      [ux, uy] = toward cx, cy + ry, kx, ktop
      for [d, rr] in [[r * 0.9 + 10, 9], [r * 0.9 + 32, 6]]
        ctx.beginPath!; ctx.arc cx + ux * d, cy + ry + uy * d, rr, 0, Math.PI * 2; ctx.fill!; ctx.stroke!
    else
      say-path ctx, b, kx, ktop
      ctx.fill!; ctx.stroke!
    ctx.fillStyle = '#111'; ctx.textAlign = \center; ctx.textBaseline = \middle
    for l, j in b.ls => ctx.fillText l, cx, cy - (b.ls.length - 1) * LH! / 2 + j * LH!

  # 一格: 背景, 顏文字 ( 每個可以有自己的位置 / 角度 / 縮放 ), 泡泡 ( 每個顏文字自己的, 尾巴朝自己 ), 外框, 角落的編號
  # hits: 有給的話記下每個顏文字的位置與大小 ( 預覽上點選 / 拖動用 )
  # 顏文字可能有好幾行 ( 例: 整隻貓 ): 寬度取最寬的一行
  kw = (ctx, k) -> Math.max.apply(null, k.split('\n').map(-> ctx.measureText(it).width))
  kn = (k) -> k.split('\n').length
  fit = (ctx, k, max, w) ->
    fs = max
    ctx.font = "#{fs}px #FONT"
    while fs > 22 and kw(ctx, k) > w => fs -= 4; ctx.font = "#{fs}px #FONT"
    fs
  draw-panel = (ctx, x, y, w, h, s, i, hits) ->
    rand = rng s.id
    ctx.save!
    ctx.beginPath!; ctx.rect x, y, w, h; ctx.clip!
    ctx.fillStyle = '#fff'; ctx.fillRect x, y, w, h
    # 泡泡的大小; 旁白框疊在左上角, 對話 / 想法泡泡排在旁白下面的一列
    nb = s.items.filter(-> it.t.trim! and it.b != \note).length
    bubs = s.items.map(-> measure-bubble ctx, it, w, nb)
    ny = y
    for b in bubs when b and b.type == \note => b.x = x; b.y = ny; b.bottom = ny + b.h; ny += b.h - 3
    band = if ny > y => ny + 10 else y + 16
    for b in bubs when b and b.type != \note => b.cy = band + b.m + b.ry; b.bottom = b.cy + b.ry + b.m
    top = Math.max.apply(null, [y] ++ bubs.filter(-> it).map(-> it.bottom + 24))
    # 沒拖過的 ( fx 是 null ) 自動排: 在泡泡下方的空間並排, 拖過的放在拖到的位置
    autos = s.items.filter(-> !it.fx?)
    na = autos.length
    # 並排的用同一個字級: 先量每個的寬度, 一起縮到放得進格子寬度的八成五, 再依序排開 ( 中間留 GAPK ).
    # 三個以上而且縮太小時排成兩行
    GAPK = 28
    base = if na > 1 => 64 else 76
    ctx.font = "#{base}px #FONT"
    aw = autos.map(-> kw ctx, it.k)
    row-scale = (ws) -> Math.min 1, (w * 0.85 - GAPK * (ws.length - 1)) / Math.max(ws.reduce(((a, b) -> a + b), 0), 1)
    rows = [aw.map((v, n) -> n)]
    if na >= 3 and row-scale(aw) < 0.55
      h1 = Math.ceil(na / 2)
      rows = [[0 til h1], [h1 til na]]
    scale = Math.min.apply(null, rows.map(-> row-scale it.map(-> aw[it])))
    afs = Math.max 18, base * scale
    ax = []; arow = []
    for r, ri in rows
      ws = r.map(-> aw[it] * scale)
      cur = x + (w - (ws.reduce(((a, b) -> a + b), 0) + GAPK * (r.length - 1))) / 2
      for n, q in r => ax[n] = cur + ws[q] / 2; arow[n] = ri; cur += ws[q] + GAPK
    nrow = rows.length
    geo = for it, j in s.items
      if it.fx?
        fs = fit(ctx, it.k, 60, w * 0.6) * it.sc
        cx = x + it.fx * w; cy = y + it.fy * h
      else
        n = autos.indexOf it
        fs = afs * it.sc
        cx = ax[n]
        # 整組 ( 一或兩行 ) 的中心放在泡泡下方的空間, 不超出格子
        bh = afs * 1.25 * nrow
        mid = Math.min(y + h - bh / 2 - 14, Math.max(top + bh / 2 + 14, y + h * 0.62))
        cy = mid + (arow[n] - (nrow - 1) / 2) * afs * 1.25
      ctx.font = "#{fs}px #FONT"
      # emoji 畫成正方形的圖
      if it.ec => {it, j, fs, cx, cy, w: fs * 1.15, h: fs * 1.15, r: it.r}
      else {it, j, fs, cx, cy, w: kw(ctx, it.k), h: fs * 1.15 * kn(it.k), r: it.r}
    # 對話 / 想法泡泡的橫向位置: 只有一個顏文字時左右交錯 ( 不要離中間太遠 ); 好幾個時對齊各自的顏文字, 由左往右排開不重疊
    spk = [[b, geo[j]] for b, j in bubs when b and b.type != \note]
    if s.items.length == 1 and spk.length
      [b] = spk.0
      hw = b.rx + b.m
      cx = if i % 2 => x + w - 24 - hw else x + 24 + hw
      mid = x + w / 2; far = hw + w * 0.08
      b.cx = Math.max(mid - far, Math.min(mid + far, cx))
    else
      spk.sort (a, b) -> a.1.cx - b.1.cx
      prev = x + 16
      for [b, g] in spk
        hw = b.rx + b.m
        b.cx = Math.max(g.cx, prev + hw)
        prev = b.cx + hw + 10
      over = prev - 10 - (x + w - 16)
      if over > 0 => for [b] in spk => b.cx -= over
    m = geo.0
    draw-bg ctx, x, y, w, h, s, m.cx, m.cy, rand
    ctx.fillStyle = '#111'; ctx.textAlign = \center; ctx.textBaseline = \middle
    for g in geo
      ctx.save!
      ctx.translate g.cx, g.cy
      ctx.rotate g.r
      ctx.font = "#{g.fs}px #FONT"
      # emoji: 圖還沒載入時先畫字元
      if g.it.ec and (img = eimg g.it.ec).complete and img.naturalWidth => ctx.drawImage img, -g.w / 2, -g.h / 2, g.w, g.h
      else
        ls = g.it.k.split '\n'
        for l, q in ls => ctx.fillText l, 0, (q - (ls.length - 1) / 2) * g.fs * 1.15
      ctx.restore!
    for b, j in bubs when b => draw-bubble ctx, b, geo[j].cx, geo[j].cy - geo[j].h / 2
    # 編號: 左下角的小黑標
    ctx.fillStyle = '#111'; ctx.fillRect x, y + h - 30, 32, 30
    ctx.fillStyle = '#fff'; ctx.font = "bold 18px #FONT"; ctx.textAlign = \center; ctx.textBaseline = \middle
    ctx.fillText "#{i + 1}", x + 16, y + h - 14
    ctx.restore!
    ctx.lineWidth = 5; ctx.strokeStyle = '#111'
    ctx.strokeRect x, y, w, h
    if hits => for g in geo => hits.push(g <<< {s, px: x, py: y, pw: w, ph: h})

  # 畫到 canvas: 標題 name, 每一步一格
  # opts.ui: 對話框的預覽 ( 記下 hits, 畫選取框 ); 示範圖與下載的 PNG 不用
  draw-comic = (cv, name, steps, opts = {}) ->
    if opts.ui => hits.length = 0
    n = steps.length
    cols = if n <= 3 => 1 else 2
    rows = Math.max 1, Math.ceil(n / cols)
    H = HEAD + rows * PH + (rows - 1) * GAP + FOOT + PAD
    cv.width = W; cv.height = H
    ctx = cv.getContext \2d
    ctx.fillStyle = '#fff'; ctx.fillRect 0, 0, W, H
    ctx.fillStyle = '#111'; ctx.textAlign = \left; ctx.textBaseline = \middle
    tf = if state.font => "\"#{state.font}\", #FONT" else FONT
    ctx.font = "bold 36px #tf"
    title = name.trim! or ui.title
    ctx.fillText title, PAD, HEAD / 2 + 4
    # 作者: 接在標題後面 ( 右上角會被對話框的關閉鈕蓋住 )
    if state.author.trim!
      tx = PAD + ctx.measureText(title).width + 18
      ctx.fillStyle = '#666'; ctx.font = "22px #tf"
      ctx.fillText ui.by.replace('%s', state.author.trim!), tx, HEAD / 2 + 8
    pw = (W - PAD * 2 - GAP * (cols - 1)) / cols
    for s, i in steps
      r = Math.floor(i / cols); c = i % cols
      # 兩欄而且是單數時, 最後一格佔滿整列
      full = cols == 2 and i == n - 1 and n % 2
      x = PAD + c * (pw + GAP); y = HEAD + r * (PH + GAP)
      draw-panel ctx, x, y, (if full => W - PAD * 2 else pw), PH, s, i, (if opts.ui => hits else null)
    ctx.fillStyle = '#999'; ctx.textAlign = \right; ctx.font = "20px #FONT"
    ctx.fillText 'maketext.io/symbols/kaomoji/story', W - PAD, H - FOOT / 2 - 4
    if opts.ui and (h = sel-hit!) => draw-sel ctx, h

  # ---- 預覽上點選顏文字: 拖動 / 旋轉 ( 上方圓點 ) / 縮放 ( 右下角方塊 ) ----
  hits = []
  ROT_D = 40; HANDLE = 14
  sel-hit = -> if state.sel => hits.find(-> it.s.id == state.sel.id and it.j == state.sel.j) else null
  # 選取框 ( 虛線, 跟著角度轉 ) 與把手
  draw-sel = (ctx, h) ->
    ctx.save!
    ctx.translate h.cx, h.cy
    ctx.rotate h.r
    hw = h.w / 2 + 8; hh = h.h / 2 + 4
    ctx.strokeStyle = '#1a73e8'; ctx.lineWidth = 2; ctx.setLineDash [8, 6]
    ctx.strokeRect -hw, -hh, hw * 2, hh * 2
    ctx.setLineDash []
    ctx.beginPath!; ctx.moveTo 0, -hh; ctx.lineTo 0, -hh - ROT_D + HANDLE; ctx.stroke!
    ctx.fillStyle = '#fff'
    ctx.beginPath!; ctx.arc 0, -hh - ROT_D, HANDLE, 0, Math.PI * 2; ctx.fill!; ctx.stroke!
    ctx.fillRect hw - HANDLE, hh - HANDLE, HANDLE * 2, HANDLE * 2
    ctx.strokeRect hw - HANDLE, hh - HANDLE, HANDLE * 2, HANDLE * 2
    ctx.restore!
  to-canvas = (e) ->
    r = cv.getBoundingClientRect!
    [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]
  # 轉到顏文字自己的座標 ( 中心為原點, 不旋轉 )
  local = (h, px, py) ->
    dx = px - h.cx; dy = py - h.cy; c = Math.cos(-h.r); n = Math.sin(-h.r)
    [dx * c - dy * n, dx * n + dy * c]
  hit-test = (px, py) ->
    if (h = sel-hit!)
      [lx, ly] = local h, px, py
      hw = h.w / 2 + 8; hh = h.h / 2 + 4
      if Math.hypot(lx, ly + hh + ROT_D) < HANDLE + 10 => return {h, mode: \rotate}
      if Math.abs(lx - hw) < HANDLE + 10 and Math.abs(ly - hh) < HANDLE + 10 => return {h, mode: \scale}
    # 後畫的在上面
    for h in hits.slice!reverse!
      [lx, ly] = local h, px, py
      if Math.abs(lx) < h.w / 2 + 8 and Math.abs(ly) < h.h / 2 + 6 => return {h, mode: \move}
    null
  CURSOR = move: \move, rotate: \grab, scale: \nwse-resize
  pdrag = null
  cv.addEventListener \pointerdown, (e) ->
    [px, py] = to-canvas e
    t = hit-test px, py
    if !t =>
      if state.sel => state.sel = null; cv.style.touchAction = ''; draw!
      return
    {h} = t
    already = state.sel and state.sel.id == h.s.id and state.sel.j == h.j
    state.sel = {id: h.s.id, j: h.j}
    # 手機: 第一下只選取 ( 才不會擋住捲動 ), 選取後再拖
    cv.style.touchAction = \none
    if e.pointerType == \touch and !already => draw!; return
    e.preventDefault!
    cv.setPointerCapture e.pointerId
    it = h.it
    pdrag := {mode: t.mode, id: e.pointerId, h, px, py, fx: (h.cx - h.px) / h.pw, fy: (h.cy - h.py) / h.ph, sc: it.sc, d: Math.hypot(px - h.cx, py - h.cy)}
    draw!
  cv.addEventListener \pointermove, (e) ->
    [px, py] = to-canvas e
    if !pdrag or e.pointerId != pdrag.id
      if e.pointerType != \touch => t = hit-test(px, py); cv.style.cursor = if t => CURSOR[t.mode] else ''
      return
    {h} = pdrag; it = h.it
    switch pdrag.mode
    | \move =>
      it.fx = Math.max(0, Math.min(1, pdrag.fx + (px - pdrag.px) / h.pw))
      it.fy = Math.max(0, Math.min(1, pdrag.fy + (py - pdrag.py) / h.ph))
    | \rotate =>
      a = Math.atan2(py - h.cy, px - h.cx) + Math.PI / 2
      # 接近水平時吸附到 0 度
      if Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.08 => a = 0
      it.r = a
    | \scale =>
      it.sc = Math.max(0.3, Math.min(3, pdrag.sc * Math.hypot(px - h.cx, py - h.cy) / Math.max(pdrag.d, 1)))
    draw!
  end-pdrag = (e) -> if pdrag and e.pointerId == pdrag.id => pdrag := null
  cv.addEventListener \pointerup, end-pdrag
  cv.addEventListener \pointercancel, end-pdrag

  # 對話框的預覽, 與頂部的示範圖 ( 同一個劇本的前四格, 2x2 )
  draw-all = ->
    draw-comic cv, state.name, state.steps, {ui: true}
    if demo-cv => draw-comic demo-cv, state.name, state.steps.slice(0, 4)
  # 連續修改時一個 frame 只畫一次
  pending = false
  draw = ->
    if pending => return
    pending := true
    requestAnimationFrame -> pending := false; draw-all!

  copy = (text) ->
    if navigator.clipboard?writeText => return navigator.clipboard.writeText(text)
    new Promise (res, rej) ->
      ta = document.createElement \textarea
      ta.value = text
      ta.style <<< {position: \fixed, opacity: 0}
      dlg.appendChild ta
      ta.select!
      ok = try document.execCommand \copy catch e => false
      ta.remove!
      if ok => res! else rej!
  flash = (b, ok) ->
    label = b.innerHTML
    b.textContent = if ok => "✓ #{ui.copied}" else '×'
    setTimeout (-> b.innerHTML = label), 1500

  dlg.querySelector(\.mt-km-story-f).addEventListener \click, (e) ->
    if !(b = e.target.closest '[data-act]') => return
    switch b.dataset.act
    | \shuffle => shuffle!
    | \regen =>
      for s in state.steps
        for it in s.items when !it.ec => it.k = pick it.g, it.k
      render-lines!
      draw!
    | \copy =>
      # 一行一個顏文字 ( 顏文字 + 台詞 ), 格與格之間空一行
      text = state.steps.map((s) -> s.items.map(-> [it.k, it.t.trim!].filter(-> it).join(' ')).join('\n')).join('\n\n')
      if !text => return
      copy(text).then((-> flash b, true), (-> flash b, false))
    | \png =>
      # 下載的圖不要選取框, 存完再畫回來
      draw-comic cv, state.name, state.steps
      cv.toBlob (blob) ->
        draw!
        if !blob => return
        a = document.createElement \a
        a.href = URL.createObjectURL blob
        a.download = "kaomoji-comic.png"
        document.body.appendChild a
        a.click!
        a.remove!
        setTimeout (-> URL.revokeObjectURL a.href), 4000

  # 小劇場頁 ( 桌機 ): 卡片高度填滿畫面剩下的部分, 由 css 以 --km-top ( 卡片頂端在頁面上的位置 ) 計算
  if dlg.classList.contains \mt-km-story-page
    fit-top = -> dlg.style.setProperty \--km-top, "#{Math.round dlg.getBoundingClientRect!top + window.scrollY}px"
    fit-top!
    window.addEventListener \resize, fit-top
    window.addEventListener \load, fit-top
  # 頁面載入時就隨機挑一個劇本 ( 示範圖要用 ), 開啟時沿用 ( 保留上次的編輯 )
  shuffle!
  document.fonts?ready.then -> draw!
)!
