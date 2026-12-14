#!/usr/bin/env lsc
# 符號頁的 Unicode 補充資料: 把 Unicode 所有的符號依主題分類, 補進對應的符號頁 ( /symbols/<page>/ )
#
#   lsc tool/maketext/build-symbols-unicode.ls <dir> [--report]
#
# <dir> 放 Unicode 的原始檔 ( 不放進 repo ), 沒有時自動下載 ( Unicode License v3 ):
#  - UnicodeData.txt ( 名稱 / 類別 ), Blocks.txt ( 區塊 ), NamesList.txt ( 碼表裡每段的小標題 ), emoji-test.txt ( emoji 分組 )
#  - CLDR annotations ( zh-Hant / ja 的名稱 ), 取自 cldr-json
# 輸出 frontend/web/src/sections/symbols/unicode/<page>.json: {groups: [{key, name, items: [{c, n}]}]}
#   只放該頁 yaml 還沒有的字. backend/maketext/sections.ls 讀頁面時接在 yaml 的 groups 後面 ( 頁面的 yaml 不動 )
#   n: {en: Unicode 名稱 ( 首字大寫 ), zh-tw / ja: CLDR 名稱 ( 有的才放 )}
#
# 分類 ( 範圍: 整個 Unicode 的符號 S* 與標點 P*, 加上花式字母等常用區塊 ):
#   每個字依「名稱 / 碼表小標題 / emoji 小組 / 區塊 / 類別」比對下面 THEMES 的規則, 可同時屬於多個主題.
#   主題有 gate 時要先符合 gate, 小類規則才算數. 都沒對到的歸到 misc ( --report 會列出, 應該要是 0 個 ).
#   特定文字系統的區塊 ( 不在 BASE 也不在 GENERAL ) 只歸到 script ( 其他文字系統專用 ).
#   主題對到頁面: PAGES ( 一頁可以取多個主題, 或只取某些小類 )
require! <[fs path child_process]>

argv = process.argv.slice 2
dir = argv.filter(-> !/^--/.test(it) and !/\.ls$/.test(it)).0
REPORT = \--report in argv
if !dir => console.error "usage: lsc build-symbols-unicode.ls <dir> [--report]"; process.exit 1
root = path.resolve __dirname, '../..'
des = path.join root, 'frontend/web/src/sections/symbols/unicode'
UV = \16.0.0
CLDR = 'https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json'
files =
  'UnicodeData.txt': "https://www.unicode.org/Public/#UV/ucd/UnicodeData.txt"
  'Blocks.txt': "https://www.unicode.org/Public/#UV/ucd/Blocks.txt"
  'NamesList.txt': "https://www.unicode.org/Public/#UV/ucd/NamesList.txt"
  'emoji-test.txt': "https://www.unicode.org/Public/emoji/#{UV.replace /\.0$/, ''}/emoji-test.txt"
  'ann-zh-Hant.json': "#CLDR/cldr-annotations-full/annotations/zh-Hant/annotations.json"
  'ann-ja.json': "#CLDR/cldr-annotations-full/annotations/ja/annotations.json"
fs.mkdir-sync dir, {recursive: true}
for k, u of files
  f = path.join dir, k
  if !fs.exists-sync f =>
    console.log "download #u"
    child_process.exec-file-sync \curl, [\-sfL, \-o, f, u]
read = -> fs.read-file-sync path.join(dir, it), \utf8

# ---- Unicode 資料 ----
NAME = {}; CAT = {}
for line in read('UnicodeData.txt').split '\n' when line
  [cp, name, cat] = line.split \;
  if name.0 == \< => continue
  c = parse-int cp, 16
  NAME[c] = name; CAT[c] = cat
BLOCKS = []
read('Blocks.txt').replace /^([0-9A-F]+)\.\.([0-9A-F]+); (.+)$/gm, (m, a, b, n) -> BLOCKS.push [parse-int(a, 16), parse-int(b, 16), n]
block-of = (c) -> (BLOCKS.find(-> it.0 <= c <= it.1) or [])[2] or ''
SUBHEAD = {}
sh = null
for line in read('NamesList.txt').split '\n'
  if /^@\t\t/.test line => sh = line.slice(3).trim!; continue
  if (m = /^([0-9A-F]{4,6})\t/.exec line) => SUBHEAD[parse-int m.1, 16] = sh
