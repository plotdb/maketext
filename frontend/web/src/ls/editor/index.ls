# for API auto scrolling
history.scrollRestoration = \manual

<- $ document .ready

# 效果清單 ( effects ) 與載入器 ( mteffect ) 來自 /js/effects/index.js ( tool/maketext/build-effects.ls ).
# 效果本體 ( svg 與 watch ) 在需要即時 render 時才以 mteffect.load 載入.
svg-html = (e) -> e.html.replace "<svg", "<svg width='100%' height='100%'"

# 編輯時整個預覽區 ( #editor ) 塗成圖的背景色. 背景有圖樣的效果 ( confetti / galaxy 等 ) 用很大的矩形鋪圖樣,
# 預覽的 svg 不裁切 ( 匯出範圍與放大的字可能超出預覽的高度, editor.styl ), 圖樣會蓋滿整個預覽區;
# 只有 svg 本身 ( 一條 ) 有背景色的話, 看起來像圖樣溢出背景. 背景透明 ( font to svg 等 ) 時維持白底
stage-bg = ->
  ed = document.querySelector \#editor
  svg = document.querySelector '#cooltext svg'
  c = if svg and document.body.classList.contains(\editing) => getComputedStyle(svg).backgroundColor else ''
  ed.style.background = if !c or c == 'rgba(0, 0, 0, 0)' or c == \transparent => '' else c

window.editor = editor = do
  effects: effects
  toggle: (v) ->
    if !v? => v = !document.body.classList.contains(\editing)
    document.body.classList[if !v => \remove else \add] \editing
    if !v =>
      svg = document.querySelector '#cooltext svg'
      svg.parentNode.removeChild svg
      # 預覽高度可能被匯出範圍撐高過 ( layout.ls 的 fit )
      document.querySelector('#cooltext').style.height = ''
      stage-bg!
  config: cur: {fontSize: 64}, old: {}

# gallery 的分段更新:
# 每個效果都是帶 svg filter 的 svg, 一次改動全部同步更新會讓畫面內 ~10 個 filter 一起重畫 ( 每打一個字卡 ~250ms ).
# 改成: 改動只記在 gallery.state 並遞增版本, debounce 後只更新畫面內的項目, 每個 frame 一個;
# 畫面外的等捲進畫面時 ( scroll handler ) 再補. 項目以 data-v 記錄已套用的版本,
# 因此被 clusterize 用原始 html 重建的項目也會被視為過期而補上.
# 一開始顯示的是預先 render 的縮圖 ( 固定文字 / 預設字型 ), 第一次真正的改動才把項目切成即時 render.
# state 的初始值對應縮圖的狀態, set 相同的值 ( 例: 載入時的字級 64 ) 不會讓縮圖失效.
gallery = state: {fontSize: 64, font: null, lineHeight: 1.2, letterSpacing: 0}, ver: 0, queue: [], timer: null, running: false
gallery.stale = (item) -> +(item.dataset.v or 0) != @ver
gallery.sync = (item) ->
  ver = @ver
  type = item.dataset.type
  # 效果本體與字型都載入後才切成即時 render; 字型載入失敗時以替代字型顯示
  Promise.all [mteffect.load(type), mt-font.of(type).catch(-> null)]
    .then ([e, font]) ~>
      inner = item.querySelector \.inner
      if !inner.querySelector(\svg) => inner.insertAdjacentHTML \beforeend, svg-html(e)
      if font => mt-font.apply item, font
      item.classList.add \live
      {text, font-size, background, letter-spacing} = @state
      # 行距在 mt-set-text 裡套用 ( mt-text-style.line-height ), 只改行距時也要重排一次
      Array.from(item.querySelectorAll \text).map -> mt-set-text it, (text ? it.dataset.mt-text ? it.textContent)
      Array.from(item.querySelectorAll \text).map -> it.style.letterSpacing = if +letter-spacing => "#{letter-spacing}em" else ''
      if font-size? => Array.from(item.querySelectorAll \text).map -> it.style.fontSize = "#{font-size}px"
      if background? => item.querySelector(\svg).style.background = background
      item.dataset.v = ver
    .catch (e) -> console.warn "[maketext] gallery:", e
