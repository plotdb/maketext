#!/usr/bin/env lsc
# 塔羅牌 ( /fortune/tarot/, frontend/web/src/sections/fortune/tarot.yaml ) 的牌面圖, 以 AI 生成
#
#   NODE_OPTIONS=--use-system-ca lsc tool/maketext/gen-tarot.ls [-f] [slug ...]
#
# 78 張牌與牌背 ( back ) 以本地的 imagelab ( 環境變數 IMAGELAB, 預設 https://imagelab.mssh.loco, REST API 見其 /docs )
# 生成, 轉成 webp ( 640x1088, cwebp -q 82, 需要 brew install webp ) 存到 frontend/web/static/assets/fortune/tarot/<slug>.webp
#  - 預設只生成還沒有圖的牌; -f 全部重新生成 ( 沿用各牌目前的 seed )
#  - 指定 slug 時重新生成這些牌, 並換下一個 seed ( 圖裡出現文字 / 肢體錯誤 / 風格跑掉時用 ), 重試的提詞多加 RETRY-HINT, 最多重試 2 次
#  - seed = BASE + 序號 * 10 + 重試次數 ( 序號: 大阿爾克那 0-21, 權杖 / 聖杯 / 寶劍 / 錢幣依序 22-77, 牌背 78 )
#  - 每張牌實際的 model / mode / steps / seed / prompt 記在同目錄的 meta.json, 可重現
# 提詞 = 共用的風格 ( STYLE, 依花色換配色 ) + 各牌的場景描述 ( 本站自行撰寫, 依傳統牌義的象徵, 不指定任何既有牌組或畫家 )
# 牌名與編號不畫在圖上 ( 圖不分語言, 由頁面疊上去 )
# imagelab 用區網的憑證, node 要 --use-system-ca 才認得 ( 不要關掉憑證檢查 )
require! <[fs path os child_process]>

des = path.resolve __dirname, '../../frontend/web/static/assets/fortune/tarot'
meta-file = path.join des, 'meta.json'
IMAGELAB = process.env.IMAGELAB or 'https://imagelab.mssh.loco'
MODEL = \moss
MODE = 'akhaliq 4 步（推薦）'
STEPS = 4
[W, H] = [640, 1088]
BASE = 7800

args = process.argv.slice(2).filter -> !/\.ls$/.test(it)
force = \-f in args
picked = args.filter -> it != \-f

# 配色: 大阿爾克那深夜藍與金, 小阿爾克那依花色
PALETTE =
  major: 'rich palette of deep midnight blue and burnished gold with jewel accents of crimson, emerald and ivory'
  wands: 'warm palette of flame orange, vermilion red, amber and burnished gold against a dusky indigo sky'
  cups: 'cool palette of ocean blue, teal, aquamarine and pearl white with gold accents'
  swords: 'palette of silver, steel blue, slate grey and pale sky blue with gold accents'
  pentacles: 'palette of forest green, moss, olive and rich gold with warm earth brown'
# 重試時加在提詞後面 ( 依重試次數 ): 框上的圓形徽飾常被畫成羅馬數字.
# 第一次重試明講 no roman numerals 反而更常畫出數字, 第二次改成只描述徽飾裡要放什麼
RETRY-HINT =
  ''
  'the ornamental medallions on the border hold only gemstones and leaf ornaments, no roman numerals, no digits, no glyphs'
  'every round medallion on the border holds a single faceted gemstone'
STYLE = (suit) -> "tarot card illustration, art nouveau style, ornate thin gold line border, #{PALETTE[suit]}, flat elegant shading, fine detailed linework, symmetrical composition, full card, no text, no letters, no numbers, no watermark"

