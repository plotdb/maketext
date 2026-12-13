#!/usr/bin/env lsc
# Font Maker 效果的驗證: 一個效果套在 10 套固定字型 ( 涵蓋各種風格 ) + 10 套隨機字型上, 輸出一張對照圖與報告,
# 給人或 agent 檢查效果在各種字型上是否正常 ( 新增或修改效果之後跑 ).
#
#   lsc tool/maketext/check-font-maker.ls <effect> [--seed N] [--params '{"grid":12}'] [--fonts 'Anton,Poppins:700,Montserrat:400:italic']
#
# 第一列是效果指定的字型 ( 效果檔的 font ). --fonts: 只看這些字型 ( 挑效果的預設字型時比較用 ), 不跑固定 / 隨機字型與效能
#
# 輸出 tool/maketext/out/font-maker/<effect>.png 與 <effect>.json:
#  - 圖: 每列一套字型, 左邊原字型 ( 灰 ), 右邊套效果的結果, 有問題的字列在下面 ( 紅字 )
#  - 報告 ( 每套字型 ): 範例字與所有 ASCII 字逐字檢查
#      error ( 效果丟出例外 ), nan ( 座標不是數字 ), lost ( 原字有外框, 結果是空的 ), wild ( 結果超出原字外框 1 em 以上 )
#    以及效能: 一套西文字型做整套 ( 所有字 ) 與一套中文字型只做預覽文字的時間與檔案大小
#  - 隨機字型用 --seed 可重現 ( 沒給就隨機, 報告裡記著用了哪個 )
# --text: 西文字型的範例字 ( 預設 Hamburg 0123 &?!, 例: 首頁卡片的 ANY TEXT ANY PLACE ).
# 效果用預設參數, --params 可蓋掉部分參數. 參數跟效果頁一樣依字型的筆畫粗細換算 ( core.ls 的 adapt ), --no-adapt 不換算. 用的是頁面同一份程式 ( static/js/font-maker/, 需先 build ), 字型從 xlfont 載入.
# 依賴放在 tool/maketext/package.json ( 先在此目錄 npm install ).
require! <[fs path http vm puppeteer]>

web = path.resolve __dirname, '../../frontend/web'
root = path.join web, 'static'
out-dir = path.join __dirname, 'out/font-maker'

argv = process.argv.slice(2).filter -> !/\.ls$/.test(it)
opt = {}
key = null
i = 0
while i < argv.length
  a = argv[i++]
  if a == \--seed => opt.seed = +argv[i++]
  else if a == \--params => opt.params = JSON.parse argv[i++]
  else if a == \--no-adapt => opt.no-adapt = true
  else if a == \--text => opt.text = argv[i++]
  else if a == \--fonts => opt.fonts = argv[i++].split(',').map -> it.trim!split(':')
  else key = a
if !key => console.error "usage: lsc tool/maketext/check-font-maker.ls <effect> [--seed N] [--params JSON]"; process.exit 1
if !fs.exists-sync path.join(root, "js/font-maker/effects/#key.js") => console.error "effect not found: #key ( build the frontend first )"; process.exit 1
seed = opt.seed ? Math.floor(Math.random! * 1e6)

# 固定的字型: 各種風格各一 ( 幾何 / 無襯線 / 高對比襯線 / 連筆手寫 / 像素 / 窄體全大寫 / 細的手寫 / 斜體 / 中文圓體 / 中文明體 )
FIXED = [
  ['Poppins', '700'], ['Roboto', '400'], ['Playfair Display', '400'], ['Lobster', '400'], ['Press Start 2P', '400']
  ['Bebas Neue', '400'], ['Caveat', '400'], ['Montserrat', '400', 'italic'], ['jf-openhuninn-1-1', '400'], ['Noto Serif CJK TC', '400']
]
fonts = JSON.parse fs.read-file-sync(path.join root, 'js/fonts/meta.json')
fonts = [v for k, v of fonts]
by-name = {[f.name, f] for f in fonts}
rnd = do -> s = seed or 1; -> s := (s * 16807) % 2147483647; (s - 1) / 2147483646
pick = (f, w, style = \normal) ->
  s = f.styles.find(-> it.weight == w and it.style == style) or f.styles.0
  {name: f.name, label: f.local or f.name, zh: !!f.zh, xl: !!s.xl, style: s.style, weight: s.weight}
