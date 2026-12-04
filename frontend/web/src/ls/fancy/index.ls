# fancy text generator ( /fancy/ ): 把輸入的文字轉成各種 unicode 字元組合, 點一下複製.
# 樣式分五類 ( groups ), 每個樣式是一個 text -> text 的函式. 卡片由這裡產生 ( src/pug/fancy/index.pug 只放空的 #fancy-list )

abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
cp = -> String.fromCodePoint it

# unicode 數學字母 ( Mathematical Alphanumeric Symbols ): 大寫起點 ( 小寫接在後面 ), 數字起點.
# 部分字母在 Letterlike Symbols 已有, 數學區塊的位置保留空白, 改用 holes 指定
math = (up, digit, holes = {}) ->
  m = {}
  for i from 0 til 52 => m[abc[i]] = cp(up + i)
  if digit => for i from 0 til 10 => m[abc[52 + i]] = cp(digit + i)
  m <<< holes

# 以字串指定的對照表. 只給大寫則小寫用同一組. 字串用 Array.from 切, 可含 BMP 以外的字元
chars = (upper, lower, digits) ->
  [u, l, d] = [upper, lower or upper, digits].map -> if it => Array.from(it) else null
  m = {}
  for i from 0 til 26 => m[abc[i]] = u[i]; m[abc[26 + i]] = l[i]
  if d => for i from 0 til 10 => m[abc[52 + i]] = d[i]
  m

# 依碼位連續排列的字母 ( 圈圈、方框等 ): 大寫起點, 小寫起點 ( 沒有則用大寫 ), 數字 ( 字串 )
range = (up, low, digits) ->
  m = {}
  for i from 0 til 26 => m[abc[i]] = cp(up + i); m[abc[26 + i]] = cp((low or up) + i)
  if digits => Array.from(digits).map (d, i) -> m[abc[52 + i]] = d
  m