# 縮圖載入失敗 ( 例: 新效果還沒產縮圖 ) 時改用即時 render
gallery.fallback = (img) ->
  item = img.closest \.item
  item.dataset.v = -1
  @enqueue item.closest(\.line)
gallery.enqueue = (line) ->
  for item in Array.from(line.querySelectorAll \.item) => if @stale(item) and !(item in @queue) => @queue.push item
  @run!
gallery.run = ->
  if @running => return
  @running = true
  step = ~>
    while (item = @queue.shift!) and !@stale(item) => continue
    if !item => return @running = false
    @sync(item).then -> requestAnimationFrame step
  requestAnimationFrame step
gallery.set = (k, v) ->
  if @state[k] == v => return
  @state[k] = v
  @ver++
  clearTimeout @timer
  @timer = setTimeout (~>
    Array.from(document.querySelectorAll '.gallery .line')
      .filter -> it.style.visibility == \visible
      .map ~> @enqueue it
  ), 120

# 字型 ( font.ls ) 也透過它讓 gallery 以新字型重新 render
editor.gallery = gallery

update-text = (node) ->
  node = node or document.querySelector('#text-input')
  text-input = document.querySelector('#text-input')
  value = node.value or 'Hello World!'
  gallery.set \text, value
  Array.from(document.querySelectorAll('#cooltext svg:not(.mt-frames-ghost) text')).map -> mt-set-text it, value
  # 正在打字的就是這個欄位時不要回寫 ( 會把游標移到最後 )
  if text-input.value != value and node != text-input => text-input.value = value
  mt-frame.refresh!

window.scrollto = scrollto = (node) ->
  $('html,body').animate({ scrollTop: $(node).offset().top }, 300)

# 用 input 而不是 keyup: 手機的輸入法 ( 選字 / 自動完成 ) 常常不送 keyup, 或 keyCode 是 229
landing-input = document.querySelector('#landing input')
landing-input.addEventListener \input, -> update-text @
landing-input.addEventListener \keydown, (e) ->
  if e.keyCode != 13 or e.isComposing => return
  # 效果頁 ( hero 有 Customize / Convert 按鈕 ): enter 等同按下按鈕, 打開 editor; 首頁則捲到效果列表
  if (btn = document.querySelector '#landing.mt-effect-hero .btn-action') => btn.click!
  else scrollto \#top
