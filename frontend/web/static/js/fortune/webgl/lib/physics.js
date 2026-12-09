// 通用 WebGL2 / SDF 工具 ( 取自 bindo.la 的擲筊展示, 與場景無關, 其他頁面可直接 import ). 整體用法見 ./stage.js 檔頭
/* 通用剛體物理 ( SDF 碰撞 )
 - 物體 = 一個 SDF 形狀 + 表面取樣點. 碰撞 = 取樣點落入對方 ( 或環境 ) 的 SDF 內.
 - 法線 = 對方 SDF 的梯度, 所以碗、弧面、月牙形等任意形狀都能直接碰撞.
 - 解算: sequential impulse ( 累積衝量 + 夾值 ), 庫侖摩擦, 位置投影修正.
 - 角動量 L 為狀態量, w = I_world^-1 L, 非等向慣性 ( 例如茭杯的搖晃 ) 自然成立. */
import {V, Q, M} from './vec.js';
import {massProps, surfacePoints, gradient} from './sdf.js';

var uid = 0;
// 接觸偵測提前量: 間隙小於 SLOP 就建立接觸 ( speculative ), 允許以 gap / dt 的速度靠近
var SLOP = 0.01;

/* 建立剛體
 opt:
 - sdf(p): 形狀座標下的距離函數
 - half: 包圍盒半邊長 ( 形狀座標 )
 - mass, material, margin ( 取樣點外擴半徑, 例如圓角方塊用角點 + 圓角半徑 )
 - points: 自訂取樣點 ( 形狀座標 ), 省略則自動在表面取樣 ( 間距 spacing )
 - inertia / com: 自訂慣性 ( 省略則數值積分 ) */
export function makeBody(opt) {
  var mp = opt.inertia ? {com: opt.com || [0, 0, 0], inertia: opt.inertia} : massProps(opt.sdf, opt.half, opt.mass || 1);
  var com = mp.com;
  var pts = opt.points || surfacePoints(opt.sdf, opt.half, opt.spacing || 0.07);
  var local = pts.map(function(p) { return V.sub(p, com); });
  var margin = opt.margin || 0;
  var bound = local.reduce(function(m, p) { return Math.max(m, V.len(p)); }, 0) + margin;
  return {
    id: uid++,
    name: opt.name || 'body',
    sdf: opt.sdf,
    material: opt.material || 'default',
    mass: opt.mass || 1,
    invMass: 1 / (opt.mass || 1),
    Iinv: M.inv(mp.inertia),
    com: com,
    points: local,
    margin: margin,
    bound: bound,
    mu: opt.mu == null ? 0.5 : opt.mu,
    rest: opt.rest == null ? 0.3 : opt.rest,
    pos: [0, 0, 0], q: [1, 0, 0, 0], vel: [0, 0, 0], L: [0, 0, 0],
    R: [1, 0, 0, 0, 1, 0, 0, 0, 1], IinvW: M.inv(mp.inertia), w: [0, 0, 0]
  };
}

// 形狀原點的世界座標 ( 給 shader 用 ): pos - R com
export function shapeOrigin(b) { return V.sub(b.pos, M.mv(b.R, b.com)); }

export function makeWorld(opt) {
  var world = {
    bodies: [],
    gravity: opt.gravity || 30,
    sdf: opt.sdf,              // 環境距離函數 ( 世界座標 )
    material: opt.material || 'floor',
    mu: opt.mu == null ? 0.5 : opt.mu,
    dt: opt.dt || 1 / 240,
    iters: opt.iters || 8,
    linDamp: opt.linDamp == null ? 0.002 : opt.linDamp,
    angDamp: opt.angDamp == null ? 0.004 : opt.angDamp,
    sleepTime: opt.sleepTime || 0.4,
    sleeping: true,
    time: 0,
    acc: 0,
    still: 0,
    lastHit: {},
    onImpact: null,
    onSleep: null,
    onStep: null
  };
  world.add = function(b) { world.bodies.push(b); updateDerived(b); return b; };
  world.wake = function() { world.sleeping = false; world.still = 0; };
  world.step = function(dt) {
    if(world.sleeping) { return; }
    world.acc += dt;
    while(world.acc >= world.dt) {
      substep(world);
      world.acc -= world.dt;
      if(world.sleeping) { world.acc = 0; break; }
    }
  };
  world.bodies.forEach(updateDerived);
  return world;
}