# 效果指定的字型: 在 node 裡載入 core 與效果檔讀資料 ( 同 build-font-maker.ls )
sandbox = {Math, JSON, console}
sandbox.window = sandbox
vm.create-context sandbox
# core 用到 @xlfont/craft ( window.xfcraft )
vm.run-in-context fs.read-file-sync(path.join(root, '../node_modules/@xlfont/craft/index.js'), \utf8), sandbox
for f in ['js/font-maker/core.js', "js/font-maker/effects/#key.js"] => vm.run-in-context fs.read-file-sync(path.join(root, f), \utf8), sandbox
def = sandbox.font-maker.effects[key].font
if opt.fonts
  list = opt.fonts.map ([n, w, st]) ->
    if !by-name[n] => console.error "font not found: #n"; process.exit 1
    pick by-name[n], (w or '400'), (st or 'normal')
else
  list = FIXED.map ([n, w, st]) -> pick by-name[n], w, st
  if def => list.unshift (pick by-name[def.name], (def.weight or '400'), (def.style or 'normal')) <<< {default: true}
  fixed-names = FIXED.map (.0)
  pool = fonts.filter -> !(it.name in fixed-names) and !(def and it.name == def.name)
  for k from 0 til 10
    f = pool.splice(Math.floor(rnd! * pool.length), 1).0
    s = f.styles[Math.floor(rnd! * f.styles.length)]
    list.push (pick f, s.weight, s.style) <<< {random: true}

mime = '.js': 'text/javascript; charset=utf-8', '.wasm': 'application/wasm'
PAGE = """
<html><head><meta charset="utf-8"><style>
body { margin: 0; padding: 16px 20px; width: 1360px; font: 13px/1.4 sans-serif; color: #222; background: \#fff }
h1 { font-size: 18px; margin: 0 0 4px } .sum { color: #555; margin-bottom: 12px }
.row { display: flex; align-items: center; gap: 16px; border-top: 1px solid \#ddd; padding: 6px 0 }
.lab { flex: 0 0 200px } .lab b { display: block } .lab small { color: #888 }
.org, .eff { display: flex; align-items: center; height: 96px }
.org { flex: 0 0 360px; color: \#bbb } .eff { flex: 1 1 0; color: #111 }
.org svg, .eff svg { height: 96px; max-width: 100% }
.bad { color: \#d00; font-size: 12px; margin-top: 2px } .ok { color: #090 }
</style></head><body>
<script src="/assets/lib/@plotdb/opentype.js/main/dist/opentype.min.js"></script>
<script src="/assets/lib/proxise/main/index.min.js"></script>
<script src="/assets/lib/@xlfont/load/main/index.min.js"></script>
<script src="/assets/lib/pathkit-wasm/main/pathkit.js"></script>
<script src="/assets/lib/paper/main/paper-core.min.js"></script>
<script src="/assets/lib/@xlfont/craft/main/index.min.js"></script>
<script src="/js/font-maker/core.js"></script>
<script src="/js/font-maker/effects/#key.js"></script>
</body></html>"""
serve = -> new Promise (res) ->
  server = http.create-server (req, rsp) ->
    if req.url == '/__check' => rsp.write-head 200, {'Content-Type': 'text/html; charset=utf-8'}; return rsp.end PAGE
    f = path.join root, decodeURIComponent(req.url.split('?').0)
    if !(f.indexOf(root) == 0 and fs.exists-sync(f) and fs.stat-sync(f).is-file!) => rsp.write-head 404; return rsp.end!
    rsp.write-head 200, {'Content-Type': mime[path.extname f] or 'application/octet-stream'}
    fs.create-read-stream(f).pipe rsp
  server.listen 0, '127.0.0.1', -> res server

