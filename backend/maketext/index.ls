require! <[fs path lderror @servebase/backend/aux]>
(backend) <- (->module.exports = it) _
{config, db, route: {app, api}} = backend
if config.base != \web => return

# 讀 json 檔, 檔案改變 ( 重新 build ) 時才重新讀取
cached-json = (file) ->
  cache = mtime: 0, data: {}
  ->
    mtime = fs.stat-sync(file).mtime-ms
    if mtime != cache.mtime => cache <<< {mtime, data: JSON.parse(fs.read-file-sync file)}
    cache.data
# 效果資料由 tool/maketext/build-effects.ls 產生
effects = cached-json path.join(__dirname, '../../frontend/web/static/js/effects/meta.json')
# 字型頁的資料由 tool/maketext/build-fonts.ls 產生 ( 依 src/fonts.yaml 的順序 )
fonts = cached-json path.join(__dirname, '../../frontend/web/static/js/fonts/meta.json')
# Font Maker 的效果資料由 tool/maketext/build-font-maker.ls 產生 ( 依 src/font-maker.yaml 的順序 )
font-maker = cached-json path.join(__dirname, '../../frontend/web/static/js/font-maker/meta.json')
# AI 文字特效提詞庫的資料由 tool/maketext/build-prompts.ls 產生 ( 依 src/prompts.yaml 的順序 )
prompts = cached-json path.join(__dirname, '../../frontend/web/static/js/prompts/meta.json')

# 符號 / 工具 / 占卜區與多語版本 ( 各頁的資料在 frontend/web/src/sections/ )
sections = require(\./sections)
sections backend

# 單一效果的獨立頁. 不存在的效果交給後面的 404
# 有自己網址 ( effect.yaml 的 page, 例: /font-to-svg/ ) 的效果轉到該網址
app.get \/effect/:name, (req, res, next) ->
  if !(effect = effects![req.params.name]) => return next!
  if effect.page => return res.redirect 301, effect.page
  res.render \effect/index.pug, {effect}

# 字型頁: 所有字型 ( 依分類 ) 與單一字型. 網址少了結尾的 / 時補上
app.get \/font, (req, res) ->
  if !/\/$/.test(req.path) => return res.redirect 301, '/font/'
  res.render \font/list.pug, {fonts: [v for k, v of fonts!]}
# 趣味字型 /font/fun/ ( 與 /zh-tw/、/ja/ 版本 ): 一個系列一區. 目前只有密碼字型 ( selfont 專案, xlfont/selfont 由中文推導出的假文字 ).
# 資料 src/font-fun/<系列>.json 與字型檔由 tool/maketext/build-font-fun.py 產生. 字型檔放在 xlfont.maketext.io/fun/;
# 本機有 static/assets/fun ( 連到 build-font-fun.py 的產出, 不進 git ) 時用本機的
fun-series = <[cipher]>.map (k) -> {key: k, data: cached-json path.join(__dirname, "../../frontend/web/src/font-fun/#k.json")}
fun-local = path.join __dirname, '../../frontend/web/static/assets/fun'
app.get /^(?:\/(zh-tw|ja))?\/font\/fun\/?$/, (req, res) ->
  lng = req.params.0
  u = (if lng => "/#lng" else '') + '/font/fun/'
  if req.path != u => return res.redirect 301, u
  base = if fs.exists-sync(fun-local) => '/assets/fun/' else 'https://xlfont.maketext.io/fun/'
  res.render \font/fun.pug, {series: fun-series.map(-> {key: it.key} <<< it.data!), base, lng: lng or \en}
# 單款的頁面 /font/fun/<slug>/ ( 分享用 ). 不存在的字型交給後面的 404
app.get /^(?:\/(zh-tw|ja))?\/font\/fun\/([a-z0-9-]+)\/?$/, (req, res, next) ->
  [lng, slug] = [req.params.0, req.params.1]
  series = fun-series.map(-> {key: it.key} <<< it.data!)
  if !(font = [f for s in series for f in s.fonts when f.slug == slug].0) => return next!
  u = (if lng => "/#lng" else '') + "/font/fun/#slug/"
  if req.path != u => return res.redirect 301, u
  base = if fs.exists-sync(fun-local) => '/assets/fun/' else 'https://xlfont.maketext.io/fun/'
  res.render \font/fun.pug, {series, font, base, lng: lng or \en}
