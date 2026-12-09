// 擲筊場景 ( maketext.io /fortune/moon-blocks/, /fortune/fortune-sticks/ ). 茭杯形狀, 取自 bindo.la
// 茭杯形狀 ( JS 版, 與 shader 內 sdJiaobei 一致 )
// 半個橢球 ( 平面朝 +y, 凸面朝 -y ), 再沿 xz 平面彎成月牙
import {sdEllipsoid, smax} from '../lib/sdf.js';

export var JB = {A: 0.78, B: 0.29, C: 0.25, RB: 0.72, K: 0.04};

export function jiaobeiSdf(p) {
  // 彎曲: 以 (0, 0, RB) 為圓心, 弧長變成 x
  var dx = p[0], dz = p[2] - JB.RB;
  var q = [Math.atan2(dx, -dz) * JB.RB, p[1], JB.RB - Math.sqrt(dx * dx + dz * dz)];
  return smax(sdEllipsoid(q, [JB.A, JB.B, JB.C]), q[1], JB.K);
}

export var JB_HALF = [0.8, 0.32, 0.5];