# 在頁面裡執行: 逐一載入字型, 檢查並畫出對照, 最後量整套字型的產生時間
run-check = (key, list, params-over, lib, audition, ref-sw, sample) ->
  fm = fontMaker
  fm.init lib
  eff = fm.effects[key]
  # 這個函式在頁面裡執行 ( puppeteer 傳過去 ), 不能用 LiveScript 的輔助函式 ( 例: <<< ), 改用 Object.assign
  base-params = Object.assign {}, fm.defaults(key), (params-over or {})
  # 每套字型依筆畫粗細換算 ( ref-sw: 效果預設字型的粗細, null 不換算 )
  params = base-params
  LINKS = 'https://xlfont.maketext.io/links/'
  ASCII = [String.fromCharCode(i) for i from 33 til 127].join('')
  open-font = (f) ->
    url = LINKS + encodeURI("#{f.name}/#{f.style}/#{f.weight}") + (if f.xl => '' else '.ttf')
    # 名稱要是合法的 css 字型名稱 ( 例: Press Start 2P 的空白加數字不行 )
    xfl.load {path: url, name: "chk-" + "#{f.name}-#{f.style}-#{f.weight}".replace(/[^a-zA-Z0-9]+/g, '-')}
  otf-of = (x, f, text) -> (if f.xl => x.sync(text) else Promise.resolve!).then -> x.getotf!
  bbox = (cmds) ->
    b = [Infinity, Infinity, -Infinity, -Infinity]
    for c in cmds
      for [kx, ky] in [<[x y]>, <[x1 y1]>, <[x2 y2]>] when c[kx]?
        b.0 = Math.min b.0, c[kx]; b.1 = Math.min b.1, c[ky]
        b.2 = Math.max b.2, c[kx]; b.3 = Math.max b.3, c[ky]
    b
  # 一個字的檢查: 回傳問題 ( 沒有就是 null )
  check-glyph = (otf, ch) ->
    g = otf.charToGlyph ch
    if !g or !g.index => return null
    src = (g.path and g.path.commands) or []
    try
      ng = fm.glyph g, ch.codePointAt(0), otf.unitsPerEm, key, params
    catch e
      return {ch, type: \error, msg: '' + (e.message or e)}
    cmds = ng.path.commands
    for c in cmds
      for k in <[x y x1 y1 x2 y2]> when c[k]? and !isFinite(c[k]) => return {ch, type: \nan}
    if src.length and !cmds.length => return {ch, type: \lost}
    if src.length and cmds.length
      [a, b] = [bbox(src), bbox(cmds)]
      em = otf.unitsPerEm
      if b.0 < a.0 - em or b.1 < a.1 - em or b.2 > a.2 + em or b.3 > a.3 + em => return {ch, type: \wild}
    null
  to-svg = (otf, text, glyph-of) ->
    upm = otf.unitsPerEm
    x = 0
    d = []
    for ch in Array.from(text)
      g = otf.charToGlyph ch
      code = ch.codePointAt 0
      if !g or !g.index and code != 32 => x += upm / 2; continue
      try d.push glyph-of(g, code).getPath(x, otf.ascender, upm).toPathData(1)
      x += g.advanceWidth
    h = otf.ascender - otf.descender
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 #{Math.max(x, 1)} #h"><path fill="currentColor" d="#{d.join(' ')}"/></svg>"""
  esc = (s) -> ('' + s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  results = []
  body = document.body
  head = document.createElement \div
  body.appendChild head
  step = (i) ->
    if i >= list.length => return Promise.resolve!
    f = list[i]
    text = if f.zh => '永東國酬愛 Ag' else (sample or 'Hamburg 0123 &?!')
    t0 = performance.now!
    r = {font: f.name, style: f.style, weight: f.weight, random: !!f.random, issues: []}
    s0 = Object.assign {}, fm.stats, {kinds: Object.assign({}, fm.stats.kinds)}
    results.push r
    row = document.createElement \div
    row.className = \row
    body.appendChild row
    open-font f
      .then (x) -> otf-of x, f, text + ASCII
      .then (otf) ->
        r.k = if ref-sw => +fm.ratio(fm.weight(otf), ref-sw).toFixed(2) else 1
        params := fm.adapt key, base-params, r.k
        for ch in Array.from(text + ASCII) when ch != ' '
          if (p = check-glyph otf, ch) and !r.issues.find(-> it.ch == ch) => r.issues.push p
        r.ms = Math.round(performance.now! - t0)
        # 路徑合成 ( core.ls 的 bool / clean ) 換了做法或用了保底的次數: 保底 / 不準確算成問題
        r.ops = {[k, fm.stats[k] - s0[k]] for k of fm.stats when k != \kinds}
        kinds = ["#k #{n - (s0.kinds[k] or 0)}" for k, n of fm.stats.kinds when n > (s0.kinds[k] or 0)]
        if r.ops.fallback => r.issues.push {ch: '*', type: "fallback x#{r.ops.fallback} ( #{kinds.join ', '} )"}
        if r.ops.inexact => r.issues.push {ch: '*', type: "inexact x#{r.ops.inexact}"}
        org = to-svg otf, text, (g) -> g
        res = to-svg otf, text, (g, code) -> fm.glyph g, code, otf.unitsPerEm, key, params
        bad = if r.issues.length
          '<div class="bad">' + r.issues.slice(0, 30).map(-> "#{esc it.ch}:#{it.type}").join(' ') + (if r.issues.length > 30 => ' ...' else '') + '</div>'
        else '<div class="ok">ok</div>'
        row.innerHTML = """<div class="lab"><b>#{esc f.label}</b><small>#{f.weight} #{f.style}#{if f.random => ' · random' else ''}#{if r.k != 1 => ' · x' + r.k else ''}#{if f.default => ' · <b style=\'display:inline;color:\#c42a7e\'>default</b>' else ''} · #{r.ms}ms</small>#bad</div><div class="org">#org</div><div class="eff">#res</div>"""
      .catch (e) ->
        r.load-error = '' + (e.message or e)
        row.innerHTML = """<div class="lab"><b>#{esc f.label}</b><div class="bad">failed to load: #{esc r.load-error}</div></div>"""
      .then -> step i + 1
  # 效能: 西文整套 ( 第一套固定字型 ) 與中文只做預覽文字 ( 中文圓體 )
  perf = []
  build = (f, text) ->
    t0 = performance.now!
    # 同效果頁: 不分割的字型用原本的字型檔 ( 修補, 保留字距與連字 ), 分割的用合併的 opentype.js 字型
    otf = null
    open-font(f)
      .then (x) -> otf-of x, f, (text or '') + ASCII
      .then (o) ->
        otf := o
        if f.xl => {otf} else fetch(LINKS + encodeURI("#{f.name}/#{f.style}/#{f.weight}") + '.ttf').then((r) -> r.arrayBuffer!).then (buf) -> {buf}
      .then (src) ->
        codes = if text => Array.from(new Set(Array.from(text + ASCII).map -> it.codePointAt 0)) else null
        fm.build Object.assign(src, {key, params: fm.adapt(key, base-params, if ref-sw => fm.ratio(fm.weight(otf), ref-sw) else 1), codes, source: "#{f.name} #{f.weight}", license: 'OFL'})
      .then (ret) ->
        perf.push {font: f.name, mode: (if text => 'text' else 'full'), glyphs: ret.glyphs - 1, kb: Math.round(ret.size / 1024), ms: Math.round(performance.now! - t0)}
      .catch (e) -> perf.push {font: f.name, error: '' + (e.message or e)}
  fm.init lib
    .then -> step 0
    .then -> if !audition => build list.0
    .then -> if !audition and (f = list.find((.zh))) => build f, '我能吞下玻璃而不傷身體'
    .then ->
      bad = results.filter -> it.issues.length or it.load-error
      head.innerHTML = """<h1>#{esc eff.name} ( #key ) · #{results.length} fonts · #{if bad.length => "<span class='bad' style='font-size:inherit'>#{bad.length} with issues</span>" else "<span class='ok'>all ok</span>"}</h1>
      <div class="sum">params: #{esc JSON.stringify base-params}#{if ref-sw => ' ( fit to stroke weight )' else ''}<br>#{perf.map(-> if it.error => "#{esc it.font}: build failed: #{esc it.error}" else "#{esc it.font} #{it.mode}: #{it.glyphs} glyphs, #{it.kb} KB, #{it.ms} ms").join(' · ')}</div>"""
      {params: base-params, results, perf}

fs.mkdir-sync out-dir, {recursive: true}
# 效果預設字型的筆畫粗細 ( build-font-maker.ls 寫在 meta.json )
ref-sw = try JSON.parse(fs.read-file-sync path.join(root, 'js/font-maker/meta.json')).effects.find(-> it.key == key).font.sw catch => null
(server) <- serve!then _
base = "http://127.0.0.1:#{server.address!port}"
browser = null
puppeteer.launch!
  .then -> browser := it; browser.new-page!
  .then (page) ->
    page.on \pageerror, -> console.log "  [page error]", it.message
    page.set-viewport {width: 1400, height: 800}
    page.goto "#base/__check"
      .then -> page.evaluate run-check, key, list, (opt.params or null), "#base/assets/lib/pathkit-wasm/main/", !!opt.fonts, (if opt.no-adapt => null else ref-sw), (opt.text or null)
      .then (report) ->
        report <<< {effect: key, seed, date: new Date!toISOString!}
        name = if opt.fonts => "#{key}-fonts" else key
        fs.write-file-sync path.join(out-dir, "#name.json"), JSON.stringify(report, null, 1)
        page.screenshot {path: path.join(out-dir, "#name.png"), full-page: true}
          .then ->
            bad = report.results.filter -> it.issues.length or it.load-error
            console.log "#key: #{report.results.length} fonts, #{bad.length} with issues ( seed #seed )"
            for r in bad => console.log "  #{r.font} #{r.weight} #{r.style}: #{r.load-error or r.issues.map(-> "#{it.ch}:#{it.type}").join(' ')}"
            for p in report.perf => console.log "  #{p.font} #{p.mode or ''}: #{if p.error => 'build failed: ' + p.error else "#{p.glyphs} glyphs, #{p.kb} KB, #{p.ms} ms"}"
            console.log "-> #{path.relative process.cwd!, path.join(out-dir, name + '.png')}"
  .catch -> console.error it; process.exit-code = 1
  .finally ->
    browser?.close!
    server.close!
