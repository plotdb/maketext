// 擲筊場景 ( maketext.io /fortune/moon-blocks/, /fortune/fortune-sticks/ ), 改自 bindo.la 的擲筊展示
/* 兩片茭杯 + 紅磚地 + 後方供桌 ( 香爐、燭台, 可選籤筒 )
 - 物理與 shader 共用同一個茭杯 SDF ( shape.js ), 結果由物理決定, 不是先抽好再演
 - 比原版輕: 不做光束體積與香煙, 陰影步數較少, 只在有東西在動時才繪製 ( lib/stage.js )
 用法:
   import {makeScene} from './scene.js';
   var scene = makeScene({tube: true, audio: makeAudio()});   // tube: 供桌上放籤筒 ( 求籤頁 )
   var stage = makeStage(box, scene);  var jb = stage.inst;
   jb.toss().then(function(r) { ... });   // r: 'sheng' 聖筊 / 'xiao' 笑筊 / 'yin' 陰筊 / 'li' 立筊
   jb.shake().then(...);                  // 搖籤筒, 一支籤升起 ( tube: true 才有 )
   jb.putBack();                          // 籤放回籤筒, 相機回到茭杯 */
import {V, Q, M} from '../lib/vec.js';
import {sdBox} from '../lib/sdf.js';
import {makeBody, makeWorld, shapeOrigin} from '../lib/physics.js';
import {JB, JB_HALF, jiaobeiSdf} from './shape.js';

var TOP = .9;                   // 供桌桌面高度
var ALTAR_Z = -2.35;            // 供桌中心 z
var TUBE = [1.15, TOP, -2.3];   // 籤筒位置
var RING = [0, .1, 1.8];       // 茭杯活動範圍 ( 看不見的圓形邊界: 中心 x, z, 半徑 )

var f = function(v) { return v.toFixed(4); };