function updateDerived(b) {
  b.R = Q.mat(b.q);
  b.IinvW = M.mm(M.mm(b.R, b.Iinv), M.t(b.R));
  b.w = M.mv(b.IinvW, b.L);
}

function applyImpulse(b, r, J) {
  b.vel = V.add(b.vel, V.mul(J, b.invMass));
  b.L = V.add(b.L, V.cross(r, J));
  b.w = M.mv(b.IinvW, b.L);
}

function pointVel(b, r) { return V.add(b.vel, V.cross(b.w, r)); }

// 沿方向 d 的有效質量倒數
function kTerm(b, r, d) {
  var rd = V.cross(r, d);
  return b.invMass + V.dot(V.cross(M.mv(b.IinvW, rd), r), d);
}

function makeContact(world, a, b, c, n, pen) {
  var gap = Math.max(-pen, 0);
  var rA = V.sub(c, a.pos), rB = b ? V.sub(c, b.pos) : null;
  var vrel = pointVel(a, rA);
  if(b) { vrel = V.sub(vrel, pointVel(b, rB)); }
  var vn0 = V.dot(vrel, n);
  var e = Math.min(a.rest, b ? b.rest : a.rest);
  return {
    a: a, b: b, n: n, c: c, rA: rA, rB: rB, pen: pen, vn0: vn0,
    k: kTerm(a, rA, n) + (b ? kTerm(b, rB, n) : 0),
    target: (vn0 < -0.8 ? -e * vn0 : 0) - gap / world.dt,
    mu: b ? Math.sqrt(a.mu * b.mu) : Math.sqrt(a.mu * (world.muAt ? world.muAt(c) : world.mu)),
    jn: 0, jt: [0, 0, 0]
  };
}

function collide(world) {
  var contacts = [];
  world.bodies.forEach(function(a) {
    // 遠離環境就跳過
    if(world.sdf(a.pos) > a.bound + SLOP + 0.05) { return; }
    a.points.forEach(function(pl) {
      var pw = V.add(a.pos, M.mv(a.R, pl));
      var d = world.sdf(pw) - a.margin;
      if(d >= SLOP) { return; }
      var n = gradient(world.sdf, pw);
      contacts.push(makeContact(world, a, null, V.sub(pw, V.mul(n, a.margin)), n, -d));
    });
  });
  var bs = world.bodies;
  for(var i = 0; i < bs.length; i++) {
    for(var j = i + 1; j < bs.length; j++) {
      if(V.len(V.sub(bs[i].pos, bs[j].pos)) > bs[i].bound + bs[j].bound + SLOP) { continue; }
      pairPoints(world, bs[i], bs[j], contacts);
      pairPoints(world, bs[j], bs[i], contacts);
    }
  }
  return contacts;
}

// a 的取樣點打進 b 的形狀
function pairPoints(world, a, b, contacts) {
  var f = b.sdf, m = a.margin + b.margin;
  a.points.forEach(function(pl) {
    var pw = V.add(a.pos, M.mv(a.R, pl));
    var ps = V.add(M.mtv(b.R, V.sub(pw, b.pos)), b.com);
    var d = f(ps) - m;
    if(d >= SLOP) { return; }
    var n = M.mv(b.R, gradient(f, ps));
    contacts.push(makeContact(world, a, b, V.sub(pw, V.mul(n, a.margin)), n, -d));
  });
}

function solve(c) {
  var a = c.a, b = c.b;
  var vrel = pointVel(a, c.rA);
  if(b) { vrel = V.sub(vrel, pointVel(b, c.rB)); }
  var vn = V.dot(vrel, c.n);
  var jn = Math.max(c.jn + (c.target - vn) / c.k, 0);
  var dj = jn - c.jn;
  c.jn = jn;
  if(dj != 0) {
    applyImpulse(a, c.rA, V.mul(c.n, dj));
    if(b) { applyImpulse(b, c.rB, V.mul(c.n, -dj)); }
  }
  // 摩擦: 切向累積衝量, 長度不超過 mu * jn
  vrel = pointVel(a, c.rA);
  if(b) { vrel = V.sub(vrel, pointVel(b, c.rB)); }
  var vt = V.sub(vrel, V.mul(c.n, V.dot(vrel, c.n)));
  var vtl = V.len(vt);
  if(vtl < 1e-7) { return; }
  var t = V.mul(vt, 1 / vtl);
  var kt = kTerm(a, c.rA, t) + (b ? kTerm(b, c.rB, t) : 0);
  var jt = V.add(c.jt, V.mul(t, -vtl / kt));
  var jl = V.len(jt), lim = c.mu * c.jn;
  if(jl > lim) { jt = V.mul(jt, lim / jl); }
  var dJ = V.sub(jt, c.jt);
  c.jt = jt;
  applyImpulse(a, c.rA, dJ);
  if(b) { applyImpulse(b, c.rB, V.mul(dJ, -1)); }
}

