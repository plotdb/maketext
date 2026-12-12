# Font Maker 效果: Cross Stitch ( 十字繡 ). 頁面 /font-maker/cross-stitch/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {coverage, cut-of, poly} = L
  font-maker.register do
    key: \cross
    version: 1
    slug: 'cross-stitch'
    name: 'Cross Stitch'
    zh: '十字繡'
    font: {name: 'Poppins', weight: '800'}
    desc: 'Rebuilds every letter from little x-shaped stitches on a grid, like embroidery on a sampler.'
    features: [
      'Letters are stitched from small crosses on a grid, the look of cross-stitch embroidery and handmade samplers.'
      'Grid sets how many stitches fit in the height of a letter.'
      'Thread sets how thick each stitch is.'
      'Threshold decides how much of a cell has to be inside the letter to get a stitch.'
    ]
    how: 'Every glyph is rasterized onto a square grid. Each cell covered by the letter gets a cross made of two thin diagonal bars. The bars overlap in the same direction, so the font renderer fills them as one shape without any extra merging.'
    samples: [
      {font: 'Poppins', weight: '800', text: 'Stitch', caption: 'Poppins ExtraBold, default settings'}
      {font: 'Lobster', weight: '400', text: 'Home', params: {grid: 26, thread: 30}, caption: 'Lobster, finer grid'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '十字繡', params: {grid: 18}, caption: 'jf Open Huninn, grid 18'}
    ]
    params:
      grid: {name: 'Grid', min: 8, max: 36, step: 1, value: 18, adapt: -0.5}
      thread: {name: 'Thread', min: 10, max: 60, step: 1, value: 26, unit: '%'}
      cut: {name: 'Threshold', min: 10, max: 90, step: 1, value: 45, unit: '%'}
    # 每格兩條斜線 ( 長方形轉 45 度 ), 線寬是格子的 thread%, 兩端留一點空隙
    run: (cmds, {upm, p}) ->
      cell = upm / p.grid
      cells = coverage cmds, cell
      th = cut-of cells, p.cut / 100
      h = cell * p.thread / 200 / Math.SQRT2
      e = cell * 0.08
      out = []
      for [c, r, v] in cells when v >= th
        [x0, y0, x1, y1] = [c * cell + e, r * cell + e, (c + 1) * cell - e, (r + 1) * cell - e]
        out.push ...(poly [[x0 - h, y0 + h], [x1 - h, y1 + h], [x1 + h, y1 - h], [x0 + h, y0 - h]])
        out.push ...(poly [[x0 + h, y1 + h], [x1 + h, y0 + h], [x1 - h, y0 - h], [x0 - h, y1 - h]])
      out
