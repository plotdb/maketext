#!/usr/bin/env lsc
# Font Maker ( /font-maker/ ) 的資料與首頁卡片的展示字型
#
#   lsc tool/maketext/build-font-maker.ls [-f] [effect ...]
#
# 1. 讀 frontend/web/src/font-maker.yaml ( 效果的順序與展示字型 ) 與各效果檔 ( static/js/font-maker/effects/<key>.js,
#    由 src/ls/font-maker/effects/<key>.ls 編譯, 需先 build ), 整理成 static/js/font-maker/meta.json 給後端產生頁面
#    ( backend/maketext/index.ls ). 效果檔在 node 裡載入, 只讀資料, 不執行效果.
# 2. 首頁卡片的展示字型: 展示字型套上每種效果的預設參數, 只含 ASCII, 輸出 static/assets/font-maker/<key>.woff2
#    ( wawoff2 壓縮: otf 的圓點 / 方塊外框重複很多, woff2 只有十分之一以下 ).
#    只重做效果版本 / 預設參數 / 展示字型有變的 ( 紀錄在 static/assets/font-maker/cards.json ); -f 或指定效果則重做指定的.
#    改造用的是頁面同一份程式, 在 puppeteer 裡執行, 結果與效果頁一致. 字型從 xlfont 下載.
# 依賴放在 tool/maketext/package.json ( 先在此目錄 npm install ).
require! <[fs path http vm crypto js-yaml puppeteer wawoff2]>

web = path.resolve __dirname, '../../frontend/web'
root = path.join web, 'static'
des = path.join root, 'assets/font-maker'
meta-file = path.join root, 'js/font-maker/meta.json'
cards-file = path.join des, 'cards.json'
XFL = 'https://xlfont.maketext.io/links/'

args = process.argv.slice(2).filter -> !/\.ls$/.test(it)
force = \-f in args
want = args.filter -> it != \-f

# ---- 1. 效果資料 ----

cfg = js-yaml.load fs.read-file-sync(path.join web, 'src/font-maker.yaml')
# core.js 與效果檔在 node 的 vm 裡執行 ( window 指向自己 ), 只用登記的資料
sandbox = {Math, JSON, console}
sandbox.window = sandbox
vm.create-context sandbox
load-js = (f) ->
  if !fs.exists-sync(f) => throw new Error("#{path.relative process.cwd!, f} not found ( build the frontend first )")
  vm.run-in-context fs.read-file-sync(f, \utf8), sandbox, {filename: f}
# core 用到 @xlfont/craft ( window.xfcraft )
load-js path.join(web, 'node_modules/@xlfont/craft/index.js')
load-js path.join(root, 'js/font-maker/core.js')
for key in cfg.effects => load-js path.join(root, "js/font-maker/effects/#key.js")
reg = sandbox.font-maker.effects

# 卡片的字型: 效果指定的 ( font ), 沒有就用 showcase. 只支援不分割的 ttf ( 西文字型 )
# 卡片字型的簽章: 效果版本 / 預設參數 / 字型有變才重做. 也當作卡片字型網址的 ?v= ( 重做後瀏覽器不會用到舊的快取 )
sc = cfg.showcase
fonts-meta = JSON.parse fs.read-file-sync(path.join root, 'js/fonts/meta.json')
font-of = (e) ->
  f = e.font or {name: sc.name, weight: sc.weight}
  m = [v for k, v of fonts-meta when v.name == f.name].0
  {name: f.name, weight: f.weight or \400, style: f.style or \normal, label: f.label or (m and m.local) or f.name, license: (m and m.license) or \OFL}
sig = (e) -> crypto.create-hash(\md5).update(JSON.stringify [e.version, e.params, font-of(e)]).digest(\hex)

err = []
slugs = {}
# 效果的分類 ( src/font-maker.yaml 的 groups )
group-of = {}
for g, i in cfg.groups or [] => for k in g.effects => group-of[k] = {key: g.key, label: g.label, order: i}
effects = cfg.effects.map (key) ->
  if !(e = reg[key]) => err.push "#key: not registered ( key in the effect file differs? )"; return null
  for k in <[slug name desc how]> when !e[k] => err.push "#key: missing #k"
  for k in <[features samples]> when !(Array.isArray(e[k]) and e[k].length) => err.push "#key: missing #k"
  if e.font
    m = [v for k, v of fonts-meta when v.name == e.font.name].0
    if !m => err.push "#key: font #{e.font.name} not found"
    else if !m.styles.find(-> it.weight == (e.font.weight or \400) and it.style == (e.font.style or \normal)) => err.push "#key: font #{e.font.name} has no #{e.font.weight} #{e.font.style or ''}"
    else if m.zh => err.push "#key: font #{e.font.name} is a Chinese font ( cards need a latin font )"
  if slugs[e.slug] => err.push "#key: slug #{e.slug} also used by #{slugs[e.slug]}"
  slugs[e.slug] = key
  # 參數只留描述 ( 不含函式 )
  params = {}
  for n, v of e.params => params[n] = {[k, v[k]] for k in <[name min max step value unit loop anim]> when v[k]?}
  ret = {key, version: e.version or 1, needs: e.needs or [], font: font-of(e), slug: e.slug, name: e.name, zh: e.zh, desc: e.desc, features: e.features, how: e.how, samples: e.samples, params}
  ret <<< card: sig(ret).slice(0, 8)
  # 分類 ( {key, label} ) 不影響卡片的字型, 不算進 sig. 列表頁依 order ( yaml 的順序 ) 整理出篩選選單
  if !(ret.group = group-of[key]) => err.push "#key: not in any group ( src/font-maker.yaml )"
  ret
