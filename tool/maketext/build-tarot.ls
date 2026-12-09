#!/usr/bin/env lsc
# 塔羅牌 ( /fortune/tarot/, frontend/web/src/sections/fortune/tarot.yaml ) 的牌面
#
#   lsc tool/maketext/build-tarot.ls
#
# 本站原創的幾何線條風牌面, 全部以程式繪製 ( 不使用 Rider-Waite 或任何既有牌組的圖 ), 輸出 78 張牌與牌背
# 到 frontend/web/static/assets/fortune/tarot/<slug>.svg 與 back.svg ( viewBox 300x500 ).
#  - 大阿爾克那: 深紫藍底, 中央是各牌主題的幾何符號 ( 見下方 major )
#  - 小阿爾克那: 花色符號依數字排列 ( 類似撲克牌點數 ), Ace 是單一大符號帶光芒; 宮廷牌是大符號加身分徽記
#    ( 侍者捲軸 / 騎士盾 / 王后三尖冠 / 國王五尖冠 )
# 牌名不畫在圖上 ( 圖不分語言 ), 上方只有編號
require! <[fs path]>

des = path.resolve __dirname, '../../frontend/web/static/assets/fortune/tarot'
fs.mkdir-sync des, {recursive: true}

GOLD = '#e2c376'
W = 300
H = 500
# 各花色: 底色 ( 上 / 下 ) 與主色
THEME =
  major: {bg: <[#2b2160 #15112e]>, c: GOLD}
  wands: {bg: <[#4a1e16 #1f0d0a]>, c: '#ff9a5a'}
  cups: {bg: <[#123650 #081723]>, c: '#6fd0f5'}
  swords: {bg: <[#2c3447 #11151f]>, c: '#dfe7f3'}
  pentacles: {bg: <[#1d4029 #0b1a10]>, c: '#d6cf6a'}
ROMAN = <[0 I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI]>

f = -> Math.round(it * 10) / 10
# 常用圖形 ( 回傳 svg 字串 ). o: 額外屬性
attr = (o = {}) -> [" #k=\"#v\"" for k, v of o].join('')
circle = (x, y, r, o) -> "<circle cx=\"#{f x}\" cy=\"#{f y}\" r=\"#{f r}\"#{attr o}/>"
line = (x1, y1, x2, y2, o) -> "<line x1=\"#{f x1}\" y1=\"#{f y1}\" x2=\"#{f x2}\" y2=\"#{f y2}\"#{attr o}/>"
pth = (d, o) -> "<path d=\"#d\"#{attr o}/>"
poly = (pts, o) -> "<polygon points=\"#{pts.map(-> "#{f it.0},#{f it.1}").join(' ')}\"#{attr o}/>"
pline = (pts, o) -> "<polyline points=\"#{pts.map(-> "#{f it.0},#{f it.1}").join(' ')}\"#{attr o}/>"
rect = (x, y, w, h, o) -> "<rect x=\"#{f x}\" y=\"#{f y}\" width=\"#{f w}\" height=\"#{f h}\"#{attr o}/>"
ellipse = (x, y, rx, ry, o) -> "<ellipse cx=\"#{f x}\" cy=\"#{f y}\" rx=\"#{f rx}\" ry=\"#{f ry}\"#{attr o}/>"
g = (t, body) -> "<g transform=\"#t\">#{body}</g>"
# n 角星的頂點 ( 外徑 r1, 內徑 r2 )
star-pts = (x, y, r1, r2, n, rot = -90) ->
  [0 til n * 2].map (i) ->
    a = (rot + i * 180 / n) * Math.PI / 180
    r = if i % 2 => r2 else r1
    [x + r * Math.cos(a), y + r * Math.sin(a)]
star = (x, y, r1, r2, n = 5, o) -> poly star-pts(x, y, r1, r2, n), o
# 放射線
rays = (x, y, r1, r2, n, o, rot = 0) ->
  [0 til n].map((i) ->
    a = (rot + i * 360 / n) * Math.PI / 180
    line x + r1 * Math.cos(a), y + r1 * Math.sin(a), x + r2 * Math.cos(a), y + r2 * Math.sin(a), o
  ).join('')
# 五瓣玫瑰
rose = (x, y, r) ->
  [0 til 5].map((i) ->
    a = (i * 72 - 90) * Math.PI / 180
    circle x + r * 0.55 * Math.cos(a), y + r * 0.55 * Math.sin(a), r * 0.5, {fill: '#f4ecd8', stroke: GOLD, 'stroke-width': 1}
  ).join('') + circle(x, y, r * 0.25, {fill: GOLD})
# 弦月 ( 開口向右 )
crescent = (x, y, r, o) ->
  pth "M#{f x + r * 0.3},#{f y - r * 0.95} A#r,#r 0 1 0 #{f x + r * 0.3},#{f y + r * 0.95} A#{f r * 0.8},#{f r * 0.8} 0 1 1 #{f x + r * 0.3},#{f y - r * 0.95}Z", o
# 無限符號
lemniscate = (x, y, w, o) ->
  h = w * 0.45
  pth "M#x,#y C#{x + w * 0.4},#{y - h} #{x + w},#{y - h} #{x + w},#y C#{x + w},#{y + h} #{x + w * 0.4},#{y + h} #x,#y C#{x - w * 0.4},#{y - h} #{x - w},#{y - h} #{x - w},#y C#{x - w},#{y + h} #{x - w * 0.4},#{y + h} #x,#y Z", o
# 塔 ( 左上角 x, y, 寬 w, 高 h )
tower = (x, y, w, h, o) ->
  ([rect(x, y, w, h, o)] ++ [0 til 3].map((i) -> rect(x + i * w / 3, y - 8, w / 3 - 3, 8, o)) ++ [rect(x + w / 2 - 4, y + 18, 8, 12, o)]).join('')
# 王冠 ( n 尖, 中心 x, 底 y, 寬 w )
crown = (x, y, w, n, o) ->
  h = w * 0.55
  tips = [0 til n].map (i) -> [x - w / 2 + i * w / (n - 1), y - h]
  pts = [[x - w / 2, y]]
  for t, i in tips
    if i > 0 => pts.push [t.0 - w / (n - 1) / 2, y - h * 0.4]
    pts.push t
  pts.push [x + w / 2, y]
  poly(pts, o) + tips.map(-> circle(it.0, it.1 - 4, 3.5, {fill: o.stroke or GOLD})).join('') + line(x - w / 2, y + 6, x + w / 2, y + 6, o)

# 花色符號, 中心在 0,0, 高約 46 ( 再以 scale 縮放 )
SUIT =
  wands: (c) ->
    line(0, -23, 0, 23, {stroke: c, 'stroke-width': 4, 'stroke-linecap': 'round'}) +
    ellipse(-5, -12, 5, 2.5, {fill: c, transform: 'rotate(-30 -5 -12)'}) +
    ellipse(5, -2, 5, 2.5, {fill: c, transform: 'rotate(30 5 -2)'}) +
    ellipse(-5, 8, 5, 2.5, {fill: c, transform: 'rotate(-30 -5 8)'}) +
    circle(0, -23, 3, {fill: c})
  cups: (c) ->
    pth('M-13,-20 L13,-20 Q13,0 0,2 Q-13,0 -13,-20Z', {fill: 'none', stroke: c, 'stroke-width': 2.5, 'stroke-linejoin': 'round'}) +
    line(-13, -14, 13, -14, {stroke: c, 'stroke-width': 1.2}) +
    line(0, 2, 0, 15, {stroke: c, 'stroke-width': 3}) +
    pth('M-10,21 Q0,13 10,21Z', {fill: c})
  swords: (c) ->
    poly([[0, -24], [3.5, -15], [3.5, 9], [-3.5, 9], [-3.5, -15]], {fill: 'none', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round'}) +
    line(0, -15, 0, 7, {stroke: c, 'stroke-width': 1}) +
    line(-11, 10, 11, 10, {stroke: c, 'stroke-width': 3.5, 'stroke-linecap': 'round'}) +
    line(0, 11, 0, 19, {stroke: c, 'stroke-width': 3.5}) +
    circle(0, 22, 3, {fill: c})
  pentacles: (c) ->
    circle(0, 0, 18, {fill: 'none', stroke: c, 'stroke-width': 2.5}) +
    poly([0, 2, 4, 1, 3].map((i) ->
      a = (i * 72 - 90) * Math.PI / 180
      [14 * Math.cos(a), 14 * Math.sin(a)]
    ), {fill: 'none', stroke: c, 'stroke-width': 1.6, 'stroke-linejoin': 'round'})
suit-at = (suit, x, y, s, c) -> g "translate(#{f x} #{f y}) scale(#s)", SUIT[suit](c)

# 數字牌的排列 ( 單位座標: x 為 -1..1, y 為 -1..1 )
PIPS =
  2: [[0 -1] [0 1]]
  3: [[0 -1] [0 0] [0 1]]
  4: [[-1 -1] [1 -1] [-1 1] [1 1]]
  5: [[-1 -1] [1 -1] [0 0] [-1 1] [1 1]]
  6: [[-1 -1] [1 -1] [-1 0] [1 0] [-1 1] [1 1]]
  7: [[-1 -1] [1 -1] [0 -0.5] [-1 0] [1 0] [-1 1] [1 1]]
  8: [[-1 -1] [1 -1] [0 -0.5] [-1 0] [1 0] [0 0.5] [-1 1] [1 1]]
  9: [[-1 -1] [1 -1] [-1 -0.333] [1 -0.333] [0 0] [-1 0.333] [1 0.333] [-1 1] [1 1]]
  10: [[-1 -1] [1 -1] [0 -0.667] [-1 -0.333] [1 -0.333] [-1 0.333] [1 0.333] [0 0.667] [-1 1] [1 1]]

S = {stroke: GOLD, 'stroke-width': 2.2, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round'}
T = {stroke: GOLD, 'stroke-width': 1.2, fill: 'none'}
F = {fill: GOLD}
DARK = {fill: '#0d0a1f', stroke: GOLD, 'stroke-width': 2}
LIGHT = {fill: '#f4ecd8', stroke: GOLD, 'stroke-width': 2}
# 杯子 ( 大阿爾克那用, 中心 x, y, 縮放 s )
cup = (x, y, s) -> suit-at \cups, x, y, s, GOLD

# 大阿爾克那各牌的中央圖案 ( 範圍約 x 30..270, y 90..440 )
MAJOR =
  'the-fool': ->
    circle(225, 140, 22, S) + rays(225, 140, 30, 42, 12, S) +
    pline([[30, 360], [190, 360], [200, 380], [196, 410], [210, 440]], S) +
    pth('M50,430 Q90,400 120,380 T170,360', {stroke: GOLD, 'stroke-width': 1.4, fill: 'none', 'stroke-dasharray': '3 6'}) +
    circle(165, 310, 16, S) + line(165, 326, 165, 358, S) + line(140, 340, 192, 280, S) + circle(195, 276, 8, S) +
    rose(95, 320, 22)
  'the-magician': ->
    lemniscate(150, 130, 42, S) +
    line(150, 175, 150, 345, {stroke: GOLD, 'stroke-width': 5, 'stroke-linecap': 'round'}) +
    circle(150, 172, 7, F) + circle(150, 348, 7, F) +
    poly([[150, 158], [143, 172], [157, 172]], F) +
    [[\wands 66], [\cups 122], [\swords 178], [\pentacles 234]].map(-> suit-at it.0, it.1, 400, 0.8, GOLD).join('')
  'the-high-priestess': ->
    rect(60, 150, 34, 250, DARK) + rect(56, 140, 42, 12, DARK) + rect(56, 398, 42, 10, DARK) +
    rect(206, 150, 34, 250, LIGHT) + rect(202, 140, 42, 12, LIGHT) + rect(202, 398, 42, 10, LIGHT) +
    crescent(140, 210, 30, {fill: GOLD}) +
    rect(118, 290, 64, 50, S) + circle(118, 315, 9, S) + circle(182, 315, 9, S) + line(130, 305, 170, 305, T) + line(130, 315, 170, 315, T) + line(130, 325, 160, 325, T)
  'the-empress': ->
    stars = [0 til 12].map((i) ->
      a = (-160 + i * 140 / 11) * Math.PI / 180
      star(150 + 105 * Math.cos(a), 250 + 105 * Math.sin(a), 7, 3, 5, F)
    ).join('')
    wheat = (x, d) ->
      line(x, 400, x, 250, S) + [0 til 6].map((i) -> ellipse(x - 6 * d, 270 + i * 20, 8, 4, {fill: GOLD, transform: "rotate(#{-40 * d} #{x - 6 * d} #{270 + i * 20})"}) + ellipse(x + 6 * d, 280 + i * 20, 8, 4, {fill: GOLD, transform: "rotate(#{40 * d} #{x + 6 * d} #{280 + i * 20})"})).join('')
    stars + circle(150, 260, 58, S) + circle(150, 240, 24, S) + line(150, 264, 150, 305, S) + line(130, 286, 170, 286, S) + wheat(55, 1) + wheat(245, -1)
  'the-emperor': ->
    horn = (x, d) -> pth("M#x,250 C#{x + 40 * d},250 #{x + 40 * d},190 #x,190 C#{x - 25 * d},190 #{x - 25 * d},228 #x,228 C#{x + 12 * d},228 #{x + 12 * d},208 #x,210", S)
    pline([[30, 170], [90, 110], [140, 150], [200, 95], [270, 170]], S) +
    poly([[150, 255], [225, 290], [150, 325], [75, 290]], S) + poly([[75, 290], [150, 325], [150, 420], [75, 385]], {fill: 'rgba(226,195,118,0.15)', stroke: GOLD, 'stroke-width': 2.2}) + poly([[225, 290], [150, 325], [150, 420], [225, 385]], S) +
    horn(85, -1) + horn(215, 1)
  'the-hierophant': ->
    key = (r) -> g("rotate(#r 150 370)", circle(150, 318, 14, S) + line(150, 332, 150, 425, S) + line(150, 405, 166, 405, S) + line(150, 418, 162, 418, S))
    line(150, 105, 150, 330, {stroke: GOLD, 'stroke-width': 4, 'stroke-linecap': 'round'}) +
    line(132, 140, 168, 140, S) + line(122, 165, 178, 165, S) + line(112, 190, 188, 190, S) + circle(150, 100, 6, F) +
    key(-32) + key(32)
  'the-lovers': ->
    wing = (d) -> pth("M#{150 + 30 * d},150 C#{150 + 80 * d},110 #{150 + 120 * d},120 #{150 + 125 * d},170 C#{150 + 100 * d},160 #{150 + 80 * d},170 #{150 + 70 * d},185 C#{150 + 60 * d},175 #{150 + 45 * d},172 #{150 + 30 * d},175Z", S)
    circle(150, 150, 24, F) + rays(150, 150, 32, 46, 16, S) + wing(-1) + wing(1) +
    circle(122, 320, 52, S) + circle(178, 320, 52, S) + pth('M150,276 A52,52 0 0 1 150,364 A52,52 0 0 1 150,276Z', {fill: 'rgba(226,195,118,0.3)'})
  'the-chariot': ->
    wheel = (x) -> circle(x, 345, 26, S) + rays(x, 345, 4, 26, 8, T) + circle(x, 345, 4, F)
    rect(80, 120, 140, 50, S) + [0 til 5].map((i) -> star(100 + i * 25, 145, 6, 2.5, 5, F)).join('') +
    line(84, 170, 84, 250, S) + line(216, 170, 216, 250, S) + rect(70, 250, 160, 70, S) + circle(150, 285, 14, S) + line(136, 285, 164, 285, T) +
    wheel(70) + wheel(230) +
    circle(115, 400, 22, DARK) + circle(185, 400, 22, LIGHT)
  'strength': ->
    mane = [0 til 18].map((i) ->
      a = i * 20 * Math.PI / 180
      b = (i * 20 + 10) * Math.PI / 180
      c = (i * 20 + 20) * Math.PI / 180
      "#{f 150 + 50 * Math.cos(a)},#{f 300 + 50 * Math.sin(a)} #{f 150 + 78 * Math.cos(b)},#{f 300 + 78 * Math.sin(b)} #{f 150 + 50 * Math.cos(c)},#{f 300 + 50 * Math.sin(c)}"
    ).join(' ')
    lemniscate(150, 140, 45, S) +
    "<polyline points=\"#mane\" fill=\"none\" stroke=\"#GOLD\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>" +
    circle(150, 300, 50, {fill: 'rgba(226,195,118,0.18)', stroke: GOLD, 'stroke-width': 2.2}) + circle(134, 292, 4, F) + circle(166, 292, 4, F) + pth('M140,318 Q150,326 160,318', S)
  'the-hermit': ->
    pline([[30, 440], [110, 300], [150, 340], [210, 230], [270, 440]], S) +
    line(220, 110, 200, 430, {stroke: GOLD, 'stroke-width': 4, 'stroke-linecap': 'round'}) +
    line(110, 110, 110, 145, S) + poly([[85, 160], [135, 160], [140, 230], [80, 230]], {fill: 'rgba(226,195,118,0.15)', stroke: GOLD, 'stroke-width': 2.2}) + line(80, 145, 140, 145, S) + line(80, 145, 85, 160, S) + line(140, 145, 135, 160, S) +
    poly(star-pts(110, 195, 18, 18, 3), {fill: 'none', stroke: GOLD, 'stroke-width': 1.6}) + poly(star-pts(110, 195, 18, 18, 3, 90), {fill: 'none', stroke: GOLD, 'stroke-width': 1.6}) +
    rays(110, 195, 50, 62, 12, T)
  'wheel-of-fortune': ->
    circle(150, 265, 90, S) + circle(150, 265, 60, S) + circle(150, 265, 16, S) + rays(150, 265, 16, 90, 8, S, 22.5) +
    [0 til 4].map((i) -> circle(150 + 75 * Math.cos(i * Math.PI / 2), 265 + 75 * Math.sin(i * Math.PI / 2), 5, F)).join('') +
    [[60, 125], [240, 125], [60, 405], [240, 405]].map(-> circle(it.0, it.1, 16, S) + circle(it.0, it.1, 5, F)).join('')
  'justice': ->
    pan = (x) -> line(x, 220, x - 22, 290, T) + line(x, 220, x + 22, 290, T) + pth("M#{x - 30},290 Q#x,318 #{x + 30},290Z", S)
    poly([[150, 100], [157, 118], [157, 330], [143, 330], [143, 118]], S) + line(118, 330, 182, 330, {stroke: GOLD, 'stroke-width': 5, 'stroke-linecap': 'round'}) + line(150, 332, 150, 365, {stroke: GOLD, 'stroke-width': 5}) + circle(150, 372, 7, F) +
    line(70, 220, 230, 220, S) + circle(150, 220, 6, F) + pan(70) + pan(230) +
    pline([[40, 430], [260, 430]], T)
  'the-hanged-man': ->
    line(95, 110, 95, 430, {stroke: GOLD, 'stroke-width': 5}) + line(205, 110, 205, 430, {stroke: GOLD, 'stroke-width': 5}) + line(70, 112, 230, 112, {stroke: GOLD, 'stroke-width': 6, 'stroke-linecap': 'round'}) +
    [[95, 140], [205, 170], [95, 250], [205, 300]].map(-> ellipse(it.0 + (if it.0 < 150 => -10 else 10), it.1, 9, 4, F)).join('') +
    line(150, 115, 150, 175, S) +
    poly([[118, 178], [182, 178], [150, 300]], S) + line(150, 178, 150, 300, T) +
    circle(150, 330, 24, S) + rays(150, 330, 32, 44, 16, T)
  'death': ->
    tower(55, 200, 40, 190, S) + tower(205, 200, 40, 190, S) +
    line(30, 340, 270, 340, S) + pth('M110,340 A40,40 0 0 1 190,340', {fill: 'rgba(226,195,118,0.25)', stroke: GOLD, 'stroke-width': 2.2}) +
    [0 til 7].map((i) ->
      a = (-180 + 15 + i * 25) * Math.PI / 180
      line(150 + 50 * Math.cos(a), 340 + 50 * Math.sin(a), 150 + 68 * Math.cos(a), 340 + 68 * Math.sin(a), T)
    ).join('') +
    pth('M40,380 Q150,365 260,380', T) + rose(150, 400, 30)
  'temperance': ->
    rect(105, 100, 90, 90, S) + poly([[150, 115], [180, 175], [120, 175]], S) +
    cup(85, 300, 1.5) + cup(215, 250, 1.5) +
    pth('M100,272 C130,260 170,250 200,232', {fill: 'none', stroke: GOLD, 'stroke-width': 3}) +
    pth('M102,280 C132,270 172,258 200,240', {fill: 'none', stroke: GOLD, 'stroke-width': 1.2, 'stroke-dasharray': '4 5'}) +
    pth('M40,410 Q70,395 100,410 T160,410 T220,410 T280,410', T) + pth('M40,425 Q70,410 100,425 T160,425 T220,425 T280,425', T)
  'the-devil': ->
    link = (x) -> ellipse(x, 360, 16, 26, S) + ellipse(x, 400, 10, 16, S)
    circle(150, 200, 72, S) + poly([1, 4, 2, 0, 3].map((i) ->
      a = (i * 72 + 90) * Math.PI / 180
      [150 + 70 * Math.cos(a), 200 + 70 * Math.sin(a)]
    ), {fill: 'none', stroke: GOLD, 'stroke-width': 2.2, 'stroke-linejoin': 'round'}) +
    line(70, 322, 230, 322, {stroke: GOLD, 'stroke-width': 5, 'stroke-linecap': 'round'}) + line(150, 272, 150, 322, S) +
    link(105) + link(195)
  'the-tower': ->
    sparks = [[60, 200], [90, 270], [70, 340], [230, 230], [245, 300], [215, 370], [55, 400], [250, 410]].map(-> poly([[it.0, it.1 - 8], [it.0 + 4, it.1], [it.0, it.1 + 8], [it.0 - 4, it.1]], F)).join('')
    poly([[125, 175], [175, 175], [190, 430], [110, 430]], S) + [0 til 4].map((i) -> rect(130 + i * 11, 162, 8, 13, S)).join('') +
    rect(142, 220, 16, 26, S) + rect(135, 300, 14, 22, S) + rect(155, 360, 14, 22, S) +
    pline([[255, 90], [205, 140], [225, 145], [170, 200]], {stroke: GOLD, 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'miter'}) +
    g('rotate(28 200 150)', crown(200, 150, 40, 3, S)) + sparks
  'the-star': ->
    small = [[70, 120], [230, 120], [50, 210], [250, 210], [80, 290], [220, 290], [150, 80]]
    star(150, 200, 62, 20, 8, F) + star(150, 200, 40, 12, 8, {fill: '#2b2160'}) + circle(150, 200, 6, F) +
    small.map(-> star(it.0, it.1, 12, 4, 8, F)).join('') +
    pth('M30,370 Q60,355 90,370 T150,370 T210,370 T270,370', S) + pth('M30,395 Q60,380 90,395 T150,395 T210,395 T270,395', T) + pth('M30,420 Q60,405 90,420 T150,420 T210,420 T270,420', T)
  'the-moon': ->
    drops = [[110, 230], [190, 225], [150, 245], [125, 205], [175, 200]].map(-> pth("M#{it.0},#{it.1 - 7} Q#{it.0 + 5},#{it.1 + 2} #{it.0},#{it.1 + 5} Q#{it.0 - 5},#{it.1 + 2} #{it.0},#{it.1 - 7}Z", F)).join('')
    circle(150, 150, 48, {fill: 'rgba(226,195,118,0.12)', stroke: GOLD, 'stroke-width': 1}) + rays(150, 150, 56, 70, 24, T) + crescent(140, 150, 40, {fill: GOLD}) +
    drops + tower(40, 270, 34, 130, S) + tower(226, 270, 34, 130, S) +
    pth('M150,440 C110,420 190,390 150,370 C115,350 175,330 150,300', {fill: 'none', stroke: GOLD, 'stroke-width': 1.6, 'stroke-dasharray': '4 5'}) +
    pth('M30,430 Q60,420 90,430', T) + pth('M210,430 Q240,420 270,430', T)
  'the-sun': ->
    rr = [0 til 16].map((i) ->
      a = i * 22.5 * Math.PI / 180
      if i % 2 => line(150 + 66 * Math.cos(a), 200 + 66 * Math.sin(a), 150 + 100 * Math.cos(a), 200 + 100 * Math.sin(a), S)
      else
        # 波浪光芒
        d = [0 til 4].map((j) ->
          r = 66 + j * 9
          o = if j % 2 => 6 else -6
          "#{f 150 + r * Math.cos(a) - o * Math.sin(a)},#{f 200 + r * Math.sin(a) + o * Math.cos(a)}"
        ).join(' ')
        "<polyline points=\"#d\" fill=\"none\" stroke=\"#GOLD\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>"
    ).join('')
    flower = (x, y) -> [0 til 10].map((i) -> ellipse(x, y - 13, 4, 9, {fill: GOLD, transform: "rotate(#{i * 36} #x #y)"})).join('') + circle(x, y, 8, {fill: '#5a3d12', stroke: GOLD, 'stroke-width': 1.5}) + line(x, y + 22, x, 440, S)
    circle(150, 200, 56, F) + rr + flower(85, 380) + flower(150, 360) + flower(215, 380)
  'judgement': ->
    flag = rect(118, 175, 50, 40, {fill: '#f4ecd8', stroke: GOLD, 'stroke-width': 1.5}) + line(143, 180, 143, 210, {stroke: '#a8332a', 'stroke-width': 4}) + line(125, 195, 161, 195, {stroke: '#a8332a', 'stroke-width': 4})
    rays(150, 120, 26, 40, 12, T) + circle(150, 120, 20, S) +
    poly([[70, 110], [80, 104], [195, 190], [178, 205]], S) + ellipse(186, 198, 12, 18, {fill: 'none', stroke: GOLD, 'stroke-width': 2.2, transform: 'rotate(-37 186 198)'}) + flag +
    [[95, 300], [150, 280], [205, 300]].map(-> circle(it.0, it.1, 12, S) + line(it.0, it.1 + 12, it.0, 380, S) + line(it.0 - 18, it.1 + 4, it.0 - 8, it.1 + 26, S) + line(it.0 + 18, it.1 + 4, it.0 + 8, it.1 + 26, S)).join('') +
    pth('M30,385 Q60,370 90,385 T150,385 T210,385 T270,385', S) + pth('M30,410 Q60,395 90,410 T150,410 T210,410 T270,410', T) + pth('M30,435 Q60,420 90,435 T150,435 T210,435 T270,435', T)
  'the-world': ->
    leaves = [0 til 28].map((i) ->
      a = i * 360 / 28 * Math.PI / 180
      x = 150 + 72 * Math.cos(a)
      y = 265 + 112 * Math.sin(a)
      ellipse(x, y, 7, 3.5, {fill: GOLD, transform: "rotate(#{f(i * 360 / 28 + 90 + 30)} #{f x} #{f y})"})
    ).join('')
    ribbon = (y) -> pth("M130,#{y - 10} L170,#{y + 10} M130,#{y + 10} L170,#{y - 10}", {stroke: '#a8332a', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round'})
    ellipse(150, 265, 72, 112, S) + ellipse(150, 265, 62, 102, T) + leaves + ribbon(153) + ribbon(377) +
    star(150, 265, 22, 9, 8, F) +
    [[50, 115], [250, 115], [50, 415], [250, 415]].map(-> circle(it.0, it.1, 16, S) + circle(it.0, it.1, 5, F)).join('')

# 牌框: 底色漸層, 金色外框, 上方編號, 下方裝飾. id 用在漸層的 id 上 ( 同頁多張 inline 時不衝突 )
frame = (id, th, label, body) ->
  c = th.c
  bg = "<defs><linearGradient id=\"g-#id\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#{th.bg.0}\"/><stop offset=\"1\" stop-color=\"#{th.bg.1}\"/></linearGradient></defs>"
  # 背景的小星點 ( 固定位置, 每張一樣 )
  dots = [[40, 100], [262, 92], [48, 260], [255, 300], [70, 430], [235, 445], [150, 455], [30, 180], [272, 200]].map(-> circle(it.0, it.1, 1.2, {fill: c, opacity: 0.5})).join('')
  top = if label =>
    line(40, 52, 110, 52, {stroke: c, 'stroke-width': 1}) + line(190, 52, 260, 52, {stroke: c, 'stroke-width': 1}) +
    "<text x=\"150\" y=\"61\" text-anchor=\"middle\" font-family=\"Georgia,'Times New Roman',serif\" font-size=\"26\" letter-spacing=\"2\" fill=\"#c\">#label</text>"
  else ''
  bottom = line(60, 470, 130, 470, {stroke: c, 'stroke-width': 1}) + line(170, 470, 240, 470, {stroke: c, 'stroke-width': 1}) + poly([[150, 462], [158, 470], [150, 478], [142, 470]], {fill: c})
  """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 #W #H" width="#W" height="#H">#bg<rect width="#W" height="#H" rx="18" fill="url(\#g-#id)"/><rect x="10" y="10" width="280" height="480" rx="12" fill="none" stroke="#c" stroke-width="2"/><rect x="17" y="17" width="266" height="466" rx="8" fill="none" stroke="#c" stroke-width="0.7" opacity="0.7"/>#dots#top#body#bottom</svg>"""

out = (slug, svg) -> fs.write-file-sync path.join(des, "#{slug}.svg"), svg

# 大阿爾克那
for slug, i in <[the-fool the-magician the-high-priestess the-empress the-emperor the-hierophant the-lovers the-chariot strength the-hermit wheel-of-fortune justice the-hanged-man death temperance the-devil the-tower the-star the-moon the-sun judgement the-world]>
  out slug, frame(slug, THEME.major, ROMAN[i], MAJOR[slug]!)

# 小阿爾克那
RANKS = <[ace two three four five six seven eight nine ten page knight queen king]>
for suit in <[wands cups swords pentacles]>
  th = THEME[suit]
  c = th.c
  for rank, i in RANKS
    slug = "#{rank}-of-#{suit}"
    n = i + 1
    body = if n == 1 =>
      # Ace: 單一大符號帶光芒
      circle(150, 265, 92, {fill: 'none', stroke: c, 'stroke-width': 1, opacity: 0.5}) + rays(150, 265, 100, 125, 24, {stroke: c, 'stroke-width': 1.4}) + suit-at(suit, 150, 265, 3.4, c)
    else if n <= 10 =>
      dx = if n <= 3 => 0 else 55
      PIPS[n].map(-> suit-at suit, 150 + it.0 * dx, 262 + it.1 * 140, (if n <= 4 => 1.6 else if n <= 8 => 1.4 else 1.2), c).join('')
    else
      # 宮廷牌: 身分徽記 + 大花色符號
      badge = switch rank
      | \page =>
        pth('M100,140 L200,140 L200,170 L100,170Z', {fill: 'none', stroke: c, 'stroke-width': 2}) + circle(100, 155, 15, {fill: 'none', stroke: c, 'stroke-width': 2}) + circle(200, 155, 15, {fill: 'none', stroke: c, 'stroke-width': 2}) + line(120, 152, 180, 152, {stroke: c, 'stroke-width': 1}) + line(120, 160, 170, 160, {stroke: c, 'stroke-width': 1})
      | \knight =>
        pth('M118,110 L182,110 L182,150 Q182,185 150,200 Q118,185 118,150Z', {fill: 'none', stroke: c, 'stroke-width': 2.2}) + line(150, 118, 150, 188, {stroke: c, 'stroke-width': 1.2}) + line(126, 145, 174, 145, {stroke: c, 'stroke-width': 1.2})
      | \queen => crown(150, 180, 80, 3, {fill: 'none', stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round'})
      | \king => crown(150, 180, 100, 5, {fill: 'none', stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round'})
      badge + circle(150, 320, 85, {fill: 'none', stroke: c, 'stroke-width': 1, opacity: 0.5}) + suit-at(suit, 150, 320, 2.8, c)
    label = if n <= 10 => ROMAN[n] else ''
    # 宮廷牌上方不放編號, 放一個小花色符號
    svg = frame slug, th, label, body
    if n > 10 => svg = svg.replace '</svg>', suit-at(suit, 150, 55, 0.55, c) + line(40, 55, 120, 55, {stroke: c, 'stroke-width': 1}) + line(180, 55, 260, 55, {stroke: c, 'stroke-width': 1}) + '</svg>'
    out slug, svg

# 牌背: 對稱的日月與星圖樣
back-body = (
  [0 til 3].map((i) -> rect(30 + i * 10, 30 + i * 10, 240 - i * 20, 440 - i * 20, {rx: 6, fill: 'none', stroke: GOLD, 'stroke-width': 0.8, opacity: 0.6})).join('') +
  circle(150, 250, 80, S) + circle(150, 250, 64, T) + star(150, 250, 60, 24, 8, {fill: 'none', stroke: GOLD, 'stroke-width': 1.4}) + circle(150, 250, 16, F) +
  rays(150, 250, 88, 108, 32, T) +
  crescent(140, 105, 24, {fill: GOLD}) + g('rotate(180 150 395)', crescent(140, 395, 24, {fill: GOLD})) +
  [[80, 160], [220, 160], [80, 340], [220, 340], [150, 150], [150, 350]].map(-> star(it.0, it.1, 7, 2.5, 4, F)).join('')
)
out \back, frame(\back, THEME.major, '', back-body)
console.log "tarot cards -> #des"
