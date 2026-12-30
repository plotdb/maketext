#!/usr/b# 首頁目前用 C: 轉成 jpg 放 frontend/web/static/assets/og/landing/<16x9|4x3|1x1>.jpg ( src/pug/index.pug 的 thumbnail / images ), B 是備案
in/env lsc
# 首頁分享圖 ( og:image / 搜尋結果縮圖 ) 的試做稿: 三種構圖 x 三種比例, 用網站本身的效果 render 文字
#   A ( type ): 打字 → 透明底 PNG. 上方輸入框, 中間大字效放在透明格紋上, 旁邊 PNG 下載標籤
#   B ( grid ): 同一個字四種效果, 2 x 2 格
#   C ( mix ): 中間字效, 周圍放可愛符號、字型樣本、名字標籤 ( 網站現在的各區 )
# Google 搜尋結果會把圖裁成接近正方形的小縮圖, 所以主體都放在中間的正方形範圍, 四邊只放可以被裁掉的東西.
#
#   lsc tool/maketext/build-landing-thumbs.ls
#
# 輸出 frontend/web/static/dev/thumbnail/landing/<a|b|c>-<16x9|4x3|1x1>.png ( 寬 1200 ) 與對照頁 index.html ( 手寫, 不由這支產生 )
# 首頁目前用 C: 轉成 jpg 放 frontend/web/static/assets/og/landing/<16x9|4x3|1x1>.jpg ( src/pug/index.pug 的 thumbnail / images ), B 是備案
# 需要先 build effects ( build-effects.ls ), 並可連到 xlfont.maketext.io. 依賴 ( puppeteer ) 見 tool/maketext/package.json
require! <[fs path http puppeteer]>

root = path.resolve __dirname, '../../frontend/web/static'
des = path.join root, 'dev/thumbnail/landing'
FONT-LINKS = 'https://xlfont.maketext.io/links'
SIZES = [['16x9', 600, 338], ['4x3', 600, 450], ['1x1', 600, 600]]
UI = '"Avenir Next", "Helvetica Neue", "PingFang TC", sans-serif'

mime = '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp'
serve = -> new Promise (res) ->
  server = http.create-server (req, rsp) ->
    f = path.join root, decodeURIComponent(req.url.split('?').0)
    if !(f.indexOf(root) == 0 and fs.exists-sync(f) and fs.stat-sync(f).is-file!) => return rsp.end!
    rsp.write-head 200, {'Content-Type': mime[path.extname f] or 'application/octet-stream'}
    fs.create-read-stream(f).pipe rsp
  server.listen 0, '127.0.0.1', -> res server

# 各構圖的版面. 字效的位置用 <div class="fx" data-fx="效果" data-t="文字"> 標示, 由頁面內的 render 換成效果 svg
# s: 中間正方形的邊長 ( 短邊 )
layout =
  a: (w, h, s) -> """
    <style>
    \#box { background: \#fff; }
    .chk { position: absolute; left: 50%; top: 50%; width: #{s * 0.9}px; height: #{s * 0.5}px; margin: #{-s * 0.2}px 0 0 #{-s * 0.45}px; border-radius: 18px;
      background: repeating-conic-gradient(\#e9e9ef 0 25%, \#fff 0 50%) 0 0 / 24px 24px; box-shadow: inset 0 0 0 1px \#e2e2ea; }
    .in { position: absolute; left: 50%; top: 50%; transform: translate(-50%, #{-s * 0.37}px); display: flex; align-items: center; gap: 10px; padding: 0 18px 0 22px;
      height: #{s * 0.12}px; border-radius: 999px; background: \#fff; box-shadow: 0 6px 20px -6px rgba(40,30,90,.3), 0 0 0 2px \#7b5cff; font: 700 #{s * 0.055}px #UI; color: \#222; white-space: nowrap; }
    .in i { width: 3px; height: 1.1em; background: \#7b5cff; }
    .in b { margin-left: 8px; padding: 6px 14px; border-radius: 999px; background: \#7b5cff; color: \#fff; font-size: .62em; }
    .fx { position: absolute; left: 50%; top: 50%; width: #{s * 0.98}px; height: #{s * 0.3}px; margin: #{-s * 0.1}px 0 0 #{-s * 0.49}px; }
    .png { position: absolute; left: 50%; top: 50%; transform: translate(#{s * 0.18}px, #{s * 0.22}px) rotate(-4deg); padding: 7px 16px; border-radius: 12px;
      background: \#111; color: \#fff; font: 800 #{s * 0.045}px #UI; box-shadow: 0 8px 18px -6px rgba(0,0,0,.45); }
    </style>
    <div class="chk"></div><div class="in">Hello<i></i><b>PNG</b></div><div class="fx" data-fx="bubble" data-t="Hello"></div><div class="png">⬇ PNG</div>"""
  b: (w, h, s) ->
    cells = [[\neon, '\#222a22'], [\golden, '\#fff4dc'], [\bubble, '\#ffe6f2'], [\flame, '\#1b0d05']]
    g = s * 0.92
    """
    <style>
    \#box { background: \#f3f1fb; }
    .grid { position: absolute; left: 50%; top: 50%; width: #{g}px; height: #{g * Math.min(1, h / s)}px; transform: translate(-50%, -50%); display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .grid > div { position: relative; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 20px -10px rgba(0,0,0,.4); }
    .grid .fx { position: absolute; inset: 0 -18%; }
    </style>
    <div class="grid">#{cells.map(([fx, bk]) -> "<div style=\"background:#bk\"><div class=\"fx\" data-fx=\"#fx\" data-t=\"Cool\" data-size=\"130\"></div></div>").join ''}</div>"""
  c: (w, h, s) ->
    # 周圍的小元素: [左 %, 上 %, 轉角, 內容, 樣式]. 位置相對中間正方形
    bits = [
      [-0.42, -0.36, -8, '♡ ⋆ ˚ ✧', 'sym']
      [0.18, -0.4, 6, '✿ ⋆ ˚ ୨୧', 'sym']
      [-0.46, 0.2, 5, 'Aa', 'font']
      [0.12, 0.24, -5, '꧁ Luna ꧂', 'tag']
      [0.3, -0.12, 10, '★彡', 'sym2']
      [-0.2, 0.36, -3, 'ʚ♡ɞ', 'sym2']
    ]
    """
    <style>
    \#box { background: radial-gradient(120% 90% at 50% 40%, \#fff6fb, \#efe9ff); }
    .bit { position: absolute; left: 50%; top: 50%; white-space: nowrap; font-family: #UI; }
    .sym { padding: 6px 14px; border-radius: 14px; background: \#fff; color: \#e0559a; font-size: #{s * 0.05}px; box-shadow: 0 6px 16px -8px rgba(120,40,90,.4); }
    .sym2 { color: \#8a6cff; font-size: #{s * 0.08}px; }
    .font { font: 700 #{s * 0.11}px Georgia, "Times New Roman", serif; color: \#3a2f6b; }
    .tag { padding: 6px 16px; border-radius: 999px; background: \#3a2f6b; color: \#fff; font-size: #{s * 0.048}px; font-weight: 700; }
    .fx { position: absolute; left: 50%; top: 50%; width: #{s}px; height: #{s * 0.3}px; margin: #{-s * 0.2}px 0 0 #{-s * 0.5}px; }
    .sub { position: absolute; left: 50%; top: 50%; transform: translate(-50%, #{s * 0.07}px); font: 800 #{s * 0.062}px #UI; letter-spacing: .08em; color: \#3a2f6b; white-space: nowrap; }
    </style>
    #{bits.map(([x, y, r, t, c]) -> "<span class=\"bit #c\" style=\"transform:translate(#{x * s}px,#{y * s}px) rotate(#{r}deg)\">#t</span>").join ''}
    <div class="fx" data-fx="shiny" data-t="Cool!"></div><div class="sub">text generator</div>"""

