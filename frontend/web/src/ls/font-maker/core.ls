# Font Maker 的效果核心 ( window.font-maker ): 效果的登記處 ( register ), 依筆畫粗細換算參數, 字型名稱, 產生新字型.
# 效果本身各一個檔案 ( src/ls/font-maker/effects/<key>.ls, 順序列在 src/font-maker.yaml ), 頁面載入 core 與該效果的檔案.
# 頁面: /font-maker/ 與 /font-maker/<slug>/ 由後端產生 ( backend/maketext/index.ls, 資料是 static/js/font-maker/meta.json );
# 首頁卡片用的展示字型與 meta.json 由 tool/maketext/build-font-maker.ls 產生, 驗證用 tool/maketext/check-font-maker.ls.
#
# 外框工具與字型的讀寫在 @xlfont/craft ( window.xfcraft, 頁面先載入 ): 效果用的工具是 xfcraft.lib ( 這裡的 lib ),
# 產生字型用 xfcraft.make: 原字型的檔案只換掉外框相關的表, 字距 ( GPOS / kern ) 與連字 ( GSUB ) 保留, 輸出 TrueType ( .ttf ).
# 字形外框都是字型單位, y 向上 ( opentype.js 的 glyph.path ).
#
# 輸出的字型另取名稱 ( maketext-gen-<代碼>, 見 family ): 字型多半是 OFL, 改作不能用原字型的保留名稱, 所以名稱裡不放原字型名.
# 原版權聲明與授權保留在 name 表.

