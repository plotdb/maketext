# Font Maker 效果: Skinny ( 瘦身細字 ). 頁面 /font-maker/skinny/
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
    key: \slim
    version: 1
    needs: <[paper]>
    slug: 'skinny'
    name: 'Skinny'
    zh: '瘦身細字'
    font: {name: 'Titan One', weight: '400'}
    desc: 'Makes every letter thinner by shaving the same amount off each side of the strokes, optionally with rounded stroke ends.'
    features: [
      'Turns a heavy font into a lighter version of itself, keeping the letter shapes, size and spacing.'
      'Thinning sets how much is shaved off each side of every stroke.'
      'Round ends softens stroke ends and corners, for a light, rounded monoline feel.'
      'Thin parts are never shaved away: if a letter would lose a stroke, it is thinned less, so every letter stays readable.'
    ]
    how: 'The outline is stroked with a line twice the thinning amount ( PathKit ) and the stroke is subtracted from the letter with a path boolean ( paper.js ), moving every edge inward. For round ends, the letter is shrunk a little more and grown back with a round stroke. The program then checks the result against the original letter on a fine grid: if part of a stroke went missing, it tries again with less thinning.'
    samples: [
      {font: 'Titan One', weight: '400', text: 'Skinny', caption: 'Titan One, default settings'}
      {font: 'Anton', weight: '400', text: 'LIGHT', params: {thin: 30, round: 20}, caption: 'Anton, thinner with round ends'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '瘦身字', params: {thin: 15}, caption: 'jf Open Huninn, thinning 15‰'}
    ]
    params:
      thin: {name: 'Thinning', min: 2, max: 80, step: 1, value: 40, unit: '‰', adapt: 1}
      round: {name: 'Round ends', min: 0, max: 60, step: 1, value: 0, unit: '‰', adapt: 1}
    # 內縮 thin + round 再外擴 round ( 圓角 ). 內縮量不超過這個字筆畫粗細 w 的 0.38 倍, 剩下的筆畫也至少要有 12‰ ( 不然細字會斷成一截一截 ).
    # 檢查: 拓樸不變 ( 筆畫沒被切斷, 見 topo ), 原字的每一處離結果都不遠 ( 見 lost ), 有筆畫被切斷或吃掉 ( 例: 襯線字的細線 ) 就內縮量打六折再試 ( 最多 5 次 ), 都不行就保留原字
    run: (cmds, {upm, p}) ->
      c = clean cmds
      if !c.length => return c
      cell = upm / 100
      [t, r] = [upm * p.thin / 1000, upm * p.round / 1000]
      w = stroke-w c, upm / 100
      k = Math.min 1, Math.max(0, Math.min(0.38 * w, (w - upm * 0.012) / 2)) / (t + r)
      if k <= 0 => return c
      [t, r] = [t * k, r * k]
      t0 = topo(c, upm) + ''
      for i from 0 til 5
        e = safe(-> erode c, t + r)
        if e and e.length
          o = if r > 0 => safe(-> dilate e, r) else e
          if o and o.length and topo(o, upm) + '' == t0 and !lost(c, o, 1.5 * (t + r) + 1.5 * cell, cell) => return o
        [t, r] = [t * 0.6, r * 0.6]
      c
