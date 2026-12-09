#!/usr/bin/env lsc
# 字型頁 ( /font/<slug>/, backend/maketext/font.ls ) 的資料
#
#   lsc tool/maketext/build-fonts.ls [google fonts 目錄]
#
# 讀 frontend/web/src/fonts.yaml 的字型清單 ( fonts, 以及中文字型 chinese: 頁面上另成一區, 字型的 zh 為 true ), 合併:
#  - xlfont 的 meta ( https://xlfont.maketext.io/meta/meta.json ): 分類, 樣式 ( style / weight ), 語系 ( subset )
#  - Google Fonts 的 METADATA.pb ( github.com/google/fonts 的 checkout, 預設為 xlfont repo 裡的
#    ../xlfont/collection/files/google ): 設計師, 授權, 加入的日期. 沒有這個目錄時這些欄位留空
#  - 效果 ( static/js/effects/meta.json ): 以該字型為預設字型的效果
# 輸出到 frontend/web/static/js/fonts/meta.json ( 依清單順序 ), 以及字型名稱的預覽圖
# frontend/web/static/assets/img/fonts/names.webp, names-1.webp ... ( 不放 /assets/fonts/: 正式機的 nginx 暫時把它導到 v1 的目錄 ): 以各字型的 ttf
# ( xlfont 的 links ) 寫出字型名稱, 依清單順序排成一欄, 每張 ROWS 格 ( webp 高度上限 16383 ), 每格 CELL-W x CELL-H, 以 SCALE 倍解析度輸出
# ( 字型的 sprite / row 欄位: 第幾張的第幾格. /font/ 等頁面以 mask 顯示,
# 見 templates.styl 的 .mt-font-name ). 不再從 xlfont 字型選擇器的 sprite 裁 ( 只有 40px 高、8 色 ). 繪圖用 puppeteer ( tool/maketext/package.json )
require! <[fs path js-yaml puppeteer]>

web = path.resolve __dirname, '../../frontend/web'
des = path.join web, 'static/js/fonts'
XFL-META = 'https://xlfont.maketext.io/meta/meta.json'
XFL-LINKS = 'https://xlfont.maketext.io/links'
# 每格顯示的大小 ( 改了要一起改 templates.styl 的 .mt-font-name 與 pug 的 --y ), 以 SCALE 倍繪製; FSIZE: 字級, 太寬時縮小
[CELL-W, CELL-H, SCALE, FSIZE, ROWS] = [240, 60, 2, 34, 120]
google-dir = process.argv.slice(2).filter(-> !/\.ls$/.test(it)).0 or
  path.resolve(__dirname, '../../../../xlfont/collection/files/google')

# 網址用的名稱: 小寫, 非英數字換成 -
slug = (name) -> name.toLowerCase!replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

# google fonts 的 METADATA.pb ( protobuf 文字格式 ), 只取最上層的欄位
google-meta = ->
  ret = {}
  if !fs.exists-sync google-dir =>
    console.warn "[build-fonts] #google-dir not found, designer / license will be empty"
    return ret
  for lic in <[ofl apache ufl]> when fs.exists-sync(d = path.join google-dir, lic) =>
    for f in fs.readdir-sync(d) when fs.exists-sync(p = path.join d, f, 'METADATA.pb') =>
      code = fs.read-file-sync(p).toString!
      top = code.split('\n').filter(-> /^[a-z_]+: /.test it)
      get = (k) -> ((top.find(-> it.startsWith "#k: ") or '').match(/: "(.*)"$/) or [])[1]
      if name = get(\name) => ret[name] = {designer: get(\designer), license: get(\license), added: get(\date_added)}
  ret

