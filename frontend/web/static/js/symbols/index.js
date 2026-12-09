(function(){
  var recent, bar, KEY, MAX, INV, root, copy, hex, isMl, brief, FW, shrink, toast, handle, showToast, esc, load, save, renderRecent, addRecent, input, items, groups, blocks, none, filter, fit, vw, fitHandle;
  recent = document.querySelector('.mt-sym-recent[data-copied]');
  if (!recent) {
    return;
  }
  bar = document.querySelector('.mt-sym-bar');
  KEY = 'mt-sym-recent';
  MAX = 32;
  INV = /^[\s\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u2800\u3000\u3164\uFEFF\uFFA0]+$/;
  root = document;
  copy = function(text){
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(res, rej){
      var ta, ref$, ok, e;
      ta = document.createElement('textarea');
      ta.value = text;
      ref$ = ta.style;
      ref$.position = 'fixed';
      ref$.top = 0;
      ref$.opacity = 0;
      document.body.appendChild(ta);
      ta.select();
      ok = (function(){
        try {
          return document.execCommand('copy');
        } catch (e$) {
          e = e$;
          return false;
        }
      }());
      document.body.removeChild(ta);
      if (ok) {
        return res();
      } else {
        return rej();
      }
    });
  };
  hex = function(c){
    return Array.from(c).map(function(it){
      var h, ref$;
      h = it.codePointAt(0).toString(16).toUpperCase();
      return "U+" + ('000' + h).slice(-((ref$ = h.length) > 4 ? ref$ : 4));
    }).join(' ');
  };
  isMl = function(c){
    return /\n/.test(c);
  };
  brief = function(c){
    if (isMl(c) || Array.from(c).length > 8) {
      return '';
    } else {
      return hex(c);
    }
  };
  FW = /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/;
  shrink = function(n, w, h, min){
    var k;
    min == null && (min = 0.2);
    n.style.zoom = '';
    k = Math.min(1, w / (n.scrollWidth || 1), h / (n.scrollHeight || 1));
    if (k < 1) {
      return n.style.zoom = Math.max(min, k);
    }
  };
  toast = document.createElement('div');
  toast.className = 'mt-sym-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  handle = null;
  showToast = function(html, cls){
    var c;
    cls == null && (cls = '');
    toast.className = "mt-sym-toast " + cls;
    toast.innerHTML = html;
    if (c = toast.querySelector('.is-ml .mt-sym-toast-c')) {
      shrink(c, window.innerWidth - 72, window.innerHeight * 0.4);
    }
    toast.classList.add('on');
    if (handle) {
      clearTimeout(handle);
    }
    return handle = setTimeout(function(){
      return toast.classList.remove('on');
    }, 1600);
  };
  esc = function(it){
    return (it || '').replace(/[&<>"]/g, function(it){
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
      }[it];
    });
  };
  load = function(){
    var e;
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]').filter(function(it){
        return it && it.c;
      });
    } catch (e$) {
      e = e$;
      return [];
    }
  };
  save = function(list){
    var e;
    try {
      return localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e$) {
      return e = e$;
    }
  };
  renderRecent = function(it){
    var list, box, i$, len$, b, ref$, s, cs, results$ = [];
    if (!recent) {
      return;
    }
    list = load();
    recent.hidden = !list.length;
    box = recent.querySelector('.mt-sym-recent-list');
    box.innerHTML = '';
    for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
      it = list[i$];
      b = document.createElement('button');
      b.type = 'button';
      b.className = 'mt-sym';
      b.title = [it.n, brief(it.c)].filter(fn$).join(' · ');
      ref$ = b.dataset;
      ref$.c = it.c;
      ref$.n = it.n || '';
      s = document.createElement('span');
      s.className = 'mt-sym-c';
      if (INV.test(it.c)) {
        s.textContent = hex(it.c).split(' ')[0].slice(2);
        b.classList.add('is-code');
      } else {
        s.textContent = it.c;
      }
      if (isMl(it.c)) {
        b.classList.add('is-ml');
        if (FW.test(it.c)) {
          b.classList.add('is-fw');
        }
      }
      b.appendChild(s);
      box.appendChild(b);
    }
    cs = Array.from(box.querySelectorAll('.mt-sym:not(.is-ml):not(.is-code) .mt-sym-c'));
    cs.filter(function(it){
      return it.scrollWidth > it.clientWidth + 1;
    }).map(function(it){
      return it.parentNode.classList.add('is-long');
    });
    for (i$ = 0, len$ = (ref$ = box.querySelectorAll('.is-ml .mt-sym-c')).length; i$ < len$; ++i$) {
      s = ref$[i$];
      results$.push(shrink(s, 160, 36));
    }
    return results$;
    function fn$(it){
      return it;
    }
  };
  addRecent = function(c, n){
    var list;
    list = [{
      c: c,
      n: n
    }].concat(load().filter(function(it){
      return it.c !== c;
    }));
    save(list.slice(0, MAX));
    return renderRecent();
  };
  if (recent) {
    recent.querySelector('.mt-sym-clear').addEventListener('click', function(){
      var e;
      try {
        localStorage.removeItem(KEY);
      } catch (e$) {
        e = e$;
      }
      return renderRecent();
    });
  }
  renderRecent();
  document.addEventListener('click', function(e){
    var n, c, name;
    if (!(n = e.target.closest('.mt-sym[data-c]'))) {
      return;
    }
    c = n.dataset.c;
    name = n.dataset.n || '';
    copy(c).then(function(){
      var u, cls;
      n.classList.add('copied');
      setTimeout(function(){
        return n.classList.remove('copied');
      }, 800);
      u = brief(c);
      cls = isMl(c)
        ? "is-ml" + (FW.test(c) ? ' is-fw' : '')
        : !u ? 'is-long' : '';
      return showToast(("<span class=\"mt-sym-toast-c\">" + esc(c) + "</span><span class=\"mt-sym-toast-t\"><b>" + esc(recent.dataset.copied) + "</b>") + (name ? " · " + esc(name) : '') + (u ? " <small>" + u + "</small>" : '') + "</span>", cls);
    })['catch'](function(){
      return showToast("<span>" + esc(recent.dataset.failed) + "</span>");
    });
    addRecent(c, name);
    if (typeof gtag === 'function') {
      return gtag('event', 'symbol_copy', {
        page: location.pathname,
        symbol: c.slice(0, 100)
      });
    }
  });
  input = bar && bar.querySelector('input[type=search]');
  items = Array.from(root.querySelectorAll('.mt-sym-groups .mt-sym'));
  groups = Array.from(root.querySelectorAll('.mt-sym-groups .mt-sym-group'));
  blocks = Array.from(root.querySelectorAll('.mt-sym-groups .mt-sym-block'));
  none = root.querySelector('.mt-sym-none');
  filter = function(){
    var words, hide, i$, ref$, len$, n, hit, count, g, vis, b;
    words = input.value.toLowerCase().trim().split(/\s+/).filter(function(it){
      return it;
    });
    hide = Array.from(input.value).filter(function(it){
      return INV.test(it);
    });
    for (i$ = 0, len$ = (ref$ = items).length; i$ < len$; ++i$) {
      n = ref$[i$];
      hit = words.length && words.every(fn$);
      hit = hit || (hide.length && in$(n.dataset.c, hide));
      n.hidden = (words.length || hide.length) && !hit;
    }
    count = 0;
    for (i$ = 0, len$ = (ref$ = groups).length; i$ < len$; ++i$) {
      g = ref$[i$];
      vis = Array.from(g.querySelectorAll('.mt-sym')).some(fn1$);
      g.hidden = !vis;
      if (vis) {
        count++;
      }
    }
    for (i$ = 0, len$ = (ref$ = blocks).length; i$ < len$; ++i$) {
      b = ref$[i$];
      b.hidden = !Array.from(b.querySelectorAll('.mt-sym-group')).some(fn2$);
    }
    if (none) {
      return none.hidden = !!count;
    }
    function fn$(w){
      return (n.dataset.q || '').indexOf(w) >= 0;
    }
    function fn1$(it){
      return !it.hidden;
    }
    function fn2$(it){
      return !it.hidden;
    }
  };
  if (input) {
    input.addEventListener('input', filter);
  }
  if (bar) {
    bar.querySelector('.mt-sym-chips').addEventListener('click', function(e){
      var a, n, top;
      if (!(a = e.target.closest('a'))) {
        return;
      }
      if (!(n = document.getElementById(a.getAttribute('href').slice(1)))) {
        return;
      }
      e.preventDefault();
      if (n.hidden && input) {
        input.value = '';
        filter();
      }
      top = n.getBoundingClientRect().top + window.pageYOffset - bar.offsetHeight - 12;
      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
      if (history.replaceState) {
        return history.replaceState(null, '', a.getAttribute('href'));
      }
    });
  }
  fit = function(){
    var cs, i$, len$, s, over, ref$, r, i, j$, k, f, results$ = [];
    cs = Array.from(root.querySelectorAll('.mt-sym-groups .mt-sym-grid:not(.mt-sym-list) > .mt-sym:not(.is-inv) > .mt-sym-c'));
    for (i$ = 0, len$ = cs.length; i$ < len$; ++i$) {
      s = cs[i$];
      if (s.dataset.fit) {
        s.style.fontSize = s.parentNode.style.gridColumn = '';
        s.parentNode.classList.remove('is-wrap');
        delete s.dataset.fit;
      }
    }
    over = cs.filter(function(it){
      return it.offsetParent && it.scrollWidth > it.clientWidth + 1;
    }).map(function(it){
      return [it, it.scrollWidth / it.clientWidth];
    });
    for (i$ = 0, len$ = over.length; i$ < len$; ++i$) {
      ref$ = over[i$], s = ref$[0], r = ref$[1];
      s.dataset.fit = 1;
      if (r > 1.6) {
        s.parentNode.style.gridColumn = "span " + Math.min(3, Math.ceil(r / 1.4));
      }
    }
    for (i$ = 0; i$ < 3; ++i$) {
      i = i$;
      over = over.map(fn$).filter(fn1$);
      if (!over.length) {
        break;
      }
      over = over.map(fn2$);
      for (j$ = 0, len$ = over.length; j$ < len$; ++j$) {
        ref$ = over[j$], s = ref$[0], k = ref$[1], f = ref$[2];
        if (f <= 13) {
          s.parentNode.classList.add('is-wrap');
          continue;
        }
        s.style.fontSize = Math.max(13, Math.floor(f * k * 0.95)) + "px";
      }
    }
    for (i$ = 0, len$ = over.length; i$ < len$; ++i$) {
      s = over[i$][0];
      if (s.scrollWidth > s.clientWidth + 1) {
        results$.push(s.parentNode.classList.add('is-wrap'));
      }
    }
    return results$;
    function fn$(arg$){
      var s;
      s = arg$[0];
      return s;
    }
    function fn1$(it){
      return it.scrollWidth > it.clientWidth + 1;
    }
    function fn2$(it){
      return [it, it.clientWidth / it.scrollWidth, parseFloat(getComputedStyle(it).fontSize)];
    }
  };
  fit();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fit);
  }
  vw = window.innerWidth;
  fitHandle = null;
  return window.addEventListener('resize', function(){
    if (window.innerWidth === vw) {
      return;
    }
    vw = window.innerWidth;
    clearTimeout(fitHandle);
    return fitHandle = setTimeout(fit, 200);
  });
})();
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}