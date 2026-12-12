# Font Maker 的效果核心 ( window.font-maker ): 共用的外框工具, 效果的登記處 ( register ), 改造字形與產生新字型 ( opentype.js 的 Font ).
# 效果本身各一個檔案 ( src/ls/font-maker/effects/<key>.ls, 順序列在 src/font-maker.yaml ), 頁面載入 core 與該效果的檔案.
# 頁面: /font-maker/ 與 /font-maker/<slug>/ 由後端產生 ( backend/maketext/index.ls, 資料是 static/js/font-maker/meta.json );
# 首頁卡片用的展示字型與 meta.json 由 tool/maketext/build-font-maker.ls 產生, 驗證用 tool/maketext/check-font-maker.ls.
#
# 字形外框都是字型單位, y 向上 ( opentype.js 的 glyph.path ).
# 外框運算: 描邊用 PathKit ( Skia pathops 的 wasm 版, 需先載入 pathkit.js ), 點陣化用 canvas,
# 條紋 / 切片用自寫的帶狀裁切 ( PathKit 的交集遇到與條紋平行的斜筆畫常算錯 ).
#
# 輸出的字型另取名稱 ( maketext-gen-<代碼>, 見 family ): 字型多半是 OFL, 改作不能用原字型的保留名稱, 所以名稱裡不放原字型名.
# 原版權聲明與授權保留在 name 表.