function mapGlsl(tube) { return `
uniform float uShake;       // 籤筒搖動角度
uniform float uStickRise;   // 被抽出的籤 0..1
#define HAS_TUBE ${tube ? 1 : 0}
const float TOP = ${f(TOP)};
const float ALTAR_Z = ${f(ALTAR_Z)};
const vec3 TUBE = vec3(${TUBE.map(f).join(',')});
const float JB_A = ${f(JB.A)}, JB_B = ${f(JB.B)}, JB_C = ${f(JB.C)}, JB_RB = ${f(JB.RB)}, JB_K = ${f(JB.K)};

/* 茭杯: 先把空間 "反向彎曲" ( 圓周 -> 直線 ), 再放一個被平面切一半的橢球
 彎曲在內側把弧長拉長了 RB / r 倍, 距離會高估, 乘回 r / RB 修正 */
float sdJiaobei(vec3 p) {
  vec2 d = vec2(p.x, p.z - JB_RB);
  float r = length(d);
  vec3 q = vec3(atan(d.x, -d.y) * JB_RB, p.y, JB_RB - r);
  return smax(sdEllipsoid(q, vec3(JB_A, JB_B, JB_C)), q.y, JB_K) * clamp(r / JB_RB, .4, 1.);
}

// 香爐: 橢球切平 + 口緣圓環 + 三足
float sdCenser(vec3 q) {
  float bowl = smax(sdEllipsoid(q - vec3(0, .24, 0), vec3(.34, .24, .34)), q.y - .37, .03);
  float rim = sdTorus(q - vec3(0, .37, 0), .3, .03);
  float feet = 1e5;
  for(int i = 0; i < 3; i++) {
    float a = float(i) * 2.0944 + 1.5708;
    feet = min(feet, sdEllipsoid(q - vec3(cos(a) * .22, .04, sin(a) * .22), vec3(.06)));
  }
  return min(smin(bowl, rim, .03), feet);
}

#if HAS_TUBE
// 籤筒 ( 本地座標, 原點在筒底 )
vec2 sdTube(vec3 q) {
  q.xy = rot2(uShake) * q.xy;
  float tube = max(sdCyl(q - vec3(0, .3, 0), .2, .3), -sdCyl(q - vec3(0, .37, 0), .17, .3));
  vec2 res = vec2(tube, 8.);
  // 竹籤: 極座標重複 = 一根籤的 SDF 複製成一圈, 成本跟一根一樣
  float a = atan(q.z, q.x), r = length(q.xz);
  for(int ring = 0; ring < 2; ring++) {
    float N = ring == 0 ? 11. : 5., R = ring == 0 ? .115 : .055;
    float sec = 6.28318 / N, id = floor(a / sec + .5), aa = a - id * sec;
    vec3 s = vec3(r * cos(aa) - R, q.y, r * sin(aa));
    float top = .8 + .1 * hash1(id * 7.3 + float(ring) * 31.);
    float d = sdBox(s - vec3(0, (top + .1) * .5, 0), vec3(.005, (top - .1) * .5, .018)) * .9;
    res = opU(res, vec2(d, 9.));
  }
  // 被抽出的那支
  float rise = uStickRise * .55, top = .86 + rise;
  float d = sdBox(q - vec3(0, (top + .1 + rise) * .5, 0), vec3(.019, (top - .1 - rise) * .5, .005));
  return opU(res, vec2(d, 10.));
}
#endif

vec2 sdAltar(vec3 p) {
  vec2 res = vec2(sdRoundBox(p - vec3(0, TOP * .5, ALTAR_Z), vec3(2.2, TOP * .5, .5), .03), 4.);
  res = opU(res, vec2(sdRoundBox(p - vec3(0, TOP - .03, ALTAR_Z), vec3(2.32, .03, .6), .015), 4.));
  // 香爐 + 三支香
  vec3 c = p - vec3(-.15, TOP, ALTAR_Z);
  if(sdBox(c - vec3(0, .5, 0), vec3(.5, .55, .45)) < .1) {
    res = opU(res, vec2(sdCenser(c), 5.));
    for(int i = -1; i <= 1; i++) {
      float x = float(i) * .06;
      res = opU(res, vec2(sdCapsule(c, vec3(x, .3, 0), vec3(x * 1.8, .85, -.02 * float(i * i)), .013), 7.));
    }
  }
#if HAS_TUBE
  vec3 t = p - TUBE;
  float tb = sdCyl(t - vec3(0, .75, 0), .27, .8);
  res = opU(res, tb > .2 ? vec2(tb, 8.) : sdTube(t));
#endif
  // 燭台 ( 左右對稱 )
  vec3 k = vec3(abs(p.x) - 1.85, p.y - TOP, p.z - ALTAR_Z - .05);
  float brass = min(sdCyl(k - vec3(0, .035, 0), .11, .035), sdCyl(k - vec3(0, .14, 0), .026, .1));
  brass = smin(brass, sdCyl(k - vec3(0, .25, 0), .095, .013), .03);
  res = opU(res, vec2(brass, 5.));
  res = opU(res, vec2(sdCyl(k - vec3(0, .45, 0), .055, .2), 11.));
  return res;
}

vec2 map(vec3 p) {
  vec2 res = vec2(p.y, 1.);
  for(int i = 0; i < 2; i++) {
    vec3 q = uBodyRot[i] * (p - uBodyPos[i]);
    float b = length(q) - .9;
    // 包圍球門檻不能太小, 否則距離場不連續, 軟陰影會出現弧形斷痕
    res = opU(res, vec2(b > .6 ? b : sdJiaobei(q) * gWarpK, 2. + float(i)));
  }
  float ab = sdBox(p - vec3(0, 1.1, ALTAR_Z), vec3(2.5, 1.15, .8));
  res = opU(res, ab > .3 ? vec2(ab, 4.) : sdAltar(p));
  res = opU(res, vec2(p.z - ALTAR_Z + .9, 14.));
  return res;
}
`; }

