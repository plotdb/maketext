(function(){
  var recent, bar, KEY, MAX, INV, root, copy, hex, isMl, brief, FW, shrink, toast, handle, showToast, esc, mem, load, save, renderRecent, addRecent, ref$, spy, links, targets, cur, setActive, seen, lock, unlock, io, box, fit, vw, fitHandle;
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
  mem = null;
  load = function(){
    var e;
    if (mem) {
      return mem;
    }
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
      localStorage.setItem(KEY, JSON.stringify(list));
      if (localStorage.getItem(KEY) !== JSON.stringify(list)) {
        return mem = list;
      }
    } catch (e$) {
      e = e$;
      return mem = list;
    }
  };
  renderRecent = function(it){
    var list, box, i$, len$, b, ref$, s, cs, results$ = [];
    if (!recent) {
      return;
    }
    list = load();
    recent.classList.toggle('is-empty', !list.length);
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
    if ((ref$ = recent.querySelector('.mt-sym-all')) != null) {
      ref$.addEventListener('click', function(){
        var list, c;
        list = load();
        if (!list.length) {
          return;
        }
        c = list.map(function(it){
          return it.c;
        }).join(list.some(function(it){
          return isMl(it.c);
        }) ? '\n' : ' ');
        return copy(c).then(function(){
          var cls;
          cls = isMl(c) ? "is-ml" + (FW.test(c) ? ' is-fw' : '') : 'is-long';
          return showToast("<span class=\"mt-sym-toast-c\">" + esc(c) + "</span><span class=\"mt-sym-toast-t\"><b>" + esc(recent.dataset.copied) + "</b> · " + list.length + "</span>", cls);
        })['catch'](function(){
          return showToast("<span>" + esc(recent.dataset.failed) + "</span>");
        });
      });
    }
  }
  if (recent) {
    recent.querySelector('.mt-sym-reset').addEventListener('click', function(){
      var e;
      try {
        localStorage.removeItem(KEY);
      } catch (e$) {
        e = e$;
      }
      mem = null;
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
  spy = bar && bar.querySelector('.mt-sym-spy');
  if (spy) {
    links = Array.from(spy.querySelectorAll('a[href^="#"]')).filter(function(a){
      if (document.getElementById(a.getAttribute('href').slice(1))) {
        return true;
      }
      a.remove();
      return false;
    });
    if (links.length < 3) {
      spy.remove();
      spy = null;
    }
  }
  if (spy) {
    targets = links.map(function(it){
      return document.getElementById(it.getAttribute('href').slice(1));
    });
    cur = null;
    setActive = function(i){
      var a;
      if (cur === i) {
        return;
      }
      if (cur != null) {
        links[cur].classList.remove('on');
        links[cur].removeAttribute('aria-current');
      }
      cur = i;
      a = links[i];
      a.classList.add('on');
      a.setAttribute('aria-current', 'true');
      if (spy.scrollWidth > spy.clientWidth + 1) {
        return spy.scrollTo({
          left: a.offsetLeft - (spy.clientWidth - a.offsetWidth) / 2,
          behavior: 'smooth'
        });
      } else if (spy.scrollHeight > spy.clientHeight + 1) {
        return spy.scrollTo({
          top: a.offsetTop - (spy.clientHeight - a.offsetHeight) / 2,
          behavior: 'smooth'
        });
      }
    };
    seen = new Set();
    lock = null;
    unlock = function(){
      clearTimeout(lock);
      return lock = null;
    };
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function(es){
        var i$, len$, e, i;
        for (i$ = 0, len$ = es.length; i$ < len$; ++i$) {
          e = es[i$];
          if (e.isIntersecting) {
            seen.add(e.target);
          } else {
            seen['delete'](e.target);
          }
        }
        if (lock) {
          return;
        }
        i = targets.findIndex(function(it){
          return seen.has(it);
        });
        if (i >= 0) {
          return setActive(i);
        }
      }, {
        rootMargin: '-120px 0px -60% 0px'
      });
      targets.map(function(it){
        return io.observe(it);
      });
      if ((box = targets[0].closest('.mt-sym-groups')) || (box = targets[0].parentNode)) {
        new IntersectionObserver(function(es){
          return spy.classList.toggle('is-off', !es[es.length - 1].isIntersecting);
        }).observe(box);
      }
    }
    window.addEventListener('scrollend', unlock);
    spy.addEventListener('click', function(e){
      var a, i, top;
      if (!(a = e.target.closest('a'))) {
        return;
      }
      if ((i = links.indexOf(a)) < 0) {
        return;
      }
      e.preventDefault();
      top = targets[i].getBoundingClientRect().top + window.pageYOffset - bar.offsetHeight - 12;
      clearTimeout(lock);
      lock = setTimeout(unlock, 1500);
      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
      setActive(i);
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