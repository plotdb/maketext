(function(){
  var box, KEY, sks, tones, setTone, saved, e;
  if (!(box = document.querySelector('.mt-emo-tones'))) {
    return;
  }
  KEY = 'mt-emo-tone';
  sks = Array.from(document.querySelectorAll('.mt-emo[data-sk]'));
  tones = Array.from(box.querySelectorAll('.mt-emo-tone'));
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
  box.addEventListener('click', function(e){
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
    return setTone(saved);
  }
})();