# Font Maker 效果: Ransom Note ( 怪盜剪貼 ). 頁面 /font-maker/ransom-note/
# 格式見 src/ls/font-maker/core.ls 的 register. 新增效果後要列進 src/font-maker.yaml, 並跑 tool/maketext/build-font-maker.ls
do ->
  {lib: L} = font-maker
  {bbox, clean, rect, reverse, rand} = L
  font-maker.register do
    key: \ransom
    version: 1
    needs: <[paper]>
    slug: 'ransom-note'
    name: 'Ransom Note'
    zh: '怪盜剪貼'
    font: {name: 'Archivo Black', weight: '400'}
    desc: 'Cuts every letter out as its own tile and pastes them slightly crooked, like a ransom note or a phantom thief\'s calling card.'
    features: [
      'Every letter sits on its own black tile with the letter cut out, tilted and shifted a little, like words clipped from magazines.'
      'Some tiles are white with a black frame instead, so the line looks pasted together from different sources.'
      'Tilt and Jitter set how crooked and uneven the tiles are; set both to 0 for neat, even tiles.'
      'Each character always gets the same tilt, so the font stays consistent wherever you type it.'
    ]
    how: 'The program measures each glyph and draws a tile around it with a random margin on each side. For a black tile the letter is cut out of the tile, for a framed tile the letter stays black inside an outline. The tile and letter are then rotated and shifted together, using a random seed taken from the character, and scaled down if needed so neighbouring tiles don\'t overlap.'
    samples: [
      {font: 'Archivo Black', weight: '400', text: 'NOTICE', caption: 'Archivo Black, default settings'}
      {font: 'Dela Gothic One', weight: '400', text: 'Phantom', params: {tilt: 10, frame: 40}, caption: 'Dela Gothic One, more tilt and more framed tiles'}
      {font: 'Taipei Sans TC', weight: '700', text: '南去經三國', params: {pad: 80}, caption: 'Taipei Sans TC Bold'}
    ]
    params:
      pad: {name: 'Margin', min: 20, max: 200, step: 1, value: 70, unit: '‰'}
      tilt: {name: 'Tilt', min: 0, max: 20, step: 1, value: 6, unit: '°'}
      jitter: {name: 'Jitter', min: 0, max: 150, step: 1, value: 40, unit: '‰'}
      frame: {name: 'Framed tiles', min: 0, max: 100, step: 1, value: 20, unit: '%'}
      border: {name: 'Frame width', min: 10, max: 80, step: 1, value: 35, unit: '‰', adapt: 1}
    # 黑底: 方塊 ( 順時針 ) 加上字 ( 外框逆時針 ), nonzero 填色時字的地方相消, 就是挖空 ( 字裡的洞方向相反, 仍是黑的 ).
    # 先合併重疊的輪廓 ( clean ), 不然重疊處會多算一層, 變成黑的.
    # 外框: 外圈方塊加上反向的內圈方塊 ( 洞 ), 字照原樣放在裡面
    run: (cmds, {upm, adv, code, p}) ->
      [x0, y0, x1, y1] = bbox cmds
      if !isFinite(x0) => return []
      # 種子由字碼打散 ( 字碼相鄰時, 線性的種子讓角度有週期 ), 再丟掉前幾個亂數
      h = Math.imul(code .^. 0x9e3779b9, 2654435761)
      h = Math.imul(h .^. (h .>>>. 15), 2246822507) .>>>. 0
      r = rand(h % 2147483646 + 1)
      for i from 0 til 4 => r!
      pad = upm * p.pad / 1000
      # 四邊的留白不一樣大, 剪下來的感覺
      [l, b, rr, t] = [x0 - pad * (0.7 + 0.6 * r!), y0 - pad * (0.7 + 0.6 * r!), x1 + pad * (0.7 + 0.6 * r!), y1 + pad * (0.7 + 0.6 * r!)]
      # 太窄的字 ( i, l, 標點 ) 方塊至少是高度的 0.55 倍寬
      if (w = rr - l) < (h = t - b) * 0.55 => d = (h * 0.55 - w) / 2; l -= d; rr += d
      glyph = clean cmds
      framed = r! * 100 < p.frame
      tile = if framed
        bw = upm * p.border / 1000
        rect(l, b, rr, t) ++ reverse(rect(l + bw, b + bw, rr - bw, t - bw)) ++ glyph
      else rect(l, b, rr, t) ++ glyph
      # 旋轉與上下位移; 方塊比字寬大的時候縮小, 不跟隔壁的字重疊 ( 以字寬的中間為準 )
      a = (r! * 2 - 1) * p.tilt * Math.PI / 180
      dy = (r! * 2 - 1) * upm * p.jitter / 1000
      [cx, cy] = [(l + rr) / 2, (b + t) / 2]
      ext = (Math.abs(Math.cos a) * (rr - l) + Math.abs(Math.sin a) * (t - b))
      k = Math.min 1, adv * 0.88 / ext
      [co, si] = [Math.cos(a) * k, Math.sin(a) * k]
      ax = adv / 2
      f = (x, y) -> [ax + (x - cx) * co - (y - cy) * si, cy + dy + (x - cx) * si + (y - cy) * co]
      tile.map (c) ->
        o = {type: c.type}
        for [kx, ky] in [<[x y]>, <[x1 y1]>, <[x2 y2]>] when c[kx]? => [o[kx], o[ky]] = f c[kx], c[ky]
        o
