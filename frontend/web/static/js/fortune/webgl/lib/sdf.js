// 通用 WebGL2 / SDF 工具 ( 取自 bindo.la 的擲筊展示, 與場景無關, 其他頁面可直接 import ). 整體用法見 ./stage.js 檔頭
// JS 版 SDF 工具: 物理端與 shader 使用同一份形狀定義
import {V, rng} from './vec.js';

export function sdBox(p, b) {
  var qx = Math.abs(p[0]) - b[0], qy = Math.abs(p[1]) - b[1], qz = Math.abs(p[2]) - b[2];
  var ox = Math.max(qx, 0), oy = Math.max(qy, 0), oz = Math.max(qz, 0);
  return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, Math.max(qy, qz)), 0);
}
// iq 的近似橢球距離
export function sdEllipsoid(p, r) {
  var ax = p[0] / r[0], ay = p[1] / r[1], az = p[2] / r[2];
  var bx = ax / r[0], by = ay / r[1], bz = az / r[2];
  var k0 = Math.sqrt(ax * ax + ay * ay + az * az), k1 = Math.sqrt(bx * bx + by * by + bz * bz);
  return k1 < 1e-9 ? -Math.min(r[0], r[1], r[2]) : k0 * (k0 - 1) / k1;
}
export function smax(a, b, k) {
  var h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + h * h * k * 0.25;
}

// 以中央差分求梯度 ( = 外法線方向 )
export function gradient(f, p) {
  var e = 1e-4;
  return V.norm([
    f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]),
    f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]),
    f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])
  ]);
}

/* 以 Monte Carlo 在包圍盒內取樣, 算出質心與 ( 質量 = mass 時的 ) 慣性張量
 - 慣性張量對質心計算, row-major */
export function massProps(f, half, mass, n) {
  var r = rng(7), pts = [], com = [0, 0, 0];
  n = n || 60000;
  for(var i = 0; i < n; i++) {
    var p = [(r() * 2 - 1) * half[0], (r() * 2 - 1) * half[1], (r() * 2 - 1) * half[2]];
    if(f(p) < 0) { pts.push(p); com = V.add(com, p); }
  }
  com = V.mul(com, 1 / pts.length);
  var I = [0, 0, 0, 0, 0, 0, 0, 0, 0], m = mass / pts.length;
  pts.forEach(function(p) {
    var x = p[0] - com[0], y = p[1] - com[1], z = p[2] - com[2];
    I[0] += m * (y * y + z * z); I[4] += m * (x * x + z * z); I[8] += m * (x * x + y * y);
    I[1] -= m * x * y; I[2] -= m * x * z; I[5] -= m * y * z;
  });
  I[3] = I[1]; I[6] = I[2]; I[7] = I[5];
  var vol = 8 * half[0] * half[1] * half[2] * pts.length / n;
  return {com: com, inertia: I, volume: vol};
}

/* 在表面上取一組大致均勻的點, 供碰撞偵測用
 - 隨機點沿梯度投影到表面, 再以最小間距剔除過密的點 */
export function surfacePoints(f, half, spacing, n) {
  var r = rng(11), cand = [];
  n = n || 20000;
  for(var i = 0; i < n; i++) {
    var p = [(r() * 2 - 1) * half[0], (r() * 2 - 1) * half[1], (r() * 2 - 1) * half[2]];
    for(var k = 0; k < 6; k++) {
      var d = f(p);
      if(Math.abs(d) < 1e-5) { break; }
      p = V.sub(p, V.mul(gradient(f, p), d));
    }
    if(Math.abs(f(p)) < 1e-3) { cand.push(p); }
  }
  var out = [], s2 = spacing * spacing;
  cand.forEach(function(p) {
    for(var j = 0; j < out.length; j++) {
      var dx = p[0] - out[j][0], dy = p[1] - out[j][1], dz = p[2] - out[j][2];
      if(dx * dx + dy * dy + dz * dz < s2) { return; }
    }
    out.push(p);
  });
  return out;
}