var RENDER = `
const vec3 LDIR = normalize(vec3(-.45, .8, .5));
const vec3 CANDLE = vec3(1.85, TOP + .7, ALTAR_Z + .05);
const vec3 TIP = vec3(-.15, TOP + .85, ALTAR_Z);

void material(vec3 p, vec3 n, float id, out vec3 base, out float gloss, out vec3 emis) {
  gloss = 0.; emis = vec3(0.);
  if(id < 1.5) {
    // 紅磚地: 方格 + 每格色差 + 灰縫
    vec2 g = p.xz / .8, cell = floor(g), fr = fract(g);
    float h = hash2(cell);
    base = mix(vec3(.60, .29, .19), vec3(.74, .40, .25), h) * (.9 + .2 * noise2(p.xz * 6.));
    float grout = min(min(fr.x, 1. - fr.x), min(fr.y, 1. - fr.y));
    base = mix(vec3(.30, .18, .14), base, smoothstep(.015, .035, grout));
  } else if(id < 3.5) {
    // 茭杯: 凸面亮紅漆, 平面淡朱色帶木紋
    int i = int(id - 2.);
    vec3 q = uBodyRot[i] * (p - uBodyPos[i]);
    float flat_ = smoothstep(-.035, -.012, q.y);
    vec3 grain = vec3(.9, .5, .3) * (.9 + .12 * sin(q.x * 40. + noise2(q.xz * 8.) * 4.));
    base = mix(vec3(.62, .05, .03), grain * vec3(1., .92, .85), flat_);
    gloss = mix(1., .2, flat_);
  } else if(id < 4.5) {
    // 供桌: 暗紅漆, 正面桌裙 + 金色繡帶
    base = vec3(.40, .07, .05);
    gloss = .5;
    if(p.z > ALTAR_Z + .48 && p.y < TOP - .07) {
      base = vec3(.68, .1, .07);
      float band = step(.58, p.y) * step(p.y, .72);
      float wave = step(.5, fract(p.x * 2.5 + .3 * sin(p.y * 30.)));
      base = mix(base, mix(vec3(.85, .6, .2), vec3(.7, .42, .12), wave), band);
      base = mix(base, vec3(.85, .6, .2), step(abs(p.y - .1), .025));
      gloss = .1;
    }
  } else if(id < 5.5) {
    base = vec3(.78, .54, .22);
    gloss = 1.;
    vec3 c = p - vec3(-.15, TOP, ALTAR_Z);
    if(c.y > .35 && length(c.xz) < .27) { base = vec3(.55, .52, .48); gloss = 0.; }
  } else if(id < 7.5) {
    base = mix(vec3(.55, .1, .07), vec3(.42, .3, .22), step(TOP + .5, p.y));
    emis = vec3(1., .35, .1) * smoothstep(TIP.y - .05, TIP.y - .01, p.y) * 2.;
  } else if(id < 8.5) {
    base = vec3(.78, .58, .3);
    float y = p.y - TUBE.y;
    base *= 1. - .35 * (step(abs(y - .1), .02) + step(abs(y - .5), .02));
    gloss = .4;
  } else if(id < 10.5) {
    base = vec3(.88, .74, .48);
    float tipY = TUBE.y + (id > 9.5 ? .86 + uStickRise * .55 : .8);
    base = mix(base, vec3(.75, .1, .06), smoothstep(tipY - .09, tipY - .08, p.y));
    if(id > 9.5) emis = vec3(.3, .2, .08) * uStickRise;
  } else if(id < 11.5) {
    base = vec3(.8, .13, .08);
    emis = vec3(.5, .15, .05) * smoothstep(TOP + .5, TOP + .65, p.y);
  } else {
    // 後牆: 深色木板 + 金色橫帶
    base = vec3(.24, .1, .07) * (.85 + .3 * smoothstep(.04, .07, abs(fract(p.x / .6) - .5)));
    base = mix(base, vec3(.7, .5, .18), step(abs(p.y - 2.2), .07));
  }
}

vec3 pointLight(vec3 p, vec3 n, vec3 L, vec3 c, float k) {
  vec3 l = L - p;
  float dd = dot(l, l);
  return c * smoothstep(-.1, .4, dot(n, l * inversesqrt(dd))) / (1. + dd * k);
}

vec3 shade(vec3 p, vec3 n, vec3 rd, float id) {
  vec3 base, emis;
  float gloss;
  material(p, n, id, base, gloss, emis);
  float dif = dot(n, LDIR);
  float sh = dif > 0. ? softShadow(p + n * .025, LDIR, 9., 6.) : 0.;
  // 插畫感: 漫射分兩階, 陰影邊緣收窄
  float toon = smoothstep(-.02, .08, dif) * .65 + smoothstep(.42, .55, dif) * .35;
  float lit = toon * smoothstep(.2, .55, sh);
  vec3 key = vec3(1., .86, .66) * 1.45 * lit;
  float ao = calcAO(p, n);
  // 陰影偏紫, 受光偏暖
  vec3 amb = mix(vec3(.16, .09, .13), vec3(.34, .24, .2), n.y * .5 + .5) * (.4 + .6 * ao);
  vec3 pl = pointLight(p, n, CANDLE, vec3(1., .62, .3) * 1.1, 1.2);
  pl += pointLight(p, n, CANDLE * vec3(-1, 1, 1), vec3(1., .62, .3) * 1.1, 1.2);
  vec3 col = base * (key + amb + pl * ao);
  // 硬邊高光 + 漆面反射暖光 + 輪廓光
  vec3 h = normalize(LDIR - rd);
  float fre = pow(1. - max(dot(n, -rd), 0.), 4.);
  col += gloss * smoothstep(.985, .993, dot(n, h)) * lit * vec3(1., .92, .78) * 1.5;
  vec3 r = reflect(rd, n);
  col += gloss * (.04 + .5 * fre) * mix(vec3(.06, .03, .03), vec3(.9, .6, .35), smoothstep(.0, .8, r.y)) * .45;
  col += base * fre * .4 * vec3(1., .7, .45);
  return col + emis;
}

// 點狀光暈 ( 火焰 / 香頭 ), 被物體擋住就不畫
vec3 glow(vec3 ro, vec3 rd, float tEnd, vec3 P, vec3 c, vec3 r) {
  float tc = dot(P - ro, rd);
  if(tc < 0. || tc > tEnd + .05) return vec3(0.);
  vec3 d = (ro + rd * tc - P) / r;
  return c * exp(-dot(d, d));
}

vec3 render(vec3 ro, vec3 rd) {
  gShadowSteps = 40;
  vec4 h = march(ro, rd, 30., true);
  float tEnd = h.x < 0. ? 30. : h.x;
  vec3 col = vec3(.08, .04, .03);
  if(h.x > 0.) {
    vec3 p = ro + rd * h.x;
    col = shade(p, calcNormal(p), rd, h.y);
    col = mix(col, vec3(.06, .03, .02), 1. - exp(-.003 * h.x * h.x));
  }
  // 墨線輪廓
  col = mix(col, vec3(.12, .05, .04), h.z * .85);
  for(int s = -1; s <= 1; s += 2) {
    vec3 c = CANDLE * vec3(float(s), 1, 1);
    col += glow(ro, rd, tEnd + .3, c, vec3(1., .75, .35) * 1.8, vec3(.03, .07, .03));
    col += glow(ro, rd, tEnd + .3, c, vec3(1., .5, .2) * .22, vec3(.22));
  }
  for(int i = -1; i <= 1; i++) {
    vec3 tp = TIP + vec3(float(i) * .06 * 1.8, 0., -.02 * float(i * i));
    col += glow(ro, rd, tEnd + .02, tp, vec3(1., .4, .1) * 1.2, vec3(.018));
  }
  // 色調: 柔和的 S 曲線 + 暗角
  col = col / (1. + col * .55);
  col = pow(clamp(col, 0., 1.), vec3(1. / 2.1));
  col = mix(col, col * col * (3. - 2. * col), .55);
  vec2 sc = gl_FragCoord.xy / uRes - .5;
  col *= 1. - .5 * dot(sc, sc);
  return col;
}
`;

