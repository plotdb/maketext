#!/usr/bin/env lsc
# 符號區首頁卡片的圖 ( /symbols/ 的 .mt-sym-card ): 每個符號頁一張, 用該頁的符號鋪滿, 整片斜 15 度, 微微的透視.
# 每個符號先量實際的字形大小 ( canvas measureText 的 ink box ) 再縮放到一樣大, 不會因字型不同而大小不一;
# 顯示不出來的字 ( 與未指派碼位畫出一樣的缺字方塊, 或是空白 ) 不用.
#
#   lsc tool/maketext/build-symbol-thumbs.ls [page ...]   # 不給頁面就全部重產
#
# 輸出 frontend/web/static/assets/symbols/thumb/<page>.webp ( W x H, 2 倍解析度 ). 字型用本機系統字型 ( 在 macOS 上產生 ).
# 依賴 ( puppeteer ) 放在 tool/maketext/package.json, 先在此目錄 npm install.
# 符號來源與鋪排方式見 symbol-plane.ls ( 與 build-og.ls 的分享圖共用 )
require! <[fs path puppeteer]>
{items-of, fill, WIDE, FONTS, sec} = require './symbol-plane.ls'

des = path.resolve __dirname, '../../frontend/web/static/assets/symbols/thumb'
[W, H, SCALE] = [360, 200, 2]

page-html = (items, wide) -> """
<!doctype html><html><head><meta charset="utf-8"><style>
html, body { margin: 0; background: \#fff; }
\#box { width: #{W}px; height: #{H}px; position: relative; overflow: hidden;
  background: linear-gradient(160deg, \#f7f9fc, \#eef2f7); }
\#plane { position: absolute; left: 50%; top: 50%; display: grid; gap: 6px 10px;
  grid-template-columns: repeat(#{if wide => 9 else 21}, #{if wide => 86 else 28}px);
  transform: translate(-50%, -50%) perspective(700px) rotateX(16deg) rotateZ(-15deg) scale(1.08); transform-origin: 50% 50%; }
\#plane span { display: flex; align-items: center; justify-content: center; height: 28px; white-space: pre; color: \#2a2f36;
  font-family: #FONTS; }
</style></head><body><div id="box"><div id="plane"></div></div></body></html>
"""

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
    # 目標大小: ink box 的寬高都不超過 tw / th ( 寬的格子以寬度為主 )
    opt = if wide => {cols: 9, rows: 14, tw: 74, th: 16, max: 72} else {cols: 21, rows: 14, tw: 19, th: 19, max: 72}
    n = await page.evaluate fill, items, opt
    box = await page.$ '#box'
    await box.screenshot {path: path.join(des, "#key.webp"), type: \webp, quality: 82}
    console.log "#{key.padEnd 18} #n symbols"
  await browser.close!
