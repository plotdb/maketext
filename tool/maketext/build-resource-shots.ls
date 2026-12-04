#!/usr/bin/env lsc
# 首頁與效果頁「More Resources」卡片 ( src/pug/modules/mt/resources.pug ) 用的站內頁面截圖
#
#   lsc tool/maketext/build-resource-shots.ls [key ...]   # 不給 key 就全部重截
#
# 截 MAKETEXT ( 預設本機的 https://maketext.test, 需要 dev server ) 各頁 1280 x 800 的畫面, 捲到 scroll 指定的元素,
# 藏起廣告與 cookie 提示, 縮成 480 x 300 存成 frontend/web/static/assets/img/resources/<key>.webp.
# awesome text makers 直接用文章的封面圖, 不在這裡截.
require! <[fs path puppeteer]>

des = path.resolve __dirname, '../../frontend/web/static/assets/img/resources'
MAKETEXT = process.env.MAKETEXT or 'https://maketext.test'
[W, H, SCALE] = [1280, 800, 0.375]

# key: [網址, 捲到哪個元素 ( 沒有則在頁首 )]
shots =
  fancy: ['/fancy/', '#gallery']
  templates: ['/templates/', '#templates']
  'font-to-svg': ['/font-to-svg/?edit=1&t=Font%20to%20SVG&font=Pacifico', null]
  fonts: ['/font/', '.mt-font-grid']
  effects: ['/', '#gallery']

main = ->>
  keys = process.argv.slice(2).filter -> !/\.ls$/.test(it)
  list = [[k, v] for k, v of shots when !keys.length or k in keys]
  fs.mkdir-sync des, {recursive: true}
  browser = await puppeteer.launch {accept-insecure-certs: true}
  try
    page = await browser.new-page!
    await page.set-viewport {width: W, height: H, device-scale-factor: SCALE}
    for [key, [url, sel]] in list =>
      await page.goto "#MAKETEXT#url", {wait-until: \networkidle0}
      await page.add-style-tag {content: '.cbad, .mt-cbad-inline-wrap, #mt-cookie { display: none !important; }'}
      if sel => await page.evaluate ((sel) -> window.scrollTo 0, document.querySelector(sel).getBoundingClientRect!top + window.scrollY - 40), sel
      await new Promise -> set-timeout it, 1500
      await page.screenshot {path: path.join(des, "#key.webp"), type: \webp, quality: 85}
      console.log "[build-resource-shots] #key"
  finally
    await browser.close!

main!catch (e) -> console.error "[build-resource-shots] failed:", e; process.exit 1
