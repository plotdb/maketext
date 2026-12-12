# Font Maker 效果: Neon Inline ( 霓虹內線 ). 頁面 /font-maker/neon-inline/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {bool, clean, ring} = L
  font-maker.register do
    key: \inline
    version: 1
    needs: <[paper]>
    slug: 'neon-inline'
    name: 'Neon Inline'
    zh: '霓虹內線'
    font: {name: 'Archivo Black', weight: '400'}
    desc: 'Carves a thin line inside every letter, following its edge, like a neon sign or a vintage poster title.'
    features: [
      'A thin line runs inside each letter, parallel to its outline, the classic inline look of vintage posters and neon signs.'
      'Depth sets how far from the edge the line sits.'
      'Line sets how wide the carved line is.'
      'Works best on bold fonts, where the strokes are wide enough to hold the line.'
    ]
    how: 'The program draws a band at a fixed distance inside the outline: a wide stroke along the outline minus a narrower one leaves a ring at the chosen depth. That ring is subtracted from the letter with a path boolean ( paper.js ), so the carved line follows every curve of the original shape.'
    samples: [
      {font: 'Archivo Black', weight: '400', text: 'Inline', caption: 'Archivo Black, default settings'}
      {font: 'Bungee', weight: '400', text: 'NEON', params: {depth: 60, line: 12}, caption: 'Bungee, deeper and thinner line'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '霓虹燈', params: {depth: 25, line: 14}, caption: 'jf Open Huninn, line close to the edge'}
    ]
    params:
      depth: {name: 'Depth', min: 10, max: 120, step: 1, value: 40, unit: '‰', adapt: 1}
      line: {name: 'Line', min: 4, max: 60, step: 1, value: 18, unit: '‰', adapt: 1}
    # 離外框 depth 到 depth + line 的環帶從字裡挖掉. 先合併重疊的輪廓, 不然重疊處也會挖出線
    run: (cmds, {upm, p}) ->
      c = clean cmds
      d = upm * p.depth / 1000
      bool \subtract, c, ring(c, d, d + upm * p.line / 1000)
