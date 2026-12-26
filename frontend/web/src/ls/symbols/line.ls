# LINE 名字與聊天室預覽 ( /symbols/line/, src/pug/symbols/line.pug )
#  - 名字 = 外框 ( data-d, %s 是名字 ) 套上輸入的名字, 顯示在預覽框; 字數以碼位計算 ( LINE 上限 20 字 )
#  - 手機畫面分「聊天」與「好友列表」, 「我的畫面 / 對方的畫面」切換時, 訊息的左右與標題跟著換 ( 預設對方的畫面 )
#  - 送出訊息後, 另一方從 data-replies 隨機回一句 ( 先顯示輸入中的 … )
#  - 對話框 ( .mt-ln-dlg ): 更多外框 / 插入符號 ( 插到游標位置 ) / 背景; 可搜尋, 上方分類跳轉
#  - 複製鈕是 .mt-sym[data-c] ( 複製與最近複製由 symbols/index.ls 處理 ), 這裡只更新 data-c
(->
  if !(tool = document.querySelector \.mt-ln-tool) => return
  $ = -> tool.querySelector it
  $$ = -> Array.from tool.querySelectorAll it
  replies = try JSON.parse(tool.dataset.replies) catch e => []
  names = try JSON.parse(tool.dataset.names) catch e => []
  read-label = tool.dataset.read or \Read
  [me-in, st-in, other-in, group-in] = <[#mt-ln-me #mt-ln-status #mt-ln-other #mt-ln-group]>.map $
  phone = $ \.mt-ln-phone
  msgs-el = $ \.mt-ln-msgs
  len = -> Array.from(it).length
  # LiveScript 的 regex 不支援 u 旗標
  LETTER = new RegExp '[\\p{L}\\p{N}]', \u

  deco = \%s
  who = \other
  msgs = []
  # 隨機挑一句, 避開最近用過的幾句
  used = []
  pick = ->
    pool = replies.filter -> !(it in used)
    if !pool.length => pool = replies
    r = pool[Math.floor(Math.random! * pool.length)] or '…'
    used := ([r] ++ used).slice 0, Math.min(6, replies.length - 1)
    r
  now = -> d = new Date!; "#{d.getHours!}:#{('0' + d.getMinutes!).slice(-2)}"

  my-name = -> deco.replace \%s, (-> me-in.value.trim! or ' ')
  name-of = (side) -> if side == \me => my-name! else (other-in.value.trim! or ' ')
  # 頭像: 名字裡第一個字母或文字 ( 跳過符號 ), 沒有就用第一個字. 我的頭像用沒加外框的名字 ( 外框裡的 ა 之類也算字母 )
  initial = (n) ->
    a = Array.from n.trim!
    (a.find(-> LETTER.test it) or a[0] or '?')
  avatar = (el, side) ->
    el.textContent = initial(if side == \me => (me-in.value.trim! or ' ') else name-of side)
    el.className = "mt-ln-av is-#side"

  render-chat = ->
    group = group-in.value.trim!
    $(\.mt-ln-title).textContent = if group => "#group (2)" else name-of(if who == \me => \other else \me)
    msgs-el.innerHTML = ''
    for m in msgs
      mine = m.from == who
      row = document.createElement \div
      row.className = "mt-ln-m " + (if mine => \is-r else \is-l)
      if !mine =>
        av = document.createElement \i
        avatar av, m.from
        row.appendChild av
      body = document.createElement \div
      body.className = \mt-ln-mb
      # 群組裡對方的訊息上面有名字 ( 一對一聊天沒有 )
      if !mine and group =>
        nm = document.createElement \div
        nm.className = \mt-ln-mn
        nm.textContent = name-of m.from
        body.appendChild nm
      line = document.createElement \div
      line.className = \mt-ln-ml
      bub = document.createElement \div
      bub.className = \mt-ln-bub + (if m.typing => ' is-typing' else '')
      bub.textContent = if m.typing => '•••' else m.text
      meta = document.createElement \small
      meta.className = \mt-ln-meta
      if !m.typing => meta.textContent = (if mine => read-label + '\n' else '') + m.t
      if mine => line.appendChild meta; line.appendChild bub
      else line.appendChild bub; line.appendChild meta
      body.appendChild line
      row.appendChild body
      msgs-el.appendChild row
    msgs-el.scrollTop = msgs-el.scrollHeight

  # 好友列表: 我的畫面是「我的檔案 + 好友裡有對方」, 對方的畫面相反
  render-friends = ->
    [p, o] = if who == \me => [\me, \other] else [\other, \me]
    for [sel, side] in [[\.is-me, p], [\.is-other, o]]
      r = $(".mt-ln-fr#sel")
      avatar r.querySelector(\.mt-ln-av), side
      r.querySelector(\.mt-ln-fn).textContent = name-of side
      r.querySelector(\.mt-ln-fs).textContent = if side == \me => st-in.value else ''

  render = ->
    n = my-name!.trim!
    c = $('.mt-ln-count[data-for=me]')
    c.textContent = "#{len n}/20"
    c.classList.toggle \is-over, len(n) > 20
    $(\.mt-ln-over).hidden = len(n) <= 20
    $(\.mt-ln-pvn).textContent = n
    $('.mt-ln-count[data-for=status]').textContent = "#{len st-in.value}/500"
    $('.mt-ln-cbtn[data-k=name]').dataset.c = n
    $('.mt-ln-cbtn[data-k=status]').dataset.c = st-in.value
    render-chat!
    render-friends!

  # 一方送出後, 另一方過一下回一句
  reply-timer = null
  send = (text) ->
    from = who
    clearTimeout reply-timer
    msgs := msgs.filter -> !it.typing
    msgs.push {from, text, t: now!}
    render-chat!
    to = if from == \me => \other else \me
    reply-timer := setTimeout (->
      msgs.push t = {from: to, typing: true}
      render-chat!
      reply-timer := setTimeout (->
        msgs := msgs.filter -> it != t
        msgs.push {from: to, text: pick!, t: now!}
        render-chat!
      ), 900 + Math.random! * 900
    ), 400

  $(\.mt-ln-input).addEventListener \submit, (e) ->
    e.preventDefault!
    inp = e.target.querySelector \input
    if !(v = inp.value.trim!) => return
    inp.value = ''
    send v

  [me-in, st-in, other-in, group-in].map -> it.addEventListener \input, render

  # 外框: 快速列的按鈕, 或對話框選的 ( 不在快速列時「更多外框」標成選取, 並顯示選的外框 )
  more-btn = $ \.mt-ln-more
  more-label = more-btn.querySelector(\span).textContent
  set-deco = (d) ->
    deco := d
    quick = $$(\.mt-ln-frame).find -> it.dataset.d == d
    for x in $$(\.mt-ln-frame) => x.classList.toggle \on, x == quick
    more-btn.classList.toggle \on, !quick
    more-btn.querySelector(\span).textContent = if quick => more-label else d.replace \%s, \·
    render!
  $(\.mt-ln-frames).addEventListener \click, (e) ->
    if !(b = e.target.closest \.mt-ln-frame) => return
    if b.dataset.blank =>
      me-in.value = 'ㅤ'
      return set-deco \%s
    set-deco b.dataset.d

  # 背景: 快速列的兩個, 或對話框選的 ( 「更多」換成選的顏色 )
  bg-more = $ \.mt-ln-bgmore
  set-bg = (k) ->
    phone.className = "mt-ln-phone is-#k"
    quick = $$('.mt-ln-bg[data-bg]').find -> it.dataset.bg == k
    for x in $$('.mt-ln-bg[data-bg]') => x.classList.toggle \on, x == quick
    bg-more.classList.toggle \on, !quick
    bg-more.querySelector(\i).className = "mt-ln-sw is-#{if quick => \more else k}"
  $(\.mt-ln-bgs).addEventListener \click, (e) ->
    if (b = e.target.closest '.mt-ln-bg[data-bg]') => set-bg b.dataset.bg

  # 進階設定 ( 對方名字, 群組名稱 )
  adv-btn = $ \.mt-ln-advb
  adv-btn.addEventListener \click, ->
    open = adv-btn.getAttribute(\aria-expanded) != \true
    adv-btn.setAttribute \aria-expanded, "#open"
    $(\#mt-ln-adv).hidden = !open

  $(\.mt-ln-views).addEventListener \click, (e) ->
    if (b = e.target.closest \.mt-ln-tab) =>
      for x in $$(\.mt-ln-tab) => x.classList.toggle \on, x == b
      $(\.mt-ln-chat).hidden = b.dataset.tab != \chat
      $(\.mt-ln-friends).hidden = b.dataset.tab == \chat
    if (b = e.target.closest \.mt-ln-who) =>
      for x in $$(\.mt-ln-who) => x.classList.toggle \on, x == b
      who := b.dataset.who
      render!

  # 對話框
  dlg = null
  target = null
  last-focus = null
  # 插入符號的目標欄位與游標位置 ( 打開對話框後焦點離開輸入框, 先記下 )
  sel = [0, 0]
  # 插入符號對話框上方顯示目前欄位的內容
  show-cur = ->
    if !(dlg and (c = dlg.querySelector \.mt-ln-dlg-cur)) => return
    c.textContent = if target => (if target == me-in => my-name! else target.value) else ''
  filter = (q) ->
    qs = q.trim!toLowerCase!split(/\s+/).filter(-> it)
    n = 0
    for sec in dlg.querySelectorAll \.mt-ln-dlg-sec
      k = 0
      for b in sec.querySelectorAll 'button[data-v]'
        show = qs.every -> b.dataset.s.indexOf(it) >= 0
        b.hidden = !show
        if show => k++
      sec.hidden = !k
      n += k
    dlg.querySelector(\.mt-ln-dlg-none).hidden = n > 0
  open-dlg = (key, opener) ->
    dlg := $(".mt-ln-dlg[data-key=#key]")
    last-focus := opener
    dlg.hidden = false
    document.documentElement.classList.add \mt-ln-noscroll
    if (f = dlg.querySelector \.mt-ln-dlg-find) => f.value = ''; filter ''
    # 外框用目前的名字預覽
    if key == \frames and (n = me-in.value.trim!) =>
      for b in dlg.querySelectorAll 'button[data-v]' => b.textContent = b.dataset.v.replace \%s, -> n
    show-cur!
    dlg.querySelector(\.mt-ln-dlg-body).scrollTop = 0
    if (f = dlg.querySelector \.mt-ln-dlg-find) and !matchMedia('(pointer: coarse)').matches => f.focus!
    else dlg.querySelector(\.mt-ln-dlg-x).focus!
  close-dlg = ->
    if !dlg => return
    dlg.hidden = true
    dlg := null
    document.documentElement.classList.remove \mt-ln-noscroll
    if last-focus => last-focus.focus!

  tool.addEventListener \click, (e) ->
    # 隨機名字: 名字清單挑一個, 外框從快速列與更多外框裡挑一個
    if e.target.closest \.mt-ln-rand =>
      me-in.value = names[Math.floor(Math.random! * names.length)] or me-in.value
      ds = Array.from(tool.querySelectorAll '.mt-ln-frame[data-d], .mt-ln-dlg[data-key=frames] button[data-v]').map(-> it.dataset.d or it.dataset.v)
      return set-deco(ds[Math.floor(Math.random! * ds.length)] or \%s)
    if (b = e.target.closest \.mt-ln-ins) =>
      target := document.getElementById b.dataset.target
      sel := [target.selectionStart ? target.value.length, target.selectionEnd ? target.value.length]
      return open-dlg \symbols, b
    if (b = e.target.closest '[data-dlg]') => return open-dlg b.dataset.dlg, b
    if !dlg => return
    if e.target == dlg or e.target.closest(\.mt-ln-dlg-x) => return close-dlg!
    # 分類跳轉
    if (b = e.target.closest '.mt-ln-dlg-nav button') =>
      if (s = document.getElementById "dlg-#{b.dataset.sec}") =>
        body = dlg.querySelector \.mt-ln-dlg-body
        body.scrollTo {top: s.offsetTop - 4, behavior: \smooth}
      return
    if !(b = e.target.closest 'button[data-v]') => return
    v = b.dataset.v
    switch dlg.dataset.key
    | \frames => set-deco v; close-dlg!
    | \bgs => set-bg v; close-dlg!
    | \symbols =>
      # 插到記下的游標位置, 對話框不關 ( 可以連續插入 )
      [s, t] = sel
      target.value = target.value.slice(0, s) + v + target.value.slice(t)
      sel := [s + v.length, s + v.length]
      target.dispatchEvent new Event(\input, {bubbles: true})
      show-cur!
      b.classList.add \is-hit
      setTimeout (-> b.classList.remove \is-hit), 300
  tool.addEventListener \input, (e) -> if e.target.classList.contains(\mt-ln-dlg-find) => filter e.target.value
  document.addEventListener \keydown, (e) -> if e.key == \Escape and dlg => close-dlg!

  # 開場的幾句對話
  msgs := [
    {from: \other, text: pick!, t: now!}
    {from: \me, text: pick!, t: now!}
    {from: \other, text: pick!, t: now!}
  ]
  render!
)!
