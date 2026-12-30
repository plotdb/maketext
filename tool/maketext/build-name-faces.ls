#!/usr/bin/env lsc
# 名字產生器的 AI 人像 ( 英文 / 日文 / 古風 / 各國名字頁 ): 列出要畫的名字, 再把畫好的圖收進網站
# 人像對應「名字清單裡的一項」( 英文是整個名字, 日文與古風是名, 各國是名 ), 頁面 script 抽到該項時就有圖. 鍵:
#   english  <清單>:<名>     例 female_classic:Emily ( 同一個名字在不同性別的清單裡分開畫 )
#   japanese / chinese  <清單>:<名>   只收名的清單 ( 姓與單字組合的 f1 / f2 等沒有圖 )
#   country  <性別 f|m>:<名>  每國各一份, 收每個年代人數前 TOP 名加全部年代合計前 ALL 名 ( 其它名字沒有圖 )
#
#   lsc tool/maketext/build-name-faces.ls jobs <out.json>     # 要畫的名字 ( id, page, key, name, gender, note, style, era... ), 交給 mssh 生圖
#   lsc tool/maketext/build-name-faces.ls import <dir>        # <dir>/<page>/<id>.webp 複製到網站, 並寫各頁的對照表
#
# 圖: frontend/web/static/assets/name-generator/face/<page>/<id>.webp, 對照表: face/<page>.json ( {鍵: id} ),
# page 是 english / japanese / chinese / country-<國家>. id 是鍵的雜湊 ( 清單順序變了檔名不變 )
require! <[fs path crypto js-yaml]>

web = path.resolve __dirname, '../../frontend/web'
sec = path.join web, 'src/sections/name-generator'
des = path.join web, 'static/assets/name-generator/face'
COUNTRIES = <[usa uk ireland france spain quebec norway finland]>
[TOP, ALL] = [12, 20]
# 各頁要畫的清單 ( 清單名 -> 性別 )
LISTS =
  english: (k) -> k.split('_').0
  japanese: (k) -> {f: \female, m: \male}[k.split('_').0] if /^[fm]_/.test k
  # 古風另有單字名 fs / ms ( 下面處理 ); f1 + f2 這類逐字組合的沒有圖
  chinese: (k) -> {f: \female, m: \male}[k.split('_').0] if /^[fm]_/.test k
id-of = (page, key) -> crypto.createHash(\sha1).update("#page|#key").digest(\hex).slice(0, 10)
split = (s) -> s = String(s); i = s.indexOf \|; if i < 0 => [s, ''] else [s.slice(0, i), s.slice(i + 1)]

jobs = ->
  out = []
  for page, gender-of of LISTS
    y = js-yaml.load fs.readFileSync(path.join(sec, "#page.yaml"), \utf8)
    lists = y.gen.lists.en
    for k, items of lists
      g = if k in <[fs ms]> => {fs: \female, ms: \male}[k] else gender-of k
      if !g or (k in <[fs ms]> and page != \chinese) => continue
      style = k.split('_').1 or \single
      for it in items
        [name, note] = split it
        key = "#k:#name"
        out.push {id: id-of(page, key), page, key, name, gender: g, note, style}
  for c in COUNTRIES
    d = JSON.parse fs.readFileSync(path.join(web, "static/js/names/#c.json"), \utf8)
    page = "country-#c"
    eras = {}
    for e in d.eras => eras[e.key] = e
    for s in <[f m]>
      tot = {}
      # 各名字人數最多的年代 ( 給畫的人判斷年紀 )
      peak = {}
      pick = {}
      for e, o of d.first[s]
        sum = o.w.reduce (+), 0
        for n, i in o.n
          tot[n] = (tot[n] or 0) + o.w[i]
          r = o.w[i] / sum
          if !peak[n] or r > peak[n].r => peak[n] = {r, era: e}
        o.n.map((n, i) -> [n, o.w[i]]).sort((a, b) -> b.1 - a.1).slice(0, TOP).map -> pick[it.0] = true
      Object.entries(tot).sort((a, b) -> b.1 - a.1).slice(0, ALL).map -> pick[it.0] = true
      for n of pick
        key = "#s:#n"
        e = eras[peak[n].era] or {}
        out.push {id: id-of(page, key), page, key, name: n, gender: (if s == \f => \female else \male), country: c, era: peak[n].era, born: (if e.from? => [e.from, e.to] else null)}
  out

# lsc 執行時 argv 可能多帶腳本路徑, 去掉 .ls 再取參數
[cmd, arg] = process.argv.slice(2).filter(-> !/\.ls$/.test it)
if cmd == \jobs
  out = jobs!
  fs.writeFileSync arg, JSON.stringify(out, null, 1)
  cnt = {}
  for j in out => cnt[j.page] = (cnt[j.page] or 0) + 1
  console.log "#{out.length} jobs", cnt
else if cmd == \import
  src = arg
  idx = {}
  for j in jobs!
    f = path.join src, j.page, "#{j.id}.webp"
    if !fs.existsSync f => continue
    fs.mkdirSync path.join(des, j.page), {recursive: true}
    fs.copyFileSync f, path.join(des, j.page, "#{j.id}.webp")
    (idx[j.page] ||= {})[j.key] = j.id
  for page, m of idx
    fs.writeFileSync path.join(des, "#page.json"), JSON.stringify(m)
    console.log page, Object.keys(m).length
else
  console.log 'usage: build-name-faces.ls jobs <out.json> | import <dir>'
