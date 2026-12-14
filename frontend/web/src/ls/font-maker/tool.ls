# Font Maker 效果頁 ( /font-maker/<slug>/, 版面 src/pug/modules/mt/font-maker-tool.pug ): 選字型與字重, 調整效果參數,
# 即時預覽, 產生並下載改造後的字型檔 ( .ttf, 由 @xlfont/craft 寫回原字型檔 ). 效果與產生字型在 core.ls ( window.font-maker ), 全部在瀏覽器裡執行.
#
# 字型以站上的字型選擇器 ( @xlfont/choose ) 選, 字重另外選; 字型資料 ( 字重 / 授權 / 是否中文 ) 來自 /js/fonts/meta.json.
# 字型由 xfl ( @xlfont/load ) 從 xlfont 載入, 以 getotf 取得 opentype.js 的字型物件.
# 分割的字型 ( xl, 中文字型 ) 只載入需要的字, 所以只能做「預覽文字」; 其它字型預設做整套, 字很多的 ( LARGE 以上 ) 預設只做常用字.
# 效果參數預設依字型的筆畫粗細換算 ( core.ls 的 adapt, 可以關掉 ): 滑桿顯示的是用戶設的值, 實際用的是換算後的
# 只顯示靜態的參數: loop ( 相位 ) 與 anim ( 動畫用 ) 參數保持預設值, 見 core.ls. 滑桿用 ldslider