maps =
  bold: math 0x1D400, 0x1D7CE
  italic: math 0x1D434, null, {h: \ℎ}
  "bold-italic": math 0x1D468
  script: math 0x1D49C, null, {
    B: \ℬ, E: \ℰ, F: \ℱ, H: \ℋ, I: \ℐ, L: \ℒ, M: \ℳ, R: \ℛ, e: \ℯ, g: \ℊ, o: \ℴ
  }
  "bold-script": math 0x1D4D0
  fraktur: math 0x1D504, null, {C: \ℭ, H: \ℌ, I: \ℑ, R: \ℜ, Z: \ℨ}
  "bold-fraktur": math 0x1D56C
  double: math 0x1D538, 0x1D7D8, {C: \ℂ, H: \ℍ, N: \ℕ, P: \ℙ, Q: \ℚ, R: \ℝ, Z: \ℤ}
  sans: math 0x1D5A0, 0x1D7E2
  "sans-bold": math 0x1D5D4, 0x1D7EC
  "sans-italic": math 0x1D608
  "sans-bold-italic": math 0x1D63C
  mono: math 0x1D670, 0x1D7F6
  wide: range 0xFF21, 0xFF41, "０１２３４５６７８９"
  circled: range 0x24B6, 0x24D0, "⓪①②③④⑤⑥⑦⑧⑨"
  "circled-dark": range 0x1F150, null, "⓿❶❷❸❹❺❻❼❽❾"
  squared: range 0x1F130
  "squared-dark": range 0x1F170
  paren: range 0x1F110, 0x249C, "0⑴⑵⑶⑷⑸⑹⑺⑻⑼"
  "small-caps": chars "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"
  super: chars "ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ", "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ", "⁰¹²³⁴⁵⁶⁷⁸⁹"
  sub: chars "ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz", null, "₀₁₂₃₄₅₆₇₈₉"
  flip: chars "∀ᙠƆᗡƎℲ⅁HIſꓘ˥WNOԀΌᴚS⊥∩ΛMX⅄Z", "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz", "0ƖᄅƐㄣϛ9ㄥ86"
  mirror: chars "AᙠƆᗡƎꟻᎮHIႱꓘ⅃MИOꟼỌЯƧTUVWXYZ", "ɒdɔbɘʇϱʜiįʞlmnoqpɿƨƚuvwxγz"
  # 外觀相似的其它文字 ( look-alike )
  asian: chars "卂乃匚刀乇下厶卄工丁长乚从𠘨口尸㔿尺丂丅凵リ山乂丫乙"
  currency: chars "₳฿₵ĐɆ₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩ӾɎⱫ"
  greek: chars "ΛBᄃDΣFGΉIJKᄂMПӨPQЯƧƬЦVЩXYZ"
  "greek-lower": chars "αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz"
  cyrillic: chars "ДБҀↁЄFБНІЈЌLМИФРQЯЅГЦVЩЖЧZ"
  ethiopic: chars "ልጌርዕቿቻኗዘጎጋጕረጠክዐየዒዪነፕሁሀሠሸሃጊ"
  yi: chars "ꍏꌃꏳꀷꏂꎇꁅꀍꀤ꒻ꀘ꒒ꎭꈤꂦᖘꆰꋪꌚ꓄ꀎ꒦ꅐꉧꌩꁴ"
  cherokee: chars "ᎪᏴᏟᎠᎬҒᏀᎻᏆᎫᏦᏞᎷΝᎾᏢϘᎡՏͲႮᏙᎳХᎽᏃ"
  cherokee2: chars "ᏗᏰፈᎴᏋᎦᎶᏂᎥᏠᏦᏝᎷᏁᎧᎮᎤᏒᏕᏖᏬᏉᏇጀᎩፚ"
  canadian: chars "ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ"
  canadian2: chars "ᗅᗷᑕᗞᗴᖴᏀᕼᏆᒍᏦᏞᗰᑎᝪᑭᑫᖇᔑᎢᑌᐯᗯ᙭ᎩᏃ"
  thai: chars "ค๒ς๔єŦﻮђเןкɭ๓ภ๏קợгรՇยשฬאץչ"
  hook: chars "ąცƈɖɛʄɠɧıʝƙƖɱŋơ℘զཞʂɬų۷ῳҳყʑ"
  armenian: chars "ǟɮƈɖɛʄɢɦɨʝӄʟʍռօքզʀֆȶʊʋաӼʏʐ"
  latin: chars "ÄßÇÐÈ£GHÌJKLMñÖþQR§†ÚVW×¥Z", "äßçðèfghìjklmñöþqr§†úvw×ÿz"
  slashed: chars "ȺɃȻĐɆFǤĦƗɈꝀŁMNØⱣꝖɌSŦᵾVWXɎƵ", "ⱥƀȼđɇfǥħɨɉꝁłmnøᵽꝗɍsŧᵾvwxɏƶ"
  "tai-viet": chars "ꪖ᥇ᥴᦔꫀᠻᧁꫝ꠸꠹ᛕꪶꪑꪀꪮρꪇ᥅𝘴𝓽ꪊꪜ᭙᥊ꪗɀ"
  rune: chars "ᚨᛒᏟᛞᛖᚠᏀᚺᛁᛃᛕᛚᛗᚾᛟᚹᛩᚱᛊᛏᚢᛉᚹᚷᛦZ"

