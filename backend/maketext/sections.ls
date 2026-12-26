require! <[fs path js-yaml]>
# 符號 ( /symbols/ ), 工具 ( /tools/ ), 占卜 ( /fortune/ ), 名字產生器 ( /name-generator/ ) 四區的頁面, 以及各頁的多語版本 ( /<lng>/<section>/... )
#
# 每一頁是 frontend/web/src/sections/<section>/<page>.yaml ( 區首頁的 page 是 index ), 欄位:
#   langs: 有哪些語言版本 ( en 以外, 例: [zh-tw, ja] ). en 一定有 ( 網址不加語言 )
#   title / desc / name: 頁面標題 ( <title> ), meta description, 選單與卡片上的名稱. 字串或 {en, zh-tw, ja ...}
#   subs: 子頁面的 key ( 選填, 例: 各國的姓名產生器 /tools/name-generator/japan/ ). 子頁沿用同一個 view, 以 sub 區分
#   order: 區首頁列表的順序 ( 小的在前, 預設 100 ); hidden: true 不列在區首頁與 sitemap ( 做到一半的頁面 )
#   其它欄位是該頁自己的資料 ( 例: 符號的分組 )
# view: frontend/web/src/pug/<section>/<page>.pug, 沒有時用 <section>/default.pug ( 例: 只有資料的符號頁 )
# view 的 locals: section, page ( 上述 yaml, 加上 key ), sub, lng ( en / zh-tw / ja ... ), pages ( 同區所有頁面, 依 order )
#   區首頁的 pages 另外加上 MERGE 指定的其它區的頁面 ( 各頁有 section 欄位, 網址不變 ), 例: 占卜各頁也列在 /tools/
# 翻譯以 t() 取 ( base.pug ), 網址以 lurl() 加語言前綴
LNGS = <[zh-tw ja ko th]>
SECTIONS = <[symbols tools fortune name-generator]>
MERGE = tools: <[fortune]>

(backend) <- (->module.exports = it) _
{app} = backend.route
web = path.resolve __dirname, '../../frontend/web'

# 讀 yaml, 檔案改變時才重新讀取
cache = {}
load = (file) ->
  if !fs.exists-sync(file) => return null
  mtime = fs.stat-sync(file).mtime-ms
  if !cache[file] or cache[file].mtime != mtime =>
    cache[file] = {mtime, data: js-yaml.load(fs.read-file-sync file, \utf8) or {}}
  cache[file].data

# 符號頁的 Unicode 補充資料 ( sections/symbols/unicode/<page>.json, 由 tool/maketext/build-symbols-unicode.ls 產生 ):
# 該頁 yaml 還沒有的字, 依小類分組, 接在 yaml 的 groups 後面 ( 回傳新的物件, 不改快取 )
load-json = (file) ->
  if !fs.exists-sync(file) => return null
  mtime = fs.stat-sync(file).mtime-ms
  if !cache[file] or cache[file].mtime != mtime =>
    cache[file] = {mtime, data: JSON.parse(fs.read-file-sync file, \utf8)}
  cache[file].data
page-data = (section, key) ->
  p = load path.join(web, \src/sections, section, "#key.yaml")
  if !p => return null
  u = load-json path.join(web, \src/sections, section, \unicode, "#key.json")
  if !(u and u.groups and u.groups.length) => return p
  ({} <<< p) <<< {groups: (p.groups or []) ++ u.groups}

# 一區的所有頁面, 依 order
pages-of = (section) ->
  dir = path.join web, \src/sections, section
  if !fs.exists-sync(dir) => return []
  fs.readdir-sync(dir)
    .filter -> /^[a-z0-9-]+\.yaml$/.test it
    .map -> k = it.replace(/\.yaml$/, ''); {key: k} <<< page-data(section, k)
    .sort (a, b) -> ((a.order ? 100) - (b.order ? 100)) or (if a.key < b.key => -1 else 1)

# 列在區首頁的頁面 ( 不含區首頁本身與 hidden ), 加上所屬的區
listed = (section) -> pages-of(section).filter(-> !it.hidden and it.key != \index).map(-> it <<< {section})

view-of = (section, page) ->
  if fs.exists-sync path.join(web, \.view, section, "#page.js") => "#section/#page.pug" else "#section/default.pug"

# 頁面網址 ( 不含語言 )
url-of = (section, page, sub) ->
  "/#section/" + (if page == \index => '' else "#page/") + (if sub => "#sub/" else '')

# 舊網址: 外國名字產生器原本在 /tools/name-generator/<country>/, 搬到 /name-generator/country/<country>/
old-ng = new RegExp "^(?:/(#{LNGS.join '|'}))?/tools/name-generator(?:/([a-z0-9-]+))?/?$"
app.get old-ng, (req, res) ->
  [_, lng, sub] = old-ng.exec req.path
  res.redirect 301, (if lng => "/#lng" else '') + "/name-generator/country/" + (if sub => "#sub/" else '')

re = new RegExp "^(?:/(#{LNGS.join '|'}))?/(#{SECTIONS.join '|'})(?:/([a-z0-9-]+))?(?:/([a-z0-9-]+))?/?$"
app.get re, (req, res, next) ->
  [_, lng, section, page, sub] = re.exec req.path
  page = page or \index
  if !(p = page-data section, page) => return next!
  if lng and !((p.langs or []).includes lng) => return next!
  if sub and !((p.subs or []).includes sub) => return next!
  u = url-of section, page, sub
  if req.path != (if lng => "/#lng#u" else u) => return res.redirect 301, (if lng => "/#lng#u" else u)
  res.render view-of(section, page), {
    section, sub, lng: lng or \en
    page: {key: page} <<< p
    pages: (if page == \index => [section] ++ (MERGE[section] or []) else [section]).reduce(((a, s) -> a ++ listed s), [])
  }

# sitemap 用: 所有頁面的網址 ( 含語言版本與子頁 )
module.exports.urls = ->
  ret = []
  for section in SECTIONS
    for p in pages-of(section) when !p.hidden
      for sub in [null] ++ (p.subs or [])
        u = url-of section, p.key, sub
        ret.push u
        for lng in (p.langs or []) => ret.push "/#lng#u"
  ret
