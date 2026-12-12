# Font Maker 效果: Bulge ( 魚眼膨脹 ). 頁面 /font-maker/bulge/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {warp, bbox} = L
  font-maker.register do
    key: \bulge
    version: 1
    slug: 'bulge'
    name: 'Bulge'
    zh: '魚眼膨脹'
    font: {name: 'Russo One', weight: '400'}
    desc: 'Swells the middle of every letter outward like a balloon or a fisheye lens, while the edges stay in place.'
    features: [
      'The middle of each letter puffs up as if seen through a fisheye lens or blown up like a balloon.'
      'Amount sets how strong the swelling is; negative values pinch the middle in instead.'
      'Size sets how large the swollen area is compared with the letter.'
      'The distortion is centered on each letter, so every letter bulges on its own and the text stays readable.'
    ]
    how: 'The outline of each glyph is split into short curve segments. Each point is moved away from the center of the letter ( the middle of its bounding box ) by a factor that is largest at the center and fades smoothly toward the edges of the bounding box, so the middle swells while the outer edges stay where they were and letters do not run into each other. The fading is gentle enough that the outline never folds over itself.'
    samples: [
      {font: 'Russo One', weight: '400', text: 'Bulge', caption: 'Russo One, default settings'}
      {font: 'Playfair Display', weight: '400', text: 'Pinch', params: {amount: -40}, caption: 'Playfair Display, pinched inward'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '膨脹', params: {amount: 80}, caption: 'jf Open Huninn, amount 80%'}
    ]
    params:
      amount: {name: 'Amount', min: -50, max: 150, step: 1, value: 110, unit: '%'}
      size: {name: 'Size', min: 40, max: 120, step: 1, value: 80, unit: '%'}
    # 以字形外框為橢圓的範圍: u = dx / 半寬, v = dy / 半高, ρ = √(u² + v²). 點移到 ρ × ( 1 + k g(ρ) ) / ( 1 + k g(1) ),
    # g(ρ) = e^(-2 (ρ / S)²), S = size. 除以 1 + k g(1) 讓外框四邊的中點不動, 字不會變寬而跟旁邊的字疊在一起.
    # 導數正比於 1 + k g ( 1 - 4 (ρ / S)² ), 在 k <= 1.5 時都大於 0 ( 最小約 1 - 0.45 k ), 外框不會折疊;
    # 負的 ( 往內縮 ) 時 k >= -0.5, 中心附近比例 1 + k >= 0.5
    run: (cmds, {upm, p}) ->
      k = p.amount / 100
      if !k => return cmds
      [x0, y0, x1, y1] = bbox cmds
      if !isFinite(x0) => return cmds
      cx = (x0 + x1) / 2; cy = (y0 + y1) / 2
      # 很扁或很窄的字 ( - | ) 半寬 / 半高至少 0.15 em, 不然整個字都在中心區
      hw = Math.max (x1 - x0) / 2, upm * 0.15
      hh = Math.max (y1 - y0) / 2, upm * 0.15
      S2 = (p.size / 100) ** 2
      norm = 1 + k * Math.exp(-2 / S2)
      f = (x, y) ->
        dx = x - cx; dy = y - cy
        r2 = (dx / hw) ** 2 + (dy / hh) ** 2
        s = (1 + k * Math.exp(-2 * r2 / S2)) / norm
        [cx + dx * s, cy + dy * s]
      warp cmds, f, upm * 0.04
