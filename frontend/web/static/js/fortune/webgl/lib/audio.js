// 通用 WebGL2 / SDF 工具 ( 取自 bindo.la 的擲筊展示, 與場景無關, 其他頁面可直接 import ). 整體用法見 ./stage.js 檔頭
/* 即時合成音效 ( Web Audio ), 不需要音檔
 撞擊聲 = 模態合成: 幾個以指數衰減的正弦共振頻率 + 一小段帶通雜訊當 "敲擊感".
 不同材質 = 不同的頻率組合 / 衰減時間 / 雜訊頻帶. 力道越大越響, 也越亮.
 用法: var au = makeAudio(); 使用者第一次點擊時 au.ensure() ( 瀏覽器限制 ), 之後
   au.impact('woodStone', 速度, pan) 撞擊 / au.rattle(秒) 搖籤筒 / au.bell(音量) 磬 / au.setEnabled(bool) 開關 */

var PRESET = {
  // 木 ( 茭杯 ) 落在石地
  woodStone: {
    modes: [[470, .09, 1], [1120, .065, .6], [1980, .05, .42], [3040, .035, .3], [4350, .022, .2], [150, .05, .5]],
    click: {f: 2600, q: .7, dur: .012, g: .8}
  },
  // 木碰木
  woodWood: {
    modes: [[760, .07, 1], [1690, .05, .6], [2820, .035, .42], [4210, .022, .25]],
    click: {f: 3600, q: .9, dur: .008, g: .6}
  },
  // 竹籤互碰
  bamboo: {
    modes: [[2300, .02, .6], [3500, .015, .35], [5200, .01, .2]],
    click: {f: 4000, q: 1.2, dur: .005, g: .4}
  }
};

/* 建立一組輸出鏈: master gain -> 壓縮器 -> destination, 以及共用白噪音 */
function makeChain(c) {
  var comp = c.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  var master = c.createGain();
  master.connect(comp);
  comp.connect(c.destination);
  var noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
  var d = noise.getChannelData(0);
  for(var i = 0; i < d.length; i++) { d[i] = Math.random() * 2 - 1; }
  return {c: c, master: master, noise: noise};
}

/* 在絕對時間 t 播放一次模態撞擊 ( 即時與離線共用 )
 - modes: [[頻率, 衰減到 -60dB 的秒數, 增益], ...]
 - opt: gain, pan, pitch ( 頻率倍率 ), bright ( 0~1, 弱擊時高頻衰減更快 )
 回傳聲音結束時間 */
function play(ch, preset, opt, t) {
  var c = ch.c;
  var bus = c.createGain(), pan = c.createStereoPanner();
  pan.pan.value = Math.max(-1, Math.min(1, opt.pan || 0));
  bus.connect(pan);
  pan.connect(ch.master);
  var gain = opt.gain == null ? 1 : opt.gain;
  var pitch = opt.pitch || 1, bright = opt.bright == null ? 1 : opt.bright;
  var end = t;
  preset.modes.forEach(function(m, i) {
    // 弱擊時高頻模態變小 ( 聽起來比較悶 )
    var g = m[2] * gain * Math.pow(bright, i * .5) * .25;
    if(g < .002) { return; }
    var o = c.createOscillator(), e = c.createGain();
    // 第 4 欄可指定波形 ( square / sawtooth / triangle ), 晶片音用
    if(m[3]) { o.type = m[3]; }
    o.frequency.value = m[0] * pitch * (m[3] ? 1 : 1 + (Math.random() - .5) * .04);
    e.gain.setValueAtTime(0, t);
    e.gain.linearRampToValueAtTime(g, t + .0015);
    e.gain.exponentialRampToValueAtTime(.0001, t + m[1]);
    o.connect(e);
    e.connect(bus);
    o.start(t);
    o.stop(t + m[1] + .02);
    end = Math.max(end, t + m[1]);
  });
  // 多段雜訊爆發 + 殘響尾巴 ( 拍手 )
  (preset.bursts || []).forEach(function(b) {
    var src = c.createBufferSource(), bp = c.createBiquadFilter(), e = c.createGain(), t0 = t + b.at;
    src.buffer = ch.noise;
    bp.type = b.type || 'bandpass';
    bp.frequency.value = b.f * pitch;
    bp.Q.value = b.q;
    e.gain.setValueAtTime(0, t0);
    e.gain.linearRampToValueAtTime(b.g * gain, t0 + .001);
    e.gain.exponentialRampToValueAtTime(.0001, t0 + b.dur);
    src.connect(bp);
    bp.connect(e);
    e.connect(bus);
    src.start(t0, Math.random() * .5);
    src.stop(t0 + b.dur + .01);
    end = Math.max(end, t0 + b.dur);
  });
  if(preset.click) {
    var k = preset.click, src = c.createBufferSource(), bp = c.createBiquadFilter(), ce = c.createGain();
    src.buffer = ch.noise;
    bp.type = 'bandpass';
    bp.frequency.value = k.f * pitch * (.6 + .4 * bright);
    bp.Q.value = k.q;
    ce.gain.setValueAtTime(k.g * gain * .5, t);
    ce.gain.exponentialRampToValueAtTime(.0001, t + k.dur);
    src.connect(bp);
    bp.connect(ce);
    ce.connect(bus);
    src.start(t, Math.random() * .5);
    src.stop(t + k.dur + .01);
  }
  return end;
}

export function makeAudio() {
  var ch = null, voices = 0, enabled = true;

  function ensure() {
    if(!ch) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) { return false; }
      try { ch = makeChain(new AC()); } catch(e) { return false; }
      ch.master.gain.value = enabled ? .9 : 0;
    }
    if(ch.c.state == 'suspended') { ch.c.resume(); }
    return true;
  }

  // opt.at: 延遲秒數
  function strike(preset, opt) {
    if(!enabled || !ensure() || voices > 60) { return; }
    var end = play(ch, preset, opt, ch.c.currentTime + (opt.at || 0) + .005);
    voices++;
    setTimeout(function() { voices--; }, (end - ch.c.currentTime + .1) * 1000);
  }

  // 依撞擊速度播放材質聲
  function impact(name, speed, pan, ref) {
    var s = Math.min(1, speed / (ref || 7));
    strike(PRESET[name], {gain: Math.pow(s, 1.2) * 1.2, bright: .3 + .7 * s, pan: pan, pitch: 1 + (Math.random() - .5) * .06});
  }

  // 搖籤筒: 一串隨機的竹籤碰撞聲
  function rattle(dur, rate) {
    var n = Math.floor(dur * (rate || 38));
    for(var i = 0; i < n; i++) {
      strike(PRESET.bamboo, {
        at: Math.random() * dur, gain: .25 + Math.random() * .5,
        pitch: .75 + Math.random() * .6, pan: (Math.random() - .5) * .4
      });
    }
  }

  // 磬 ( 銅缽 ) 一聲: 聖筊時響起. 非整數倍泛音 = 金屬感
  function bell(gain) {
    var f = 523;
    strike({
      modes: [[f, 4, 1], [f * 2.76, 2.6, .5], [f * 5.4, 1.4, .25], [f * 8.93, .8, .12], [f * 1.003, 4, .6]],
      click: {f: 3000, q: 1, dur: .015, g: .3}
    }, {gain: gain || .7, pan: .2});
  }

  function setEnabled(v) {
    enabled = v;
    if(ch) { ch.master.gain.value = v ? .9 : 0; }
  }

  return {
    ensure: ensure, strike: strike, impact: impact, rattle: rattle, bell: bell, setEnabled: setEnabled,
    get enabled() { return enabled; }
  };
}