do ->
  PK = null
  pk-ready = null
  # PathKit ( wasm ) 用到時才初始化. lib: pathkit.wasm 所在的目錄
  init = (lib = '/assets/lib/pathkit-wasm/main/') ->
    pk-ready ?:= PathKitInit(locateFile: (f) -> lib + f).then -> PK := lib-obj.PK = it

  # ---- 外框格式轉換 ----

  # opentype.js 的 path commands -> PathKit
  to-pk = (cmds) ->
    p = PK.NewPath!
    for c in cmds
      switch c.type
      | \M => p.moveTo c.x, c.y
      | \L => p.lineTo c.x, c.y
      | \Q => p.quadTo c.x1, c.y1, c.x, c.y
      | \C => p.cubicTo c.x1, c.y1, c.x2, c.y2, c.x, c.y
      | \Z => p.close!
    p

  # PathKit -> commands. 圓角描邊會有 conic ( 有理二次曲線 ), 字型不支援, 以三次曲線近似
  from-pk = (p) ->
    out = []
    cx = cy = 0
    for c in p.toCmds!
      switch c.0
      | PK.MOVE_VERB => out.push {type: \M, x: c.1, y: c.2}; [cx, cy] = [c.1, c.2]
      | PK.LINE_VERB => out.push {type: \L, x: c.1, y: c.2}; [cx, cy] = [c.1, c.2]
      | PK.QUAD_VERB => out.push {type: \Q, x1: c.1, y1: c.2, x: c.3, y: c.4}; [cx, cy] = [c.3, c.4]
      | PK.CUBIC_VERB => out.push {type: \C, x1: c.1, y1: c.2, x2: c.3, y2: c.4, x: c.5, y: c.6}; [cx, cy] = [c.5, c.6]
      | PK.CONIC_VERB =>
        k = 4 * c.5 / (3 * (1 + c.5))
        out.push do
          type: \C, x: c.3, y: c.4
          x1: cx + (c.1 - cx) * k, y1: cy + (c.2 - cy) * k
          x2: c.3 + (c.1 - c.3) * k, y2: c.4 + (c.2 - c.4) * k
        [cx, cy] = [c.3, c.4]
      | PK.CLOSE_VERB => out.push {type: \Z}
    fix-winding out

  # PathKit 運算後的輪廓方向不一定符合 nonzero ( 字型只用 nonzero 填色 ), 依巢狀層數重設方向:
  # 被偶數個輪廓包住的是外框 ( 逆時針, 面積為正 ), 奇數個的是洞 ( 順時針 ). 運算結果的輪廓互不相交, 取一點判斷包含即可
  fix-winding = (cmds) ->
    contours = []
    for c in cmds
      if c.type == \M => contours.push []
      if contours.length => contours[* - 1].push c
    polys = contours.map flatten
    out = []
    for cs, i in contours
      poly = polys[i]
      if poly.length < 3 => continue
      [px, py] = poly.0
      depth = 0
      for q, j in polys when j != i and inside(px, py, q) => depth++
      out ++= if (area(poly) > 0) == (depth % 2 == 0) => cs else reverse cs
    out

  # 輪廓攤平成多邊形 ( 曲線取 8 點, 只用來判斷方向與包含 )
  flatten = (cs) ->
    pts = []
    for c in cs
      [x0, y0] = if pts.length => pts[* - 1] else [0, 0]
      switch c.type
      | \M, \L => pts.push [c.x, c.y]
      | \Q =>
        for k from 1 to 8
          t = k / 8; u = 1 - t
          pts.push [u * u * x0 + 2 * u * t * c.x1 + t * t * c.x, u * u * y0 + 2 * u * t * c.y1 + t * t * c.y]
      | \C =>
        for k from 1 to 8
          t = k / 8; u = 1 - t
          pts.push [u*u*u*x0 + 3*u*u*t*c.x1 + 3*u*t*t*c.x2 + t*t*t*c.x, u*u*u*y0 + 3*u*u*t*c.y1 + 3*u*t*t*c.y2 + t*t*t*c.y]
    pts

  area = (poly) ->
    s = 0
    for [x0, y0], i in poly
      [x1, y1] = poly[(i + 1) % poly.length]
      s += x0 * y1 - x1 * y0
    s / 2

  inside = (x, y, poly) ->
    r = false
    for [x0, y0], i in poly
      [x1, y1] = poly[(i + 1) % poly.length]
      if (y0 > y) != (y1 > y) and x < (x1 - x0) * (y - y0) / (y1 - y0) + x0 => r = !r
    r

  # 反轉一個輪廓 ( M ... Z ) 的方向
  reverse = (cs) ->
    start = cs.0
    segs = cs.slice(1).filter (.type != \Z)
    pts = [[start.x, start.y]] ++ segs.map -> [it.x, it.y]
    last = pts[* - 1]
    # 最後一點沒回到起點時, Z 隱含一條直線, 反轉後要明確畫出
    if last.0 != start.x or last.1 != start.y => segs.push {type: \L, x: start.x, y: start.y}; pts.push [start.x, start.y]
    out = [{type: \M, x: pts[* - 1].0, y: pts[* - 1].1}]
    for k from segs.length - 1 to 0 by -1
      s = segs[k]
      [x, y] = pts[k]
      out.push switch s.type
      | \L => {type: \L, x, y}
      | \Q => {type: \Q, x1: s.x1, y1: s.y1, x, y}
      | \C => {type: \C, x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1, x, y}
    out.push {type: \Z}
    out

  # 用完的 PathKit 物件要釋放 ( wasm 的記憶體 )
  free = (...ps) -> ps.map -> it.delete!

  to-pk-simple = (cmds) -> p = to-pk cmds; p.simplify!; p

  rect = (x0, y0, x1, y1) -> [{type: \M, x: x0, y: y0}, {type: \L, x: x0, y: y1}, {type: \L, x: x1, y: y1}, {type: \L, x: x1, y: y0}, {type: \Z}]
  # 圓: 4 段三次曲線, 順時針 ( 與 rect 同向, 重疊時不會互相挖空 )
  circle = (x, y, r) ->
    k = r * 0.5523
    [
      {type: \M, x: x, y: y + r}
      {type: \C, x1: x + k, y1: y + r, x2: x + r, y2: y + k, x: x + r, y: y}
      {type: \C, x1: x + r, y1: y - k, x2: x + k, y2: y - r, x: x, y: y - r}
      {type: \C, x1: x - k, y1: y - r, x2: x - r, y2: y - k, x: x - r, y: y}
      {type: \C, x1: x - r, y1: y + k, x2: x - k, y2: y + r, x: x, y: y + r}
      {type: \Z}
    ]

  # 多邊形: pts = [[x, y], ...], 依點的順序 ( 同方向的形狀重疊時 nonzero 填色就是聯集, 不必另外合成 )
  poly = (pts) -> [{type: \M, x: pts.0.0, y: pts.0.1}] ++ pts.slice(1).map((-> {type: \L, x: it.0, y: it.1})) ++ [{type: \Z}]
  # 星形: 中心 (x, y), 外徑 r, 內徑 r * inner, n 個角, 轉 rot ( 弧度 ). 方向同 circle / rect ( 順時針 )
  star = (x, y, r, n = 5, inner = 0.45, rot = 0) ->
    poly [0 til n * 2].map (i) ->
      a = rot + Math.PI / 2 - i * Math.PI / n
      k = if i % 2 => r * inner else r
      [x + k * Math.cos(a), y + k * Math.sin(a)]
  bbox = (cmds) ->
    b = [Infinity, Infinity, -Infinity, -Infinity]
    for c in cmds
      for [kx, ky] in [<[x y]>, <[x1 y1]>, <[x2 y2]>] when c[kx]?
        b.0 = Math.min b.0, c[kx]; b.1 = Math.min b.1, c[ky]
        b.2 = Math.max b.2, c[kx]; b.3 = Math.max b.3, c[ky]
    b

  # ---- 路徑合成: 聯集 / 相減 / 交集 / 互斥 ( paper.js ) ----
  # PathKit 的 op 不可靠 ( 常回傳 null 或算錯 ), 合成改用 paper.js ( 直接在曲線上運算, 不先攤平; 同 svgedit 的做法 ).
  # 需要先載入 /assets/lib/paper/main/paper-core.min.js: 用到的效果在效果檔宣告 needs: <[paper]>, 效果頁與工具才會載入
  # kind: unite / subtract ( a 減 b ) / intersect / exclude. a, b: commands ( nonzero ), 回傳 commands
  pp = null
  paper-scope = ->
    if !pp
      pp := new paper.PaperScope!
      pp.setup new pp.Size(1, 1)
    pp
  cmd-d = (c) ->
    switch c.type
    | \M => "M#{c.x} #{c.y}"
    | \L => "L#{c.x} #{c.y}"
    | \Q => "Q#{c.x1} #{c.y1} #{c.x} #{c.y}"
    | \C => "C#{c.x1} #{c.y1} #{c.x2} #{c.y2} #{c.x} #{c.y}"
    | \Z => "Z"
  to-paper = (cmds) ->
    ps = paper-scope!
    new ps.CompoundPath {pathData: cmds.map(cmd-d).join(' '), insert: false, fillRule: \nonzero}
  # paper 的路徑 -> commands: 每段由前一點的 handleOut 與這一點的 handleIn 決定, 兩者都是零就是直線
  from-paper = (item) ->
    out = []
    for p in (if item.children => item.children else [item]) when p.segments and p.segments.length
      segs = p.segments
      out.push {type: \M, x: segs.0.point.x, y: segs.0.point.y}
      n = if p.closed => segs.length else segs.length - 1
      for i from 1 to n
        [a, b] = [segs[i - 1], segs[i % segs.length]]
        if a.handleOut.isZero! and b.handleIn.isZero! => out.push {type: \L, x: b.point.x, y: b.point.y}
        else out.push do
          type: \C, x: b.point.x, y: b.point.y
          x1: a.point.x + a.handleOut.x, y1: a.point.y + a.handleOut.y
          x2: b.point.x + b.handleIn.x, y2: b.point.y + b.handleIn.y
      if p.closed => out.push {type: \Z}
    fix-winding out
  # ---- 運算結果的檢查 ----
  # paper 0.12 的布林運算偶爾算錯 ( 例: Roboto 的 E 減去內側環帶得到空的; 換一種做法又會讓 Lobster 的 H 不見 ),
  # 所以每次運算都準備幾種做法, 各自畫成小點陣 ( 128 x 128 ), 跟 canvas 依填色規則畫出的「正確答案」比對, 用最接近的.
  # 都差太多時用保守的結果 ( 例: 合併重疊時退回原字形 )
  MN = 128
  NB = [-MN - 1, -MN, -MN + 1, -1, 1, MN - 1, MN, MN + 1]
  mcanvas = mctx = null
  # 把一組 commands 依 nonzero 畫進 bb ( 外框範圍 ) 對應的 MN x MN 格子, op: canvas 的合成方式 ( 預設疊上去 )
  draw-mask = (list, bb) ->
    if !mcanvas
      mcanvas := document.createElement \canvas
      mcanvas.width = mcanvas.height = MN
      mctx := mcanvas.getContext \2d, {willReadFrequently: true}
    mctx.globalCompositeOperation = \source-over
    mctx.clearRect 0, 0, MN, MN
    s = (MN - 2) / Math.max(bb.2 - bb.0, bb.3 - bb.1, 1)
    for [cmds, op] in list
      p = new Path2D!
      for c in cmds
        switch c.type
        | \M => p.moveTo 1 + (c.x - bb.0) * s, 1 + (bb.3 - c.y) * s
        | \L => p.lineTo 1 + (c.x - bb.0) * s, 1 + (bb.3 - c.y) * s
        | \Q => p.quadraticCurveTo 1 + (c.x1 - bb.0) * s, 1 + (bb.3 - c.y1) * s, 1 + (c.x - bb.0) * s, 1 + (bb.3 - c.y) * s
        | \C => p.bezierCurveTo 1 + (c.x1 - bb.0) * s, 1 + (bb.3 - c.y1) * s, 1 + (c.x2 - bb.0) * s, 1 + (bb.3 - c.y2) * s, 1 + (c.x - bb.0) * s, 1 + (bb.3 - c.y) * s
        | \Z => p.closePath!
      mctx.globalCompositeOperation = op or \source-over
      mctx.fillStyle = \#000
      mctx.fill p, \nonzero
    d = mctx.getImageData(0, 0, MN, MN).data
    m = new Uint8Array MN * MN
    for k from 0 til MN * MN => m[k] = if d[k * 4 + 3] > 127 => 1 else 0
    m
  # 兩個點陣的差異 ( 不同的格數 / 正確答案的格數 ). 邊緣的格子不算: 正確答案是合成出來的 ( 畫 a 再擦掉 b ), 邊緣反鋸齒的
  # 透明度跟直接填結果不同, 會差一格; 細長的結果 ( 例: 內線 ) 面積小、邊緣長, 算進去就全部超過門檻.
  # 只算正確答案周圍 3 x 3 都相同的格子 ( 真的算錯時, 缺掉或多出的是整塊, 一定有內部的格子 ).
  # 但很細的結果 ( 1 ~ 2 格寬 ) 沒有內部的格子, 整個不見也比不出來: 另外比總格數, 差超過 25% 就算錯
  mask-diff = (m, ref) ->
    [n, t, c] = [0, 0, 0]
    for y from 1 til MN - 1
      for x from 1 til MN - 1
        k = y * MN + x
        if m[k] => c++
        if ref[k] => t++
        if m[k] == ref[k] => continue
        v = ref[k]
        if NB.every((-> ref[k + it] == v)) => n++
    if Math.abs(c - t) > t * 0.25 + 4 => return 1
    n / Math.max(t, 1)
  bb-of = (...list) ->
    b = [Infinity, Infinity, -Infinity, -Infinity]
    for cmds in list
      q = bbox cmds
      b = [Math.min(b.0, q.0), Math.min(b.1, q.1), Math.max(b.2, q.2), Math.max(b.3, q.3)]
    b
  # 依序試各個做法 ( 函式, 回傳 commands ), 差異在 2% 內就用, 否則用差異最小的; fallback: 都超過 tol 時改用它
  # 統計 ( 給 tool/maketext/check-font-maker.ls 看 ): retry 第一個做法不對換了別的, inexact 都不夠準用了最接近的, fallback 用了保底
  # kinds: 各種運算 ( unite / subtract / clean ... ) 分別用了保底的次數
  stats = {ops: 0, retry: 0, inexact: 0, fallback: 0, kinds: {}}
  pick-best = (ref, bb, tries, fallback, tol = 0.02, kind = \op) ->
    stats.ops++
    best = null
    for f, i in tries
      r = try f! catch e then null
      if !r => continue
      d = mask-diff draw-mask([[r]], bb), ref
      if d <= tol
        if i => stats.retry++
        return r
      if !best or d < best.d => best = {r, d}
    if fallback and (!best or best.d > tol * 5) =>
      stats.fallback++
      stats.kinds[kind] = (stats.kinds[kind] or 0) + 1
      return fallback!
    stats.inexact++
    if best => best.r else []

  # kind: unite / subtract ( a 減 b ) / intersect / exclude. 正確答案以 canvas 的合成方式畫:
  # 聯集 = 兩個都畫, 相減 = 畫 a 再擦掉 b ( destination-out ), 交集 = destination-in, 互斥 = xor
  OPS = unite: \source-over, subtract: \destination-out, intersect: \destination-in, exclude: \xor
  bool = (kind, a, b) ->
    if !a.length => return if kind in <[unite exclude]> => b else []
    if !b.length => return if kind == \intersect => [] else a
    bb = bb-of a, b
    ref = draw-mask [[a], [b, OPS[kind]]], bb
    pa = -> to-paper a
    pb = -> to-paper b
    # paper 出錯多半是兩個形狀有剛好重合的點或邊: b 偏移極小的距離 ( 0.01 單位 ) 再算一次
    pb2 = -> to-paper translate(b, 0.013, 0.007)
    tries = [
      -> from-paper pa![kind](pb!, {insert: false})
      -> from-paper pa![kind](pb2!, {insert: false})
    ]
    # PathKit ( Skia ) 的布林運算也當一種做法: 單獨用不可靠, 但跟 paper 錯的地方不同, 經過點陣比對就能互補
    pk-op = PK.PathOp[{unite: \UNION, subtract: \DIFFERENCE, intersect: \INTERSECT, exclude: \XOR}[kind]]
    tries.push ->
      [x, y] = [to-pk(a), to-pk(b)]
      try
        if !x.op(y, pk-op) => return null
        x.simplify!
        from-pk x
      finally free x, y
    if kind == \subtract => tries = [
      -> (x = pa!; from-paper x.exclude(x.intersect(pb!, {insert: false}), {insert: false}))
      -> (x = pa!; from-paper x.intersect(x.exclude(pb!, {insert: false}), {insert: false}))
      -> (x = pa!; from-paper x.exclude(x.intersect(pb2!, {insert: false}), {insert: false}))
    ] ++ tries
    # 保底: 聯集是兩組外框直接串起來 ( 方向一致, nonzero 填色就是聯集, 只是重疊處沒有合併 ); 相減保留 a ( 少了效果, 但不會畫錯 )
    fallback = switch kind
    | \unite => -> a ++ b
    | \subtract => -> a
    | otherwise => null
    pick-best ref, bb, tries, fallback, 0.02, kind
  # 合併一個字形裡互相重疊的輪廓 ( 例: 連筆手寫體的字母之間, & 的筆畫交叉 ), 描邊前先做, 不然重疊處會多出線.
  # 保底是原字形 ( 不合併, 至少填色正確 )
  clean = (cmds) ->
    if !cmds.length => return cmds
    bb = bb-of cmds
    ref = draw-mask [[cmds]], bb
    empty = -> new (paper-scope!).CompoundPath({insert: false})
    pick-best ref, bb, [
      -> from-paper to-paper(cmds).unite(empty!, {insert: false})
      -> (r = to-paper(cmds); r.resolveCrossings!; r.reorient(true, true); from-paper r.unite(empty!, {insert: false}))
      -> (r = to-paper(cmds); from-paper r.unite(to-paper(cmds), {insert: false}))
      -> (x = to-pk-simple cmds; try from-pk x finally free x)
    ], (-> cmds), 0.02, \clean
  # 多個形狀的聯集 ( 例: 互相重疊的圓點合成一個外框 )
  unite-all = (list) ->
    list = list.filter (.length)
    if !list.length => return []
    list.slice(1).reduce ((r, x) -> bool \unite, r, x), list.0

  # ---- 外框的形態運算 ( 描邊用 PathKit, 合成用 paper.js: 用到的效果要宣告 needs: <[paper]> ) ----
  # 描邊: 沿外框畫寬 w 的線, 回傳線本身的外框 ( 外框兩側各 w / 2 ). round: 圓角接頭與端點
  stroke = (cmds, w, round = true) ->
    if !cmds.length or w <= 0 => return []
    a = to-pk-simple cmds
    j = if round => PK.StrokeJoin.ROUND else PK.StrokeJoin.MITER
    c = if round => PK.StrokeCap.ROUND else PK.StrokeCap.BUTT
    a.stroke {width: w, join: j, cap: c}
    a.simplify!
    ret = from-pk a
    free a
    ret
  translate = (cmds, dx, dy) ->
    cmds.map (c) ->
      r = {} <<< c
      for [kx, ky] in [<[x y]>, <[x1 y1]>, <[x2 y2]>] when c[kx]? => r[kx] = c[kx] + dx; r[ky] = c[ky] + dy
      r
  # 外擴 / 內縮 d ( 字型單位 ): 原字形加上 / 減去寬 2d 的描邊
  dilate = (cmds, d, round) -> if d > 0 => bool \unite, cmds, stroke(cmds, 2 * d, round) else cmds
  erode = (cmds, d, round) -> if d > 0 => bool \subtract, cmds, stroke(cmds, 2 * d, round) else cmds
  # 離外框距離 d0 到 d1 的環帶 ( 外框內外兩側都有 ): 寬 2 d1 的描邊減去寬 2 d0 的描邊
  # 相減失敗時 ( 用了保底 ) 回傳空的: 保底是整條外圈, 拿去挖字會把細的字整個挖空
  ring = (cmds, d0, d1, round) ->
    outer = stroke cmds, 2 * d1, round
    if d0 <= 0 => return outer
    f0 = stats.fallback
    r = bool \subtract, outer, stroke(cmds, 2 * d0, round)
    if stats.fallback > f0 => [] else r

  # ---- 帶狀裁切 ( 條紋 / 切片 ) ----
  # 外框攤平成多邊形 ( 每段不超過 step ), 各輪廓分別以兩個半平面 ( Sutherland-Hodgman ) 裁切.
  # 輪廓方向保留, 洞仍是洞; 凹形被切開時會有零寬度的連接邊, 面積為零, 填色不受影響.
  # 不用 PathKit 的交集: 它內含的 Skia 較舊, 遇到與條紋平行的斜筆畫常算錯
  to-polys = (cmds, step) ->
    polys = []
    cur = null
    for c in cmds
      switch c.type
      | \M => polys.push(cur := [[c.x, c.y]])
      | \L => cur.push [c.x, c.y]
      | \Q, \C =>
        [x0, y0] = cur[* - 1]
        len = Math.hypot(c.x1 - x0, c.y1 - y0) + (if c.type == \C => Math.hypot(c.x2 - c.x1, c.y2 - c.y1) + Math.hypot(c.x - c.x2, c.y - c.y2) else Math.hypot(c.x - c.x1, c.y - c.y1))
        n = Math.max 2, Math.ceil(len / step)
        for k from 1 to n
          t = k / n; u = 1 - t
          cur.push if c.type == \Q
            [u * u * x0 + 2 * u * t * c.x1 + t * t * c.x, u * u * y0 + 2 * u * t * c.y1 + t * t * c.y]
          else
            [u*u*u*x0 + 3*u*u*t*c.x1 + 3*u*t*t*c.x2 + t*t*t*c.x, u*u*u*y0 + 3*u*u*t*c.y1 + 3*u*t*t*c.y2 + t*t*t*c.y]
    polys.filter (.length > 2)

  # 保留 f(p) >= 0 的部分
  clip-half = (poly, f) ->
    out = []
    for cur, i in poly
      prev = poly[(i + poly.length - 1) % poly.length]
      [fc, fp] = [f(cur), f(prev)]
      if fc >= 0
        if fp < 0 => out.push lerp(prev, cur, fp / (fp - fc))
        out.push cur
      else if fp >= 0 => out.push lerp(prev, cur, fp / (fp - fc))
    out
  lerp = (a, b, t) -> [a.0 + (b.0 - a.0) * t, a.1 + (b.1 - a.1) * t]

  # 取 lo <= n · p <= hi 的部分, 回傳 commands
  clip-band = (polys, n, lo, hi) ->
    out = []
    for poly in polys
      q = clip-half poly, (p) -> p.0 * n.0 + p.1 * n.1 - lo
      q = clip-half q, (p) -> hi - p.0 * n.0 - p.1 * n.1
      if q.length < 3 => continue
      out.push {type: \M, x: q.0.0, y: q.0.1}
      for i from 1 til q.length => out.push {type: \L, x: q[i].0, y: q[i].1}
      out.push {type: \Z}
    out

  # ---- 點陣化: 每格的覆蓋率 ----

  SS = 4  # 每格取樣 SS x SS
  # canvas 用到時才建立 ( 這支程式也在 node 裡載入, 只讀效果的資料, 見 tool/maketext/build-font-maker.ls )
  canvas = ctx = null
  # 回傳 {cells: [[col, row, coverage]], cell}. 格線以原點對齊 ( row 向上 )
  # 動畫每格都會重算, 覆蓋率只跟字形與格子大小有關, 快取起來. 以外框 ( commands 陣列 ) 為 key,
  # 同一頁面同時有不同字型 ( 效果頁的範例 ) 也不會混到; 字型不用了自然釋放
  cov-cache = new WeakMap
  coverage = (cmds, cell) ->
    if !(m = cov-cache.get cmds) => cov-cache.set cmds, (m = {})
    m[cell] ?= coverage-raw cmds, cell
  # 依覆蓋率決定格子要不要畫的門檻. 筆畫比格子細的字 ( 細體 / 細的斜體 ) 每格覆蓋率都低, 固定門檻會整個字不見,
  # 所以門檻不超過這個字覆蓋率前 5% 的 0.6 倍 ( 粗的字前 5% 是 1, 門檻不變 )
  cut-of = (cells, cut) ->
    if !cells.length => return cut
    vs = cells.map((.2)).sort (a, b) -> b - a
    Math.min cut, vs[Math.floor(vs.length * 0.05)] * 0.6
  coverage-raw = (cmds, cell) ->
    [x0, y0, x1, y1] = bbox cmds
    if !isFinite(x0) => return []
    c0 = Math.floor(x0 / cell); c1 = Math.ceil(x1 / cell)
    r0 = Math.floor(y0 / cell); r1 = Math.ceil(y1 / cell)
    cols = c1 - c0; rows = r1 - r0
    if !canvas
      canvas := document.createElement \canvas
      ctx := canvas.getContext \2d, {willReadFrequently: true}
    canvas.width = cols * SS; canvas.height = rows * SS
    s = SS / cell
    tx = (x) -> (x - c0 * cell) * s
    ty = (y) -> (r1 * cell - y) * s
    p = new Path2D!
    for c in cmds
      switch c.type
      | \M => p.moveTo tx(c.x), ty(c.y)
      | \L => p.lineTo tx(c.x), ty(c.y)
      | \Q => p.quadraticCurveTo tx(c.x1), ty(c.y1), tx(c.x), ty(c.y)
      | \C => p.bezierCurveTo tx(c.x1), ty(c.y1), tx(c.x2), ty(c.y2), tx(c.x), ty(c.y)
      | \Z => p.closePath!
    ctx.clearRect 0, 0, canvas.width, canvas.height
    ctx.fillStyle = \#000
    ctx.fill p, \nonzero
    data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    ret = []
    for r from 0 til rows
      for c from 0 til cols
        sum = 0
        for j from 0 til SS
          for i from 0 til SS => sum += data[((r * SS + j) * canvas.width + c * SS + i) * 4 + 3]
        if sum => ret.push [c0 + c, r1 - r - 1, sum / (SS * SS * 255)]
    ret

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

  # 簡單的種子亂數 ( 每個字固定 )
  rand = (seed) -> -> seed := (seed * 16807) % 2147483647; (seed - 1) / 2147483646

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

  # 線段與曲線先切細 ( 每段不超過 step ), 各段以三次曲線表示後再扭曲控制點, 曲線才彎得起來
  warp = (cmds, f, step) ->
    out = []
    cx = cy = 0
    seg = (P, D, n) ->
      for i from 0 til n
        [t0, t1] = [i / n, (i + 1) / n]
        dt = (t1 - t0) / 3
        [a, b] = [P(t0), P(t1)]
        [da, db] = [D(t0), D(t1)]
        p1 = f(a.0 + da.0 * dt, a.1 + da.1 * dt)
        p2 = f(b.0 - db.0 * dt, b.1 - db.1 * dt)
        e = f(b.0, b.1)
        out.push {type: \C, x1: p1.0, y1: p1.1, x2: p2.0, y2: p2.1, x: e.0, y: e.1}
    for c in cmds
      switch c.type
      | \M =>
        [x, y] = f(c.x, c.y)
        out.push {type: \M, x, y}
      | \L =>
        [x0, y0] = [cx, cy]
        n = Math.max 1, Math.ceil(Math.hypot(c.x - x0, c.y - y0) / step)
        seg ((t) -> [x0 + (c.x - x0) * t, y0 + (c.y - y0) * t]), (-> [c.x - x0, c.y - y0]), n
      | \Q =>
        [x0, y0] = [cx, cy]
        n = Math.max 1, Math.ceil((Math.hypot(c.x1 - x0, c.y1 - y0) + Math.hypot(c.x - c.x1, c.y - c.y1)) / step)
        seg do
          (t) -> u = 1 - t; [u * u * x0 + 2 * u * t * c.x1 + t * t * c.x, u * u * y0 + 2 * u * t * c.y1 + t * t * c.y]
          (t) -> u = 1 - t; [2 * u * (c.x1 - x0) + 2 * t * (c.x - c.x1), 2 * u * (c.y1 - y0) + 2 * t * (c.y - c.y1)]
          n
      | \C =>
        [x0, y0] = [cx, cy]
        n = Math.max 1, Math.ceil((Math.hypot(c.x1 - x0, c.y1 - y0) + Math.hypot(c.x2 - c.x1, c.y2 - c.y1) + Math.hypot(c.x - c.x2, c.y - c.y2)) / step)
        seg do
          (t) -> u = 1 - t; [u*u*u*x0 + 3*u*u*t*c.x1 + 3*u*t*t*c.x2 + t*t*t*c.x, u*u*u*y0 + 3*u*u*t*c.y1 + 3*u*t*t*c.y2 + t*t*t*c.y]
          (t) -> u = 1 - t; [3*u*u*(c.x1 - x0) + 6*u*t*(c.x2 - c.x1) + 3*t*t*(c.x - c.x2), 3*u*u*(c.y1 - y0) + 6*u*t*(c.y2 - c.y1) + 3*t*t*(c.y - c.y2)]
          n
      | \Z => out.push {type: \Z}
      if c.x? => [cx, cy] = [c.x, c.y]
    out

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

  tick = -> new Promise (res) -> setTimeout res, 0

  # 產生字型. opt:
  #   otf: 來源字型 ( opentype.Font ), key / params: 效果與參數
  #   codes: 要放進字型的字碼; 不給就是來源字型裡所有有字碼的字
  #   name: 字型名稱 ( 預設 family 產生 ), source: 來源字型的名稱 ( 寫進說明 ), license: 來源的授權 ( OFL / APACHE2, name 表沒有時用 )
  #   progress: (done, total) -> 每轉換一批呼叫一次
  build = (opt) ->
    {otf, key, params} = opt
    params = params or defaults key
    init!then ->
      list = []
      if opt.codes
        for code in opt.codes
          g = otf.charToGlyph String.fromCodePoint(code)
          if g and (g.index or code == 32) => list.push [code, g]
      else
        seen = {}
        for i from 0 til otf.glyphs.length
          g = otf.glyphs.get i
          for u in (g.unicodes or []) when !seen[u] => seen[u] = 1; list.push [u, g]
      glyphs = [new opentype.Glyph {name: '.notdef', advanceWidth: otf.unitsPerEm / 2, path: new opentype.Path!}]
      i = 0
      # 分批轉換, 中間讓畫面更新 ( 進度 )
      step = ->
        end = Math.min list.length, i + 40
        while i < end
          [code, g] = list[i++]
          glyphs.push glyph(g, code, otf.unitsPerEm, key, params)
        if opt.progress => opt.progress i, list.length
        if i < list.length => tick!then step else Promise.resolve!
      step!then ->
        names = otf.names or {}
        en = (k) -> (names[k] or {}).en or ''
        lic = opt.license or ''
        source = opt.source or en(\fontFamily)
        new opentype.Font do
          familyName: opt.name or family({source, key, params, codes: opt.codes})
          styleName: 'Regular'
          unitsPerEm: otf.unitsPerEm
          ascender: otf.ascender
          descender: otf.descender
          designer: en(\designer)
          copyright: (en(\copyright) + "\nModified with maketext.io Font Maker ( #{effects[key].name} ).").trim!
          description: "Generated by maketext.io Font Maker from #{source}, effect: #{effects[key].name} ( #{describe key, params} ). The name is derived from these settings: the same settings always make the same font, so please keep the name."
          license: en(\license) or (if lic == \OFL => 'SIL Open Font License 1.1' else if lic == \APACHE2 => 'Apache License 2.0' else lic)
          licenseURL: en(\licenseURL) or (if lic == \OFL => 'https://openfontlicense.org' else if lic == \APACHE2 => 'https://www.apache.org/licenses/LICENSE-2.0' else '')
          version: 'Version 1.000'
          glyphs: glyphs

  # 換字型時清掉點陣化的快取
  reset = -> cov-cache := new WeakMap

  lib-obj = {PK, to-pk, from-pk, fix-winding, flatten, area, inside, reverse, free, to-pk-simple, rect, circle, poly, star, bbox, to-polys, clip-half, clip-band, lerp, coverage, cut-of, rand, warp, TAU, bool, unite-all, to-paper, from-paper, clean, stroke, translate, dilate, erode, ring}
  window.font-maker = {init, effects, register, stats, defaults, weight, ratio, adapt, glyph, family, describe, build, reset, lib: lib-obj, PHASE, TAU}
