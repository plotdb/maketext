(function(){
  var recent, bar, KEY, MAX, INV, root, copy, hex, toast, handle, showToast, esc, load, save, renderRecent, addRecent, input, items, groups, blocks, none, filter;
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
  toast = document.createElement('div');
  toast.className = 'mt-sym-toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  handle = null;
  showToast = function(html){
    toast.innerHTML = html;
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
    var list, box, i$, len$, b, ref$, s, results$ = [];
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
      b.title = (it.n ? it.n + " · " : '') + hex(it.c);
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
      b.appendChild(s);
      results$.push(box.appendChild(b));
    }
    return results$;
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
      n.classList.add('copied');
      setTimeout(function(){
        return n.classList.remove('copied');
      }, 800);
      return showToast(("<span class=\"mt-sym-toast-c\">" + esc(c) + "</span><span><b>" + esc(recent.dataset.copied) + "</b>") + (name ? " · " + esc(name) : '') + (" <small>" + hex(c) + "</small></span>"));
    })['catch'](function(){
      return showToast("<span>" + esc(recent.dataset.failed) + "</span>");
    });
    addRecent(c, name);
    if (typeof gtag === 'function') {
      return gtag('event', 'symbol_copy', {
        page: location.pathname,
        symbol: c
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
    return bar.querySelector('.mt-sym-chips').addEventListener('click', function(e){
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
})();
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}