EMO = {}
g = sg = null
for line in read('emoji-test.txt').split '\n'
  if (m = /^# group: (.+)/.exec line) => g = m.1.trim!
  else if (m = /^# subgroup: (.+)/.exec line) => sg = m.1.trim!
  else if /; (fully-qualified|component)/.test line
    cps = line.split(\;).0.trim!.split(/\s+/).filter(-> it != \FE0F).map(-> parse-int it, 16)
    if cps.length == 1 and !EMO[cps.0] => EMO[cps.0] = [g, sg]
ann = (l) -> JSON.parse(read "ann-#l.json").annotations.annotations
ANN = {'zh-tw': ann(\zh-Hant), ja: ann(\ja)}
cldr-name = (l, ch) -> ((ANN[l][ch] or ANN[l][ch + '️'] or {}).tts or []).0

# ---- 範圍 ----
# BASE: 原本 review 的 47 個常用符號區塊 ( 含字母類的花式字母等 ); GENERAL: 範圍外但屬一般用途的區塊
BASE = [[0xA0, 0xFF], [0x2000, 0x206F], [0x3000, 0x303F], [0xFF00, 0xFFEF], [0x2B0, 0x2FF], [0x300, 0x36F], [0x20D0, 0x20FF], [0x2070, 0x209F], [0x2100, 0x214F], [0x2150, 0x218F], [0x2460, 0x24FF], [0x1F100, 0x1F1FF], [0x3200, 0x32FF], [0x3300, 0x33FF], [0x1F200, 0x1F2FF], [0x1D400, 0x1D7FF], [0x2190, 0x21FF], [0x27F0, 0x27FF], [0x2900, 0x297F], [0x1F800, 0x1F8FF], [0x2200, 0x22FF], [0x27C0, 0x27EF], [0x2980, 0x29FF], [0x2A00, 0x2AFF], [0x2300, 0x23FF], [0x2400, 0x243F], [0x2500, 0x257F], [0x2580, 0x259F], [0x2800, 0x28FF], [0x1FB00, 0x1FBFF], [0x25A0, 0x25FF], [0x1F780, 0x1F7FF], [0x2600, 0x26FF], [0x2700, 0x27BF], [0x2B00, 0x2BFF], [0x1F650, 0x1F67F], [0x4DC0, 0x4DFF], [0x1F000, 0x1F02F], [0x1F030, 0x1F09F], [0x1F0A0, 0x1F0FF], [0x1FA00, 0x1FA6F], [0x1D100, 0x1D1FF], [0x1F300, 0x1F5FF], [0x1F600, 0x1F64F], [0x1F680, 0x1F6FF], [0x1F900, 0x1F9FF], [0x1FA70, 0x1FAFF]]
in-base = (c) -> BASE.some(-> it.0 <= c <= it.1)
GENERAL = ['Currency Symbols', 'Basic Latin', 'Supplemental Punctuation', 'CJK Compatibility Forms', 'Vertical Forms', 'Small Form Variants', 'Alchemical Symbols', 'Symbols for Legacy Computing Supplement', 'Kangxi Radicals', 'CJK Radicals Supplement', 'CJK Strokes', 'Ideographic Description Characters', 'Tai Xuan Jing Symbols', 'Ancient Symbols', 'Optical Character Recognition', 'Kanbun', 'Modifier Tone Letters', 'Greek and Coptic', 'Arabic Mathematical Alphabetic Symbols', 'Alphabetic Presentation Forms', 'Latin Extended-D', 'Latin Extended-E', 'Hiragana', 'Specials']
chars = []
for k, n of NAME
  c = +k
  cat = CAT[c]
  if in-base(c) and !(cat in <[Cn Co Cs]>) => if !(c >= 0xA0 and c <= 0xFF and cat.0 == \L) => chars.push c; continue
  if cat.0 in <[S P]> => chars.push c

# ---- 主題與規則 ----
# 規則 [小類, 欄位, regex]; 欄位 n 名稱, s 碼表小標題, e emoji 小組, b 區塊, g 類別. 小類 '' 是沒有小類
THEMES =
  arrow:
    gate: [[\n, /\bARROW|\bHARPOON|ARROWHEAD|\bFISH TAIL|-POINTING .*TRIANGLE/], [\e, /^arrow$/]]
    rules:
      ['emoji', 'e', /^arrow$/]
      ['pointer', 'n', /^(?!.*ARROW).*-POINTING .*TRIANGLE/]
      ['harpoon', 'n', /\bHARPOON/]
      ['curved', 'n', /\b(CURV|CIRCL\w* ARROW|CLOCKWISE|ANTICLOCKWISE|U-SHAPED|RETURN|TURN|LOOP|SEMICIRCULAR|OPEN CIRCLE ARROW|GAPPED CIRCLE|HOOK|ZIGZAG|WAVE ARROW|SPIRAL)/]
      ['multi', 'n', /\b(DOUBLE|TRIPLE|PAIRED|TWO-HEADED|THREE|FOUR|LEFT RIGHT|UP DOWN|OPPOSITE|CROSSING|OVER .*ARROW)/]
      ['head', 'n', /\b(ARROWHEAD|ARROW TAIL|FISH TAIL)/]
      ['heavy', 'n', /\b(HEAVY|BLACK|WHITE|SHADOWED|THREE-D|FEATHER|WEDGE|TEARDROP|RIBBON|DRAFTING|BOLD|TRIANGLE-HEADED|WIDE-HEADED|SANS-SERIF|COMPRESSED|NOTCHED)/]
      ['simple', 'n', /\bARROWS?\b/]
  star:
    rules: [['', 'n', /\b(STAR|ASTERISK|SNOWFLAKE|SPARKLE|PINWHEEL|ASTERISM|PROPELLER)\b/], ['', 's', /^(Stars|Stars and asterisks|Stars, asterisks and snowflakes|Half star characters)$/]]
  flower:
    rules:
      ['', 's', /^(Fleurons|Punctuation mark ornaments|Ornamental brackets)$/]
      ['', 'n', /^(?!MUSICAL SYMBOL).*\b(FLORAL|FLORETTE|FLOWER|LEAF|ROSETTE|HEDERA|ORNAMENT|VINE|FLEURON)\b/]
      ['', 'b', /^Ornamental Dingbats$/]
  check:
    rules: [['', 'n', /\b(CHECK MARK|BALLOT|SALTIRE|MULTIPLICATION X|CROSS MARK|HEAVY CHECK)\b/]]
  heart:
    gate: [[\n, /^(?!.*(RADICAL|PLAYING CARD|HEARTS OR CUPS)).*HEART/]]
    rules: [['', 'n', /./]]
  hand:
    rules: [['', 'n', /^(?!.*(RADICAL|PALM TREE|PALM BRANCH|CARD INDEX|HANDBAG|HANDLE)).*\b(HAND|FINGER|FINGERS|FIST|THUMBS|PALM|INDEX|POINTING HAND)\b/], ['', 'e', /^hand/]]
  shape:
    gate:
      [\n, /^(?!.*\b(ARROW|HARPOON|BRACKET|CHESS|PLAYING CARD|MAHJONG|RADICAL|PARENTHESIS|DIGIT|NUMBER|LATIN|IDEOGRAPH|HANGUL|KATAKANA|DENTISTRY|INTEGRAL|OPERATOR)).*\b(CIRCLE|CIRCLES|BULLET|ELLIPSE|OVAL|SQUARE|RECTANGLE|SQUARES|TRIANGLE|DIAMOND|LOZENGE|PENTAGON|HEXAGON|OCTAGON|PARALLELOGRAM|RHOMBUS|TRAPEZIUM|SEMICIRCLE|QUADRANT|SECTOR|CUSP|BOWTIE|GREEK CROSS|CROSS PATTY|TARGET)\b/]
      [\e, /^geometric$/]
      [\s, /(Geometric shapes|Circles|Squares|Diamonds|Pentagons|Hexagons|Ellipses|Centred geometric)/]
    rules:
      ['circle', 'n', /\b(CIRCLE|CIRCLES|BULLET|ELLIPSE|OVAL)\b/]
      ['square', 'n', /\b(SQUARE|RECTANGLE|SQUARES)\b/]
      ['triangle', 'n', /\bTRIANGLE/]
      ['polygon', 'n', /\b(DIAMOND|LOZENGE|PENTAGON|HEXAGON|OCTAGON|PARALLELOGRAM|RHOMBUS|TRAPEZIUM)\b/]
      ['cross', 'n', /\b(GREEK CROSS|CROSS PATTY|TARGET)\b/]
      ['other', 'n', /./]
  box:
    rules:
      ['line', 'b', /^Box Drawing$/]
      ['block', 'b', /^Block Elements$/]
      ['braille', 'b', /^Braille Patterns$/]
      ['legacy', 'b', /^Symbols for Legacy Computing/]
      ['piece', 's', /^(Bracket pieces|Integral pieces|Summation sign parts|Horizontal brackets|Special character extensions?)$/]
  digit:
    rules:
      ['enclosed', 'n', /\b(CIRCLED|PARENTHESIZED|NEGATIVE CIRCLED|DINGBAT|DOUBLE CIRCLED|SQUARED|FULL STOP|COMMA)\b.*\b(DIGIT|NUMBER)\b|\bNUMBER \w+ FULL STOP/]
      ['fraction', 'n', /\b(FRACTION|VULGAR)\b/]
      ['roman', 'n', /\bROMAN NUMERAL/]
      ['script', 'n', /\b(SUPERSCRIPT|SUBSCRIPT)\b.*\b(ZERO|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE)\b/]
      ['other', 'n', /\bDIGIT\b|\bNUMERAL\b|\bNUMBER\b/]
      ['other', 'e', /^keycap$/]
  letter:
    rules:
      ['math', 'b', /^Mathematical Alphanumeric Symbols$/]
      ['enclosed', 'n', /\b(CIRCLED|PARENTHESIZED|SQUARED|NEGATIVE)\b.*\bLATIN\b/]
      ['enclosed', 's', /(Latin letters?|Latin letter sequences|Latin sequences|Squared Latin letter)/i]
      ['width', 'b', /^Halfwidth and Fullwidth Forms$/]
      ['script', 'n', /\b(SUPERSCRIPT|SUBSCRIPT|MODIFIER LETTER SMALL|MODIFIER LETTER CAPITAL)\b/]
      ['letterlike', 'b', /^Letterlike Symbols$/]
      ['regional', 'n', /^REGIONAL INDICATOR/]
  punct:
    rules:
      ['quote', 'n', /QUOTATION|APOSTROPHE|GUILLEMET|\bPRIME\b/]
      ['bracket', 'n', /BRACKET|PARENTHESIS|\bBRACE\b|CORNER BRACKET|LENTICULAR/]
      ['dash', 'n', /\b(DASH|HYPHEN|SWUNG|TILDE)\b/]
      ['space', 'n', /\b(SPACE|JOINER|SEPARATOR|INVISIBLE|WORD JOINER|LEFT-TO-RIGHT MARK|RIGHT-TO-LEFT MARK|LETTER MARK|ISOLATE|EMBEDDING|OVERRIDE|FORMATTING|INHIBIT|ACTIVATE|SHAPING|NOMINAL|DIGIT SHAPES|FUNCTION APPLICATION|QUAD)\b/]
      ['other', 'g', /^P/]
      ['other', 'n', /^BROKEN BAR$/]
  math:
    rules:
      ['relation', 'n', /\b(EQUAL|EQUALS|EQUIVALENT|IDENTICAL|LESS-THAN|GREATER-THAN|PRECEDES|SUCCEEDS|SIMILAR|ASYMPTOTICALLY|ALMOST|APPROXIMATELY|PROPORTIONAL|TRUE|MODELS|FORCES)\b/]
      ['logic', 'n', /\b(SUBSET|SUPERSET|ELEMENT|UNION|INTERSECTION|LOGICAL|EMPTY SET|NAND|NOR|XOR|TACK|TURNSTILE|FORALL|FOR ALL|EXISTS|THERE|CONTAINS|NOT)\b/]
      ['operator', 'n', /\b(PLUS|MINUS|MULTIPLICATION|DIVISION|TIMES|SUMMATION|PRODUCT|INTEGRAL|SQUARE ROOT|CUBE ROOT|FOURTH ROOT|INCREMENT|NABLA|DIFFERENTIAL|OPERATOR|DIVIDES|RATIO|INFINITY|PERCENT|PER MILLE|PER TEN)\b/]
      ['geometry', 'n', /\b(ANGLE|PERPENDICULAR|PARALLEL|RIGHT ANGLE|MEASURED|SPHERICAL)\b/]
      ['other', 'g', /^Sm$/]
  currency:
    gate:
      [\g, /^Sc$/]
      [\e, /^money$/]
      [\s, /^(Squared Latin abbreviations|Abbreviations involving liter symbols|Squared Latin abbreviation)$/]
      [\n, /^(DEGREE CELSIUS|DEGREE FAHRENHEIT|DEGREE SIGN|OHM SIGN|MHO|KELVIN SIGN|ANGSTROM SIGN|SCRIPT SMALL L|NUMERO SIGN|CARE OF|ACCOUNT OF|ADDRESSED TO THE SUBJECT|CADA UNA|AKTIESELSKAB|TRADE MARK SIGN|SERVICE MARK|COPYRIGHT SIGN|REGISTERED SIGN|SOUND RECORDING COPYRIGHT|KOREAN STANDARD SYMBOL|MASK WORK SYMBOL|TELEPHONE SIGN|PER MILLE SIGN|PER TEN THOUSAND SIGN|PERCENT SIGN|MICRO SIGN|INFORMATION SOURCE|FACSIMILE SIGN)$/]
    rules:
      ['currency', 'g', /^Sc$/]
      ['money', 'e', /^money$/]
      ['unit', 'n', /./]
  tech:
    rules:
      ['keyboard', 's', /(Keyboard|User interface|UI symbols|Power symbol|control codes?|Control code|for space|for delete|Terminal graphic|Scan lines|Optical)/]
      ['apl', 's', /^(APL|Drafting symbols|Electrotechnical|Dentistry|Metrical|Crops|Quine|Ceilings|Miscellaneous technical)/]
      ['', 'b', /^(Control Pictures|Optical Character Recognition|Miscellaneous Technical|Specials)$/]
  nature:
    rules:
      ['', 'n', /\b(SUN|MOON|CLOUD|RAIN|UMBRELLA|SNOWMAN|LIGHTNING|THUNDER|COMET|PLANET|EARTH|MERCURY|VENUS|MARS|JUPITER|SATURN|URANUS|NEPTUNE|PLUTO|CERES|ERIS|SEDNA|ZODIAC|ASCENDING NODE|DESCENDING NODE|CONJUNCTION|OPPOSITION|QUINCUNX|SEXTILE|TRINE|ARIES|TAURUS|GEMINI|CANCER|LEO|VIRGO|LIBRA|SCORPIUS|SAGITTARIUS|CAPRICORN|AQUARIUS|PISCES|OPHIUCHUS)\b/]
      ['', 's', /(Weather|Astrolog|Zodiac|Astronom|Eclipse|dwarf planets)/i]
  religion:
    rules:
      ['', 's', /^(Religious and political symbols|Crosses|Syriac cross symbols|Pentagram symbols|Medical and healing symbols|Gender symbols?|Genealogical symbols)$/]
      ['', 'n', /\b(CROSS OF|ANKH|CHI RHO|STAR AND CRESCENT|YIN YANG|WHEEL OF DHARMA|PEACE|HAMMER AND SICKLE|STAR OF DAVID|MENORAH|OM|KHANDA|ORTHODOX|LATIN CROSS|CADUCEUS|STAFF OF|MALE|FEMALE|HERMAPHRODITE|NEUTER|MARRIAGE|DIVORCE)\b/]
  game:
    gate: [[\n, /\b(CHESS|XIANGQI|SHOGI|PLAYING CARD|SPADE SUIT|CLUB SUIT|DIAMOND SUIT|HEART SUIT|JOKER|MAHJONG|DOMINO|DIE FACE|DICE|GO MARKER|DRAUGHTS|CHECKERS)\b/], [\s, /^(Sport symbols|Japanese chess symbols)$/], [\e, /^(game|sport)$/]]
    rules:
      ['chess', 'n', /\b(CHESS|XIANGQI|SHOGI)\b/]
      ['card', 'n', /\bPLAYING CARD|\b(SPADE|CLUB|DIAMOND|HEART) SUIT\b|\bJOKER\b/]
      ['mahjong', 'n', /\bMAHJONG/]
      ['domino', 'n', /\b(DOMINO|DIE FACE|DICE)\b/]
      ['go', 'n', /\b(GO MARKER|DRAUGHTS|CHECKERS)\b/]
      ['sport', 's', /^Sport symbols$/]
      ['', 'e', /^(game|sport)$/]
  music:
    rules: [['', 'n', /\b(MUSICAL|EIGHTH NOTES?|QUARTER NOTE|SIXTEENTH NOTES?|CLEF|FLAT SIGN|SHARP SIGN|NATURAL SIGN|BEAMED)\b/], ['', 'b', /Musical/], ['', 'e', /^(music|musical-instrument)$/]]
  cjk:
    rules:
      ['enclosed', 'n', /\b(CIRCLED|PARENTHESIZED|SQUARED)\b.*\b(IDEOGRAPH|HANGUL|KOREAN|KATAKANA)/]
      ['telegraph', 'n', /\bTELEGRAPH\b/]
      ['word', 's', /^(Squared Katakana words|Japanese era names?|Japanese corporation)$/]
      ['radical', 'b', /^(Kangxi Radicals|CJK Radicals Supplement|CJK Strokes|Ideographic Description Characters|Yi Radicals)$/]
      ['kanbun', 'b', /^(Kanbun|Bopomofo)/]
      ['punct', 'n', /^(KATAKANA-HIRAGANA|COMBINING KATAKANA-HIRAGANA) (VOICED|SEMI-VOICED) SOUND MARK$/]
      ['punct', 'b', /^(CJK Symbols and Punctuation|CJK Compatibility Forms|Vertical Forms|Small Form Variants)$/]
  yijing:
    rules: [['', 'b', /^(Yijing Hexagram Symbols|Tai Xuan Jing Symbols)$/], ['', 'n', /\b(TRIGRAM|DIGRAM|MONOGRAM)\b/]]
  mark:
    rules: [['', 'g', /^M/], ['tone', 'b', /^(Spacing Modifier Letters|Modifier Tone Letters)$/], ['accent', 'n', /^(CIRCUMFLEX ACCENT|GRAVE ACCENT|ACUTE ACCENT|DIAERESIS|MACRON|CEDILLA)$/]]
  sign:
    rules:
      ['recycle', 's', /^Recycling symbols$/]
      ['map', 's', /(Traffic sign|Map symbol|Dictionary and map|Signage)/i]
      ['warning', 's', /(Warning signs|Medical)/i]
      ['license', 's', /^Creative Commons symbols$/]
      ['office', 's', /(Communication|Computer|Office|Sound symbols|Audio and video|closed captioning|Rating|Bubble|Flag symbols)/i]
  old:
    rules:
      ['alchemy', 'b', /^Alchemical Symbols$/]
      ['ancient', 'b', /^(Ancient Symbols|Ancient Greek Numbers|Aegean Numbers)$/]
      ['rite', 's', /^(Typicon symbols|Symbols for Chinese folk religion)$/]
      ['chess', 's', /^Symbols used in chess notation$/]
      ['phonetic', 'b', /^(Latin Extended-D|Latin Extended-E|Number Forms|Greek and Coptic)$/]
  emoji:
    rules: [['', 'e', /./]]

classify = (c) ->
  name = NAME[c]; cat = CAT[c]; bk = block-of(c); sh = SUBHEAD[c] or ''; em = EMO[c]
  f = {n: name, s: sh, e: (if em => em.1 else ''), b: bk, g: cat}
  res = {}
  # 部首與方框字: 只歸中日韓 ( 名稱裡的 SQUARE / HAND / RAIN 不是形狀或手勢 )
  if bk in ['Kangxi Radicals', 'CJK Radicals Supplement'] => return {cjk: \radical}
  if bk == 'CJK Compatibility'
    if /^(Squared Latin|Abbreviations)/.test sh => return {currency: \unit, cjk: \unit}
    return {cjk: (if /Katakana|era|corporation/.test(sh) => \word else \telegraph)}
  if !in-base(c) and !(bk in GENERAL)
    res.script = bk
    if /Musical/.test bk => res.music = \ancient
    if cat.0 == \P => res.punct = \script
    if cat == \Sc => res.currency = \currency
    return res
  for k, th of THEMES
    if th.gate and !th.gate.some(([fl, re]) -> re.test f[fl]) => continue
    hit = th.rules.find(([s, fl, re]) -> re.test f[fl])
    if hit => res[k] = hit.0
    else if th.gate => res[k] = ''
  if !Object.keys(res).length and /(Pictographs|Transport and Map Symbols|Dingbats|Miscellaneous Symbols)/.test bk => res.sign = \misc
  if !Object.keys(res).length => res.misc = sh
  res

# ---- 小類名稱 ----
SUBS =
  arrow:
    emoji: {en: "Arrow Emoji", "zh-tw": "箭頭 emoji", ja: "矢印の絵文字"}
    pointer: {en: "Pointing Triangles and Media Buttons", "zh-tw": "指向三角形與播放鍵", ja: "向きを示す三角と再生ボタン"}
    harpoon: {en: "Harpoons", "zh-tw": "魚叉箭頭", ja: "銛 ( ハープーン )"}
    curved: {en: "Curved and Circular Arrows", "zh-tw": "彎曲與迴轉箭頭", ja: "曲がった矢印・回転矢印"}
    multi: {en: "Double, Paired and Multi-Headed Arrows", "zh-tw": "雙線、成對與多頭箭頭", ja: "二重・対・複数の矢印"}
    head: {en: "Arrowheads and Tails", "zh-tw": "箭頭頭與箭尾", ja: "矢じりと矢羽"}
    heavy: {en: "Bold, 3D and Decorative Arrows", "zh-tw": "粗、立體與裝飾箭頭", ja: "太い・立体・装飾の矢印"}
    simple: {en: "Other Arrows", "zh-tw": "其他箭頭", ja: "その他の矢印"}
  shape:
    circle: {en: "Circles", "zh-tw": "圓形", ja: "円"}
    square: {en: "Squares", "zh-tw": "方形", ja: "四角"}
    triangle: {en: "Triangles", "zh-tw": "三角形", ja: "三角"}
    polygon: {en: "Diamonds and Polygons", "zh-tw": "菱形與多邊形", ja: "ひし形・多角形"}
    cross: {en: "Crosses and Targets", "zh-tw": "十字與靶心", ja: "十字・ターゲット"}
    other: {en: "Other Shapes", "zh-tw": "其他圖形", ja: "その他の図形"}
  box:
    line: {en: "Box Drawing Lines", "zh-tw": "框線", ja: "罫線"}
    block: {en: "Blocks and Shades", "zh-tw": "方塊與網點", ja: "ブロック・網掛け"}
    braille: {en: "Braille Patterns", "zh-tw": "點字", ja: "点字"}
    legacy: {en: "Legacy Computing Graphics", "zh-tw": "舊式電腦圖形", ja: "レトロコンピューターの図形"}
    piece: {en: "Bracket Pieces", "zh-tw": "括號片段", ja: "括弧のパーツ"}
  digit:
    enclosed: {en: "Circled and Parenthesized Numbers", "zh-tw": "圈圈與括號數字", ja: "丸数字・括弧数字"}
    fraction: {en: "Fractions", "zh-tw": "分數", ja: "分数"}
    roman: {en: "Roman Numerals", "zh-tw": "羅馬數字", ja: "ローマ数字"}
    script: {en: "Superscript and Subscript Numbers", "zh-tw": "上下標數字", ja: "上付き・下付き数字"}
    other: {en: "Other Number Forms", "zh-tw": "其他數字形式", ja: "その他の数字"}
  letter:
    math: {en: "Math Alphanumerics (Bold, Italic, Script...)", "zh-tw": "數學花體英數 ( 粗體、斜體、草寫… )", ja: "数学用英数字 ( 太字・斜体・筆記体… )"}
    enclosed: {en: "Circled and Squared Letters", "zh-tw": "圈圈與框框字母", ja: "丸囲み・四角囲み文字"}
    width: {en: "Full-Width and Half-Width Forms", "zh-tw": "全形與半形", ja: "全角・半角"}
    script: {en: "Superscript and Subscript Letters", "zh-tw": "上下標字母", ja: "上付き・下付き文字"}
    letterlike: {en: "Letterlike Symbols", "zh-tw": "類字母符號", ja: "文字様記号"}
    regional: {en: "Regional Indicator Letters (for Flags)", "zh-tw": "國旗用區域字母", ja: "国旗用の地域指示文字"}
  punct:
    quote: {en: "Quotation Marks", "zh-tw": "引號", ja: "引用符"}
    bracket: {en: "Brackets", "zh-tw": "括號", ja: "括弧"}
    dash: {en: "Dashes and Hyphens", "zh-tw": "破折號與連字號", ja: "ダッシュ・ハイフン"}
    space: {en: "Spaces and Invisible Characters", "zh-tw": "空白與不可見字元", ja: "空白・見えない文字"}
    other: {en: "Other Punctuation", "zh-tw": "其他標點", ja: "その他の句読点"}
    script: {en: "Punctuation of Other Scripts", "zh-tw": "其他文字系統的標點", ja: "他の文字体系の句読点"}
  math:
    relation: {en: "Relations (Equal, Less, Greater)", "zh-tw": "關係 ( 等於、大小於 )", ja: "関係 ( 等号・不等号 )"}
    logic: {en: "Sets and Logic", "zh-tw": "集合與邏輯", ja: "集合・論理"}
    operator: {en: "Operators", "zh-tw": "運算", ja: "演算子"}
    geometry: {en: "Geometry and Angles", "zh-tw": "幾何與角度", ja: "幾何・角度"}
    other: {en: "Other Math Symbols", "zh-tw": "其他數學符號", ja: "その他の数学記号"}
  currency:
    currency: {en: "Currency Signs", "zh-tw": "貨幣符號", ja: "通貨記号"}
    money: {en: "Money Emoji", "zh-tw": "錢的 emoji", ja: "お金の絵文字"}
    unit: {en: "Units and Trademarks", "zh-tw": "單位與商標", ja: "単位・商標"}
  tech:
    keyboard: {en: "Keyboard and Interface", "zh-tw": "鍵盤與介面", ja: "キーボード・UI"}
    apl: {en: "APL and Engineering", "zh-tw": "APL 與工程製圖", ja: "APL・製図"}
    '': {en: "Other Technical Symbols", "zh-tw": "其他技術符號", ja: "その他の技術記号"}
  game:
    chess: {en: "Chess and Xiangqi", "zh-tw": "西洋棋與象棋", ja: "チェス・シャンチー"}
    card: {en: "Playing Cards", "zh-tw": "撲克牌", ja: "トランプ"}
    mahjong: {en: "Mahjong Tiles", "zh-tw": "麻將", ja: "麻雀牌"}
    domino: {en: "Dominoes and Dice", "zh-tw": "骨牌與骰子", ja: "ドミノ・サイコロ"}
    go: {en: "Go and Draughts", "zh-tw": "圍棋與跳棋", ja: "碁石・チェッカー"}
    sport: {en: "Sports", "zh-tw": "運動", ja: "スポーツ"}
    '': {en: "Game and Sport Emoji", "zh-tw": "遊戲與運動 emoji", ja: "ゲーム・スポーツの絵文字"}
  music:
    ancient: {en: "Historic Music Notation (Byzantine, Znamenny, Ancient Greek)", "zh-tw": "古樂譜 ( 拜占庭、俄羅斯聖詠、古希臘 )", ja: "古い記譜法 ( ビザンチン・ズナメニ・古代ギリシャ )"}
  cjk:
    enclosed: {en: "Circled and Parenthesized CJK", "zh-tw": "圈圈與括號漢字、韓文", ja: "丸囲み・括弧付きの漢字・ハングル"}
    telegraph: {en: "Telegraph Symbols for Months, Days and Hours", "zh-tw": "電報與日期", ja: "電報用の月・日・時"}
    word: {en: "Squared Japanese Words and Era Names", "zh-tw": "方框日文詞與年號", ja: "組文字・元号"}
    unit: {en: "Squared Unit Abbreviations", "zh-tw": "單位 ( 方框英文縮寫 )", ja: "単位の組文字"}
    radical: {en: "Radicals and Strokes", "zh-tw": "部首與筆畫", ja: "部首・筆画"}
    kanbun: {en: "Kanbun", "zh-tw": "漢文訓讀記號", ja: "漢文"}
    punct: {en: "CJK Punctuation and Symbols", "zh-tw": "中日韓標點與符號", ja: "和文の約物・記号"}
  mark:
    '': {en: "Combining Marks", "zh-tw": "組合附加符號", ja: "結合文字"}
    tone: {en: "Tone and Modifier Letters", "zh-tw": "聲調與修飾字母", ja: "声調・修飾文字"}
    accent: {en: "Spacing Accents", "zh-tw": "單獨的重音符號", ja: "単独のアクセント記号"}
  sign:
    recycle: {en: "Recycling", "zh-tw": "回收與環保", ja: "リサイクル"}
    map: {en: "Traffic and Map", "zh-tw": "交通與地圖", ja: "交通・地図"}
    warning: {en: "Warning and Safety", "zh-tw": "警告與安全", ja: "警告・安全"}
    license: {en: "License Symbols", "zh-tw": "授權與版權", ja: "ライセンス"}
    office: {en: "Communication, Computer and Office", "zh-tw": "通訊、電腦與辦公", ja: "通信・コンピューター・オフィス"}
    misc: {en: "Other Pictographs", "zh-tw": "其他小圖", ja: "その他のピクトグラム"}
  old:
    alchemy: {en: "Alchemy", "zh-tw": "煉金術", ja: "錬金術"}
    ancient: {en: "Ancient Roman and Greek", "zh-tw": "古羅馬與古希臘", ja: "古代ローマ・ギリシャ"}
    rite: {en: "Liturgical and Folk Religion", "zh-tw": "宗教儀式 ( 東正教、道教 )", ja: "典礼・民間信仰"}
    chess: {en: "Chess Notation", "zh-tw": "西洋棋記譜", ja: "チェスの棋譜記号"}
    phonetic: {en: "Phonetic and Dialect Notation", "zh-tw": "語音學與方言", ja: "音声学・方言の記号"}

# ---- 頁面: 每頁取哪些主題 ( 與小類 ) ----
# [主題, 小類 ( 選填, 只取這些 ), 過濾 ( 選填, 名稱或小標題要符合 )]
WEATHER = /\b(SUN|CLOUD|RAIN|UMBRELLA|SNOW|SNOWMAN|LIGHTNING|THUNDER|FOG|MIST|TORNADO|WIND|CYCLONE|RAINBOW|HAIL|MOON|SUNRISE|SUNSET|DROPLET|THERMOMETER)\b|Weather/i
GENDER = /\b(MALE|FEMALE|HERMAPHRODITE|NEUTER|MARRIAGE|DIVORCE|GENDER|TRANSGENDER|ANDROGYN)|Gender|Genealogical/i
PAGES =
  arrows: [['arrow']]
  stars: [['star']]
  hearts: [['heart']]
  'check-marks': [['check']]
  shapes: [['shape'], ['box', ['line', 'block']]]
  numbers: [['digit']]
  math: [['math']]
  currency: [['currency', ['currency', 'money']]]
  units: [['currency', ['unit']]]
  punctuation: [['punct', ['quote', 'bracket', 'dash', 'other']]]
  invisible: [['punct', ['space']]]
  music: [['music']]
  game: [['game']]
  weather: [['nature', null, WEATHER]]
  zodiac: [['nature', null, (-> !WEATHER.test it)]]
  gender: [['religion', null, GENDER]]
  flowers: [['flower']]
  hands: [['hand']]
  'box-drawing': [['box']]
  'fancy-letters': [['letter']]
  diacritics: [['mark']]
  cjk: [['cjk']]
  technical: [['tech']]
  religion: [['religion']]
  signs: [['sign']]
  yijing: [['yijing']]
  ancient: [['old']]
  scripts: [['script']]
# 沒有小類名稱的主題 ( 一整組 ): 組名用頁面名稱
THEME-NAME =
  star: {en: "More Stars", "zh-tw": "更多星形", ja: "その他の星"}
  heart: {en: "More Hearts", "zh-tw": "更多愛心", ja: "その他のハート"}
  check: {en: "More Check Marks and Crosses", "zh-tw": "更多打勾打叉", ja: "その他のチェック"}
  flower: {en: "Florals and Ornaments", "zh-tw": "花飾與裝飾紋", ja: "花・飾り模様"}
  hand: {en: "Hands and Fingers", "zh-tw": "手勢與手指", ja: "手・指"}
  nature: {en: "More Symbols", "zh-tw": "更多符號", ja: "その他の記号"}
  religion: {en: "Religious, Gender and Cultural Symbols", "zh-tw": "宗教、性別與文化符號", ja: "宗教・性別・文化の記号"}
  music: {en: "More Music Symbols", "zh-tw": "更多音樂符號", ja: "その他の音楽記号"}
  yijing: {en: "Yijing and Tai Xuan Jing", "zh-tw": "易經與太玄經", ja: "易経・太玄経"}

# 名稱: 首字大寫, 介系詞等小寫 ( LEFTWARDS ARROW WITH HOOK -> Leftwards Arrow with Hook )
SMALL = <[a an and as at by for from in into of on or over the then through to under with without]>
title = (s) -> s.toLowerCase!.split(' ').map((w, i) -> if i and w in SMALL => w else w.replace /(^|-)([a-z])/g, (m, a, b) -> a + b.toUpperCase!).join ' '

# 顯示用的 label ( 複製的內容仍是字元本身 ): 組合記號疊在 ◌ 上, 空白與格式控制字元用名稱縮寫 ( ZWSP )
item-of = (c) ->
  ch = String.fromCodePoint c
  n = {en: title NAME[c]}
  for l in <[zh-tw ja]> => if (x = cldr-name l, ch) => n[l] = x
  ret = {c: ch, n}
  if CAT[c].0 == \M => ret.label = "◌#ch"
  else if CAT[c] in <[Cf Zs Zl Zp Cc]> => ret.label = NAME[c].split(/[\s-]+/).map(-> it.0).join('').slice(0, 5)
  ret

# 頁面 yaml 已有的字 ( 單一字元, 去掉 FE0F )
js-yaml = require \js-yaml
have-of = (key) ->
  f = path.join root, "frontend/web/src/sections/symbols/#key.yaml"
  if !fs.exists-sync f => return new Set!
  d = js-yaml.load(fs.read-file-sync f, \utf8) or {}
  ret = new Set!
  for g in (d.groups or [])
    list = if g.items? => (if Array.isArray(g.items) => g.items else [g.items]) else []
    for it in list
      cs = if typeof it == \string => it.split /\s+/ else if it and it.c? => [String it.c] else []
      for x in cs => ret.add x.replace(/️/g, '')
  ret

# ---- 執行 ----
CLS = {}
for c in chars => CLS[c] = classify c
if REPORT
  cnt = {}
  for c in chars => for k of CLS[c] => cnt[k] = (cnt[k] or 0) + 1
  console.log "chars #{chars.length}", JSON.stringify(cnt)
  for c in chars when CLS[c].misc? => console.log "misc U+#{c.toString(16).toUpperCase!} #{NAME[c]} | #{SUBHEAD[c]}"

fs.mkdir-sync des, {recursive: true}
for key, picks of PAGES
  have = have-of key
  groups = {}
  order = []
  for [th, subs, filter] in picks
    rules = if th == \script => [] else (THEMES[th] or {}).rules or []
    for c in chars when (s = CLS[c][th])?
      if subs and !(s in subs) => continue
      if filter
        txt = NAME[c] + ' | ' + (SUBHEAD[c] or '')
        if (if typeof filter == \function => !filter(txt) else !filter.test txt) => continue
      ch = String.fromCodePoint c
      if have.has(ch) => continue
      gk = if th == \script => "script-#{s}" else "#th-#{s or 'all'}"
      if !groups[gk] =>
        name = if th == \script => {en: s} else if s and SUBS[th] and SUBS[th][s] => SUBS[th][s] else (SUBS[th] or {})[''] or THEME-NAME[th] or {en: th}
        groups[gk] = {key: "u-#{gk.toLowerCase!.replace /[^a-z0-9]+/g, '-'}", name, items: [], _o: [th, s]}
        order.push gk
      groups[gk].items.push item-of(c)
      have.add ch
  # 小類順序照規則順序, 其他文字系統依字數多的在前
  rank = (g) ->
    [th, s] = g._o
    if th == \script => return 1000 - g.items.length
    i = ((THEMES[th] or {}).rules or []).findIndex(-> it.0 == s)
    picks.findIndex(-> it.0 == th) * 100 + (if i < 0 => 99 else i)
  list = order.map(-> groups[it]).sort((a, b) -> rank(a) - rank(b)).map(-> delete it._o; it)
  n = list.reduce(((a, g) -> a + g.items.length), 0)
  # 一個符號一行 ( 改版時 diff 好讀 )
  out = list.map((g) ->
    head = JSON.stringify({key: g.key, name: g.name})
    "  #{head.slice 0, -1}, \"items\": [\n" + g.items.map(-> "    " + JSON.stringify it).join(',\n') + "\n  ]}"
  ).join(',\n')
  fs.write-file-sync path.join(des, "#key.json"), "{\"groups\": [\n#out\n]}\n"
  console.log "#{key.padEnd 16} +#n ( #{list.length} groups )"
