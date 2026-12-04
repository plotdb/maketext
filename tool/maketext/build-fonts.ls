#!/usr/bin/env lsc
# 字型頁 ( /font/<slug>/, backend/maketext/font.ls ) 的資料
#
#   lsc tool/maketext/build-fonts.ls [google fonts 目錄]
#
# 讀 frontend/web/src/fonts.yaml 的字型清單, 合併:
#  - xlfont 的 meta ( https://xlfont.maketext.io/meta/meta.json ): 分類, 樣式 ( style / weight ), 語系 ( subset )
#  - Google Fonts 的 METADATA.pb ( github.com/google/fonts 的 checkout, 預設為 xlfont repo 裡的
#    ../xlfont/collection/files/google ): 設計師, 授權, 加入的日期. 沒有這個目錄時這些欄位留空
#  - 效果 ( static/js/effects/meta.json ): 以該字型為預設字型的效果
# 輸出到 frontend/web/static/js/fonts/meta.json ( 依清單順序 ), 以及字型名稱的預覽圖
# frontend/web/static/assets/img/fonts/names.webp ( 不放 /assets/fonts/: 正式機的 nginx 暫時把它導到 v1 的目錄 ): 從 xlfont 字型選擇器用的 sprite 裁出這些字型, 依清單順序排成一欄,
# 每格 CELL-W x CELL-H ( /font/ 等頁面以 background-position 顯示 ). 裁圖用 puppeteer ( tool/maketext/package.json )
require! <[fs path js-yaml puppeteer]>

web = path.resolve __dirname, '../../frontend/web'
des = path.join web, 'static/js/fonts'
XFL-META = 'https://xlfont.maketext.io/meta/meta.json'
XFL-SPRITE = 'https://xlfont.maketext.io/meta/sprite.webp'
# xlfont 的 sprite: 每列 5 格, 每格 188 x 50, 依 meta.json 的 family 順序
[CELL-W, CELL-H, COLS] = [188, 50, 5]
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
  names = js-yaml.load(fs.read-file-sync path.join(web, 'src/fonts.yaml')).fonts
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
    styles = f.fonts.map(-> {style: idx.style[it.s], weight: idx.weight[it.w]})
      .sort (a, b) -> (+a.weight - +b.weight) or (if a.style == \italic => 1 else -1)
    g = google[name] or {}
    out[s] = {
      # i: 在清單 ( 與 names.webp ) 中的位置
      slug: s, name, i: Object.keys(out).length
      category: idx.category[f.c]
      styles
      subsets: f.s.map(-> idx.subset[it]).filter(-> it and it != \menu).sort!
      designer: g.designer or ''
      license: g.license or ''
      added: g.added or ''
      effects: [k for k, v of effects when !v.page and v.font.split('/').0 == name]
    }
  fs.mkdir-sync des, {recursive: true}
  fs.write-file-sync path.join(des, 'meta.json'), JSON.stringify(out)
  await build-sprite names.map(-> families[it].i)
  console.log "[build-fonts] #{names.length} fonts -> #{path.relative process.cwd!, des}"

# 在頁面內以 canvas 裁圖. sprite 以 data url 傳入 ( 跨網域的圖畫進 canvas 後不能匯出 )
build-sprite = (indexes) ->>
  buf = Buffer.from(await (await fetch XFL-SPRITE).arrayBuffer!)
  browser = await puppeteer.launch!
  try
    page = await browser.new-page!
    data = await page.evaluate ((src, indexes, w, h, cols) ->
      new Promise (res, rej) ->
        img = new Image!
        img.onerror = rej
        img.onload = ->
          canvas = document.createElement 'canvas'
          canvas.width = w
          canvas.height = h * indexes.length
          ctx = canvas.getContext '2d'
          indexes.forEach (i, j) -> ctx.drawImage img, (i % cols) * w, Math.floor(i / cols) * h, w, h, 0, j * h, w, h
          # sprite 的空白處 alpha 是 1 ( 不是 0 ), 以 mask 顯示時會看到淡淡的方框, 清成全透明
          px = ctx.getImageData 0, 0, canvas.width, canvas.height
          for k from 3 til px.data.length by 4 => if px.data[k] < 8 => px.data[k] = 0
          ctx.putImageData px, 0, 0
          res canvas.toDataURL('image/webp', 0.9)
        img.src = src
    ), "data:image/webp;base64,#{buf.toString \base64}", indexes, CELL-W, CELL-H, COLS
    fs.mkdir-sync (d = path.join web, 'static/assets/img/fonts'), {recursive: true}
    fs.write-file-sync path.join(d, 'names.webp'), Buffer.from(data.split(',').1, \base64)
  finally
    await browser.close!

main!catch (e) -> console.error "[build-fonts] failed:", e.message; process.exit 1
