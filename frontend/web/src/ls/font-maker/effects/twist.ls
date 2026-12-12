# Font Maker 效果: Twist ( 扭轉 ). 頁面 /font-maker/twist/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {warp, bbox} = L
  font-maker.register do
    key: \twist
    version: 1
    slug: 'twist'
    name: 'Twist'
    zh: '扭轉'
    font: {name: 'Bebas Neue', weight: '400'}
    desc: 'Twists every letter around its vertical axis like a ribbon, turning more and more from the bottom to the top.'
    features: [
      'Each letter turns around its own vertical center line, more toward the top, like a twisted ribbon or a spinning sign.'
      'Twist sets how far the top turns relative to the bottom, from a subtle turn to a strong spiral.'
      'Perspective makes the side turning toward you bigger and the side turning away smaller, so the twist looks three-dimensional.'
      'Letters keep their spacing and height, so the twist works for headlines and logos.'
    ]
    how: 'The outline of each glyph is split into short curve segments. Every horizontal slice of the letter is rotated around the vertical center line of the letter by an angle that grows with the height, then projected back to the page with a simple perspective: points turned toward the viewer get a bit bigger, points turned away a bit smaller.'
    samples: [
      {font: 'Bebas Neue', weight: '400', text: 'TWIST', caption: 'Bebas Neue, default settings'}
      {font: 'Poppins', weight: '800', text: 'Spin', params: {twist: 150, persp: 100}, caption: 'Poppins ExtraBold, strong twist'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '扭轉', params: {twist: 100}, caption: 'jf Open Huninn, twist 100°'}
    ]
    params:
      twist: {name: 'Twist', min: -160, max: 160, step: 1, value: 120, unit: '°'}
      persp: {name: 'Perspective', min: 0, max: 100, step: 1, value: 90, unit: '%'}
    # 角度 θ(y) 由 -twist/2 ( 字的底部 ) 線性變到 +twist/2 ( 頂部 ), 以 0 ~ 0.75 em 為準 ( 同一行的字轉得一樣; 很高的字例外, 見下 ).
    # |θ| 限制在 78° 以內: 超過 90° 會翻面, 外框折疊. 點 ( x, y ) 繞中線 cx 轉: 寬 x' = dx cos θ, 深 z = dx sin θ,
    # 透視: 比例 D / ( D - z ), D = 1.5 em / persp
    run: (cmds, {upm, adv, p}) ->
      if !p.twist => return cmds
      [x0, y0, x1, y1] = bbox cmds
      if !isFinite(x0) => return cmds
      cx = (x0 + x1) / 2
      # 很高的字 ( 中文全形字約 -0.1 ~ 0.9 em ) 以字形的高度為準, 不然上下兩端都轉到極限, 幾乎沒有寬度
      [b, H] = if y1 - y0 > upm * 0.85 => [y0, y1 - y0] else [0, upm * 0.75]
      T = p.twist * Math.PI / 180
      lim = 78 * Math.PI / 180
      D = if p.persp > 0 => upm * 1.5 / (p.persp / 100) else 0
      yc = b + H / 2
      f = (x, y) ->
        a = Math.max -lim, Math.min(lim, T * ((y - b) / H - 0.5))
        dx = x - cx
        z = dx * Math.sin(a)
        s = if D => D / (D - z) else 1
        [cx + dx * Math.cos(a) * s, yc + (y - yc) * s]
      warp cmds, f, upm * 0.04
