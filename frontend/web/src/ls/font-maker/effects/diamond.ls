# Font Maker 效果: Diamond Tiles ( 菱格磁磚 ). 頁面 /font-maker/diamond-tiles/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {coverage, cut-of, poly} = L
  font-maker.register do
    key: \diamond
    version: 1
    slug: 'diamond-tiles'
    name: 'Diamond Tiles'
    zh: '菱格磁磚'
    font: {name: 'Paytone One', weight: '400'}
    desc: 'Builds every letter from small diamond tiles, like a harlequin pattern or a tiled floor.'
    features: [
      'Letters are made of rotated squares on a grid, a crisp geometric look for posters, fashion and Art Deco themes.'
      'Grid sets how many diamonds fit in the height of a letter.'
      'Tile size sets how big each diamond is: at 100% the tiles fit edge to edge, below that thin gaps open between them.'
      'Threshold decides how much of a diamond must be inside the letter before it is drawn.'
    ]
    how: 'Every glyph is rasterized onto a fine square grid. The diamonds sit on a lattice turned 45 degrees, so at full size they tile the plane edge to edge. Each diamond measures how much of it is covered by the letter and is drawn when that passes the threshold.'
    samples: [
      {font: 'Paytone One', weight: '400', text: 'Diamond', caption: 'Paytone One, default settings'}
      {font: 'Abril Fatface', weight: '400', text: 'Deco', params: {grid: 22, size: 100}, caption: 'Abril Fatface, small diamonds fitted edge to edge'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '菱格', params: {grid: 20}, caption: 'jf Open Huninn, grid 20'}
    ]
    params:
      grid: {name: 'Grid', min: 8, max: 40, step: 1, value: 12, adapt: -0.5}
      size: {name: 'Tile size', min: 40, max: 130, step: 1, value: 84, unit: '%'}
      cut: {name: 'Threshold', min: 10, max: 90, step: 1, value: 40, unit: '%'}
    # 菱形排成斜 45° 的格子 ( 菱形一個接一個, 100% 時剛好鋪滿 ): 以 f = 菱形高 / 2 的細格算覆蓋率,
    # 菱形中心在 (i + j) 為偶數的細格中心, 半對角線 f. 覆蓋率取中心細格一半加上下左右各 1/8
    run: (cmds, {upm, p}) ->
      f = upm / p.grid / 2
      cells = coverage cmds, f
      if !cells.length => return []
      # 格子的 key 用數字 ( 字串 key 在中文字的格子多時慢很多 )
      K = (c, r) -> (c + 4096) * 8192 + r + 4096
      m = new Map
      for [c, r, v] in cells => m.set K(c, r), v
      q = (c, r) -> m.get(K c, r) or 0
      list = []
      seen = new Set
      for [c, r] in cells
        for [i, j] in [[c, r], [c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]] when ((i + j) .&. 1) == 0
          k = K i, j
          if seen.has k => continue
          seen.add k
          list.push [i, j, q(i, j) / 2 + (q(i + 1, j) + q(i - 1, j) + q(i, j + 1) + q(i, j - 1)) / 8]
      th = cut-of list, p.cut / 100
      w = f * p.size / 100
      out = []
      for [i, j, v] in list when v >= th
        [x, y] = [(i + 0.5) * f, (j + 0.5) * f]
        out.push ...poly([[x, y - w], [x - w, y], [x, y + w], [x + w, y]])
      out
