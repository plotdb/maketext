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
app.get \/font/:slug, (req, res, next) ->
  if !(font = fonts![req.params.slug]) => return next!
  if !/\/$/.test(req.path) => return res.redirect 301, "/font/#{font.slug}/"
  list = [v for k, v of fonts!]
  # 同分類的其它字型, 從這個字型之後依序取 8 個 ( 每頁不同, 也讓每個字型都被連到 )
  same = list.filter -> it.category == font.category
  i = same.index-of font
  similar = [same[(i + j) % same.length] for j from 1 til Math.min(9, same.length)]
  res.render \font/index.pug, {font, similar, effects: font.effects.map((k) -> effects![k]).filter(-> it)}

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

# sitemap: 固定頁面 + 每個效果的獨立頁 + 字型頁 + 文章 ( static/articles/<name>/ ) + 樣版 ( static/templates/<size>/ )
static-dir = path.join __dirname, '../../frontend/web/static'
# static/<dir>/ 下有 index.html 的子目錄
subpages = (dir) ->
  fs.readdir-sync(path.join static-dir, dir)
    .filter -> fs.exists-sync path.join(static-dir, dir, it, 'index.html')
    .map -> "/#dir/#it/"
app.get \/sitemap.xml, (req, res) ->
  urls = <[/ /fancy/ /templates/ /font/ /privacy /tos]>
  urls ++= [(v.page or "/effect/#k/") for k, v of effects!]
  urls ++= ["/font/#k/" for k of fonts!]
  urls ++= subpages(\articles) ++ subpages(\templates)
  res.type \application/xml .send """
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  #{urls.map(-> "  <url><loc>https://maketext.io#it</loc></url>").join('\n')}
  </urlset>
  """
