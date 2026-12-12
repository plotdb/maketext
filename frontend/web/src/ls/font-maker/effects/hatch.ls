# Font Maker 效果: Cross Hatch ( 交叉排線 ). 頁面 /font-maker/cross-hatch/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {clean, clip-band, fix-winding, stroke, to-polys} = L
  font-maker.register do
    key: \hatch
    version: 1
    needs: <[paper]>
    slug: 'cross-hatch'
    name: 'Cross Hatch'
    zh: '交叉排線'
    font: {name: 'Ultra', weight: '400'}
    desc: 'Draws every letter as a pen sketch: a thin outline filled with diagonal hatch lines, in one or two directions.'
    features: [
      'Letters are drawn with an outline and filled with fine parallel lines, the look of pen sketches, engravings and old banknotes.'
      'Directions switches between simple hatching and cross hatching with a second set of lines.'
      'Line and Spacing set the width of the hatch lines and the space between them; Angle turns them.'
      'Outline sets the width of the line around the letter, or removes it for hatching only.'
    ]
    how: 'Overlapping parts of each glyph are merged first ( paper.js ). The outline is then turned into polygons and clipped by sets of thin parallel bands, rotated around the middle of the letter; for cross hatching a second set is turned 90 degrees. Finally the outline is stroked with a line of the chosen width ( PathKit ) and added on top.'
    samples: [
      {font: 'Ultra', weight: '400', text: 'Engrave', caption: 'Ultra, default settings'}
      {font: 'Abril Fatface', weight: '400', text: 'Sketch', params: {dirs: 1, angle: 60, spacing: 34}, caption: 'Abril Fatface, one direction'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '排線', params: {spacing: 36, outline: 18}, caption: 'jf Open Huninn'}
    ]
    params:
      dirs: {name: 'Directions', min: 1, max: 2, step: 1, value: 2}
      line: {name: 'Line', min: 3, max: 40, step: 1, value: 9, unit: '‰', adapt: 1}
      spacing: {name: 'Spacing', min: 10, max: 120, step: 1, value: 38, unit: '‰', adapt: 0.5}
      angle: {name: 'Angle', min: -90, max: 90, step: 5, value: 45, unit: '°'}
      outline: {name: 'Outline', min: 0, max: 60, step: 1, value: 18, unit: '‰', adapt: 1}
    # 排線同 stripe: 以字寬中點、字高一半為中心旋轉的平行帶 ( 寬 line, 間隔 spacing ), 第二組轉 90 度.
    # 外框線以原外框為中心描寬 outline 的線. 各部分方向一致 ( 外框逆時針 ), 重疊處 nonzero 填色就是聯集, 不另外合成
    run: (cmds, {upm, adv, p}) ->
      # clean 失敗時回傳原字形, 方向不一定是逆時針, 一律重設 ( 不然排線與外框線重疊處會互相抵消 )
      c = fix-winding clean(cmds)
      if !c.length => return cmds
      line = upm * p.line / 1000
      step = line + upm * p.spacing / 1000
      [cx, cy] = [adv / 2, upm * 0.36]
      R = upm * 1.5
      polys = to-polys c, upm / 150
      out = []
      for k from 0 til p.dirs
        t = (p.angle - k * 90) * Math.PI / 180
        n = [-Math.sin(t), Math.cos(t)]
        o = cx * n.0 + cy * n.1 - line / 2
        y = -Math.ceil(R / step) * step
        while y < R
          out ++= clip-band polys, n, o + y, o + y + line
          y += step
      if p.outline > 0 => out ++= stroke c, upm * p.outline / 1000
      # 字比排線間隔還小又沒有外框線 ( 例: 句點 ) 就保留原字
      if out.length => out else c
