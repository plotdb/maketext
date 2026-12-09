# 分隔線試排工具 ( /symbols/dividers/, src/pug/symbols/dividers.pug )
#  - 裝置 ( data-w 文字區寬度, data-f 字級 ): 以這台裝置的字型量寬度, 把樣式的 m 重複到不超過寬度 ( 前後接 l / r )
#  - 指定字數: 總字數 ( 以字素計 ) 不超過輸入的數字
#  - 結果放在複製按鈕的 data-c, 複製與最近複製由 symbols/index.ls 處理
(->
  if !(tool = document.querySelector \.mt-dv-tool) => return
  screen = tool.querySelector \.mt-dv-screen
  line = tool.querySelector \.mt-dv-line
  btn = tool.querySelector \.mt-dv-copy
  len = tool.querySelector \.mt-dv-len
  count-box = tool.querySelector \.mt-dv-count
  count-input = count-box.querySelector \input
  # 量寬度用: 與預覽同字型, 不換行
  probe = document.createElement \span
  probe.className = \mt-dv-probe
  tool.appendChild probe
  width-of = (s, f) ->
    probe.style.fontSize = "#{f}px"
    probe.textContent = s
    probe.getBoundingClientRect!width
  graphemes = (s) ->
    if window.Intl and Intl.Segmenter => Array.from(new Intl.Segmenter!segment(s)).length else Array.from(s).length

  cur = (sel) -> tool.querySelector "#sel.on"
  build = ->
    dev = cur '.mt-dv-devs > .mt-dv-opt'
    sty = cur \.mt-dv-style
    if !dev or !sty => return
    {l, m, r} = sty.dataset
    make = (k) -> l + [til k].map(-> m).join('') + r
    k = 1
    if dev.dataset.k == \count =>
      max = Math.max(1, Math.min(200, +count-input.value or 1))
      unit = graphemes(m) or 1
      k = Math.max 1, Math.floor((max - graphemes(l + r)) / unit)
      f = 15
      screen.style.width = ''
    else
      w = +dev.dataset.w
      f = +dev.dataset.f
      # 結尾的空白不算寬度 ( 例: "♡ " 重複後最後一個空白會被吃掉 )
      while k < 400 and width-of(make(k + 1).replace(/\s+$/, ''), f) <= w => k++
      screen.style.width = "#{w + 24}px"
    s = make(k).replace(/\s+$/, '')
    line.style.fontSize = "#{f}px"
    line.textContent = s
    btn.dataset.c = s
    btn.dataset.n = sty.getAttribute(\aria-label) or ''
    len.textContent = tool.dataset.chars.replace '%d', graphemes(s)

  # 選項: 同一列只有一個 on
  pick = (b) ->
    for x in b.parentNode.querySelectorAll \.mt-dv-opt
      x.classList.toggle \on, x == b
      x.setAttribute \aria-pressed, if x == b => \true else \false
  tool.addEventListener \click, (e) ->
    if !(b = e.target.closest \.mt-dv-opt) => return
    pick b
    if b.parentNode.classList.contains \mt-dv-devs =>
      count-box.hidden = b.dataset.k != \count
      if !count-box.hidden => count-input.focus!
    build!
  count-input.addEventListener \input, build
  # 字型載入後重新量
  build!
  if document.fonts and document.fonts.ready => document.fonts.ready.then build
)!
