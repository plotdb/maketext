# Font Maker 效果: Spray Paint ( 噴漆 ). 頁面 /font-maker/spray-paint/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {area, rand, to-polys} = L
  # nonzero 的環繞數: 點 (x, y) 被多邊形們 ( 帶方向 ) 繞了幾圈, 不是 0 就在字裡
  # polys 的每個輪廓帶著外框範圍 ( q.b ), 水平射線碰不到的輪廓直接跳過
  wind = (x, y, polys) ->
    w = 0
    for q in polys
      if y < q.b.1 or y > q.b.3 or x > q.b.2 => continue
      n = q.length
      for i from 0 til n
        [a, b] = [q[i], q[(i + 1) % n]]
        if a.1 <= y
          if b.1 > y and (b.0 - a.0) * (y - a.1) - (x - a.0) * (b.1 - a.1) > 0 => w++
        else if b.1 <= y and (b.0 - a.0) * (y - a.1) - (x - a.0) * (b.1 - a.1) < 0 => w--
    w
  font-maker.register do
    key: \spray
    version: 1
    slug: 'spray-paint'
    name: 'Spray Paint'
    zh: '噴漆'
    font: {name: 'Bowlby One', weight: '400'}
    desc: 'Gives every letter a soft speckled edge: fine dots of overspray scatter around the outline and thin out with distance.'
    features: [
      'Each letter gets a cloud of tiny specks around its edges, like spray paint on a wall, chalk on a board or a stencil sprayed in a hurry.'
      'Spread sets how far from the edge the specks can fly.'
      'Density sets how many specks there are, from a light dusting to a heavy fuzz.'
      'Speck size sets how big the dots are. The pattern is random but fixed for each character.'
    ]
    how: 'Points are picked at random along the outline of each glyph, using a seed taken from the character. Each point is pushed outward, away from the letter, by a random distance that is usually short and only sometimes long, so the specks are dense near the edge and sparse further away. Every speck is a tiny dot, a little smaller the further it flies, added to the original letter.'
    samples: [
      {font: 'Bowlby One', weight: '400', text: 'GRAFFITI', caption: 'Bowlby One, default settings'}
      {font: 'Permanent Marker', weight: '400', text: 'Spray', params: {spread: 40, density: 160, size: 5}, caption: 'Permanent Marker, short dense spray'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '噴漆', params: {spread: 45, density: 50}, caption: 'jf Open Huninn'}
    ]
    params:
      spread: {name: 'Spread', min: 10, max: 150, step: 1, value: 70, unit: '‰', adapt: 0.5}
      density: {name: 'Density', min: 10, max: 300, step: 5, value: 80}
      size: {name: 'Speck size', min: 2, max: 30, step: 1, value: 8, unit: '‰', adapt: 0.5}
    # density: 每 1 em 外框長度的點數. 外框上依長度隨機取點, 沿法向量往字外推 d = spread × u³ ( 靠近邊緣的多 ), 推進字裡就換另一側,
    # 兩側都在字裡 ( 兩筆之間的窄縫 ) 就不畫. 點 ( 六邊形 ) 的方向跟字的外框一致 ( 由面積正負判斷 ), 重疊時 nonzero 填色就是聯集
    run: (cmds, {upm, code, p}) ->
      polys = to-polys cmds, upm / 60
      if !polys.length => return cmds
      for q in polys
        xs = q.map (.0); ys = q.map (.1)
        q.b = [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)]
      rnd = rand(code * 11 + 7)
      sp = upm * p.spread / 1000
      r0 = upm * p.size / 1000
      ccw = polys.reduce(((s, q) -> s + area q), 0) > 0
      dots = []
      for q in polys
        n = q.length
        for i from 0 til n
          [a, b] = [q[i], q[(i + 1) % n]]
          [dx, dy] = [b.0 - a.0, b.1 - a.1]
          len = Math.hypot(dx, dy)
          if !len => continue
          # 這段平均有幾點 ( 小數部分以機率決定 )
          m = len / upm * p.density
          m = Math.floor(m) + (if rnd! < m % 1 => 1 else 0)
          for k from 0 til m
            t = rnd!
            u = rnd!
            d = sp * u * u * u + r0 * 0.3
            [px, py] = [a.0 + dx * t, a.1 + dy * t]
            [nx, ny] = [dy / len, -dx / len]
            [x, y] = [px + nx * d, py + ny * d]
            if wind(x, y, polys) => [x, y] = [px - nx * d, py - ny * d]
            if wind(x, y, polys) => continue
            r = r0 * (0.45 + 0.75 * rnd!) * (1 - 0.5 * u)
            dots.push [x, y, r]
      # 點很小, 用六邊形 ( 隨機轉角 ) 代替圓: 看不出差別, 檔案小一半
      out = cmds.slice!
      for [x, y, r] in dots
        a0 = rnd! * Math.PI
        pts = [0 til 6].map (i) -> a = a0 + (if ccw => 1 else -1) * i * Math.PI / 3; [x + r * Math.cos(a), y + r * Math.sin(a)]
        out.push {type: \M, x: pts.0.0, y: pts.0.1}
        for pt in pts.slice(1) => out.push {type: \L, x: pt.0, y: pt.1}
        out.push {type: \Z}
      out
