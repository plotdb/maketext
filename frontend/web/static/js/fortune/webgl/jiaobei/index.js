// 擲筊場景的入口 ( maketext.io /fortune/moon-blocks/, /fortune/fortune-sticks/ )
/* 在頁面上一個區塊裡放擲筊場景: 支援 WebGL2 時用 SDF ray marching + 物理 ( scene.js ), 否則用 2D 動畫 ( fallback.js )
 用法:
   import {mountJiaobei} from '/js/fortune/webgl/jiaobei/index.js';
   var jb = mountJiaobei(document.querySelector('#stage'), {tube: false});
   jb.toss().then(function(r) { ... });   // 'sheng' 聖筊 / 'xiao' 笑筊 / 'yin' 陰筊 / 'li' 立筊 ( 只有 3D 會出現 )
   jb.shake(), jb.putBack()                // 求籤: 搖籤筒 / 放回 ( tube: true )
   jb.sound(bool)                          // 音效開關
   jb.webgl                                // 是否為 3D 版
 區塊需有固定的寬高 ( css ), canvas 會填滿它 */
import {makeStage, hasWebGL2} from '../lib/stage.js';
import {makeAudio} from '../lib/audio.js';
import {makeScene} from './scene.js';
import {makeFallback} from './fallback.js';

export function mountJiaobei(box, opt) {
  opt = opt || {};
  var audio = makeAudio();
  var inst = null, webgl = false;
  if(hasWebGL2() && !opt.noWebGL) {
    try {
      var stage = makeStage(box, makeScene({tube: opt.tube, audio: audio}), {maxDpr: 1.5});
      inst = stage.inst;
      webgl = true;
    } catch(e) {
      if(window.console) { console.warn('[jiaobei] WebGL2 failed, use 2D fallback:', e && e.message); }
      box.querySelectorAll('canvas').forEach(function(c) { c.remove(); });
    }
  }
  if(!inst) { inst = makeFallback(box, {tube: opt.tube, audio: audio}); }
  box.classList.add(webgl ? 'is-webgl' : 'is-2d');
  return {
    webgl: webgl,
    toss: inst.toss,
    shake: inst.shake,
    putBack: inst.putBack,
    busy: inst.busy,
    sound: function(v) { audio.setEnabled(v); if(v) { audio.ensure(); } },
    audio: audio
  };
}
