# Font Maker 效果: Perspective Taper ( 透視漸窄 ). 頁面 /font-maker/perspective-taper/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {warp} = L
  font-maker.register do
    key: \taper
    version: 1
    slug: 'perspective-taper'
    name: 'Perspective Taper'
    zh: '透視漸窄'
    font: {name: 'Anton', weight: '400'}
    desc: 'Narrows every letter toward the top or the bottom, so text looks like it is tilted back into the distance.'
    features: [
      'Letters get narrower toward the top, like a title crawl receding into space or words painted on a road.'
      'Amount sets how strong the taper is; negative values narrow the letters toward the bottom instead, as if seen from below.'
      'Foreshorten also squeezes the far end of each letter vertically, the way real perspective does.'
      'Every letter is tapered around its own center and keeps its spacing, so words stay easy to read.'
    ]
    how: 'The outline of each glyph is split into short curve segments and every point is scaled horizontally around the center of the letter. The scale follows a perspective curve, 1 / ( 1 + a × height ), measured in em so all letters in a word taper alike. With foreshortening, heights are also mapped through the integral of the same curve, so the far end of the letter gets shorter.'
    samples: [
      {font: 'Anton', weight: '400', text: 'GALAXY', caption: 'Anton, default settings'}
      {font: 'Archivo Black', weight: '400', text: 'Road', params: {amount: 70, fore: 80}, caption: 'Archivo Black, strong taper'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '遠方', params: {amount: -40}, caption: 'jf Open Huninn, narrower at the bottom'}
    ]
    params:
      amount: {name: 'Amount', min: -80, max: 80, step: 1, value: 50, unit: '%'}
      fore: {name: 'Foreshorten', min: 0, max: 100, step: 1, value: 40, unit: '%'}
    # 以 0 ~ H ( 基線到大寫高度附近, 0.75 em ) 為準: u = y / H. 漸窄到上方時寬度比例 s(u) = 1 / ( 1 + a u ),
    # 漸窄到下方時 s(u) = 1 / ( 1 + a ( 1 - u ) ). 縮短: 高度改為 ∫ s dy, 跟原高度依 fore 混合
    run: (cmds, {upm, adv, p}) ->
      if !p.amount => return cmds
      H = upm * 0.75
      # 50% 時大寫的頂端約縮成 0.64 倍 ( 原本 3 倍太強, 大寫 T 的橫畫縮到跟直畫一樣寬, N 的斜畫不見 )
      a = 1.2 * Math.abs(p.amount) / 100
      top = p.amount > 0
      cx = if adv > 0 => adv / 2 else 0
      F = p.fore / 100
      # u 限制在 -0.6 ~ 1.6, 且分母 ( 1 + a v ) 不小於 0.6, 長的下伸部 ( 手寫體 ) 才不會被放大
      lo = if top => Math.max(-0.6, -0.4 / a) else -0.6
      hi = if top => 1.6 else Math.min(1.6, 1 + 0.4 / a)
      clamp = (u) -> Math.max lo, Math.min(hi, u)
      lg = (v) -> Math.log(1 + a * v)
      f = (x, y) ->
        u = clamp y / H
        if top
          s = 1 / (1 + a * u)
          yy = H * lg(u) / a
        else
          s = 1 / (1 + a * (1 - u))
          yy = H * (lg(1) - lg(1 - u)) / a
        # 超出 clamp 範圍的部分照原比例延伸
        yy += (y - u * H) * s
        [cx + (x - cx) * s, y + (yy - y) * F]
      warp cmds, f, upm * 0.05
