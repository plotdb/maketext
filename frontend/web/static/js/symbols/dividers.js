(function(){
  var tool, screen, line, btn, len, countBox, countInput, probe, widthOf, graphemes, cur, build, pick;
  if (!(tool = document.querySelector('.mt-dv-tool'))) {
    return;
  }
  screen = tool.querySelector('.mt-dv-screen');
  line = tool.querySelector('.mt-dv-line');
  btn = tool.querySelector('.mt-dv-copy');
  len = tool.querySelector('.mt-dv-len');
  countBox = tool.querySelector('.mt-dv-count');
  countInput = countBox.querySelector('input');
  probe = document.createElement('span');
  probe.className = 'mt-dv-probe';
  tool.appendChild(probe);
  widthOf = function(s, f){
    probe.style.fontSize = f + "px";
    probe.textContent = s;
    return probe.getBoundingClientRect().width;
  };
  graphemes = function(s){
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter().segment(s)).length;
    } else {
      return Array.from(s).length;
    }
  };
  cur = function(sel){
    return tool.querySelector(sel + ".on");
  };
  build = function(){
    var dev, sty, ref$, l, m, r, make, k, max, unit, f, w, s;
    dev = cur('.mt-dv-devs > .mt-dv-opt');
    sty = cur('.mt-dv-style');
    if (!dev || !sty) {
      return;
    }
    ref$ = sty.dataset, l = ref$.l, m = ref$.m, r = ref$.r;
    make = function(k){
      return l + (function(){
        var i$, to$, results$ = [];
        for (i$ = 0, to$ = k; i$ < to$; ++i$) {
          results$.push(i$);
        }
        return results$;
      }()).map(function(){
        return m;
      }).join('') + r;
    };
    k = 1;
    if (dev.dataset.k === 'count') {
      max = Math.max(1, Math.min(200, +countInput.value || 1));
      unit = graphemes(m) || 1;
      k = Math.max(1, Math.floor((max - graphemes(l + r)) / unit));
      f = 15;
      screen.style.width = '';
    } else {
      w = +dev.dataset.w;
      f = +dev.dataset.f;
      while (k < 400 && widthOf(make(k + 1).replace(/\s+$/, ''), f) <= w) {
        k++;
      }
      screen.style.width = (w + 24) + "px";
    }
    s = make(k).replace(/\s+$/, '');
    line.style.fontSize = f + "px";
    line.textContent = s;
    btn.dataset.c = s;
    btn.dataset.n = sty.getAttribute('aria-label') || '';
    return len.textContent = tool.dataset.chars.replace('%d', graphemes(s));
  };
  pick = function(b){
    var i$, ref$, len$, x, results$ = [];
    for (i$ = 0, len$ = (ref$ = b.parentNode.querySelectorAll('.mt-dv-opt')).length; i$ < len$; ++i$) {
      x = ref$[i$];
      x.classList.toggle('on', x === b);
      results$.push(x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    }
    return results$;
  };
  tool.addEventListener('click', function(e){
    var b;
    if (!(b = e.target.closest('.mt-dv-opt'))) {
      return;
    }
    pick(b);
    if (b.parentNode.classList.contains('mt-dv-devs')) {
      countBox.hidden = b.dataset.k !== 'count';
      if (!countBox.hidden) {
        countInput.focus();
      }
    }
    return build();
  });
  countInput.addEventListener('input', build);
  build();
  if (document.fonts && document.fonts.ready) {
    return document.fonts.ready.then(build);
  }
})();