# 兩個等長字串逐字對照
chars-of = (from, to) -> o = {}; Array.from(to).map((c, i) -> o[Array.from(from)[i]] = c); o
# 套用對照表, 沒有對應的字元 ( 空白、標點、中文 ) 保留原樣
map = (m) -> (t) -> Array.from(t).map(-> m[it] or it).join('')
# 每個字元後面加上組合字元 ( 刪除線、底線等 ), 空白不加
mark = (...codes) -> (t) -> Array.from(t).map(-> if /\s/.test(it) => it else it + codes.map(cp).join('')).join('')
# 每個字元前後包起來
each = (l, r) -> (t) -> Array.from(t).map(-> if /\s/.test(it) => it else l + it + r).join('')
# 字元之間插入分隔 ( 只在字內, 字與字之間留空白; 本身是空白時字間空三格 )
between = (s) -> (t) -> t.split(' ').map(-> Array.from(it).join(s)).join(if s == ' ' => '   ' else ' ')
# 整段前後加裝飾
wrap = (l, r) -> (t) -> l + t + r
# 由左至右依序套用
pipe = (...fs) -> (t) -> fs.reduce ((a, f) -> f a), t
# 國旗用的區域指示符號: 相鄰兩個會被合成國旗, 中間插入零寬空白
regional = (t) -> Array.from(t).map(->
  i = abc.indexOf(it)
  if i < 0 or i >= 52 => it else cp(0x1F1E6 + (i % 26)) + cp(0x200B)
).join('')
# 上下顛倒: 字母換成倒過來的字形, 標點也換, 再整段反轉
flip-punct = chars-of "!?.,'\"()[]{}<>", "¡¿˙',„)(][}{><"
flip-map = {} <<< maps.flip <<< flip-punct
flip = (t) -> Array.from(map(flip-map)(t)).reverse!join('')
mirror = (t) -> Array.from(map(maps.mirror)(t)).reverse!join('')
# zalgo: 每個字元上下隨機疊幾個組合字元
zalgo = (t) ->
  up = [0x030D, 0x030E, 0x0304, 0x0305, 0x033F, 0x0311, 0x0306, 0x0310, 0x0352, 0x0357, 0x0351, 0x0307, 0x0308, 0x030A, 0x0342, 0x0343, 0x0344, 0x034A, 0x034B, 0x034C]
  down = [0x0316, 0x0317, 0x0318, 0x0319, 0x031C, 0x031D, 0x031E, 0x031F, 0x0320, 0x0324, 0x0325, 0x0326, 0x0329, 0x032A, 0x032B, 0x032C, 0x032D, 0x032E, 0x032F, 0x0330]
  pick = (list, n) -> [cp(list[Math.floor(Math.random! * list.length)]) for i from 0 til n].join('')
  Array.from(t).map(-> if /\s/.test(it) => it else it + pick(up, 1 + Math.floor(Math.random! * 3)) + pick(down, 1 + Math.floor(Math.random! * 3))).join('')

m = (k) -> map maps[k]

