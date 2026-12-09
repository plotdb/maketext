(function(){
  var dock, KEY, box, sks, tones, setTone, saved, e, pos, keep, i$, ref$, len$, ev, fit, copyBtn, label, flash;
  if (!(dock = document.querySelector('.mt-emo-dock'))) {
    return;
  }
  KEY = 'mt-emo-tone';
  box = dock.querySelector('textarea');
  document.body.classList.add('mt-emo-on');
  sks = Array.from(document.querySelectorAll('.mt-emo[data-sk]'));
  tones = Array.from(dock.querySelectorAll('.mt-emo-tone'));
  setTone = function(i){
    var i$, ref$, len$, n, c, b, act, results$ = [];
    for (i$ = 0, len$ = (ref$ = sks).length; i$ < len$; ++i$) {
      n = ref$[i$];
      if (!n.dataset.c0) {
        n.dataset.c0 = n.dataset.c;
      }
      c = i > 0
        ? n.dataset.sk.split(' ')[i - 1] || n.dataset.c0
        : n.dataset.c0;
      if (n.dataset.c !== c) {
        n.dataset.c = c;
        n.textContent = c;
      }
    }
    for (i$ = 0, len$ = (ref$ = tones).length; i$ < len$; ++i$) {
      b = ref$[i$];
      act = +b.dataset.tone === i;
      b.classList.toggle('on', act);
      results$.push(b.setAttribute('aria-checked', act ? 'true' : 'false'));
    }
    return results$;
  };
  dock.querySelector('.mt-emo-tones').addEventListener('click', function(e){
    var b, i;
    if (!(b = e.target.closest('.mt-emo-tone'))) {
      return;
    }
    i = +b.dataset.tone;
    setTone(i);
    try {
      return localStorage.setItem(KEY, i + "");
    } catch (e$) {
      return e = e$;
    }
  });
  saved = (function(){
    try {
      return +(localStorage.getItem(KEY) || 0);
    } catch (e$) {
      e = e$;
      return 0;
    }
  }());
  if (saved > 0 && saved < 6) {
    setTone(saved);
  }
  pos = null;
  keep = function(){
    return pos = box.selectionEnd;
  };
  for (i$ = 0, len$ = (ref$ = ['keyup', 'click', 'input', 'select']).length; i$ < len$; ++i$) {
    ev = ref$[i$];
    box.addEventListener(ev, keep);
  }
  fit = function(){
    box.style.height = 'auto';
    return box.style.height = Math.min(box.scrollHeight + 2, 120) + "px";
  };
  box.addEventListener('input', fit);
  document.addEventListener('click', function(e){
    var n, v, p;
    if (!(n = e.target.closest('.mt-emo[data-c]'))) {
      return;
    }
    v = box.value;
    p = pos != null && pos <= v.length
      ? pos
      : v.length;
    box.value = v.slice(0, p) + n.dataset.c + v.slice(p);
    pos = p + n.dataset.c.length;
    fit();
    return box.scrollTop = box.scrollHeight;
  });
  copyBtn = dock.querySelector('.mt-emo-copy');
  label = copyBtn.innerHTML;
  flash = function(txt){
    copyBtn.textContent = txt;
    return setTimeout(function(){
      return copyBtn.innerHTML = label;
    }, 1200);
  };
  copyBtn.addEventListener('click', function(){
    var done, fail, e;
    if (!box.value) {
      return box.focus();
    }
    done = function(){
      return flash(dock.dataset.copied);
    };
    fail = function(){
      box.select();
      return flash(dock.dataset.failed);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(box.value).then(done)['catch'](fail);
    } else {
      box.select();
      if ((function(){
        try {
          return document.execCommand('copy');
        } catch (e$) {
          e = e$;
          return false;
        }
      }())) {
        done();
      } else {
        fail();
      }
    }
    if (typeof gtag === 'function') {
      return gtag('event', 'emoji_box_copy', {
        count: Array.from(box.value).length
      });
    }
  });
  dock.querySelector('.mt-emo-back').addEventListener('click', function(){
    var v, parts;
    v = box.value;
    parts = window.Intl && Intl.Segmenter
      ? Array.from(new Intl.Segmenter().segment(v)).map(function(it){
        return it.segment;
      })
      : Array.from(v);
    parts.pop();
    box.value = parts.join('');
    pos = box.value.length;
    return fit();
  });
  return dock.querySelector('.mt-emo-clear').addEventListener('click', function(){
    box.value = '';
    pos = null;
    return fit();
  });
})();