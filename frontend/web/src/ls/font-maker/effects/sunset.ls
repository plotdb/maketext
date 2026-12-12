# Font Maker 效果: Retro Sunset ( 復古日落 ). 頁面 /font-maker/retro-sunset/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {clip-band, to-polys} = L
  font-maker.register do
    key: \sunset
    version: 1
    slug: 'retro-sunset'
    name: 'Retro Sunset'
    zh: '復古日落'
    font: {name: 'Righteous', weight: '400'}
    desc: 'Cuts the lower part of every letter with horizontal lines that get wider toward the bottom, the 80s sunset look.'
    features: [
      'The bottom of each letter is cut by horizontal gaps that grow wider downward, like an 80s synthwave sunset.'
      'Start sets how high on the letter the lines begin.'
      'Lines sets how many gaps there are, and Gap sets how wide the widest one is.'
      'The lines are measured from the baseline, so they line up across every letter in a word.'
    ]
    how: 'The outline of each glyph is turned into polygons and clipped by horizontal bands. Below the start height, the space is divided into bands with gaps between them; each gap is wider than the one above. Only the bands are kept, so the letter is cut into stripes that line up from letter to letter.'
    samples: [
      {font: 'Righteous', weight: '400', text: 'Sunset', caption: 'Righteous, default settings'}
      {font: 'Bebas Neue', weight: '400', text: 'SYNTHWAVE', params: {start: 70, lines: 6, gap: 30}, caption: 'Bebas Neue, more lines from higher up'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '日落', params: {start: 50, lines: 4}, caption: 'jf Open Huninn, 4 lines'}
    ]
    params:
      start: {name: 'Start', min: 10, max: 90, step: 1, value: 55, unit: '%'}
      lines: {name: 'Lines', min: 1, max: 10, step: 1, value: 5}
      gap: {name: 'Gap', min: 5, max: 60, step: 1, value: 40, unit: '‰', adapt: 1}
    # 字高 ( 0.72 em ) 的 start% 到基線下 0.1 em 之間, lines 個空隙由上而下變寬 ( 第 i 個是 gap * i / lines ), 保留空隙之間的帶
    run: (cmds, {upm, p}) ->
      top = upm * 0.72 * p.start / 100
      bot = -upm * 0.1
      gaps = [p.gap * (i + 1) / p.lines * upm / 1000 for i from 0 til p.lines]
      solid = (top - bot - gaps.reduce((a, b) -> a + b)) / p.lines
      if solid <= 0 => return cmds
      polys = to-polys cmds, upm / 150
      out = clip-band polys, [0, 1], top, upm * 3
      y = top
      for g in gaps
        y -= g
        lo = if g == gaps[* - 1] => -upm * 3 else y - solid
        out.push ...(clip-band polys, [0, 1], lo, y)
        y -= solid
      # 整個字落在空隙裡 ( 例: 細字型的底線 ) 就保留原字, 不要讓字不見
      if out.length => out else cmds
