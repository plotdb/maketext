# Font Maker 效果: Stencil Cut ( 噴漆鏤空 ). 頁面 /font-maker/stencil-cut/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {bbox, clip-band, to-polys} = L
  font-maker.register do
    key: \stencil
    version: 1
    slug: 'stencil-cut'
    name: 'Stencil Cut'
    zh: '噴漆鏤空'
    font: {name: 'Anton', weight: '400'}
    desc: 'Cuts thin vertical gaps through every letter, like letters sprayed through a stencil on a crate.'
    features: [
      'Each letter is split by thin vertical gaps, the look of military crates, shipping labels and spray-painted signs.'
      'Bridge sets how wide the gaps are.'
      'Spacing sets the distance between gaps, so narrow letters get one gap and wide letters get more.'
      'The gaps are centered on each letter, so every letter keeps a balanced shape.'
    ]
    how: 'The outline of each glyph is turned into polygons and clipped into vertical bands. The gaps are placed at regular spacing, centered on the middle of the letter, and only the parts between the gaps are kept.'
    samples: [
      {font: 'Anton', weight: '400', text: 'STENCIL', caption: 'Anton, default settings'}
      {font: 'Archivo Black', weight: '400', text: 'Cargo', params: {bridge: 40, spacing: 200}, caption: 'Archivo Black, more and wider gaps'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '鏤空', params: {bridge: 25, spacing: 260}, caption: 'jf Open Huninn'}
    ]
    params:
      bridge: {name: 'Bridge', min: 5, max: 80, step: 1, value: 40, unit: '‰', adapt: 1}
      spacing: {name: 'Spacing', min: 100, max: 600, step: 10, value: 320, unit: '‰'}
    # 空隙以字的中心為準, 每隔 spacing 一個 ( 中心有一個 ), 在字的寬度範圍內
    run: (cmds, {upm, p}) ->
      [x0, y0, x1, y1] = bbox cmds
      if !isFinite(x0) => return []
      w = upm * p.bridge / 1000
      s = upm * p.spacing / 1000
      cx = (x0 + x1) / 2
      xs = []
      k = Math.floor((cx - x0) / s)
      for i from -k to k => xs.push cx + i * s
      xs = xs.filter -> it - w / 2 > x0 + w and it + w / 2 < x1 - w
      if !xs.length => return cmds
      polys = to-polys cmds, upm / 150
      edges = [x0 - upm] ++ (xs.flatMap -> [it - w / 2, it + w / 2]) ++ [x1 + upm]
      out = []
      for i from 0 til edges.length by 2 => out.push ...(clip-band polys, [1, 0], edges[i], edges[i + 1])
      out
