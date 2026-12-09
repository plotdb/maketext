#!/usr/bin/env lsc
# 姓名產生器 ( /tools/name-generator/<country>/, frontend/web/src/pug/tools/name-generator.pug ) 的資料
#
#   lsc tool/maketext/build-names.ls <原始資料目錄> [country ...]
#
# 從各國官方的姓名統計產生 frontend/web/static/js/names/<country>.json. 原始資料放在指定的目錄 ( 不進 repo ),
# 缺少的檔案會自動以 curl 下載 ( 美國 SSA 例外, 見下 ). xls / xlsx 以 tool/maketext 的 xlsx ( SheetJS, Apache-2.0 ) 讀取
#
# 資料來源 ( 2026-12 調查; 只用授權允許再利用的資料, 頁面上要標示來源與授權, 文字在 sections/tools/name-generator.yaml ):
#
# | 國家      | 名字                                   | 姓氏                                 | 授權                         | 更新     | 最新     | 性別 | 年代         |
# |-----------|----------------------------------------|--------------------------------------|------------------------------|----------|----------|------|--------------|
# | usa       | SSA 新生兒名字 ( names.zip ), 無法自動下載時 | Census 2010 姓氏 ( 162,253 個 )      | 美國聯邦政府作品, public domain | 每年 5 月 | 2025     | 有   | SSA: 1880 起 |
# |           | 改用 Census 1990 名字 ( dist.*.first )  |                                      |                              | ( 不再更新 ) | 1990 | 有   | 無           |
# | uk        | ONS Baby names in England and Wales    | 無官方資料                           | Open Government Licence v3.0 | 每年     | 2025     | 有   | 1996 起      |
# | ireland   | CSO VSA50 / VSA60 ( 新生兒名字 )       | 無官方資料                           | CC BY 4.0                    | 每年     | 2025     | 有   | 1964 起      |
# | france    | INSEE Fichier des prénoms              | 無 ( INSEE 已不發布姓氏 )            | Licence Ouverte / Etalab 2.0 | 每年     | 2024     | 有   | 1900 起      |
# | spain     | INE 依出生年代最常見的名字 ( 各前 50 ) | INE 姓氏頻率 ( 第一姓 )              | CC BY 4.0 ( INE aviso legal ) | 每年    | 名 2022 / 姓 2025 | 有 | 1930 前起 |
# | norway    | SSB 10467 新生兒名字                    | SSB 12891 姓氏 ( 200 人以上 )        | CC BY 4.0 ( NLOD 相容 )      | 每年     | 2025     | 有   | 1880 起      |
# | finland   | DVV 名字統計 ( 第一名 / 其它名字 )     | DVV 姓氏統計                         | CC BY 4.0                    | 每半年   | 2026-08  | 有   | 無 ( 在世人口 ) |
# | quebec    | Retraite Québec Banque de prénoms      | 無官方資料                           | CC BY 4.0 ( Données Québec ) | 每年     | 2025     | 有   | 1980 起      |
#
# 網址:
#  - usa: https://www.ssa.gov/oact/babynames/limits.html ( names.zip; ssa.gov 會擋 curl, 要用瀏覽器下載後放到 <目錄>/usa/names.zip )
#         https://www2.census.gov/topics/genealogy/1990surnames/ ( dist.female.first / dist.male.first )
#         https://www2.census.gov/topics/genealogy/2010surnames/names.zip
#  - uk: https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths/datasets/babynamesinenglandandwalesfrom1996
#  - ireland: https://data.cso.ie/ ( 表 VSA50 男生, VSA60 女生 )
#  - france: https://www.insee.fr/fr/statistiques/8894961 ( prenoms-2024-nat_csv.zip )
#  - spain: https://www.ine.es/daco/daco42/nombyapel/nombyapel2.htm ( nombres_por_fecha.xls, apellidos_frecuencia.xls )
#  - norway: https://www.ssb.no/en/statbank/table/10467 , https://www.ssb.no/en/statbank/table/12891 ( API: data.ssb.no/api/v0 )
#  - finland: https://www.avoindata.fi/data/en_GB/dataset/none ( Väestötietojärjestelmän suomalaisten nimiaineistot )
#  - quebec: https://www.donneesquebec.ca/recherche/dataset/banque-de-prenoms-filles , .../banque-de-prenoms-garcons
# 沒有用的: 台灣內政部只開放姓氏 ( data.gov.tw 42518 / 126774 ), 名字只在出版品 ( 授權不明 ); 瑞典 SCB 2024 起停止,
# 改由 Skatteverket 發布 ( 無下載檔 ); 比利時 Statbel 網站擋自動下載; 韓國 / 日本沒有開放授權的姓名統計
#
# 輸出格式 ( 前端見 src/ls/tools-names/index.ls ):
#   {country, built, eras: [{key, from, to}] ( 新到舊, 沒有年代時為 [] ), first: {f: {<era>: {n: [名字], w: [人數]}}, m: ...},
#    middle ( 芬蘭的其它名字, 格式同 first, 選填 ), last: {n, w} ( 沒有姓氏資料時為 null )}
#   沒有年代的資料 era 為 all. 每個年代 / 性別取前 N 個 ( 依年代數分配, 控制檔案大小 ), w 是該年代的人數 ( 加權抽選用 )
require! <[fs path child_process xlsx]>

