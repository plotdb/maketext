# 趣味字型 ( /font/fun/, 頁面 src/pug/font/fun.pug ): 輸入的文字同步到每張卡片.
# 字型是 @xlfont/load 的分割格式 ( data-path 的目錄, tool/maketext/build-font-fun.py 產生 ):
# 卡片捲到附近才以 xfl 載入, 只載試打的文字與對照例字 ( data-ex ) 用到的部份; 之後打的字也只補載畫面附近的卡片
do ->
  input = document.getElementById \ff-input
  boxes = Array.from document.querySelectorAll '.ff-sample'
  near = new Set!
  fonts = {} # key -> xfl.load 的 promise

  load = (box) ->
    k = box.dataset.key
    p = fonts[k] or= xfl.load {path: box.dataset.path, name: "ff-#{k}"}
      .then (font) ->
        # 卡片的 --ff-font: 試打區與對照的例字用
        box.parentNode.style.setProperty '--ff-font', "\"#{font.cssName}\""
        font
    box.classList.add \loading
    p
      .then (font) -> font.sync input.value + box.dataset.ex
      .catch ->
      .then -> box.classList.remove \loading; box.classList.add \loaded

  sync = ->
    v = input.value
    boxes.map -> it.querySelector('.ff-text').textContent = v; it.querySelector('.ff-src').textContent = v
    near.forEach load
  input.addEventListener \input, sync

  if window.IntersectionObserver
    io = new IntersectionObserver ((list) ->
      for e in list
        if e.isIntersecting => near.add e.target; load e.target else near.delete e.target
    ), {rootMargin: '300px 0px'}
    boxes.map -> io.observe it
  else boxes.map -> near.add it; load it

  # 原文對照與字級
  root = document.querySelector '.ff'
  document.querySelector('.ff-orig input').addEventListener \change, -> root.classList.toggle \show-src, @checked
  size = document.querySelector('.ff-size input')
  size.addEventListener \input, -> root.style.setProperty '--ff-size', "#{size.value}px"

  # 家族篩選: 按鈕的 data-fam 對應卡片的 data-fam ( 空的是全部 ), 選的家族記在網址的 #fam-<key>
  cards = Array.from document.querySelectorAll '.ff-card'
  btns = Array.from document.querySelectorAll '.ff-filter button'
  filter = (g) ->
    if !btns.find(-> it.dataset.fam == g) => g = ''
    btns.map -> it.classList.toggle \active, it.dataset.fam == g
    cards.map -> it.classList.toggle \d-none, (!!g and it.dataset.fam != g)
    history.replaceState null, '', if g => "#fam-#g" else location.pathname + location.search
  btns.map (b) -> b.addEventListener \click, -> filter b.dataset.fam
  if /^#fam-/.test(location.hash) => filter location.hash.slice(5)
