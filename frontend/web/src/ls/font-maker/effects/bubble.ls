# Font Maker 效果: Bubble Inflate ( 膨脹泡泡 ). 頁面 /font-maker/bubble-inflate/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {clean, dilate} = L
  font-maker.register do
    key: \bubble
    version: 1
    needs: <[paper]>
    slug: 'bubble-inflate'
    name: 'Bubble Inflate'
    zh: '膨脹泡泡'
    font: {name: 'Fredoka', weight: '400'}
    desc: 'Puffs every letter up with soft round edges, like a balloon or a bubble sticker.'
    features: [
      'Letters swell outward with round corners, so any font turns soft, bold and bubbly.'
      'Inflate sets how much the letters grow. Small values just round the corners, large values make chunky balloon letters.'
      'Sharp serifs and corners become round, so even elegant fonts turn playful.'
      'Small holes inside letters close up at high values, which is part of the bubble look.'
    ]
    how: 'The outline is stroked with a wide round line ( PathKit ) and the stroke is merged with the letter using a path boolean ( paper.js ). The result is the letter grown by half the stroke width in every direction, with every corner rounded.'
    samples: [
      {font: 'Fredoka', weight: '400', text: 'Bubble', caption: 'Fredoka, default settings'}
      {font: 'Playfair Display', weight: '400', text: 'Puffy', params: {inflate: 60}, caption: 'Playfair Display, a serif font inflated'}
      {font: 'jf-openhuninn-1-1', weight: '400', text: '泡泡', params: {inflate: 25}, caption: 'jf Open Huninn, inflate 25‰'}
    ]
    params:
      inflate: {name: 'Inflate', min: 5, max: 120, step: 1, value: 30, unit: '‰', adapt: 0.5}
    run: (cmds, {upm, p}) -> dilate clean(cmds), upm * p.inflate / 1000