web = path.resolve __dirname, '../../frontend/web'
des = path.join web, 'static/js/names'
args = process.argv.slice(2).filter -> !/\.ls$/.test(it)
raw = args.0
if !raw => console.log "usage: lsc build-names.ls <原始資料目錄> [country ...]"; process.exit 1
only = args.slice 1

# 每國的總筆數上限 ( 名字, 不含姓 ); 每個年代 / 性別 = TOTAL / ( 年代數 x 2 ), 介於 MIN-N 與 MAX-N
[TOTAL, MIN-N, MAX-N, LAST-N] = [16000, 50, 1000, 2000]

# 原始檔: 沒有就下載. opt: curl 的其它參數 ( POST 等 )
get = (country, file, url, opt = []) ->
  dir = path.join raw, country
  fs.mkdir-sync dir, {recursive: true}
  f = path.join dir, file
  if !fs.exists-sync(f) =>
    if !url => return null
    console.log "  下載 #url"
    child_process.exec-file-sync \curl, <[-sSL --fail -o]> ++ [f] ++ opt ++ [url]
  f
unzip = (zip, entry) -> child_process.exec-file-sync(\unzip, [\-p, zip, entry], {max-buffer: 1e9}).toString!
xls-rows = (file, sheet) ->
  wb = xlsx.read-file file
  xlsx.utils.sheet_to_json wb.Sheets[sheet], {header: 1, defval: null}