do ->
  root = document.getElementById \fm
  $ = (s) -> root.querySelector s
  fm = window.font-maker
  XFL-BASE = 'https://xlfont.maketext.io'
  LINKS = "#XFL-BASE/links/"
  ASCII = [String.fromCharCode(i) for i from 32 til 127].join('')
  key = root.dataset.effect
  effect = fm.effects[key]
  params = fm.defaults key
  fm.init!

  st = {font: null, style: null, otf: null, xl: false, xfl: null, k: 1, count: 0, per: 0}
  # 效果預設字型的筆畫粗細 ( build-font-maker.ls 量的 ), 依筆畫粗細調整的開關
  ref-sw = +root.dataset.sw or null
  adapt-on = true
  # 實際用的參數
  eff = -> if adapt-on => fm.adapt(key, params, st.k) else params

  sel-weight = $ '[name=weight]'
  btn-italic = $ '.fm-italic'
  input = $ '[name=text]'
  # 字元範圍 ( drop-up 選單 ): full 整套 / common 常用字 / text 只含預覽文字. 分割的字型 ( xl ) 只能 text, 其它選項由 css 藏起來
  # 字數超過 LARGE 的字型 ( 例: 含希臘 / 西里爾字母的 Bungee 有一千多字 ) 整套要做很久, 預設 common, 選 full 時提示大約的時間
  LARGE = 600
  COMMON = [i for i from 0x20 til 0x7f] ++ [i for i from 0xa0 til 0x180] ++ [i for i from 0x2010 til 0x2028] ++ [i for i from 0x2030 til 0x203b] ++ [0x20ac, 0x2122]
  charset = value: \full
  set-charset = (v, user) ->
    if user and v == \full and st.count > LARGE
      t = if st.per => " ( about #{Math.max 1, Math.round(st.count * st.per / 1000)}s )" else ''
      say "Whole font: #{st.count.toLocaleString!} characters, takes longer to make#t."
    charset.value = v
    $('.fm-charset-name').textContent = $(".fm-charset [data-value=#v]").textContent.replace(/ \(.*/, '')
    for n in root.querySelectorAll('.fm-charset .dropdown-item') => n.classList.toggle \active, n.dataset.value == v
  root.querySelectorAll('.fm-charset .dropdown-item').forEach (n) ->
    n.addEventListener \click, (e) -> e.preventDefault!; set-charset n.dataset.value, true
  # 授權: meta.json 的代碼 -> 名稱與授權全文
  LICENSES =
    OFL: ['SIL Open Font License 1.1', 'https://openfontlicense.org/open-font-license-official-text/']
    APACHE2: ['Apache License 2.0', 'https://www.apache.org/licenses/LICENSE-2.0']
    UFL: ['Ubuntu Font Licence 1.0', 'https://ubuntu.com/legal/font-licence']
  preview = $ '.fm-preview'
  status = $ '.fm-status'
  say = (s) -> status.textContent = s
  loading = (v) -> root.classList.toggle \fm-loading, v

  # ---- 字型 ----

  fonts = {}  # 名稱 -> meta.json 的字型資料
  style-name = (s) -> s.weight + (if s.style == \italic => ' italic' else '')
  # 只列可以修改的授權 ( 目前全部是 OFL / Apache 2.0 )
  fonts-ready = ld$.fetch '/js/fonts/meta.json', {method: \GET}, {type: \json}
    .then (meta) ->
      for k, v of meta when v.license in <[OFL APACHE2 UFL]> => fonts[v.name] = v
      fonts

  # 開啟一個字型的某個字重 ( xfl 物件; 分割的字型是目錄, 其它是 ttf )
  font-url = (f, s) -> LINKS + encodeURI("#{f.name}/#{s.style}/#{s.weight}") + (if s.xl => '' else '.ttf')
  open-font = (f, s) -> xfl.load {path: font-url(f, s), name: "fm-#{f.slug}-#{s.style}-#{s.weight}"}
  # 取得包含 text 的字型物件 ( 分割的字型要先 sync )
  otf-of = (x, xl, text) -> (if xl => x.sync(text) else Promise.resolve!).then -> x.getotf!
  pick-style = (f, want) ->
    f.styles.find(-> it.style == \normal and it.weight == want) or
    f.styles.find(-> it.style == \normal and it.weight == \400) or f.styles.0

  # 字重選單. want: 想要的字重 ( 沒有就用 normal 400 或第一個 )
  # 字重選單 ( 不重複的字重 ) 與斜體開關. want: 想要的字重 ( 沒有就用 normal 400 或第一個 ), 斜體盡量保持
  italic = false
  find-style = (f, w, ita) -> f.styles.find -> it.weight == w and (it.style == \italic) == ita
  sync-italic = (f) ->
    has = !!find-style(f, sel-weight.value, true)
    if !has => italic := false
    btn-italic.disabled = !has
    btn-italic.classList.toggle \active, italic
    btn-italic.setAttribute \aria-pressed, '' + italic
  set-font = (f, want) ->
    weights = Array.from(new Set(f.styles.map (.weight))).sort (a, b) -> a - b
    sel-weight.innerHTML = weights.map(-> "<option value='#it'>#it</option>").join('')
    sel-weight.value = (pick-style f, want).weight
    root.classList.toggle \fm-one-weight, weights.length < 2
    root.classList.toggle \fm-no-italic, !f.styles.some(-> it.style == \italic)
    sync-italic f
    $('.fm-font-name').textContent = f.local or f.name
    load-font f

  load-font = (f) ->
    s = find-style(f, sel-weight.value, italic) or find-style(f, sel-weight.value, false) or f.styles.0
    xl = !!s.xl
    loading true
    say "Loading #{f.local or f.name} ..."
    st <<< {font: f, style: s, otf: null, xl, xfl: null, k: 1, count: 0, measured: false}
    $('.fm-charset-count').textContent = ''
    root.classList.toggle \fm-is-xl, xl
    set-charset(if xl => \text else \full)
    lic = $ '.fm-license'
    [lic.textContent, lic.href] = LICENSES[f.license] or [f.license, '']
    lic.title = "#{f.local or f.name} is licensed under the #{lic.textContent}"
    if !input.dataset.edited => input.value = if f.zh => '你好 ANY TEXT' else 'ANY TEXT ANY PLACE'
    open-font f, s
      .then (x) ->
        if st.font != f or st.style != s => return
        st.xfl = x
        render!
      .catch (e) -> console.warn e; loading false; say "Failed to load this font. Please try another one."

  # 預設是效果指定的字型 ( 與首頁卡片一致 )
  fonts-ready.then ->
    italic := root.dataset.style == \italic
    set-font (fonts[root.dataset.showcase] or (for k, v of fonts => v).0), root.dataset.weight

  sel-weight.addEventListener \change, -> if st.font => sync-italic st.font; load-font st.font
  btn-italic.addEventListener \click, ->
    if !st.font => return
    italic := !italic
    sync-italic st.font
    load-font st.font

  # 字型選擇器: 第一次打開時建立 ( 同編輯器的 src/ls/editor/font.ls ). 收起時用 visibility, xfc 需要有尺寸的容器
  chooser = null
  get-chooser = ->
    if chooser => return chooser
    overlay = document.createElement \div
    overlay.className = 'mt-xfc-overlay mt-xfc-hidden'
    overlay.innerHTML = document.getElementById(\fm-xfc-tpl).innerHTML
    document.body.appendChild overlay
    hide = -> overlay.classList.add \mt-xfc-hidden
    overlay.addEventListener \mousedown, (e) -> if e.target == overlay => hide!
    chooser := {overlay, hide, xfc: new xfc do
      root: overlay.querySelector(\.xfc), meta: "#XFL-BASE/meta", links: LINKS.replace(/\/$/, ''), init-render: false
    }
    # 選了字型 ( 取消時是 null ): xfc 載入的是第一個字重, 這裡依 meta.json 另外載入選的字重 ( 盡量保持目前的字重 )
    chooser.xfc.on \choose, (font) ->
      hide!
      if !font => return
      if !(f = fonts[font.name]) => return say "#{font.name} can't be used here. Please choose another font."
      set-font f, st.style?.weight or \400
    # 只列 meta.json 裡的字型 ( 授權允許修改 )
    chooser.rendered = Promise.all [chooser.xfc.init!, fonts-ready]
      .then ->
        chooser.xfc.meta.family = chooser.xfc.meta.family.filter -> fonts[it.n]
        chooser.xfc.render!
    chooser.rendered.catch (e) -> console.warn "[font-maker] font chooser:", e
    chooser
  $('.fm-font-btn').addEventListener \click, -> get-chooser!overlay.classList.remove \mt-xfc-hidden
  setTimeout (-> get-chooser!), 2500

  # ---- 預覽: 只轉換預覽文字, 直接畫成 svg ( 不經過字型檔 ) ----

  # 多行時每行置中, 行距為字型的 ascender - descender
  to-svg = (otf, text, p, label) ->
    upm = otf.unitsPerEm
    h = otf.ascender - otf.descender
    cache = {}
    # 先排好每一行 ( 字形與 x ), 知道最寬的一行後再置中輸出
    lines = (text or ' ').split(/\r?\n/).map (line) ->
      x = 0
      gs = []
      for ch in Array.from(line)
        # 分割字型偶爾有 cmap 有、字形檔卻沒有的字 ( 例: jf-openhuninn 的「串」), 讀取會丟出例外: 當作沒有這個字
        g = try
          h0 = otf.charToGlyph ch
          if h0.path => h0 else null  # 沒有字形的字讀 path 時丟出例外
        catch => null
        code = ch.codePointAt 0
        if !g or !g.index and code != 32 => x += upm / 2; continue
        gs.push [(cache[code] or (cache[code] = fm.glyph g, code, upm, key, p)), x]
        x += g.advanceWidth
      {gs, w: x}
    w = Math.max 1, ...lines.map(-> it.w)
    d = []
    for l, i in lines => for [ng, x] in l.gs => d.push ng.getPath(x + (w - l.w) / 2, otf.ascender + i * h, upm).toPathData(1)
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 #w #{h * lines.length}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="#label"><path fill="currentColor" d="#{d.join(' ')}"/></svg>"""

  # 換字型後第一次預覽時: 量筆畫粗細 ( 分割字型多載入幾個量粗細用的字 ), 算字數決定預設的字元範圍
  WEIGHT-TEXT = 'nolHE'
  measure = (otf) ->
    st.measured = true
    st.k = fm.ratio fm.weight(otf), ref-sw
    $('.fm-adapt').title = "Scale line widths, gaps and grid to this font's stroke weight ( #{st.k.toFixed 2} x the default font )"
    if st.xl => return
    seen = {}
    for i from 0 til otf.glyphs.length => for u in (otf.glyphs.get(i).unicodes or []) => seen[u] = 1
    st.count = Object.keys(seen).length
    $('.fm-charset-count').textContent = " ( #{st.count.toLocaleString!} characters )"
    set-charset(if st.count > LARGE => \common else \full)
  render-id = 0
  render = ->
    if !st.xfl => return
    id = ++render-id
    Promise.all [fm.init!, otf-of(st.xfl, st.xl, (input.value or ' ') + WEIGHT-TEXT)]
      .then ([_, otf]) ->
        if id != render-id => return
        st.otf = otf
        if !st.measured => measure otf
        draw!
        loading false
      .catch (e) -> console.warn e; loading false; say "Preview failed: #{e.message or e}"

  # 預覽的字級 ( px, 一個 em 的高度 ). svg 依字級算出實際的寬高.
  # 使用者還沒調過時 ( auto ) 自動配合預覽區的寬度 ( 最大 160px ), 調過之後固定, 太寬就左右捲動
  stage = $ '.fm-stage'
  [SIZE-MIN, SIZE-MAX, SIZE-AUTO] = [24, 320, 160]
  size = SIZE-AUTO
  auto = true
  size-slider = new ldslider {root: $('.fm-field-size .ldrs'), min: SIZE-MIN, max: SIZE-MAX, step: 1, from: size, unit: 'px'}
  fit = ->
    if !(svg = stage.querySelector 'svg') or !st.otf => return
    [_, _, w, h] = svg.getAttribute(\viewBox).split(' ').map(-> +it)
    upm = st.otf.unitsPerEm
    if auto
      size := Math.max SIZE-MIN, Math.min(SIZE-AUTO, Math.floor((stage.clientWidth - 48) * upm / w))
      size-slider.set size
    k = size / upm
    svg.style <<< {width: "#{w * k}px", height: "#{h * k}px"}
  size-slider.on \change, -> if it != size => auto := false; size := it; fit!
  window.addEventListener \resize, -> if auto => fit!

  draw = ->
    t0 = performance.now!
    stage.innerHTML = to-svg(st.otf, input.value, eff!, 'preview')
    # 每個字大約花的時間 ( 預估整套字型要多久 )
    if (n = Array.from(input.value).filter(-> !/\s/.test it).length) => st.per = (performance.now! - t0) / n
    fit!
    say "#{st.font.local or st.font.name} #{style-name st.style} · #{effect.name}"

  debounced-render = do ->
    h = null
    -> clearTimeout h; h := setTimeout render, 120

  # 預覽文字: 平常只顯示第一行, 點了才展開成多行的輸入框 ( css 的 :focus ). 有多行時在右邊標出行數
  lines-tag = $ '.fm-text-lines'
  show-lines = ->
    n = input.value.split(/\n/).length
    lines-tag.textContent = if n > 1 => "#n lines" else ''
  input.addEventListener \input, -> input.dataset.edited = 1; show-lines!; debounced-render!
  input.addEventListener \keydown, -> if it.key == \Escape => input.blur!
  input.addEventListener \blur, -> input.scrollTop = 0; input.scrollLeft = 0

  # ---- 參數 ( ldslider ) ----

  params-box = $ '.fm-params'
  sliders = []
  for let n, v of effect.params when !(v.loop or v.anim)
    row = document.createElement \div
    row.className = \fm-param
    row.innerHTML = "<small>#{v.name}</small><div class='ldrs tone'></div>"
    params-box.appendChild row
    s = new ldslider {root: row.querySelector(\.ldrs), min: v.min, max: v.max, step: v.step, from: params[n], unit: v.unit or ''}
    sliders.push {n, s}
    s.on \change, ->
      if params[n] == it => return
      params[n] = it
      debounced-render!
  reset-btn = document.createElement \button
  reset-btn.type = \button
  reset-btn.className = 'btn btn-sm btn-link fm-reset'
  reset-btn.innerHTML = '<i class="fa fa-undo"></i> Reset'
  reset-btn.addEventListener \click, ->
    d = fm.defaults key
    for {n, s} in sliders => s.set d[n]; params[n] = d[n]
    render!
  # 依筆畫粗細調整的開關, 跟 Reset 放在同一格
  side = document.createElement \div
  side.className = \fm-side
  side.innerHTML = '<label class="fm-adapt"><input type="checkbox" checked> Fit stroke weight</label>'
  side.querySelector(\input).addEventListener \change, -> adapt-on := it.target.checked; render!
  side.appendChild reset-btn
  params-box.appendChild side
  # 參數列依滑桿個數平分寬度 ( font-maker.styl 的 .fm-params ), 至少分 3 欄, 免得一兩個滑桿拉得太長
  params-box.style.setProperty \--n, Math.max(sliders.length, 3)

  # ---- 產生字型檔 ----

  save = (buf, name) ->
    a = document.createElement \a
    a.href = url = URL.createObjectURL new Blob([buf], {type: \font/ttf})
    a.download = name
    document.body.appendChild a
    a.click!
    a.remove!
    setTimeout (-> URL.revokeObjectURL url), 10000

  # 要放進字型的字 ( null: 整套 ), 與寫進字型的來源名稱. 字型名稱由這些與效果參數算出 ( core.ls 的 family )
  cur-codes = ->
    if charset.value == \full and !st.xl => return null
    text = Array.from(input.value.replace(/[\r\n]/g, '') + ASCII).map -> it.codePointAt 0
    Array.from new Set(if charset.value == \common and !st.xl => COMMON ++ text else text)
  source-name = -> "#{st.font.name} #{style-name st.style}"

  # 授權說明: 打開時填入目前的字型 / 授權 / 會產生的字型名稱
  $('.fm-license-btn').addEventListener \click, ->
    if !st.font => return
    m = document.getElementById \fm-license-modal
    [name, href] = LICENSES[st.font.license] or [st.font.license, '']
    m.querySelector('.fm-lic-font').textContent = "#{st.font.local or st.font.name} #{style-name st.style}"
    m.querySelector('.fm-lic-license') <<< {textContent: name, href}
    m.querySelector('.fm-lic-family').textContent = fm.family {source: source-name!, key, params: eff!, codes: cur-codes!}

  busy = false
  $('.fm-download').addEventListener \click, ->
    if busy or !st.xfl => return
    busy := true
    root.classList.add \fm-busy
    text = input.value
    t0 = performance.now!
    f = st.font
    # 不分割的字型: 用原本的字型檔 ( 瀏覽器已快取 ), 只換掉外框, 字距與連字保留. 分割的字型 ( 中文等 ) 用合併的 opentype.js 字型
    src = if st.xl => otf-of(st.xfl, st.xl, text + ASCII).then((otf) -> {otf})
    else fetch(font-url f, st.style).then((r) -> if r.ok => r.array-buffer! else Promise.reject new Error("can't load the font ( #{r.status} )")).then (buf) -> {buf}
    src
      .then (o) ->
        fm.build o <<< do
          key: key, params: eff!, codes: cur-codes!
          source: source-name!, license: f.license
          progress: (i, n) -> say "Making your font ... #{i} / #{n}"
      .then (ret) ->
        buf = ret.buffer
        fam = ret.family
        save buf, fam.replace(/\s+/g, '') + '.ttf'
        if window.gtag => gtag \event, \download, {format: \ttf, from: \font_maker, effect: key, font: f.name}
        if ret.errors.length => console.warn "[font-maker] #{ret.errors.length} glyphs left empty:", ret.errors.slice(0, 5)
        # 以 FontFace 載入產生的字型檔, 在試打區確認字型檔本身可用
        ff = new FontFace fam, buf
        ff.load!then ->
          document.fonts.add ff
          $('.fm-try').style.fontFamily = "\"#fam\""
          $('.fm-try').textContent = text or 'ANY TEXT ANY PLACE'
          root.classList.add \fm-has-try
        say "Done: #{fam}, #{ret.glyphs - 1} glyphs, #{Math.round(buf.byteLength / 1024)} KB, #{((performance.now! - t0) / 1000).toFixed 1}s"
      .catch (e) -> console.warn e; say "Failed to make the font: #{e.message or e}"
      .finally -> busy := false; root.classList.remove \fm-busy

  # ---- 下方說明的範例: 捲到時才載入字型並畫出 ( 一個一個來, 不跟預覽搶 ) ----

  samples = Array.from document.querySelectorAll('.fm-sample')
  draw-sample = (node) ->
    {font, weight, text} = node.dataset
    p = {} <<< fm.defaults(key) <<< JSON.parse(node.dataset.params or '{}')
    fonts-ready
      .then ->
        if !(f = fonts[font]) => return Promise.reject new Error("font not found: #font")
        s = pick-style f, weight
        Promise.all [fm.init!, open-font(f, s).then (x) -> otf-of x, !!s.xl, text]
      .then ([_, otf]) -> node.querySelector(\.fm-sample-img).innerHTML = to-svg otf, text, fm.adapt(key, p, fm.ratio(fm.weight(otf), ref-sw)), text
      .catch (e) -> console.warn "[font-maker] sample:", e
  if samples.length and window.IntersectionObserver
    io = new IntersectionObserver ((list) ->
      if !list.some(-> it.isIntersecting) => return
      io.disconnect!
      samples.reduce ((p, n) -> p.then -> draw-sample n), Promise.resolve!
    ), {rootMargin: '200px'}
    io.observe $('.fm-samples')
