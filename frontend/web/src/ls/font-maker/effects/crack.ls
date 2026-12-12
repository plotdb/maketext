# Font Maker 效果: Shattered ( 碎裂 ). 頁面 /font-maker/shattered/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {bbox, clip-half, poly, rand, to-polys} = L
  font-maker.register do
    key: \crack
    version: 1
    slug: 'shattered'
    name: 'Shattered'
    zh: '碎裂'
    font: {name: 'Alfa Slab One', weight: '400'}
    desc: 'Breaks every letter into sharp shards with thin cracks between them, like shattered glass or split stone.'
    features: [
      'Each letter is broken into angular pieces separated by thin cracks, the look of broken glass, cracked stone and action movie titles.'
      'Pieces sets how many shards a letter breaks into.'
      'Crack sets the width of the gaps between the shards.'
      'Shift moves every shard a little, as if the letter had just been hit. The pattern is random but fixed for each character.'
    ]
    how: 'Random points are scattered over each glyph, using a seed taken from the character. Every point owns the area closer to it than to any other point ( a Voronoi cell ), so the cells are convex polygons that tile the letter. The outline is clipped by each cell, with half the crack width trimmed from every cell edge, and each shard is moved by a small random offset.'
    samples: [
      {font: 'Alfa Slab One', weight: '400', text: 'BROKEN', caption: 'Alfa Slab One, default settings'}
      {font: 'Bebas Neue', weight: '400', text: 'SHATTER', params: {pieces: 10, crack: 10, shift: 0}, caption: 'Bebas Neue, more pieces, no shift'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '碎裂', params: {pieces: 5, crack: 14}, caption: 'jf Open Huninn'}
    ]
    params:
      pieces: {name: 'Pieces', min: 2, max: 30, step: 1, value: 7}
      crack: {name: 'Crack', min: 2, max: 60, step: 1, value: 16, unit: '‰', adapt: 1}
      shift: {name: 'Shift', min: 0, max: 40, step: 1, value: 8, unit: '‰', adapt: 0.5}
    # Voronoi 碎片: 在字的外框範圍撒點 ( 每次從幾個候選點挑離現有點最遠的, 碎片大小比較平均 ),
    # 每個點的區域 = 比其他點都近的部分, 是一組半平面的交集, 每條分界兩側各退 crack / 2 就是裂縫. 用 clip-half 逐個半平面裁切
    run: (cmds, {upm, code, p}) ->
      [x0, y0, x1, y1] = bbox cmds
      if !isFinite(x0) => return []
      [w, h] = [x1 - x0, y1 - y0]
      # 碎片數依字的大小: 約半個 em 見方的字是 pieces 片. 太小的字 ( 標點 ) 不碎
      n = Math.min 60, Math.round(p.pieces * w * h / (0.5 * upm * upm))
      if Math.max(w, h) < upm * 0.12 => return cmds
      n = Math.max 2, n
      rnd = rand(code * 13 + 5)
      sites = []
      for i from 0 til n
        best = null
        for k from 0 til 8
          s = [x0 + rnd! * w, y0 + rnd! * h]
          d = Math.min.apply null, [Infinity] ++ sites.map(-> Math.hypot(it.0 - s.0, it.1 - s.1))
          if !best or d > best.d => best = {s, d}
        sites.push best.s
      g = upm * p.crack / 2000
      sh = upm * p.shift / 1000
      polys = to-polys cmds, upm / 150
      out = []
      for si, i in sites
        qs = polys
        for sj, j in sites when j != i
          [ux, uy] = [sj.0 - si.0, sj.1 - si.1]
          d = Math.hypot(ux, uy) or 1
          [ux, uy] = [ux / d, uy / d]
          [mx, my] = [(si.0 + sj.0) / 2, (si.1 + sj.1) / 2]
          f = (q) -> -((q.0 - mx) * ux + (q.1 - my) * uy) - g
          qs = qs.map(-> clip-half it, f).filter (.length > 2)
          if !qs.length => break
        [dx, dy] = [(rnd! - 0.5) * 2 * sh, (rnd! - 0.5) * 2 * sh]
        for q in qs => out ++= poly q.map(-> [it.0 + dx, it.1 + dy])
      # 整個字都落在裂縫裡 ( 很細的字 ) 就保留原字
      if out.length => out else cmds