groups =
  * key: \letters, name: "Fancy Letters", list:
      * [\bold, "Bold", m \bold]
      * [\italic, "Italic", m \italic]
      * [\bold-italic, "Bold Italic", m \bold-italic]
      * [\script, "Script", m \script]
      * [\bold-script, "Bold Script", m \bold-script]
      * [\fraktur, "Gothic", m \fraktur]
      * [\bold-fraktur, "Bold Gothic", m \bold-fraktur]
      * [\double, "Double Struck", m \double]
      * [\sans, "Sans", m \sans]
      * [\sans-bold, "Sans Bold", m \sans-bold]
      * [\sans-italic, "Sans Italic", m \sans-italic]
      * [\sans-bold-italic, "Sans Bold Italic", m \sans-bold-italic]
      * [\mono, "Monospace", m \mono]
      * [\wide, "Fullwidth", m \wide]
      * [\aesthetic, "Aesthetic", pipe (m \wide), between(' ')]
      * [\small-caps, "Small Caps", m \small-caps]
      * [\super, "Superscript", m \super]
      * [\sub, "Subscript", m \sub]
      * [\flip, "Upside Down", flip]
      * [\mirror, "Mirrored", mirror]
  * key: \bubbles, name: "Bubbles & Boxes", list:
      * [\circled, "Bubble", m \circled]
      * [\circled-dark, "Black Bubble", m \circled-dark]
      * [\squared, "Square", m \squared]
      * [\squared-dark, "Black Square", m \squared-dark]
      * [\paren, "Parenthesized", m \paren]
      * [\regional, "Letter Tiles", regional]
      * [\brackets, "Brackets", each '【', '】']
      * [\corner, "Corner Brackets", each '『', '』']
      * [\lenticular, "Lenticular", each '〖', '〗']
      * [\boxed, "Boxed", each '[̲̅', ']']
      * [\angle, "Angle", each '⟦', '⟧']
      * [\curly, "Curly", each '⦃', '⦄']
      * [\chevron, "Chevrons", each '⟨', '⟩']
      * [\quote, "Quote Brackets", each '「', '」']
      * [\shell, "Tortoise Shell", each '〔', '〕']
      * [\paren-each, "Round", each '(', ')']
  * key: \lookalike, name: "Look-alike Alphabets", list:
      * [\asian, "Asian Style", m \asian]
      * [\currency, "Currency", m \currency]
      * [\greek, "Greek Style", m \greek]
      * [\greek-lower, "Greek Lowercase", m \greek-lower]
      * [\cyrillic, "Russian Style", m \cyrillic]
      * [\ethiopic, "Ethiopic", m \ethiopic]
      * [\yi, "Yi Script", m \yi]
      * [\cherokee, "Cherokee", m \cherokee]
      * [\cherokee2, "Cherokee Lowercase", m \cherokee2]
      * [\canadian, "Canadian Aboriginal", m \canadian]
      * [\canadian2, "Canadian Bold", m \canadian2]
      * [\thai, "Thai Style", m \thai]
      * [\hook, "Hooked", m \hook]
      * [\armenian, "Armenian Style", m \armenian]
      * [\latin, "Accented", m \latin]
      * [\slashed, "Slashed", m \slashed]
      * [\tai-viet, "Cute Curly", m \tai-viet]
      * [\rune, "Runic", m \rune]
  * key: \marks, name: "Lines & Marks", list:
      * [\strike, "Strikethrough", mark 0x0336]
      * [\slash, "Slash Through", mark 0x0338]
      * [\short-slash, "Short Slash", mark 0x0337]
      * [\wave, "Tilde Through", mark 0x0334]
      * [\underline, "Underline", mark 0x0332]
      * [\double-underline, "Double Underline", mark 0x0333]
      * [\overline, "Overline", mark 0x0305]
      * [\over-under, "Over & Underline", mark 0x0305, 0x0332]
      * [\cross-above, "Cross Above", mark 0x033D]
      * [\dots-below, "Dots Below", mark 0x0324]
      * [\arrow-below, "Arrow Below", mark 0x034E]
      * [\seagull, "Seagull Below", mark 0x033C]
      * [\bridge, "Bridge", mark 0x0346]
      * [\x-below, "X Below", mark 0x0353]
      * [\diaeresis, "Diaeresis", mark 0x0308]
      * [\zalgo, "Glitch ( Zalgo )", zalgo]
      * [\spaced, "Spaced", between ' ']
      * [\dots, "Dotted", between '·']
      * [\stars-between, "Stars", between '☆']
      * [\hearts-between, "Hearts", between '♡']
      * [\sparkles-between, "Sparkles", between '✧']
      * [\tilde-between, "Wavy", between '~']
  * key: \decorated, name: "Decorated", list:
      * [\fancy-wings, "Royal", wrap '꧁༺ ', ' ༻꧂']
      * [\star-wave, "Star Wave", wrap '★彡 ', ' 彡★']
      * [\sparkle, "Sparkle", wrap '✧･ﾟ: *✧･ﾟ:* ', ' *:･ﾟ✧*:･ﾟ✧']
      * [\heart, "Hearts", wrap '♡ ', ' ♡']
      * [\heart-hug, "Heart Hug", wrap '(っ◔◡◔)っ ♥ ', ' ♥']
      * [\music, "Music", wrap '·.¸¸.·♩♪♫ ', ' ♫♪♩·.¸¸.·']
      * [\flourish, "Flourish", wrap '•°¯`•• ', ' ••´¯°•']
      * [\wave-line, "Wave", wrap '¸„.-•~¹°”ˆ˜¨ ', ' ¨˜ˆ”°¹~•-.„¸']
      * [\bars, "Equalizer", wrap '▁ ▂ ▄ ▅ ▆ ▇ █ ', ' █ ▇ ▆ ▅ ▄ ▂ ▁']
      * [\blocks, "Pixel", wrap '▀▄▀▄▀▄ ', ' ▄▀▄▀▄▀']
      * [\flowers, "Flowers", wrap '✿ ', ' ✿']
      * [\stars, "Stars", wrap '☆ﾟ.*･｡ﾟ ', ' ﾟ｡･*.ﾟ☆']
      * [\fire, "Fire", wrap '🔥 ', ' 🔥']
      * [\lightning, "Lightning", wrap '⚡ ', ' ⚡']
      * [\arrows, "Arrows", wrap '➶➶➶➶➶ ', ' ➷➷➷➷➷']
      * [\guillemets, "Double Angle", wrap '« ', ' »']
      * [\tribal, "Tribal", wrap '⫷ ', ' ⫸']
      * [\banner, "Banner", wrap '▶ ', ' ◀']
      * [\diamond, "Diamond", wrap '◆◇ ', ' ◇◆']
      * [\bow, "Ribbon", wrap '୨୧ ', ' ୨୧']
      * [\crown, "Crown", wrap '♛ ', ' ♛']
      * [\skull, "Skull", wrap '☠ ', ' ☠']
  * key: \combos, name: "Combos", list:
      * [\royal-script, "Royal Script", pipe (m \bold-script), wrap('꧁༺ ', ' ༻꧂')]
      * [\star-gothic, "Star Gothic", pipe (m \bold-fraktur), wrap('★彡 ', ' 彡★')]
      * [\cute-bubble, "Cute Bubble", pipe (m \circled), wrap('ʚ ', ' ɞ')]
      * [\aesthetic-sparkle, "Aesthetic Sparkle", pipe (m \wide), between(' '), wrap('✧ ', ' ✧')]
      * [\heart-script, "Heart Script", pipe (m \script), wrap('♡ ', ' ♡')]
      * [\gamer, "Gamer Tag", pipe (m \squared-dark), wrap('꧁', '꧂')]
      * [\dark-gothic, "Dark Gothic", pipe (m \bold-fraktur), wrap('†', '†')]
      * [\strike-mono, "Strike Mono", pipe (m \mono), mark(0x0336)]
      * [\underline-bold, "Bold Underline", pipe (m \bold), mark(0x0332)]
      * [\tiny-stars, "Tiny Stars", pipe (m \small-caps), between('⋆')]
      * [\flower-italic, "Flower Italic", pipe (m \sans-italic), wrap('❀ ', ' ❀')]
      * [\japanese, "Japanese Style", pipe (m \asian), wrap('【', '】')]
      * [\vaporwave, "Vaporwave", pipe (m \wide), wrap('▁ ▂ ▄ ', ' ▄ ▂ ▁')]
      * [\cursed, "Cursed", pipe (m \bold-fraktur), zalgo]