if err.length => console.error err.join('\n'); process.exit 1

# 預設字型的筆畫粗細 ( font.sw ): 效果頁依「目前字型 / 預設字型」的比例換算參數 ( core.ls 的 adapt ).
# 字型沒變就沿用上次 meta.json 的值, 否則下載字型來量
old = try JSON.parse(fs.read-file-sync meta-file).effects catch => []
opentype = require path.join(web, 'node_modules/@plotdb/opentype.js/dist/opentype.js')
font-key = (f) -> "#{f.name}/#{f.style}/#{f.weight}"
measure = (e) ->
  o = old.find -> it.font and it.font.sw and font-key(it.font) == font-key(e.font)
  if o => return Promise.resolve(e.font.sw = o.font.sw)
  fetch(XFL + encodeURI(font-key e.font) + '.ttf')
    .then -> it.array-buffer!
    .then (buf) ->
      e.font.sw = +sandbox.font-maker.weight(opentype.parse buf).toFixed(5)
      console.log "#{e.key}: stroke weight of #{font-key e.font} = #{e.font.sw}"
_ <- effects.reduce(((p, e) -> p.then -> measure e), Promise.resolve!).then
fs.mkdir-sync path.dirname(meta-file), {recursive: true}
fs.write-file-sync meta-file, JSON.stringify({showcase: cfg.showcase, effects}, null, 1)
console.log "#{path.relative process.cwd!, meta-file}: #{effects.length} effects"

# ---- 2. 卡片的展示字型 ----

cards = if fs.exists-sync(cards-file) => JSON.parse(fs.read-file-sync cards-file) else {}
keys = effects
  .filter (e) -> if want.length => e.key in want else force or cards[e.key] != sig(e) or !fs.exists-sync(path.join des, "#{e.key}.woff2")
  .map (.key)
if !keys.length => console.log "cards: up to date"; process.exit 0

mime = '.js': 'text/javascript; charset=utf-8', '.wasm': 'application/wasm'
# 執行用的空白頁: 載入 opentype.js / PathKit / core.js / 效果檔 ( 與 static 同網域, PathKit 才載得到 wasm )
PAGE = """
<html><body>
<script src="/assets/lib/@plotdb/opentype.js/main/dist/opentype.min.js"></script>
<script src="/assets/lib/pathkit-wasm/main/pathkit.js"></script>
<script src="/assets/lib/paper/main/paper-core.min.js"></script>
<script src="/assets/lib/@xlfont/craft/main/index.min.js"></script>
<script src="/js/font-maker/core.js"></script>
#{keys.map(-> "<script src=\"/js/font-maker/effects/#it.js\"></script>").join('\n')}
</body></html>"""
serve = -> new Promise (res) ->
  server = http.create-server (req, rsp) ->
    if req.url == '/__font-maker' => rsp.write-head 200, {'Content-Type': 'text/html; charset=utf-8'}; return rsp.end PAGE
    f = path.join root, decodeURIComponent(req.url.split('?').0)
    if !(f.indexOf(root) == 0 and fs.exists-sync(f) and fs.stat-sync(f).is-file!) => rsp.write-head 404; return rsp.end!
    rsp.write-head 200, {'Content-Type': mime[path.extname f] or 'application/octet-stream'}
    fs.create-read-stream(f).pipe rsp
  server.listen 0, '127.0.0.1', -> res server

fs.mkdir-sync des, {recursive: true}
(server) <- serve!then _
base = "http://127.0.0.1:#{server.address!port}"
browser = null
puppeteer.launch!
  .then -> browser := it; browser.new-page!
  .then (page) ->
    page.on \console, -> console.log "  [page]", it.text!
    page.goto "#base/__font-maker"
      .then ->
        # 一個一個做 ( 每個效果的字型不同 )
        jobs = keys.map (key) ->
          f = font-of effects.find(-> it.key == key)
          {key, url: XFL + encodeURI("#{f.name}/#{f.style}/#{f.weight}") + '.ttf', source: "#{f.name} #{f.weight}", license: f.license}
        page.evaluate ((jobs, lib) ->
          fontMaker.init lib
          ascii = [i for i from 32 til 127]
          ret = []
          jobs.reduce ((p, j) -> p.then ->
            # 原本的字型檔交給 core ( @xlfont/craft ) 修補, 保留字距
            fetch(j.url).then((r) -> r.arrayBuffer!).then (buf) ->
              fontMaker.build {buf, key: j.key, codes: ascii, source: j.source, license: j.license, name: "Font Maker #{fontMaker.effects[j.key].name}"}
            .then (made) ->
              u8 = new Uint8Array made.buffer
              s = ''
              for i from 0 til u8.length by 8192 => s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192))
              ret.push {key: j.key, b64: btoa(s)}
          ), Promise.resolve!
            .then -> ret
        ), jobs, "#base/assets/lib/pathkit-wasm/main/"
  .then (list) ->
    # wawoff2 ( wasm ) 不能同時壓縮多個, 會互相蓋掉記憶體 ( 輸出全是 0 ), 一個一個來
    list.reduce ((p, {key, b64}) -> p.then ->
      wawoff2.compress(Buffer.from(b64, \base64)).then (buf) ->
        f = path.join des, "#key.woff2"
        fs.write-file-sync f, buf
        cards[key] = sig(effects.find -> it.key == key)
        console.log "#key -> #{path.relative process.cwd!, f} ( #{Math.round(buf.length / 1024)} KB )"
    ), Promise.resolve!
  .then -> fs.write-file-sync cards-file, JSON.stringify(cards, null, 1)
  .catch -> console.error it; process.exit-code = 1
  .finally ->
    browser?.close!
    server.close!
