# 多張圖: 以同一個效果編輯一連串的圖 ( 每張有自己的文字 / 顏色 / 字型 / 參數 / 位置 ),
# 一次下載全部 ( png 壓成 zip ), 或合成依間隔循環播放的 gif / mp4 / webm ( download.ls 的 convert.frames ).
#
# - 編輯中的永遠是 #cooltext 裡那一張, list[idx] 只在換圖 / 匯出時才記下 ( snapshot ).
# - 預覽左右的箭頭 ( 或鍵盤的 ← → ) 換圖, 最後一張右邊的 + 以目前這張複製一張加在後面.
#   按鈕放在 #cooltext 裡 ( 跟著預覽顯示 / 隱藏 ), 位置對齊匯出範圍的虛線框 ( place, layout.ls 的 refresh 之後呼叫 ).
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
        $(document.querySelector "\##{SLIDERS[k]} .up.irs-input").data(\ionRangeSlider)?update {from: +v}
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
  save: -> @list[@idx] = @snapshot!
  # 所有的圖 ( 含目前這張的最新設定 )
  all: -> @save!; @list
  # 切到第 i 張, 不記下目前這張 ( 匯出時逐張切換也用這個 )
  show: (i) ->
    @idx = i
    @render!
    @restore @list[i]
  go: (i) ->
    if i == @idx or i < 0 or i >= @list.length => return Promise.resolve!
    @save!
    @show i
  # 複製目前這張, 加在後面並切過去 ( 設定相同, 不需要 restore )
  add: ->
    @save!
    s = @list[@idx]
    @list.splice @idx + 1, 0, ({} <<< s <<< cur: ({} <<< s.cur), offset: ({} <<< s.offset))
    @idx++
    @render!
    mt-track \frame_add, {effect: editor.effects.type, count: @list.length}
  remove: ->
    if @list.length < 2 => return
    @list.splice @idx, 1
    @show Math.min(@idx, @list.length - 1)
  reset: ->
    @list = [null]
    @idx = 0
    @render!
  # 預覽上的按鈕與下方的匯出欄 ( 兩張以上才出現 )
  render: ->
    if !(cooltext = document.querySelector \#cooltext) => return
    if !@root =>
      @root = document.createElement \div
      @root.className = \mt-frames
      @root.innerHTML = '''
      <div class="mt-frames-btn mt-frames-prev" title="previous frame ( &#8592; )">&#8249;</div>
      <div class="mt-frames-btn mt-frames-next"></div>
      <div class="mt-frames-bar"><span class="mt-frames-dots"></span><span class="mt-frames-del" title="delete this frame">&times;</span></div>
      '''
      @root.addEventListener \click, (e) ~>
        if e.target.closest \.mt-frames-prev => @go @idx - 1
        else if e.target.closest \.mt-frames-next => (if @idx < @list.length - 1 => @go @idx + 1 else @add!)
        else if e.target.closest \.mt-frames-del => @remove!
        else if (n = e.target.closest \.mt-frames-dot) => @go +n.dataset.i
    # open-effect 會換掉 #cooltext 的內容
    if @root.parentNode != cooltext => cooltext.appendChild @root
    [n, last] = [@list.length, @idx == @list.length - 1]
    @root.classList.toggle \multi, n > 1
    @root.querySelector(\.mt-frames-prev).classList.toggle \d-none, @idx == 0
    next = @root.querySelector \.mt-frames-next
    next.classList.toggle \add, last
    next.innerHTML = if last => '+' else '&#8250;'
    next.title = if last => 'add a frame: copy this one, then edit it. download all frames as a GIF / MP4' else 'next frame ( → )'
    @root.querySelector(\.mt-frames-dots).innerHTML = [0 til n]
      .map (i) ~> """<span class="mt-frames-dot#{if i == @idx => ' active' else ''}" data-i="#i">#{i + 1}</span>"""
      .join ''
    if (box = document.querySelector \#editor-frames-export) =>
      # .inline-block 蓋過 d-none, 用 style
      box.style.display = if n < 2 => \none else ''
      box.querySelector(\.mt-frames-count).textContent = n
    @place!
  # 箭頭在虛線框 ( 匯出範圍 ) 的左右, 頁碼在下方
  place: ->
    if !(@root and (cooltext = @root.parentNode)) => return
    box = cooltext.getBoundingClientRect!
    r = if (crop = cooltext.querySelector \.mt-crop) => crop.getBoundingClientRect! else null
    if !(r and r.width) => r = {left: box.left + box.width / 2 - 150, right: box.left + box.width / 2 + 150, top: box.top, bottom: box.bottom}
    [x1, x2, y1, y2] = [r.left - box.left, r.right - box.left, r.top - box.top, r.bottom - box.top]
    cy = "#{Math.round((y1 + y2) / 2)}px"
    @root.querySelector(\.mt-frames-prev).style <<< left: "#{Math.round Math.max(4, x1 - 52)}px", top: cy
    @root.querySelector(\.mt-frames-next).style <<< left: "#{Math.round Math.min(box.width - 48, x2 + 8)}px", top: cy
    # 頁碼不要蓋到下方的匯出設定 ( 固定尺寸的範圍可能比預覽高 )
    bottom = if (f = document.querySelector '#editor .footer') => f.getBoundingClientRect!top - box.top - 32 else box.height
    @root.querySelector(\.mt-frames-bar).style <<< left: "#{Math.round((x1 + x2) / 2)}px", top: "#{Math.round Math.min(y2 + 8, bottom)}px"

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

# 每張的時間 ( 匯出設定, 記在 layout.ls 的 mt-frame.opt )
<- document.addEventListener \DOMContentLoaded, _
if (n = document.querySelector \#frames-interval) =>
  if n.querySelector "option[value=\"#{mt-frame.opt.interval}\"]" => n.value = "#{mt-frame.opt.interval}"
  n.addEventListener \change, -> mt-frame.set-opt \interval, +n.value