config = {upper: false}
input = document.querySelector \#text-input
list = document.querySelector \#fancy-list

# 收藏的樣式 ( key ), 存在 localStorage. 收藏過的另外列在最上面的 Favorites 區塊
stars = try JSON.parse(localStorage.getItem(\mt-fancy-star) or '[]') catch e => []
if !Array.isArray(stars) => stars = []
save-stars = -> try localStorage.setItem \mt-fancy-star, JSON.stringify(stars) catch e

# 卡片: 樣式名稱, 轉換後的文字, 收藏與複製
card = (key, name, fn) ->
  item = document.createElement \div
  item.className = \mt-fancy-item
  item.setAttribute \role, \button
  item.setAttribute \tabindex, 0
  item.innerHTML = """<div class='mt-fancy-name'>#name</div><div class='mt-fancy-text'></div>
  <span class='mt-fancy-star' role='button' title='add to favorites'>☆</span><span class='mt-fancy-copy'>Copy</span>"""
  item <<< {_key: key, _fn: fn, _text: item.querySelector(\.mt-fancy-text), _star: item.querySelector(\.mt-fancy-star)}
  items.push item
  item

section = (id, title) ->
  n = document.createElement \section
  n.id = id
  n.innerHTML = "<h2>#title <small class='text-muted'></small></h2><div class='mt-fancy-grid'></div>"
  n

