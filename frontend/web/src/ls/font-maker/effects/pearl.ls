# Font Maker 效果: Pearl Dots ( 珍珠點陣 ). 頁面 /font-maker/pearl-dots/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {TAU, PHASE, lib: L} = font-maker
  {circle, coverage, cut-of} = L
  font-maker.register do
    key: \pearl
    version: 2
    slug: 'pearl-dots'
    name: 'Pearl Dots'
    zh: '珍珠點陣'
    font: {name: 'Righteous', weight: '400'}
    desc: 'Turns every letter into a grid of round dots, like an LED sign or a string of pearls.'
    features: [
      'Each letter is rebuilt from round dots, so it reads like an LED sign, a marquee or a row of pearls.'
      'Grid sets how many dots fit in the height of a letter: small grids give chunky, bold dots, large grids keep more of the original shape.'
      'Dot size sets how big each dot is in its cell, from a light, airy dot matrix to dots that almost touch.'
      'Threshold decides how much of a cell has to be inside the letter to get a dot, making the letters thinner or bolder.'
    ]
    how: 'Every glyph is rasterized onto a square grid and the program measures how much of each cell is covered by the letter. Cells above the threshold become a circle, and the circles are written back as the new outline, so the result is still a real vector font.'
    samples: [
      {font: 'Bebas Neue', weight: '400', text: 'OPEN 24H', caption: 'Bebas Neue, default settings'}
      {font: 'Poppins', weight: '700', text: 'Pearl', params: {grid: 12, size: 80}, caption: 'Poppins Bold, grid 12, dot size 80%'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '珍珠點點', params: {grid: 16}, caption: 'jf Open Huninn, grid 16'}
    ]
    params:
      grid: {name: 'Grid', min: 8, max: 40, step: 1, value: 20, adapt: -0.5}
      size: {name: 'Dot size', min: 30, max: 100, step: 1, value: 94, unit: '%'}
      cut: {name: 'Threshold', min: 10, max: 90, step: 1, value: 45, unit: '%'}
      pulse: {name: 'Pulse', min: 0, max: 100, step: 1, value: 0, unit: '%', play: 70, anim: true}
      phase: PHASE
    # 脈動: 圓點大小沿對角線一波一波縮放 ( 一個字身一個波長 )
    run: (cmds, {upm, code, p}) ->
      cell = upm / p.grid
      out = []
      cells = coverage cmds, cell
      th = cut-of cells, p.cut / 100
      for [c, r, v] in cells when v >= th =>
        k = 1 - p.pulse / 100 * (0.5 + 0.5 * Math.sin(TAU * (p.phase / 100 - (c + r) / p.grid)))
        if k > 0.03 => out.push ...(circle (c + 0.5) * cell, (r + 0.5) * cell, cell * p.size / 200 * k)
      out
