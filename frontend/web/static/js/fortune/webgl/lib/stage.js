// 通用 WebGL2 / SDF 工具 ( 取自 bindo.la 的擲筊展示, 與場景無關, 其他頁面可直接 import )
/* 舞台: 把一個 SDF 場景放進頁面上的一個區塊 ( 不是全螢幕 ), 處理尺寸、相機、按需繪製
 檔案:
 - vec.js       向量 / 四元數 / 3x3 矩陣, 可重現亂數 rng(seed)
 - sdf.js       JS 版 SDF ( 物理用 ), 質量性質與表面取樣
 - physics.js   SDF 剛體物理 ( makeBody / makeWorld ), 任意形狀互相碰撞
 - renderer.js  WebGL2 全螢幕三角形 + shader 快取 + uniform / 貼圖
 - glsl-common.js  共用 GLSL ( SDF 基本形、雜訊、ray march、法線、軟陰影、AO ). 場景只寫 map() 與 render()
 - audio.js     Web Audio 合成音效 ( 撞擊、搖籤、磬 )
 - stage.js     本檔
 用法:
   import {makeStage, hasWebGL2} from '/js/fortune/webgl/lib/stage.js';
   if(!hasWebGL2()) { ...退化方案... }
   var stage = makeStage(document.querySelector('#box'), scene, {maxDpr: 1.5});
   scene = {id, glsl: {map, render}, create(app) -> inst}
     app: {cam, kick(), rnd, ray(cx, cy)}. cam = {target, dist, pitch, yaw, goal}: 改 cam.goal 相機會平滑移過去
     inst: {camera, update(dt), uniforms(renderer), active() ( 還在動就回 true, 否則舞台停止繪製 ), dispose()}
   場景狀態改變 ( 例如開始擲筊 ) 後呼叫 app.kick() 重新啟動繪製迴圈. 畫面捲出視窗或分頁隱藏時自動暫停.
   解析度: 依 devicePixelRatio ( 上限 maxDpr ), 若掉格則逐步降低 ( 下限 minScale ) */
import {makeRenderer} from './renderer.js';
import {V} from './vec.js';

export function hasWebGL2() {
  try {
    var c = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2'));
  } catch(e) { return false; }
}

