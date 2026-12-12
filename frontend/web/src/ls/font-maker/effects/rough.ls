# Font Maker 效果: Rough Cut ( 剪紙毛邊 ). 頁面 /font-maker/rough-cut/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {rand, to-polys} = L
  font-maker.register do
    key: \rough
    version: 1
    slug: 'rough-cut'
    name: 'Rough Cut'
    zh: '剪紙毛邊'
    font: {name: 'Bebas Neue', weight: '400'}
    desc: 'Roughens the edges of every letter, as if it were cut out of paper with scissors or torn by hand.'
    features: [
      'Smooth outlines become uneven and jagged, the look of paper cut-outs, rubber stamps and DIY zines.'
      'Rough sets how far the edge can wander from the original outline.'
      'Detail sets how often the edge changes direction: small values look torn, large values look cut with scissors.'
      'The roughness is random but fixed for each character, so the same letter always looks the same.'
    ]
    how: 'The outline of each glyph is turned into a polygon with points at regular spacing. Every point is pushed in or out along the direction perpendicular to the edge by a random amount, using a random seed taken from the character, so the result is repeatable.'
    samples: [
      {font: 'Bebas Neue', weight: '400', text: 'CUT OUT', caption: 'Bebas Neue, default settings'}
      {font: 'Playfair Display', weight: '400', text: 'Torn', params: {rough: 8, detail: 10}, caption: 'Playfair Display, fine torn edge'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '剪紙', params: {rough: 14}, caption: 'jf Open Huninn'}
    ]
    params:
      rough: {name: 'Rough', min: 2, max: 40, step: 1, value: 20, unit: '‰', adapt: 1}
      detail: {name: 'Detail', min: 6, max: 60, step: 1, value: 22, unit: '‰', adapt: 0.5}
    # 外框攤平成每段約 detail 的多邊形, 每點沿法向量 ( 前後兩點連線的垂直方向 ) 隨機內外推
    run: (cmds, {upm, code, p}) ->
      rnd = rand(code * 7 + 3)
      amp = upm * p.rough / 1000
      polys = to-polys cmds, upm * p.detail / 1000
      out = []
      for q in polys
        n = q.length
        pts = for i from 0 til n
          [a, b] = [q[(i + n - 1) % n], q[(i + 1) % n]]
          [dx, dy] = [b.0 - a.0, b.1 - a.1]
          len = Math.hypot(dx, dy) or 1
          k = (rnd! - 0.5) * 2 * amp
          [q[i].0 - dy / len * k, q[i].1 + dx / len * k]
        out.push {type: \M, x: pts.0.0, y: pts.0.1}
        for pt in pts.slice(1) => out.push {type: \L, x: pt.0, y: pt.1}
        out.push {type: \Z}
      out