app.get \/font/:slug, (req, res, next) ->
  if !(font = fonts![req.params.slug]) => return next!
  if !/\/$/.test(req.path) => return res.redirect 301, "/font/#{font.slug}/"
  list = [v for k, v of fonts!]
  # 同分類的其它字型, 從這個字型之後依序取 8 個 ( 每頁不同, 也讓每個字型都被連到 )
  # 中文字型只和中文字型比
  same = list.filter -> if font.zh => it.zh else !it.zh and it.category == font.category
  i = same.index-of font
  similar = [same[(i + j) % same.length] for j from 1 til Math.min(9, same.length)]
  res.render \font/index.pug, {font, similar, effects: font.effects.map((k) -> effects![k]).filter(-> it)}

# 提詞庫: 全部 ( 依分類 ) 與單一風格. 網址少了結尾的 / 時補上
# Font Maker: 效果列表與各效果頁. 網址少了結尾的 / 時補上
app.get \/font-maker, (req, res) ->
  if !/\/$/.test(req.path) => return res.redirect 301, '/font-maker/'
  {effects, showcase} = font-maker!
  res.render \font-maker/index.pug, {effects, showcase}
app.get \/font-maker/:slug, (req, res, next) ->
  {effects, showcase} = font-maker!
  if !(effect = effects.find -> it.slug == req.params.slug) => return next!
  if !/\/$/.test(req.path) => return res.redirect 301, "/font-maker/#{effect.slug}/"
  res.render \font-maker/effect.pug, {effect, effects, showcase}

app.get \/prompts, (req, res) ->
  if !/\/$/.test(req.path) => return res.redirect 301, '/prompts/'
  res.render \prompts/list.pug, {prompts: prompts!}
app.get \/prompts/:key, (req, res, next) ->
  {categories, styles} = prompts!
  if !(style = styles.find -> it.key == req.params.key) => return next!
  if !/\/$/.test(req.path) => return res.redirect 301, "/prompts/#{style.key}/"
  related = style.related.map((k) -> styles.find -> it.key == k).filter(-> it)
  res.render \prompts/index.pug, {style, related, category: categories.find(-> it.key == style.category)}

# 有自己網址的效果的獨立頁. 網址少了結尾的 / 時補上
app.get '*', (req, res, next) ->
  if /\./.test(req.path) => return next!
  p = req.path.replace(/\/?$/, '/')
  if !(effect = [v for k, v of effects! when v.page == p].0) => return next!
  if req.path != p => return res.redirect 301, p
  res.render \effect/index.pug, {effect}

# 收藏 ( star ): 需登入. 表格見 config/web/db/100.star.sql
# 未登入時清單回空陣列 ( 每頁都會問, 不當成錯誤 )
api.get \/star, (req, res) ->
  if !(req.user and req.user.key) => return res.send []
  db.query "select effect from star where owner = $1 order by createdtime", [req.user.key]
    .then (r = {}) -> res.send r.[]rows.map (.effect)

api.put \/star/:name, aux.signedin, (req, res) ->
  if !effects![name = req.params.name] => return lderror.reject 404
  db.query "insert into star (owner, effect) values ($1, $2) on conflict do nothing", [req.user.key, name]
    .then -> res.send {}

api.delete \/star/:name, aux.signedin, (req, res) ->
  db.query "delete from star where owner = $1 and effect = $2", [req.user.key, req.params.name]
    .then -> res.send {}

# sitemap: 固定頁面 + 每個效果的獨立頁 + 字型頁 + 提詞頁 + 文章 ( static/articles/<name>/ ) + 樣版 ( static/templates/<size>/ )
# + Font Maker 各效果頁
# + 符號 / 工具 / 占卜區 ( 含語言版本 )
static-dir = path.join __dirname, '../../frontend/web/static'
# static/<dir>/ 下有 index.html 的子目錄
subpages = (dir) ->
  fs.readdir-sync(path.join static-dir, dir)
    .filter -> fs.exists-sync path.join(static-dir, dir, it, 'index.html')
    .map -> "/#dir/#it/"
app.get \/sitemap.xml, (req, res) ->
  urls = <[/ /fancy/ /templates/ /font/ /font-maker/ /prompts/ /privacy /tos]>
  urls ++= [(v.page or "/effect/#k/") for k, v of effects!]
  urls ++= ["/font/#k/" for k of fonts!]
  urls ++= [l + p for p in ['/font/fun/'] ++ [f.slug for s in fun-series for f in s.data!fonts].map(-> "/font/fun/#it/") for l in ['' '/zh-tw' '/ja']]
  urls ++= prompts!styles.map -> "/prompts/#{it.key}/"
  urls ++= font-maker!effects.map -> "/font-maker/#{it.slug}/"
  urls ++= subpages(\articles) ++ subpages(\templates)
  urls ++= sections.urls!
  res.type \application/xml .send """
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  #{urls.map(-> "  <url><loc>https://maketext.io#it</loc></url>").join('\n')}
  </urlset>
  """
