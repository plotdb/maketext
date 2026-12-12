# Font Maker 效果: Diagonal Split ( 斜切錯位 ). 頁面 /font-maker/diagonal-split/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {bbox, clip-half, poly, to-polys} = L
  font-maker.register do
    key: \split
    version: 1
    slug: 'diagonal-split'
    name: 'Diagonal Split'
    zh: '斜切錯位'
    font: {name: 'Russo One', weight: '400'}
    desc: 'Slices every letter along one diagonal line and slides the two halves apart along the cut, like a sword cut.'
    features: [
      'Each letter is cut in two by a single slanted line and the halves slide past each other, a sharp look for action, gaming and sports titles.'
      'Angle sets the slope of the cut, from flat to steep.'
      'Shift sets how far the two halves slide along the cut.'
      'Gap opens a thin empty space between the halves.'
    ]
    how: 'A straight line is drawn at the chosen angle through the middle of each glyph, at half the cap height, so every letter in a word is cut at the same height. The outline is turned into polygons and clipped twice, once on each side of the line, with half the gap removed from each side. The upper half moves one way along the line and the lower half the other way.'
    samples: [
      {font: 'Russo One', weight: '400', text: 'SLASH', caption: 'Russo One, default settings'}
      {font: 'Poppins', weight: '700', text: 'Split', params: {angle: 10, shift: 140, gap: 8}, caption: 'Poppins Bold, flat cut and a long shift'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '斜切', params: {angle: 35, gap: 16}, caption: 'jf Open Huninn'}
    ]
    params:
      angle: {name: 'Angle', min: -75, max: 75, step: 5, value: 25, unit: '°'}
      shift: {name: 'Shift', min: 0, max: 150, step: 1, value: 90, unit: '‰'}
      gap: {name: 'Gap', min: 0, max: 60, step: 1, value: 18, unit: '‰', adapt: 1}
    # 切線過字寬的中點、字高 ( 0.72 em ) 的一半, 每個字切在同樣的高度, 整排字看起來是同一刀.
    # 方向 d = (cos, sin), 法向量 n. 線上方 ( n · (q - c) >= gap / 2 ) 往 +d 移 shift / 2, 下方往 -d
    run: (cmds, {upm, adv, p}) ->
      [x0, y0, x1, y1] = bbox cmds
      if !isFinite(x0) => return []
      t = p.angle * Math.PI / 180
      [dx, dy] = [Math.cos(t), Math.sin(t)]
      [nx, ny] = [-dy, dx]
      [cx, cy] = [adv / 2, upm * 0.36]
      g = upm * p.gap / 2000
      s = upm * p.shift / 2000
      polys = to-polys cmds, upm / 150
      out = []
      for k in [1, -1]
        f = (q) -> k * ((q.0 - cx) * nx + (q.1 - cy) * ny) - g
        for q in polys
          r = clip-half q, f
          if r.length > 2 => out ++= poly r.map(-> [it.0 + k * s * dx, it.1 + k * s * dy])
      # 整個字都在空隙裡 ( 很細的橫線 ) 就保留原字
      if out.length => out else cmds
