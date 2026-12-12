# Font Maker 效果: Bead Outline ( 串珠外框 ). 頁面 /font-maker/bead-outline/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {stats, lib: L} = font-maker
  {circle, clean, erode, to-polys} = L
  font-maker.register do
    key: \dotline
    version: 1
    needs: <[paper]>
    slug: 'bead-outline'
    name: 'Bead Outline'
    zh: '串珠外框'
    font: {name: 'Paytone One', weight: '400'}
    desc: 'Traces the outline of every letter with evenly spaced round dots, like a string of beads or marquee lights.'
    features: [
      'Each letter is outlined by a row of round beads, like a bead necklace, a string of lights or a dotted cut line.'
      'Dot size sets how big each bead is.'
      'Spacing sets the space between beads, from beads that almost touch to an airy dotted line.'
      'Fill adds a solid inner letter inside the ring of beads, for a lit-up sign look.'
    ]
    how: 'The outline of each glyph ( with overlapping parts merged first ) is flattened into polygons, and beads are placed along each contour at an even distance, adjusted so every contour closes without a gap. Beads that would touch a bead from another part of the letter are skipped. With fill, the letter is shrunk ( a stroke subtracted with paper.js ) so the inner shape stays clear of the beads.'
    samples: [
      {font: 'Paytone One', weight: '400', text: 'Beads', caption: 'Paytone One, default settings'}
      {font: 'Bungee', weight: '400', text: 'MARQUEE', params: {size: 40, space: 40, fill: 1}, caption: 'Bungee, beads around a filled letter'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '珍珠字', params: {size: 30, space: 40}, caption: 'jf Open Huninn, smaller beads'}
    ]
    params:
      size: {name: 'Dot size', min: 10, max: 80, step: 1, value: 50, unit: '‰', adapt: 0.5}
      space: {name: 'Spacing', min: 10, max: 200, step: 5, value: 40, unit: '%'}
      fill: {name: 'Fill', min: 0, max: 1, step: 1, value: 0}
    # 沿每個輪廓等距放圓點 ( 間距調整成輪廓長度的整數分之一, 頭尾接得起來 ); 圓點不重疊: 離已放的點太近就跳過 ( 用格子查鄰近的點 )
    run: (cmds, {upm, p}) ->
      c = clean cmds
      if !c.length => return c
      d = upm * p.size / 1000
      gap = d * (1 + p.space / 100)
      polys = to-polys c, d / 6
      out = []
      grid = {}
      cell = d
      near = (x, y) ->
        [gx, gy] = [Math.floor(x / cell), Math.floor(y / cell)]
        for i from gx - 1 to gx + 1 => for j from gy - 1 to gy + 1
          for [px, py] in (grid["#i,#j"] or []) when Math.hypot(px - x, py - y) < d * 1.08 => return true
        false
      put = (x, y) ->
        if near x, y => return
        (grid["#{Math.floor(x / cell)},#{Math.floor(y / cell)}"] ?= []).push [x, y]
        out ++= circle x, y, d / 2
      for poly in polys
        segs = poly.map (q, i) -> Math.hypot(poly[(i + 1) % poly.length].0 - q.0, poly[(i + 1) % poly.length].1 - q.1)
        len = segs.reduce (+), 0
        n = Math.round len / gap
        # 太小的輪廓 ( 例: 標點的小點 ) 放一顆在中心
        if n < 3
          cx = poly.reduce(((s, q) -> s + q.0), 0) / poly.length
          cy = poly.reduce(((s, q) -> s + q.1), 0) / poly.length
          put cx, cy
          continue
        sp = len / n
        [i, pos] = [0, 0]
        for k from 0 til n
          at = k * sp
          while i < segs.length - 1 and pos + segs[i] < at => pos += segs[i]; i++
          t = if segs[i] => (at - pos) / segs[i] else 0
          [a, b] = [poly[i], poly[(i + 1) % poly.length]]
          put a.0 + (b.0 - a.0) * t, a.1 + (b.1 - a.1) * t
      if p.fill
        f0 = stats.fallback
        e = erode c, d * 1.1
        if stats.fallback == f0 => out ++= e
      out