do ->
  L = xfcraft.lib
  {to-polys, inside, area} = L
  # PathKit ( wasm ) 用到時才初始化. lib: pathkit.wasm 所在的目錄
  init = (lib = '/assets/lib/pathkit-wasm/main/') -> xfcraft.init {wasm: lib}
  # ---- 效果 ----
  # 每個效果: (cmds, ctx) -> cmds. ctx: {upm, adv, code ( 字碼, 做隨機種子 ), p ( 參數 )}
  # 參數以 upm 的千分比或格數表示, 不同 upm 的字型看起來一致.
  # 參數的描述也是給前端的 metadata: 名稱 / 範圍 / 單位, 以及動畫用的兩個標記:
  #   loop: 循環參數 ( 相位 ), 播放時由 min 走到 max 再接回 min, 效果要讓 min 與 max 的結果相同才不會跳
  #   play: 播放時若這個參數是 0 ( 沒有動態 ), 先設成這個值, 不然看不出在動
  #   anim: 只在動畫時有意義的參數 ( 目前頁面沒有播放, 這類與 loop 參數都不顯示 )
  # 相位一律用 0 - 100%, 換成弧度是 2π * ph / 100
  PHASE = {name: 'Phase', min: 0, max: 100, step: 1, value: 0, unit: '%', loop: true}
  TAU = 2 * Math.PI


  # 效果的登記處: 每個效果一個檔案 ( src/ls/font-maker/effects/<key>.ls ), 載入時呼叫 register. 效果的欄位:
  #   needs: 需要額外載入的程式庫 ( 目前只有 paper: 路徑合成, 見 bool; dilate / erode / ring 也用到 )
  #   font: 最適合這個效果的字型 {name, weight, style?} ( /js/fonts/meta.json 的字型 ), 效果頁預設與首頁卡片都用它
  #   key: 代碼, version: 演算法版本 ( 改了算法、同樣參數的結果會不同時要加 1, 字型名稱會跟著變 )
  #   slug: 效果頁網址 ( /font-maker/<slug>/ ), name: 英文名稱, zh: 中文名稱
  #   desc / features / how / samples: 頁面文案 ( 一句說明 / 特色 / 做法 / 範例 ), 由 tool/maketext/build-font-maker.ls
  #     整理進 static/js/font-maker/meta.json 給後端產生頁面. samples 的 font / weight 是 /js/fonts/meta.json 的字型, params 只寫跟預設不同的
  #   params: 參數的描述 ( 見上 ), run: (cmds, ctx) -> cmds, ctx: {upm, adv, code, p}
  # 共用的外框工具在 lib ( 效果檔以 font-maker.lib 取用 ), PathKit 在 init 之後才有 ( lib.PK )
  effects = {}
  register = (e) -> effects[e.key] = e

  # ---- 對外介面 ----

  # 效果的預設參數
  defaults = (key) -> {[n, v.value] for n, v of effects[key].params}

  # ---- 依筆畫粗細調整參數 ----
  # 同樣的參數, 套在細的字型上線寬 / 間隙相對太粗 ( 例: 內線把細筆畫整個挖掉 ), 套在粗的字型上又太細.
  # 字型的筆畫粗細 ( 相對於 em ): 每個字 2 × 面積 / 周長 ( 細長的筆畫約等於筆畫寬 ), 取幾個字的中位數.
  # 洞依被幾個輪廓包住判斷 ( 奇數層是洞, 扣掉 ), 不看輪廓方向: 有些字型 ( 例: Fredoka ) 方向不一致, 正負面積會互相抵消
  # 分割的字型 ( 中文 ) 只有載入的字, 所以候選字也有常用的中文字
  WEIGHT-CHARS = 'nolHEIu一口中永'
  weight = (otf) ->
    ws = []
    for ch in Array.from(WEIGHT-CHARS)
      # 分割字型 ( xl ) 沒載入的字, 讀取時 opentype 會丟出例外 ( _push is not a function ): 跳過
      cmds = try
        g = otf.charToGlyph ch
        if g and g.index and g.path => g.path.commands else null
      catch => null
      if !(cmds and cmds.length) => continue
      polys = to-polys cmds, otf.unitsPerEm / 50
      a = 0
      for p, i in polys
        depth = polys.filter((q, j) -> j != i and inside(p.0.0, p.0.1, q)).length
        a += (if depth % 2 => -1 else 1) * Math.abs(area p)
      per = 0
      for p in polys => for q, i in p => per += Math.hypot(p[(i + 1) % p.length].0 - q.0, p[(i + 1) % p.length].1 - q.1)
      if per > 0 and a > 0 => ws.push 2 * a / per / otf.unitsPerEm
    if !ws.length => return null
    ws.sort (a, b) -> a - b
    ws[Math.floor(ws.length / 2)]
  # 粗細的比例: 這個字型 / 效果預設字型 ( meta.json 的 font.sw, build-font-maker.ls 量的 ). 限制在 0.2 ~ 2.5 倍
  ratio = (w, ref) -> if !w or !ref => 1 else Math.min(2.5, Math.max(0.2, w / ref))
  # 依比例 k 換算參數. 參數的 adapt 是指數: 1 跟粗細等比 ( 線寬 / 間隙 ), -0.5 格子數 ( 筆畫細就切細一點; -1 太多, 細字型的格子數變成四倍, 檔案太大 ), 0.5 介於中間.
  # 結果依 step 取整並限制在 min / max. 預設字型 k = 1, 參數不變
  adapt = (key, params, k) ->
    if !k or k == 1 => return params
    ret = Object.assign {}, params
    for n, v of effects[key].params when v.adapt and params[n]?
      s = v.step or 1
      ret[n] = Math.min(v.max, Math.max(v.min, Math.round(params[n] * Math.pow(k, v.adapt) / s) * s))
    ret

  # 轉換一個字: 回傳 opentype.Glyph. g: 原字型的 glyph
  glyph = (g, code, upm, key, params) ->
    cmds = (g.path and g.path.commands) or []
    path = new opentype.Path!
    path.unitsPerEm = upm  # getPath 依此換算大小
    if cmds.length => path.commands = effects[key].run cmds, {upm, adv: g.advanceWidth, code, p: params}
    new opentype.Glyph do
      name: g.name or ('uni' + code.toString(16).toUpperCase!)
      unicode: code
      advanceWidth: g.advanceWidth
      path: path

  # 產生的字型名稱: maketext-gen-<12 碼>. 代碼由設定算出 ( 來源字型與字重 / 效果 / 參數 / 字元範圍 / 程式版本 ),
  # 同樣的設定得到同樣的名稱與同樣的字型: 名稱等於這個字型的定義, 建議用戶不要改名 ( 不會撞名, 也看得出來源 ).
  # OFL 不允許改過的字型沿用原名, 名稱裡也不放原字型的名字. 改了效果的算法而結果會不同時, 要加該效果的 version
  family = ({source, key, params, codes}) ->
    s = JSON.stringify [effects[key].version or 1, source, key, params, (if codes => codes.slice!sort((a, b) -> a - b).join(',') else \full)]
    # cyrb53: 53 位元的雜湊, 取低 48 位元 = 12 碼 16 進位 ( 32 位元只有 8 碼, 字型一多就可能撞名 )
    h1 = 0xdeadbeef; h2 = 0x41c6ce57
    for i from 0 til s.length
      c = s.charCodeAt i
      h1 = Math.imul(h1 .^. c, 2654435761)
      h2 = Math.imul(h2 .^. c, 1597334677)
    h1 = Math.imul(h1 .^. (h1 .>>>. 16), 2246822507) .^. Math.imul(h2 .^. (h2 .>>>. 13), 3266489909)
    h2 = Math.imul(h2 .^. (h2 .>>>. 16), 2246822507) .^. Math.imul(h1 .^. (h1 .>>>. 13), 3266489909)
    h = 4294967296 * (2097151 .&. h2) + (h1 .>>>. 0)
    "maketext-gen-#{(h % 281474976710656).toString(16).padStart(12, '0')}"
  # 參數寫成文字 ( 放進字型的說明 ), 例: Grid 20, Dot size 94%
  describe = (key, params) ->
    ["#{v.name} #{params[n]}#{v.unit or ''}" for n, v of effects[key].params when !(v.loop or v.anim)].join ', '

  # 產生字型. opt:
  #   buf: 來源字型檔 ( ArrayBuffer, 不分割的字型 ), 或 otf: opentype.Font ( 分割字型合併的, 不含字距與連字 )
  #   key / params: 效果與參數
  #   codes: 要放進字型的字碼 ( 與它們的連字 / 替代字 ); 不給就是整套
  #   name: 字型名稱 ( 預設 family 產生 ), source: 來源字型的名稱 ( 寫進說明 ), license: 來源的授權 ( OFL / APACHE2, name 表沒有時用 )
  #   progress: (done, total) -> 每轉換一批呼叫一次
  # 回傳 xfcraft.make 的結果 {buffer, family, glyphs, size, errors}
  build = (opt) ->
    {key} = opt
    params = opt.params or defaults key
    init!then ->
      font = xfcraft.open(opt.buf or opt.otf)
      lic = opt.license or ''
      source = opt.source or font.names.family
      xfcraft.make do
        font: font, effect: {run: effects[key].run}, params: params, codes: opt.codes, progress: opt.progress
        name:
          family: opt.name or family({source, key, params, codes: opt.codes})
          copyright: "Modified with maketext.io Font Maker ( #{effects[key].name} )."
          description: "Generated by maketext.io Font Maker from #{source}, effect: #{effects[key].name} ( #{describe key, params} ). The name is derived from these settings: the same settings always make the same font, so please keep the name."
          license: if lic == \OFL => 'SIL Open Font License 1.1' else if lic == \APACHE2 => 'Apache License 2.0' else lic
          licenseURL: if lic == \OFL => 'https://openfontlicense.org' else if lic == \APACHE2 => 'https://www.apache.org/licenses/LICENSE-2.0' else ''

  window.font-maker = {init, effects, register, stats: L.stats, defaults, weight, ratio, adapt, glyph, family, describe, build, reset: L.reset, lib: L, PHASE, TAU}
