#!/usr/bin/env lsc
# 首頁的 Font Maker 廣告 ( 效果列表 font to svg 下面一行, src/ls/editor/index.ls 的 gallery-rows ) 用的兩張圖:
# 同一段字用原字型 ( before ) 與套了效果的首頁卡片字型 ( after, build-font-maker.ls 產生的 woff2 ) 畫成 svg 外框.
#
#   lsc tool/maketext/build-font-maker-ad.ls [effect] [text]    ( 預設 slice "FONT" )
#
# 輸出 frontend/web/static/assets/img/landing/font-maker-before.svg / font-maker-after.svg
require! <[fs path wawoff2]>

web = path.resolve __dirname, '../../frontend/web'
XFL = 'https://xlfont.maketext.io/links/'
[key = \slice, text = \FONT] = process.argv.slice(2).filter -> !/\.ls$/.test(it)
meta = JSON.parse fs.read-file-sync(path.join web, 'static/js/font-maker/meta.json')
e = meta.effects.find -> it.key == key
if !e => console.error "effect not found: #key"; process.exit 1
opentype = require path.join(web, 'node_modules/@plotdb/opentype.js/dist/opentype.js')
des = path.join web, 'static/assets/img/landing'

# 字的外框轉成 svg, viewBox 貼齊外框 ( 留一點邊 )
# after 用首頁卡片同樣的紫紅到紫漸層 ( font-maker.styl 的 .fm-home-sample )
GRAD = '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d62f9b"/><stop offset="1" stop-color="#8b3fd9"/></linearGradient></defs>'
to-svg = (otf, color, defs = '') ->
  p = otf.getPath text, 0, 0, 100
  b = p.getBoundingBox!
  pad = 4
  vb = [b.x1 - pad, b.y1 - pad, b.x2 - b.x1 + pad * 2, b.y2 - b.y1 + pad * 2].map(-> +it.toFixed 1).join ' '
  """<svg xmlns="http://www.w3.org/2000/svg" viewBox="#vb">#defs<path fill="#color" d="#{p.toPathData 1}"/></svg>"""

f = e.font
before = fetch(XFL + encodeURI("#{f.name}/#{f.style}/#{f.weight}") + '.ttf').then -> it.array-buffer!
after = wawoff2.decompress fs.read-file-sync(path.join web, "static/assets/font-maker/#key.woff2")
Promise.all [before, after]
  .then ([a, b]) ->
    fs.write-file-sync path.join(des, 'font-maker-before.svg'), to-svg(opentype.parse(a), '#555')
    fs.write-file-sync path.join(des, 'font-maker-after.svg'), to-svg(opentype.parse(Uint8Array.from(b).buffer), 'url(#g)', GRAD)
    console.log "#key ( #{f.name} ) \"#text\" -> #{path.relative process.cwd!, des}/font-maker-{before,after}.svg"
