#!/usr/bin/env lsc
# 產生各區頁面的分享圖 ( og:image, 1200 x 630 jpg ), 輸出到 frontend/web/static/assets/og/ 下:
#
#   prompts/<style>.jpg          AI 提詞單頁: 該風格的第一張範例圖
#   prompts/index.jpg            提詞列表: 範例圖拼貼
#   templates/<size>.jpg         樣版尺寸頁: 該尺寸的樣版並排; templates/index.jpg 為全部樣版拼貼
#   <section>/<page>.<lng>.jpg   符號 / 工具 / 占卜區 ( src/sections ), 每種語言一張 ( 標題用該語言 )
#                                符號頁: 該頁的符號斜排鋪滿 ( 依大分類上色 ), 中間的卡片放代表符號與標題
#   fortune/tarot/<card>.<lng>.jpg  塔羅各牌的牌義頁
#   font-maker/<effect>.jpg      Font Maker 效果頁: 效果名稱用該效果的卡片字型 ( build-font-maker.ls 產生 ) 寫成大字
#   font-maker/index.jpg         Font Maker 列表: 各效果的卡片字型拼貼
#   font-fun/<slug>.<lng>.jpg    趣味字型單款頁: 一句話用這款字型寫成大字, 下面是原字 ( 看得出能解讀 )
#   font-fun/index.<lng>.jpg     趣味字型總覽: 各款字型寫的字斜排, 中間是標題
#
# 效果頁的分享圖由 build-thumbs.ls 產生. 頁面引用的方式見 src/pug/modules/mt/base.pug ( thumbnail ).
#
#   lsc tool/maketext/build-og.ls [prompts|templates|symbols|tools|fortune|name-generator|font-maker|font-fun ...]   # 不給就全部重產
#   ONLY=hands,kaomoji lsc tool/maketext/build-og.ls symbols                                 # 只產生部分頁面
#
# 依賴放在 tool/maketext/package.json ( 先在此目錄 npm install ); js-yaml 用根目錄的.
# 趣味字型的字型檔用 selfont 的 dist ( SELFONT 可指定, 預設 ~/workspace/xlfont/selfont/dist/maketext/fonts ).
# 標題字型用系統字型 ( macOS 的 PingFang / Hiragino / Apple SD Gothic / Thonburi ), 在其它系統產生的話中日韓泰文要另裝字型.
require! <[fs path http puppeteer js-yaml]>
# 符號頁的斜排圖 ( 與區首頁卡片圖 build-symbol-thumbs.ls 共用 )
sym-plane = require './symbol-plane.ls'

web = path.resolve __dirname, '../../frontend/web'
root = path.join web, 'static'
des = path.join root, 'assets/og'
[W, H] = [1200, 630]
LNG-TAG = en: \en, 'zh-tw': \zh-Hant-TW, ja: \ja, ko: \ko, th: \th

mime = '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml'
selfont = process.env.SELFONT or path.join(process.env.HOME, 'workspace/xlfont/selfont/dist/maketext/fonts')
mime['.woff2'] = 'font/woff2'
serve = -> new Promise (res) ->
  server = http.create-server (req, rsp) ->
    u = decodeURIComponent(req.url.split('?').0)
    # /_selfont/<file>: 趣味字型的字型檔 ( 不在 static 裡 )
    [base, f] = if /^\/_selfont\//.test(u) => [selfont, path.join(selfont, u.slice(9))] else [root, path.join(root, u)]
    if !(f.indexOf(base) == 0 and fs.exists-sync(f) and fs.stat-sync(f).is-file!) => return rsp.end!
    rsp.write-head 200, {'Content-Type': mime[path.extname f] or 'application/octet-stream'}
    fs.create-read-stream(f).pipe rsp
  server.listen 0, '127.0.0.1', -> res server

esc = -> "#it".replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
t = (o, lng) -> if !o? => '' else if typeof o == \string => o else (o[lng] or o.en or '')