function substep(world) {
  var dt = world.dt;
  world.time += dt;
  world.bodies.forEach(function(b) {
    b.vel[1] -= world.gravity * dt;
    updateDerived(b);
  });
  var contacts = collide(world);
  emitImpacts(world, contacts);
  for(var it = 0; it < world.iters; it++) { contacts.forEach(solve); }

  // 位置投影: 每個物體 ( 對環境 / 對每個物體 ) 取最深的接觸推出去
  var fix = {};
  contacts.forEach(function(c) {
    var key = c.a.id + ':' + (c.b ? c.b.id : 'w');
    if(!fix[key] || fix[key].pen < c.pen) { fix[key] = c; }
  });
  Object.keys(fix).forEach(function(k) {
    var c = fix[k], amt = Math.max(c.pen - 0.002, 0) * 0.5;
    if(amt <= 0) { return; }
    if(!c.b) {
      c.a.pos = V.add(c.a.pos, V.mul(c.n, amt));
    } else {
      var s = c.a.invMass / (c.a.invMass + c.b.invMass);
      c.a.pos = V.add(c.a.pos, V.mul(c.n, amt * s * 0.5));
      c.b.pos = V.sub(c.b.pos, V.mul(c.n, amt * (1 - s) * 0.5));
    }
  });

  var touching = {};
  contacts.forEach(function(c) { touching[c.a.id] = 1; if(c.b) { touching[c.b.id] = 1; } });
  var calm = true;
  world.bodies.forEach(function(b) {
    if(touching[b.id]) {
      b.vel = V.mul(b.vel, 1 - world.linDamp);
      b.L = V.mul(b.L, 1 - world.angDamp);
      b.w = M.mv(b.IinvW, b.L);
    }
    b.pos = V.add(b.pos, V.mul(b.vel, dt));
    var dq = Q.mul([0, b.w[0], b.w[1], b.w[2]], b.q);
    b.q = Q.norm([b.q[0] + 0.5 * dq[0] * dt, b.q[1] + 0.5 * dq[1] * dt, b.q[2] + 0.5 * dq[2] * dt, b.q[3] + 0.5 * dq[3] * dt]);
    if(!touching[b.id] || V.len(b.vel) > 0.06 || V.len(b.w) > 0.15) { calm = false; }
  });
  if(world.onStep) { world.onStep(world, contacts); }
  world.still = calm ? world.still + dt : 0;
  if(world.still > world.sleepTime) {
    world.sleeping = true;
    world.bodies.forEach(function(b) { b.vel = [0, 0, 0]; b.L = [0, 0, 0]; updateDerived(b); });
    if(world.onSleep) { world.onSleep(world); }
  }
}

/* 撞擊事件 ( 給音效 ): 每對物體取本步最大接近速度, 同一對 30ms 內不重複觸發, 除非更用力 */
function emitImpacts(world, contacts) {
  if(!world.onImpact) { return; }
  var best = {};
  contacts.forEach(function(c) {
    var key = c.a.id < (c.b ? c.b.id : 1e9) ? c.a.id + ':' + (c.b ? c.b.id : 'w') : c.b.id + ':' + c.a.id;
    if(!best[key] || best[key].vn0 > c.vn0) { best[key] = c; }
  });
  Object.keys(best).forEach(function(key) {
    var c = best[key], s = -c.vn0;
    if(s < 0.3) { return; }
    var last = world.lastHit[key];
    if(last && world.time - last.t < 0.03 && s < last.s * 2) { return; }
    world.lastHit[key] = {t: world.time, s: s};
    world.onImpact({a: c.a, b: c.b, strength: s, point: c.c});
  });
}