MAJOR =
  'the-fool': 'a carefree young traveler in a flowing patterned tunic stepping toward the edge of a sunlit cliff, holding a white rose, a small bundle tied to a staff over the shoulder, a little white dog leaping at the heels, bright sun and distant snowy mountains'
  'the-magician': 'a robed magician standing at a stone table, one hand raising a glowing wand to the sky and the other pointing to the ground, a cup, a sword, a golden coin and a wooden wand laid on the table, a soft golden halo of light above the head, red roses and white lilies around'
  'the-high-priestess': 'a serene veiled priestess seated between a black pillar and a white pillar, a crescent moon at her feet, a horned lunar crown, a rolled scroll half hidden in her lap, a curtain embroidered with pomegranates behind her, still water beyond'
  'the-empress': 'a gentle crowned empress reclining on soft cushions in a lush garden, a crown of twelve small stars, a flowing gown patterned with pomegranates, a golden wheat field in front, a waterfall and cypress forest behind, a heart-shaped shield resting beside her'
  'the-emperor': 'a bearded emperor in armor and a red robe seated on a massive stone throne carved with ram heads, holding an ankh scepter and a golden orb, rugged red mountains behind'
  'the-hierophant': 'a robed high priest wearing a tall triple crown seated between two stone pillars, raising one hand in blessing and holding a triple-cross staff, two crossed golden keys at his feet, two kneeling monks before him'
  'the-lovers': 'a winged angel radiating light in the sky above two lovers in simple flowing robes standing in a garden, a tree of flames behind the man and a fruit tree with a coiled serpent behind the woman, a tall mountain between them'
  'the-chariot': 'a crowned charioteer in armor standing in a canopied chariot decorated with stars, holding a wand of command, a black sphinx and a white sphinx lying before the chariot, a walled city behind'
  'strength': 'a calm woman in a white gown with a garland of flowers gently closing the jaws of a golden lion, a soft golden halo above her head, green meadow and a distant blue mountain'
  'the-hermit': 'an old hooded hermit in a grey cloak standing alone on a snowy mountain peak at night, holding up a lantern with a glowing six-pointed star inside, leaning on a long staff'
  'wheel-of-fortune': 'a great golden wheel with ornate geometric spokes turning among clouds, a sphinx holding a sword sitting on top, a serpent descending on one side and a jackal-headed figure rising on the other, a winged lion, an eagle, a bull and an angel in the four corners'
  'justice': 'a crowned judge in a red robe seated between two grey pillars, holding an upright double-edged sword in the right hand and balanced golden scales in the left, a purple curtain behind'
  'the-hanged-man': 'a serene young man hanging upside down by one foot from a living T-shaped wooden tree, the other leg bent behind the knee, hands behind his back, a golden halo glowing around his head, calm expression'
  'death': 'a skeleton knight in black armor riding a white horse, carrying a black banner with a white five-petaled rose, a fallen golden crown on the ground and a child offering flowers, the sun rising between two towers on the horizon'
  'temperance': 'a winged angel in a white robe with one foot on land and one foot in a pool, pouring a shimmering stream of water between two golden cups, irises by the water, a path winding to distant mountains under a radiant crown of light'
  'the-devil': 'a horned goat-headed winged demon perched on a black pedestal holding a downturned torch, a man and a woman with small horns standing below with loose chains around their necks tied to the pedestal, dark cavern'
  'the-tower': 'a tall stone tower on a rocky peak struck by a jagged lightning bolt, its golden crown blasted off the top, flames bursting from the windows, two figures falling through a dark stormy sky among golden sparks'
  'the-star': 'a graceful kneeling woman in a flowing translucent gown pouring water from two jugs, one into a pool and one onto the land, a large radiant eight-pointed star in the night sky with seven smaller stars around it, an ibis bird on a tree'
  'the-moon': 'a large full moon with a serene face shining over a winding path between two stone towers, a dog and a wolf howling at the moon, a crayfish emerging from a pool, golden dew drops falling'
  'the-sun': 'a radiant golden sun with a smiling face, a joyful child wearing a flower crown riding a white horse and waving a plain red banner, tall sunflowers over a garden wall'
  'judgement': 'a great winged angel in the clouds blowing a long golden trumpet hung with a plain flag bearing a red cross, people rising with open arms from stone coffins floating on the sea, snowy mountains behind'
  'the-world': 'a dancing figure wrapped in a violet sash floating inside a large oval laurel wreath tied with red ribbons, holding a wand in each hand, an angel, an eagle, a lion and a bull in the four corners among clouds'
