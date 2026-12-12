# Font Maker 效果: Slice Shift ( 錯位切片 ). 頁面 /font-maker/slice-shift/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {TAU, PHASE, lib: L} = font-maker
  {bbox, clip-band, rand, to-polys} = L
  font-maker.register do
    key: \slice
    version: 2
    slug: 'slice-shift'
    name: 'Slice Shift'
    zh: '錯位切片'
    font: {name: 'Anton', weight: '400'}
    desc: 'Cuts every letter horizontally and slides the middle slice sideways, a glitchy split look.'
    features: [
      'Cuts the letters into horizontal slices and shifts them sideways, a glitch or split-screen look for posters and titles.'
      'Cuts sets how many slices each letter has.'
      'Shift is how far the slices move, Cut gap is the empty space between slices.'
      'Every other slice moves and the cut positions vary a little from letter to letter, so the text looks glitched but stays readable.'
    ]
    how: 'Every glyph is cut into horizontal bands across its height, with the cut positions slightly randomized per letter. Every other band is moved left or right by the shift amount, and a thin strip is removed at each cut for the cut gap. The pieces together form the outline of the new glyph.'
    samples: [
      {font: 'Anton', weight: '400', text: 'GLITCH', caption: 'Anton, default settings'}
      {font: 'Montserrat', weight: '400', text: 'Split', params: {cuts: 1, shift: 120, gap: 20}, caption: 'Montserrat, one cut, shift 120‰'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '錯位', params: {cuts: 4, shift: 40}, caption: 'jf Open Huninn, 4 cuts'}
    ]
    params:
      cuts: {name: 'Cuts', min: 1, max: 6, step: 1, value: 2}
      shift: {name: 'Shift', min: 0, max: 200, step: 1, value: 60, unit: '‰'}
      gap: {name: 'Cut gap', min: 0, max: 60, step: 1, value: 14, unit: '‰', adapt: 1}
      phase: PHASE with {value: 25}
    # 相位讓錯開的段左右來回滑動 ( 錯開量乘上 sin, 預設 25% 是錯到最開 )
    run: (cmds, {upm, adv, code, p}) ->
      rnd = rand(code + 1)
      [x0, y0, x1, y1] = bbox cmds
      if !isFinite(x0) => return []
      # 在字高範圍內平均切, 每刀位置稍微隨機
      h = (y1 - y0) / (p.cuts + 1)
      g = upm * p.gap / 2000
      # 很扁的字 ( 例: 細字型的底線 ) 切開後每段比間隙還薄, 會整個不見: 不切
      if h < g * 8 => return cmds
      ys = [y0 - upm]
      for i from 1 to p.cuts => ys.push y0 + h * (i + (rnd! - 0.5) * 0.5)
      ys.push y1 + upm
      dir = if rnd! < 0.5 => 1 else -1
      # 各段以水平帶裁切, 奇數段左右錯開; 各段上下不重疊, 結果直接串起來
      polys = to-polys cmds, upm / 150
      sh = upm * p.shift / 1000
      out = []
      for i from 0 til ys.length - 1
        [b0, b1] = [ys[i] + (if i => g else 0), ys[i + 1] - (if i < ys.length - 2 => g else 0)]
        dx = if i % 2 => dir * sh * Math.sin(TAU * p.phase / 100) else 0
        for c in clip-band polys, [0, 1], b0, b1
          out.push(if c.x? => c with x: c.x + dx else c)
      out
