# Font Maker 效果: Brick Wall ( 磚牆 ). 頁面 /font-maker/brick-wall/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {to-polys, clip-half, area} = L
  # 多邊形 -> commands
  to-cmds = (q) ->
    [{type: \M, x: q.0.0, y: q.0.1}] ++ q.slice(1).map((-> {type: \L, x: it.0, y: it.1})) ++ [{type: \Z}]
  font-maker.register do
    key: \brick
    version: 1
    slug: 'brick-wall'
    name: 'Brick Wall'
    zh: '磚牆'
    font: {name: 'Alfa Slab One', weight: '400'}
    desc: 'Cuts every letter into rows of bricks with mortar lines between them, as if the letters were built from a brick wall.'
    features: [
      'Letters are cut into bricks laid in running bond, every other row shifted by half a brick, like a real wall.'
      'Brick height and Brick length set the size of the bricks.'
      'Mortar sets the width of the gaps between the bricks.'
      'The bricks are laid on one wall shared by all letters, so the rows line up across a whole word.'
    ]
    how: 'The outline of each glyph is turned into polygons and cut into horizontal rows. Each row is cut again into bricks, with every other row shifted by half a brick length. The mortar gap is left out on every side of a brick, and tiny slivers at the edges of the letter are dropped.'
    samples: [
      {font: 'Alfa Slab One', weight: '400', text: 'Brick', caption: 'Alfa Slab One, default settings'}
      {font: 'Anton', weight: '400', text: 'WALL', params: {height: 50, length: 140, gap: 12}, caption: 'Anton, small bricks'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '磚牆', params: {height: 60, length: 150}, caption: 'jf Open Huninn, bricks 60‰ tall'}
    ]
    params:
      height: {name: 'Brick height', min: 30, max: 200, step: 1, value: 80, unit: '‰', adapt: 0.5}
      length: {name: 'Brick length', min: 60, max: 400, step: 1, value: 200, unit: '‰', adapt: 0.5}
      gap: {name: 'Mortar', min: 4, max: 60, step: 1, value: 16, unit: '‰', adapt: 1}
      min: {name: 'Drop slivers', min: 0, max: 50, step: 1, value: 20, unit: '%'}
    # 磚牆以原點對齊 ( 所有字共用同一面牆 ). 每塊磚是 [x0 + g / 2, x1 - g / 2] × [y0 + g / 2, y1 - g / 2] 與字形的交集,
    # 交集面積 ( 各輪廓帶正負號相加, 洞會扣掉 ) 小於 ( 磚高 ) 平方 min% 的碎片不畫
    run: (cmds, {upm, p}) ->
      bh = upm * p.height / 1000
      bl = upm * p.length / 1000
      g = Math.min(upm * p.gap / 1000, bh * 0.6) / 2
      polys = to-polys cmds, upm / 150
      if !polys.length => return []
      [y-lo, y-hi, x-lo, x-hi] = [Infinity, -Infinity, Infinity, -Infinity]
      for q in polys
        for [x, y] in q => x-lo = Math.min(x-lo, x); x-hi = Math.max(x-hi, x); y-lo = Math.min(y-lo, y); y-hi = Math.max(y-hi, y)
      # 碎片的門檻以磚高的正方形為準 ( 不用整塊磚: 細的直筆畫在一塊磚裡只剩窄窄一條, 會整條被丟掉 )
      full = (bh - 2 * g) * (bh - 2 * g)
      out = []
      for j from Math.floor(y-lo / bh) to Math.floor(y-hi / bh)
        [ya, yb] = [j * bh + g, (j + 1) * bh - g]
        row = []
        for q in polys
          q = clip-half q, (-> it.1 - ya)
          q = clip-half q, (-> yb - it.1)
          if q.length > 2 => row.push q
        if !row.length => continue
        o = if j .&. 1 => bl / 2 else 0
        for i from Math.floor((x-lo - o) / bl) to Math.floor((x-hi - o) / bl)
          [xa, xb] = [i * bl + o + g, (i + 1) * bl + o - g]
          parts = []
          for q in row
            q = clip-half q, (-> it.0 - xa)
            q = clip-half q, (-> xb - it.0)
            if q.length > 2 => parts.push q
          if !parts.length => continue
          s = Math.abs parts.reduce(((a, q) -> a + area(q)), 0)
          if s < full * p.min / 100 => continue
          for q in parts => out.push ...to-cmds(q)
      out
