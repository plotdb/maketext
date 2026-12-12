# Font Maker 效果: Hollow Outline ( 空心描邊 ). 頁面 /font-maker/hollow-outline/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {PHASE, lib: L} = font-maker
  {clean, free, from-pk, to-pk-simple} = L
  font-maker.register do
    key: \hollow
    version: 2
    needs: <[paper]>
    slug: 'hollow-outline'
    name: 'Hollow Outline'
    zh: '空心描邊'
    font: {name: 'Bangers', weight: '400'}
    desc: 'Traces the outline of each letter with a clean line and leaves the inside empty. Can be dashed too.'
    features: [
      'Keeps only the outline of every letter, for an outline font that looks good on top of photos or as a layered title.'
      'Line width goes from a hairline to a heavy outline.'
      'Dash turns the outline into a dashed line, like stitching or a cut-out guide.'
      'Works with any font, including script and Chinese fonts, because it follows the original shape exactly.'
    ]
    how: 'The program strokes the original outline with a line of the chosen width ( using Skia\'s path engine, compiled to WebAssembly as PathKit ) and keeps only the stroke. For dashes, the outline is first turned into a dashed path, then stroked the same way.'
    samples: [
      {font: 'Abril Fatface', weight: '400', text: 'Outline', caption: 'Abril Fatface, default settings'}
      {font: 'Pacifico', weight: '400', text: 'Stitch', params: {width: 20, dash: 60}, caption: 'Pacifico, line width 20‰, dash 60‰'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '空心字', params: {width: 45}, caption: 'jf Open Huninn, line width 45‰'}
    ]
    params:
      width: {name: 'Line width', min: 5, max: 80, step: 1, value: 30, unit: '‰', adapt: 1}
      dash: {name: 'Dash', min: 0, max: 200, step: 1, value: 0, unit: '‰', play: 60}
      phase: PHASE
    # 虛線: 外框改成虛線再描, 相位讓虛線沿著外框跑 ( 一個週期走一段虛線加間隔的長度 )
    # 先合併重疊的輪廓 ( 連筆手寫體 / & 等 ), 不然重疊處會多描出線
    run: (cmds, {upm, p}) ->
      a = to-pk-simple clean(cmds)
      if p.dash
        len = upm * p.dash / 1000
        a.dash len, len, 2 * len * p.phase / 100
      a.stroke {width: upm * p.width / 1000, join: L.PK.StrokeJoin.ROUND, cap: L.PK.StrokeCap.ROUND}
      a.simplify!
      ret = from-pk a
      free a
      ret
