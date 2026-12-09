# 易經起卦 ( /fortune/i-ching/, src/pug/fortune/i-ching.pug ): 三枚錢幣法擲六次, 由下而上得出六爻,
# 算出本卦 / 變爻 / 之卦, 依朱熹《易學啟蒙·考變占》的規則決定要看哪幾句 ( reading ).
#  - 每一爻擲三枚錢: 字 ( 有字的一面 ) 算 2, 背 算 3 ( 《火珠林》 ), 加總 6 老陰 ( 變 ) / 7 少陽 / 8 少陰 / 9 老陽 ( 變 )
#  - 擲錢動畫是 CSS 3D ( Web Animations API ), 不支援時直接顯示結果
#  - 卦資料 ( 依語言 ) 在 /js/fortune/i-ching/<lng>.json ( tool/maketext/build-iching.ls ), 第一次擲錢時才載入
#  - 結果: 複製文字, 分享網址 ( ?cast=六位數, 由下而上 ), 存成圖片 ( canvas PNG ). 網址帶 cast 時直接顯示結果
(->
  cfg = JSON.parse document.getElementById(\ic-cfg).textContent
  ui = cfg.ui
  # 標籤後的冒號與列舉的頓號: 英文用半形
  cl = if cfg.lng == \en => ': ' else '：'
  sep = if cfg.lng == \en => ', ' else '、'
  root = document.getElementById \ic-cast
  if !root => return
  $ = -> document.querySelector it
  fmt = (s, o) -> s.replace /\{(\w+)\}/g, (m, k) -> if o[k]? => o[k] else m
  esc = -> (it or '').replace /[&<>"]/g, -> {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[it]
  reduce-motion = window.matchMedia and matchMedia('(prefers-reduced-motion: reduce)').matches

  # 卦資料
  data = null; data-p = null; by-lines = {}
  load = ->
    if !data-p =>
      data-p := fetch(cfg.data)
        .then -> it.json!
        .then ->
          data := it
          for h in data => by-lines[h.lines] = h
          data
    data-p

  # 擲一枚錢: true 為字 ( 2 ), false 為背 ( 3 )
  rand-bit = ->
    if window.crypto and crypto.get-random-values =>
      a = new Uint8Array 1
      crypto.get-random-values a
      return (a.0 .&. 1) == 1
    Math.random! < 0.5

  vals = []
  busy = false
  coins = Array.from root.querySelectorAll('.ic-coin-in')
  rot = coins.map -> 0

  # 卦象 svg: lines 由下而上 ( 1 陽 0 陰 ), chg: 變爻的位置 ( 老陽畫圈, 老陰畫叉 )
  fig = (lines, chg = [], v = []) ->
    s = '<svg class="ic-fig" viewBox="0 0 100 86" aria-hidden="true">'
    for i from 5 to 0 by -1
      y = (5 - i) * 15
      cls = if i in chg => ' class="chg"' else ''
      if lines[i] == 1 or lines[i] == \1 =>
        s += "<rect#cls x=\"0\" y=\"#y\" width=\"100\" height=\"11\" rx=\"1.5\"/>"
      else
        s += "<rect#cls x=\"0\" y=\"#y\" width=\"43\" height=\"11\" rx=\"1.5\"/><rect#cls x=\"57\" y=\"#y\" width=\"43\" height=\"11\" rx=\"1.5\"/>"
    s + '</svg>'

  # 正在建立的六爻 ( 由下而上 )
  render-build = ->
    for row in root.querySelectorAll('.ic-row')
      i = +row.dataset.i
      v = vals[i]
      row.class-name = "ic-row" + (if v? => " v#v" else "") + (if i == vals.length and vals.length < 6 => " next" else "")
      row.query-selector('.ic-row-line').innerHTML = if !v? => '' else if v % 2 => '<i></i>' else '<i></i><i></i>'
      row.query-selector('.ic-row-val').textContent = if v? => "#v · #{ui.names[v]}" else ''
    btn = $('#ic-toss')
    btn.textContent = if vals.length >= 6 => ui.again else fmt(ui.tossN, {n: vals.length + 1})
    $('#ic-all').style.display = if vals.length >= 6 => \none else ''
    $('#ic-reset').style.display = if vals.length > 0 and vals.length < 6 => '' else \none

  # 擲錢動畫: 每枚錢往上拋, 繞 X 軸轉幾圈後落下, 字朝上停在 0 度, 背朝上停在 180 度
  animate = (faces) ->
    if !coins.length or !coins.0.animate =>
      coins.map (c, i) -> c.style.transform = "rotateX(#{if faces[i] => 0 else 180}deg)"
      return Promise.resolve!
    Promise.all coins.map (c, i) ->
      start = rot[i] % 360
      end = 360 * (3 + Math.floor(Math.random! * 3)) + (if faces[i] => 0 else 180)
      rot[i] = end
      dx = Math.round(Math.random! * 30 - 15)
      rz = Math.round(Math.random! * 40 - 20)
      h = 90 + Math.random! * 50
      dur = if reduce-motion => 200 else 900 + i * 120 + Math.random! * 200
      a = c.animate [
        {transform: "translate(0,0) rotateZ(0deg) rotateX(#{start}deg)"}
        {transform: "translate(#{dx/2}px,-#{h}px) rotateZ(#{rz/2}deg) rotateX(#{(start + end) / 2}deg)", offset: 0.45}
        {transform: "translate(#{dx}px,0) rotateZ(#{rz}deg) rotateX(#{end}deg)", offset: 0.85}
        {transform: "translate(#{dx}px,-6px) rotateZ(#{rz}deg) rotateX(#{end}deg)", offset: 0.92}
        {transform: "translate(#{dx}px,0) rotateZ(#{rz}deg) rotateX(#{end}deg)"}
      ], {duration: dur, easing: \ease-out, fill: \forwards}
      new Promise (res) -> a.onfinish = res

  tally = (faces, v) ->
    n = faces.map -> if it => 2 else 3
    w = faces.map -> if it => ui.front else ui.back
    $('#ic-tally').innerHTML = "<span>#{w.join(' · ')}</span> <b>#{fmt(ui.sum, {a: n.0, b: n.1, c: n.2, s: v})}</b> <em>#{ui.names[v]}</em>"

  add = (v) ->
    vals.push v
    render-build!
    if vals.length == 6 => show!

  toss = ->
    if busy => return
    if vals.length >= 6 => return reset!
    load!
    busy := true
    faces = [rand-bit!, rand-bit!, rand-bit!]
    v = faces.reduce ((a, b) -> a + (if b => 2 else 3)), 0
    $('#ic-tally').innerHTML = '&nbsp;'
    animate(faces).then ->
      tally faces, v
      busy := false
      add v

  toss-all = ->
    if busy => return
    step = -> if vals.length < 6 => toss!; wait!
    wait = -> if busy => setTimeout wait, 100 else if vals.length < 6 => step!
    step!

  reset = ->
    vals := []
    $('#ic-tally').innerHTML = '&nbsp;'
    $('#ic-result').style.display = \none
    $('#ic-result').innerHTML = ''
    render-build!
    if history.replace-state => history.replace-state null, '', location.pathname

  # 解卦: 本卦 P, 之卦 R, 變爻 chg, 要看的辭 items ( main 為主 )
  reading = (v) ->
    pri = v.map -> if it == 7 or it == 9 => 1 else 0
    chg = [i for x, i in v when x == 6 or x == 9]
    rel = pri.map (b, i) -> if i in chg => 1 - b else b
    P = by-lines[pri.join('')]
    R = by-lines[rel.join('')]
    un = [i for i from 0 til 6 when !(i in chg)]
    k = chg.length
    items = switch k
    | 0 => [{h: P, j: true}]
    | 1 => [{h: P, i: chg.0}]
    | 2 => [{h: P, i: chg.1, main: true}, {h: P, i: chg.0}]
    | 3 => [{h: P, j: true, main: true}, {h: R, j: true}]
    | 4 => [{h: R, i: un.0, main: true}, {h: R, i: un.1}]
    | 5 => [{h: R, i: un.0}]
    | otherwise => if P.n == 1 or P.n == 2 => [{h: P, i: 6}] else [{h: R, j: true}]
    {v, pri, rel, chg, P, R, k, items}

  hname = (h) ->
    if cfg.lng == \en => "#{h.n}. #{h.full} #{h.pinyin} (#{h.title})"
    else if cfg.lng == \ja => "#{h.n}. #{h.full}（#{h.reading}）"
    else "#{h.n}. #{h.full}（#{h.title}）"
  hurl = (h) -> "#{cfg.base}#{h.key}/"

  # 一段要看的辭: 標題, 原文, 譯文, 解說
  passage = (it) ->
    h = it.h
    if it.j =>
      {label: "#{if h == r.R and r.k => ui.relating else ui.primary} · #{ui.judgment}", orig: "#{h.name}：#{h.judgment}", tr: h.tj, ex: h.ex-judgment, main: it.main, h}
    else
      {label: "#{if h == r.R and r.k > 3 => ui.relating else ui.primary} · #{ui.pos-label[it.i]}", orig: h.yao[it.i], tr: (h.tl or [])[it.i], ex: h.ex-lines[it.i], main: it.main, h}

  r = null
  show = ->
    $('#ic-result').style.display = ''
    $('#ic-result').innerHTML = "<p class=\"text-muted\">#{ui.loading}</p>"
    load!.then ->
      r := reading vals
      r.passages = r.items.map passage
      render-result!
      if history.replace-state => history.replace-state null, '', "#{location.pathname}?cast=#{vals.join('')}"

  render-result = ->
    {P, R, k, chg} = r
    q = $('#ic-q').value.trim!
    head = "<div class=\"ic-res-hex\"><a href=\"#{hurl P}\">#{fig(r.pri, chg)}<span>#{ui.primary}</span><b>#{esc hname P}</b></a>"
    if k => head += "<i class=\"fa fa-long-arrow-right ic-res-arrow\"></i><a href=\"#{hurl R}\">#{fig(r.rel)}<span>#{ui.relating}</span><b>#{esc hname R}</b></a>"
    head += "</div>"
    lines = if k => chg.map(-> ui.pos-label[it]).join(sep) else ui.none
    pas = (p) ->
      """<div class="ic-pas#{if p.main => ' main' else ''}">
      <div class="ic-pas-label">#{esc p.label}#{if p.main and r.passages.length > 1 => " <em>#{ui.main}</em>" else ''}</div>
      <div class="ic-orig">#{esc p.orig}</div>
      #{if p.tr => "<div class=\"ic-tr\"><span class=\"ic-tag\">#{ui.lt}</span> #{esc p.tr}</div>" else ''}
      <p>#{esc p.ex}</p></div>"""
    body = r.passages.map(pas).join ''
    hs = [P] ++ (if k => [R] else [])
    more = hs.map((h) -> "<a href=\"#{hurl h}\">#{fmt(ui.more, {n: h.n})} &rarr;</a>").join(' ')
    $('#ic-result').innerHTML = """
      <h2>#{ui.heading}</h2>
      #{if q => "<p class=\"ic-res-q\">#{esc ui.question}#cl#{esc q}</p>" else ''}
      #{head}
      <p class="ic-res-meta">#{ui.coins}#cl#{vals.join(' ')} · #{ui.changing}#cl#{esc lines}</p>
      <h3>#{ui.read}</h3>
      <p class="ic-res-rule">#{esc ui.rule[k]} <span class="text-muted">#{esc ui.rule-src}</span></p>
      #{body}
      <div class="ic-res-more">#{more}</div>
      <div class="ic-res-btns">
        <span class="btn btn-dark" data-act="copy"><i class="fa fa-copy"></i> #{ui.copy}</span>
        <span class="btn btn-outline-dark" data-act="share"><i class="fa fa-share-alt"></i> #{ui.share}</span>
        <span class="btn btn-outline-dark" data-act="image"><i class="fa fa-image"></i> #{ui.image}</span>
        <span class="btn btn-outline-dark" data-act="again"><i class="fa fa-refresh"></i> #{ui.again}</span>
      </div>"""
    if !reduce-motion => $('#ic-result').scroll-into-view {behavior: \smooth, block: \start}

  share-url = -> "#{cfg.page}?cast=#{vals.join('')}"

  as-text = ->
    {P, R, k, chg} = r
    q = $('#ic-q').value.trim!
    ret = ["#{ui.heading} — maketext.io"]
    if q => ret.push "#{ui.question}#cl#q"
    ret.push "#{ui.coins}#cl#{vals.join(' ')}"
    ret.push "#{ui.primary}#cl#{hname P}"
    if k =>
      ret.push "#{ui.changing}#cl#{chg.map(-> ui.pos-label[it]).join(sep)}"
      ret.push "#{ui.relating}#cl#{hname R}"
    ret.push '', ui.rule[k]
    for p in r.passages
      ret.push '', "【#{p.label}】", p.orig
      if p.tr => ret.push p.tr
      ret.push p.ex
    ret.push '', share-url!
    ret.join '\n'

  flash = (btn, html) ->
    old = btn.innerHTML
    btn.innerHTML = html
    setTimeout (-> btn.innerHTML = old), 1500

  copy = (text, btn) ->
    done = -> flash btn, "<i class=\"fa fa-check\"></i> #{ui.copied}"
    fallback = ->
      ta = document.createElement \textarea
      ta.value = text
      document.body.appendChild ta
      ta.select!
      try document.execCommand \copy
      document.body.removeChild ta
      done!
    if navigator.clipboard => navigator.clipboard.writeText(text).then done, fallback else fallback!

  # 文字圖: 寬 1080, 高度依內容. 卦象, 卦名, 規則與要看的辭
  to-image = ->
    W = 1080; pad = 72
    cv = document.createElement \canvas
    ctx = cv.getContext \2d
    serif = '"Noto Serif TC","Noto Serif JP","Songti TC","Hiragino Mincho ProN","PMingLiU",Georgia,serif'
    sans = '-apple-system,"Segoe UI","Noto Sans TC","Noto Sans JP","PingFang TC","Hiragino Sans","Microsoft JhengHei",sans-serif'
    # 斷行: 中日文逐字, 英文以字為單位
    wrap = (text, font, width) ->
      ctx.font = font
      out = []; line = ''
      tokens = (text or '').match(/[A-Za-z0-9À-ɏ'’\-.,;:!?()“”"]+\s*|\s+|./g) or []
      for tk in tokens
        if ctx.measureText(line + tk).width > width and line.trim! =>
          out.push line.trim-end!
          line = tk.trim-start!
        else line += tk
      if line.trim! => out.push line.trim-end!
      out
    blocks = []
    add-block = (text, font, color, size, gap = 10) ->
      lines = wrap text, font, W - pad * 2
      blocks.push {lines, font, color, lh: size * 1.45, gap}
    q = $('#ic-q').value.trim!
    if q => add-block "#{ui.question}#cl#q", "500 30px #sans", '#555', 30, 18
    add-block ui.rule[r.k], "26px #sans", '#666', 26, 26
    for p in r.passages
      add-block p.label, "bold 24px #sans", '#a0522d', 24, 6
      add-block p.orig, "bold 34px #serif", '#222', 34, 8
      if p.tr => add-block p.tr, "italic 26px #serif", '#555', 26, 8
      add-block p.ex, "28px #sans", '#333', 28, 30
    fig-h = 250
    H = pad + 60 + fig-h + 40 + blocks.reduce(((a, b) -> a + b.lines.length * b.lh + b.gap), 0) + 90
    cv.width = W; cv.height = Math.ceil H
    ctx.fillStyle = '#fbf6ec'
    ctx.fillRect 0, 0, W, H
    ctx.strokeStyle = '#d9c9a8'; ctx.lineWidth = 3
    ctx.strokeRect 24, 24, W - 48, H - 48
    ctx.textBaseline = \top
    ctx.fillStyle = '#7a5a2e'; ctx.font = "bold 30px #sans"; ctx.textAlign = \center
    ctx.fillText ui.heading, W / 2, pad
    # 卦象
    draw-hex = (lines, cx, top, chg = []) ->
      w = 170; h = 22; gap = 12
      for i from 0 til 6
        y = top + (5 - i) * (h + gap)
        ctx.fillStyle = if i in chg => '#b5452b' else '#2b2b2b'
        if lines[i] == 1 => ctx.fillRect cx - w / 2, y, w, h
        else
          ctx.fillRect cx - w / 2, y, w * 0.43, h
          ctx.fillRect cx + w / 2 - w * 0.43, y, w * 0.43, h
    top = pad + 60
    names = [[r.pri, r.P, ui.primary, r.chg]] ++ (if r.k => [[r.rel, r.R, ui.relating, []]] else [])
    names.map ([ls, h, lab, chg], i) ->
      cx = if names.length == 1 => W / 2 else (if i == 0 => W * 0.3 else W * 0.7)
      draw-hex ls, cx, top, chg
      ctx.textAlign = \center
      ctx.fillStyle = '#888'; ctx.font = "22px #sans"
      ctx.fillText lab, cx, top + 210
      ctx.fillStyle = '#222'; ctx.font = "bold 28px #serif"
      t = if cfg.lng == \en => "#{h.n}. #{h.full} #{h.pinyin}" else "#{h.n}. #{h.full}"
      ctx.fillText t, cx, top + 236
    if r.k =>
      ctx.fillStyle = '#999'; ctx.font = "48px #sans"; ctx.textAlign = \center
      ctx.fillText '→', W / 2, top + 70
    y = top + fig-h + 40
    ctx.textAlign = \left
    for b in blocks
      ctx.font = b.font; ctx.fillStyle = b.color
      for l in b.lines => ctx.fillText l, pad, y; y += b.lh
      y += b.gap
    ctx.fillStyle = '#999'; ctx.font = "22px #sans"; ctx.textAlign = \center
    ctx.fillText cfg.page.replace(/^https:\/\//, ''), W / 2, H - pad - 4
    cv.toBlob (blob) ->
      a = document.createElement \a
      a.href = URL.createObjectURL blob
      a.download = "i-ching-#{vals.join('')}.png"
      document.body.appendChild a
      a.click!
      setTimeout (-> URL.revokeObjectURL a.href; a.remove!), 1000
    , \image/png

  $('#ic-result').addEventListener \click, (e) ->
    btn = e.target.closest '[data-act]'
    if !btn => return
    switch btn.dataset.act
    | \copy => copy as-text!, btn
    | \share =>
      if navigator.share => navigator.share({title: document.title, text: "#{ui.heading}: #{hname r.P}", url: share-url!}).catch(->)
      else copy share-url!, btn
    | \image => to-image!
    | \again => reset!; root.scroll-into-view {behavior: \smooth, block: \start}
    if typeof gtag == \function => gtag \event, "iching_#{btn.dataset.act}"

  $('#ic-toss').addEventListener \click, toss
  $('#ic-all').addEventListener \click, toss-all
  $('#ic-reset').addEventListener \click, reset
  root.querySelector('.ic-manual-btns').addEventListener \click, (e) ->
    v = +(e.target.closest('[data-v]') or {dataset: {}}).dataset.v
    if !v or busy or vals.length >= 6 => return
    load!
    $('#ic-tally').innerHTML = '&nbsp;'
    add v

  # 網址帶 ?cast=六位數 ( 6~9 ) 時直接顯示結果
  m = /[?&]cast=([6-9]{6})(?:&|$)/.exec location.search
  if m =>
    vals := m.1.split('').map(-> +it)
    render-build!
    show!
  else render-build!
)!