# 共用樣式. 版型: photo ( 滿版圖 ) / grid ( 拼貼 ) / show ( 淺色底, 上方放圖 ) / sym ( 符號 ) / card ( 塔羅牌 ),
# 下方 ( 或中間 ) 是標題, 右下角為網站名稱
CSS = """
* { box-sizing: border-box; }
html, body { margin: 0; width: #{W}px; height: #{H}px; overflow: hidden; }
body { position: relative; font-family: -apple-system, "Helvetica Neue", "PingFang TC", "Hiragino Sans", "Apple SD Gothic Neo", Thonburi, sans-serif; color: #222; }
.brand { position: absolute; right: 36px; bottom: 26px; font-size: 26px; font-weight: 700; letter-spacing: .02em; }
.brand b { color: #7c3aed; }
.title { font-size: 64px; font-weight: 800; line-height: 1.1; letter-spacing: -.01em; }
.sub { font-size: 28px; font-weight: 600; opacity: .75; margin-top: 10px; }
.cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
/* photo */
.photo .shade { position: absolute; left: 0; right: 0; bottom: 0; height: 260px; background: linear-gradient(transparent, rgba(0,0,0,.82)); }
.photo .text { position: absolute; left: 48px; right: 260px; bottom: 34px; color: \#fff; text-shadow: 0 2px 8px rgba(0,0,0,.5); }
.photo .brand { color: \#fff; }
.photo .brand b { color: \#fde047; }
/* grid */
.grid { display: grid; gap: 6px; position: absolute; inset: 0; background: #111; }
.grid > div { overflow: hidden; display: flex; align-items: center; justify-content: center; }
.grid img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pill { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: rgba(255,255,255,.95); border-radius: 22px;
  padding: 30px 52px 32px; text-align: center; box-shadow: 0 12px 40px rgba(0,0,0,.45); white-space: nowrap; }
.pill .title { font-size: 60px; }
.pill .sub { font-size: 26px; }
.pill .brand-in { margin-top: 14px; font-size: 22px; font-weight: 700; color: #7c3aed; }
/* show */
.show { position: absolute; inset: 0; background: linear-gradient(135deg, \#f3e8ff, \#e0f2ff 60%, \#dcfce7); }
.show .imgs { position: absolute; left: 40px; right: 40px; top: 40px; height: 380px; display: flex; gap: 18px; align-items: center; justify-content: center; }
.show .imgs.one img { height: 100%; max-height: none; width: auto; }
.show .imgs img { max-height: 100%; max-width: 100%; min-width: 0; border-radius: 14px; box-shadow: 0 10px 28px rgba(0,0,0,.22); display: block; }
.show .text { position: absolute; left: 48px; right: 260px; bottom: 34px; }
/* sym */
.sym { position: absolute; inset: 0; background: linear-gradient(135deg, \#fdf2f8, \#ede9fe 50%, \#e0f2fe); }
.sym .chars { position: absolute; left: 40px; right: 40px; top: 30px; height: 390px; display: flex; flex-wrap: wrap; align-content: center; justify-content: center;
  gap: 10px 34px; overflow: hidden; color: #3b2f7a; line-height: 1.15; }
.sym .chars span { white-space: pre; }
.sym .chars .inv { border: 3px dashed \#a78bfa; border-radius: 10px; padding: 0 18px; font-size: .5em; color: #7c3aed; line-height: 1.8; }
.sym .text { position: absolute; left: 48px; right: 260px; bottom: 34px; }
/* card */
.card { position: absolute; inset: 0; background: radial-gradient(circle at 30% 50%, #3b2a5c, #120c1f 75%); color: \#f5e6c4; }
.card img { position: absolute; left: 90px; top: 35px; height: 560px; border-radius: 16px; box-shadow: 0 16px 50px rgba(0,0,0,.6); }
.card .text { position: absolute; left: 520px; right: 48px; top: 50%; transform: translateY(-50%); }
.card .title { font-size: 72px; }
.card .brand { color: \#f5e6c4; }
.show .imgs .tile { background: \#fff; border-radius: 18px; padding: 22px; box-shadow: 0 10px 28px rgba(0,0,0,.18); position: relative;
  display: flex; align-items: center; justify-content: center; }
.show .imgs .qr { width: 320px; height: 320px; }
.show .imgs .qr svg { display: block; width: 100%; height: 100%; }
.show .imgs svg.bc { display: block; height: 300px; width: auto; max-width: 1000px; }
.show .imgs .tile.names { flex-direction: column; align-items: flex-start; justify-content: center; font-size: 32px; font-weight: 600; height: 364px; white-space: nowrap; flex-shrink: 0; color: \#3b2f7a; line-height: 1.5; padding: 22px 40px; }
.scan:before { content: ""; position: absolute; inset: 10px; border: 6px solid \#ef4444; border-radius: 14px;
  -webkit-mask: conic-gradient(at 50px 50px, transparent 75%, \#000 0) 0 0 / calc(100% - 50px) calc(100% - 50px); }
.scan:after { content: ""; position: absolute; left: 24px; right: 24px; top: 50%; height: 4px; background: \#ef4444; box-shadow: 0 0 12px \#ef4444; }
.card .brand b { color: \#fbbf24; }
/* fm ( Font Maker ): 字縮到放得下由 FIT 處理 */
.fm { position: absolute; inset: 0; background: linear-gradient(135deg, \#fdf2f8, \#f3e8ff 55%, \#e0f2fe); }
.fm-word { position: absolute; left: 40px; right: 40px; top: 30px; height: 400px; display: flex; align-items: center; justify-content: center;
  font-size: 190px; line-height: 1.1; color: \#b0339f; white-space: nowrap; }
.fm .text { position: absolute; left: 48px; right: 260px; bottom: 34px; }
.fm-grid { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 6px; background: \#e9d5ff; }
.fm-grid > div { background: \#fff; display: flex; align-items: center; justify-content: center; overflow: hidden; font-size: 92px; color: \#b0339f; white-space: nowrap; padding: 0 14px; }
/* fm 列表: 網站主色的漸層底 ( 同首頁分享圖, 紫 -> 藍 -> 青綠 ), 各效果的字卡斜排成一片, 中間是 logo 與標題 */
.fm-list { position: absolute; inset: 0; background: linear-gradient(120deg, \#7c3aed, \#2f9bff 55%, \#14c8a0); overflow: hidden; }
.fm-list:before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(-45deg, rgba(255,255,255,.06) 0 2px, transparent 2px 14px); }
.fm-tiles { position: absolute; left: -180px; top: -170px; width: 1560px; display: grid; grid-template-columns: repeat(6, 1fr); grid-auto-rows: 118px; gap: 16px;
  transform: rotate(-9deg); }
.fm-tiles > div { background: \#fff; border-radius: 16px; display: flex; align-items: center; justify-content: center; overflow: hidden; font-size: 64px;
  white-space: nowrap; padding: 0 12px; box-shadow: 0 6px 16px rgba(30,10,80,.25); }
.fm-tiles > div:nth-child(odd) { transform: translateY(18px); }
.fm-center { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: \#fff; border-radius: 28px; padding: 34px 60px 32px;
  text-align: center; white-space: nowrap; box-shadow: 0 20px 60px rgba(20,0,60,.5), 0 0 0 8px rgba(255,255,255,.35); }
.fm-center .head { display: flex; align-items: center; justify-content: center; gap: 22px; }
.fm-center img { width: 84px; height: 84px; }
.fm-center .title { font-size: 84px; background: linear-gradient(90deg, \#7c3aed, \#2f9bff 60%, \#14b8a6); -webkit-background-clip: text; color: transparent; padding: 0 6px 4px 0; letter-spacing: .02em;
  filter: drop-shadow(4px 5px 0 \#3b1d8f) drop-shadow(0 8px 14px rgba(59,29,143,.35)); transform: rotate(-2deg); }
.fm-center .sub { font-size: 28px; color: \#3b2f7a; opacity: .85; }
.fm-center .tags { margin-top: 16px; display: flex; gap: 10px; justify-content: center; }
.fm-center .tags span { font-size: 20px; font-weight: 700; padding: 6px 16px; border-radius: 99px; color: \#fff; }
.fm-center .site { margin-top: 14px; font-size: 24px; font-weight: 800; color: \#222; }
.fm-center .site b { color: \#e0405e; }
/* ff ( 趣味字型 ): 同頁面試打區的深藍底 ( styl/mt/font-fun.styl ), 原字用「顯示原文」的黃色 */
.ff { position: absolute; inset: 0; overflow: hidden; background: \#0f2440; background-image: radial-gradient(circle at 15% 0%, \#1b3d66 0, transparent 60%); color: \#fff; }
.ff-row { position: absolute; left: 40px; right: 40px; top: 50px; height: 380px; display: flex; align-items: center; justify-content: safe center; gap: 22px; }
.ff-row span { display: flex; flex-direction: column; align-items: center; }
.ff-row b { font-weight: normal; font-size: 150px; line-height: 1.15; }
.ff-row i { font-style: normal; font-size: 40px; color: \#ffd166; margin-top: 8px; }
.ff .text { position: absolute; left: 48px; right: 260px; bottom: 34px; }
.ff .text .sub { color: \#9cc3e6; opacity: 1; }
.ff .brand { color: \#fff; }
.ff .brand b { color: \#ffd166; }
.ff-tiles { position: absolute; left: -160px; top: -200px; width: 1560px; display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 112px; gap: 16px;
  transform: rotate(-9deg); }
.ff-tiles > div { background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); border-radius: 16px; display: flex; align-items: center; justify-content: center;
  overflow: hidden; font-size: 72px; white-space: nowrap; color: \#dbe8f5; }
.ff-tiles > div:nth-child(odd) { transform: translateY(20px); }
.ff-center { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: \#fff; color: \#13314f; border-radius: 28px; padding: 34px 64px 30px;
  text-align: center; white-space: nowrap; box-shadow: 0 20px 60px rgba(0,0,0,.55), 0 0 0 8px rgba(255,255,255,.25); }
.ff-center .title { font-size: 84px; }
.ff-center .sub { font-size: 30px; color: \#2a5f8f; margin-top: 8px; opacity: 1; }
.ff-center .site { margin-top: 14px; font-size: 24px; font-weight: 800; color: \#222; }
.ff-center .site b { color: \#e0405e; }
/* symp ( 符號頁 ): 該頁符號斜排鋪滿 ( symbol-plane.ls 的 fill ), --c 為大分類的顏色 ( 同 styl/mt/site/symbols.styl 的 sym-cats ) */
.symp { position: absolute; inset: 0; overflow: hidden; background: linear-gradient(150deg, color-mix(in srgb, var(--c) 7%, \#fff), color-mix(in srgb, var(--c) 20%, \#fff)); }
\#plane { position: absolute; left: 50%; top: 50%; display: grid; gap: 12px 18px; grid-template-columns: repeat(22, 50px);
  transform: translate(-50%, -50%) perspective(1600px) rotateX(14deg) rotateZ(-15deg) scale(1.12); transform-origin: 50% 50%; }
\#plane.wide { grid-template-columns: repeat(8, 172px); gap: 12px 24px; }
\#plane span { display: flex; align-items: center; justify-content: center; height: 50px; white-space: pre; color: color-mix(in srgb, var(--c) 70%, \#1e1b2e);
  font-family: #{sym-plane.FONTS}; }
.symp-fade { position: absolute; inset: 0; background: radial-gradient(ellipse 560px 260px at 50% 50%, rgba(255,255,255,.75), rgba(255,255,255,0)); }
.symp-card { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: \#fff; border-radius: 28px; padding: 30px 60px 30px;
  text-align: center; white-space: nowrap; box-shadow: 0 20px 60px color-mix(in srgb, var(--c) 35%, rgba(0,0,0,.25)), 0 0 0 8px rgba(255,255,255,.55); }
.symp-card .chars { display: flex; justify-content: center; gap: 26px; font-size: 62px; line-height: 1.2; color: var(--c); margin-bottom: 8px;
  font-family: #{sym-plane.FONTS}; }
.symp-card .chars span { white-space: pre; }
.symp-card .title { font-size: 66px; color: \#1f1b2e; }
.symp-card .site { margin-top: 12px; font-size: 26px; font-weight: 700; color: \#555; }
.symp-card .site b { color: \#7c3aed; }
.symp-card .site i { font-style: normal; color: var(--c); }
"""
# fm 列表字卡的字色 ( 輪流 ): 網站常用的紫 / 洋紅 / 藍 / 青綠 / 紅 / 橘
FM-COLORS = <[#7c3aed #b0339f #2f9bff #0f9f8a #e0405e #e08a00]>

brand = '<div class="brand">maketext<b>.io</b></div>'
text-block = (title, sub) -> """<div class="text"><div class="title">#{esc title}</div>#{if sub => '<div class="sub">' + esc(sub) + '</div>' else ''}</div>"""

layout =
  photo: ({img, title, sub}) -> """<div class="photo"><img class="cover" src="#img"><div class="shade"></div>#{text-block title, sub}#brand</div>"""
  grid: ({imgs, cols, rows, title, sub}) ->
    cells = imgs.map(-> """<div><img src="#it"></div>""").join('')
    """<div class="grid" style="grid-template-columns:repeat(#cols,1fr);grid-template-rows:repeat(#rows,1fr)">#cells</div>
    <div class="pill"><div class="title">#{esc title}</div><div class="sub">#{esc sub}</div><div class="brand-in">maketext.io</div></div>"""
  # items: 直接給 html ( 例: QR code / 條碼的方塊 ), 沒有時用 imgs
  show: ({imgs = [], items, title, sub}) ->
    inner = items or imgs.map(-> '<img src="' + it + '">')
    """<div class="show"><div class="imgs#{if inner.length == 1 and !items => ' one' else ''}">#{inner.join('')}</div>#{text-block title, sub}#brand</div>"""
  sym: ({chars, size, title, sub}) ->
    spans = chars.map(-> if it.inv => """<span class="inv">#{esc it.inv}</span>""" else "<span>#{esc it}</span>").join('')
    """<div class="sym"><div class="chars" style="font-size:#{size}px">#spans</div>#{text-block title, sub}#brand</div>"""
  symp: ({color, wide, chars, title, sub}) ->
    row = chars.map(-> "<span>#{esc it}</span>").join('')
    """<div class="symp" style="--c:#color"><div id="plane"#{if wide => ' class="wide"' else ''}></div><div class="symp-fade"></div>
    <div class="symp-card">#{if row => '<div class="chars">' + row + '</div>' else ''}<div class="title">#{esc title}</div>
    <div class="site"><i>#{esc sub}</i> · maketext<b>.io</b></div></div></div>"""
  card: ({img, title, sub}) -> """<div class="card"><img src="#img">#{text-block title, sub}#brand</div>"""
  # Font Maker: faces: [{key, src}] 載入卡片字型; 效果頁一行大字 ( word ), 列表為各效果的字拼貼 ( tiles: [{key, text}] )
  fm: ({faces, word, tiles, title, sub}) ->
    css = faces.map(-> "@font-face { font-family: fm-#{it.key}; src: url(#{it.src}); }").join('')
    body = if tiles
      cells = tiles.map((it, i) -> """<div style="font-family:fm-#{it.key};color:#{FM-COLORS[(i + (i / 6 .|. 0)) % FM-COLORS.length]}"><span class="fit">#{esc it.text}</span></div>""").join('')
      tags = [['Pattern' '#7c3aed'] ['Outline & 3D' '#2f9bff'] ['Shape' '#0f9f8a'] ['Cut & Texture' '#e0405e']]
        .map(-> """<span style="background:#{it.1}">#{esc it.0}</span>""").join('')
      """<div class="fm-list"><div class="fm-tiles">#cells</div>
      <div class="fm-center"><div class="head"><img src="/assets/img/logo.png"><div class="title" style="font-family:fm-extrude">#{esc title}</div></div>
      <div class="sub">#{esc sub}</div><div class="tags">#tags</div><div class="site">maketext<b>.io</b></div></div></div>"""
    else """<div class="fm-word" style="font-family:fm-#{faces.0.key}"><span class="fit">#{esc word}</span></div>#{text-block title, sub}#brand"""
    """<style>#css</style><div class="fm">#body</div>"""
  # 趣味字型: 單款頁是一句話 ( chars ) 用這款字型寫成大字, 每個字下面是原字; 列表是各款字型寫的字斜排 ( tiles: [{slug, text}] )
  ff: ({slugs, chars, tiles, title, sub}) ->
    css = slugs.map(-> "@font-face { font-family: ff-#it; src: url(/_selfont/#it.woff2); }").join('')
    body = if tiles
      cells = tiles.map(-> """<div style="font-family:ff-#{it.slug}">#{esc it.text}</div>""").join('')
      """<div class="ff-tiles">#cells</div><div class="ff-center"><div class="title">#{esc title}</div><div class="sub">#{esc sub}</div><div class="site">maketext<b>.io</b></div></div>"""
    else
      row = Array.from(chars).map(-> """<span><b style="font-family:ff-#{slugs.0}">#{esc it}</b><i>#{esc it}</i></span>""").join('')
      """<div class="ff-row">#row</div>#{text-block title, sub}#brand"""
    """<style>#css</style><div class="ff">#body</div>"""

# 把 .fit 的字縮到放得下 ( 字型載入後量 )
FIT = """
document.querySelectorAll('.fit').forEach(function (el) {
  var box = el.parentNode, w = box.clientWidth * .8, h = box.clientHeight * .9;
  var k = Math.min(1, w / el.offsetWidth, h / el.offsetHeight);
  if (k < 1) el.style.fontSize = (parseFloat(getComputedStyle(box).fontSize) * k) + 'px';
});
// 趣味字型單款頁: 一排字太寬 ( 例: 注音草寫一個字 1.5 到 3 個字寬 ) 就整排縮小
document.querySelectorAll('.ff-row').forEach(function (r) {
  var k = r.clientWidth / r.scrollWidth;
  if (k < 1) r.querySelectorAll('b').forEach(function (b) { b.style.fontSize = (parseFloat(getComputedStyle(b).fontSize) * k * .96) + 'px'; });
});
"""

# 每個工作: {out: 相對 des 的路徑, lng, type, ...layout 參數}
jobs = []
add = -> jobs.push it
yaml = -> js-yaml.load fs.read-file-sync(it, \utf8)

build-prompts = ->
  {categories, styles} = JSON.parse fs.read-file-sync(path.join(root, 'js/prompts/meta.json'), \utf8)
  for s in styles =>
    add out: "prompts/#{s.key}.jpg", type: \photo, img: "/assets/prompts/#{s.examples.0.file}", title: s.name, sub: 'AI text effect prompt + examples'
  # 每個分類輪流取, 拼 4 x 4
  picks = []
  for i from 0 til 16 =>
    c = categories[i % categories.length]
    list = styles.filter(-> it.category == c.key)
    if s = list[Math.floor(i / categories.length) * 3 % list.length] => picks.push "/assets/prompts/#{s.examples.0.file.replace '.webp', '.sm.webp'}"
  add out: 'prompts/index.jpg', type: \grid, imgs: picks, cols: 4, rows: 4, title: 'AI Text Effect Prompts', sub: "#{styles.length} styles · copy-ready prompts with real examples"

build-templates = ->
  src = fs.read-file-sync path.join(web, 'src/pug/modules/mt/template-list.pug'), \utf8
  tpls = JSON.parse src.match(/var mtTemplates = (\[.*\])\s*$/m).1
  pages = JSON.parse src.match(/var mtTemplatePages = (\{.*\})\s*$/m).1
  for k, p of pages =>
    list = tpls.filter(-> it.size == k)
    # 直式的 ( story ) 放五張, 其它的放到排得下為止
    n = if list.0.w / list.0.h < 1 => 5 else if list.0.w / list.0.h > 2 => 2 else 3
    add out: "templates/#k.jpg", type: \show, imgs: list.slice(0, n).map(-> "/assets/templates/#{it.key}.webp"), title: p.h1, sub: "Free #{list.0.w}×#{list.0.h} text templates"
  sq = tpls.filter(-> it.w == it.h)
  wide = tpls.filter(-> it.w > it.h)
  imgs = [wide.0, sq.0, wide.5, sq.5, sq.1, wide.10, sq.6, wide.1, wide.6, sq.2, wide.11, sq.7].filter(-> it).map(-> "/assets/templates/#{it.key}.webp")
  add out: 'templates/index.jpg', type: \grid, imgs: imgs, cols: 4, rows: 3, title: 'Text Templates', sub: 'YouTube, Instagram, stories, headers & stickers'

# 符號頁: sample 欄位, 不夠再從各組的 items 取單一符號
sym-chars = (p, key) ->
  if key == \invisible => return [{inv: 'ZWSP'}, {inv: 'ㅤ HF'}, {inv: '⠀ Braille'}, {inv: 'EM SP'}, {inv: 'NBSP'}, {inv: '　 Ideographic'}]
  out = if p.sample => p.sample.split(/\s+/).filter(-> it) else []
  push = (c) -> if c and c.trim! and !(c in out) and Array.from(c).length <= 6 and !/\n/.test(c) => out.push c.trim!
  for g in (p.groups or []) =>
    items = g.items
    if typeof items == \string => items = items.split '\n'
    for x in (items or []) =>
      if typeof x == \string => x.split(/\s+/).map push
      else if typeof x.c == \string => push x.c
    if out.length >= 40 => break
  out.slice 0, 40

# 工具頁: QR code / 條碼在頁面裡用站上的函式庫畫 ( RENDER ), 名字產生器列幾個名字
LIBS = '<script src="/assets/lib/qrcode-generator/main/qrcode.js"></script><script src="/assets/lib/jsbarcode/main/JsBarcode.all.min.js"></script>'
RENDER = """
document.querySelectorAll('.qr').forEach(function (el) {
  var q = qrcode(0, 'M'); q.addData(el.dataset.text); q.make();
  el.innerHTML = q.createSvgTag({cellSize: 8, margin: 1, scalable: true}).replace('fill="black"', 'fill="' + el.dataset.color + '"');
});
document.querySelectorAll('svg.bc').forEach(function (el) {
  JsBarcode(el, el.dataset.text, {format: el.dataset.format, width: +(el.dataset.width || 4), height: 200, fontSize: 34, margin: 6, lineColor: '#1e1b4b'});
});
"""
tile =
  qr: (text, color = '#3b2f7a', scan) -> """<div class="tile#{if scan => ' scan' else ''}"><div class="qr" data-text="#{esc text}" data-color="#color"></div></div>"""
  bc: (text, format, scan, width = 4) -> """<div class="tile#{if scan => ' scan' else ''}"><svg class="bc" data-text="#{esc text}" data-format="#format" data-width="#width"></svg></div>"""
  names: -> '<div class="tile names">' + ['Olivia Bennett', '王小明', 'Lucas Martin', '佐藤 陽菜', '김민준', 'Sofia Rossi'].map(-> "<div>#it</div>").join('') + '</div>'

# 占卜 / 工具各頁的圖 ( 塔羅另外處理 )
VISUAL =
  'i-ching': type: \sym, size: 92, chars: [0 til 24].map(-> String.fromCodePoint 0x4DC0 + it * 2)
  omikuji: type: \sym, size: 96, chars: <[⛩️ 大吉 中吉 小吉 吉 末吉 凶]>
  'fortune-sticks': type: \sym, size: 96, chars: <[🎋 上上籤 上籤 中籤 下籤 🙏]>
  'moon-blocks': type: \sym, size: 96, chars: <[🌙 聖筊 笑筊 陰筊 🌙]>
  'fortune-cookie': type: \sym, size: 96, chars: ['🥠', '🥠', '🥠', '7 · 18 · 23 · 42']
  'qr-code-generator': type: \show, items: [tile.qr('https://maketext.io/'), tile.qr('WIFI:S:maketext;T:WPA;P:cooltext;;', '#be185d')]
  'qr-code-scanner': type: \show, items: [tile.qr('https://maketext.io/tools/qr-code-scanner/', '#1e1b4b', true)]
  'barcode-generator': type: \show, items: [tile.bc('MAKETEXT-2026', \CODE128)]
  'barcode-scanner': type: \show, items: [tile.bc('4006381333931', \EAN13, true)]
  'name-generator': type: \show, items: [tile.names!]

# 符號頁的大分類顏色 ( 同 styl/mt/site/symbols.styl 的 sym-cats ), 卡片下方的字
SYM-CATS = popular: \#f2a20c, face: \#f0568a, deco: \#a56cf0, shape: \#2f7cf6, text: \#17a673, math: \#f0703a, topic: \#129fb5, lang: \#8b6a43
SYM-COPY = en: 'Click to copy & paste', 'zh-tw': '點一下就複製', ja: 'クリックでコピー', ko: '클릭해서 복사', th: 'คลิกเพื่อคัดลอก'
# 只產生部分頁面 ( 例: ONLY=hands,kaomoji lsc build-og.ls symbols )
ONLY = if process.env.ONLY => that.split(',') else null

build-section = (section) ->
  dir = path.join web, 'src/sections', section
  index = yaml path.join(dir, 'index.yaml')
  files = fs.readdir-sync(dir).filter(-> /^[a-z0-9-]+\.yaml$/.test it)
  pages = files.map(-> {key: it.replace /\.yaml$/, ''} <<< yaml path.join(dir, it))
  pages.sort (a, b) -> (a.order or 0) - (b.order or 0)
  index-jobs = []
  for p in pages =>
    if ONLY and !(p.key in ONLY) => continue
    for lng in [\en] ++ (p.langs or []) =>
      out = "#section/#{p.key}.#lng.jpg"
      sec-name = t index.name, lng
      title = t p.name, lng
      if section == \symbols
        # 區首頁: 各頁的符號各取一些; 卡片上的代表符號: 頁面 yaml 的 sample ( 前 5 個 )
        items = if p.key == \index => pages.filter(-> it.key != \index).flatMap(-> sym-plane.items-of(it.key).slice(0, 30))
        else sym-plane.items-of p.key
        chars = if p.key == \index => <[★ ♥ → ✓ 😀]> else if p.key == \invisible => []
        # 顏文字 / 分隔線等長的項目內含空白, 不能用 sample 以空白分開: 取前兩個整個的
        else if p.key in sym-plane.WIDE => items.filter(-> Array.from(it).length <= 10).slice(0, 2)
        # 附加符號: 疊在字母上的 ( items-of 已處理 ), 不用 sample 的 ◌ 形式
        else if p.key == \diacritics => items.slice(0, 5)
        else sym-chars(p, p.key).filter(-> typeof it == \string and Array.from(it).length <= 3).slice(0, 5)
        add {out, lng, type: \symp, items, wide: p.key in sym-plane.WIDE, chars, title, color: SYM-CATS[p.cat] or \#7c3aed, sub: t(SYM-COPY, lng)}
      else if section == \name-generator
        # 名字產生器: 鋪滿各頁的範例名字 ( yaml 的 sample, 三語都用, 以 · 分開 ), 前面是頁面的 icon; 入口頁用所有頁的
        ps = if p.key == \index => pages.filter(-> it.key != \index) else [p]
        items = ps.flatMap (q) -> <[en zh-tw ja]>.flatMap((l) -> (t(q.sample, l) or '').split(/\s*·\s*/)).filter(-> it)
        chars = if p.key == \index => ps.map(-> it.icon).filter(-> it).slice(0, 5) else [p.icon or \✦]
        add {out, lng, type: \symp, items, wide: true, chars, title, color: \#6c5ce7, sub: sec-name}
      else
        if p.key == \index => index-jobs.push {p, lng, out, title, sec-name}
        else if p.key == \tarot
          # 牌陣般三張並排
          add {out, lng, type: \show, imgs: <[the-star the-sun the-moon]>.map(-> "/assets/fortune/tarot/#it.webp"), title, sub: sec-name}
          for card in p.subs =>
            add {out: "fortune/tarot/#card.#lng.jpg", lng, type: \card, img: "/assets/fortune/tarot/#card.webp", title: t(p.cards[card].name, lng), sub: title}
        else if VISUAL[p.key] => add {out, lng, title, sub: sec-name} <<< VISUAL[p.key]
  # 區首頁
  for {p, lng, out, title, sec-name} in index-jobs =>
    sub = pages.filter(-> it.key != \index).map(-> t it.name, lng).slice(0, 3).join(' · ')
    if section == \fortune
      add {out, lng, type: \show, imgs: <[the-magician the-star wheel-of-fortune the-sun the-world]>.map(-> "/assets/fortune/tarot/#it.webp"), title, sub}
    else
      add {out, lng, type: \show, items: [tile.qr('https://maketext.io/tools/'), tile.bc('MT-2026', \CODE128, false, 3), tile.names!], title, sub}

build-font-maker = ->
  {effects} = JSON.parse fs.read-file-sync(path.join(root, 'js/font-maker/meta.json'), \utf8)
  face = -> {key: it.key, src: "/assets/font-maker/#{it.key}.woff2?v=#{it.card}"}
  for e in effects =>
    add out: "font-maker/#{e.key}.jpg", type: \fm, faces: [face e], word: e.name, title: "#{e.name} Font Generator", sub: 'Font Maker · remix any free font, download as TTF'
  # 列表: 全部效果的字卡斜排 ( 6 欄, 不夠排滿時從頭重複 ), 每格一個效果寫它的名稱
  list = [effects[i % effects.length] for i from 0 til 48]
  add out: 'font-maker/index.jpg', type: \fm, faces: list.map(face), tiles: list.map(-> {key: it.key, text: it.name}), title: 'Font Maker', sub: "#{effects.length} effects · turn any free font into a new font"

# 趣味字型 ( src/font-fun/<系列>.json, build-font-fun.py 產生 ): 三種語言各一張. 系列名稱同 src/pug/font/fun.pug 的 ffSeries
FF-SERIES = cipher: {en: 'Cipher Font', 'zh-tw': '密碼字型', ja: '暗号フォント'}
FF-FREE = en: 'Free download · type Chinese, get a crackable script', 'zh-tw': '免費下載 · 輸入中文，變成解得開的密碼', ja: '無料ダウンロード · 中国語が解読できる暗号に'
FF-INDEX =
  title: en: 'Fun Fonts', 'zh-tw': '趣味字型', ja: 'おもしろフォント'
  sub: en: '%s rune, cipher & QR code fonts · free', 'zh-tw': '%s 款符文、密碼、QR code 字型 · 免費', ja: 'ルーン・暗号・QR コードの %s 書体 · 無料'
FF-WORDS = <[今天天氣 我們 森林散步 明天見 密碼 符文 解謎 你好 好朋友 寶藏 祕密 遊戲]>
# 單款頁大字寫的句子 ( 預設「今天天氣很好」); 字很寬的字型用短一點的, 免得縮得太小
FF-CHARS = cursive: '天氣很好'
build-font-fun = ->
  series = <[cipher]>.map (k) -> {key: k} <<< JSON.parse(fs.read-file-sync(path.join(web, "src/font-fun/#k.json"), \utf8))
  all = [f for s in series for f in s.fonts]
  for lng in <[en zh-tw ja]>
    for s in series => for f in s.fonts
      add {out: "font-fun/#{f.slug}.#lng.jpg", lng, type: \ff, slugs: [f.slug], chars: (FF-CHARS[f.key] or '今天天氣很好'), title: t(f.name, lng), sub: t(FF-SERIES[s.key], lng) + ' · ' + t(FF-FREE, lng)}
    # 列表: 4 欄斜排, 每格一款字型 ( 不夠排滿時從頭重複 ) 寫一個詞
    tiles = [{slug: all[i % all.length].slug, text: FF-WORDS[i % FF-WORDS.length]} for i from 0 til 40]
    add {out: "font-fun/index.#lng.jpg", lng, type: \ff, slugs: all.map(-> it.slug), tiles, title: t(FF-INDEX.title, lng), sub: t(FF-INDEX.sub, lng).replace('%s', all.length)}

builders = prompts: build-prompts, 'font-maker': build-font-maker, 'font-fun': build-font-fun, templates: build-templates, symbols: (-> build-section \symbols), tools: (-> build-section \tools), fortune: (-> build-section \fortune), 'name-generator': (-> build-section \name-generator)

main = ->>
  # lsc 執行時 argv 含 script 本身
  names = process.argv.slice(2).filter -> !/\.ls$/.test(it)
  if !names.length => names = Object.keys builders
  names.map -> builders[it]!
  server = await serve!
  url = "http://127.0.0.1:#{server.address!port}"
  browser = await puppeteer.launch!
  try
    page = await browser.new-page!
    page.on \pageerror, -> console.error "page error:", it.message
    await page.set-viewport {width: W, height: H, device-scale-factor: 1}
    await page.goto "#url/"
    for job, i in jobs =>
      html = """<!doctype html><html lang="#{LNG-TAG[job.lng or \en]}"><head><meta charset="utf-8"><base href="#url/"><style>#CSS</style>
      #{if job.items => LIBS else ''}</head>
      <body>#{layout[job.type] job}#{if job.items => '<script>' + RENDER + '</script>' else ''}</body></html>"""
      await page.set-content html, {wait-until: \load}
      await page.evaluate -> Promise.all(Array.from(document.images).map(-> it.decode!.catch(->))).then(-> document.fonts.ready)
      if job.type == \fm => await page.evaluate FIT
      if job.type == \symp => await page.evaluate sym-plane.fill, job.items,
        if job.wide => {cols: 8, rows: 16, tw: 150, th: 30, max: 90} else {cols: 22, rows: 16, tw: 34, th: 34, max: 90}
      f = path.join des, job.out
      fs.mkdir-sync path.dirname(f), {recursive: true}
      await page.screenshot {path: f, type: \jpeg, quality: 82}
      if i % 50 == 0 => console.log "#{i + 1} / #{jobs.length} #{job.out}"
    console.log "done: #{jobs.length} images"
  finally
    await browser.close!
    server.close!

main!
