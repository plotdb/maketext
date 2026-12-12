# Font Maker 效果: Soft Round ( 圓角軟糖 ). 頁面 /font-maker/soft-round/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {stats, lib: L} = font-maker
  {area, clean, coverage, dilate, erode, inside, to-polys} = L
  # 字的筆畫粗細 ( 字型單位 ): 2 × 面積 / 周長 ( 同 core.ls 的 weight, 只看這個字 )
  stroke-w = (cmds, step) ->
    polys = to-polys cmds, step
    [a, per] = [0, 0]
    for p, i in polys
      depth = polys.filter((q, j) -> j != i and inside(p.0.0, p.0.1, q)).length
      a += (if depth % 2 => -1 else 1) * Math.abs(area p)
      for q, k in p => per += Math.hypot(p[(k + 1) % p.length].0 - q.0, p[(k + 1) % p.length].1 - q.1)
    if per > 0 => 2 * a / per else 0
  # 運算後有沒有弄丟字的一部分 ( 例: 高對比襯線字的細線 ): 兩者點陣化 ( 每格 cell ), 原字有墨的格子
  # 在 reach 距離內都要找得到結果的墨; 圓角只削掉角落 ( 離圓弧不到 0.41 r ), 弄丟的筆畫離剩下的部分遠.
  # 尖角 ( 例: A 的頂端 ) 內縮後離得也遠, 但只有幾格: 找不到的格子超過 1% 才算弄丟
  lost = (src, res, reach, cell) ->
    a = coverage src, cell
    b = {}
    for [c, r, v] in coverage(res, cell) when v > 0.3 => b["#c,#r"] = 1
    n = Math.ceil reach / cell
    [miss, ink] = [0, 0]
    for [c, r, v] in a when v > 0.6
      ink++
      ok = false
      for i from c - n to c + n
        for j from r - n to r + n when b["#i,#j"] and (i - c) ** 2 + (j - r) ** 2 <= n * n => ok = true; break
        if ok => break
      if !ok => miss++
    miss > Math.max(3, ink * 0.01)
  # 運算有沒有用到保底 ( 例: erode 的保底是原字形, 再外擴就變粗了 )
  safe = (f) ->
    f0 = stats.fallback
    r = f!
    if stats.fallback > f0 => null else r
  # 輪廓數
  count = (cmds) -> cmds.filter((.type == \M)).length
  # 字的拓樸: [外框數, 洞數] ( 洞依被幾個輪廓包住判斷 ). 太小的輪廓 ( 運算的碎屑 ) 不算.
  # 內縮把筆畫切斷 ( 例: 小的字腔旁邊的細處, 筆畫交會的墨阱 ) 時外框數或洞數會變, 只看面積看不出來
  topo = (cmds, upm) ->
    polys = to-polys(cmds, upm / 50).filter -> Math.abs(area it) > (upm * 0.004) ** 2
    r = [0, 0]
    for p, i in polys
      depth = polys.filter((q, j) -> j != i and inside(p.0.0, p.0.1, q)).length
      r[depth % 2]++
    r
  font-maker.register do
    key: \soft
    version: 1
    needs: <[paper]>
    slug: 'soft-round'
    name: 'Soft Round'
    zh: '圓角軟糖'
    font: {name: 'Archivo Black', weight: '400'}
    desc: 'Rounds off every corner of every letter for a soft, friendly look, while keeping the weight of the strokes.'
    features: [
      'Sharp corners, serifs and stroke ends turn round, like soft candy or rounded signage lettering.'
      'Outer corners sets how round the corners sticking out of the letter become.'
      'Inner corners rounds the corners pointing into the letter too, filling the sharp joints where strokes meet.'
      'Stroke weight stays the same, so the font keeps its spacing and readability; corners on thin strokes round as much as the stroke allows.'
    ]
    how: 'For outer corners, the letter is first shrunk and then grown back by the same radius ( morphological opening ): growing with a round stroke turns every corner into an arc. For inner corners the order is reversed ( closing ). Each step is a stroke along the outline ( PathKit ) merged with or subtracted from the letter by a path boolean ( paper.js ). If shrinking would remove thin parts of a letter, the radius is reduced for that letter.'
    samples: [
      {font: 'Archivo Black', weight: '400', text: 'SOFT', caption: 'Archivo Black, default settings'}
      {font: 'Playfair Display', weight: '700', text: 'Candy', params: {outer: 15, inner: 20}, caption: 'Playfair Display Bold, serifs rounded'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '圓角軟糖', params: {outer: 20, inner: 15}, caption: 'jf Open Huninn, rounder'}
    ]
    params:
      outer: {name: 'Outer corners', min: 0, max: 80, step: 1, value: 50, unit: '‰', adapt: 1}
      inner: {name: 'Inner corners', min: 0, max: 80, step: 1, value: 25, unit: '‰', adapt: 1}
    # 外角: 先內縮再外擴 r ( opening ). r 不超過這個字筆畫粗細的 0.4 倍 ( 再大就整筆吃掉 );
    # 細的部分被切斷 ( 拓樸變了, 見 topo ) 或吃掉 ( 例: 襯線字的細線 ) 時半徑減半再試, 半徑小於 10‰ 就不圓外角 ( 看不出來, 細字的內縮也常算錯 ).
    # 內角: 先外擴再內縮 ( closing ), 只會填進角落, 不會讓字不見; 但窄的空隙 ( 例: 中文字筆畫之間 ) 也會被填滿:
    # 輪廓數變少 ( 洞被填掉或筆畫黏在一起 ) 就半徑減半再試, 圓內角不會改變輪廓數
    run: (cmds, {upm, p}) ->
      c = clean cmds
      if !c.length => return c
      cell = upm / 100
      out = c
      r = Math.min upm * p.outer / 1000, 0.4 * stroke-w(c, upm / 100)
      t0 = topo(c, upm) + ''
      while r >= upm / 100
        e = safe(-> erode c, r)
        if e and e.length and (o = safe -> dilate e, r) and o.length and topo(o, upm) + '' == t0 and !lost(c, o, 0.6 * r + 1.5 * cell, cell) => out = o; break
        r = r / 2
      ri = upm * p.inner / 1000
      n0 = count out
      while ri >= upm / 100
        d = safe -> dilate out, ri
        if d and (e = safe(-> erode d, ri)) and e.length and count(e) >= n0 => out = e; break
        ri = ri / 2
      out
