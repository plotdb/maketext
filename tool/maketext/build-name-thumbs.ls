#!/usr/bin/env lsc
# 名字產生器卡片的圖 ( /name-generator/ 的 .mt-ng2-hcard 與主題頁下方的 .mt-ng2-card ): 每頁每種語言一張, 用該頁產生的名字
# 排成不同場景 ( LAYOUT: 名字鋪滿 / 好友列表 / 排行榜 / 報名表 ), 斜放加透視, 底色依主題. 卡片下緣會漸白並壓上強調字 ( 頁面 yaml 的 word ).
# 名字照頁面 yaml 的 gen.rules / gen.lists 組合 ( 與 src/ls/name-generator/index.ls 相同規則, 選項隨機 );
# 沒有 rules 的頁 ( 合併模式、外國名字 ) 用 yaml 的 sample.
#
#   lsc tool/maketext/build-name-thumbs.ls [page ...]          # 不給頁面就全部重產
#   lsc tool/maketext/build-name-thumbs.ls --hero [page ...]   # 改產主題頁 hero 右邊的圖 ( yaml 的 hero_img )
#
# hero 圖: 同樣的場景放大放在偏右 ( 左邊會被頁面淡出 ), 周圍飄幾個套了外框的名字標籤, 輸出
#   frontend/web/static/assets/name-generator/<page>-hero-<lng>.webp ( 480 x 360, 2 倍解析度; 插畫版 560 x 315 )
#
# 輸出 frontend/web/static/assets/name-generator/thumb/<page>.<lng>.webp ( 360 x 200, 2 倍解析度 ). 字型用本機系統字型 ( 在 macOS 上產生 ).
# 有插畫底圖 ( tool/maketext/out/name-art/<page>.png, gen-name-art.py 產生, 不進 git ) 的頁改用插畫版面 ( art ): 插畫鋪滿, 上半飄幾個名字標籤.
# 依賴 ( puppeteer, js-yaml ) 見 tool/maketext/package.json
require! <[fs path puppeteer js-yaml]>