# 大小寫: 每段 ( 空白, -, ' 之後 ) 首字大寫
title = (s) -> s.toLowerCase!replace /(^|[\s\-'’])(\S)/g, (m, a, b) -> a + b.toUpperCase!
# 去掉重音 ( 比對用 )
plain = (s) -> s.normalize(\NFD).replace(/[̀-ͯ]/g, '')
# 名字是否像樣: 字母 ( 含各國字母 ), 中間可以有空白 / - / ', 至少兩個字
NAME-RE = new RegExp "^[\\p{L}][\\p{L}\\p{M}'’ \\-]*[\\p{L}\\p{M}]$", \u
ok-name = (s) -> s and NAME-RE.test(s)

# 加總: agg[sex][era][name] += count
Agg = ->
  agg = {f: {}, m: {}}
  add = (sex, era, name, c) ->
    if !(c > 0) or !ok-name(name) => return
    h = agg[sex][era] or= {}
    h[name] = (h[name] or 0) + c
  {agg, add}
# 依人數取前 n 個
top = (h, n) ->
  list = [[k, v] for k, v of h].sort (a, b) -> b.1 - a.1 or (if a.0 < b.0 => -1 else 1)
  list = list.slice 0, n
  {n: list.map((.0)), w: list.map((.1))}
# agg 轉成輸出格式. eras: [{key, from, to}] ( 新到舊 ), 沒有年代時傳 []
pack = (agg, eras) ->
  keys = if eras.length => eras.map (.key) else [\all]
  per = Math.round(TOTAL / (keys.length * 2)) <? MAX-N >? MIN-N
  ret = {}
  for sex in <[f m]>
    ret[sex] = {}
    for k in keys when agg[sex][k] => ret[sex][k] = top agg[sex][k], per
  ret
# 年代: 依實際有資料的年份範圍, 例: [1996, 2025] -> 2020s ( 2020 - 2025 ) ... 1990s ( 1996 - 1999 )
decades = (from, to) ->
  ret = []
  d = Math.floor(to / 10) * 10
  while d + 9 >= from
    ret.push {key: "#{d}s", from: (d >? from), to: (d + 9 <? to)}
    d -= 10
  ret
# 年份 ( {年: 1} ) 的範圍
span = (ys) -> ys = Object.keys(ys).map(Number); [Math.min(...ys), Math.max(...ys)]
dec = (y) -> "#{Math.floor(y / 10) * 10}s"

# 法國的名字 ( 有重音 ): 去掉重音後相同的寫法中最常見的, 給魁北克還原重音用
france-accents = null
france-rows = ->
  zip = get \france, \prenoms-2024-nat_csv.zip, 'https://www.insee.fr/fr/statistiques/fichier/8894961/prenoms-2024-nat_csv.zip'
  unzip(zip, \prenoms-2024-nat.csv).split(/\r?\n/).slice(1).filter(-> it).map (l) ->
    [sexe, prenom, periode, valeur] = l.split \;
    {sex: (if sexe == \1 => \m else \f), name: prenom, year: +periode, c: +valeur}

builders = {}

# 美國: 名字優先用 SSA ( 有年代 ), 沒有 names.zip 時用 Census 1990; 姓氏 Census 2010
# 姓氏原始資料全大寫且沒有標點: Mc / O' 開頭的還原
US-O = <[BRIEN CONNOR CONNELL DONNELL NEAL NEIL NEILL ROURKE KEEFE HARA LEARY SULLIVAN MALLEY DELL CONNER DONNELL BOYLE DONOGHUE DOHERTY GRADY REILLY SHEA TOOLE HALLORAN FARRELL DOWD KELLY BANNON CALLAGHAN FLAHERTY MEARA]>
US-MAC = <[MACDONALD MACKENZIE MACLEOD MACKAY MACLEAN MACINTOSH MACMILLAN MACGREGOR MACDOUGALL MACPHERSON]>
us-last = (s) ->
  if /^MC[A-Z]{2,}/.test(s) => return 'Mc' + title(s.slice 2)
  if s in US-MAC => return 'Mac' + title(s.slice 3)
  if s.0 == \O and s.slice(1) in US-O => return "O'" + title(s.slice 1)
  title s
builders.usa = ->
  {agg, add} = Agg!
  eras = []
  zip = path.join raw, \usa/names.zip
  if fs.exists-sync(zip) =>
    files = child_process.exec-file-sync(\unzip, [\-Z1, zip]).toString!split(/\n/).filter -> /^yob\d{4}\.txt$/.test it
    years = files.map -> +it.slice(3, 7)
    for f in files
      y = +f.slice(3, 7)
      for l in unzip(zip, f).split(/\r?\n/) when l
        [name, sx, c] = l.split \,
        add (if sx == \F => \f else \m), dec(y), name, +c
    eras = decades Math.min(...years), Math.max(...years)
    console.log "  SSA names.zip #{Math.min(...years)} - #{Math.max(...years)}"
  else
    console.log "  沒有 #zip ( SSA ), 改用 Census 1990 的名字"
    for [sex, file] in [[\f, \dist.female.first], [\m, \dist.male.first]]
      f = get \usa, file, "https://www2.census.gov/topics/genealogy/1990surnames/#file"
      for l in fs.read-file-sync(f, \utf8).split(/\r?\n/) when l.trim!
        [name, freq] = l.trim!split /\s+/
        # 頻率是百分比 ( 小數 3 位 ), 換成每十萬人
        add sex, \all, title(name), Math.round(+freq * 1000)
  sz = get \usa, \surnames.zip, 'https://www2.census.gov/topics/genealogy/2010surnames/names.zip'
  last = {}
  for l in unzip(sz, \Names_2010Census.csv).split(/\r?\n/).slice(1) when l
    [name, rank, count] = l.split \,
    if name == 'ALL OTHER NAMES' or !name => continue
    last[us-last name] = +count
  {eras, first: pack(agg, eras), last: top(last, LAST-N)}

# 英格蘭與威爾斯: Table_1 女生, Table_2 男生. 欄位: Name, <年> Rank, <年> Count, ... ( 2 以下為 [x] )
builders.uk = ->
  f = get \uk, \babynames.xlsx, 'https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths/datasets/babynamesinenglandandwalesfrom1996/1996to2025/babynames1996to2025.xlsx'
  {agg, add} = Agg!
  years = {}
  for [sex, sheet] in [[\f, \Table_1], [\m, \Table_2]]
    rows = xls-rows f, sheet
    hi = rows.findIndex -> it and it.0 == \Name
    head = rows[hi]
    cols = head.map((h, i) -> if /^(\d{4}) Count$/.exec(h) => [i, +that.1] else null).filter(-> it)
    for r in rows.slice(hi + 1) when r and r.0
      for [i, y] in cols when typeof r[i] == \number
        add sex, dec(y), String(r.0).trim!, r[i]
        years[y] = 1
  eras = decades ...span(years)
  {eras, first: pack(agg, eras), last: null}

# 愛爾蘭: CSO PxStat, VSA50 男生 / VSA60 女生, 統計 C01 是人數 ( C02 是排名 )
builders.ireland = ->
  {agg, add} = Agg!
  years = {}
  for [sex, t] in [[\m, \VSA50], [\f, \VSA60]]
    f = get \ireland, "#t.csv", "https://ws.cso.ie/public/api.restful/PxStat.Data.Cube_API.ReadDataset/#t/CSV/1.0/en"
    for l in fs.read-file-sync(f, \utf8).split(/\r?\n/).slice(1) when l
      c = l.replace(/^"|"$/g, '').split '","'
      if !/C01$/.test(c.0) or c.7 == '' => continue
      y = +c.2
      years[y] = 1
      add sex, dec(y), c.5.trim!, +c.7
  eras = decades ...span(years)
  {eras, first: pack(agg, eras), last: null}

# 法國: INSEE, sexe;prenom;periode;valeur ( 1 男 2 女, 人數四捨五入到 5 的倍數 ). 全大寫, 有重音
builders.france = ->
  {agg, add} = Agg!
  years = {}
  for r in france-rows! when r.name != \_PRENOMS_RARES and r.year > 0
    years[r.year] = 1
    add r.sex, dec(r.year), title(r.name), r.c
  eras = decades ...span(years)
  {eras, first: pack(agg, eras), last: null}

# 西班牙: INE 的資料全大寫且沒有重音, 只用有人工校對重音的部分: 各出生年代最常見的名字 ( 各前 50 ) 與前 600 個第一姓
# 名字以字為單位查表 ( 沒列的字沒有重音 ); 姓氏同 ( 非西語的外來姓氏不列入, 西語兩個姓隨機組合時才自然 )
ES-NAME = {
  ADRIAN: \Adrián, AGUSTIN: \Agustín, ALVARO: \Álvaro, ANDRES: \Andrés, ANGEL: \Ángel, ANGELA: \Ángela, ANGELES: \Ángeles
  ASUNCION: \Asunción, BELEN: \Belén, CESAR: \César, CONCEPCION: \Concepción, CRISTOBAL: \Cristóbal, DARIO: \Darío
  ENCARNACION: \Encarnación, ESTEFANIA: \Estefanía, FATIMA: \Fátima, FELIX: \Félix, GERMAN: \Germán, HECTOR: \Héctor
  INES: \Inés, IVAN: \Iván, JESUS: \Jesús, JOAQUIN: \Joaquín, JOSE: \José, JULIAN: \Julián, LIA: \Lía, LUCIA: \Lucía
  MARIA: \María, MARTIN: \Martín, MONICA: \Mónica, NICOLAS: \Nicolás, OSCAR: \Óscar, PURIFICACION: \Purificación
  RAMON: \Ramón, RAUL: \Raúl, ROCIO: \Rocío, RUBEN: \Rubén, SEBASTIAN: \Sebastián, SOFIA: \Sofía, TOMAS: \Tomás
  VERONICA: \Verónica, VICTOR: \Víctor
}
ES-LAST = {
  GARCIA: \García, RODRIGUEZ: \Rodríguez, GONZALEZ: \González, FERNANDEZ: \Fernández, LOPEZ: \López, MARTINEZ: \Martínez
  SANCHEZ: \Sánchez, PEREZ: \Pérez, GOMEZ: \Gómez, MARTIN: \Martín, JIMENEZ: \Jiménez, HERNANDEZ: \Hernández, DIAZ: \Díaz
  ALVAREZ: \Álvarez, GUTIERREZ: \Gutiérrez, DOMINGUEZ: \Domínguez, RAMIREZ: \Ramírez, VAZQUEZ: \Vázquez, SUAREZ: \Suárez
  MARIN: \Marín, NUÑEZ: \Núñez, CORTES: \Cortés, MENDEZ: \Méndez, LEON: \León, MARQUEZ: \Márquez, DIEZ: \Díez
  GIMENEZ: \Giménez, BENITEZ: \Benítez, DURAN: \Durán, IBAÑEZ: \Ibáñez, ROMAN: \Román, SAEZ: \Sáez, RIOS: \Ríos
  GALAN: \Galán, MACIAS: \Macías, GUZMAN: \Guzmán, MARTI: \Martí, EXPOSITO: \Expósito, ROLDAN: \Roldán, CALDERON: \Calderón
  GUILLEN: \Guillén, ANDRES: \Andrés, BERMUDEZ: \Bermúdez, BELTRAN: \Beltrán, AVILA: \Ávila, GALVEZ: \Gálvez
  ESTEVEZ: \Estévez, MENENDEZ: \Menéndez, BLAZQUEZ: \Blázquez, ALARCON: \Alarcón, TOMAS: \Tomás, MILLAN: \Millán
  SIMON: \Simón, LAZARO: \Lázaro, ORDOÑEZ: \Ordóñez, ANTON: \Antón, CARDENAS: \Cárdenas, CACERES: \Cáceres, MORAN: \Morán
  CHACON: \Chacón, RAMON: \Ramón, VASQUEZ: \Vásquez, CORDOBA: \Córdoba, ARAGON: \Aragón, CARRION: \Carrión, CAMARA: \Cámara
  VELAZQUEZ: \Velázquez, JUAREZ: \Juárez, RINCON: \Rincón, SOLIS: \Solís, MEJIA: \Mejía, PELAEZ: \Peláez, AREVALO: \Arévalo
  VELEZ: \Vélez, DOMENECH: \Domènech, MARQUES: \Marqués, CHAVEZ: \Chávez, NICOLAS: \Nicolás, ALCANTARA: \Alcántara
  DAVILA: \Dávila, GAMEZ: \Gámez, MEJIAS: \Mejías, FALCON: \Falcón, BARRAGAN: \Barragán, VALDES: \Valdés, PAVON: \Pavón
  GARZON: \Garzón, PAEZ: \Páez, CATALAN: \Catalán, CEBRIAN: \Cebrián, GALVAN: \Galván, CANOVAS: \Cánovas, FRIAS: \Frías
  AVILES: \Avilés, SAENZ: \Sáenz, ALCALA: \Alcalá, GARCES: \Garcés, ALCAZAR: \Alcázar, VILCHEZ: \Vílchez, BAEZ: \Báez
  ABELLAN: \Abellán, QUIROS: \Quirós, YAÑEZ: \Yáñez, BARTOLOME: \Bartolomé, BARCELO: \Barceló, ENRIQUEZ: \Enríquez
  VIZCAINO: \Vizcaíno, CASTELLO: \Castelló, JAEN: \Jaén, SOLE: \Solé, BORRAS: \Borràs, HERVAS: \Hervás, SANTAMARIA: \Santamaría
  'SAN JOSE': 'San José', 'DE LEON': 'de León', 'DEL RIO': 'del Río'
}
# 第一姓前 600 中不是西語 ( 或加泰隆尼亞 / 加利西亞 / 巴斯克 ) 的姓
ES-SKIP = <[SINGH CHEN WANG AHMED LIN ZHANG ALI KAUR LI DIALLO LIU XU YE MOHAMED]>
# 姓名中的介系詞小寫 ( de la Fuente, del Valle )
es-word = (w, map) -> if w in <[DE DEL LA LAS LOS Y]> => w.toLowerCase! else map[w] or title(w)
es-fix = (s, map) -> map[s] or s.split(/\s+/).map(-> es-word it, map).join(' ').replace(/^(.)/, -> it.toUpperCase!)
builders.spain = ->
  f = get \spain, \nombres_por_fecha.xls, 'https://www.ine.es/daco/daco42/nombyapel/nombres_por_fecha.xls'
  {agg, add} = Agg!
  eras = []
  for [sex, sheet] in [[\m, \ESPAÑA_hombres], [\f, \ESPAÑA_mujeres]]
    rows = xls-rows f, sheet
    hi = rows.findIndex -> it and it.1 == \NOMBRE
    head = rows[hi - 1]
    for i from 1 til head.length by 3 when head[i]
      h = head[i]
      era = if /ANTES DE (\d{4})/.exec(h) => {key: \pre, from: null, to: +that.1 - 1}
        else if /(\d{4}) (?:A|Y) (\d{4})/.exec(h) => {key: dec(+that.1), from: +that.1, to: +that.2}
      if !era => continue
      if sex == \m => eras.push era
      for r in rows.slice(hi + 1) when r and typeof r[i] == \string and typeof r[i + 1] == \number
        add sex, era.key, es-fix(r[i].trim!, ES-NAME), r[i + 1]
  eras.sort (a, b) -> (b.to) - (a.to)
  sf = get \spain, \apellidos_frecuencia.xls, 'https://www.ine.es/daco/daco42/nombyapel/apellidos_frecuencia.xls'
  rows = xls-rows sf, 'Apellidos >=100'
  last = {}
  for r in rows when r and typeof r.0 == \number and r.0 <= 600 and typeof r.1 == \string
    s = r.1.trim!
    if s in ES-SKIP => continue
    last[es-fix s, ES-LAST] = r.2
  {eras, first: pack(agg, eras), last: top(last, LAST-N)}

# 挪威: SSB 10467 ( 名字代碼 1xxx 女生 / 2xxx 男生, 4 人以下為 .. ), 12891 姓氏 ( 最新一年 )
builders.norway = ->
  q = (body) -> [\-X, \POST, \-H, 'Content-Type: application/json', \-d, JSON.stringify(body)]
  meta1 = JSON.parse fs.read-file-sync(get(\norway, \first-meta.json, 'https://data.ssb.no/api/v0/en/table/10467'), \utf8)
  f1 = get \norway, \first.csv, 'https://data.ssb.no/api/v0/en/table/10467', q({query: [{code: \ContentsCode, selection: {filter: \item, values: [\Personer]}}], response: {format: \csv3}})
  label = {}
  v = meta1.variables.find -> it.code == \Fornavn
  for c, i in v.values => label[c] = v.value-texts[i]
  {agg, add} = Agg!
  years = {}
  for l in fs.read-file-sync(f1, \utf8).split(/\r?\n/).slice(1) when l
    [code, y, _, c] = l.split(\,).map -> it.replace /"/g, ''
    if c == \.. or !(+c > 0) => continue
    years[+y] = 1
    add (if code.0 == \1 => \f else \m), dec(+y), label[code], +c
  eras = decades ...span(years)
  meta2 = JSON.parse fs.read-file-sync(get(\norway, \last-meta.json, 'https://data.ssb.no/api/v0/en/table/12891'), \utf8)
  f2 = get \norway, \last.csv, 'https://data.ssb.no/api/v0/en/table/12891', q({query: [{code: \Tid, selection: {filter: \top, values: [\1]}}], response: {format: \csv3}})
  label2 = {}
  v = meta2.variables.find -> it.code == \Etternavn
  for c, i in v.values => label2[c] = v.value-texts[i]
  last = {}
  for l in fs.read-file-sync(f2, \utf8).split(/\r?\n/).slice(1) when l
    [code, y, _, c] = l.split(\,).map -> it.replace /"/g, ''
    if +c > 0 => last[label2[code]] = +c
  {eras, first: pack(agg, eras), last: top(last, LAST-N)}

# 芬蘭: DVV, 在世人口 ( 沒有年代 ). ens = 第一個名字, muut = 其它名字 ( 芬蘭人多半有 2 ~ 3 個名字, 給中間名用 )
builders.finland = ->
  base = 'https://avoindata.suomi.fi/data/dataset/57282ad6-3ab1-48fb-983a-8aba5ff8d29a/resource'
  f = get \finland, \etunimet.xlsx, "#base/08c89936-a230-42e9-a9fc-288632e234f5/download/etunimitilasto-2026-08-04-dvv.xlsx"
  s = get \finland, \sukunimet.xlsx, "#base/26c2d0fc-c27d-4c8a-b646-95155f9b6e59/download/sukunimitilasto-2026-08-04-dvv.xlsx"
  first = Agg!
  middle = Agg!
  for [sex, w] in [[\m, \Miehet], [\f, \Naiset]]
    for r in xls-rows(f, "#w ens").slice(1) when r and typeof r.1 == \number => first.add sex, \all, String(r.0).trim!, r.1
    for r in xls-rows(f, "#w muut").slice(1) when r and typeof r.1 == \number => middle.add sex, \all, String(r.0).trim!, r.1
  last = {}
  for r in xls-rows(s, \Nimet).slice(1) when r and typeof r.1 == \number => last[String(r.0).trim!] = r.1
  {eras: [], first: pack(first.agg, []), middle: pack(middle.agg, []), last: top(last, LAST-N)}

# 魁北克: Retraite Québec, 欄位 PRENOMS, A_1980 ... ( <5 與 . 表示少於 5 人 / 沒有 ). 全大寫且沒有重音:
# 以法國 INSEE 同一個名字 ( 去掉重音後相同 ) 的寫法還原 ( 規則見下 ), QC-PLAIN 是魁北克不加重音的 ( 英語系等 ), 複合名字的空白視為 - ( MARIE EVE -> Marie-Ève )
QC-PLAIN = <[MIA MILAN LEXIE ETHAN ELI ELENA KEVIN LIANA LIA HAILEY EVERLY NOUR HEIDI GRACE AIDEN AIDAN ISAIAH DIEGO SEBASTIAN STEPHEN HELENA KAI]>
builders.quebec = ->
  if !france-accents =>
    france-accents := {}
    cnt = {}
    for r in france-rows! when r.name != \_PRENOMS_RARES => cnt[r.name] = (cnt[r.name] or 0) + r.c
    # 同一個名字的各種寫法: 取重音最多的, 但至少要占 3% ( 避免罕見的錯字 ); 法國的戶政資料常省略大寫的重音 ( EMILIE 多於 ÉMILIE ),
    # 魁北克一般會寫出來 ( Émilie, Marie-Ève )
    group = {}
    for k, c of cnt => (group[plain k] or= []).push k
    marks = (s) -> (s.normalize(\NFD).match(/[\u0300-\u036f]/g) or []).length
    for p, list of group
      sum = list.reduce ((a, k) -> a + cnt[k]), 0
      list = list.filter(-> cnt[it] >= sum * 0.03).sort (a, b) -> marks(b) - marks(a) or cnt[b] - cnt[a]
      france-accents[p] = list.0
    for p in QC-PLAIN => delete france-accents[p]
  fix = (s) -> s.split(/[\s\-]+/).map(-> title(france-accents[it] or it)).join \-
  {agg, add} = Agg!
  years = {}
  ids =
    f: ['13db2583-427a-4e5f-b679-8532d3df571f', 'bf77b504-54b9-4db8-be53-b92156175c12', 'grande_listef_csv.csv']
    m: ['93d640ec-d059-4768-b7ed-388604b278aa', '039539f5-af55-4d8f-9010-ca718e45c2a5', 'grande_listeg_csv.csv']
  for sex, [d, r, n] of ids
    f = get \quebec, "#sex.csv", "https://www.donneesquebec.ca/recherche/dataset/#d/resource/#r/download/#n"
    lines = fs.read-file-sync(f, \utf8).replace(/^﻿/, '').split(/\r?\n/)
    head = lines.0.split \,
    for l in lines.slice(1) when l
      c = l.split \,
      name = c.0.trim!
      # 單一字母開頭的 ( A ALEXANDRA ) 是縮寫, 不用
      if /^\S(\s|$)/.test(name) => continue
      for i from 1 til c.length when /^\d+$/.test(c[i])
        y = +head[i].replace(/^A_/, '')
        years[y] = 1
        add sex, dec(y), fix(name), +c[i]
  eras = decades ...span(years)
  {eras, first: pack(agg, eras), last: null}

fs.mkdir-sync des, {recursive: true}
for key, build of builders when !only.length or key in only
  console.log "#key ..."
  ret = build!
  out = {country: key, built: new Date!toISOString!slice(0, 10), eras: ret.eras, first: ret.first}
  if ret.middle => out.middle = ret.middle
  out.last = ret.last or null
  file = path.join des, "#key.json"
  fs.write-file-sync file, JSON.stringify(out)
  n = 0
  for sex of out.first => for era, v of out.first[sex] => n += v.n.length
  console.log "  #{path.relative web, file}: #{(fs.stat-sync(file).size / 1024).toFixed(0)} KB, 名字 #n 筆, 年代 #{out.eras.length}, 姓氏 #{out.last?n.length or 0}"