items = []
styles = {}
fav = section \fancy-favorites, "★ Favorites"
list.appendChild fav
for g in groups
  s = section "fancy-#{g.key}", g.name
  s.querySelector(\small).textContent = "( #{g.list.length} )"
  grid = s.querySelector \.mt-fancy-grid
  for [key, name, fn] in g.list
    styles[key] = {key, name, fn}
    grid.appendChild card(key, name, fn)
  list.appendChild s
document.querySelector \#fancy-count .textContent = Object.keys(styles).length

# 依 stars 重建 Favorites 區塊, 並更新各卡片的星號
render-fav = ->
  stars := stars.filter -> styles[it]
  for d in items.filter(-> it.parentNode and it.parentNode.parentNode == fav) => items.splice items.indexOf(d), 1
  grid = fav.querySelector \.mt-fancy-grid
  grid.innerHTML = ''
  for k in stars => grid.appendChild card(k, styles[k].name, styles[k].fn)
  fav.classList.toggle \d-none, !stars.length
  fav.querySelector(\small).textContent = "( #{stars.length} )"
  document.querySelector('#fancy-nav a[href="#fancy-favorites"]').classList.toggle \d-none, !stars.length
  for d in items
    starred = d._key in stars
    d._star.classList.toggle \on, starred
    d._star.textContent = if starred => \★ else \☆
    d._star.setAttribute \title, if starred => 'remove from favorites' else 'add to favorites'

update = ->
  value = input.value or 'Fancy Text!'
  if config.upper => value = value.toUpperCase!
  items.map (d) ->
    d._text.textContent = d._value = d._fn value
    d._text.setAttribute \title, d._value

input.addEventListener \input, update

document.querySelector \#text-case .addEventListener \click, (e) ->
  if !(btn = e.target.closest \.btn) => return
  config.upper = btn.getAttribute(\data-value) == \on
  Array.from(@querySelectorAll \.btn).map -> it.classList.toggle \active, it == btn
  update!

copy = (text) ->
  if navigator.clipboard and window.isSecureContext => return navigator.clipboard.writeText text
  new Promise (res, rej) ->
    ta = document.createElement \textarea
    ta.value = text
    ta.style <<< {position: \fixed, top: 0, opacity: 0}
    document.body.appendChild ta
    ta.select!
    ok = document.execCommand \copy
    document.body.removeChild ta
    if ok => res! else rej!

copied = (n) ->
  n.classList.add \active
  if n._handle => clearTimeout n._handle
  n._handle = set-timeout (-> n.classList.remove \active), 1000

list.addEventListener \click, (e) ->
  if !(n = e.target.closest \.mt-fancy-item) => return
  # 星號: 只切換收藏, 不複製
  if e.target.closest \.mt-fancy-star =>
    if n._key in stars => stars := stars.filter(-> it != n._key) else stars.push n._key
    save-stars!
    render-fav!
    update!
    if typeof(gtag) == \function => gtag \event, \fancy_star, {style: n._key}
    return
  copy(n._value).then -> copied n
  if typeof(gtag) == \function => gtag \event, \fancy_copy, {style: n._key}

list.addEventListener \keydown, (e) ->
  if e.key in [\Enter ' '] and (n = e.target.closest \.mt-fancy-item) => e.preventDefault!; n.click!

# 類別快捷: 捲到該區塊 ( 扣掉固定的輸入列 )
document.querySelector \#fancy-nav .addEventListener \click, (e) ->
  if !(a = e.target.closest \a) => return
  e.preventDefault!
  if !(n = document.querySelector a.getAttribute \href) => return
  bar = document.querySelector \.mt-fancy-bar .getBoundingClientRect!height
  window.scrollTo {top: n.getBoundingClientRect!top + window.scrollY - bar - 10, behavior: \smooth}

render-fav!
update!
