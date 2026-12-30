window.ngFace = function(o){
  var ui, e, esc, store, idx, page, items, got, hl, mode, cache, load, faceOf, hasFace, narrow, lead, ph, pic, note, cell, pola, tile, render, pick, dlg, close, dialog, g, sync, fmt, format, copyAll, w, menu, caret, mark, toggle;
  ui = (function(){
    try {
      return JSON.parse(o.el.dataset.ui);
    } catch (e$) {
      e = e$;
      return {};
    }
  }());
  esc = function(it){
    return String(it).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  store = function(k, v){
    var e;
    try {
      if (v != null) {
        return localStorage.setItem(k, v);
      } else {
        return localStorage.getItem(k);
      }
    } catch (e$) {
      e = e$;
      return null;
    }
  };
  idx = {};
  page = null;
  items = [];
  got = false;
  hl = 0;
  mode = store('ng-view') || 'wall';
  if (mode !== 'list') {
    mode = 'wall';
  }
  cache = {};
  load = function(p){
    page = p;
    if (!p) {
      idx = {};
      render();
      return Promise.resolve();
    }
    cache[p] || (cache[p] = fetch("/assets/name-generator/face/" + p + ".json").then(function(r){
      if (r.ok) {
        return r.json();
      } else {
        return {};
      }
    })['catch'](function(){
      return {};
    }));
    return cache[p].then(function(m){
      if (page === p) {
        idx = m || {};
        return render();
      }
    });
  };
  faceOf = function(x){
    var i$, ref$, len$, k;
    for (i$ = 0, len$ = (ref$ = x.face || []).length; i$ < len$; ++i$) {
      k = ref$[i$];
      if (idx[k]) {
        return "/assets/name-generator/face/" + page + "/" + idx[k] + ".webp";
      }
    }
    return null;
  };
  hasFace = function(){
    return Object.keys(idx).length > 0;
  };
  narrow = function(){
    return window.innerWidth < 768;
  };
  lead = new RegExp('^[^\\p{L}\\p{N}]+', 'u');
  ph = function(x){
    var h, i$, ref$, len$, c, ch;
    h = 0;
    for (i$ = 0, len$ = (ref$ = Array.from(x.text)).length; i$ < len$; ++i$) {
      c = ref$[i$];
      h = (h * 31 + c.codePointAt(0)) % 360;
    }
    ch = Array.from(x.text.replace(lead, '') || x.text)[0] || '';
    return "<span class=\"mt-ng2-ph\" style=\"background:linear-gradient(135deg,hsl(" + h + ",70%,90%),hsl(" + h + ",55%,76%));color:hsl(" + h + ",45%,28%)\">" + esc(ch) + "</span>";
  };
  pic = function(x, f){
    if (f) {
      return "<img src=\"" + f + "\" alt=\"\" loading=\"lazy\" decoding=\"async\">";
    } else {
      return ph(x);
    }
  };
  note = function(x){
    if (x.note) {
      return "<small>" + esc(x.note) + "</small>";
    } else {
      return '';
    }
  };
  cell = function(x, i, face){
    var av, sel;
    av = face ? "<button type=\"button\" class=\"mt-ng2-av\" data-a=\"pick\" aria-label=\"" + esc(ui.zoom) + "\">" + pic(x, faceOf(x)) + "</button>" : '';
    sel = face && i === hl ? ' is-on' : '';
    return "<div class=\"mt-ng2-it" + (x.cls || '') + sel + "\" data-i=\"" + i + "\">" + av + "<button type=\"button\" class=\"mt-ng2-name\" data-a=\"copy\"><b>" + esc(x.text) + "</b>" + note(x) + (x.tail || '') + "<i class=\"fa fa-copy mt-ng2-cp\" aria-hidden=\"true\"></i></button>" + ((typeof o.extra == 'function' ? o.extra(x, i) : void 8) || '') + "</div>";
  };
  pola = function(i){
    var x;
    if (!(x = items[i])) {
      return '';
    }
    return "<button type=\"button\" class=\"mt-ng2-pola\" data-a=\"zoom\" data-i=\"" + i + "\" title=\"" + esc(ui.zoom) + "\">" + pic(x, faceOf(x)) + "<b>" + esc(x.text) + "</b>" + note(x) + "<i class=\"fa fa-search-plus mt-ng2-zoom\" aria-hidden=\"true\"></i></button>";
  };
  tile = function(x, i){
    var big, btn;
    big = i % 7 === 0 ? ' is-big' : '';
    btn = function(a, icon, label){
      return "<button type=\"button\" data-a=\"" + a + "\" title=\"" + esc(label) + "\" aria-label=\"" + esc(label) + "\"><i class=\"fa fa-" + icon + "\"></i></button>";
    };
    return "<div class=\"mt-ng2-tile" + (x.cls || '') + big + "\" data-i=\"" + i + "\"><button type=\"button\" class=\"mt-ng2-tb\" data-a=\"copy\">" + pic(x, faceOf(x)) + "<span class=\"mt-ng2-tt\"><b>" + esc(x.text) + "</b>" + note(x) + "</span></button><span class=\"mt-ng2-tact\">" + btn('copy', 'copy', ui.copy) + btn('info', 'info', ui.info) + ((typeof o.extra == 'function' ? o.extra(x, i) : void 8) || '') + "</span></div>";
  };
  render = function(){
    var face, ai, html;
    face = hasFace();
    if (hl >= items.length) {
      hl = 0;
    }
    if (o.viewBox) {
      o.viewBox.hidden = !face;
    }
    ai = face ? "<p class=\"mt-ng2-ai\">" + esc(ui.ai) + "</p>" : '';
    o.el.className = "mt-ng2-res" + (face ? ' has-face is-' + mode : '');
    if (!got) {
      return;
    }
    if (face && mode === 'wall') {
      html = "<div class=\"mt-ng2-wall\">" + items.map(tile).join('') + "</div>" + ai;
    } else {
      html = "<div class=\"mt-ng2-list\">" + items.map(function(x, i){
        return cell(x, i, face);
      }).join('') + "</div>";
      if (face) {
        html += "<aside class=\"mt-ng2-hl\">" + pola(hl) + "</aside>" + ai;
      }
    }
    return o.el.innerHTML = html;
  };
  pick = function(i){
    var i$, ref$, len$, c, a;
    if (!hasFace() || mode !== 'list' || i === hl) {
      return;
    }
    hl = i;
    for (i$ = 0, len$ = (ref$ = o.el.querySelectorAll('.mt-ng2-it')).length; i$ < len$; ++i$) {
      c = ref$[i$];
      c.classList.toggle('is-on', +c.dataset.i === i);
    }
    if (a = o.el.querySelector('.mt-ng2-hl')) {
      return a.innerHTML = pola(i);
    }
  };
  dlg = null;
  close = function(){
    return dlg.classList.remove('on');
  };
  dialog = function(x){
    var f, meta, img;
    if (!dlg) {
      dlg = document.createElement('div');
      dlg.className = 'mt-ng2-dlg';
      dlg.setAttribute('role', 'dialog');
      dlg.setAttribute('aria-modal', 'true');
      document.body.appendChild(dlg);
      dlg.addEventListener('click', function(e){
        if (e.target === dlg || e.target.closest('.mt-ng2-dx')) {
          return close();
        }
        if (e.target.closest('.mt-ng2-dc')) {
          return o.copy(dlg._x.text);
        }
      });
      document.addEventListener('keydown', function(e){
        if (e.key === 'Escape' && dlg.classList.contains('on')) {
          return close();
        }
      });
    }
    dlg._x = x;
    f = faceOf(x);
    meta = (typeof o.meta == 'function' ? o.meta(x) : void 8) || '';
    img = f
      ? "<img src=\"" + f + "\" alt=\"" + esc((ui.alt || '%s').replace('%s', x.text)) + "\" width=\"512\" height=\"512\">"
      : ph(x);
    dlg.innerHTML = "<div class=\"mt-ng2-dbox\"><button type=\"button\" class=\"mt-ng2-dx\" aria-label=\"" + esc(ui.close) + "\">&times;</button>" + img + "<div class=\"mt-ng2-dt\"><b>" + esc(x.text) + "</b>" + (x.note ? "<p>" + esc(x.note) + "</p>" : '') + (meta ? "<p class=\"mt-ng2-dm\">" + esc(meta) + "</p>" : '') + "<button type=\"button\" class=\"btn mt-ng2-dc\"><i class=\"fa fa-copy\"></i> " + esc(ui.copy) + "</button>" + (f ? "<p class=\"mt-ng2-ai\">" + esc(ui.ai) + "</p>" : '') + "</div></div>";
    dlg.classList.add('on');
    return dlg.querySelector('.mt-ng2-dx').focus();
  };
  o.el.addEventListener('click', function(e){
    var el, i, x, a, ref$;
    if (!(el = e.target.closest('[data-i]'))) {
      return;
    }
    i = +el.dataset.i;
    if (!(x = items[i])) {
      return;
    }
    if (typeof o.act == 'function' && o.act(e, x, i)) {
      return;
    }
    a = (ref$ = (e.target.closest('[data-a]') || {}).dataset) != null ? ref$.a : void 8;
    if (a === 'copy') {
      o.copy(x.text);
      return pick(i);
    } else if (a === 'pick') {
      if (narrow()) {
        return dialog(x);
      } else {
        return pick(i);
      }
    } else if (a === 'zoom' || a === 'info') {
      return dialog(x);
    }
  });
  if (g = o.view) {
    sync = function(){
      var i$, ref$, len$, b, y, results$ = [];
      for (i$ = 0, len$ = (ref$ = g.querySelectorAll('button')).length; i$ < len$; ++i$) {
        b = ref$[i$];
        y = b.dataset.v === mode;
        b.classList.toggle('on', y);
        results$.push(b.setAttribute('aria-pressed', y + ""));
      }
      return results$;
    };
    sync();
    g.addEventListener('click', function(e){
      var b;
      if (!(b = e.target.closest('button')) || b.dataset.v === mode) {
        return;
      }
      mode = b.dataset.v;
      store('ng-view', mode);
      sync();
      return render();
    });
  }
  fmt = store('ng-copy-fmt') || 'space';
  format = function(k, xs){
    var t, notes, q;
    t = xs.map(function(it){
      return it.text;
    });
    notes = xs.some(function(it){
      return it.note;
    });
    q = function(s){
      if (/[",\n]/.test(s)) {
        return '"' + s.replace(/"/g, '""') + '"';
      } else {
        return s;
      }
    };
    switch (k) {
    case 'comma':
      return t.join(', ');
    case 'line':
      return t.join('\n');
    case 'tsv':
      return xs.map(function(x){
        if (notes) {
          return x.text + "\t" + (x.note || '');
        } else {
          return x.text;
        }
      }).join('\n');
    case 'csv':
      return xs.map(function(x){
        if (notes) {
          return q(x.text) + ',' + q(x.note || '');
        } else {
          return q(x.text);
        }
      }).join('\n');
    case 'json':
      return JSON.stringify(notes ? xs.map(function(it){
        return {
          name: it.text,
          note: it.note || ''
        };
      }) : t, null, 2);
    default:
      return t.join(' ');
    }
  };
  copyAll = function(k){
    if (items.length) {
      return o.copy(format(k, items), typeof o.label == 'function' ? o.label(items.length) : void 8);
    }
  };
  if (w = o.menu) {
    menu = w.querySelector('.mt-ng2-allm');
    caret = w.querySelector('.mt-ng2-allc');
    mark = function(){
      var i$, ref$, len$, b, results$ = [];
      for (i$ = 0, len$ = (ref$ = menu.querySelectorAll('[data-f]')).length; i$ < len$; ++i$) {
        b = ref$[i$];
        results$.push(b.setAttribute('aria-checked', (b.dataset.f === fmt) + ""));
      }
      return results$;
    };
    toggle = function(v){
      menu.hidden = !v;
      return caret.setAttribute('aria-expanded', v + "");
    };
    mark();
    w.querySelector('.mt-ng2-all').addEventListener('click', function(){
      return copyAll(fmt);
    });
    caret.addEventListener('click', function(){
      return toggle(menu.hidden);
    });
    menu.addEventListener('click', function(e){
      var b;
      if (!(b = e.target.closest('[data-f]'))) {
        return;
      }
      fmt = b.dataset.f;
      store('ng-copy-fmt', fmt);
      mark();
      toggle(false);
      return copyAll(fmt);
    });
    document.addEventListener('click', function(e){
      if (!menu.hidden && !w.contains(e.target)) {
        return toggle(false);
      }
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && !menu.hidden) {
        return toggle(false);
      }
    });
  }
  return {
    set: function(xs){
      items = xs;
      got = true;
      return render();
    },
    load: load
  };
};