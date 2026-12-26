# 名字產生器的主題頁 ( src/pug/name-generator/default.pug, 資料格式見該檔開頭 )
#  - list: 依目前的選項挑出可用的 rules, 照權重抽一條, 把 {清單} 換成清單裡隨機一個. 同一批不重複
#  - merge: 兩個名字合併 ( 拉丁字母依母音切開前後接起來, 中日文依字組合 )
#  - 鎖住的名字換一批時留著; 可套花式英數字與外框, 依平台字數標出太長的
#  - 點名字 ( 整格, 右側有複製圖示 ) 複製, 畫面下方提示. 結果區的顯示 ( 清單 / 圖牆 / AI 人像 ) 與全部複製在 faces.ls
#  - 人像對應抽到的清單項目: 每個名字記下抽到的 <清單>:<字>, 依序找對照表裡第一個有的
(->
  if !(tool = document.querySelector \.mt-ng2-tool) => return
  cfg = try JSON.parse(document.getElementById(\ng2-cfg).textContent) catch e => {}
  gen = cfg.gen or {}
  lng = cfg.lng or \en
  ui = cfg.ui or {}
  $ = -> tool.querySelector it
  count = gen.count or 30
  rules = (gen.rules or {})[lng] or (gen.rules or {}).en or []
  lists = (gen.lists or {})[lng] or (gen.lists or {}).en or {}
  rnd = (n) -> Math.floor(Math.random! * n)
  pick = (a) -> a[rnd a.length]
  len = -> Array.from(it).length

  # 目前的選項
  opt = {}
  for g in tool.querySelectorAll '.mt-ng2-seg[data-opt]' => opt[g.dataset.opt] = g.querySelector(\.on).dataset.v
  val = (k) -> (tool.querySelector "[data-k=#k]")?value or ''

  # 清單項目 "字|說明"
  split = (s) -> s = String(s); i = s.indexOf \|; if i < 0 => [s, ''] else [s.slice(0, i), s.slice(i + 1)]
  cap = -> if it => it.charAt(0).toUpperCase! + it.slice(1) else it
  fill = (p) ->
    notes = []
    face = []
    text = p.replace /\{([A-Za-z0-9_]+)\}/g, (m, k) ->
      switch k
      | \num => return "#{1 + rnd 99}"
      | \num3 => return "#{100 + rnd 900}"
      | \in => return val(\in).trim! or ''
      up = /^[A-Z]/.test(k) and !lists[k]
      key = if up => k.charAt(0).toLowerCase! + k.slice(1) else k
      if !(a = lists[key]) or !a.length => return ''
      [w, n] = split pick(a)
      if n => notes.push n
      face.push "#key:#w"
      if up => cap w else w
    {text: text.replace(/\s+/g, ' ').trim!, note: notes.join(' · '), face}
  ok-rule = (r) ->
    if !r.when => return true
    for k, v of r.when
      vs = if Array.isArray(v) => v else [v]
      if !(opt[k] in vs) => return false
    true
  pick-rule = ->
    rs = rules.filter ok-rule
    if !rs.length => return null
    total = rs.reduce ((a, r) -> a + (r.w or 1)), 0
    x = Math.random! * total
    for r in rs
      x -= (r.w or 1)
      if x < 0 => return r
    rs[* - 1]

  # 兩個名字合併: 拉丁字母在母音後切開 ( 至少留兩個字母 ), 前一個的前半接後一個的後半; 中日文逐字組合
  latin = -> /^[A-Za-z\s'-]+$/.test it
  cuts = (s) ->
    s = s.trim!
    out = []
    for i from 2 til s.length - 1
      if /[aeiouy]/i.test(s[i - 1]) and !/[aeiouy]/i.test(s[i]) or i == 2 => out.push i
    if !out.length => out.push Math.ceil(s.length / 2)
    out
  merge = (a, b) ->
    a = a.trim!; b = b.trim!
    if !a or !b => return []
    out = []
    if latin(a) and latin(b)
      for [x, y] in [[a, b], [b, a]]
        for i in cuts(x) => for j in cuts(y)
          s = x.slice(0, i) + y.slice(j)
          if s.length >= 3 => out.push cap(s.toLowerCase!)
        out.push cap(x.slice(0, Math.ceil(x.length / 2)).toLowerCase!) + y.slice(Math.floor(y.length / 2)).toLowerCase!
    else
      [ca, cb] = [Array.from(a), Array.from(b)]
      for x in ca => for y in cb => out.push x + y; out.push y + x
      out.push ca[0] + cb[* - 1], cb[0] + ca[* - 1], ca.join('') + cb[* - 1], ca[0] + cb.join('')
    deco = ["#a × #b", "#a ♡ #b", "#{a}#{b}", "#a & #b"]
    [...new Set(out ++ deco)].filter(-> it and it != a and it != b).map -> {text: it, note: ''}

  # 花式英數字 ( 複製自 src/ls/symbols/stylish-name.ls 的一部分 )
  abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  cp = -> String.fromCodePoint it
  math = (up, digit, holes = {}) ->
    m = {}
    for i from 0 til 52 => m[abc[i]] = cp(up + i)
    if digit => for i from 0 til 10 => m[abc[52 + i]] = cp(digit + i)
    m <<< holes
  range = (up, low, digits) ->
    m = {}
    for i from 0 til 26 => m[abc[i]] = cp(up + i); m[abc[26 + i]] = cp((low or up) + i)
    if digits => Array.from(digits).map (d, i) -> m[abc[52 + i]] = d
    m
  sc = Array.from "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"
  FONTS =
    "bold-script": math 0x1D4D0
    bold: math 0x1D400, 0x1D7CE
    fraktur: math 0x1D504, null, {C: \ℭ, H: \ℌ, I: \ℑ, R: \ℜ, Z: \ℨ}
    double: math 0x1D538, 0x1D7D8, {C: \ℂ, H: \ℍ, N: \ℕ, P: \ℙ, Q: \ℚ, R: \ℝ, Z: \ℤ}
    "small-caps": (-> m = {}; for i from 0 til 26 => m[abc[i]] = sc[i]; m[abc[26 + i]] = sc[i]; m)!
    mono: math 0x1D670, 0x1D7F6
    wide: range 0xFF21, 0xFF41, "０１２３４５６７８９"
    circled: range 0x24B6, 0x24D0, "⓪①②③④⑤⑥⑦⑧⑨"
  # 外框: 選單選的; 「隨機」( * ) 時每個名字各自一個 ( 記在名字上, 重畫時不變 )
  frames = cfg.frames or []
  styled = (s, x) ->
    m = FONTS[val \font]
    if m => s = Array.from(s).map(-> m[it] or it).join('')
    f = val \frame
    if f == \* => f = (x and (x.frame ||= pick frames)) or ''
    if f => s = f.replace \%s, -> s
    s

  # 目前顯示的名字 ( 鎖住的留著 )
  items = []
  make = ->
    seen = new Set(items.filter(-> it.lock).map -> it.text)
    fresh = []
    if gen.mode == \merge
      fresh = merge(val(\a), val(\b)).filter(-> !seen.has it.text)
      # 合併的結果數量有限, 打亂順序
      fresh.sort -> Math.random! - 0.5
    else
      tries = 0
      while fresh.length < count and tries++ < count * 30
        if !(r = pick-rule!) => break
        x = fill r.p
        if !x.text or seen.has(x.text) => continue
        seen.add x.text
        fresh.push x
    kept = items.filter -> it.lock
    items := kept ++ fresh.slice(0, Math.max(0, count - kept.length))
    render!

  esc = -> String(it).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  render = ->
    lim = +val(\limit) or 0
    view.set items.map (x) ->
      s = styled x.text, x
      over = lim and len(s) > lim
      {text: s, note: x.note, face: x.face, lock: x.lock, src: x.text, cls: "#{if x.lock => ' is-lock' else ''}#{if over => ' is-over' else ''}", tail: (if lim => "<i class=\"mt-ng2-len\">#{len s}/#lim</i>" else '')}
  # 每格附加: ✨ 名字裝飾 ( 新分頁 ), 鎖住
  extra = (x) ->
    """<a class="mt-ng2-deco" href="#{esc cfg.deco + '?name=' + encodeURIComponent(x.src)}" target="_blank" rel="noopener" aria-label="#{esc ui.deco}" data-tip="#{esc ui.deco}"><span>✨</span></a><button type="button" class="mt-ng2-lock" aria-pressed="#{!!x.lock}" title="#{esc(if x.lock => ui.locked else ui.lock)}"><i class="fa fa-#{if x.lock => 'lock' else 'unlock-alt'}"></i></button>"""

  # 複製與提示
  toast = null
  show = (s) ->
    if !toast =>
      toast := document.createElement \div
      toast.className = \mt-ng2-toast
      document.body.appendChild toast
    toast.textContent = "#{ui.copied or 'Copied'}  #s"
    toast.classList.add \on
    clearTimeout toast._t
    toast._t = setTimeout (-> toast.classList.remove \on), 1400
  copy = (s) ->
    (navigator.clipboard?writeText(s) or Promise.reject!)
      .then -> show s
      .catch ->
        ta = document.createElement \textarea
        ta.value = s; document.body.appendChild ta; ta.select!
        try document.execCommand \copy
        ta.remove!
        show s
    if typeof(gtag) == \function => gtag \event, \name_copy, {page: location.pathname}

  view = ng-face do
    el: $(\.mt-ng2-res)
    menu: $(\.mt-ng2-allw)
    view: $(\.mt-ng2-view)
    view-box: $(\.mt-ng2-viewbox)
    copy: copy
    extra: extra
    act: (e, x, i) -> if e.target.closest \.mt-ng2-lock => items[i].lock = !items[i].lock; render!; true
  $(\.mt-ng2-go).addEventListener \click, make
  # 用 e.currentTarget 取該組 ( 迴圈變數 g 在 handler 裡會是最後一組 )
  for g in tool.querySelectorAll '.mt-ng2-seg[data-opt]'
    g.addEventListener \click, (e) ->
      g = e.currentTarget
      if !(b = e.target.closest \button) => return
      for x in g.querySelectorAll \button => x.classList.toggle \on, x == b; x.setAttribute \aria-pressed, "#{x == b}"
      opt[g.dataset.opt] = b.dataset.v
      make!
  # 字體 / 外框 / 字數限制只改顯示; 輸入框改了重新產生 ( 停頓一下再產生 )
  for s in tool.querySelectorAll 'select[data-k]' => s.addEventListener \change, render
  timer = null
  for s in tool.querySelectorAll 'input[data-k]'
    s.addEventListener \input, -> clearTimeout timer; timer := setTimeout make, 300
  make!
  if cfg.face => view.load cfg.face
)!
