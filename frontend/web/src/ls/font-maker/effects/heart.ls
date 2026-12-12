# Font Maker 效果: Heart Sprinkle ( 愛心點點 ). 頁面 /font-maker/heart-sprinkle/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {coverage, cut-of, rand} = L
  # 愛心的外框 ( 中心為原點, 上下約 ±0.95, 左右 ±1 ): 由下面的尖端往左上繞, 6 段三次曲線.
  # 方向同 rect / circle ( 順時針 ), 重疊時是聯集
  HEART = [
    [[-0.5, -0.5], [-1, -0.1], [-1, 0.35]]
    [[-1, 0.75], [-0.75, 0.95], [-0.5, 0.95]]
    [[-0.25, 0.95], [0, 0.8], [0, 0.58]]
    [[0, 0.8], [0.25, 0.95], [0.5, 0.95]]
    [[0.75, 0.95], [1, 0.75], [1, 0.35]]
    [[1, -0.1], [0.5, -0.5], [0, -0.95]]
  ]
  # 中心 (x, y), 半寬 r, 轉 rot ( 弧度 )
  heart = (x, y, r, rot = 0) ->
    [cs, sn] = [Math.cos(rot) * r, Math.sin(rot) * r]
    tx = (p) -> x + p.0 * cs - p.1 * sn
    ty = (p) -> y + p.0 * sn + p.1 * cs
    out = [{type: \M, x: tx([0, -0.95]), y: ty([0, -0.95])}]
    for [a, b, c] in HEART => out.push {type: \C, x1: tx(a), y1: ty(a), x2: tx(b), y2: ty(b), x: tx(c), y: ty(c)}
    out.push {type: \Z}
    out
  font-maker.register do
    key: \heart
    version: 1
    slug: 'heart-sprinkle'
    name: 'Heart Sprinkle'
    zh: '愛心點點'
    font: {name: 'Chewy', weight: '400'}
    desc: 'Builds every letter from little hearts, a sweet look for love notes, Valentine cards and wedding invitations.'
    features: [
      'Letters are made of small hearts on a grid, cute and romantic for Valentine posts, love letters and baby showers.'
      'Grid sets how many hearts fit in the height of a letter.'
      'Heart size sets how big each heart is; above 100% neighboring hearts overlap and the letters look fuller.'
      'Tilt turns each heart by a small random angle, from neat rows to a playful hand-sprinkled look.'
    ]
    how: 'Every glyph is rasterized onto a square grid. Each cell covered by the letter gets a heart drawn with smooth curves. The tilt of each heart is random but seeded by the character and the cell position, so the same letter always comes out the same.'
    samples: [
      {font: 'Chewy', weight: '400', text: 'Love', caption: 'Chewy, default settings'}
      {font: 'Lobster', weight: '400', text: 'Sweet', params: {grid: 22, size: 110, tilt: 0}, caption: 'Lobster, neat rows of small hearts'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '愛你', params: {grid: 18}, caption: 'jf Open Huninn, grid 18'}
    ]
    params:
      grid: {name: 'Grid', min: 8, max: 32, step: 1, value: 11, adapt: -0.5}
      size: {name: 'Heart size', min: 50, max: 160, step: 1, value: 100, unit: '%'}
      tilt: {name: 'Tilt', min: 0, max: 100, step: 1, value: 40, unit: '%'}
      cut: {name: 'Threshold', min: 10, max: 90, step: 1, value: 40, unit: '%'}
    # 傾斜最多 ±30° ( tilt 100% )
    run: (cmds, {upm, code, p}) ->
      cell = upm / p.grid
      cells = coverage cmds, cell
      th = cut-of cells, p.cut / 100
      out = []
      for [c, r, v] in cells when v >= th
        rnd = rand(code * 131 + (c + 50) * 977 + (r + 50) * 7919)
        rot = (rnd! - 0.5) * (Math.PI / 3) * p.tilt / 100
        out.push ...heart((c + 0.5) * cell, (r + 0.5) * cell, cell * p.size / 200, rot)
      out