MINOR =
  wands:
    ace: 'a hand emerging from a glowing cloud holding a single sprouting wooden wand with fresh green leaves, a castle on a hill and a river in the landscape below'
    two: 'a nobleman standing on a castle battlement holding a small globe and a wooden staff, a second staff fixed to the wall, looking out over the sea and green hills at sunset'
    three: 'a cloaked figure standing on a cliff top beside three tall wooden staves planted in the ground, watching ships sail across a golden sea toward distant mountains'
    four: 'four tall wooden staves topped with a garland of flowers and fruit forming a festive gateway, two joyful figures raising bouquets, a castle behind'
    five: 'five young people in colorful tunics clashing wooden staves in a playful chaotic skirmish on open ground'
    six: 'a victorious rider on a white horse wearing a laurel wreath, holding a staff topped with a laurel wreath, a cheering crowd raising wooden staves around him'
    seven: 'a determined young man standing on a hilltop holding one wooden staff, defending against six staves rising from below the ledge'
    eight: 'eight wooden staves flying swiftly in parallel through a clear sky over a river and rolling green hills'
    nine: 'a weary bandaged guard leaning on a wooden staff, watchful, a row of tall staves standing behind him like a fence'
    ten: 'a man bent forward carrying a heavy bundle of ten wooden staves in his arms, walking toward a distant village'
    page: 'a young page in a flame-patterned tunic and feathered cap standing among sand dunes, gazing with curiosity at a tall sprouting wooden staff'
    knight: 'a knight in armor with a flame-plumed helmet riding a rearing chestnut horse across a desert, holding a sprouting wooden staff, tunic decorated with salamanders'
    queen: 'a queen seated on a throne carved with lions, holding a sprouting wooden staff and a sunflower, a black cat sitting at her feet, warm sunlit sky'
    king: 'a king in a flame-colored robe seated on a throne decorated with lions and salamanders, holding a sprouting wooden staff, a small lizard beside him'
  cups:
    ace: 'a hand emerging from a cloud holding a golden chalice overflowing with five streams of water, a white dove descending toward the cup, water lilies on a calm pond below'
    two: 'a young man and a young woman exchanging golden cups in a pledge, a winged lion head above a caduceus between them, a house on green hills'
    three: 'three young women in flowing dresses dancing in a circle and raising golden cups in a toast, harvest fruits and pumpkins at their feet'
    four: 'a young man sitting under a tree with arms crossed, gazing at three cups on the grass, while a hand from a cloud offers him a fourth cup'
    five: 'a figure in a black cloak bowing in sorrow over three spilled cups, two full cups still standing behind, a river and a bridge leading to a distant castle'
    six: 'two children in an old village courtyard, one offering the other a cup filled with white flowers, more cups with flowers around them'
    seven: 'a silhouetted figure facing seven golden cups floating in clouds, each holding a different vision: a castle, jewels, a laurel wreath, a dragon, a snake and a veiled figure'
    eight: 'a cloaked traveler with a staff walking away from eight stacked golden cups toward rocky mountains under a crescent moon'
    nine: 'a contented well-dressed man sitting on a bench with arms folded and smiling, nine golden cups displayed in an arc on a draped shelf behind him'
    ten: 'a happy couple with arms raised toward a rainbow of golden cups arching across the sky, two children dancing beside them, a cozy house on green hills by a river'
    page: 'a young page in a tunic patterned with lotus flowers standing by the sea, holding a golden cup from which a small fish peeks out'
    knight: 'a knight in shining armor with a winged helmet riding a calm white horse at a slow pace, holding out a golden cup, a gentle river and green hills'
    queen: 'a queen seated on an ornate throne carved with sea nymphs at the water edge, gazing into an elaborate covered golden chalice, waves at her feet'
    king: 'a king seated on a stone throne floating on a rough sea, holding a golden cup and a short scepter, a ship and a leaping dolphin in the background'
  swords:
    ace: 'a hand emerging from a cloud gripping an upright silver sword, its tip crowned with a golden crown hung with olive and palm branches, jagged mountains below'
    two: 'a blindfolded woman in a white robe seated on a stone bench by the sea at night, holding two crossed swords over her chest, a crescent moon above'
    three: 'a large red heart pierced by three silver swords against a stormy grey sky with falling rain'
    four: 'a knight in armor lying at rest with hands together in prayer on a stone tomb in a quiet chapel, one sword beneath him, three swords mounted on the wall above'
    five: 'a smirking young man gathering three swords, two more swords lying on the ground, two defeated figures walking away toward the sea under a jagged windy sky'
    six: 'a ferryman poling a small boat across the water toward a distant calm shore, a cloaked woman and a child seated in the boat, six swords standing upright in the bow'
    seven: 'a sly figure tiptoeing away from a colorful military camp carrying five swords in his arms, glancing back, two swords left standing in the ground'
    eight: 'a woman bound and blindfolded standing in a marsh surrounded by eight swords planted in the ground like a fence, a castle on a cliff in the distance'
    nine: 'a person sitting up in bed with face buried in hands in a dark room, nine swords hanging horizontally on the black wall behind, a quilt patterned with roses'
    ten: 'a figure lying face down on the shore with ten swords in the back, a dark sky above but a golden dawn breaking over calm water on the horizon'
    page: 'a young page with windswept hair standing on a hilltop holding a sword raised in both hands, clouds racing and birds flying in a windy sky'
    knight: 'a knight in armor charging forward at full gallop on a white horse, sword raised high, trees bent and clouds torn by the wind'
    queen: 'a stern but fair queen seated on a stone throne carved with butterflies high above the clouds, holding an upright sword in one hand and extending the other, a single bird in the sky'
    king: 'a king seated squarely on a throne facing forward, holding an upright double-edged sword, wearing a blue robe, the throne carved with butterflies, tall cypress trees and clouds behind'
  pentacles:
    ace: 'a hand emerging from a cloud holding a large golden coin engraved with a five-pointed star, above a lush garden with a hedge arch of white lilies leading to distant mountains'
    two: 'a dancing young man in a tall hat juggling two golden coins joined by a long looping green ribbon, ships riding high waves behind him'
    three: 'a stonemason standing on a bench carving a stone arch inside a cathedral, a monk and an architect holding plans beside him, golden coins carved into the arch'
    four: 'a crowned man seated on a stone block clutching a golden coin to his chest, one coin on his crown and one under each foot, a city behind him'
    five: 'two poor figures in ragged clothes, one on crutches, trudging through falling snow past a glowing stained glass church window patterned with golden coins'
    six: 'a wealthy merchant holding a balanced pair of scales in one hand and giving coins to two kneeling beggars, golden coins floating above'
    seven: 'a farmer leaning on a hoe gazing thoughtfully at a lush green vine bearing seven golden coins like fruit'
    eight: 'a young craftsman sitting at a workbench carefully engraving a golden coin with hammer and chisel, finished coins displayed on a tall post beside him'
    nine: 'an elegant woman in a robe embroidered with flowers standing in a lush vineyard heavy with grapes, a hooded falcon on her gloved hand, golden coins among the vines, a manor in the distance'
    ten: 'an old patriarch in a richly patterned robe sitting beneath a stone archway with two white dogs, a young couple and a child nearby, golden coins glowing in the air, a castle courtyard'
    page: 'a young page standing in a blooming green meadow, holding up a golden coin with both hands and gazing at it intently, plowed fields and a small grove behind'
    knight: 'a knight in dark armor sitting still on a heavy black draft horse, holding a golden coin, overlooking neatly plowed fields'
    queen: 'a queen seated on a throne carved with fruit and goat heads in a flowering garden, cradling a golden coin in her lap, a rabbit at her feet, roses arching above'
    king: 'a king in a robe embroidered with grapevines seated on a throne carved with bull heads, holding a golden coin and a scepter, a castle behind, grapes all around him'
