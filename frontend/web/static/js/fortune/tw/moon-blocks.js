// 擲筊頁 /fortune/moon-blocks/ 的互動 ( src/pug/fortune/moon-blocks.pug ). 文字由 #fw-data 提供 ( 依語言 )
/* 單次擲筊, 或連續三聖筊: 聖筊累計, 出現笑筊 / 陰筊即中斷, 立筊不算也不中斷
 結果可複製文字、分享 ( Web Share, 不支援時複製 )、存成圖片 ( share.js 的 makeCard ) */
import {mountJiaobei} from '../webgl/jiaobei/index.js';
import {copyText, shareResult, makeCard, downloadCanvas, flash} from './share.js';

var S = JSON.parse(document.getElementById('fw-data').textContent);
var $ = function(s) { return document.querySelector(s); };
var stageEl = $('#fw-stage'), go = $('#fw-go'), resEl = $('#fw-result'), histEl = $('#fw-hist'), acts = $('#fw-actions');
// 網址加 ?2d 可強制使用 2D 退化版 ( 測試用 )
var jb = mountJiaobei(stageEl, {tube: false, noWebGL: /[?&]2d\b/.test(location.search)});
var st = {mode: 1, streak: 0, done: false, hist: [], last: null};

// 英文用半形標點
var C = S.lng == 'en' ? ': ' : '：', P = S.lng == 'en' ? [' (', ')'] : ['（', '）'];
function esc(s) { return String(s).replace(/[&<>"]/g, function(c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
function question() { return $('#fw-q').value.trim(); }
function dots() {
  var s = '';
  for(var i = 0; i < 3; i++) { s += i < st.streak ? '●' : '○'; }
  return s;
}
// 連續三聖筊模式下的說明
function threeMsg(r) {
  if(st.mode != 3) { return ''; }
  if(st.done) { return S.threeOk; }
  if(r == 'sheng') { return S.threeProgress.replace('{n}', st.streak); }
  if(r == 'li') { return ''; }
  return S.threeBreak;
}

function label() {
  if(jb.busy()) { return S.tossing; }
  if(st.mode == 3 && (st.done || (st.last && st.last != 'sheng' && st.last != 'li'))) { return S.restart; }
  return st.last ? S.again : S.toss;
}

function render() {
  go.textContent = label();
  go.disabled = jb.busy();
  stageEl.classList.toggle('busy', jb.busy());
  histEl.innerHTML = st.hist.slice(-16).map(function(r) {
    return '<span class="fw-dot fw-' + r + '" title="' + esc(S.R[r].name) + '"></span>';
  }).join('');
  acts.hidden = !st.last;
  if(!st.last) { return; }
  var R = S.R[st.last], tm = threeMsg(st.last);
  resEl.innerHTML = '<div class="fw-r fw-r-' + st.last + '">' +
    '<div class="fw-r-name">' + esc(R.name) + '</div>' +
    '<div class="fw-r-face">' + esc(R.face) + '</div>' +
    (st.mode == 3 ? '<div class="fw-r-three">' + dots() + '</div>' : '') +
    '<p class="fw-r-short">' + esc(tm || R.short) + '</p>' +
    '<p class="fw-r-desc">' + esc(R.desc) + '</p></div>';
}

function toss() {
  if(jb.busy()) { return; }
  // 連續三聖筊: 已完成或已中斷, 這一擲重新起算
  if(st.mode == 3 && (st.done || (st.last && st.last != 'sheng' && st.last != 'li'))) { st.streak = 0; st.done = false; }
  stageEl.classList.add('tossed');
  var p = jb.toss();
  render();
  resEl.classList.add('fw-wait');
  p.then(function(r) {
    st.last = r;
    st.hist.push(r);
    if(st.mode == 3) {
      if(r == 'sheng') { st.streak++; if(st.streak >= 3) { st.done = true; } }
      else if(r != 'li') { st.streak = 0; }
    }
    resEl.classList.remove('fw-wait');
    render();
    if(typeof gtag == 'function') { gtag('event', 'fortune_toss', {result: r, mode: st.mode}); }
  }, function() {});
}

function resultText() {
  var R = S.R[st.last], q = question(), tm = threeMsg(st.last);
  return [
    S.textTitle + C + R.name + P[0] + R.face + P[1],
    q ? S.asked + C + q : '',
    st.mode == 3 ? S.three + ' ' + dots() : '',
    tm || R.short,
    R.desc
  ].filter(Boolean).join('\n');
}

go.addEventListener('click', toss);
stageEl.addEventListener('click', function(e) { if(!e.target.closest('.fw-sound')) { toss(); } });
stageEl.addEventListener('keydown', function(e) { if(e.key == 'Enter' || e.key == ' ') { e.preventDefault(); toss(); } });
$('#fw-q').addEventListener('keydown', function(e) { if(e.key == 'Enter') { toss(); } });
document.querySelectorAll('input[name=fw-mode]').forEach(function(el) {
  el.addEventListener('change', function() {
    st.mode = +el.value;
    st.streak = 0;
    st.done = false;
    st.last = null;
    resEl.innerHTML = '';
    render();
  });
});
var soundBtn = $('#fw-sound'), soundOn = true;
try { soundOn = localStorage.getItem('fw-sound') != '0'; } catch(e) {}
function setSound(v) {
  soundOn = v;
  jb.sound(v);
  soundBtn.innerHTML = '<i class="fa fa-volume-' + (v ? 'up' : 'off') + '"></i>';
  try { localStorage.setItem('fw-sound', v ? '1' : '0'); } catch(e) {}
}
jb.sound(soundOn);
soundBtn.innerHTML = '<i class="fa fa-volume-' + (soundOn ? 'up' : 'off') + '"></i>';
soundBtn.addEventListener('click', function(e) { e.stopPropagation(); setSound(!soundOn); });

$('#fw-copy').addEventListener('click', function() {
  var btn = this;
  copyText(resultText() + '\n' + S.url).then(function() { flash(btn, '<i class="fa fa-check"></i> ' + S.copied); });
});
$('#fw-share').addEventListener('click', function() {
  var btn = this;
  shareResult({title: S.shareTitle, text: resultText(), url: S.url}).then(function(r) {
    if(r == 'copied') { flash(btn, '<i class="fa fa-check"></i> ' + S.linkCopied); }
  });
});
$('#fw-img').addEventListener('click', function() {
  var R = S.R[st.last], q = question(), tm = threeMsg(st.last);
  var cv = makeCard({
    title: S.cardTitle, question: q ? S.asked + C + q : '', big: R.name, sub: R.face,
    lines: [tm || R.short, R.desc], marks: st.mode == 3 ? S.three + ' ' + dots() : '',
    foot: new Date().toLocaleDateString(S.lng == 'zh-tw' ? 'zh-TW' : S.lng) + ' · ' + S.foot
  });
  downloadCanvas(cv, S.file + '.png');
});
render();