web = path.resolve __dirname, '../../frontend/web'
sec = path.join web, 'src/sections/name-generator'
des = path.join web, 'static/assets/name-generator/thumb'
art-dir = path.resolve __dirname, 'out/name-art'
[W, H, SCALE] = [360, 200, 2]
[HW, HH] = [480, 360]
# 插畫版 hero 用寬版 ( 頁面上 hero 區約 16:9, 4:3 會被切掉上下 )
[AW, AH] = [560, 315]
LNGS = <[en zh-tw ja]>
# 各頁的底色 ( 漸層兩色 ) 與字色
THEME =
  gamer: <[#e8ecff #d3dbff #2b3a8f]>
  username: <[#e9f7ff #cfeaff #1d5f8a]>
  english: <[#eefaf1 #d4f0dc #1f6b3a]>
  japanese: <[#fff0f4 #ffd9e3 #9c2f55]>
  chinese: <[#fff3e8 #ffdcc2 #8a3a12]>
  chuuni: <[#2a1033 #4a1238 #ffb3c8]>
  fantasy: <[#ecf8ef #cbe9d3 #24563a]>
  couple: <[#fff0f7 #ffd6ea #a3245f]>
  country: <[#f2f4f8 #dfe4ee #39475e]>

# 各國頁的底色與字色
COUNTRY-THEME =
  usa: <[#eef2fb #d6def3 #1f3a7a]>
  uk: <[#f3f0fa #dcd6ef #3b2a75]>
  ireland: <[#eefaf1 #cfeedd #17603a]>
  france: <[#f0f4ff #dfe6fb #23408e]>
  spain: <[#fff6e6 #ffe2b8 #9a2a14]>
  quebec: <[#eef4fb #d3e2f4 #1f4f8a]>
  norway: <[#fdf0f0 #f6d6d6 #8e1f2a]>
  finland: <[#f1f6fc #d9e6f6 #1a4d8c]>

# 合併模式 ( 情侶名 ) 的範例名字
PAIRS =
  en: [<[Liam Ava]>, <[Noah Emma]>, <[Leo Mia]>, <[Ethan Chloe]>, <[Jack Lily]>, <[Ryan Zoe]>, <[Owen Ruby]>, <[Adam Nora]>, <[Max Ella]>, <[Kai Luna]>]
  'zh-tw': [<[小明 美華]>, <[阿凱 小葵]>, <[志豪 雅婷]>, <[家豪 怡君]>, <[俊傑 佳穎]>, <[宇軒 詩涵]>, <[冠宇 欣妤]>, <[柏翰 品妍]>, <[承恩 子晴]>, <[彥廷 心怡]>]
  ja: [<[ゆうと さくら]>, <[はると ひな]>, <[そうた ゆい]>, <[れん めい]>, <[かいと りこ]>, <[たくみ あおい]>, <[りく みお]>, <[しょう ゆな]>, <[だいき こはる]>, <[けんた なな]>]

t = (o, l) -> if !o? => '' else if typeof o == \string => o else (o[l] or o.en or '')
rnd = (n) -> Math.floor(Math.random! * n)
pick = (a) -> a[rnd a.length]
cap = -> if it => it.charAt(0).toUpperCase! + it.slice(1) else it

# 依 rules 產生名字 ( 選項隨機: 每條 rule 的 when 不管, 全部規則都可能用到 )
names-of = (p, l) ->
  g = p.gen or {}
  rules = (g.rules or {})[l] or (g.rules or {}).en or []
  lists = (g.lists or {})[l] or (g.lists or {}).en or {}
  # 外國名字: 從各國的姓名資料 ( static/js/names/<country>.json ) 取常見的名與姓
  if p.countries
    out = []
    for c in Object.keys(p.countries)
      f = path.join web, "static/js/names/#c.json"
      if !fs.exists-sync(f) => continue
      d = JSON.parse fs.read-file-sync(f, \utf8)
      firsts = <[f m]>.flatMap((x) -> Object.values(d.first?[x] or {}).flatMap(-> (it.n or []).slice(0, 15)))
      lasts = (d.last?n or []).slice(0, 30)
      for i from 0 til (if Object.keys(p.countries).length == 1 => 90 else 12) => out.push (pick firsts) + (if lasts.length => ' ' + pick(lasts) else '')
    return out
  # 合併模式: 用幾組範例名字合併 ( 前一個的前半接後一個的後半 / 逐字組合 )
  if g.mode == \merge
    pairs = PAIRS[l] or PAIRS.en
    out = []
    for [a, b] in pairs
      if /^[A-Za-z]+$/.test a
        out.push a.slice(0, Math.ceil(a.length / 2)) + b.slice(Math.floor(b.length / 2)), b.slice(0, Math.ceil(b.length / 2)) + a.slice(Math.floor(a.length / 2)), "#a × #b", "#a ♡ #b"
      else
        [x, y] = [Array.from(a), Array.from(b)]
        out.push x[0] + y[* - 1], y[0] + x[* - 1], "#a × #b", "#a ♡ #b"
    return out
  if !rules.length => return t(p.sample, l).split(/\s*·\s*/).filter(-> it)
  out = new Set!
  tries = 0
  while out.size < 80 and tries++ < 2000
    r = pick rules
    if /\{in\}/.test r.p => continue
    s = r.p.replace /\{([A-Za-z0-9_]+)\}/g, (m, k) ->
      if k == \num => return "#{1 + rnd 99}"
      if k == \num3 => return "#{100 + rnd 900}"
      up = /^[A-Z]/.test(k) and !lists[k]
      key = if up => k.charAt(0).toLowerCase! + k.slice(1) else k
      if !(a = lists[key]) or !a.length => return ''
      w = String(pick a).split('|')[0]
      if up => cap w else w
    s = s.replace(/\s+/g, ' ').trim!
    if s => out.add s
  Array.from out

esc = -> String(it).replace(/&/g, '&amp;').replace(/</g, '&lt;')

# 版面: cloud ( 名字斜排鋪滿 ) / friends ( 好友列表 ) / board ( 玩家排行榜 ) / form ( 填在表格裡 ). 都斜放加透視, 名字大小反差大
# avatars ( 角色選擇畫面 ) 與 art ( 插畫 ) 見下面
LAYOUT = gamer: \avatars, username: \friends, english: \form, japanese: \cloud, chinese: \cloud, chuuni: \cloud, fantasy: \board, couple: \friends, country: \form
TXT =
  friends: {en: "Friends", 'zh-tw': "好友", ja: "友だち"}
  status: {en: <[online playing… away busy 🎧 ☕]>, 'zh-tw': <[上線中 遊戲中… 離開 忙碌 🎧 ☕]>, ja: <[オンライン プレイ中… 離席中 取り込み中 🎧 ☕]>}
  board: {en: "Leaderboard", 'zh-tw': "排行榜", ja: "ランキング"}
  party: {en: "Party", 'zh-tw': "隊伍", ja: "パーティー"}
  form: {en: "Name", 'zh-tw': "姓名", ja: "氏名"}
  sheet: {en: "Sign-up Sheet", 'zh-tw': "報名表", ja: "名簿"}
  no: {en: "No.", 'zh-tw': "編號", ja: "番号"}
  sign: {en: "Date", 'zh-tw': "日期", ja: "日付"}

# 名字開頭的符號 ( 頭像取第一個字母或文字 )
LEAD = new RegExp '^[^\\p{L}\\p{N}]+', \u
FONT = 'system-ui, "PingFang TC", "Hiragino Sans", "Apple Color Emoji", sans-serif'
HAND = '"Noteworthy", "Marker Felt", "Kaiti TC", "STKaiti", "Klee", "Hiragino Maru Gothic ProN", "PingFang TC", cursive'
base-css = (theme) -> """
html, body { margin: 0; }
\#box { width: #{W}px; height: #{H}px; position: relative; overflow: hidden; background: radial-gradient(120% 90% at 30% 20%, #{theme.0}, #{theme.1}); font-family: #FONT; }
.scene { position: absolute; left: 50%; top: 50%; transform-style: preserve-3d; }
.panel { background: \#fff; border-radius: 14px; box-shadow: 0 30px 40px -12px rgba(0,0,0,.35), 0 6px 14px rgba(0,0,0,.12); overflow: hidden; }
"""

# 名字斜排鋪滿, 字級差距大 ( 11 ~ 44px ), 透視較深
cloud = (names, theme) ->
  spans = names.map((n, i) ->
    size = [11, 13, 15, 18, 22, 28, 36, 44][(i * 7) % 8]
    op = [0.45, 0.6, 0.8, 1][(i * 3) % 4]
    wt = if size >= 28 => 800 else if i % 3 == 0 => 600 else 400
    "<span style=\"font-size:#{size}px;opacity:#op;font-weight:#wt\">#{esc n}</span>").join('')
  """<style>
  \#plane { position: absolute; left: 50%; top: 50%; width: 820px; display: flex; flex-wrap: wrap; gap: 2px 18px; align-items: baseline; align-content: center; justify-content: center;
    transform: translate(-50%, -50%) perspective(500px) rotateX(26deg) rotateZ(-12deg); color: #{theme.2}; }
  \#plane span { white-space: nowrap; line-height: 1.15; }
  </style><div id="plane">#spans</div>"""

avatar = (n, i, theme) ->
  hue = (i * 67 + 200) % 360
  "<i style=\"background:linear-gradient(135deg,hsl(#hue,70%,72%),hsl(#{(hue + 40) % 360},65%,58%))\">#{esc Array.from(n.replace(LEAD, ''))[0] or '?'}</i>"

# 好友列表: 手機畫面般的白色面板, 頭像 + 名字 + 狀態. 第一個放大
friends = (names, theme, l) ->
  st = TXT.status[l] or TXT.status.en
  rows = names.slice(0, 7).map((n, i) ->
    big = i == 1
    "<div class=\"row#{if big => ' big' else ''}\">#{avatar n, i, theme}<b>#{esc n}</b><small>#{esc st[i % st.length]}</small></div>").join('')
  back = names.slice(7, 12).map((n, i) -> "<div class=\"row\">#{avatar n, i + 7, theme}<b>#{esc n}</b></div>").join('')
  """<style>
  .scene { transform: translate(-50%, -50%) perspective(700px) rotateX(22deg) rotateY(-16deg) rotateZ(-8deg); }
  .panel { position: absolute; width: 250px; }
  .front { left: -105px; top: -128px; width: 270px; }
  .back { left: 50px; top: -150px; opacity: .55; transform: translateZ(-60px); width: 200px; }
  .hd { padding: 10px 14px; font-weight: 700; font-size: 13px; color: \#fff; background: #{theme.2}; }
  .row { display: flex; align-items: center; gap: 9px; padding: 7px 14px; border-bottom: 1px solid \#f0f0f3; }
  .row i { flex-shrink: 0; width: 26px; height: 26px; border-radius: 50%; color: \#fff; font-style: normal; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
  .row b { font-size: 14px; color: #222; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex-grow: 1; flex-shrink: 1; min-width: 0; }
  .row small { font-size: 10px; color: #999; white-space: nowrap; flex-shrink: 0; }
  .row.big { padding: 12px 14px; background: #{theme.0}; }
  .row.big i { width: 40px; height: 40px; font-size: 18px; }
  .row.big b { font-size: 24px; font-weight: 800; color: #{theme.2}; }
  </style><div class="scene"><div class="panel back"><div class="hd">&nbsp;</div>#back</div>
  <div class="panel front"><div class="hd">👥 #{TXT.friends[l] or TXT.friends.en}</div>#rows</div></div>"""

# 排行榜 / 隊伍: 深色面板, 名次 + 名字 + 分數. 第一名最大
board = (names, theme, l, key) ->
  title = if key == \fantasy => "⚔ #{TXT.party[l] or TXT.party.en}" else "🏆 #{TXT.board[l] or TXT.board.en}"
  medal = ['🥇', '🥈', '🥉']
  rows = names.slice(0, 7).map((n, i) ->
    score = (if key == \fantasy => "Lv.#{99 - i * 7 - rnd 5}" else "#{(98000 - i * 9100 - rnd 3000).toLocaleString \en}")
    "<div class=\"row r#i\"><em>#{medal[i] or i + 1}</em><b>#{esc n}</b><span>#score</span></div>").join('')
  """<style>
  .scene { transform: translate(-50%, -50%) perspective(650px) rotateX(24deg) rotateY(14deg) rotateZ(7deg); }
  .panel { position: absolute; left: -150px; top: -150px; width: 300px; background: linear-gradient(160deg, #1d2140, #2b2f5c); color: \#fff; }
  .hd { padding: 10px 16px; font-weight: 800; font-size: 14px; letter-spacing: .04em; color: \#ffd76a; border-bottom: 1px solid rgba(255,255,255,.12); }
  .row { display: flex; align-items: center; gap: 10px; padding: 6px 16px; border-bottom: 1px solid rgba(255,255,255,.06); }
  .row em { flex-shrink: 0; width: 26px; text-align: center; font-style: normal; font-weight: 800; font-size: 13px; color: #9aa3d8; }
  .row b { flex-grow: 1; flex-shrink: 1; min-width: 0; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row span { flex-shrink: 0; font-size: 11px; color: #8fe3b0; font-variant-numeric: tabular-nums; }
  .row.r0 { padding: 12px 16px; background: linear-gradient(90deg, rgba(255,215,106,.25), rgba(255,215,106,0)); }
  .row.r0 em { font-size: 26px; }
  .row.r0 b { font-size: 26px; font-weight: 800; color: \#fff6d8; }
  .row.r0 span { font-size: 14px; color: \#ffd76a; }
  .row.r1 b, .row.r2 b { font-size: 17px; }
  </style><div class="scene"><div class="panel"><div class="hd">#title</div>#rows</div></div>"""

# 填表: 紙本表格, 名字用手寫風字型填在格子裡. 第二列放大 ( 像剛寫上去 ), 上面放一支筆的陰影
form = (names, theme, l) ->
  rows = names.slice(0, 7).map((n, i) ->
    "<tr class=\"f#i\"><td class=\"n\">#{i + 1}</td><td class=\"w\">#{esc n}</td><td class=\"d\">12/#{10 + i}</td></tr>").join('')
  """<style>
  .scene { transform: translate(-50%, -50%) perspective(700px) rotateX(30deg) rotateZ(-10deg); }
  .panel { position: absolute; left: -150px; top: -140px; width: 300px; border-radius: 4px; background: \#fffdf6; padding: 12px 14px 16px; }
  .panel:before { content: ""; position: absolute; left: 50%; top: -8px; width: 70px; height: 18px; margin-left: -35px; background: rgba(200,200,210,.7); border-radius: 3px; }
  h4 { margin: 0 0 8px; font-size: 13px; color: #555; letter-spacing: .1em; }
  table { width: 100%; border-collapse: collapse; font-size: 10px; color: #666; }
  th { text-align: left; font-weight: 600; border-bottom: 2px solid #{theme.2}; padding: 3px 4px; color: #{theme.2}; }
  td { border-bottom: 1px solid \#d9d4c4; padding: 2px 4px; height: 22px; }
  td.n { width: 22px; color: \#aaa; }
  td.d { width: 40px; color: \#aaa; }
  td.w { font-family: #HAND; font-size: 17px; color: #2b3a8f; white-space: nowrap; }
  tr.f1 td.w { font-size: 30px; color: \#c0392b; }
  tr.f1 td { height: 40px; }
  </style><div class="scene"><div class="panel"><h4>📋 #{TXT.sheet[l] or TXT.sheet.en}</h4>
  <table><tr><th>#{TXT.no[l] or TXT.no.en}</th><th>#{TXT.form[l] or TXT.form.en}</th><th>#{TXT.sign[l] or TXT.sign.en}</th></tr>#rows</table></div></div>"""

# hero 圖周圍的名字標籤用的外框 ( 同 src/pug/name-generator/default.pug 的 FRAMES 一部分 )
FRAMES = ["꧁ %s ꧂", "★彡 %s 彡★", "『 %s 』", "亗 %s 亗", "ʚ %s ɞ", "꒰ა %s ໒꒱", "%s ♡", "⚔ %s ⚔", "♔ %s ♔", "꧁༺ %s ༻꧂"]
CHIPS = [[12, 10, -9, 15], [60, 5, 7, 17], [64, 82, -6, 16], [14, 84, 5, 14]]
chips = (names, theme) ->
  ns = names.filter(-> Array.from(it).length <= 12)
  CHIPS.map(([x, y, r, size], i) ->
    s = (FRAMES[(i * 3 + rnd 3) % FRAMES.length]).replace('%s', ns[i * 5] or names[i])
    "<span class=\"chip\" style=\"left:#{x}%;top:#{y}%;transform:rotate(#{r}deg);font-size:#{size}px\">#{esc s}</span>").join('')

# 插畫: 圖鋪滿 ( 偏上裁切 ), 名字依頁面放法不同: 奇幻是史詩捲軸的名單, 情侶是對話泡泡, 其它是上半散放的名字標籤 ( 主題頁套外框, 各國用原本的名字 )
TAGS = [[5, 7, -6, 15], [50, 16, 5, 17], [16, 36, -3, 13]]
SERIF = '"Hoefler Text", "Palatino", "Songti TC", "Hiragino Mincho ProN", serif'
data-url = (f) -> "data:image/png;base64,#{fs.read-file-sync(path.join art-dir, f).toString(\base64)}"
art = (names, theme, key, l) ->
  ns = names.filter(-> Array.from(it).length <= 16)
  ns = if ns.length >= 8 => ns else names
  bg = """<style>\#art { position: absolute; inset: 0; background: url(#{data-url "#key.png"}) center 30% / cover; }</style><div id="art"></div>"""
  # 捲軸: 右上斜放的羊皮紙, 上下有卷軸, 名字用襯線字由大到小
  if key == \fantasy
    short = ns.filter(-> Array.from(it).length <= 9)
    if short.length >= 5 => ns = short
    rows = ns.slice(0, 5).map((n, i) -> "<li class=\"s#i\">#{esc n}</li>").join('')
    return bg + """<style>
    .scroll { position: absolute; right: 18px; top: 10px; width: 150px; transform: rotate(4deg); filter: drop-shadow(0 10px 14px rgba(40,20,0,.45)); }
    .scroll:before, .scroll:after { content: ""; display: block; height: 12px; margin: 0 -8px; border-radius: 6px; background: linear-gradient(#8a5a2b, \#d9a766 45%, #7a4a1f); }
    .scroll ul { margin: 0; padding: 8px 12px 10px; list-style: none; text-align: center; background: linear-gradient(90deg, \#e9d3a3, \#f8ebc8 20%, \#f8ebc8 80%, \#e4c98f);
      font-family: #SERIF; color: \#4a2a10; }
    .scroll li { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.35; font-size: 11px; opacity: .8; }
    .scroll li.s0 { font-size: 17px; font-weight: 700; opacity: 1; color: \#7a1f10; }
    .scroll li.s0:after { content: ""; display: block; height: 1px; margin: 2px 16px 3px; background: rgba(74,42,16,.35); }
    .scroll li.s1 { font-size: 13px; opacity: .95; }
    </style><div class="scroll"><ul>#rows</ul></div>"""
  # 對話泡泡: 同一對的兩個名字各一個泡泡, 中間是兩人合成的 CP 名 ( 前一個的前半接後一個的後半, 中日文取頭尾字 )
  if key == \couple
    [a, b] = pick(PAIRS[l] or PAIRS.en)
    mix = if /^[A-Za-z]+$/.test a => a.slice(0, Math.ceil(a.length / 2)) + b.slice(Math.floor(b.length / 2)) else Array.from(a).0 + Array.from(b)[* - 1]
    [pair, love] = [a, b]
    return bg + """<style>
    .bb { position: absolute; padding: 5px 11px; border-radius: 14px; font-weight: 800; white-space: nowrap; box-shadow: 0 6px 14px -6px rgba(0,0,0,.35); }
    .bb:after { content: ""; position: absolute; bottom: -5px; width: 10px; height: 10px; background: inherit; transform: rotate(45deg); }
    .b0 { left: 10px; top: 12px; background: \#fff; color: \#444; font-size: 13px; }
    .b0:after { left: 16px; }
    .b1 { right: 12px; top: 22px; background: \#ff7fae; color: \#fff; font-size: 15px; }
    .b1:after { right: 18px; }
    .b2 { left: 50%; top: 52px; transform: translateX(-50%); background: \#fff; color: #{theme.2}; font-size: 20px; padding: 5px 14px; }
    .b2:after { left: 50%; margin-left: -5px; }
    </style><span class="bb b0">#{esc pair}</span><span class="bb b1">#{esc love}</span><span class="bb b2">#{esc mix} ♡</span>"""
  tags = TAGS.map(([x, y, r, size], i) ->
    n = ns[i * 3] or names[i]
    s = if /^country/.test key => n else (FRAMES[(i * 4 + rnd 3) % FRAMES.length]).replace('%s', n)
    "<span class=\"tag\" style=\"left:#{x}%;top:#{y}%;transform:rotate(#{r}deg);font-size:#{size}px\">#{esc s}</span>").join('')
  bg + """<style>
  .tag { position: absolute; z-index: 2; padding: 4px 11px; border-radius: 999px; background: rgba(255,255,255,.92); color: #{theme.2}; font-weight: 800; white-space: nowrap;
    box-shadow: 0 8px 18px -6px rgba(0,0,0,.35); }
  </style>#tags"""

# 角色選擇畫面: 頭像圖 ( out/name-art/gamer-avatars.png, 4 x 2 格 ) 切格做成角色卡, 下面是遊戲 ID, 選到的那張放大發光
avatars = (names, theme) ->
  sheet = data-url \gamer-avatars.png
  ns = names.filter(-> Array.from(it).length <= 10)
  ns = if ns.length >= 5 => ns else names
  cards = [0 til 5].map((i) ->
    c = [2, 5, 0, 7, 3][i]
    "<div class=\"av#{if i == 2 => ' on' else ''}\"><i style=\"background-position:#{(c % 4) * 100 / 3}% #{Math.floor(c / 4) * 100}%\"></i><b>#{esc ns[i]}</b></div>").join('')
  """<style>
  \#box { background: radial-gradient(120% 90% at 50% 10%, \#3b3f8f, \#171a3d); }
  \#box:before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 1px, transparent 1px 24px), repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 1px, transparent 1px 24px); }
  .row { position: absolute; left: 50%; top: 14px; display: flex; gap: 8px; align-items: flex-end; transform: translateX(-50%) perspective(600px) rotateX(10deg); }
  .av { width: 62px; border-radius: 10px; background: \#fff; padding: 3px 3px 0; box-shadow: 0 8px 16px -6px rgba(0,0,0,.6); }
  .av i { display: block; height: 70px; border-radius: 7px; background: url(#sheet) 0 0 / 400% 200%; }
  .av b { display: block; padding: 3px 0 4px; font-size: 9px; text-align: center; color: \#2b3a8f; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .av.on { width: 92px; box-shadow: 0 0 0 3px \#ffd76a, 0 0 24px 4px rgba(255,215,106,.6); }
  .av.on i { height: 100px; }
  .av.on b { font-size: 12px; font-weight: 800; color: \#1d2140; }
  </style><div class="row">#cards</div>"""

# hero 插畫版 ( 有插畫的頁 ): 插畫鋪滿, 右半放一份名單 ( 左邊會被頁面淡出, 手機會切掉上下, 所以名單放右側中段 )
#   奇幻: 直立的史詩捲軸名單 / 情侶: 聊天視窗, 兩人的名字與幾個 CP 名 / 遊戲: 4 x 2 角色選擇格 / 各國: 半透明名單卡
hero-art = (names, theme, key, l) ->
  ns = names.filter(-> Array.from(it).length <= 14)
  ns = if ns.length >= 8 => ns else names
  if key == \gamer
    sheet = data-url \gamer-avatars.png
    ns = names.filter(-> Array.from(it).length <= 10)
    ns = if ns.length >= 8 => ns else names
    cards = [0 til 8].map((c) ->
      "<div class=\"av#{if c == 5 => ' on' else ''}\"><i style=\"background-position:#{(c % 4) * 100 / 3}% #{Math.floor(c / 4) * 100}%\"></i><b>#{esc ns[c]}</b></div>").join('')
    return """<style>
    \#box { background: radial-gradient(110% 90% at 65% 20%, \#454aa3, \#171a3d); }
    \#box:before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 1px, transparent 1px 24px), repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 1px, transparent 1px 24px); }
    .grid { position: absolute; right: 18px; top: 50%; display: grid; grid-template-columns: repeat(4, 80px); gap: 10px; transform: translateY(-50%) perspective(900px) rotateY(-10deg); }
    .av { border-radius: 10px; background: \#fff; padding: 3px 3px 0; box-shadow: 0 10px 18px -6px rgba(0,0,0,.6); }
    .av i { display: block; height: 84px; border-radius: 7px; background: url(#sheet) 0 0 / 400% 200%; }
    .av b { display: block; padding: 4px 2px 5px; font-size: 10px; font-weight: 700; text-align: center; color: \#2b3a8f; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .av.on { transform: scale(1.12); box-shadow: 0 0 0 3px \#ffd76a, 0 0 26px 6px rgba(255,215,106,.65); position: relative; z-index: 2; }
    .av.on b { color: \#1d2140; font-size: 11px; }
    </style><div class="grid">#cards</div>"""
  bg = """<style>\#art { position: absolute; inset: 0; background: url(#{data-url "#key.png"}) 40% 40% / cover; }</style><div id="art"></div>"""
  if key == \fantasy
    short = ns.filter(-> Array.from(it).length <= 10)
    if short.length >= 7 => ns = short
    rows = ns.slice(0, 6).map((n, i) -> "<li class=\"s#i\">#{esc n}</li>").join('')
    return bg + """<style>
    .scroll { position: absolute; right: 26px; top: 50%; width: 190px; transform: translateY(-50%) rotate(3deg); filter: drop-shadow(0 14px 18px rgba(40,20,0,.5)); }
    .scroll:before, .scroll:after { content: ""; display: block; height: 16px; margin: 0 -10px; border-radius: 8px; background: linear-gradient(\#8a5a2b, \#d9a766 45%, \#7a4a1f); }
    .scroll ul { margin: 0; padding: 12px 14px 14px; list-style: none; text-align: center; background: linear-gradient(90deg, \#e9d3a3, \#f8ebc8 20%, \#f8ebc8 80%, \#e4c98f);
      font-family: #SERIF; color: \#4a2a10; }
    .scroll li { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.5; font-size: 14px; opacity: .82; }
    .scroll li.s0 { font-size: 21px; font-weight: 700; opacity: 1; color: \#7a1f10; }
    .scroll li.s0:after { content: "✦"; display: block; font-size: 10px; line-height: 1.4; opacity: .5; }
    .scroll li.s1 { font-size: 17px; opacity: .95; }
    </style><div class="scroll"><ul>#rows</ul></div>"""
  if key == \couple
    [a, b] = pick(PAIRS[l] or PAIRS.en)
    en = /^[A-Za-z]+$/.test a
    [x, y] = [Array.from(a), Array.from(b)]
    mix = if en => [a.slice(0, Math.ceil(a.length / 2)) + b.slice(Math.floor(b.length / 2)), b.slice(0, Math.ceil(b.length / 2)) + a.slice(Math.floor(a.length / 2))]
    else [x[0] + y[* - 1], y[0] + x[* - 1]]
    msgs = [[\l, a], [\r, b], [\l, "#{mix.0} ♡"], [\r, mix.1], [\l, "#a × #b"]]
    rows = msgs.map(([s, t], i) -> "<p class=\"m #s#{if i == 2 => ' big' else ''}\">#{esc t}</p>").join('')
    return bg + """<style>
    .chat { position: absolute; right: 18px; top: 50%; width: 190px; transform: translateY(-50%); }
    .m { position: relative; width: fit-content; max-width: 170px; margin: 0 0 8px; padding: 6px 12px; border-radius: 16px; font-size: 14px; font-weight: 800; white-space: nowrap;
      box-shadow: 0 8px 16px -6px rgba(0,0,0,.4); }
    .m.l { background: \#fff; color: \#444; border-bottom-left-radius: 4px; }
    .m.r { margin-left: auto; background: \#ff7fae; color: \#fff; border-bottom-right-radius: 4px; }
    .m.big { font-size: 20px; color: #{theme.2}; }
    </style><div class="chat">#rows</div>"""
  # 各國: 半透明的名單卡, 第一個大
  rows = ns.slice(0, 6).map((n, i) -> "<li class=\"s#i\"><i></i>#{esc n}</li>").join('')
  bg + """<style>
  .card { position: absolute; right: 22px; top: 50%; width: 190px; padding: 12px 16px; transform: translateY(-50%) rotate(-2deg); border-radius: 16px;
    background: rgba(255,255,255,.82); backdrop-filter: blur(6px); box-shadow: 0 18px 34px -10px rgba(0,0,0,.4); border-top: 6px solid #{theme.2}; }
  .card ul { margin: 0; padding: 0; list-style: none; color: #{theme.2}; }
  .card li { display: flex; align-items: center; gap: 8px; padding: 4px 0; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; border-bottom: 1px dashed rgba(0,0,0,.12); }
  .card li:last-child { border: 0; }
  .card li i { flex: none; width: 7px; height: 7px; border-radius: 50%; background: #{theme.2}; opacity: .45; }
  .card li.s0 { font-size: 19px; font-weight: 800; }
  .card li.s0 i { opacity: 1; }
  </style><div class="card"><ul>#rows</ul></div>"""

page-html = (names, theme, l, key, hero) ->
  if hero and (key == \gamer or fs.exists-sync(path.join art-dir, "#key.png"))
    return """<!doctype html><html><head><meta charset="utf-8"><style>#{base-css theme}\#box { width: #{AW}px; height: #{AH}px; }</style></head><body><div id="box">#{hero-art names, theme, key, l}</div></body></html>"""
  body = switch (if !hero and fs.exists-sync(path.join art-dir, "#key.png") => \art else LAYOUT[key] or \cloud)
  | \art => art names, theme, key, l
  | \avatars => avatars names, theme
  | \friends => friends names, theme, l
  | \board => board names, theme, l, key
  | \form => form names, theme, l
  | otherwise => cloud names, theme
  if hero
    body = """<style>
    \#box { width: #{HW}px; height: #{HH}px; }
    \#stage { position: absolute; left: 58%; top: 50%; width: #{W}px; height: #{H}px; margin: #{-H / 2}px 0 0 #{-W / 2}px; transform: scale(1.32); }
    \#stage > \#plane { width: 760px; }
    .chip { position: absolute; z-index: 3; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,.94); color: #{theme.2}; font-weight: 700; white-space: nowrap;
      box-shadow: 0 10px 24px -6px rgba(0,0,0,.3); }
    </style><div id="stage">#body</div>#{chips names, theme}"""
  """<!doctype html><html><head><meta charset="utf-8"><style>#{base-css theme}</style></head><body><div id="box">#body</div></body></html>"""

do ->>
  hero = '--hero' in process.argv
  keys = process.argv.slice(2).filter(-> !/\.ls$/.test(it) and it != '--hero')
  if !keys.length => keys = fs.readdir-sync(sec).filter(-> /^[a-z0-9-]+\.yaml$/.test(it) and it != 'index.yaml').map(-> it.replace /\.yaml$/, '')
  fs.mkdir-sync des, {recursive: true}
  browser = await puppeteer.launch!
  page = await browser.new-page!
  await page.set-viewport {width: (if hero => AW else W), height: (if hero => HH else H), device-scale-factor: SCALE}
  # 外國名字另外為每個國家各產一張 ( country-<sub>, 只用該國的姓名資料, 版面輪流用 )
  if \country in keys
    cy = js-yaml.load fs.read-file-sync(path.join(sec, "country.yaml"), \utf8)
    keys = keys ++ (cy.subs or []).map(-> "country-#it")
  for key in keys
    if /^country-/.test key
      sub = key.replace /^country-/, ''
      p = js-yaml.load fs.read-file-sync(path.join(sec, "country.yaml"), \utf8)
      p.countries = {(sub): p.countries[sub]}
      LAYOUT[key] = <[form friends cloud]>[(p.subs.indexOf sub) % 3]
      THEME[key] = COUNTRY-THEME[sub] or THEME.country
    else
      p = js-yaml.load fs.read-file-sync(path.join(sec, "#key.yaml"), \utf8)
    for l in LNGS
      names = names-of p, l
      if !names.length => console.log "skip #key #l"; continue
      # 不夠多時重複, 鋪滿整片 ( 列表類的版面取短一點的名字 )
      while names.length < 70 => names = names ++ names
      names = names.slice(0, 90).sort(-> Math.random! - 0.5)
      if LAYOUT[key] and LAYOUT[key] != \cloud => names = names.filter(-> Array.from(it).length <= 16) ++ names.filter(-> Array.from(it).length > 16)
      await page.set-content page-html(names, THEME[key] or THEME.country, l, key, hero)
      box = await page.$ '#box'
      out = if hero => path.join(des, "../#{key}-hero-#l.webp") else path.join(des, "#key.#l.webp")
      await box.screenshot {path: out, type: \webp, quality: 82}
      console.log "#{key.padEnd 10} #{l.padEnd 6} #{names.length} names"
  await browser.close!
