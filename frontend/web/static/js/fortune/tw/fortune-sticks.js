// 求籤頁 /fortune/fortune-sticks/ 與每首籤詩子頁的互動 ( src/pug/fortune/fortune-sticks.pug ). 文字與籤詩由 #fw-data 提供 ( 依語言 )
/* 主頁: 搖籤筒 → 抽出籤號 → 擲筊確認 ( 一個聖筊, 或連續三聖筊才算; 笑筊 / 陰筊 = 不是這支, 放回重抽; 立筊再擲 ) → 籤詩
 子頁: 只有複製 / 分享 / 存成圖片
 結果可複製文字、分享 ( Web Share, 不支援時複製 )、存成圖片 ( share.js 的 makeCard, 籤詩直排 ) */
import {copyText, shareResult, makeCard, downloadCanvas, flash} from './share.js';

var S = JSON.parse(document.getElementById('fw-data').textContent);
var $ = function(s) { return document.querySelector(s); };
var C = S.lng == 'en' ? ': ' : '：';
function esc(s) { return String(s).replace(/[&<>"]/g, function(c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function(m, k) { return o[k] != null ? o[k] : m; }); }
function today() { return new Date().toLocaleDateString(S.lng == 'zh-tw' ? 'zh-TW' : S.lng); }

// 一首籤的文字 ( 複製 / 分享用 ). p: {name, tone, poem, en, text}
function poemText(p, q) {
  var zh = S.lng != 'en';
  return [
    S.cardTitle + ' ' + p.name + (zh ? '（' + p.tone + '）' : ' (' + p.tone + ')'),
    q ? S.asked + C + q : '',
    p.poem.slice(0, 2).join('，') + '，',
    p.poem.slice(2).join('，') + '。',
    p.en ? p.en.join('\n') : '',
    S.meaning + C + p.text
  ].filter(Boolean).join('\n');
}
function poemCard(p, q) {
  return makeCard({
    title: S.cardTitle, question: q ? S.asked + C + q : '', big: p.no, bigSize: S.lng == 'en' ? 84 : 100, sub: p.gz + ' · ' + p.tone,
    poem: p.poem, vertical: true, lines: [p.en ? p.en.join(' ') : p.text], lineSize: S.lng == 'en' ? 32 : 34,
    foot: today() + ' · ' + S.foot
  });
}
function bindActions(get) {
  $('#fw-copy').addEventListener('click', function() {
    var btn = this, o = get();
    copyText(poemText(o.p, o.q) + '\n' + o.url).then(function() { flash(btn, '<i class="fa fa-check"></i> ' + S.copied); });
  });
  $('#fw-share').addEventListener('click', function() {
    var btn = this, o = get();
    shareResult({title: S.shareTitle, text: poemText(o.p, o.q), url: o.url}).then(function(r) {
      if(r == 'copied') { flash(btn, '<i class="fa fa-check"></i> ' + S.linkCopied); }
    });
  });
  $('#fw-img').addEventListener('click', function() {
    var o = get();
    downloadCanvas(poemCard(o.p, o.q), (o.file || S.file) + '.png');
  });
}

if(S.poems) { initMain(); } else {
  // 子頁
  bindActions(function() { return {p: S, q: '', url: S.url, file: S.file}; });
}

function initMain() {
  // 場景模組較大, 主頁才載入
  import('../webgl/jiaobei/index.js').then(function(m) { start(m.mountJiaobei); });
}

function start(mountJiaobei) {
  var stageEl = $('#fw-stage'), go = $('#fw-go'), msg = $('#fw-msg'), resEl = $('#fw-result'), histEl = $('#fw-hist'), acts = $('#fw-actions');
  var steps = document.querySelectorAll('#fw-steps li');
  // 網址加 ?2d 可強制使用 2D 退化版 ( 測試用 )
  var jb = mountJiaobei(stageEl, {tube: true, noWebGL: /[?&]2d\b/.test(location.search)});
  // step: 0 請示 ( 可搖籤 ), 1 搖籤中, 2 抽到籤 ( 待擲筊 ), 3 擲筊中, 4 已得籤詩; fail: 這支不是, 要重搖
  var st = {step: 0, n: 0, got: 0, need: 1, fail: false, hist: [], moved: false};

  function setStep(i) {
    st.step = i;
    var k = i == 0 ? 0 : i == 1 ? 1 : i < 4 ? 2 : 3;
    steps.forEach(function(el, j) { el.className = j < k ? 'done' : j == k ? 'on' : ''; });
    render();
  }
  function label() {
    if(st.step == 1) { return S.shaking; }
    if(st.step == 3) { return S.tossing; }
    if(st.step == 2) { return S.toss; }
    if(st.step == 4) { return S.again; }
    return st.fail ? S.shakeAgain : S.shake;
  }
  function render() {
    go.textContent = label();
    go.disabled = st.step == 1 || st.step == 3;
    stageEl.classList.toggle('busy', go.disabled);
    histEl.innerHTML = st.hist.slice(-16).map(function(r) {
      return '<span class="fw-dot fw-' + r + '" title="' + esc(S.R[r]) + '"></span>';
    }).join('');
    acts.hidden = st.step != 4;
  }
  function question() { return $('#fw-q').value.trim(); }

  function shake() {
    st.fail = false;
    st.got = 0;
    resEl.innerHTML = '';
    histEl.innerHTML = '';
    st.hist = [];
    msg.textContent = '';
    stageEl.classList.add('tossed');
    setStep(1);
    jb.shake().then(function() {
      st.n = 1 + Math.floor(Math.random() * 60);
      var p = S.poems[st.n - 1];
      msg.textContent = fmt(S.drawn, {n: p.n, no: p.no, gz: p.gz});
      st.moved = false;
      setStep(2);
    });
  }
  function toss() {
    // 第一次擲筊前把籤放回籤筒、鏡頭轉回茭杯 ( 籤號已顯示在右邊 )
    if(!st.moved) { jb.putBack(); st.moved = true; }
    setStep(3);
    jb.toss().then(function(r) {
      st.hist.push(r);
      if(r == 'sheng') {
        st.got++;
        if(st.got >= st.need) {
          msg.textContent = st.need > 1 ? S.okThree : S.okOne;
          show();
          setStep(4);
          if(typeof gtag == 'function') { gtag('event', 'fortune_stick', {n: st.n}); }
          return;
        }
        msg.textContent = fmt(S.progress, {k: st.got, need: st.need});
        setStep(2);
      } else if(r == 'li') {
        msg.textContent = S.standing;
        setStep(2);
      } else {
        msg.textContent = fmt(S.notThis, {r: S.R[r]});
        st.fail = true;
        setStep(0);
      }
    }, function() { setStep(2); });
  }
  function show() {
    var p = S.poems[st.n - 1];
    resEl.innerHTML = '<div class="fw-poem-card">' +
      '<div><span class="fw-poem-no">' + esc(p.no) + ' ' + esc(p.gz) + '</span>' +
      '<span class="fw-poem-tone fw-tone-' + p.tone + '">' + esc(S.tones[p.tone]) + '</span></div>' +
      '<div class="fw-poem-lines" lang="zh-Hant">' + p.poem.map(esc).join('<br>') + '</div>' +
      (p.en ? '<p class="fw-poem-en">' + p.en.map(esc).join('<br>') + '</p>' : '') +
      '<p class="fw-poem-plain">' + esc(p.text) + '</p>' +
      '<p class="fw-poem-plain mt-2"><a href="' + esc(p.href) + '">' + esc(S.more) + ' &rarr;</a></p></div>';
  }
  function act() {
    if(st.step == 0 || st.step == 4) { shake(); } else if(st.step == 2) { toss(); }
  }

  go.addEventListener('click', act);
  stageEl.addEventListener('click', function(e) { if(!e.target.closest('.fw-sound')) { act(); } });
  stageEl.addEventListener('keydown', function(e) { if(e.key == 'Enter' || e.key == ' ') { e.preventDefault(); act(); } });
  document.querySelectorAll('input[name=fw-need]').forEach(function(el) {
    el.addEventListener('change', function() { st.need = +el.value; });
  });
  var soundBtn = $('#fw-sound'), soundOn = true;
  try { soundOn = localStorage.getItem('fw-sound') != '0'; } catch(e) {}
  function soundIcon() { soundBtn.innerHTML = '<i class="fa fa-volume-' + (soundOn ? 'up' : 'off') + '"></i>'; }
  jb.sound(soundOn);
  soundIcon();
  soundBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    soundOn = !soundOn;
    jb.sound(soundOn);
    soundIcon();
    try { localStorage.setItem('fw-sound', soundOn ? '1' : '0'); } catch(e) {}
  });
  bindActions(function() {
    var p = S.poems[st.n - 1];
    return {p: {name: p.name, no: p.no, gz: p.gz, tone: S.tones[p.tone], poem: p.poem, en: p.en, text: p.text}, q: question(), url: p.href, file: S.file + '-' + p.n};
  });
  render();
}
