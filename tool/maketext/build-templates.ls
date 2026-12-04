#!/usr/bin/env lsc
# 樣版 ( frontend/web/src/templates.yaml ) 的縮圖與給 pug 的清單
#
#   lsc tool/maketext/build-templates.ls [key ...]   # 不給 key 就全部重產縮圖
#
#  - 縮圖: frontend/web/static/assets/templates/<key>.webp. 以樣版的尺寸比例, 寬 W px ( 2 倍解析度 ) 輸出.
#    文字外框加 PADDING 後補到該比例, 同 editor 選了固定尺寸時的匯出範圍 ( src/ls/editor/layout.ls )
#  - 清單: frontend/web/src/pug/modules/mt/template-list.pug ( mtTemplates / mtTemplatePages, 見 templates 頁 )
#
# 同 build-thumbs.ls: 需要先 build effects 與 css / js ( dev server 或 srcbuild ), 並可連到 xlfont.maketext.io,
# 依賴 ( puppeteer ) 在 tool/maketext/package.json.
require! <[fs path http js-yaml puppeteer]>

web = path.resolve __dirname, '../../frontend/web'
root = path.join web, 'static'
des = path.join root, 'assets/templates'
list-file = path.join web, 'src/pug/modules/mt/template-list.pug'
sizes-file = path.join web, 'src/pug/modules/mt/sizes.pug'
[W, SCALE, PADDING] = [400, 2, 20]
FONT-LINKS = 'https://xlfont.maketext.io/links'

# 尺寸清單在 sizes.pug ( editor 的選單也用它 ), 取出其中的陣列
sizes = do ->
  code = fs.read-file-sync(sizes-file).toString!
  (new Function "#{code.substring(code.indexOf('var mtSizes'))}; return mtSizes;")!
data = js-yaml.load fs.read-file-sync(path.join web, 'src/templates.yaml')
meta = JSON.parse fs.read-file-sync(path.join root, 'js/effects/meta.json')
for t in data.templates =>
  if !(s = sizes.find -> it.key == t.size) => throw new Error "#{t.key}: unknown size #{t.size}"
  if !meta[t.effect] => throw new Error "#{t.key}: unknown effect #{t.effect}"
  t <<< {w: s.w, h: s.h}
for k of data.pages => if !(sizes.find -> it.key == k and it.page) => throw new Error "page #k: not a size with page: true"

write-list = ->
  templates = data.templates.map -> it{key, size, effect, text, name, w, h} <<< (if it.font => {font: it.font} else {})
  fs.write-file-sync list-file, """
  //- module
  //- 由 tool/maketext/build-templates.ls 依 src/templates.yaml 產生, 不要手動修改
  - var mtTemplates = #{JSON.stringify templates}
  - var mtTemplatePages = #{JSON.stringify data.pages}

  """

mime = '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif'
serve = -> new Promise (res) ->
  server = http.create-server (req, rsp) ->
    f = path.join root, decodeURIComponent(req.url.split('?').0)
    if !(f.indexOf(root) == 0 and fs.exists-sync(f) and fs.stat-sync(f).is-file!) => return rsp.end!
    rsp.write-head 200, {'Content-Type': mime[path.extname f] or 'application/octet-stream'}
    fs.create-read-stream(f).pipe rsp
  server.listen 0, '127.0.0.1', -> res server

page-html = (url) -> """
<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="#url/css/mt/index.css">
<style>
html, body { margin: 0; background: transparent; }
\#box svg { display: block; }
</style>
<script src="#url/js/effects/index.js"></script>
<script src="#url/js/editor/util.js"></script>
</head><body><div id="box"></div></body></html>
"""

main = ->>
  write-list!
  keys = process.argv.slice(2).filter -> !/\.ls$/.test(it)
  list = if keys.length => data.templates.filter(-> it.key in keys) else data.templates
  fs.mkdir-sync des, {recursive: true}
  server = await serve!
  url = "http://127.0.0.1:#{server.address!port}"
  browser = await puppeteer.launch!
  try
    page = await browser.new-page!
    await page.set-viewport {width: W, height: W * 2, device-scale-factor: SCALE}
    await page.goto "#url/"
    await page.set-content page-html(url), {wait-until: \networkidle0}
    for t in list =>
      h = Math.round(W * t.h / t.w)
      # 在頁面內執行 ( 會被序列化 ): 不可用到 LiveScript 的輔助函式. 範圍的算法同 src/ls/editor/layout.ls 的 box
      render = (t, w, h, links, padding) ->
        font = t.font or effects[t.effect].font
        fpath = if font.indexOf('/') >= 0 => font else "#font/normal/400.ttf"
        face = new FontFace(font, "url(\"#links/#{encodeURI fpath}\")")
        Promise.all [mteffect.load(t.effect), face.load!]
          .then ([e]) ->
            document.fonts.add face
            box = document.querySelector('#box')
            box.style.width = "#{w}px"
            box.style.height = "#{h}px"
            box.innerHTML = e.html.replace '<svg', "<svg width='100%' height='100%'"
            svg = box.querySelector 'svg'
            Array.from(svg.querySelectorAll 'text').map ->
              it.style.fontFamily = "\"#font\""
              mt-set-text it, t.text
            document.fonts.ready
          .then ->
            svg = document.querySelector '#box svg'
            ctm = svg.getScreenCTM!
            rs = Array.from(svg.querySelectorAll 'text').map(-> it.getBoundingClientRect!)
            x1 = (Math.min.apply(null, rs.map -> it.left) - ctm.e) / ctm.a
            x2 = (Math.max.apply(null, rs.map -> it.right) - ctm.e) / ctm.a
            y1 = (Math.min.apply(null, rs.map -> it.top) - ctm.f) / ctm.d
            y2 = (Math.max.apply(null, rs.map -> it.bottom) - ctm.f) / ctm.d
            b = {x: x1 - padding, y: y1 - padding, width: x2 - x1 + 2 * padding, height: y2 - y1 + 2 * padding}
            r = w / h
            [bw, bh] = if b.width / b.height < r => [b.height * r, b.height] else [b.width, b.width / r]
            svg.setAttribute 'viewBox', [b.x + b.width / 2 - bw / 2, b.y + b.height / 2 - bh / 2, bw, bh].join(' ')
      await page.evaluate render, t, W, h, FONT-LINKS, PADDING
      await page.wait-for-network-idle {idle-time: 100}
      await new Promise -> set-timeout it, 150
      box = await page.$ '#box'
      await box.screenshot {path: path.join(des, "#{t.key}.webp"), type: \webp, quality: 85}
      console.log "[build-templates] #{t.key}"
  finally
    await browser.close!
    server.close!
  console.log "[build-templates] #{list.length} templates -> #{path.relative process.cwd!, des}"

main!catch (e) -> console.error "[build-templates] failed:", e; process.exit 1
