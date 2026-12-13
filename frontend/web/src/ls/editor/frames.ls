# 多張圖: 以同一個效果編輯一連串的圖 ( 每張有自己的文字 / 顏色 / 字型 / 參數 / 位置 ),
# 一次下載全部 ( png 壓成 zip ), 或合成依間隔循環播放的 gif / mp4 / webm ( download.ls 的 convert.frames ).
#
# - 編輯中的永遠是 #cooltext 裡那一張, list[idx] 只在換圖 / 匯出時才記下 ( snapshot ).
# - 版面同 Finder / 相片的圖庫模式: 上面是編輯中的大圖, 虛線框下方一列所有圖的縮圖 ( 目前這張加框 ), 點縮圖切換,
#   最後的 + 以目前這張複製一張加在後面. 縮圖列不動, 換圖時只有大圖淡入並往那個方向稍微滑動.
#   大圖左右的箭頭 ( 或鍵盤的 ← → ) 也能換圖. 這些都放在 #cooltext 裡 ( 跟著預覽顯示 / 隱藏 ),
#   位置對齊匯出範圍的虛線框 ( place, layout.ls 的 refresh 之後呼叫 ).
# - 縮圖以匯出的 svg ( 文字已轉成 path ) 產生 ( capture ): 離開那一張時, 以及編輯中停下來一陣子之後.
# - 下載選單的「All N frames」( src/pug/modules/mt/editor.pug ): 動態格式先問每張的時間 ( #frames-panel ), 再交給 download.ls 的 convert.frames
# - 匯出設定 ( padding / 尺寸 / 倍率 / 間隔 ) 是共用的. 打開效果時 ( index.ls 的 open-effect ) 回到一張.
SLIDERS = fontSize: \font-size-slider, lineHeight: \line-height-slider, letterSpacing: \letter-spacing-slider

