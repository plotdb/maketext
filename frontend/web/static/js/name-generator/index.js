var slice$ = [].slice, arrayFrom$ = Array.from || function(x){return slice$.call(x);};
(function(){
  var tool, cfg, e, gen, lng, ui, $, count, rules, lists, rnd, pick, len, opt, i$, ref$, len$, g, val, split, cap, fill, okRule, pickRule, latin, cuts, merge, abc, cp, math, range, sc, FONTS, frames, styled, items, make, esc, render, extra, toast, show, copy, view, s, timer;
  if (!(tool = document.querySelector('.mt-ng2-tool'))) {
    return;
  }
  cfg = (function(){
    try {
      return JSON.parse(document.getElementById('ng2-cfg').textContent);
    } catch (e$) {
      e = e$;
      return {};
    }
  }());
  gen = cfg.gen || {};
  lng = cfg.lng || 'en';
  ui = cfg.ui || {};
  $ = function(it){
    return tool.querySelector(it);
  };
  count = gen.count || 30;
  rules = (gen.rules || {})[lng] || (gen.rules || {}).en || [];
  lists = (gen.lists || {})[lng] || (gen.lists || {}).en || {};
  rnd = function(n){
    return Math.floor(Math.random() * n);
  };
  pick = function(a){
    return a[rnd(a.length)];
  };
  len = function(it){
    return Array.from(it).length;
  };
  opt = {};
  for (i$ = 0, len$ = (ref$ = tool.querySelectorAll('.mt-ng2-seg[data-opt]')).length; i$ < len$; ++i$) {
    g = ref$[i$];
    opt[g.dataset.opt] = g.querySelector('.on').dataset.v;
  }
  val = function(k){
    var ref$;
    return ((ref$ = tool.querySelector("[data-k=" + k + "]")) != null ? ref$.value : void 8) || '';
  };
  split = function(s){
    var i;
    s = String(s);
    i = s.indexOf('|');
    if (i < 0) {
      return [s, ''];
    } else {
      return [s.slice(0, i), s.slice(i + 1)];
    }
  };
  cap = function(it){
    if (it) {
      return it.charAt(0).toUpperCase() + it.slice(1);
    } else {
      return it;
    }
  };
  fill = function(p){
    var notes, face, text;
    notes = [];
    face = [];
    text = p.replace(/\{([A-Za-z0-9_]+)\}/g, function(m, k){
      var up, key, a, ref$, w, n;
      switch (k) {
      case 'num':
        return (1 + rnd(99)) + "";
      case 'num3':
        return (100 + rnd(900)) + "";
      case 'in':
        return val('in').trim() || '';
      }
      up = /^[A-Z]/.test(k) && !lists[k];
      key = up ? k.charAt(0).toLowerCase() + k.slice(1) : k;
      if (!(a = lists[key]) || !a.length) {
        return '';
      }
      ref$ = split(pick(a)), w = ref$[0], n = ref$[1];
      if (n) {
        notes.push(n);
      }
      face.push(key + ":" + w);
      if (up) {
        return cap(w);
      } else {
        return w;
      }
    });
    return {
      text: text.replace(/\s+/g, ' ').trim(),
      note: notes.join(' · '),
      face: face
    };
  };
  okRule = function(r){
    var k, ref$, v, vs;
    if (!r.when) {
      return true;
    }
    for (k in ref$ = r.when) {
      v = ref$[k];
      vs = Array.isArray(v)
        ? v
        : [v];
      if (!in$(opt[k], vs)) {
        return false;
      }
    }
    return true;
  };
  pickRule = function(){
    var rs, total, x, i$, len$, r;
    rs = rules.filter(okRule);
    if (!rs.length) {
      return null;
    }
    total = rs.reduce(function(a, r){
      return a + (r.w || 1);
    }, 0);
    x = Math.random() * total;
    for (i$ = 0, len$ = rs.length; i$ < len$; ++i$) {
      r = rs[i$];
      x -= r.w || 1;
      if (x < 0) {
        return r;
      }
    }
    return rs[rs.length - 1];
  };
  latin = function(it){
    return /^[A-Za-z\s'-]+$/.test(it);
  };
  cuts = function(s){
    var out, i$, to$, i;
    s = s.trim();
    out = [];
    for (i$ = 2, to$ = s.length - 1; i$ < to$; ++i$) {
      i = i$;
      if (/[aeiouy]/i.test(s[i - 1]) && !/[aeiouy]/i.test(s[i]) || i === 2) {
        out.push(i);
      }
    }
    if (!out.length) {
      out.push(Math.ceil(s.length / 2));
    }
    return out;
  };
  merge = function(a, b){
    var out, i$, ref$, len$, ref1$, x, y, j$, len1$, i, k$, ref2$, len2$, j, s, ca, cb, deco;
    a = a.trim();
    b = b.trim();
    if (!a || !b) {
      return [];
    }
    out = [];
    if (latin(a) && latin(b)) {
      for (i$ = 0, len$ = (ref$ = [[a, b], [b, a]]).length; i$ < len$; ++i$) {
        ref1$ = ref$[i$], x = ref1$[0], y = ref1$[1];
        for (j$ = 0, len1$ = (ref1$ = cuts(x)).length; j$ < len1$; ++j$) {
          i = ref1$[j$];
          for (k$ = 0, len2$ = (ref2$ = cuts(y)).length; k$ < len2$; ++k$) {
            j = ref2$[k$];
            s = x.slice(0, i) + y.slice(j);
            if (s.length >= 3) {
              out.push(cap(s.toLowerCase()));
            }
          }
        }
        out.push(cap(x.slice(0, Math.ceil(x.length / 2)).toLowerCase()) + y.slice(Math.floor(y.length / 2)).toLowerCase());
      }
    } else {
      ref$ = [Array.from(a), Array.from(b)], ca = ref$[0], cb = ref$[1];
      for (i$ = 0, len$ = ca.length; i$ < len$; ++i$) {
        x = ca[i$];
        for (j$ = 0, len1$ = cb.length; j$ < len1$; ++j$) {
          y = cb[j$];
          out.push(x + y);
          out.push(y + x);
        }
      }
      out.push(ca[0] + cb[cb.length - 1], cb[0] + ca[ca.length - 1], ca.join('') + cb[cb.length - 1], ca[0] + cb.join(''));
    }
    deco = [a + " × " + b, a + " ♡ " + b, a + "" + b, a + " & " + b];
    return arrayFrom$(new Set(out.concat(deco))).filter(function(it){
      return it && it !== a && it !== b;
    }).map(function(it){
      return {
        text: it,
        note: ''
      };
    });
  };
  abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  cp = function(it){
    return String.fromCodePoint(it);
  };
  math = function(up, digit, holes){
    var m, i$, i;
    holes == null && (holes = {});
    m = {};
    for (i$ = 0; i$ < 52; ++i$) {
      i = i$;
      m[abc[i]] = cp(up + i);
    }
    if (digit) {
      for (i$ = 0; i$ < 10; ++i$) {
        i = i$;
        m[abc[52 + i]] = cp(digit + i);
      }
    }
    return import$(m, holes);
  };
  range = function(up, low, digits){
    var m, i$, i;
    m = {};
    for (i$ = 0; i$ < 26; ++i$) {
      i = i$;
      m[abc[i]] = cp(up + i);
      m[abc[26 + i]] = cp((low || up) + i);
    }
    if (digits) {
      Array.from(digits).map(function(d, i){
        return m[abc[52 + i]] = d;
      });
    }
    return m;
  };
  sc = Array.from("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ");
  FONTS = {
    "bold-script": math(0x1D4D0),
    bold: math(0x1D400, 0x1D7CE),
    fraktur: math(0x1D504, null, {
      C: 'ℭ',
      H: 'ℌ',
      I: 'ℑ',
      R: 'ℜ',
      Z: 'ℨ'
    }),
    double: math(0x1D538, 0x1D7D8, {
      C: 'ℂ',
      H: 'ℍ',
      N: 'ℕ',
      P: 'ℙ',
      Q: 'ℚ',
      R: 'ℝ',
      Z: 'ℤ'
    }),
    "small-caps": function(){
      var m, i$, i, results$ = [];
      m = {};
      for (i$ = 0; i$ < 26; ++i$) {
        i = i$;
        m[abc[i]] = sc[i];
        m[abc[26 + i]] = sc[i];
        results$.push(m);
      }
      return results$;
    }(),
    mono: math(0x1D670, 0x1D7F6),
    wide: range(0xFF21, 0xFF41, "０１２３４５６７８９"),
    circled: range(0x24B6, 0x24D0, "⓪①②③④⑤⑥⑦⑧⑨")
  };
  frames = cfg.frames || [];
  styled = function(s, x){
    var m, f;
    m = FONTS[val('font')];
    if (m) {
      s = Array.from(s).map(function(it){
        return m[it] || it;
      }).join('');
    }
    f = val('frame');
    if (f === '*') {
      f = (x && (x.frame || (x.frame = pick(frames)))) || '';
    }
    if (f) {
      s = f.replace('%s', function(){
        return s;
      });
    }
    return s;
  };
  items = [];
  make = function(){
    var seen, fresh, tries, r, x, kept;
    seen = new Set(items.filter(function(it){
      return it.lock;
    }).map(function(it){
      return it.text;
    }));
    fresh = [];
    if (gen.mode === 'merge') {
      fresh = merge(val('a'), val('b')).filter(function(it){
        return !seen.has(it.text);
      });
      fresh.sort(function(){
        return Math.random() - 0.5;
      });
    } else {
      tries = 0;
      while (fresh.length < count && tries++ < count * 30) {
        if (!(r = pickRule())) {
          break;
        }
        x = fill(r.p);
        if (!x.text || seen.has(x.text)) {
          continue;
        }
        seen.add(x.text);
        fresh.push(x);
      }
    }
    kept = items.filter(function(it){
      return it.lock;
    });
    items = kept.concat(fresh.slice(0, Math.max(0, count - kept.length)));
    return render();
  };
  esc = function(it){
    return String(it).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  render = function(){
    var lim;
    lim = +val('limit') || 0;
    return view.set(items.map(function(x){
      var s, over;
      s = styled(x.text, x);
      over = lim && len(s) > lim;
      return {
        text: s,
        note: x.note,
        face: x.face,
        lock: x.lock,
        src: x.text,
        cls: (x.lock ? ' is-lock' : '') + "" + (over ? ' is-over' : ''),
        tail: lim ? "<i class=\"mt-ng2-len\">" + len(s) + "/" + lim + "</i>" : ''
      };
    }));
  };
  extra = function(x){
    return "<a class=\"mt-ng2-deco\" href=\"" + esc(cfg.deco + '?name=' + encodeURIComponent(x.src)) + "\" target=\"_blank\" rel=\"noopener\" aria-label=\"" + esc(ui.deco) + "\" data-tip=\"" + esc(ui.deco) + "\"><span>✨</span></a><button type=\"button\" class=\"mt-ng2-lock\" aria-pressed=\"" + !!x.lock + "\" title=\"" + esc(x.lock
      ? ui.locked
      : ui.lock) + "\"><i class=\"fa fa-" + (x.lock ? 'lock' : 'unlock-alt') + "\"></i></button>";
  };
  toast = null;
  show = function(s){
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'mt-ng2-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = (ui.copied || 'Copied') + "  " + s;
    toast.classList.add('on');
    clearTimeout(toast._t);
    return toast._t = setTimeout(function(){
      return toast.classList.remove('on');
    }, 1400);
  };
  copy = function(s){
    var ref$;
    (((ref$ = navigator.clipboard) != null ? ref$.writeText(s) : void 8) || Promise.reject()).then(function(){
      return show(s);
    })['catch'](function(){
      var ta;
      ta = document.createElement('textarea');
      ta.value = s;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e$) {}
      ta.remove();
      return show(s);
    });
    if (typeof gtag === 'function') {
      return gtag('event', 'name_copy', {
        page: location.pathname
      });
    }
  };
  view = ngFace({
    el: $('.mt-ng2-res'),
    menu: $('.mt-ng2-allw'),
    view: $('.mt-ng2-view'),
    viewBox: $('.mt-ng2-viewbox'),
    copy: copy,
    extra: extra,
    act: function(e, x, i){
      if (e.target.closest('.mt-ng2-lock')) {
        items[i].lock = !items[i].lock;
        render();
        return true;
      }
    }
  });
  $('.mt-ng2-go').addEventListener('click', make);
  for (i$ = 0, len$ = (ref$ = tool.querySelectorAll('.mt-ng2-seg[data-opt]')).length; i$ < len$; ++i$) {
    g = ref$[i$];
    g.addEventListener('click', fn$);
  }
  for (i$ = 0, len$ = (ref$ = tool.querySelectorAll('select[data-k]')).length; i$ < len$; ++i$) {
    s = ref$[i$];
    s.addEventListener('change', render);
  }
  timer = null;
  for (i$ = 0, len$ = (ref$ = tool.querySelectorAll('input[data-k]')).length; i$ < len$; ++i$) {
    s = ref$[i$];
    s.addEventListener('input', fn1$);
  }
  make();
  if (cfg.face) {
    return view.load(cfg.face);
  }
  function fn$(e){
    var g, b, i$, ref$, len$, x;
    g = e.currentTarget;
    if (!(b = e.target.closest('button'))) {
      return;
    }
    for (i$ = 0, len$ = (ref$ = g.querySelectorAll('button')).length; i$ < len$; ++i$) {
      x = ref$[i$];
      x.classList.toggle('on', x === b);
      x.setAttribute('aria-pressed', (x === b) + "");
    }
    opt[g.dataset.opt] = b.dataset.v;
    return make();
  }
  function fn1$(){
    clearTimeout(timer);
    return timer = setTimeout(make, 300);
  }
})();
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}