/* ---------- 物理環境: 地面 + 供桌 + 看不見的圓形邊界 ---------- */
function worldSdf(p) {
  var altar = sdBox([p[0], p[1] - TOP / 2, p[2] - ALTAR_Z], [2.32, TOP / 2, .6]);
  var dx = p[0] - RING[0], dz = p[2] - RING[1];
  var ring = RING[2] - Math.sqrt(dx * dx + dz * dz);
  return Math.min(p[1], altar, ring);
}

// 本地 +y ( 平面法線 ) 的世界 y 分量: 朝上 = 平面 ( F ), 朝下 = 凸面 ( C ), 接近水平 = 立起 ( E ).
// 斜靠在另一片上 ( |u| 約 0.2 ~ 0.5 ) 依正負判定, 否則立筊會太常出現 ( 約 5% ), 現在約 1%
function classify(b) {
  var u = b.R[4];
  return Math.abs(u) < .12 ? 'E' : (u > 0 ? 'F' : 'C');
}

// 兩片茭杯共用的質量性質與表面取樣點 ( 計算較久, 只算一次 )
var shapeCache = null;
function shapeProps() {
  if(!shapeCache) {
    var b = makeBody({sdf: jiaobeiSdf, half: JB_HALF, mass: 1, spacing: .07});
    shapeCache = {com: b.com, inertia: M.inv(b.Iinv), points: b.points.map(function(p) { return V.add(p, b.com); })};
  }
  return shapeCache;
}