main = ->>
  cfg = js-yaml.load(fs.read-file-sync path.join(web, 'src/fonts.yaml'))
  # 中文字型: 名稱或 {name, local, license, designer}, local 是中文名稱 ( 沒寫時用 xlfont 的 display name ).
  # 不在 Google Fonts 的沒有 METADATA.pb, 授權與設計者寫在 yaml
  zh = {}
  for c in (cfg.chinese or []) => zh[c.name or c] = if typeof(c) == \string => {} else c
  names = cfg.fonts ++ Object.keys(zh)
  xfl = await (await fetch XFL-META).json!
  idx = xfl.index
  families = {}
  for f, i in xfl.family => families[f.n] = f <<< {i}
  google = google-meta!
  effects = JSON.parse fs.read-file-sync(path.join web, 'static/js/effects/meta.json')
  out = {}
  for name in names =>
    if !(f = families[name]) => throw new Error "#name: not found on xlfont"
    if out[s = slug name] => throw new Error "#name: slug #s is already used by #{out[s].name}"
    # xl: 分割的字型 ( xlfont 格式, 依文字載入需要的部份 ), 中文字型多半是
    styles = f.fonts.map(-> {style: idx.style[it.s], weight: idx.weight[it.w]} <<< (if it.x => {xl: true} else {}))
      .sort (a, b) -> (+a.weight - +b.weight) or (if a.style == \italic => 1 else -1)
    g = google[name] or {}
    n = Object.keys(out).length
    out[s] = {
      # i: 在清單中的位置; sprite / row: 名稱預覽圖的第幾張 ( 0: names.webp, 1: names-1.webp ... ) 的第幾格
      slug: s, name, i: n, sprite: Math.floor(n / ROWS), row: n % ROWS
      category: idx.category[f.c]
      styles
      subsets: f.s.map(-> idx.subset[it]).filter(-> it and it != \menu).sort!
      designer: g.designer or zh[name]?designer or ''
      license: g.license or zh[name]?license or ''
      added: g.added or ''
      effects: [k for k, v of effects when !v.page and v.font.split('/').0 == name]
    } <<< (if zh[name] => {zh: true, local: zh[name].local or f.d or ''} else {})
  fs.mkdir-sync des, {recursive: true}
  fs.write-file-sync path.join(des, 'meta.json'), JSON.stringify(out)
  list = names.map(-> out[slug it])
  for j from 0 til Math.ceil(list.length / ROWS) =>
    await build-sprite list.slice(j * ROWS, (j + 1) * ROWS), (if j => "names-#j.webp" else 'names.webp')
  console.log "[build-fonts] #{names.length} fonts -> #{path.relative process.cwd!, des}"

# 字型名稱用該字型的 400 ( 沒有時用第一個 ) 樣式, 中文字型寫中文名稱. xfl 格式 ( 分割的字型 ) 的是目錄, 完整的檔案在 all.ttf
font-url = (f) ->
  s = f.styles.find(-> it.weight == \400 and it.style == \normal) or f.styles.0
  "#XFL-LINKS/#{encodeURIComponent f.name}/#{s.style}/#{s.weight}#{if s.xl => '/all.ttf' else '.ttf'}"

# 在頁面內以 canvas 寫出每個字型的名稱. 字型檔以 base64 傳入 ( FontFace 由 ArrayBuffer 載入, 不受跨網域限制 ),
# 中文字型的檔案很大 ( 數十 MB ), 一次傳一個字型
build-sprite = (fonts, file) ->>
  [w, h] = [CELL-W * SCALE, CELL-H * SCALE]
  browser = await puppeteer.launch!
  try
    page = await browser.new-page!
    await page.evaluate ((n, w, h) ->
      window.canvas = document.createElement 'canvas'
      canvas.width = w
      canvas.height = h * n
    ), fonts.length, w, h
    for f, j in fonts =>
      r = await fetch(url = font-url f)
      if !r.ok => throw new Error "#{f.name}: #url #{r.status}"
      await page.evaluate ((j, name, file, w, h, fsize) ->>
        ctx = canvas.getContext '2d'
        ctx.fillStyle = '#000'
        ctx.textBaseline = 'alphabetic'
        buf = Uint8Array.from(atob(file), -> it.charCodeAt 0).buffer
        family = "f#j"
        document.fonts.add(await new FontFace(family, buf).load!)
        ctx.font = "#{fsize}px #family"
        m = ctx.measureText name
        # 太寬時縮小; 依實際的字形外框置中 ( 不用 em box, 各字型的上下留白差很多 )
        s = Math.min 1, (w * 0.94) / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight)
        s = Math.min s, (h * 0.86) / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)
        ctx.save!
        ctx.translate w / 2, j * h + h / 2
        ctx.scale s, s
        ctx.fillText name,
          -(m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2,
          (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2
        ctx.restore!
      ), j, (f.local or f.name), Buffer.from(await r.arrayBuffer!).toString(\base64), w, h, FSIZE * SCALE
    data = await page.evaluate -> canvas.toDataURL('image/webp', 0.9)
    fs.mkdir-sync (d = path.join web, 'static/assets/img/fonts'), {recursive: true}
    fs.write-file-sync path.join(d, file), Buffer.from(data.split(',').1, \base64)
  finally
    await browser.close!

main!catch (e) -> console.error "[build-fonts] failed:", e.message; process.exit 1