export function makeStage(box, scene, opt) {
  opt = opt || {};
  var maxDpr = opt.maxDpr || 1.5, minScale = opt.minScale || .45;
  var cv = document.createElement('canvas');
  cv.className = 'mt-stage-cv';
  cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:manipulation';
  box.appendChild(cv);
  var r = makeRenderer(cv, opt.onError);
  r.use(scene);

  var app = {
    rnd: opt.rnd || Math.random,
    cam: {target: [0, 0, 0], dist: 6, pitch: .5, yaw: 0, goal: null},
    kick: function() { kick(); }
  };
  var inst = scene.create(app);
  app.cam.goal = JSON.parse(JSON.stringify(inst.camera));
  Object.assign(app.cam, JSON.parse(JSON.stringify(inst.camera)));

  var FOCAL = 2.2;
  function camPos() {
    var c = app.cam;
    return [
      c.target[0] + c.dist * Math.cos(c.pitch) * Math.sin(c.yaw),
      c.target[1] + c.dist * Math.sin(c.pitch),
      c.target[2] + c.dist * Math.cos(c.pitch) * Math.cos(c.yaw)
    ];
  }
  // 螢幕座標 -> 世界射線 ( 與 shader 的相機一致 )
  app.ray = function(cx, cy) {
    var b = cv.getBoundingClientRect();
    var u = (2 * (cx - b.left) - b.width) / b.height, v = -(2 * (cy - b.top) - b.height) / b.height;
    var ro = camPos(), ww = V.norm(V.sub(app.cam.target, ro));
    var uu = V.norm(V.cross(ww, [0, 1, 0])), vv = V.cross(uu, ww);
    return {ro: ro, rd: V.norm(V.add(V.add(V.mul(uu, u), V.mul(vv, v)), V.mul(ww, FOCAL)))};
  };
  function camMoving() {
    var c = app.cam, g = c.goal;
    return Math.abs(c.dist - g.dist) + Math.abs(c.pitch - g.pitch) + Math.abs(c.yaw - g.yaw) + V.len(V.sub(c.target, g.target)) > 1e-3;
  }
  function updateCamera(dt) {
    var c = app.cam, g = c.goal, k = 1 - Math.exp(-dt * 3);
    c.target = V.lerp(c.target, g.target, k);
    c.dist += (g.dist - c.dist) * k;
    c.pitch += (g.pitch - c.pitch) * k;
    c.yaw += (g.yaw - c.yaw) * k;
  }

  // 尺寸: 依容器大小與 dpr, 乘上自動調整的 scale
  var scale = 1, time = 0;
  function resize() {
    var w = box.clientWidth, h = box.clientHeight;
    if(!w || !h) { return; }
    var s = Math.min(window.devicePixelRatio || 1, maxDpr) * scale;
    r.resize(Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)));
    draw();
  }
  function draw() {
    r.set('uRes', '2f', [cv.width, cv.height]);
    r.set('uTime', '1f', time);
    r.set('uCamPos', '3f', camPos());
    r.set('uCamTarget', '3f', app.cam.target);
    r.set('uMode', '1i', 0);
    inst.uniforms(r);
    r.draw();
  }

  /* 按需繪製: 場景在動 ( 物理未靜止 / 動畫中 ) 或相機在移動時才跑迴圈
   掉格偵測: 連續 0.6 秒平均超過 1/40 秒就降低解析度 */
  // inView ( IntersectionObserver ) 與分頁是否顯示分開記, 兩個事件的先後順序不一定
  var running = false, inView = true, visible = true, last = 0, slowT = 0, slowN = 0, idle = 0;
  function updVisible() { visible = inView && !document.hidden; if(visible) { kick(); } }
  function frame(now) {
    if(!visible) { running = false; return; }
    var dt = Math.min((now - last) / 1000, .05), raw = (now - last) / 1000;
    last = now;
    time += dt;
    inst.update(dt);
    updateCamera(dt);
    draw();
    slowT += raw; slowN++;
    if(slowT > .6) {
      if(slowT / slowN > 1 / 40 && scale > minScale) {
        scale = Math.max(minScale, scale * .8);
        resize();
      }
      slowT = 0; slowN = 0;
    }
    // 靜止後再多畫幾格才停 ( 讓相機與陰影穩定 )
    idle = inst.active() || camMoving() ? 0 : idle + 1;
    if(idle > 3) { running = false; return; }
    requestAnimationFrame(frame);
  }
  function kick() {
    if(running || !visible) { return; }
    running = true;
    idle = 0;
    last = performance.now();
    slowT = 0; slowN = 0;
    requestAnimationFrame(frame);
  }

  var ro = window.ResizeObserver ? new ResizeObserver(resize) : null;
  if(ro) { ro.observe(box); } else { window.addEventListener('resize', resize); }
  // 捲出畫面或分頁隱藏: 暫停
  var io = window.IntersectionObserver ? new IntersectionObserver(function(es) {
    inView = es[es.length - 1].isIntersecting;
    updVisible();
  }) : null;
  if(io) { io.observe(box); }
  function onVis() { updVisible(); }
  document.addEventListener('visibilitychange', onVis);
  resize();
  kick();

  return {
    app: app, inst: inst, canvas: cv, renderer: r, kick: kick, resize: resize,
    dispose: function() {
      if(ro) { ro.disconnect(); } else { window.removeEventListener('resize', resize); }
      if(io) { io.disconnect(); }
      document.removeEventListener('visibilitychange', onVis);
      if(inst.dispose) { inst.dispose(); }
      cv.remove();
    }
  };
}
