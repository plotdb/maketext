// 擲筊場景的退化方案 ( 不支援 WebGL2 或 shader 失敗時 ), 介面與 scene.js 的 inst 相同: toss / shake / putBack / busy
/* 2D canvas: 兩片月牙形茭杯從上方翻轉落下, 停住時顯示正反面. 結果以亂數決定
 ( 每片平面朝上機率 0.6, 約 聖筊 48% / 笑筊 36% / 陰筊 16%, 接近 3D 物理模擬的比例 ) */
export function makeFallback(box, opt) {
  opt = opt || {};
  var audio = opt.audio;
  var cv = document.createElement('canvas');
  cv.className = 'mt-stage-cv';
  cv.style.cssText = 'display:block;width:100%;height:100%';
  box.appendChild(cv);
  var ctx = cv.getContext('2d');
  // 每片: x, y ( 0..1 相對座標 ), rot ( 平面旋轉 ), flip ( 翻轉角, cos > 0 = 平面朝上 )
  var blocks = [{x: .38, y: .7, rot: -.3, flip: Math.PI}, {x: .62, y: .72, rot: .4, flip: 0}];
  var tubeShake = 0, rise = 0, busy = false;

  function size() {
    var s = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(box.clientWidth * s);
    cv.height = Math.round(box.clientHeight * s);
    draw();
  }

  function drawBlock(b, W, H) {
    var L = Math.min(W, H) * .2;
    ctx.save();
    ctx.translate(b.x * W, b.y * H);
    ctx.rotate(b.rot);
    var c = Math.cos(b.flip);
    ctx.scale(1, Math.max(.08, Math.abs(c)));
    // 月牙: 兩條弧
    ctx.beginPath();
    ctx.moveTo(-L, 0);
    ctx.quadraticCurveTo(0, -L * .9, L, 0);
    ctx.quadraticCurveTo(0, -L * .35, -L, 0);
    ctx.closePath();
    var flat = c > 0;
    ctx.fillStyle = flat ? '#e9b98a' : '#b3140c';
    ctx.strokeStyle = '#3a120a';
    ctx.lineWidth = Math.max(1.5, L * .04);
    ctx.fill();
    ctx.stroke();
    if(!flat) {
      // 凸面高光
      ctx.beginPath();
      ctx.moveTo(-L * .55, -L * .3);
      ctx.quadraticCurveTo(0, -L * .62, L * .55, -L * .3);
      ctx.strokeStyle = 'rgba(255,220,200,.45)';
      ctx.stroke();
    }
    ctx.restore();
  }

  function draw() {
    var W = cv.width, H = cv.height;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#3b130c');
    g.addColorStop(.45, '#7a2a18');
    g.addColorStop(1, '#a8492c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    if(opt.tube) {
      // 籤筒
      var tx = W * .82, ty = H * .55, tw = Math.min(W, H) * .12, th = tw * 1.6;
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(tubeShake);
      ctx.fillStyle = '#e3c89a';
      for(var i = -3; i <= 3; i++) { ctx.fillRect(i * tw * .1 - 2, -th * .55, 4, th * .3); }
      ctx.fillRect(-3, -th * .55 - rise * th * .45, 6, th * .3);
      ctx.fillStyle = '#b3140c';
      ctx.fillRect(-4, -th * .55 - rise * th * .45, 8, th * .07);
      ctx.fillStyle = '#c69548';
      ctx.fillRect(-tw / 2, -th * .3, tw, th * .8);
      ctx.restore();
    }
    blocks.forEach(function(b) { drawBlock(b, W, H); });
  }

  function anim(dur, step) {
    return new Promise(function(res) {
      var t0 = performance.now();
      function f(now) {
        var t = Math.min(1, (now - t0) / dur);
        step(t);
        draw();
        if(t < 1) { requestAnimationFrame(f); } else { res(); }
      }
      requestAnimationFrame(f);
    });
  }

  function toss() {
    if(busy) { return Promise.reject(new Error('busy')); }
    busy = true;
    if(audio) { audio.ensure(); }
    var up = [Math.random() < .6, Math.random() < .6];
    var from = blocks.map(function(b, i) {
      return {x: .5 + (i ? .05 : -.05), rot: b.rot, turns: 3 + Math.floor(Math.random() * 3),
        tx: .3 + i * .4 + (Math.random() - .5) * .12, ty: .62 + Math.random() * .16, trot: (Math.random() - .5) * 1.6};
    });
    var hit = [false, false];
    return anim(1100, function(t) {
      blocks.forEach(function(b, i) {
        var a = from[i], e = 1 - Math.pow(1 - t, 3);
        b.x = a.x + (a.tx - a.x) * e;
        // 拋物線落下, 最後一點彈跳
        b.y = a.ty - Math.sin(Math.PI * Math.min(1, t * 1.25)) * .5 + (t > .8 ? Math.sin((t - .8) * 5 * Math.PI) * .02 : 0);
        b.rot = a.rot + (a.trot - a.rot) * e;
        b.flip = (up[i] ? 0 : Math.PI) + a.turns * 2 * Math.PI * (1 - e);
        if(t > .8 && !hit[i]) { hit[i] = true; if(audio) { audio.impact('woodStone', 5, (a.tx - .5) * 2, 7); } }
      });
    }).then(function() {
      busy = false;
      var r = up[0] != up[1] ? 'sheng' : up[0] ? 'xiao' : 'yin';
      if(r == 'sheng' && audio) { audio.bell(.45); }
      return r;
    });
  }

  function shake() {
    if(!opt.tube) { return Promise.resolve(); }
    busy = true;
    if(audio) { audio.ensure(); audio.rattle(1.5); }
    return anim(2200, function(t) {
      var s = t * 2.2;
      tubeShake = s < 1.4 ? Math.sin(s * 24) * .12 : 0;
      rise = Math.max(0, Math.min(1, (s - 1.45) / .5));
    }).then(function() { busy = false; });
  }
  function putBack() { rise = 0; draw(); }

  if(window.ResizeObserver) { new ResizeObserver(size).observe(box); } else { window.addEventListener('resize', size); }
  size();
  return {toss: toss, shake: shake, putBack: putBack, busy: function() { return busy; }};
}