page-html = (url, body, w, h) -> """
<!doctype html><html><head><meta charset="utf-8">
<style>html, body { margin: 0; } \#box { position: relative; overflow: hidden; width: #{w}px; height: #{h}px; } .fx svg { display: block; width: 100%; height: 100%; } text { dominant-baseline: central; text-anchor: middle; font-size: 64px; }</style>
<script src="#url/js/effects/index.js"></script>
</head><body><div id="box">#body</div></body></html>
"""

main = ->>
  fs.mkdir-sync des, {recursive: true}
  server = await serve!
  url = "http://127.0.0.1:#{server.address!port}"
  browser = await puppeteer.launch!
  try
    page = await browser.new-page!
    await page.goto "#url/"
    for k in <[a b c]>
      for [tag, w, h] in SIZES
        await page.set-viewport {width: w, height: h, device-scale-factor: 2}
        await page.set-content page-html(url, layout[k](w, h, Math.min(w, h)), w, h), {wait-until: \load}
        # 在頁面內執行 ( 會被序列化 ): 換成效果 svg, 文字改成 data-t, 字型同 build-thumbs.ls
        await page.evaluate (links) ->
          Promise.all Array.from(document.querySelectorAll '.fx').map (el, i) ->
            name = el.dataset.fx
            mteffect.load(name).then (e) ->
              font = e.font
              fpath = if font.indexOf('/') >= 0 => font else "#font/normal/400.ttf"
              face = new FontFace(font, "url(\"#links/#{encodeURI fpath}\")")
              face.load!then ->
                document.fonts.add face
                # filter / gradient 的 id 加上序號, 同一頁放多個效果時不互相干擾
                html = e.html.replace(/id="([^"]+)"/g, "id=\"$1-#i\"").replace(/url\(#([^)]+)\)/g, "url(\#$1-#i)").replace(/href="#([^"]+)"/g, "href=\"\#$1-#i\"")
                el.innerHTML = html
                Array.from(el.querySelectorAll 'svg text').map ->
                  it.style.fontFamily = "\"#font\""
                  it.textContent = el.dataset.t
                  # 效果的字級預設 64 ( 500 x 150 的畫布 ), 短字放大填滿
                  it.style.fontSize = "#{el.dataset.size or 110}px"
        , FONT-LINKS
        await page.wait-for-network-idle {idle-time: 200}
        await new Promise -> set-timeout it, 200
        box = await page.$ '#box'
        await box.screenshot {path: path.join(des, "#k-#tag.png")}
        console.log "[landing-thumbs] #k-#tag"
  finally
    await browser.close!
    server.close!

main!catch (e) -> console.error "[landing-thumbs] failed:", e; process.exit 1