document.querySelector(\#text-input).addEventListener \input, -> update-text @
# 文字欄 ( textarea, 可多行 ): 點擊時展開, 離開時收回 ( css: #editor .mt-text-box )
do ->
  n = document.querySelector \#text-input
  n.addEventListener \focus, -> n.parentNode.classList.add \open
  n.addEventListener \blur, -> n.parentNode.classList.remove \open
editor.update = (name, value) ->
  @config.old = JSON.parse JSON.stringify @config.cur
  @config.cur[name] = value
  svg = document.querySelector('#cooltext svg')
  if document.body.classList.contains \editing =>
    @effects[effects.type].js.watch @config.cur, @config.old, svg
    if name == \background => svg.style.background = value; stage-bg!
    if name == \fontSize => Array.from(svg.querySelectorAll(\text)).map -> it.style.fontSize = "#{value}px"
    # 行距 ( em ): 重排各行的 tspan; 字距 ( em ): 0 時用效果自己的設定
    if name == \lineHeight =>
      mt-text-style.line-height = value
      Array.from(svg.querySelectorAll(\text)).map -> mt-set-text it, it.dataset.mt-text ? it.textContent
    if name == \letterSpacing => Array.from(svg.querySelectorAll(\text)).map -> it.style.letterSpacing = if +value => "#{value}em" else ''
    # watch 改 fill 顏色時會蓋掉圖樣填色 ( pattern.ls ), 再套一次
    mt-pattern.apply svg
    mt-frame.refresh!
    return
  # gallery 只同步字級 / 背景 / 行距 / 字距. 舊版這裡另有一段呼叫各效果 watch 的迴圈, 但條件檢查的是
  # effects[type].watch ( watch 實際在 .js 底下 ) 而從未執行, 移植時拿掉, 行為不變.
  if name == \lineHeight => mt-text-style.line-height = value
  if name in <[fontSize background lineHeight letterSpacing]> => gallery.set name, value

# 每行幾個效果: 依視窗寬度 3 / 2 / 1 ( css: .line.c<n>, gallery.styl ). 視窗縮放跨過門檻時重排
gallery.cols = -> if window.innerWidth >= 992 => 3 else if window.innerWidth >= 576 => 2 else 1
# gallery 的 html ( 每行 gallery.cols! 個效果 ). keys: 要顯示的效果, 預設全部
has-star = !!document.querySelector \#mt-core-scripts
gallery-rows = (keys) ->
  list = [[k, effects[k]] for k in (keys or [k for k of effects]) when effects[k]]
  html = []
  cols = gallery.cols!
  # 有自己網址的效果 ( effect.yaml 的 page, 例: font to svg ) 不編號不收藏: 顯示全部時獨立一行放最上面,
  # 左邊一格同樣大小的縮圖, 右邊是說明 ( 點說明也是打開 editor ); 篩選收藏時不顯示
  for d in list when d.1.page and !keys =>
    thumb = """<img class="thumb" src="/assets/thumb/#{d.0}.webp" loading="lazy" alt="#{d.1.name or d.0}"
    onerror="editor.gallery.fallback(this)">"""
    link = """<a class="mt-effect-link" href="#{d.1.page}" title="#{d.1.name or d.0}">&#8599;</a>"""
    item = """<div class="item" data-type="#{d.0}"><div class="inner" style="background:#{d.1.bk}">#thumb</div>#link</div>"""
    desc = """<div class="mt-tool-desc" data-type="#{d.0}"><div class="mt-tool-name">#{d.1.name or d.0}</div><div>#{d.1.desc or ''}</div></div>"""
    html.push """<div class="line c#cols mt-tool-line" style="visibility:hidden">#item#desc</div>"""
  # Font Maker ( /font-maker/ ) 的廣告: 原字型 -> 箭頭 -> 改造後的字型 ( 圖由 tool/maketext/build-font-maker-ad.ls 產生 ), 右邊是說明.
  # 整格是連結 ( gallery 的 click 遇到連結不打開 editor ), 不用 .item ( gallery 會當成效果去重畫 ). 只在首頁 ( 有 #mt-core-scripts ) 顯示全部時放
  if !keys and has-star
    demo = """<a class="mt-fm-demo" href="/font-maker/" aria-label="Font Maker">
    <img src="/assets/img/landing/font-maker-before.svg" alt="original font"><span class="mt-fm-arrow"></span>
    <img src="/assets/img/landing/font-maker-after.svg" alt="the same font with a slice effect"></a>"""
    desc = """<a class="mt-tool-desc mt-fm-desc" href="/font-maker/"><div class="mt-tool-name">Font Maker <span class="mt-fm-new">new</span></div>
    <div>Remix any font into a new one: cut, outline, bend or fill it with patterns, then download it as a font file you can install.</div></a>"""
    html.push """<div class="line c#cols mt-tool-line mt-fm-line" style="visibility:hidden">#demo#desc</div>"""
  list = list.filter -> !it.1.page
  for i from 0 til list.length by cols =>
    code = ""
    for j from 0 til cols =>
      d = list[i + j]
      if !d => break
      # 預設顯示預先 render 的縮圖 ( tool/maketext/build-thumbs.ls ), 改過文字 / 字級 / 背景 / 字型後
      # 才載入效果本體, 切成即時 render 的 svg ( .live, 見 gallery.sync ). 縮圖缺漏時直接用 svg.
      # 容器的背景色是效果 svg 的背景 ( build 時取出 ), 讓縮圖 object-fit: contain 多出來的邊同色.
      thumb = """<img class="thumb" src="/assets/thumb/#{d.0}.webp" loading="lazy" alt="#{d.0}"
      onerror="editor.gallery.fallback(this)">"""
      # 各效果獨立頁的連結 ( 點格子本身仍是打開 editor ) 與收藏 ( star.ls ).
      # 注意 LiveScript 字串內的 `#英文字母` 會被當成插值, html 字元碼要用十進位 ( &#8599; 而不是 &#x2197; )
      link = """<a class="mt-effect-link" href="/effect/#{d.0}/" title="#{d.0} text effect">&#8599;</a>"""
      # 沒有登入功能的頁面 ( /api/editor/0.1/ ) 不放收藏
      star = if !has-star => '' else """<a class="mt-star" href="#" data-star="#{d.0}" title="star">&#9733;</a>"""
      # 效果編號 ( effect.yaml 的 no ). &#35; 是 `#`. 變數不能叫 no ( LiveScript 的 false )
      num = """<span class="mt-effect-no">&#35;#{d.1.no}</span>"""
      code += """<div class="item" data-type="#{d.0}"><div class="inner" style="background:#{d.1.bk}">#thumb</div>#num#star#link</div>"""
    html.push """<div class="line c#cols" style="visibility:hidden">#code</div>"""
  html

# 只顯示指定的效果 ( 例: 收藏, star.ls ). 不給則顯示全部
gallery.show = (keys) ->
  gallery.keys = keys
  clusterize.update gallery-rows(keys)
  document.dispatchEvent new Event(\scroll)
window.addEventListener \resize, ->
  if gallery.cols! != gallery.cur-cols => gallery.cur-cols = gallery.cols!; gallery.show gallery.keys

init-slider = (node, key, value) ->
  n = node.querySelector \.irs-input
  n.setAttribute 'data-name', key
  $(n)
    ..val value.default or 0
    ..ionRangeSlider do
      min: value.min or 0
      max: value.max or 100
      step: value.step or 1
      onChange: (data) -> editor.update key, data.from

init-colorpicker = (node, key, value) ->
  ldcp = new ldcolorpicker(node.querySelector('input'))
  # 新版 change 傳的是 hsl 物件, 轉成 css 色碼給 effect 的 watch 用
  ldcp.on \change, ->
    c = ldcolor.web it
    editor.update key, c
    node.querySelector('.inner').style.background = c

document.querySelector \.gallery .addEventListener \click, (e) ->
  # 格子上的連結 ( 獨立頁 / 收藏 ) 不打開 editor
  if !e.target.closest or e.target.closest(\a) => return
  if !(target = e.target.closest '.item, .mt-tool-desc') => return
  type = target.getAttribute \data-type
  if !type => return
  mt-track \effect_select, {effect: type, from: \gallery}
  mteffect.load type
    .then (e) -> open-effect type, e
    .catch (e) -> console.warn "[maketext] editor:", e

# 效果獨立頁 ( /effect/<name>/ ) 的「Customize」: 套用輸入的文字, 以該效果打開 editor
window.open-effect = (type) ->
  if (node = document.querySelector '#landing input').value => update-text node
  mt-track \effect_select, {effect: type, from: \effect_page}
  mteffect.load type
    .then (e) -> open-effect type, e
    .catch (e) -> console.warn "[maketext] editor:", e

# 打開 editor 編輯指定的效果 ( e: 已載入的效果 )
open-effect = (type, e) ->
  html = svg-html e
  # for Safari: duplicate id makes effect gone, so we rename them.
  html = html.replace /id="([^"]+)"/g, 'id="editing-$1"'
  html = html.replace /url\(#([^)]+)\)/g, 'url(#editing-$1)'
  document.querySelector \#cooltext .innerHTML = html
  svg = document.querySelector '#cooltext svg'
  # 拖曳微調位置與匯出範圍 ( layout.ls )
  mt-frame.init svg
  mt-font.of type
    .then (f) -> mt-font.apply document.querySelector(\#cooltext), f
    .catch (e) -> console.warn "[maketext] font:", e
  bkcolor = (getComputedStyle(svg).backgroundColor) or '#fff'
  Array.from(svg.querySelectorAll \feImage).map (d,i) ->
    href = d.getAttributeNS(\http://www.w3.org/1999/xlink, \href) or d.getAttribute(\href)
    if /^data:image/.exec href => return
    [w,h] = [d.getAttribute(\width), d.getAttribute(\height)].map -> (/(\d+)/.exec(it) or [0,1024]).1
    smiltool.url-to-dataurl href, w, h .then -> d.setAttributeNS \http://www.w3.org/1999/xlink, \href, it
  editor.toggle true
  Array.from(document.querySelectorAll('#cooltext text')).map ->
    mt-set-text it, (document.querySelector('#text-input').value or 'Hello World')
  editor.effects.type = type
  effect = editor.effects[type]
  # 複製 svg 原始碼的按鈕 ( effect.yaml 的 code, download.ls )
  document.querySelector(\#editor-svg-code-btn).classList.toggle \d-none, !(effects[type] and effects[type].code)
  options = document.querySelector(\#editor-custom-options)
  options.innerHTML = ''
  if effect.js and effect.js.edit =>
    colors = [v for k,v of effect.js.edit].filter(-> it.type == \color).map(-> it.default)
    for k,v of effect.js.edit =>
      node = document.querySelector("\#editor-option-sample-#{v.type}")
      if !node => continue
      node = node.cloneNode(true)
      if v.type == \color =>
        node.querySelector('label').textContent = v.name
        node.querySelector('input').setAttribute \name, k
        init-colorpicker node, k, v
        mt-pattern.decorate node, k
      else if v.type == \number =>
        node.querySelector('label').textContent = v.name
        node.querySelector('input').setAttribute \name, k, v
        init-slider node, k, v
      options.appendChild(node)
    set-palette [bkcolor] ++ colors
    for k,v of effect.js.edit =>
      editor.update k, v.default
  else
    options.innerHTML = "<div class='col-sm'><div class='empty'></div></div>"
    set-palette [bkcolor]
  for k,v of editor.config.{}cur => editor.update k, v
  # 背景透明的效果 ( effect.yaml 的 transparent, 例: font to svg ): 不用色盤的背景色, 之後選了背景色才套用
  if effects[type].transparent =>
    editor.update \background, ''
    if (n = document.querySelector '#editor input[name=background]') =>
      n.value = 'transparent'
      n.parentNode.querySelector(\.inner).style.background = ''
  # 多張圖 ( frames.ls ) 回到一張
  window.mt-frames?reset!
  stage-bg!



gallery.cur-cols = gallery.cols!
clusterize = new Clusterize do
  rows: gallery-rows!
  scrollElem: document.querySelector 'body'
  contentElem: document.querySelector '#gallery'
  rows_in_block: 10
  # 沒有項目 ( 收藏是空的 ) 時不顯示 clusterize 預設的 "No data", 由篩選列下的提示說明 ( star.ls )
  no_data_text: ''

# 捲動時: 收合的編輯列, 以及 gallery 各行的顯示 / 淡入與補上過期的項目.
# 每個 frame 最多跑一次 ( 手機上 scroll 事件很密 ), 且先量完所有行的位置再一起改樣式, 避免每行都觸發一次 layout
on-scroll = ->
  scrolltop = document.scrollingElement.scrollTop
  editor = document.querySelector('#editor')
  if scrolltop > 200 => editor.classList.add \on
  else editor.classList.remove \on
  height = window.innerHeight
  lines = Array.from(document.querySelectorAll('.gallery .line'))
  boxes = lines.map -> it.getBoundingClientRect!
  lines.map (d,i) ->
    box = boxes[i]
    if box.y + box.height < 0 or box.y > height => d.style.visibility = \hidden
    else
      d.style.visibility = \visible
      # 捲進畫面時補上過期的項目
      gallery.enqueue d
    if box.y + box.height < 0 or box.y + box.height / 3 > height =>
      d.style.opacity = 0
      d.style.transform = "scale(0.9)"
    else
      d.style.opacity = 1
      d.style.transform = "scale(1)"
      #Array.from(d.querySelectorAll 'svg').map ->
      #  it.setAttribute \viewBox, [-delta - 10, -delta - 10, 520 + delta * 2, 170 + delta * 2].join(' ')
scroll-pending = false
document.addEventListener \scroll, (->
  if scroll-pending => return
  scroll-pending := true
  requestAnimationFrame -> scroll-pending := false; on-scroll!
), {passive: true}


/*
# API Functionality
 * Export Input
   -  t: [text input]
         auto fill text input and scroll into gallery
   -  s: [font size]
         pre-set font size

 * Export events:
   - image.ready / fired when use click SVG/PNG button
     - type: ANY(image/png image/svg+xml)
     - name: [name]

 * Eventbus usage example:
   - maketext.editor.on \image.ready, -> console.log it

 DOM that is expected to be used by API user:
   editor-download-btn
     .btn[data-type=svg]
     .btn[data-type=png]

*/

window.maketext = maketext = editor: do
  input: ->
    # 首頁的輸入框是單行的; 編輯器的文字欄 ( textarea ) 保留多行
    document.querySelector('#landing input').value = it
    node = document.querySelector('#text-input')
    node.value = it
    update-text node
  evt-handler: {}
  on: (n, cb) -> @evt-handler.[][n].push cb
  fire: (n, ...v) ->
    for cb in (@evt-handler[n] or []) => cb.apply @, v
    window.postMessage {n, data: v}, \*


queries = (window.location.search or "?").substring(1)
  .split \&
  .map -> it.split \=
  .filter -> it.0
queries
  .filter(-> it.0 == \t)
  .slice(0,1)
  .map ->
    maketext.editor.input decodeURIComponent it.1
    scrollto \#top # this only works if we disable history.scrollRestoration

queries
  .filter(-> it.0 == \s and !isNaN(+it.1))
  .slice(0,1)
  .map -> $('#font-size-slider .up.irs-input input').val +it.1

# 新版 ldcolorpicker 沒有自動掃描的 init, 逐一建立 ( 設定由 input 上的 data-* 屬性讀取 )
Array.from(document.querySelectorAll 'input[data-toggle="colorpicker"]').map -> new ldcolorpicker it

# 行距與字距 ( 套用到所有效果 )
for [id, name, opt] in [
  [\line-height-slider, \lineHeight, {min: 0.6, max: 3, step: 0.05, from: 1.2}]
  [\letter-spacing-slider, \letterSpacing, {min: -0.2, max: 1, step: 0.01, from: 0}]
]
  if !(d = document.querySelector "\##id .up.irs-input input") => continue
  let name, d, opt
    editor.update name, opt.from
    $(d)
      ..val opt.from
      ..ionRangeSlider opt <<< onChange: (data) -> editor.update name, data.from

Array.from(document.querySelectorAll('#font-size-slider .up.irs-input input')).map (d,i) ->
  editor.update \fontSize, (v = (+d.value or 64))
  $(d)
    ..val v
    ..ionRangeSlider do
      onChange: (data) -> editor.update \fontSize, data.from
      max: 200

# 分享的網址 ( share.ls ): /effect/<name>/?d=... ( 或舊的 ?edit=1&... ) 以網址上的設定打開 editor
do ->
  q = {}
  for [k, v] in queries => q[decodeURIComponent k] = decodeURIComponent((v or '').replace /\+/g, ' ')
  # 效果: /effect/<name>/, 或有自己網址 ( page ) 的效果
  type = if /^\/effect\/([^\/]+)/.exec(location.pathname) => that.1
  else [k for k, v of effects when v.page == location.pathname].0
  if !((q.d or q.edit) and type and effects[type]) => return
  Promise.all [mteffect.load(type), mt-share.parse(q)]
    .then ([e, s]) ->
      if !s => return
      open-effect type, e
      mt-share.apply s, !!q.d
    .catch (e) -> console.warn "[maketext] share:", e

