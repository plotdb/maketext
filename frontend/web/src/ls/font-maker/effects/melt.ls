# Font Maker 效果: Drip Melt ( 融化滴落 ). 頁面 /font-maker/drip-melt/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {fix-winding, to-polys, flatten, area, reverse, bbox, rand} = L
  # 垂直線 x 穿過字形的區段 ( nonzero ): 回傳 [[下緣, 上緣], ...] 由下往上. polys: 攤平的輪廓
  spans = (polys, x) ->
    hits = []
    for poly in polys
      for a, i in poly
        b = poly[(i + 1) % poly.length]
        if (a.0 > x) == (b.0 > x) => continue
        t = (x - a.0) / (b.0 - a.0)
        hits.push [a.1 + (b.1 - a.1) * t, if b.0 > a.0 => 1 else -1]
    hits.sort (p, q) -> p.0 - q.0
    out = []
    w = 0
    for [y, d] in hits
      w0 = w; w += d
      if !w0 and w => out.push [y, null]
      else if w0 and !w and out.length => out[* - 1].1 = y
    out.filter (.1?)
  # 在 x 處、高度 y 附近的下緣 ( 同一段筆畫 ): 找包含 y + e 的區段, 沒有則 null
  edge-at = (polys, x, y, e) ->
    for [lo, hi] in spans(polys, x) when lo <= y + e and hi >= y + e => return lo
    null
  font-maker.register do
    key: \melt
    version: 1
    slug: 'drip-melt'
    name: 'Drip Melt'
    zh: '融化滴落'
    font: {name: 'Titan One', weight: '400'}
    desc: 'Adds rounded drips hanging from the bottom edges of every letter, like melting paint, wax or slime.'
    features: [
      'Drips of different lengths hang from the bottoms of the letters, a fun look for Halloween, ice cream, slime and paint themes.'
      'Amount sets how many places drip, Length how far the drips run down.'
      'Width sets how thick the drips are; each drip ends in a round drop and widens smoothly where it leaves the letter.'
      'The drips are random but seeded by the character, so the same letter always melts the same way.'
    ]
    how: 'For a row of vertical lines across each glyph, the outline is intersected with the line to find where the letter has a bottom edge and how much empty space is below it. At randomly chosen edges a drip is added: a rounded shape that flares out where it meets the letter, runs straight down and ends in a round drop. Drips inside a counter stop before they reach the stroke below. The drips wind the same way as the letter, so they merge with it when filled.'
    samples: [
      {font: 'Titan One', weight: '400', text: 'Melt', caption: 'Titan One, default settings'}
      {font: 'Creepster', weight: '400', text: 'SLIME', params: {amount: 70, length: 300}, caption: 'Creepster, more and longer drips'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '融化', params: {width: 60}, caption: 'jf Open Huninn, thinner drips'}
    ]
    params:
      amount: {name: 'Amount', min: 0, max: 100, step: 1, value: 50, unit: '%'}
      length: {name: 'Length', min: 50, max: 500, step: 10, value: 260, unit: '‰'}
      width: {name: 'Width', min: 20, max: 150, step: 1, value: 95, unit: '‰', adapt: 0.5}
      seed: {name: 'Seed', min: 0, max: 100, step: 1, value: 0}
    run: (cmds, {upm, code, p}) ->
      base = fix-winding cmds
      [x0, y0, x1, y1] = bbox base
      if !isFinite(x0) or !p.amount => return base
      polys = to-polys base, upm / 60
      rnd = rand(code * 7919 + p.seed * 104729 + 17)
      W = upm * p.width / 1000
      Lm = upm * p.length / 1000
      e = upm * 0.004
      drips = []
      # 每隔約 1.3 個滴的寬度取一條垂直線 ( 位置稍微亂跳 ), 各區段的下緣都是候選
      gap = W * 1.3
      n = Math.max 1, Math.floor((x1 - x0) / gap)
      ox = (x1 - x0 - (n - 1) * gap) / 2
      prev = -Infinity
      for i from 0 til n
        x = x0 + ox + i * gap + (rnd! - 0.5) * gap * 0.4
        ss = spans polys, x
        for [lo, hi], j in ss
          r = rnd!; r2 = rnd!; r3 = rnd!
          # 越靠近字的底部越容易滴 ( 基線附近的下緣 ), 字裡面的下緣 ( 例: H 的橫槓 ) 少一點
          pr = p.amount / 100 * (if lo < y0 + (y1 - y0) * 0.2 => 1 else 0.45)
          if r > pr => continue
          # 筆畫要夠厚才接得住滴, 太薄 ( 細體的橫線 ) 跳過
          if hi - lo < W * 0.35 => continue
          w = W * (0.65 + 0.5 * r2)
          # 下方的空間: 下一個區段的上緣 ( 字裡的洞 ) 或無限
          room = if j > 0 => lo - ss[j - 1].1 else Infinity
          # 字裡的小洞 ( a / e / & 的內部 ) 不滴, 看起來像雜點; 大的空間 ( H 的橫槓下方 ) 才滴
          if room < upm * 0.3 => continue
          len = Lm * (0.25 + 0.95 * r3 * r3)
          len = Math.min len, room - w * 0.9
          if len < w * 0.6 => continue
          # 太靠近前一個滴就跳過 ( 兩個滴黏在一起不好看 )
          if Math.abs(x - prev) < w * 0.9 and lo < y0 + (y1 - y0) * 0.2 => continue
          if lo < y0 + (y1 - y0) * 0.2 => prev = x
          drips.push drip(polys, x, lo, hi, w, len, e)
      out = base
      for d in drips when d => out = out ++ d
      out
  # 一個滴: 上方在字裡面 ( 跟字重疊 ), 左右兩側在下緣處向外展開成圓角, 往下直到底部的圓滴
  # x: 中線, lo / hi: 這條線上字的下緣 / 上緣, w: 寬, len: 從下緣往下的長度
  drip = (polys, x, lo, hi, w, len, e) ->
    h = w / 2
    fl = w * 0.6  # 展開的寬度
    # 兩側展開處的下緣: 字的下緣不一定水平, 在 x ± (h + fl) 處另外找; 找不到 ( 筆畫太窄 ) 就不展開
    yl = edge-at polys, x - h - fl, lo, e * 4
    yr = edge-at polys, x + h + fl, lo, e * 4
    if !yl? or Math.abs(yl - lo) > w => yl = null
    if !yr? or Math.abs(yr - lo) > w => yr = null
    top = lo + Math.min((hi - lo) * 0.5, w)
    bot = lo - len
    # 底部的圓滴比滴身稍大一點
    R = h * 1.12
    cy = bot + R
    cmds = []
    # 從上方中點開始, 逆時針 ( 跟 fix-winding 後的外框同向: 面積為正 )
    cmds.push {type: \M, x: x, y: top}
    if yl?
      cmds.push {type: \L, x: x - h - fl, y: yl + e}
      cmds.push {type: \C, x1: x - h, y1: yl, x2: x - h, y2: yl - fl * 0.6, x: x - h, y: yl - fl}
    else
      cmds.push {type: \L, x: x - h, y: Math.min(top, lo + e)}
    # 滴身往下到圓滴上緣附近, 再以圓弧畫底部的滴
    neck = Math.max(cy, (if yl? then yl - fl else lo) - 0.01)
    if neck > cy => cmds.push {type: \L, x: x - h, y: neck}
    k = 0.5523
    # 滴身左側接到圓滴左側 ( 半徑 R 稍大, 以曲線過渡 )
    cmds.push {type: \C, x1: x - h, y1: cy + R * 0.6, x2: x - R, y2: cy + R * 0.5, x: x - R, y: cy}
    cmds.push {type: \C, x1: x - R, y1: cy - R * k, x2: x - R * k, y2: cy - R, x: x, y: cy - R}
    cmds.push {type: \C, x1: x + R * k, y1: cy - R, x2: x + R, y2: cy - R * k, x: x + R, y: cy}
    cmds.push {type: \C, x1: x + R, y1: cy + R * 0.5, x2: x + h, y2: cy + R * 0.6, x: x + h, y: cy + R * 0.9}
    rneck = Math.max(cy + R * 0.9, (if yr? then yr - fl else lo) - 0.01)
    if yr?
      cmds.push {type: \L, x: x + h, y: Math.max(rneck, yr - fl)}
      cmds.push {type: \C, x1: x + h, y1: yr - fl * 0.6, x2: x + h, y2: yr, x: x + h + fl, y: yr + e}
    else
      cmds.push {type: \L, x: x + h, y: Math.min(top, lo + e)}
    cmds.push {type: \Z}
    if area(flatten cmds) < 0 => reverse cmds else cmds