BACK = 'tarot card back design, perfectly symmetrical ornate celestial pattern, a radiant golden sun at the center, a crescent moon above and below, scattered stars, mandala of thin gold lines, no figures'

# 全部 79 張: [slug, 花色, 場景]
cards = [[slug, \major, scene] for slug, scene of MAJOR]
for suit, ranks of MINOR => for rank, scene of ranks => cards.push ["#{rank}-of-#{suit}", suit, scene]
cards.push [\back, \major, BACK]
if cards.length != 79 => throw new Error "expect 79 cards, got #{cards.length}"
for s in picked => if !cards.find(-> it.0 == s) => throw new Error "unknown slug #s"

generate = (opt) ->>
  r = await fetch "#IMAGELAB/api/generate", do
    method: \POST
    headers: {'Content-Type': 'application/json'}
    body: JSON.stringify({format: \png} <<< opt)
  ret = await r.json!
  if !(r.ok and ret.url) => throw new Error "imagelab: #{JSON.stringify(ret.detail or ret)}"
  img = await fetch "#IMAGELAB#{ret.url}"
  {ret, buf: Buffer.from(await img.array-buffer!)}

main = ->>
  meta = if fs.exists-sync meta-file => JSON.parse(fs.read-file-sync meta-file) else {}
  models = {}
  for m in (await (await fetch "#IMAGELAB/api/models").json!) => models[m.key] = m
  if !(models[MODEL] and models[MODEL].modes.find(-> it.label == MODE)) => throw new Error "imagelab: no #MODEL / #MODE"
  tmp = path.join os.tmpdir!, "gen-tarot-#{process.pid}.png"
  made = 0
  for [slug, suit, scene], i in cards =>
    file = path.join des, "#slug.webp"
    old = meta[slug]
    retry = if old => old.retry or 0 else 0
    exists = fs.exists-sync file
    if picked.length =>
      if !(slug in picked) => continue
      # 已有圖: 換下一個 seed
      if old and exists => retry++
    else if exists and !force => continue
    prompt = "#{STYLE suit}, #scene" + (if retry => ", #{RETRY-HINT[Math.min retry, RETRY-HINT.length - 1]}" else '')
    opt = {model: MODEL, mode: MODE, steps: STEPS, width: W, height: H, seed: BASE + i * 10 + retry, prompt}
    console.log "[gen-tarot] #slug ( seed #{opt.seed} ) ..."
    {ret, buf} = await generate opt
    fs.write-file-sync tmp, buf
    child_process.exec-file-sync \cwebp, <[-quiet -q 82 -resize]> ++ [W, H, tmp, \-o, file]
    meta[slug] = {file: "#slug.webp"} <<< opt <<< {seed: ret.seed ? opt.seed, retry}
    made++
    # 每張都寫入, 中斷後重跑不必重來
    fs.write-file-sync meta-file, JSON.stringify(meta, null, 1)
  if fs.exists-sync tmp => fs.unlink-sync tmp
  console.log "[gen-tarot] #made generated -> #{path.relative process.cwd!, des}"

main!catch (e) -> console.error "[gen-tarot] failed:", e; process.exit 1
