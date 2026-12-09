#!/usr/bin/env lsc
# 易經起卦結果用的資料 ( /fortune/i-ching/, src/pug/fortune/i-ching.pug, src/ls/fortune/i-ching/index.ls )
#
#   lsc tool/maketext/build-iching.ls
#
# 讀 frontend/web/src/sections/fortune/i-ching.yaml 的 hexagrams ( 格式見檔頭 ), 依語言輸出
# frontend/web/static/js/fortune/i-ching/<lng>.json ( en / zh-tw / ja ), 起卦程式第一次擲錢時才載入. 每卦只留結果要用的欄位:
#   n, key, name, full, lines, judgment, yao ( 原文 ), title / summary / judgment / lines ( 該語言的解說 ),
#   tj / tl ( 卦辭與爻辭的譯文: en 是 Legge, zh-tw 是白話翻譯, ja 沒有 )
require! <[fs path js-yaml]>

web = path.resolve __dirname, '../../frontend/web'
src = path.join web, 'src/sections/fortune/i-ching.yaml'
des = path.join web, 'static/js/fortune/i-ching'
LNGS = <[en zh-tw ja]>

data = js-yaml.load fs.read-file-sync(src, \utf8)
fs.mkdir-sync des, {recursive: true}
for lng in LNGS
  ret = data.hexagrams.map (h) ->
    x = h[lng]
    tr = switch lng
    | \en => {tj: h.legge.judgment, tl: h.legge.lines}
    | \zh-tw => {tj: x.judgment_plain, tl: x.lines_plain}
    | otherwise => {}
    {
      h.n, h.key, h.name, h.full, h.lines, h.judgment, h.yao
      title: x.title, summary: x.summary, ex-judgment: x.judgment, ex-lines: x.lines
      pinyin: h.en.pinyin, reading: (h.ja or {}).reading
    } <<< tr
  file = path.join des, "#lng.json"
  fs.write-file-sync file, JSON.stringify(ret)
  console.log "#file ( #{fs.stat-sync(file).size} bytes )"
