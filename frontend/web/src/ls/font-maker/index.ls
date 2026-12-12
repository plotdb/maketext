# Font Maker 首頁 ( /font-maker/, 頁面 src/pug/font-maker/index.pug ): 輸入的文字同步到每張效果卡片.
# 卡片的字型是預先改造好的展示字型 ( 只含 ASCII ), 打中文等其它字會以替代字型顯示, 所以隨機文字只用英文.
do ->
  input = document.getElementById \fm-home-input
  samples = Array.from document.querySelectorAll '.fm-home-sample span'
  PHRASES = [
    'Hello World', 'Game Over', 'Sweet Dreams', 'Coffee Break', 'Big Sale', 'Summer Vibes', 'Pixel Art'
    'Happy Birthday', 'Good Vibes Only', 'Retro Wave', 'Night Club', 'Level Up', 'Jelly Bean', 'Candy Shop'
    'Neon City', 'Open 24H', 'Lucky Star', 'Popcorn!', 'Cool Kids', 'Bon Voyage', 'Yummy!', 'Moonlight'
    'Rock & Roll', 'Magic Hour', 'Party Time', 'Let\'s Go!', 'Fresh Juice', 'Ice Cream', 'Arcade', 'Groovy'
  ]
  # 寬的字型 ( 例: Bungee ) 會折成三行被切掉: 從 CSS 的字級開始, 放不下就縮小 ( 每次 9 成, 最小 14px )
  fit = (span) ->
    box = span.parentNode
    span.style.fontSize = ''
    size = parseFloat getComputedStyle(span).fontSize
    h = box.clientHeight - 16
    while size > 14 and (span.offsetHeight > h or span.offsetWidth > box.clientWidth - 24)
      span.style.fontSize = "#{size = Math.floor(size * 0.9)}px"
  # 只縮已經載入展示字型的卡片 ( 還沒載入的看不到字, 載入後再縮 )
  fit-all = -> samples.filter(-> it.parentNode.classList.contains \loaded).map fit
  sync = ->
    t = input.value or 'ANY TEXT ANY PLACE'
    samples.map -> it.textContent = t
    fit-all!
  input.addEventListener \input, sync
  window.addEventListener \resize, fit-all

  # 卡片的展示字型: 捲到附近 ( 上下 400px 內 ) 才載入, 載入後才顯示字 ( .loaded ) 並縮到放得下
  load = (box) ->
    f = new FontFace "fm-show-#{box.dataset.key}", "url(#{box.dataset.src})"
    f.load!
      .then ->
        document.fonts.add f
        box.style.fontFamily = "fm-show-#{box.dataset.key}"
        box.classList.add \loaded
        fit box.firstChild
      .catch -> box.classList.add \loaded
  boxes = Array.from document.querySelectorAll '.fm-home-sample'
  if window.IntersectionObserver
    io = new IntersectionObserver ((list) ->
      for e in list when e.isIntersecting => io.unobserve e.target; load e.target
    ), {rootMargin: '400px 0px'}
    boxes.map -> io.observe it
  else boxes.map load

  # 分類篩選: 按鈕的 data-group 對應卡片的 data-group ( 空的是全部 ), 選的分類記在網址的 #
  cards = Array.from document.querySelectorAll '.fm-home-card'
  btns = Array.from document.querySelectorAll '.fm-home-filter button'
  filter = (g) ->
    if !btns.find(-> it.dataset.group == g) => g = ''
    btns.map -> it.classList.toggle \active, it.dataset.group == g
    cards.map -> it.classList.toggle \d-none, (!!g and it.dataset.group != g)
    history.replaceState null, '', if g => "##g" else location.pathname + location.search
  btns.map (b) -> b.addEventListener \click, -> filter b.dataset.group
  if location.hash => filter location.hash.slice(1)
  document.querySelector(\.fm-home-dice).addEventListener \click, ->
    while (t = PHRASES[Math.floor(Math.random! * PHRASES.length)]) == input.value => 0
    input.value = t
    sync!
