#!/usr/bin/env lsc
# emoji 頁 ( /symbols/emoji/, frontend/web/src/pug/symbols/emoji.pug ) 的資料
#
#   lsc tool/maketext/build-emoji.ls <dir> [max-version]
#
# <dir> 放 Unicode 的原始檔 ( 不放進 repo ), 沒有時自動下載:
#  - emoji-test.txt: emoji 清單與分類 ( group / subgroup ), https://unicode.org/Public/emoji/latest/emoji-test.txt
#  - CLDR annotations ( 各語言名稱與關鍵字 ) 與 annotationsDerived ( 膚色 / 國旗 / 家庭等組合 ), 取自 cldr-json
# 兩者都是 Unicode License v3 ( 可再利用, 需附授權聲明; 頁尾有註明 ).
# 輸出 frontend/web/src/pug/symbols/_emoji-data.pug ( pug module, 一行 `- var EMOJI = {...}`, 由 emoji.pug include ):
#   {version, groups: [{g: group 名稱, subs: [{s: subgroup, list: [item ...]}]}]}
#   item: [emoji, en 名稱, en 關鍵字, zh-tw 名稱, zh-tw 關鍵字, ja 名稱, ja 關鍵字, 膚色變體]
#     關鍵字以空白分隔 ( 不含名稱本身 ); 膚色變體是五個膚色 ( 淺 ~ 深 ) 以空白分隔, 沒有時是空字串
#  - 只收 fully-qualified, 不含膚色的 emoji; 膚色變體只收「所有人同一膚色」的 ( 例: 兩人握手都是深膚色 )
#  - Component ( 膚色 / 髮型元件 ) 不收
#  - max-version ( 預設 16.0 ): 太新的 emoji 多數裝置還顯示不出來, 先不收
require! <[fs path]>

dir = process.argv.slice(2).filter(-> !/\.ls$/.test it).0
if !dir => console.error "usage: lsc build-emoji.ls <dir> [max-version]"; process.exit 1
MAXV = +(process.argv.slice(2).filter(-> /^\d+(\.\d+)?$/.test it).0 or 16.0)
des = path.resolve __dirname, '../../frontend/web/src/pug/symbols/_emoji-data.pug'
CLDR = 'https://raw.githubusercontent.com/unicode-org/cldr-json/main/cldr-json'
# 站上語言 -> CLDR 語言
LNGS = {en: \en, 'zh-tw': \zh-Hant, ja: \ja}
files =
  'emoji-test.txt': 'https://unicode.org/Public/emoji/latest/emoji-test.txt'
for k, v of LNGS
  files["ann-#v.json"] = "#CLDR/cldr-annotations-full/annotations/#v/annotations.json"
  files["der-#v.json"] = "#CLDR/cldr-annotations-derived-full/annotationsDerived/#v/annotations.json"

fetch-all = ->>
  fs.mkdir-sync dir, {recursive: true}
  for name, url of files when !fs.exists-sync(path.join dir, name)
    console.log "download #url"
    r = await fetch url
    if !r.ok => throw new Error "#url: #{r.status}"
    fs.write-file-sync path.join(dir, name), Buffer.from(await r.arrayBuffer!)

TONES = [0x1F3FB to 0x1F3FF]
# 比對用: 去掉 FE0F ( emoji 樣式選擇字元 )
bare = -> it.replace /️/g, ''
tone-of = (e) -> Array.from(e).map(-> TONES.indexOf it.codePointAt(0)).filter(-> it >= 0)
no-tone = (e) -> Array.from(e).filter(-> TONES.indexOf(it.codePointAt(0)) < 0).join('')

build = ->>
  await fetch-all!
  # 各語言: emoji ( 去掉 FE0F ) -> [名稱, 關鍵字]
  ann = {}
  for k, v of LNGS
    ann[k] = {}
    for type in <[der ann]>
      j = JSON.parse fs.read-file-sync(path.join dir, "#type-#v.json"), \utf8
      list = (j.annotations or j.annotationsDerived).annotations
      for e, o of list
        name = (o.tts or []).0 or ''
        kw = (o.default or []).filter(-> it != name).join ' '
        ann[k][bare e] = [name, kw]
  groups = []
  bases = {}
  skins = {}
  [g, s] = [null, null]
  for line in fs.read-file-sync(path.join(dir, 'emoji-test.txt'), \utf8).split '\n'
    if (m = /^# group: (.+)$/.exec line) => g = {g: m.1, subs: []}; groups.push g; continue
    if (m = /^# subgroup: (.+)$/.exec line) => s = {s: m.1, list: []}; g.subs.push s; continue
    if !(m = /^([0-9A-F ]+?)\s*;\s*fully-qualified\s*#\s*\S+\s+E(\d+\.\d+)/.exec line) => continue
    if g.g == \Component or +m.2 > MAXV => continue
    e = m.1.split(' ').map(-> String.fromCodePoint parseInt(it, 16)).join('')
    t = tone-of e
    if !t.length =>
      item = [e]
      for k of LNGS => item.push ...(ann[k][bare e] or ['', ''])
      item.push ''
      s.list.push item
      bases[bare e] = item
    else if t.every(-> it == t.0) =>
      # 同一膚色的變體, 之後接到基本 emoji 上
      (skins[bare no-tone e] ||= [])[t.0] = e
  for k, v of skins when bases[k] and v.filter(-> it).length == 5 => bases[k][7] = v.join ' '
  groups = groups.filter(-> it.subs.length).map (g) -> g <<< {subs: g.subs.filter(-> it.list.length)}
  version = (/^# Version: (\S+)/m.exec fs.read-file-sync(path.join(dir, 'emoji-test.txt'), \utf8) or []).1
  count = groups.reduce ((a, g) -> a + g.subs.reduce(((b, s) -> b + s.list.length), 0)), 0
  # pug 的 unbuffered code: JSON 裡的 < 不會被當成 HTML, 但避免出現 </script> 之類仍跳脫
  json = JSON.stringify({version, max: MAXV, groups}).replace /</g, '\\u003c'
  fs.write-file-sync des, """
  //- module
  //- 由 tool/maketext/build-emoji.ls 產生 ( Unicode emoji-test.txt #version 與 CLDR annotations ), 不要手動修改
  - var EMOJI = #json\n
  """
  console.log "#count emoji ( <= E#MAXV ), #{Object.keys(skins).length} with skin tones -> #des ( #{Math.round(fs.stat-sync(des).size / 1024)}KB )"

build!catch -> console.error it; process.exit 1