export function makeScene(opt) {
  opt = opt || {};
  var tube = !!opt.tube;
  return {
    id: 'jiaobei' + (tube ? '-tube' : ''),
    glsl: {map: mapGlsl(tube), render: RENDER},
    create: function(app) { return create(app, opt); }
  };
}

function create(app, opt) {
  var audio = opt.audio;
  var world = makeWorld({gravity: 30, sdf: worldSdf, mu: .55, linDamp: .002, angDamp: .004});
  var sp = shapeProps();
  // 質心往平面側移 0.03: 純幾何時平面朝上的機率約 68% ( 陰筊只有 5~10% ), 移動後約 聖 43% / 笑 38% / 陰 19% ( 模擬 150 次 )
  var mk = function(name) {
    return makeBody({name: name, sdf: jiaobeiSdf, half: JB_HALF, mass: 1, mu: .5, rest: .35,
      com: V.add(sp.com, [0, .03, 0]), inertia: sp.inertia, points: sp.points});
  };
  var bodies = [world.add(mk('jb0')), world.add(mk('jb1'))];
  // 初始: 一平一凸躺在地上
  bodies[0].pos = [-.55, .099, .35];
  bodies[0].q = Q.mul(Q.axisAngle([0, 1, 0], .4), Q.axisAngle([1, 0, 0], Math.PI));
  bodies[1].pos = [.55, .158, .55];
  bodies[1].q = Q.axisAngle([0, 1, 0], -.5);
  bodies.forEach(function(b) { b.R = Q.mat(b.q); });
  world.wake();

  world.onImpact = function(e) {
    if(audio) { audio.impact(e.b ? 'woodWood' : 'woodStone', e.strength, Math.max(-1, Math.min(1, e.point[0] / 2)), 7); }
  };

  var st = {throwing: false, resolve: null, timer: 0, shake: 0, rise: 0, drawT: -1, drawResolve: null};

  function result() {
    var c = bodies.map(classify).sort().join('');
    return c.indexOf('E') >= 0 ? 'li' : c == 'CF' ? 'sheng' : c == 'FF' ? 'xiao' : 'yin';
  }
  function finish() {
    if(!st.throwing) { return; }
    st.throwing = false;
    var r = result();
    if(r == 'sheng' && audio) { audio.bell(.45); }
    if(st.resolve) { var f = st.resolve; st.resolve = null; f(r); }
  }
  world.onSleep = finish;

  // 保險計時: 分頁隱藏時不算 ( 繪製本來就暫停, 回來後會接著動 ), 顯示中逾時才執行 fn
  function later(fn, ms) {
    setTimeout(function() { if(document.hidden) { later(fn, ms); } else { fn(); } }, ms);
  }

  // 兩片平面相對合在手中, 從鏡頭前方拋出
  function toss() {
    if(st.throwing) { return Promise.reject(new Error('busy')); }
    if(audio) { audio.ensure(); }
    var rnd = app.rnd;
    var tilt = Q.axisAngle([rnd() - .5, rnd() - .5, rnd() - .5], (rnd() - .5) * .8);
    var fwd = [(rnd() - .5) * 1., .8 + rnd() * 1.1, -2.1 - rnd() * 1.1], h = rnd() * .3;
    bodies.forEach(function(b, i) {
      var s = i ? 1 : -1;
      var q0 = Q.mul(tilt, Q.axisAngle([0, 0, 1], -s * Math.PI / 2));
      b.q = Q.mul(Q.axisAngle([rnd() - .5, rnd() - .5, rnd() - .5], rnd() * .05), q0);
      b.pos = V.add([0, 1.9 + h, 1.15], M.mv(Q.mat(tilt), [s * .16, 0, 0]));
      b.vel = V.add(fwd, [s * (.4 + rnd() * .6), (rnd() - .5) * .5, (rnd() - .5) * .6]);
      var R = Q.mat(b.q), Iw = M.inv(M.mm(M.mm(R, b.Iinv), M.t(R)));
      var w = [-6.4 - rnd() * 9.6, (rnd() - .5) * 13, (rnd() - .5) * 13];
      b.L = M.mv(Iw, w);
    });
    world.wake();
    st.throwing = true;
    st.timer = 0;
    app.kick();
    var id = st.id = (st.id || 0) + 1;
    later(function() { if(st.throwing && st.id == id) { world.sleeping = true; finish(); app.kick(); } }, 12000);
    return new Promise(function(res) { st.resolve = res; });
  }

  // 搖籤筒 ( 約 2.6 秒 ), 最後一支籤升起
  function shake() {
    if(!opt.tube) { return Promise.resolve(); }
    st.drawT = 0;
    st.rise = 0;
    if(audio) { audio.ensure(); audio.rattle(1.5); }
    app.cam.goal = tubeCam();
    app.kick();
    // 保險: 繪製迴圈若被暫停 ( 分頁切換等 ) 而一直沒結束, 時間到直接完成
    var id = st.id = (st.id || 0) + 1;
    later(function() {
      if(st.drawResolve && st.id == id) { var f = st.drawResolve; st.drawResolve = null; st.shake = 0; st.rise = 1; app.kick(); f(); }
    }, 5000);
    return new Promise(function(res) { st.drawResolve = res; });
  }
  function putBack() {
    st.rise = 0;
    st.drawT = -1;
    app.cam.goal = defaultCam();
    app.kick();
  }

  function update(dt) {
    world.step(dt);
    if(st.throwing) {
      // 保險: 一直沒有靜止 ( 例如卡在邊界抖動 ) 就直接判定
      st.timer += dt;
      if(st.timer > 9) { world.sleeping = true; finish(); }
    }
    if(st.drawT >= 0 && st.drawResolve) {
      st.drawT += dt;
      var t = st.drawT, env = Math.min(1, t / .2) * (1 - Math.min(1, Math.max(0, (t - 1.3) / .3)));
      st.shake = Math.sin(t * 24) * .13 * env;
      var k = Math.min(1, Math.max(0, (t - 1.45) / .5));
      st.rise = k * k * (3 - 2 * k);
      if(t > 1.5 && t - dt <= 1.5 && audio) { audio.impact('woodWood', 2.5, .4, 7); }
      if(t > 2.4) { var f = st.drawResolve; st.drawResolve = null; st.shake = 0; f(); }
    }
  }

  function uniforms(r) {
    var pos = [], rot = [];
    bodies.forEach(function(b) {
      pos.push.apply(pos, shapeOrigin(b));
      rot.push.apply(rot, b.R);   // row-major 上傳 = 轉置 = world -> 形狀
    });
    r.set('uBodyPos', '3fv', pos);
    r.set('uBodyRot', 'm3v', rot);
    r.set('uShake', '1f', st.shake);
    r.set('uStickRise', '1f', st.rise);
  }

  function defaultCam() { return {target: [0, .45, -.55], dist: 5.6, pitch: .52, yaw: 0}; }
  function tubeCam() { return {target: [TUBE[0] - .15, TUBE[1] + .6, TUBE[2]], dist: 3.2, pitch: .3, yaw: -.22}; }

  return {
    camera: defaultCam(),
    update: update,
    uniforms: uniforms,
    toss: toss,
    shake: shake,
    putBack: putBack,
    busy: function() { return st.throwing || !!st.drawResolve; },
    active: function() { return !world.sleeping || !!st.drawResolve; },
    dispose: function() {}
  };
}
