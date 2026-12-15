# 符號頁的斜排圖共用: build-symbol-thumbs.ls ( 區首頁卡片圖 ) 與 build-og.ls ( 分享圖 ) 用
#   items-of(key): 一頁的符號 ( 頁面 yaml 的 sample, groups, Unicode 補充資料; emoji 頁取自 _emoji-data.pug )
#   fill(items, opt): 在 puppeteer 頁面裡執行, 把符號鋪到 #plane ( 去掉畫不出來的字, 每個字縮放到一樣大, 打散 )
#     opt: cols, rows, tw / th ( 字的 ink box 目標寬高 ), max ( 字級上限 ), seed
require! <[fs path js-yaml]>

src = path.resolve __dirname, '../../frontend/web/src'
sec = path.join src, 'sections/symbols'
# 長的項目 ( 顏文字 / 分隔線 / 名字裝飾 ... ) 的頁面: 格子寬一點
WIDE = <[kaomoji taiwan-emoticons ptt dividers bio stylish-name cute invisible]>
# 看不見的字元 ( 同 pug/symbols/_mixins.pug )
INV = /^[\s\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180e\u2000-\u200f\u2028-\u202f\u205f-\u206f\u2800\u3000\u3164\ufeff\uffa0]+$/
MARK = new RegExp '^\\p{M}', \u

items-of = (key) ->
  d = js-yaml.load(fs.read-file-sync path.join(sec, "#key.yaml"), \utf8) or {}
  u = path.join sec, \unicode, "#key.json"
  groups = (d.groups or []) ++ (if fs.exists-sync(u) => JSON.parse(fs.read-file-sync u, \utf8).groups else [])
  # 總表: 取所列各頁的符號
  if d.from => return d.from.reduce(((a, k) -> a ++ items-of(k).slice(0, 40)), [])
  # 空白與隱形字元: 圖上看不見, 改用縮寫 ( label, 例: ZWSP )
  if key == \invisible
    return Array.from(new Set(groups.reduce(((a, g) -> a ++ (if Array.isArray(g.items) => g.items else [])), []).map(-> it and it.label).filter(-> it)))
  out = []
  nb = 0
  add = (c) ->
    c = String(c or '').trim!
    if !c or INV.test(c) or /\n/.test(c) or c in out => return
    # 組合記號單獨畫不出來: 附加符號頁疊在字母上 ( 輪流用幾個字母, 圖上比較好認 ), 其它頁用顯示用的 ◌ 形式
    if key == \diacritics and /^◌/.test(c) => c = c.slice 1
    # ( 系統字型只有常用的重音 ( 上方 U+0300 - 0315, 下方 0323 - 0331 ) 疊得好, 其它的會畫成橫條的替代字形, 不用 )
    if key == \diacritics and MARK.test(c) and !/^[\u0300-\u0315\u0323-\u0331]$/.test(c) => return
    # ( 中文聲調符號 U+A700 - A716 筆畫小, 放大後斜排看起來像一疊橫線, 也不用 )
    if key == \diacritics and /[\ua700-\ua716]/.test(c) => return
    if MARK.test c => c = (if key == \diacritics => 'aeonuy'[nb++ % 6] else '◌') + c
    if Array.from(c).length > (if key in WIDE => 12 else 3) => return
    out.push c
  if d.sample => String(d.sample).split(/\s+/).map add
  for g in groups
    list = if g.items? => (if Array.isArray(g.items) => g.items else [g.items]) else []
    for it in list
      if out.length >= 2000 => break
      # 多行字串一行一個 ( 顏文字可含空白 ), 否則以空白分隔
      if typeof it == \string => it.split(if /\n/.test(it) => /\n/ else /\s+/).map add
      else if it and it.c? => add(if typeof it.c == \object => it.c.en else if it.label and /^◌/.test(it.label) => it.label else it.c)
  if key == \emoji
    m = /var EMOJI = (\{.*\});?\s*$/m.exec fs.read-file-sync(path.join(src, 'pug/symbols/_emoji-data.pug'), \utf8)
    if m => for g in JSON.parse(m.1).groups => for s in g.subs => add s.list.0.0
  out

# ( 在瀏覽器裡執行, 不能用 <<< 等需要 LiveScript helper 的寫法 )
fill = (items, opt) ->
  plane = document.querySelector '#plane'
  FONT = getComputedStyle(plane).fontFamily
  cv = document.createElement \canvas
  cv.width = 160
  cv.height = 80
  cx = cv.getContext \2d, {willReadFrequently: true}
  cx.font = "40px #{FONT}"
  cx.textBaseline = \alphabetic
  hash = (c) ->
    cx.clearRect 0, 0, 160, 80
    cx.fillText c, 10, 56
    px = cx.getImageData(0, 0, 160, 80).data
    h = 0; any = false
    for i from 3 til px.length by 4 => if px[i] => any = true; h = (h * 31 + px[i] + i) .|. 0
    if any => h else null
  tofu = hash String.fromCharCode(0x378)
  # 缺字: 空白, 與未指派碼位一樣的方塊, 或好幾個字畫出一模一樣的圖 ( macOS 的 LastResort 字型依區塊畫的替代字形 )
  hs = items.map hash
  cnt = {}
  for h in hs when h? => cnt[h] = (cnt[h] or 0) + 1
  ok = items.filter (c, i) -> (h = hs[i])? and h != tofu and cnt[h] < 3
  if !ok.length => ok = items
  # 打散 ( 固定的亂數種子, 每次產生一樣 ), 同一組的符號不會擠在一起
  seed = opt.seed or 7
  rnd = -> seed := (seed * 1103515245 + 12345) .&. 0x7fffffff; seed / 0x7fffffff
  for i from ok.length - 1 til 0 by -1
    j = Math.floor rnd! * (i + 1)
    [ok[i], ok[j]] = [ok[j], ok[i]]
  # 目標大小: ink box 的寬高都不超過 tw / th
  size = {}
  for c in ok
    m = cx.measureText c
    w = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) or 40
    h = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) or 40
    size[c] = Math.max 8, Math.min(opt.max, 40 * Math.min(opt.tw / w, opt.th / h))
  for r from 0 til opt.rows => for k from 0 til opt.cols
    c = ok[(r * opt.cols + k) % ok.length]
    s = document.createElement \span
    s.textContent = c
    s.style.fontSize = "#{size[c]}px"
    s.style.opacity = 0.55 + 0.45 * (((r * 7 + k * 13) % 10) / 10)
    plane.appendChild s
  ok.length

# 斜排的字型 ( 本機系統字型, 在 macOS 上產生 )
FONTS = 'system-ui, "Apple Symbols", "Apple Color Emoji", "PingFang TC", "Hiragino Sans", "Noto Sans Symbols 2", sans-serif'

module.exports = {items-of, fill, WIDE, FONTS, sec}
