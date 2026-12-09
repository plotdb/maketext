# 姓名產生器的互動 ( 頁面見 src/pug/tools/name-generator.pug, 設定見 #ng-cfg: ui 介面文字, countries 各國有沒有姓 / 中間名 )
#  - 資料: /js/names/<country>.json ( tool/maketext/build-names.ls ), 第一次用到才載入
#  - 名字依人數加權抽選: 常見 ( 人數 ), 混合 ( 人數的平方根 ), 少見 ( 每個名字相同 )
#  - 姓: single 一個, spanish 父姓 + 母姓 ( 兩個不同的姓 ); 芬蘭可加中間名 ( 不同於名字 )
#  - 同一批不重複; 點名字或複製鈕複製單個, 全部複製以換行分隔
(->
  tool = document.querySelector \.mt-ng-tool
  if !tool => return
  cfg = JSON.parse document.getElementById(\ng-cfg).textContent
  ui = cfg.ui
  $ = (s) -> tool.querySelector s
  list = $ \.mt-ng-list
  btn-all = $ \.mt-ng-all
  sel-country = $ 'select[name=country]'
  sel-era = $ 'select[name=era]'
  sel-count = $ 'select[name=count]'
  chk-middle = $ 'input[name=middle]'
  cache = {}
  names = []

  # 單選按鈕組 ( .mt-ng-seg[data-name] ): 目前的值存在 data-value
  seg = {}
  for g in tool.querySelectorAll \.mt-ng-seg
    let g = g
      seg[g.dataset.name] = g
      g.dataset.value = (g.querySelector(\.btn-dark) or g.querySelector(\button)).dataset.v
      g.addEventListener \click, (e) ->
        b = e.target.closest \button
        if !b => return
        for x in g.querySelectorAll(\button) => x.classList.toggle(\btn-dark, x == b); x.classList.toggle(\btn-outline-dark, x != b)
        g.dataset.value = b.dataset.v
        generate!
  val = (k) -> seg[k].dataset.value

  country = -> tool.dataset.country or sel-country.value

  load = (c) ->
    if cache[c] => return cache[c]
    cache[c] = fetch("/js/names/#c.json")
      .then (r) -> if r.ok => r.json! else Promise.reject new Error(r.status)
      .catch (e) -> delete cache[c]; Promise.reject e

  # 加權抽選: 依 style 換算權重, 累計後二分搜尋. 結果存在清單物件上 ( 每種 style 一份 )
  pick = (o, style) ->
    key = "_c#style"
    if !o[key] =>
      sum = 0
      o[key] = o.w.map (w) -> sum += (if style == \rare => 1 else if style == \mixed => Math.sqrt(w) else w)
    cum = o[key]
    r = Math.random! * cum[cum.length - 1]
    [lo, hi] = [0, cum.length - 1]
    while lo < hi
      mid = (lo + hi) .>>. 1
      if cum[mid] > r => hi = mid else lo = mid + 1
    o.n[lo]

  # 年代選單: 依資料的 eras ( 新到舊 ), 沒有年代就隱藏
  fill-eras = (d) ->
    wrap = $ \.mt-ng-era
    old = sel-era.value
    sel-era.innerHTML = ''
    for e in d.eras
      opt = document.createElement \option
      opt.value = e.key
      opt.textContent = if e.from? => ui["era-range"].replace('%s', "#{e.from}–#{e.to}") else ui["era-pre"].replace('%s', e.to + 1)
      sel-era.appendChild opt
    if d.eras.some((e) -> e.key == old) => sel-era.value = old
    wrap.hidden = !d.eras.length

  # 依國家顯示格式 ( 有姓才能選 ) 與中間名
  fill-opts = (c, d) ->
    conf = cfg.countries[c] or {}
    $(\.mt-ng-format).hidden = !d.last
    $(\.mt-ng-middle).hidden = !(d.middle and conf.middle)

  # 產生一個名字
  one = (c, d) ->
    conf = cfg.countries[c] or {}
    style = val \style
    sex = val \sex
    if sex == \any => sex = if Math.random! < 0.5 => \f else \m
    era = if d.eras.length => sel-era.value else \all
    src = d.first[sex][era] or d.first[sex][Object.keys(d.first[sex]).0]
    first = pick src, style
    parts = [first]
    if d.middle and conf.middle and chk-middle.checked
      m = d.middle[sex].all
      for i from 0 til 10 => if (mid = pick m, style) != first => break
      parts.push mid
    if d.last and val(\format) == \full
      a = pick d.last, style
      parts.push a
      if conf.surname == \spanish
        for i from 0 til 10 => if (b = pick d.last, style) != a => break
        parts.push b
    {name: parts.join(' '), sex}

  render = ->
    list.innerHTML = ''
    for it, i in names
      row = document.createElement \div
      row.className = "mt-ng-row is-#{it.sex}"
      row.innerHTML = '<i class="fa"></i><span class="mt-ng-name"></span><button type="button" class="btn btn-sm btn-link mt-ng-copy"><i class="fa fa-copy"></i></button>'
      row.querySelector(\.fa).classList.add(if it.sex == \f => \fa-venus else \fa-mars)
      row.querySelector(\.mt-ng-name).textContent = it.name
      b = row.querySelector \.mt-ng-copy
      b.title = ui.copy
      b.setAttribute \aria-label, "#{ui.copy} #{it.name}"
      row.dataset.i = i
      list.appendChild row
    btn-all.disabled = !names.length

  msg = (text) -> list.innerHTML = '<p class="mt-ng-msg text-muted"></p>'; list.firstChild.textContent = text

  generate = ->
    c = country!
    if !c => return
    load(c)
      .then (d) ->
        if c != country! => return
        fill-eras d
        fill-opts c, d
        n = +sel-count.value or 10
        seen = {}
        names := []
        # 不重複 ( 名單比要求的數量少時, 試到上限就停 )
        tries = 0
        while names.length < n and tries++ < n * 20
          x = one c, d
          if seen[x.name] => continue
          seen[x.name] = true
          names.push x
        render!
      .catch -> msg ui["load-failed"]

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

  # 提示: 頁面下方, 1.6 秒後消失
  toast = document.createElement \div
  toast.className = \mt-ng-toast
  document.body.appendChild toast
  timer = null
  notify = (text) ->
    toast.textContent = text
    toast.classList.add \on
    clearTimeout timer
    timer := setTimeout (-> toast.classList.remove \on), 1600
  do-copy = (text, label) ->
    copy(text)
      .then -> notify "#{ui.copied}: #label"
      .catch -> notify ui.failed

  list.addEventListener \click, (e) ->
    row = e.target.closest \.mt-ng-row
    if !row => return
    it = names[+row.dataset.i]
    if !it => return
    row.classList.add \is-copied
    setTimeout (-> row.classList.remove \is-copied), 800
    do-copy it.name, it.name
  btn-all.addEventListener \click, -> if names.length => do-copy names.map((.name)).join('\n'), "#{names.length}"

  $(\.mt-ng-go).addEventListener \click, generate
  for s in [sel-era, sel-count, chk-middle] => s.addEventListener \change, generate
  if sel-country => sel-country.addEventListener \change, ->
    sel-era.value = ''
    generate!
  generate!
)!