window.mt-frames = frames = do
  list: [null]
  idx: 0
  # 目前這張的設定
  snapshot: ->
    cur = editor.config.cur
    e = editor.effects[editor.effects.type]
    keys = <[fontSize lineHeight letterSpacing background]> ++ [k for k of ((e and e.js and e.js.edit) or {})]
    text: document.querySelector(\#text-input).value
    cur: {[k, cur[k]] for k in keys when cur[k]?}
    font: mt-font.override
    pattern: mt-pattern.cur
    offset: {} <<< mt-frame.offset
  # 把設定套回 editor ( 欄位也一起更新 ). 字型套用好之後才 resolve, 匯出時畫的才是這張的字型
  restore: (s) ->
    maketext.editor.input s.text
    for k, v of s.cur
      if k == \background and !v =>
        # 背景透明的效果 ( 例: font to svg )
        editor.update k, ''
        if (n = document.querySelector '#editor input[name=background]') => n.parentNode.querySelector(\.inner).style.background = ''
      else if k == \background => mt-share.set-color k, v
      else if SLIDERS[k] =>
        $(document.querySelector "\##{SLIDERS[k]} .up.irs-input input").data(\ionRangeSlider)?update {from: +v}
        editor.update k, +v
      else mt-share.set-param k, v
    if s.font != mt-font.override => mt-font.set-override s.font
    if s.pattern != mt-pattern.cur => mt-pattern.set s.pattern, true
    mt-frame.offset = {} <<< s.offset
    mt-frame.apply!
    mt-font.of(editor.effects.type)
      .then (f) -> mt-font.apply document.querySelector(\#cooltext), f
      .catch -> null
      .then -> if document.fonts => document.fonts.ready
      .then -> new Promise (res) -> requestAnimationFrame -> requestAnimationFrame res
  # 同一個物件更新 ( 縮圖以物件對應, 見 render )
  save: -> @list[@idx] = (@list[@idx] or {}) <<< @snapshot!
  # s 的縮圖 ( s.thumb ). 匯出用的 svg 會在字型載入後才把文字轉成 path, 用的是當下的字型,
  # 因此換到別張 ( go ) 前要等它完成 ( @_cap )
  # convert.prepare 在呼叫的當下就複製大圖 ( 之後才非同步轉換 ), 所以要立即呼叫, 不能排在前一個之後
  capture: (s) ->
    p = convert.prepare!
      .then ({svg, width, height}) ->
        svg.remove!
        smiltool.svg-to-dataurl(svg.outerHTML).then (url) -> s <<< thumb: url, ratio: width / height
      .catch (e) -> console.warn "[maketext] frame thumb:", e
    @_cap = Promise.all([@_cap, p])
    p.then ~> @render-strip!
  # 編輯中停下來 1 秒後更新目前這張的縮圖 ( layout.ls 的 refresh 之後呼叫 )
  touch: ->
    clearTimeout @_touch
    if @list.length < 2 or @busy => return
    @_touch = setTimeout (~> if !@busy => @capture @save!), 1000
  # 所有的圖 ( 含目前這張的最新設定 )
  all: -> @save!; @list
  # 切到第 i 張, 不記下目前這張 ( 匯出時逐張切換也用這個 )
  show: (i) ->
    @idx = i
    @render!
    @restore @list[i]
  # 換圖時蓋在大圖上的定格畫面: 複製目前的 svg ( id 改名, 濾鏡 / 漸層才不會跟著新設定改變 ), 底下換好設定再淡出.
  # 改文字 / 字型的選擇器排除它 ( svg:not(.mt-frames-ghost), index.ls 的 update-text, font.ls 的 apply ).
  # 不直接把大圖藏起來: 那段時間會露出後面的頁面 ( 白色 ), 效果有自己的背景 ( 例: 雲朵的藍色漸層 ) 時會閃一下
  freeze: ->
    if !(svg = document.querySelector '#cooltext svg') => return null
    d = document.createElement \div
    d.innerHTML = svg.outerHTML.replace /(id="|#)editing-/g, '$1frz-editing-'
    ghost = d.firstChild
    ghost.classList.add \mt-frames-ghost
    ghost.style <<< position: \absolute, left: 0, top: 0, width: '100%', height: "#{svg.getBoundingClientRect!height}px", pointerEvents: \none
    svg.parentNode.insertBefore ghost, svg.nextSibling
    ghost
  # 大圖的進場: 定格畫面淡出, 新的大圖從 dir ( 1: 右邊, -1: 左邊 ) 稍微滑進來
  enter: (dir, ghost) ->
    if !(svg = document.querySelector '#cooltext svg') =>
      if ghost => ghost.remove!
      return Promise.resolve!
    @animating = true
    opt = {duration: 260, easing: 'ease-out'}
    a = svg.animate [{transform: "translateX(#{dir * 4}%)"}, {transform: 'none'}], opt
    if ghost => ghost.animate [{opacity: 1}, {opacity: 0}], opt
    a.finished.catch(->).then ~>
      if ghost => ghost.remove!
      @animating = false
      @place!
  # 換到第 i 張: 套好設定 ( 含字型 ) 之後再進場, 換設定的過程被定格畫面蓋住
  slide: (i, dir) ->
    ghost = @freeze!
    @show(i).then ~> @enter dir, ghost
  go: (i) ->
    if @busy or i == @idx or i < 0 or i >= @list.length => return Promise.resolve!
    @busy = true
    clearTimeout @_touch
    @capture @save!
    @_cap
      .then ~> @slide i, (if i > @idx => 1 else -1)
      .finally ~> @busy = false
  # 複製目前這張, 加在後面並切過去 ( 設定相同, 不需要 restore ). 兩張的縮圖都照當下的畫面
  add: ->
    if @busy => return
    s = @save!
    t = {} <<< s <<< cur: ({} <<< s.cur), offset: ({} <<< s.offset)
    @list.splice @idx + 1, 0, t
    @idx++
    @capture s
    @_cap.then -> t <<< s{thumb, ratio}
    @render!
    @enter 1, @freeze!
    mt-track \frame_add, {effect: editor.effects.type, count: @list.length}
  remove: (i = @idx) ->
    if @busy or @list.length < 2 => return
    @save!
    @list.splice i, 1
    if i < @idx => @idx--; return @render!
    if i > @idx => return @render!
    j = Math.min(i, @list.length - 1)
    @slide j, (if j < i => -1 else 1)
  reset: ->
    @list = [null]
    @idx = 0
    @render!
  # 下載選單的「All N frames」: zip 直接產生, 動態格式先問每張的時間
  export: (format) ->
    if format == \zip => return convert.frames \zip
    if !(root = @panel) => return convert.frames format
    @_format = format
    root.querySelector(\.mt-frames-go).textContent = "Create #{FORMATS[format] or format.toUpperCase!}"
    @sync-interval!
    @_ldcv = @_ldcv or new ldcover root: root
    @_ldcv.toggle true
  sync-interval: ->
    if !(root = @panel) => return
    ms = +mt-frame.opt.interval or 1000
    Array.from(root.querySelectorAll '[data-ms]').map -> it.classList.toggle \active, +it.dataset.ms == ms
    root.querySelector(\.mt-frames-total).textContent = "#{Math.round(ms * @list.length / 100) / 10}s"
    root.querySelector(\.mt-frames-count).textContent = @list.length
  # 預覽上的箭頭與縮圖列, 下載選單裡的「All N frames」( 兩張以上才出現 )
  render: ->
    if !(cooltext = document.querySelector \#cooltext) => return
    if !@root =>
      @root = document.createElement \div
      @root.className = \mt-frames
      @root.innerHTML = '''
      <div class="mt-frames-btn mt-frames-prev" title="previous frame ( &#8592; )">&#8249;</div>
      <div class="mt-frames-btn mt-frames-next" title="next frame ( &#8594; )">&#8250;</div>
      <div class="mt-frames-strip"><div class="mt-frames-list"></div><div class="mt-frames-add" title="add a frame: copy this one, then edit it. download all frames as a GIF / MP4">+</div></div>
      '''
      @root.addEventListener \click, (e) ~>
        if e.target.closest \.mt-frames-prev => @go @idx - 1
        else if e.target.closest \.mt-frames-next => @go @idx + 1
        else if e.target.closest \.mt-frames-add => @add!
        else if (n = e.target.closest \.mt-frames-item) =>
          if e.target.closest \.mt-frames-del => @remove +n.dataset.i else @go +n.dataset.i
    # open-effect 會換掉 #cooltext 的內容
    if @root.parentNode != cooltext => cooltext.appendChild @root
    n = @list.length
    @root.classList.toggle \multi, n > 1
    @root.querySelector(\.mt-frames-prev).classList.toggle \d-none, @idx == 0
    @root.querySelector(\.mt-frames-next).classList.toggle \d-none, @idx >= n - 1
    @render-strip!
    for menu in Array.from(document.querySelectorAll '#editor-download-btn .mt-frames-menu') =>
      menu.style.display = if n < 2 => \none else ''
      if (c = menu.querySelector \.mt-frames-count) => c.textContent = n
      if (c = menu.querySelector \.mt-frames-cur) => c.textContent = "#{@idx + 1} of #n"
    if (t = document.querySelector '#editor-download-btn .dropdown-toggle') =>
      t.classList.toggle \mt-has-frames, n > 1
      t.dataset.frames = n
    @place!
  # 縮圖列: 每張一格 ( 號碼, 縮圖, 滑過時的刪除 ), 只有一張時只顯示 +
  render-strip: ->
    if !(@root and list = @root.querySelector \.mt-frames-list) => return
    n = @list.length
    items = Array.from list.children
    while items.length > (if n > 1 => n else 0) => items.pop!remove!
    if n < 2 => return
    for s, i in @list
      if !(d = items[i]) =>
        d = document.createElement \div
        d.className = \mt-frames-item
        d.innerHTML = '<img alt=""><span class="mt-frames-no"></span><span class="mt-frames-del" title="delete this frame">&times;</span>'
        list.appendChild d
        items.push d
      d.dataset.i = i
      d.classList.toggle \active, i == @idx
      d.querySelector(\.mt-frames-no).textContent = i + 1
      img = d.querySelector \img
      if s and s.thumb => (if img.getAttribute(\src) != s.thumb => img.src = s.thumb) else img.removeAttribute \src
      d.style.width = "#{Math.round Math.max(40, Math.min(160, 44 * ((s and s.ratio) or 2)))}px"
    # 目前這張捲進看得到的範圍
    if (a = list.children[@idx]) =>
      strip = @root.querySelector \.mt-frames-strip
      if a.offsetLeft < strip.scrollLeft or a.offsetLeft + a.offsetWidth > strip.scrollLeft + strip.clientWidth =>
        strip.scrollLeft = a.offsetLeft - strip.clientWidth / 2 + a.offsetWidth / 2
  # 箭頭在虛線框 ( 匯出範圍 ) 的左右, 縮圖列在下方 ( 不蓋到下方的匯出設定 )
  place: ->
    if @animating or !(@root and (cooltext = @root.parentNode)) => return
    box = cooltext.getBoundingClientRect!
    r = if (crop = cooltext.querySelector \.mt-crop) => crop.getBoundingClientRect! else null
    if !(r and r.width) => r = {left: box.left + box.width / 2 - 150, right: box.left + box.width / 2 + 150, top: box.top, bottom: box.bottom}
    [x1, x2, y1, y2] = [r.left - box.left, r.right - box.left, r.top - box.top, r.bottom - box.top]
    cy = "#{Math.round((y1 + y2) / 2)}px"
    @root.querySelector(\.mt-frames-prev).style <<< left: "#{Math.round Math.max(4, x1 - 52)}px", top: cy
    @root.querySelector(\.mt-frames-next).style <<< left: "#{Math.round Math.min(box.width - 48, x2 + 8)}px", top: cy
    strip = @root.querySelector \.mt-frames-strip
    bottom = if (f = document.querySelector '#editor .footer') => f.getBoundingClientRect!top - box.top - strip.offsetHeight - 8 else box.height
    strip.style <<< left: "#{Math.round box.width / 2}px", top: "#{Math.round Math.min(y2 + 12, bottom)}px", maxWidth: "#{Math.round box.width - 32}px"

FORMATS = gif: \GIF, webp: \WebP, mp4: \MP4, webm: \WebM

window.addEventListener \resize, -> frames.place!

# 鍵盤的 ← → 換圖 ( 不在輸入欄位裡時 )
document.addEventListener \keydown, (e) ->
  if !(document.body.classList.contains(\editing) and frames.list.length > 1) => return
  if e.altKey or e.ctrlKey or e.metaKey or e.shiftKey => return
  if (t = e.target) and (t.isContentEditable or t.closest 'input, textarea, select, .modal.show, .ldcv.active') => return
  if e.key == \ArrowLeft => frames.go frames.idx - 1
  else if e.key == \ArrowRight => frames.go frames.idx + 1
  else return
  e.preventDefault!

# 每張的時間 ( #frames-panel, 記在 layout.ls 的 mt-frame.opt ). ldcover 關閉時會把根節點移出 DOM, 載入時記下
<- document.addEventListener \DOMContentLoaded, _
if !(root = frames.panel = document.querySelector \#frames-panel) => return
root.addEventListener \click, (e) ->
  if (n = e.target.closest '[data-ms]') =>
    mt-frame.set-opt \interval, +n.dataset.ms
    frames.sync-interval!
  else if e.target.closest \.mt-frames-go =>
    frames._ldcv.toggle false
    convert.frames frames._format
