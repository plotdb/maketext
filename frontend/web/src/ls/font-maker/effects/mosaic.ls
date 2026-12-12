# Font Maker 效果: Triangle Mosaic ( 三角馬賽克 ). 頁面 /font-maker/triangle-mosaic/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {coverage, cut-of, rand, poly} = L
  # 三角形往內心縮 d ( 各邊往內平移 d ): 以內心為中心縮放 ( r - d ) / r, r 是內切圓半徑.
  # 點的順序維持原樣 ( 呼叫端給順時針 )
  inset = (pts, d) ->
    [a, b, c] = pts
    la = Math.hypot(b.0 - c.0, b.1 - c.1)
    lb = Math.hypot(a.0 - c.0, a.1 - c.1)
    lc = Math.hypot(a.0 - b.0, a.1 - b.1)
    s = la + lb + lc
    ix = (la * a.0 + lb * b.0 + lc * c.0) / s
    iy = (la * a.1 + lb * b.1 + lc * c.1) / s
    ar = Math.abs((b.0 - a.0) * (c.1 - a.1) - (c.0 - a.0) * (b.1 - a.1)) / 2
    r = 2 * ar / s
    k = Math.max 0, (r - d) / r
    if k < 0.05 => return null
    pts.map -> [ix + (it.0 - ix) * k, iy + (it.1 - iy) * k]
  # 順時針 ( 同 rect ): 面積公式為負
  cw = (pts) ->
    [a, b, c] = pts
    if (b.0 - a.0) * (c.1 - a.1) - (c.0 - a.0) * (b.1 - a.1) > 0 => [a, c, b] else pts
  font-maker.register do
    key: \mosaic
    version: 1
    slug: 'triangle-mosaic'
    name: 'Triangle Mosaic'
    zh: '三角馬賽克'
    font: {name: 'Russo One', weight: '400'}
    desc: 'Builds every letter from small triangles with thin gaps, a low-poly mosaic look.'
    features: [
      'Letters are made of triangular tiles, a faceted low-poly look for tech, gaming and modern geometric designs.'
      'Grid sets how many cells fit in the height of a letter; every cell is split into two triangles.'
      'Gap sets the width of the lines between the triangles, from a solid faceted letter to loose shards.'
      'The diagonal of each cell is picked at random, but seeded by the character, so the same letter always comes out the same.'
    ]
    how: 'Every glyph is rasterized onto a square grid at twice the resolution of the cells. Each cell is split along one of its diagonals, chosen at random, into two triangles. A triangle is kept when the letter covers enough of it, measured from the four quarter-cells, and is shrunk toward its center by half the gap.'
    samples: [
      {font: 'Russo One', weight: '400', text: 'Mosaic', caption: 'Russo One, default settings'}
      {font: 'Black Ops One', weight: '400', text: 'POLY', params: {grid: 20, gap: 8}, caption: 'Black Ops One, fine triangles with thin gaps'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '馬賽克', params: {grid: 20}, caption: 'jf Open Huninn, grid 20'}
    ]
    params:
      grid: {name: 'Grid', min: 6, max: 32, step: 1, value: 12, adapt: -0.5}
      gap: {name: 'Gap', min: 0, max: 40, step: 1, value: 12, unit: '‰', adapt: 0.5}
      cut: {name: 'Threshold', min: 10, max: 90, step: 1, value: 45, unit: '%'}
    # 格子 cell 分成四個小格 ( coverage 以 cell / 2 算, 格線都以原點對齊 ). 對角線 / ( 左下到右上 ):
    # 右下三角 = 右下小格 + 左下與右上各半, 左上三角同理. 對角線 \ 則是左下 / 右上兩個三角
    run: (cmds, {upm, code, p}) ->
      cell = upm / p.grid
      h = cell / 2
      fine = coverage cmds, h
      if !fine.length => return []
      # 格子的 key 用數字 ( 字串 key 在中文字的格子多時慢很多 )
      K = (c, r) -> (c + 4096) * 8192 + r + 4096
      m = new Map
      keys = new Set
      for [c, r, v] in fine
        m.set K(c, r), v
        keys.add K(Math.floor(c / 2), Math.floor(r / 2))
      q = (c, r) -> m.get(K c, r) or 0
      d = upm * p.gap / 1000 / 2
      tris = []
      keys.forEach (k) ->
        [c, r] = [Math.floor(k / 8192) - 4096, k % 8192 - 4096]
        [bl, br, tl, tr] = [q(2 * c, 2 * r), q(2 * c + 1, 2 * r), q(2 * c, 2 * r + 1), q(2 * c + 1, 2 * r + 1)]
        [x0, y0, x1, y1] = [c * cell, r * cell, (c + 1) * cell, (r + 1) * cell]
        rnd = rand(code * 131 + (c + 50) * 977 + (r + 50) * 7919)
        rnd!
        if rnd! < 0.5
          tris.push [[[x0, y0], [x1, y1], [x1, y0]], br + (tr + bl) / 2]
          tris.push [[[x0, y0], [x0, y1], [x1, y1]], tl + (tr + bl) / 2]
        else
          tris.push [[[x0, y0], [x0, y1], [x1, y0]], bl + (tl + br) / 2]
          tris.push [[[x1, y0], [x0, y1], [x1, y1]], tr + (tl + br) / 2]
      list = tris.map -> [0, 0, it.1 / 2]
      th = cut-of list, p.cut / 100
      out = []
      for [pts, v] in tris when v / 2 >= th
        if (t = inset cw(pts), d) => out.push ...poly(t)
      out
