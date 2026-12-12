# Font Maker 效果: Bitten ( 咬一口 ). 頁面 /font-maker/bitten/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {area, bool, clean, fix-winding, poly, rand, to-polys} = L
  # 環繞數 ( nonzero ): 不是 0 就在字裡
  wind = (x, y, polys) ->
    w = 0
    for q in polys
      n = q.length
      for i from 0 til n
        [a, b] = [q[i], q[(i + 1) % n]]
        if a.1 <= y
          if b.1 > y and (b.0 - a.0) * (y - a.1) - (x - a.0) * (b.1 - a.1) > 0 => w++
        else if b.1 <= y and (b.0 - a.0) * (y - a.1) - (x - a.0) * (b.1 - a.1) < 0 => w--
    w
  font-maker.register do
    key: \notch
    version: 1
    needs: <[paper]>
    slug: 'bitten'
    name: 'Bitten'
    zh: '咬一口'
    font: {name: 'Titan One', weight: '400'}
    desc: 'Takes round bites out of the edges of every letter, with little tooth marks, like cookies someone has been nibbling.'
    features: [
      'Each letter loses a few round bites from its edges, a playful look for food, kids and snack brands.'
      'Bite size sets how big the bites are.'
      'Bites sets how many bites a letter gets; bigger letters get a few more.'
      'Teeth adds a scalloped edge inside each bite, from a smooth cut to clear tooth marks. The bites are random but fixed for each character.'
    ]
    how: 'Overlapping parts of each glyph are merged first. Points are then picked at random along the outline, using a seed taken from the character, and kept apart so bites do not overlap. At each point a round bite shape with a scalloped rim is placed slightly outside the edge and subtracted from the letter with a path boolean ( paper.js ).'
    samples: [
      {font: 'Titan One', weight: '400', text: 'Cookie', caption: 'Titan One, default settings'}
      {font: 'Luckiest Guy', weight: '400', text: 'SNACK', params: {size: 180, count: 1, teeth: 0}, caption: 'Luckiest Guy, one big smooth bite'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '餅乾', params: {size: 90, count: 2}, caption: 'jf Open Huninn'}
    ]
    params:
      size: {name: 'Bite size', min: 20, max: 250, step: 1, value: 130, unit: '‰', adapt: 0.5}
      count: {name: 'Bites', min: 1, max: 12, step: 1, value: 2}
      teeth: {name: 'Teeth', min: 0, max: 100, step: 1, value: 50, unit: '%'}
    # 咬痕的形狀: 半徑 k ( 1 + a |sin(7θ)| ) 的多邊形, 齒痕之間是尖的稜線. 圓心在外框上往字外推, 咬進字裡約 0.65 k,
    # 但不超過筆畫寬的一半 ( 細的字只咬掉邊緣, 不會把筆畫咬斷 ). 筆畫寬以 2 × 面積 / 周長估 ( 同 core 的 weight )
    run: (cmds, {upm, code, p}) ->
      c = fix-winding clean(cmds)
      polys = to-polys c, upm / 100
      if !polys.length => return cmds
      segs = []
      per = 0
      for q in polys
        for pt, i in q
          b = q[(i + 1) % q.length]
          len = Math.hypot(b.0 - pt.0, b.1 - pt.1)
          if len => segs.push [pt, b, per, len]; per += len
      if !per => return cmds
      r = upm * p.size / 1000
      sw = 2 * Math.abs(polys.reduce(((s, q) -> s + area q), 0)) / per
      # 字的大小以外框長度估: 一般的字約 2.5 em, 大的字 ( 中文 ) 多咬幾口, 小的 ( 標點 ) 少一點, 太小的不咬
      if per < r * 6 => return cmds
      n = Math.max 1, Math.round(p.count * Math.min(4, Math.max(0.4, per / (upm * 3))))
      rnd = rand(code * 17 + 3)
      bites = []
      tries = 0
      while bites.length < n and tries++ < n * 20
        s = rnd! * per
        j = 0
        while j < segs.length - 1 and segs[j + 1].2 <= s => j++
        [a, b, s0, len] = segs[j]
        t = (s - s0) / len
        [px, py] = [a.0 + (b.0 - a.0) * t, a.1 + (b.1 - a.1) * t]
        [nx, ny] = [(b.1 - a.1) / len, -(b.0 - a.0) / len]
        # 半徑不超過筆畫寬的 2 倍, 細的字咬小口
        k = Math.min(r, sw * 2) * (0.8 + 0.4 * rnd!)
        e = upm / 200
        if wind(px + nx * e, py + ny * e, polys) => [nx, ny] = [-nx, -ny]
        # 外側要有空間 ( 1.5 k 處不在字裡 ), 不咬在窄縫 ( 例: m 的兩筆之間 ) 裡
        if wind(px + nx * k * 1.5, py + ny * k * 1.5, polys) or wind(px + nx * k * 0.7, py + ny * k * 0.7, polys) => continue
        dep = Math.min k * 0.65, sw * 0.5
        [x, y] = [px + nx * (k - dep), py + ny * (k - dep)]
        if bites.some(-> Math.hypot(it.0 - x, it.1 - y) < (it.2 + k) * 1.1) => continue
        # 咬痕的圓周上取 32 點, 落在字裡的點要連成一段: 分成兩段以上表示咬到了別的筆畫, 或把筆畫整個咬斷
        ins = [0 til 32].map (i) -> wind(x + k * Math.cos(i * Math.PI / 16), y + k * Math.sin(i * Math.PI / 16), polys) != 0
        if ins.filter((v, i) -> v and !ins[(i + 31) % 32]).length > 1 => continue
        bites.push [x, y, k]
      teeth = p.teeth / 100 * 0.12
      shapes = []
      for [x, y, k] in bites
        rot = rnd! * Math.PI
        shapes ++= poly [0 til 60].map (i) ->
          th = -i / 60 * 2 * Math.PI
          rr = k * (1 + teeth * Math.abs(Math.sin(7 * th + rot)))
          [x + rr * Math.cos(th), y + rr * Math.sin(th)]
      bool \subtract, c, shapes
