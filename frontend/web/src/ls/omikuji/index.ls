# おみくじ ( /fortune/omikuji/, src/pug/fortune/omikuji.pug )
# 資料在頁面的 #mt-omikuji-data ( 目前語言 ). 依 levels 的比例 ( p ) 抽吉凶, 再從同 tone 的和歌中抽一首, 籤號 1 ~ 100
# 結果網址 ?k=<吉凶序號>-<和歌序號>-<籤號> 可重現 ( 分享用 ), 也可複製文字或存成 PNG
(->
  d = JSON.parse document.getElementById(\mt-omikuji-data).textContent
  $ = (s, r = document) -> r.querySelector s
  box = $ \.mt-omikuji-box
  btn = $ \.mt-omikuji-go
  result = $ \.mt-omikuji-result
  slip = $ \.mt-omikuji-slip
  esc = -> (it or '').replace /[&<>"]/g, -> {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[it]
  colon = if d.lng == \en => ': ' else '：'
  cur = null # {lv, wk, no}
  busy = false

  rand = (n) ->
    a = new Uint32Array 1
    crypto.getRandomValues a
    a.0 % n
  # 漢數字 ( 1 ~ 100 )
  KAN = <[〇 一 二 三 四 五 六 七 八 九]>
  kan = (n) ->
    if n == 100 => return \百
    t = Math.floor n / 10
    o = n % 10
    (if t > 1 => KAN[t] else '') + (if t > 0 => \十 else '') + (if o > 0 => KAN[o] else '')
  no-text = (n) -> d.L.no.replace '{n}', (if d.lng == \en => n else kan n)

  pick = ->
    r = rand 100
    lv = 0
    acc = 0
    for l, i in d.levels
      acc += l.p
      if r < acc =>
        lv = i
        break
    tone = d.levels[lv].tone
    pool = [i for w, i in d.waka when w.tone == tone]
    {lv, wk: pool[rand pool.length], no: rand(100) + 1}

  share-url = -> location.origin + d.base + "?k=#{cur.lv}-#{cur.wk}-#{cur.no}"

  # 一張籤的內容
  info = ->
    l = d.levels[cur.lv]
    w = d.waka[cur.wk]
    {l, w, items: d.items.map -> {n: it.n, v: it.v[cur.lv]}}

  render = (anim) ->
    {l, w, items} = info!
    sub = if d.lng == \ja => l.ro else "#{l.ro} · #{l.n}"
    slip.className = "mt-omikuji-slip tone-#{l.tone}#{if anim => ' unfold' else ''}"
    slip.innerHTML = """
    <div class="hd"><span>#{esc d.L.title}</span><span>#{esc no-text cur.no}</span></div>
    <div class="lv"><b lang="ja">#{esc l.ja}</b><small>#{esc sub}</small></div>
    <p class="sum">#{esc l.s}</p>
    <div class="wk"><div class="lbl">#{esc d.L.waka}</div><div class="wt" lang="ja">#{esc w.text}</div><div class="ws">#{esc w.by}《#{esc w.src}》</div><p>#{esc w.ex}</p></div>
    <dl class="its">#{items.map(-> "<div><dt>#{esc it.n}</dt><dd>#{esc it.v}</dd></div>").join('')}</dl>
    """
    result.classList.remove \d-none
    box.classList.add \done
    $('.stick span', box).textContent = if d.lng == \en => cur.no else kan cur.no
    if history.replaceState => history.replaceState null, '', share-url!.replace(location.origin, '')

  text-of = ->
    {l, w, items} = info!
    ([
      "#{d.L.title} #{no-text cur.no}"
      "#{l.ja} (#{l.ro}#{if d.lng != \ja => ' · ' + l.n else ''})"
      l.s
      ''
      "#{d.L.waka}#{colon}#{w.text}"
      "  #{w.by}《#{w.src}》"
      "  #{w.ex}"
      ''
    ] ++ items.map(-> "#{it.n}#{colon}#{it.v}") ++ ['', share-url!]).join '\n'

  go = ->
    if busy => return
    busy := true
    cur := pick!
    result.classList.add \d-none
    box.classList.remove \done
    box.classList.add \shake
    btn.classList.add \disabled
    if typeof gtag == \function => gtag \event, \omikuji_draw, {level: d.levels[cur.lv].key}
    setTimeout (->
      box.classList.remove \shake
      $('.stick span', box).textContent = if d.lng == \en => cur.no else kan cur.no
      box.classList.add \done
    ), 1200
    setTimeout (->
      render true
      busy := false
      btn.classList.remove \disabled
      result.scrollIntoView {behavior: \smooth, block: \start}
    ), 1900

  # 文字圖 ( canvas PNG ): 籤紙的樣子
  wrap = (ctx, text, w) ->
    tokens = text.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+\s*|\s+/g) or []
    lines = []
    s = ''
    for t in tokens
      if s and ctx.measureText(s + t).width > w =>
        lines.push s.trim!
        s = t.replace /^\s+/, ''
      else s += t
    if s.trim! => lines.push s.trim!
    lines
  make-png = ->
    {l, w, items} = info!
    W = 1080
    P = 90
    serif = '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", "Noto Serif CJK JP", "Songti TC", serif'
    sans = '"Helvetica Neue", Arial, "Hiragino Sans", "PingFang TC", "Microsoft JhengHei", sans-serif'
    c = document.createElement \canvas
    ctx = c.getContext \2d
    tw = W - P * 2
    # 先排版量高度
    ctx.font = "30px #sans"
    sum = wrap ctx, l.s, tw
    ctx.font = "38px #serif"
    wt = wrap ctx, w.text, tw - 40
    ctx.font = "26px #sans"
    ex = wrap ctx, w.ex, tw - 40
    ctx.font = "26px #sans"
    col = (tw - 30) / 2
    its = items.map -> wrap ctx, it.v, col - 20
    rows = [0 til Math.ceil(items.length / 2)].map (r) -> Math.max(its[r * 2].length, (its[r * 2 + 1] or []).length)
    H = 360 + sum.length * 44 + 60 + 70 + wt.length * 54 + 50 + ex.length * 38 + 60 + rows.reduce(((a, b) -> a + 50 + b * 36 + 20), 0) + 110
    c.width = W
    c.height = H
    ctx.fillStyle = \#fbf5e6
    ctx.fillRect 0, 0, W, H
    ctx.strokeStyle = \#b3261e
    ctx.lineWidth = 6
    ctx.strokeRect 30, 30, W - 60, H - 60
    ctx.lineWidth = 1.5
    ctx.strokeRect 44, 44, W - 88, H - 88
    ctx.textBaseline = \top
    ctx.fillStyle = \#b3261e
    ctx.font = "30px #serif"
    ctx.fillText d.L.title, P, 80
    ctx.textAlign = \right
    ctx.fillText no-text(cur.no), W - P, 80
    ctx.textAlign = \center
    ctx.font = "bold 150px #serif"
    ctx.fillText l.ja, W / 2, 120
    ctx.fillStyle = \#7a5a3a
    ctx.font = "28px #sans"
    ctx.fillText (if d.lng == \ja => l.ro else "#{l.ro} · #{l.n}"), W / 2, 285
    ctx.textAlign = \left
    y = 350
    ctx.fillStyle = \#3a2a1a
    ctx.font = "30px #sans"
    sum.forEach (s, i) -> ctx.fillText s, P, y + i * 44
    y += sum.length * 44 + 30
    ctx.strokeStyle = \#d9c9a8
    ctx.beginPath!
    ctx.moveTo P, y
    ctx.lineTo W - P, y
    ctx.stroke!
    y += 30
    ctx.fillStyle = \#b3261e
    ctx.font = "24px #sans"
    ctx.fillText d.L.waka, P, y
    y += 40
    ctx.fillStyle = \#2a1a0a
    ctx.font = "38px #serif"
    wt.forEach (s, i) -> ctx.fillText s, P + 20, y + i * 54
    y += wt.length * 54 + 6
    ctx.fillStyle = \#7a5a3a
    ctx.font = "24px #sans"
    ctx.fillText "#{w.by}《#{w.src}》", P + 20, y
    y += 44
    ctx.fillStyle = \#3a2a1a
    ctx.font = "26px #sans"
    ex.forEach (s, i) -> ctx.fillText s, P + 20, y + i * 38
    y += ex.length * 38 + 30
    ctx.strokeStyle = \#d9c9a8
    ctx.beginPath!
    ctx.moveTo P, y
    ctx.lineTo W - P, y
    ctx.stroke!
    y += 30
    rows.forEach (h, r) ->
      for j from 0 to 1
        k = r * 2 + j
        if !items[k] => continue
        x = P + j * (col + 30)
        ctx.fillStyle = \#b3261e
        ctx.font = "bold 26px #sans"
        ctx.fillText items[k].n, x, y
        ctx.fillStyle = \#3a2a1a
        ctx.font = "26px #sans"
        its[k].forEach (s, i) -> ctx.fillText s, x, y + 40 + i * 36
      y += 50 + h * 36 + 20
    ctx.fillStyle = \#a08a6a
    ctx.font = "22px #sans"
    ctx.fillText "maketext.io/fortune/omikuji/", P, H - 90
    c.toBlob (blob) ->
      a = document.createElement \a
      a.href = URL.createObjectURL blob
      a.download = "omikuji.png"
      document.body.appendChild a
      a.click!
      a.remove!
      setTimeout (-> URL.revokeObjectURL a.href), 1000

  btn.addEventListener \click, go
  box.addEventListener \click, go
  box.addEventListener \keydown, (e) ->
    if e.key == \Enter or e.key == ' ' =>
      e.preventDefault!
      go!
  flash = (b) ->
    old = b.innerHTML
    b.innerHTML = "<i class=\"fa fa-check\"></i> #{esc d.L.copied}"
    setTimeout (-> b.innerHTML = old), 1500
  result.addEventListener \click, (e) ->
    if !(b = e.target.closest('[data-act]')) => return
    act = b.dataset.act
    if typeof gtag == \function => gtag \event, \omikuji_share, {method: act}
    if act == \copy => navigator.clipboard.writeText(text-of!).then -> flash b
    else if act == \share =>
      u = share-url!
      if navigator.share => navigator.share({title: document.title, url: u}).catch(->)
      else navigator.clipboard.writeText(u).then -> flash b
    else if act == \png => make-png!
    else if act == \again =>
      window.scrollTo {top: 0, behavior: \smooth}
      go!

  # 網址帶著結果時直接顯示
  if (k = new URLSearchParams(location.search).get \k) =>
    [lv, wk, num] = k.split('-').map -> parseInt it
    if d.levels[lv] and d.waka[wk] and d.waka[wk].tone == d.levels[lv].tone and num >= 1 and num <= 100 =>
      cur := {lv, wk, no: num}
      render false
)!
