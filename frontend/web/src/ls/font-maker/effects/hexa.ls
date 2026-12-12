# Font Maker 效果: Honeycomb ( 蜂巢格 ). 頁面 /font-maker/honeycomb/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {coverage, cut-of, poly} = L
  S3 = Math.sqrt 3
  font-maker.register do
    key: \hexa
    version: 1
    slug: 'honeycomb'
    name: 'Honeycomb'
    zh: '蜂巢格'
    font: {name: 'Bungee', weight: '400'}
    desc: 'Builds every letter from hexagon cells packed like a honeycomb, with thin gaps between the cells.'
    features: [
      'Letters are made of hexagons in a honeycomb pattern, a techy, sci-fi or bee-themed look for games, logos and posters.'
      'Grid sets how many rows of hexagons fit in the height of a letter.'
      'Gap sets the width of the lines between the cells, from a tight honeycomb to scattered tiles.'
      'Threshold decides how much of a cell must be inside the letter before the hexagon is drawn.'
    ]
    how: 'Every glyph is rasterized onto a fine square grid. Hexagon centers are laid out in rows, every other row shifted by half a cell. Each hexagon measures how much of its area is covered by the letter and is drawn, shrunk by the gap, when that coverage passes the threshold.'
    samples: [
      {font: 'Bungee', weight: '400', text: 'HONEY', caption: 'Bungee, default settings'}
      {font: 'Russo One', weight: '400', text: 'Hexa', params: {grid: 20, gap: 6}, caption: 'Russo One, fine cells with thin gaps'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '蜂巢', params: {grid: 18}, caption: 'jf Open Huninn, grid 18'}
    ]
    params:
      grid: {name: 'Grid', min: 6, max: 30, step: 1, value: 14, adapt: -0.5}
      gap: {name: 'Gap', min: 0, max: 40, step: 1, value: 10, unit: '‰', adapt: 0.5}
      cut: {name: 'Threshold', min: 10, max: 90, step: 1, value: 40, unit: '%'}
    # 尖頂朝上的六角形, 外接圓半徑 R: 同一列間距 √3 R, 列距 1.5 R ( grid 是每 em 的列數 ).
    # 覆蓋率取細格 ( R / 2 ) 中心落在六角形內切圓的平均
    run: (cmds, {upm, p}) ->
      R = upm / p.grid / 1.5
      f = R / 2
      cells = coverage cmds, f
      if !cells.length => return []
      # 格子的 key 用數字 ( 字串 key 在中文字的格子多時慢很多 )
      K = (c, r) -> (c + 4096) * 8192 + r + 4096
      m = new Map
      for [c, r, v] in cells => m.set K(c, r), v
      [c0, c1, r0, r1] = [Infinity, -Infinity, Infinity, -Infinity]
      for [c, r] in cells => c0 = Math.min(c0, c); c1 = Math.max(c1, c); r0 = Math.min(r0, r); r1 = Math.max(r1, r)
      ap = R * S3 / 2
      # 六角形的覆蓋率
      cov = (x, y) ->
        [sum, n] = [0, 0]
        for c from Math.floor((x - ap) / f) to Math.floor((x + ap) / f)
          for r from Math.floor((y - ap) / f) to Math.floor((y + ap) / f)
            [dx, dy] = [(c + 0.5) * f - x, (r + 0.5) * f - y]
            if dx * dx + dy * dy > ap * ap => continue
            sum += m.get(K c, r) or 0; n++
        if n => sum / n else 0
      list = []
      for j from Math.floor(r0 * f / (1.5 * R)) - 1 to Math.ceil((r1 + 1) * f / (1.5 * R)) + 1
        y = j * 1.5 * R
        o = if j .&. 1 => S3 * R / 2 else 0
        for i from Math.floor((c0 * f - o) / (S3 * R)) - 1 to Math.ceil(((c1 + 1) * f - o) / (S3 * R)) + 1
          x = i * S3 * R + o
          if (v = cov x, y) > 0 => list.push [x, y, v]
      th = cut-of list, p.cut / 100
      # 間隙 gap: 邊心距少 gap / 2, 半徑少 gap / √3
      r = Math.max R * 0.15, R - upm * p.gap / 1000 / S3
      out = []
      for [x, y, v] in list when v >= th
        # 由下方頂點往左上繞 ( 順時針, 同 rect )
        pts = [0 til 6].map (k) ->
          a = -Math.PI / 2 - k * Math.PI / 3
          [x + r * Math.cos(a), y + r * Math.sin(a)]
        out.push ...poly(pts)
      out
