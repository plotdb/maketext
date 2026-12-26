(function(){
  var recent, bar, KEY, MAX, INV, root, copy, hex, isMl, brief, FW, shrink, toast, handle, showToast, esc, mem, load, save, renderRecent, addRecent, ref$, setDock, spy, i$, ref1$, len$, a, links, targets, cur, setActive, seen, lock, unlock, io, box, ctrl, groupsBox, GRID, grids, orig, gname, g, list, gn, j$, len1$, b, flat, state, byCode, lang, collator, e, byName, sorter, apply, sw, input, nores, find, search, cards, catBox, cat, filter, setQ, ref2$, ref3$, n, fit, hideMissing, vw, fitHandle;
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
    var list, box, i$, len$, w, x, b, ref$, s, cs, results$ = [];
    if (!recent) {
      return;
    }
    list = load();
    recent.classList.toggle('is-empty', !list.length);
    box = recent.querySelector('.mt-sym-recent-list');
    box.innerHTML = '';
    for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
      it = list[i$];
      w = document.createElement('span');
      w.className = 'mt-sym-ri';
      x = document.createElement('button');
      x.type = 'button';
      x.className = 'mt-sym-x';
      x.title = recent.dataset.remove || '';
      x.innerHTML = '&times;';
      x.setAttribute('aria-label', recent.dataset.remove) || '';
      x.dataset.c = it.c;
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
      w.appendChild(b);
      w.appendChild(x);
      box.appendChild(w);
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
  recent.addEventListener('click', function(e){
    var x;
    if (!(x = e.target.closest('.mt-sym-x'))) {
      return;
    }
    e.stopPropagation();
    save(load().filter(function(it){
      return it.c !== x.dataset.c;
    }));
    return renderRecent();
  });
  renderRecent();
  setDock = function(){
    return document.documentElement.style.setProperty('--mt-sym-dock-h', recent.offsetHeight + "px");
  };
  setDock();
  if (window.ResizeObserver) {
    new ResizeObserver(setDock).observe(recent);
  }
  document.addEventListener('click', function(e){
    var n, c, name;
    if (!(n = e.target.closest('.mt-sym[data-c]')) || e.target.closest('.mt-sym-x')) {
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
    for (i$ = 0, len$ = (ref1$ = spy.querySelectorAll('.mt-sym-spy-x')).length; i$ < len$; ++i$) {
      a = ref1$[i$];
      a.addEventListener('click', fn$);
    }
    links = Array.from(spy.querySelectorAll('a[href^="#"]:not(.mt-sym-spy-x)')).filter(function(a){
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
          var e;
          e = es[es.length - 1];
          return spy.classList.toggle('is-off', !e.isIntersecting && e.boundingClientRect.top < 0);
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
  ctrl = bar && bar.querySelector('.mt-sym-ctrl');
  groupsBox = document.querySelector('.mt-sym-groups');
  GRID = '.mt-sym-grid.mt-sym-list, .mt-emo-grid, .mt-s2-grid';
  grids = groupsBox
    ? Array.from(groupsBox.querySelectorAll(GRID))
    : [];
  if (ctrl && !document.querySelector('.mt-sym-home') && grids.length && grids.reduce(function(a, g){
    return a + g.children.length;
  }, 0) > 1) {
    ctrl.hidden = false;
    orig = grids.map(function(it){
      return [it, Array.from(it.children)];
    });
    if (!grids.some(function(it){
      return !it.classList.contains('mt-s2-grid');
    })) {
      ctrl.querySelector('[data-sort]').parentNode.hidden = true;
    }
    gname = function(g){
      var ret, sec, h;
      ret = [];
      sec = g;
      while ((sec = sec.parentNode.closest('.mt-sym-group')) && groupsBox.contains(sec)) {
        if (h = sec.querySelector(':scope > .mt-sym-gname, :scope > .mt-emo-sname')) {
          ret.push(h.textContent);
        }
      }
      return ret.join(' ');
    };
    for (i$ = 0, len$ = orig.length; i$ < len$; ++i$) {
      ref1$ = orig[i$], g = ref1$[0], list = ref1$[1];
      gn = gname(g);
      for (j$ = 0, len1$ = list.length; j$ < len1$; ++j$) {
        b = list[j$];
        b._g = gn;
      }
    }
    flat = null;
    state = {
      sort: 'style',
      group: true
    };
    byCode = function(a, b){
      return (+a.dataset.u || 0) - (+b.dataset.u || 0);
    };
    lang = document.documentElement.lang || 'en';
    collator = (function(){
      try {
        return new Intl.Collator(lang);
      } catch (e$) {
        e = e$;
        return null;
      }
    }());
    byName = function(a, b){
      var ref$, x, y;
      ref$ = [a.dataset.n || '', b.dataset.n || ''], x = ref$[0], y = ref$[1];
      if (!x || !y) {
        return (x
          ? -1
          : y ? 1 : 0) || byCode(a, b);
      }
      return (collator
        ? collator.compare(x, y)
        : x < y
          ? -1
          : x > y ? 1 : 0) || byCode(a, b);
    };
    sorter = function(){
      if (state.sort === 'code') {
        return byCode;
      } else if (state.sort === 'name') {
        return byName;
      } else {
        return null;
      }
    };
    apply = function(){
      var i$, ref$, len$, ref1$, g, list, that, m, cls, seen, all, j$, len1$, n, fgs, x;
      if (state.group) {
        if (flat) {
          flat.hidden = true;
        }
        groupsBox.classList.remove('is-flat');
        for (i$ = 0, len$ = (ref$ = orig).length; i$ < len$; ++i$) {
          ref1$ = ref$[i$], g = ref1$[0], list = ref1$[1];
          ((that = sorter()) ? list.slice().sort(that) : list).map(fn$);
          if (m = g.querySelector(':scope > .mt-s2-more')) {
            g.appendChild(m);
          }
        }
      } else {
        if (!flat) {
          flat = document.createElement('section');
          flat.className = 'mt-sym-group mt-sym-flat';
          cls = Array.from(new Set(grids.map(function(it){
            return it.className;
          })));
          flat.innerHTML = cls.map(function(it){
            return "<div class=\"" + it + "\"></div>";
          }).join('');
          groupsBox.insertBefore(flat, groupsBox.firstChild);
        }
        flat.hidden = false;
        groupsBox.classList.add('is-flat');
        seen = new Set();
        all = [];
        for (i$ = 0, len$ = (ref$ = orig).length; i$ < len$; ++i$) {
          ref1$ = ref$[i$], g = ref1$[0], list = ref1$[1];
          for (j$ = 0, len1$ = list.length; j$ < len1$; ++j$) {
            n = list[j$];
            if (seen.has(n.dataset.c)) {
              g.appendChild(n);
              continue;
            }
            seen.add(n.dataset.c);
            all.push(n);
          }
        }
        if (that = sorter()) {
          all.sort(that);
        }
        fgs = {};
        for (i$ = 0, len$ = (ref$ = flat.children).length; i$ < len$; ++i$) {
          x = ref$[i$];
          fgs[x.className] = x;
        }
        for (i$ = 0, len$ = all.length; i$ < len$; ++i$) {
          n = all[i$];
          fgs[n.parentNode.className].appendChild(n);
        }
      }
      if (spy) {
        spy.classList.toggle('is-flat', !state.group);
      }
      return find();
      function fn$(it){
        return g.appendChild(it);
      }
    };
    ctrl.addEventListener('click', function(e){
      var b, i$, ref$, len$, x;
      if (!(b = e.target.closest('[data-sort]'))) {
        return;
      }
      state.sort = b.dataset.sort;
      for (i$ = 0, len$ = (ref$ = ctrl.querySelectorAll('[data-sort]')).length; i$ < len$; ++i$) {
        x = ref$[i$];
        x.classList.toggle('active', x === b);
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      }
      return apply();
    });
    sw = ctrl.querySelector('.mt-sym-ctrl-g');
    sw.addEventListener('click', function(){
      state.group = !state.group;
      sw.setAttribute('aria-checked', state.group ? 'true' : 'false');
      sw.querySelector('.switch').classList.toggle('on', state.group);
      return apply();
    });
    input = ctrl.querySelector('.mt-sym-find');
    nores = null;
    find = function(){
      var qs, n, i$, ref$, len$, ref1$, g, list, j$, len1$, b, txt, show, sec;
      qs = input.value.trim().toLowerCase().replace(/\bu\+/g, '').split(/\s+/).filter(function(it){
        return it;
      });
      n = 0;
      for (i$ = 0, len$ = (ref$ = orig).length; i$ < len$; ++i$) {
        ref1$ = ref$[i$], g = ref1$[0], list = ref1$[1];
        for (j$ = 0, len1$ = list.length; j$ < len1$; ++j$) {
          b = list[j$];
          txt = [b.dataset.n, b.dataset.k, b.dataset.c, b.title, b.dataset.u ? (+b.dataset.u).toString(16) : '', b._g].join(' ').toLowerCase();
          show = qs.every(fn$);
          b.hidden = !show;
          if (show) {
            n++;
          }
        }
      }
      for (i$ = 0, len$ = (ref$ = groupsBox.querySelectorAll('.mt-sym-group')).length; i$ < len$; ++i$) {
        sec = ref$[i$];
        if (!sec.querySelector(GRID)) {
          continue;
        }
        sec.hidden = (qs.length && !sec.querySelector('.mt-sym:not([hidden])')) || (sec.classList.contains('mt-sym-flat') && state.group);
      }
      if (!nores) {
        nores = document.createElement('p');
        nores.className = 'mt-sym-nores text-muted';
        nores.textContent = ctrl.dataset.none || '';
        groupsBox.parentNode.insertBefore(nores, groupsBox);
      }
      return nores.hidden = !qs.length || n > 0;
      function fn$(it){
        return txt.indexOf(it) >= 0;
      }
    };
    input.addEventListener('input', find);
  }
  if (search = document.querySelector('.mt-sym-search')) {
    cards = Array.from(document.querySelectorAll('.mt-sym-cards .mt-sym-card'));
    for (i$ = 0, len$ = (ref1$ = document.querySelectorAll('.mt-sym-feat-c')).length; i$ < len$; ++i$) {
      a = ref1$[i$];
      a.addEventListener('click', fn1$);
    }
    catBox = document.querySelector('.mt-sym-cats');
    nores = document.querySelector('.mt-sym-nores');
    cat = '';
    filter = function(){
      var qs, n, i$, ref$, len$, c, show;
      qs = search.value.trim().toLowerCase().split(/\s+/).filter(function(it){
        return it;
      });
      n = 0;
      for (i$ = 0, len$ = (ref$ = cards).length; i$ < len$; ++i$) {
        c = ref$[i$];
        show = (!cat || c.dataset.cat === cat) && qs.every(fn$);
        c.hidden = !show;
        if (show) {
          n++;
        }
      }
      if (nores) {
        return nores.hidden = n > 0;
      }
      function fn$(it){
        return (c.dataset.q || '').indexOf(it) >= 0;
      }
    };
    search.addEventListener('input', filter);
    setQ = function(q){
      search.value = q;
      filter();
      return search.focus();
    };
    if ((ref1$ = document.querySelector('.mt-sym-search-x')) != null) {
      ref1$.addEventListener('click', function(){
        return setQ('');
      });
    }
    if ((ref2$ = document.querySelector('.mt-sym-keys')) != null) {
      ref2$.addEventListener('click', function(e){
        var b;
        if (b = e.target.closest('button[data-q]')) {
          return setQ(b.dataset.q);
        }
      });
    }
    if (catBox) {
      catBox.addEventListener('click', function(e){
        var b, i$, ref$, len$, x;
        if (!(b = e.target.closest('button[data-cat]'))) {
          return;
        }
        cat = b.dataset.cat;
        for (i$ = 0, len$ = (ref$ = catBox.querySelectorAll('button')).length; i$ < len$; ++i$) {
          x = ref$[i$];
          x.classList.toggle('on', x === b);
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        }
        return filter();
      });
    }
  }
  if (window.IntersectionObserver) {
    for (i$ = 0, len$ = (ref3$ = document.querySelectorAll('.mt-sym-bar, .mt-sym-filter')).length; i$ < len$; ++i$) {
      n = ref3$[i$];
      new IntersectionObserver(fn2$, {
        threshold: [1]
      }).observe(n);
    }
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
  hideMissing = function(){
    var cv, ctx, draw, refs, i$, ref$, len$, b, c, s, font, p, sec, bs, a, results$ = [];
    cv = document.createElement('canvas');
    cv.width = cv.height = 40;
    if (!(ctx = cv.getContext('2d', {
      willReadFrequently: true
    }))) {
      return;
    }
    ctx.textBaseline = 'middle';
    draw = function(c, font){
      var d, ref$, n, h, i$, to$, i;
      ctx.clearRect(0, 0, 40, 40);
      ctx.font = "28px " + font;
      ctx.fillText(c, 4, 20);
      d = ctx.getImageData(0, 0, 40, 40).data;
      ref$ = [0, 0], n = ref$[0], h = ref$[1];
      for (i$ = 3, to$ = d.length; i$ < to$; i$ += 4) {
        i = i$;
        if (d[i]) {
          n++;
          h = h * 31 + i + d[i] | 0;
        }
      }
      if (n) {
        return n + ":" + h;
      } else {
        return '';
      }
    };
    refs = {};
    for (i$ = 0, len$ = (ref$ = root.querySelectorAll('.mt-sym-groups .mt-sym[data-c]:not(.is-inv)')).length; i$ < len$; ++i$) {
      b = ref$[i$];
      c = b.dataset.c.replace(/[︎️]/g, '');
      if (Array.from(c).length !== 1 || !(s = b.querySelector('.mt-sym-c'))) {
        continue;
      }
      font = getComputedStyle(s).fontFamily;
      if (!(font in refs)) {
        refs[font] = draw(String.fromCodePoint(0x10FFFD), font);
      }
      p = draw(c, font);
      if (!p || p === refs[font]) {
        b.classList.add('is-missing');
      }
    }
    for (i$ = 0, len$ = (ref$ = root.querySelectorAll('.mt-sym-groups .mt-sym-group')).length; i$ < len$; ++i$) {
      sec = ref$[i$];
      bs = Array.from(sec.querySelectorAll('.mt-sym'));
      if (!bs.length || !bs.every(fn$)) {
        continue;
      }
      sec.classList.add('is-missing');
      if (sec.id && (a = document.querySelector(".mt-sym-spy a[href=\"#" + sec.id + "\"]"))) {
        results$.push(a.classList.add('is-missing'));
      }
    }
    return results$;
    function fn$(it){
      return it.classList.contains('is-missing');
    }
  };
  try {
    hideMissing();
  } catch (e$) {
    e = e$;
  }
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
  function fn$(e){
    var t, top;
    if (!(t = document.getElementById(this.getAttribute('href').slice(1)))) {
      return;
    }
    e.preventDefault();
    top = t.id === 'landing'
      ? 0
      : t.getBoundingClientRect().top + window.pageYOffset - bar.offsetHeight - 12;
    return window.scrollTo({
      top: top,
      behavior: 'smooth'
    });
  }
  function fn1$(e){
    var b, h;
    if (!(b = document.querySelector(".mt-sym-cats button[data-cat=\"" + this.dataset.cat + "\"]"))) {
      return;
    }
    e.preventDefault();
    b.click();
    if (h = document.getElementById('browse')) {
      return window.scrollTo({
        top: h.getBoundingClientRect().top + window.pageYOffset - 16,
        behavior: 'smooth'
      });
    }
  }
  function fn2$(es){
    var i$, len$, e, results$ = [];
    for (i$ = 0, len$ = es.length; i$ < len$; ++i$) {
      e = es[i$];
      results$.push(e.target.classList.toggle('is-stuck', e.intersectionRatio < 1) && e.boundingClientRect.top < 1);
    }
    return results$;
  }
})();