#!/usr/bin/env lsc
# 符號區首頁卡片的圖 ( /symbols/ 的 .mt-sym-card ): 每個符號頁一張, 用該頁的符號鋪滿, 整片斜 15 度, 微微的透視.
# 每個符號先量實際的字形大小 ( canvas measureText 的 ink box ) 再縮放到一樣大, 不會因字型不同而大小不一;
# 顯示不出來的字 ( 與未指派碼位畫出一樣的缺字方塊, 或是空白 ) 不用.
#
#   lsc tool/maketext/build-symbol-thumbs.ls [page ...]   # 不給頁面就全部重產
#
# 輸出 frontend/web/static/assets/symbols/thumb/<page>.webp ( W x H, 2 倍解析度 ). 字型用本機系統字型 ( 在 macOS 上產生 ).
# 依賴 ( puppeteer ) 放在 tool/maketext/package.json, 先在此目錄 npm install.
# 符號來源: 頁面 yaml 的 sample, groups, 以及 Unicode 補充資料 ( sections/symbols/unicode/<page>.json ); emoji 頁取自 _emoji-data.pug
require! <[fs path puppeteer js-yaml]>

src = path.resolve __dirname, '../../frontend/web/src'
sec = path.join src, 'sections/symbols'
des = path.resolve __dirname, '../../frontend/web/static/assets/symbols/thumb'
[W, H, SCALE] = [360, 200, 2]
# 長的項目 ( 顏文字 / 分隔線 / 名字裝飾 ... ) 的頁面: 格子寬一點
WIDE = <[kaomoji taiwan-emoticons ptt dividers bio stylish-name cute invisible]>
# 看不見的字元 ( 同 pug/symbols/_mixins.pug )
INV = /^[\s­͏؜ᅟᅠ឴឵᠎ -‏ -  -⁯⠀　ㅤ﻿ﾠ]+$/

MARK = new RegExp '^\\p{M}', \u
# 一頁的符號: sample, groups ( yaml ), Unicode 補充資料 ( 依序, 不重複 )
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
  add = (c) ->
    c = String(c or '').trim!
    if !c or INV.test(c) or /\n/.test(c) or c in out => return
    # 組合記號單獨畫不出來, 用顯示用的 ◌ 形式
    if MARK.test c => c = "◌#c"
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

page-html = (items, wide) -> """
<!doctype html><html><head><meta charset="utf-8"><style>
html, body { margin: 0; background: \#fff; }
\#box { width: #{W}px; height: #{H}px; position: relative; overflow: hidden;
  background: linear-gradient(160deg, \#f7f9fc, \#eef2f7); }
\#plane { position: absolute; left: 50%; top: 50%; display: grid; gap: 6px 10px;
  grid-template-columns: repeat(#{if wide => 9 else 21}, #{if wide => 86 else 28}px);
  transform: translate(-50%, -50%) perspective(700px) rotateX(16deg) rotateZ(-15deg) scale(1.08); transform-origin: 50% 50%; }
\#plane span { display: flex; align-items: center; justify-content: center; height: 28px; white-space: pre; color: \#2a2f36;
  font-family: system-ui, "Apple Symbols", "Apple Color Emoji", "PingFang TC", "Hiragino Sans", "Noto Sans Symbols 2", sans-serif; }
</style></head><body><div id="box"><div id="plane"></div></div></body></html>
"""

# 頁面裡執行: 去掉畫不出來的字, 每個字縮放到一樣大, 鋪滿 ( 列與列錯開, 深淺不一 )
fill = (items, wide) ->
  FONT = getComputedStyle(document.querySelector '#plane').fontFamily
  cv = document.createElement \canvas
  # ( 在瀏覽器裡執行, 不能用 <<< 等需要 LiveScript helper 的寫法 )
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
  seed = 7
  rnd = -> seed := (seed * 1103515245 + 12345) .&. 0x7fffffff; seed / 0x7fffffff
  for i from ok.length - 1 til 0 by -1
    j = Math.floor rnd! * (i + 1)
    [ok[i], ok[j]] = [ok[j], ok[i]]
  # 目標大小: ink box 的寬高都不超過 T ( 寬的格子以寬度為主 )
  [TW, TH] = if wide => [74, 16] else [19, 19]
  size = {}
  for c in ok
    m = cx.measureText c
    w = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) or 40
    h = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) or 40
    size[c] = Math.max 8, Math.min(72, 40 * Math.min(TW / w, TH / h))
  plane = document.querySelector '#plane'
  cols = if wide => 9 else 21
  rows = if wide => 14 else 14
  for r from 0 til rows => for k from 0 til cols
    c = ok[(r * cols + k) % ok.length]
    s = document.createElement \span
    s.textContent = c
    s.style.fontSize = "#{size[c]}px"
    s.style.opacity = 0.55 + 0.45 * (((r * 7 + k * 13) % 10) / 10)
    plane.appendChild s
  ok.length

do ->>
  keys = process.argv.slice(2).filter(-> !/\.ls$/.test it)
  if !keys.length => keys = fs.readdir-sync(sec).filter(-> /^[a-z0-9-]+\.yaml$/.test(it) and it != 'index.yaml').map(-> it.replace /\.yaml$/, '')
  fs.mkdir-sync des, {recursive: true}
  browser = await puppeteer.launch!
  page = await browser.new-page!
  await page.set-viewport {width: W, height: H, device-scale-factor: SCALE}
  for key in keys
    items = items-of key
    if !items.length => console.log "skip #key ( no symbols )"; continue
    wide = key in WIDE
    await page.set-content page-html(items, wide)
    n = await page.evaluate fill, items, wide
    box = await page.$ '#box'
    await box.screenshot {path: path.join(des, "#key.webp"), type: \webp, quality: 82}
    console.log "#{key.padEnd 18} #n symbols"
  await browser.close!
