# 塔羅抽牌 ( /fortune/tarot/, src/pug/fortune/tarot.pug )
# 資料在頁面的 #mt-tarot-data ( 目前語言的牌名 / 關鍵字 / 解釋, 牌陣位置 ). 流程:
#   選牌陣 -> 洗牌 ( 牌堆動畫 ) -> 發牌 ( 背面朝上 ) -> 點牌翻開 ( 或全部翻開 ) -> 全部翻開後在下方列出解讀
# 結果網址 ?s=<牌陣>&c=<牌的序號, 逆位加 r> 可重現同一組牌 ( 分享用 ), 也可複製文字或存成 PNG
(->
  d = JSON.parse document.getElementById(\mt-tarot-data).textContent
  $ = (s, r = document) -> r.querySelector s
  $$ = (s, r = document) -> Array.from r.querySelectorAll(s)
  table = $ \.mt-tarot-table
  slots = $ \.mt-tarot-slots
  deck = $ \.mt-tarot-deck
  hint = $ \.mt-tarot-hint
  qin = $ \.mt-tarot-q
  btn-go = $ \.mt-tarot-go
  btn-flip = $ \.mt-tarot-flip
  result = $ \.mt-tarot-result
  esc = -> (it or '').replace /[&<>"]/g, -> {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[it]
  # 冒號: 中日文用全形
  colon = if d.lng == \en => ': ' else '：'
  gtag-event = (n, o) -> if typeof gtag == \function => gtag \event, n, o

  # 牌陣的排列: 寬 w ( 以牌寬為單位 ) / 高 h ( 以牌高為單位 ), 每張牌的中心 [x, y, 旋轉]
  LAYOUT =
    one: {w: 1, h: 1, max: 220, pos: [[0.5 0.5]]}
    three: {w: 3.4, h: 1, max: 600, pos: [[0.5 0.5] [1.7 0.5] [2.9 0.5]]}
    celtic: {w: 5.3, h: 4.24, max: 480, pos: [[1.9 2.12] [1.9 2.12 90] [1.9 3.22] [0.5 2.12] [1.9 1.02] [3.3 2.12] [4.8 3.74] [4.8 2.66] [4.8 1.58] [4.8 0.5]]}
  spread = \three
  draw = null # [{i: 牌的序號, r: 是否逆位}]

  # 公平的亂數 ( 0 ~ n-1 )
  rand = (n) ->
    a = new Uint32Array 1
    crypto.getRandomValues a
    a.0 % n
  pick = (n) ->
    idx = [0 til d.cards.length]
    for i from idx.length - 1 til 0 by -1
      j = rand i + 1
      [idx[i], idx[j]] = [idx[j], idx[i]]
    idx.slice(0, n).map -> {i: it, r: rand(2) == 1}

  # 桌面大小 ( 依牌陣 )
  size-table = ->
    l = LAYOUT[spread]
    table.dataset.spread = spread
    table.style.maxWidth = "#{l.max}px"
    # 寬高比 ( padding-top 的百分比是以外層寬度計算, 不能用 ). 牌面 640x1088, 高 = 寬 * 1.7
    table.style.aspectRatio = "#{l.w} / #{l.h * 1.7}"

  set-spread = (s) ->
    spread := s
    $$('[data-spread]', $(\.mt-tarot-spreads)).forEach ->
      it.classList.toggle \btn-dark, it.dataset.spread == s
      it.classList.toggle \btn-outline-dark, it.dataset.spread != s
    reset!

  reset = ->
    draw := null
    slots.innerHTML = ''
    deck.classList.remove \hide, \shuffling
    btn-flip.classList.add \d-none
    hint.textContent = ''
    result.classList.add \d-none
    size-table!

  # 把牌放到桌上. flipped: 直接翻開 ( 由網址重現時 )
  deal = (flipped) ->
    l = LAYOUT[spread]
    pos = d.spreads[spread].pos
    slots.innerHTML = draw.map((c, k) ->
      p = l.pos[k]
      card = d.cards[c.i]
      style = "width:#{100 / l.w}%;left:#{(p.0 - 0.5) / l.w * 100}%;top:#{(p.1 - 0.5) / l.h * 100}%;height:#{100 / l.h}%;transition-delay:#{k * 0.12}s"
      """<div class="mt-tarot-slot#{if p.2 => ' cross' else ''}" style="#style" data-k="#k">
      <div class="mt-tarot-card#{if flipped => ' flipped' else ''}" role="button" tabindex="0" aria-label="#{esc pos[k].n}">
      <div class="c"><img class="b" src="#{d.img}back.webp" alt=""><div class="f#{if c.r => ' rev' else ''}"><img src="#{d.img}#{card.s}.webp" alt="#{esc card.n}"><span class="nm">#{esc card.n}</span></div></div></div>
      <span class="no">#{k + 1}</span></div>"""
    ).join('')
    deck.classList.add \hide
    # 下一個 frame 再加 class, 才有發牌的動畫
    requestAnimationFrame -> requestAnimationFrame -> $$('.mt-tarot-slot', slots).forEach -> it.classList.add \in
    if flipped => return show-result!
    btn-flip.classList.remove \d-none
    hint.textContent = d.L.tap

  flip = (el) ->
    if !el or el.classList.contains(\flipped) => return
    el.classList.add \flipped
    if $$('.mt-tarot-card:not(.flipped)', slots).length == 0 =>
      btn-flip.classList.add \d-none
      hint.textContent = ''
      # 等翻牌動畫結束再出結果
      setTimeout show-result, 650

  # 結果網址
  # 問題可能是私事, 不放進網址 ( 只在複製的文字與圖片裡 )
  share-url = -> location.origin + d.base + "?s=#spread&c=" + draw.map(-> it.i + (if it.r => \r else '')).join(',')

  # 一張牌的解讀資料
  item = (c, k) ->
    card = d.cards[c.i]
    p = d.spreads[spread].pos[k]
    o = if c.r => card.rev else card.up
    {card, p, k: o.0, m: o.1, ori: (if c.r => d.L.rev else d.L.up), url: d.base + card.s + '/'}

  text-of = ->
    q = qin.value.trim!
    lines = ["#{d.L.result} - #{d.spreads[spread].name}"]
    if q => lines.push "#{d.L.question}#{colon}#q"
    lines.push ''
    draw.forEach (c, k) ->
      it = item c, k
      lines.push "#{k + 1}. #{it.p.n} - #{it.card.n} (#{it.ori})", "   #{d.L.kw}#{colon}#{it.k}", "   #{it.m}", ''
    lines.push share-url!
    lines.join '\n'

  show-result = ->
    q = qin.value.trim!
    $(\.mt-tarot-reading).innerHTML = (if q => "<p class=\"mt-tarot-rq\"><b>#{esc d.L.question}#{colon}</b>#{esc q}</p>" else '') + draw.map((c, k) ->
      it = item c, k
      """<div class="mt-tarot-item"><a href="#{it.url}"><img src="#{d.img}#{it.card.s}.webp" class="#{if c.r => 'rev' else ''}" alt="#{esc it.card.n}" width="60" height="102"></a>
      <div><div class="pos">#{k + 1}. #{esc it.p.n} <span class="text-muted">· #{esc it.p.d}</span></div>
      <h3><a href="#{it.url}">#{esc it.card.n}</a> <small class="#{if c.r => 'rev' else 'up'}">#{esc it.ori}</small></h3>
      <div class="kw">#{esc it.k}</div><p>#{esc it.m}</p></div></div>"""
    ).join('')
    result.classList.remove \d-none
    if history.replaceState => history.replaceState null, '', share-url!.replace(location.origin, '')

  # 文字圖 ( canvas PNG ): 標題, 問題, 每張牌的小圖與解讀
  wrap = (ctx, text, w) ->
    tokens = text.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+\s*|\s+/g) or []
    lines = []
    cur = ''
    for t in tokens
      if cur and ctx.measureText(cur + t).width > w =>
        lines.push cur.trim!
        cur = t.replace /^\s+/, ''
      else cur += t
    if cur.trim! => lines.push cur.trim!
    lines
  load-img = (src) -> new Promise (res) ->
    img = new Image!
    img.onload = -> res img
    img.onerror = -> res null
    img.src = src
  make-png = ->
    W = 1080
    P = 60
    font = '"Helvetica Neue", Arial, "PingFang TC", "Hiragino Sans", "Microsoft JhengHei", "Noto Sans CJK TC", sans-serif'
    items = draw.map (c, k) -> item c, k
    imgs <- Promise.all(draw.map -> load-img d.img + d.cards[it.i].s + '.webp').then _
    c = document.createElement \canvas
    ctx = c.getContext \2d
    tw = W - P * 2 - 130
    # 先量高度
    ctx.font = "26px #font"
    blocks = items.map (it) -> wrap(ctx, it.m, tw)
    q = qin.value.trim!
    H = 200 + (if q => 60 else 0) + blocks.reduce(((a, b, i) -> a + Math.max(190, 120 + b.length * 36) + 30), 0) + 80
    c.width = W
    c.height = H
    g = ctx.createLinearGradient 0, 0, 0, H
    g.addColorStop 0, \#2b2160
    g.addColorStop 1, \#120e28
    ctx.fillStyle = g
    ctx.fillRect 0, 0, W, H
    ctx.strokeStyle = \#e2c376
    ctx.lineWidth = 2
    ctx.strokeRect 20, 20, W - 40, H - 40
    ctx.fillStyle = \#e2c376
    ctx.textBaseline = \top
    ctx.font = "bold 46px #font"
    ctx.fillText d.L.result, P, 70
    ctx.font = "28px #font"
    ctx.fillStyle = \#cfc6ef
    ctx.fillText "#{d.spreads[spread].name} · #{new Date!.toLocaleDateString(document.documentElement.lang)}", P, 130
    y = 200
    if q =>
      ctx.fillStyle = \#fff
      ctx.font = "italic 28px #font"
      ctx.fillText (wrap(ctx, "#{d.L.question}#{colon}#q", W - P * 2).0 or ''), P, y - 10
      y += 60
    items.forEach (it, k) ->
      img = imgs[k]
      if img =>
        ctx.save!
        if draw[k].r =>
          ctx.translate P + 100, y + 170
          ctx.rotate Math.PI
          ctx.drawImage img, 0, 0, 100, 170
        else ctx.drawImage img, P, y, 100, 170
        ctx.restore!
      x = P + 130
      ctx.fillStyle = \#cfc6ef
      ctx.font = "24px #font"
      ctx.fillText "#{k + 1}. #{it.p.n}", x, y
      ctx.fillStyle = \#fff
      ctx.font = "bold 34px #font"
      ctx.fillText it.card.n, x, y + 32
      nw = ctx.measureText(it.card.n).width
      ctx.fillStyle = if draw[k].r => \#ff9a8a else \#9be8b0
      ctx.font = "26px #font"
      ctx.fillText it.ori, x + nw + 16, y + 38
      ctx.fillStyle = \#e2c376
      ctx.font = "24px #font"
      ctx.fillText (wrap(ctx, it.k, tw).0 or ''), x, y + 82
      ctx.fillStyle = \#eeeaf8
      ctx.font = "26px #font"
      blocks[k].forEach (l, i) -> ctx.fillText l, x, y + 120 + i * 36
      y += Math.max(190, 120 + blocks[k].length * 36) + 30
    ctx.fillStyle = \#8f86b8
    ctx.font = "22px #font"
    ctx.fillText "maketext.io/fortune/tarot/", P, H - 70
    c.toBlob (blob) ->
      a = document.createElement \a
      a.href = URL.createObjectURL blob
      a.download = "tarot-reading.png"
      document.body.appendChild a
      a.click!
      a.remove!
      setTimeout (-> URL.revokeObjectURL a.href), 1000

  # 洗牌動畫後發牌
  go = ->
    reset!
    draw := pick d.spreads[spread].pos.length
    deck.classList.add \shuffling
    btn-go.classList.add \disabled
    gtag-event \tarot_draw, {spread}
    setTimeout (->
      deck.classList.remove \shuffling
      btn-go.classList.remove \disabled
      deal false
    ), 1300

  $(\.mt-tarot-spreads).addEventListener \click, (e) ->
    if (s = e.target.dataset.spread) and !btn-go.classList.contains(\disabled) => set-spread s
  btn-go.addEventListener \click, -> if !@classList.contains(\disabled) => go!
  deck.addEventListener \click, -> if !btn-go.classList.contains(\disabled) => go!
  btn-flip.addEventListener \click, ->
    $$('.mt-tarot-card:not(.flipped)', slots).forEach (el, i) -> setTimeout (-> flip el), i * 150
  slots.addEventListener \click, (e) -> flip e.target.closest(\.mt-tarot-card)
  slots.addEventListener \keydown, (e) ->
    if e.key == \Enter or e.key == ' ' =>
      e.preventDefault!
      flip e.target.closest(\.mt-tarot-card)
  result.addEventListener \click, (e) ->
    if !(b = e.target.closest('[data-act]')) => return
    act = b.dataset.act
    gtag-event \tarot_share, {method: act}
    if act == \copy =>
      navigator.clipboard.writeText(text-of!).then ->
        old = b.innerHTML
        b.innerHTML = "<i class=\"fa fa-check\"></i> #{esc d.L.copied}"
        setTimeout (-> b.innerHTML = old), 1500
    else if act == \share =>
      u = share-url!
      if navigator.share => navigator.share({title: document.title, text: text-of!.split('\n').0, url: u}).catch(->)
      else navigator.clipboard.writeText(u).then ->
        old = b.innerHTML
        b.innerHTML = "<i class=\"fa fa-check\"></i> #{esc d.L.copied}"
        setTimeout (-> b.innerHTML = old), 1500
    else if act == \png => make-png!
    else if act == \again =>
      history.replaceState null, '', d.base
      window.scrollTo {top: 0, behavior: \smooth}
      go!

  # 網址帶著結果時直接重現
  qs = new URLSearchParams location.search
  if (s = qs.get \s) and LAYOUT[s] and (c = qs.get \c) =>
    list = c.split(',').map(-> {i: parseInt(it), r: /r$/.test(it)}).filter(-> it.i >= 0 and it.i < d.cards.length)
    if list.length == d.spreads[s].pos.length =>
      set-spread s
      draw := list
      deal true
      return
  set-spread spread
)!
