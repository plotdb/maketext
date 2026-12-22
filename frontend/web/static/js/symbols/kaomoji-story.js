(function(){
  var dataNode, demo, demoCv, dlg, data, ui, secs, groups, stories, gmap, i$, len$, g, flow, lines, nameBox, authorBox, fontBtn, sizeSel, cv, BUBBLES, BICON, cache, itemsOf, pick, state, uid, item, step, EMO, ECODES, ech, eitem, EIMG, eimg, load, shuffle, el, gof, moodBtn, menu, closeMenu, popup, openMenu, shell, done, kdlg, openKdlg, edlg, openEdlg, newItem, renderFlow, renderLines, render, find, at, XFLBASE, chooser, setFont, chooseFont, drag, endDrag, W, PAD, GAP, PH, HEAD, FOOT, FONT, MOOD, moodOf, rng, wrap, wrapEven, dots, drawBg, bubSize, LH, bubFont, measureBubble, bumpR, toward, TAIL_W, sayPath, drawBubble, kw, kn, fit, drawPanel, drawComic, hits, ROT_D, HANDLE, selHit, drawSel, toCanvas, local, hitTest, CURSOR, pdrag, endPdrag, drawAll, pending, draw, copy, flash, fitTop, ref$;
  if (!(dataNode = document.getElementById('km-story-data'))) {
    return;
  }
  demo = document.querySelector('.mt-km-demo');
  demoCv = demo != null ? demo.querySelector('canvas') : void 8;
  if (!(dlg = document.querySelector('.mt-km-story'))) {
    if (!demoCv) {
      return;
    }
    dlg = document.createElement('div');
    dlg.innerHTML = '<div class="mt-km-story-flow"></div><ol class="mt-km-story-lines"></ol>\n<input class="mt-km-story-name"><input class="mt-km-story-author">\n<button class="mt-km-font" data-target="all"></button><select class="mt-km-size"><option value="30" selected></option></select>\n<canvas class="mt-km-comic"></canvas><div class="mt-km-story-f"></div>';
  }
  data = JSON.parse(dataNode.textContent);
  ui = data.ui, secs = data.secs, groups = data.groups, stories = data.stories;
  gmap = {};
  for (i$ = 0, len$ = groups.length; i$ < len$; ++i$) {
    g = groups[i$];
    gmap[g.key] = g;
  }
  flow = dlg.querySelector('.mt-km-story-flow');
  lines = dlg.querySelector('.mt-km-story-lines');
  nameBox = dlg.querySelector('.mt-km-story-name');
  authorBox = dlg.querySelector('.mt-km-story-author');
  fontBtn = dlg.querySelector('.mt-km-font[data-target=all]');
  sizeSel = dlg.querySelector('.mt-km-size');
  cv = dlg.querySelector('.mt-km-comic');
  BUBBLES = ['say', 'think', 'note'];
  BICON = {
    say: '💬',
    think: '💭',
    note: '📜'
  };
  cache = {};
  itemsOf = function(g){
    var ref$;
    return (ref$ = cache[g]) != null
      ? ref$
      : cache[g] = ((ref$ = gmap[g]) != null ? ref$.items : void 8) || Array.from(document.querySelectorAll("#g-" + g + " .mt-sym")).map(function(it){
        return it.dataset.c;
      });
  };
  pick = function(g, avoid){
    var l;
    l = itemsOf(g);
    if (!l.length) {
      return '';
    }
    if (l.length > 1 && avoid) {
      l = l.filter(function(it){
        return it !== avoid;
      });
    }
    return l[Math.floor(Math.random() * l.length)];
  };
  state = {
    si: -1,
    name: '',
    author: '',
    font: null,
    fontName: null,
    size: 30,
    steps: []
  };
  uid = 0;
  item = function(g, t, b){
    t == null && (t = '');
    b == null && (b = 'say');
    return {
      g: g,
      k: pick(g),
      t: t,
      b: in$(b, BUBBLES) ? b : 'say',
      f: null,
      fn: null,
      fx: null,
      fy: null,
      r: 0,
      sc: 1
    };
  };
  step = function(g, t, b){
    return {
      id: "s" + (++uid),
      items: [item(g, t, b)]
    };
  };
  EMO = '_emoji';
  ECODES = '1f602 1f923 1f62d 1f979 1f60d 1f970 1f60e 1f914 1f643 1f605 1f60a 1f601 1f606 1f609 1f618 1f60b 1f92a 1f61c 1f929 1f973 1f60f 1f612 1f644 1f62c 1f634 1f924 1f637 1f92f 1f631 1f633 1f97a 1f622 1f624 1f621 1f92c 1f480 1f921 1f47b 1f916 1f47d 1f4a9 1f607 1f917 1fae1 1fae0 1f92b 1f92d 1f610 1f611 1fae3 1f635 1f972 1f608 1f44d 1f44e 1f44f 1f64c 1f64f 1f44b 1f44c 270c 1f91e 1f4aa 1faf6 1f440 1f91d 261d 1f449 1f918 2764 1f494 1f496 1f4af 1f525 2728 2b50 1f389 1f38a 1f381 2705 274c 2757 2753 1f4a1 1f4a5 1f4a4 1f4a6 1f680 1f3c6 1f4b0 2615 1f355 1f37a 1f382 1f308 2600 1f319 26a1 1f384 1f436 1f431 1f438 1f427 1f984 1f43b 1f43c 1f422 1f41b 1f37f 1f4cc 1f4e2 23f0 1f451'.split(' ');
  ech = function(c){
    return String.fromCodePoint.apply(null, c.split('-').map(function(it){
      return parseInt(it, 16);
    }));
  };
  eitem = function(c){
    return {
      g: EMO,
      k: ech(c),
      ec: c,
      t: '',
      b: 'say',
      f: null,
      fn: null,
      fx: null,
      fy: null,
      r: 0,
      sc: 1
    };
  };
  EIMG = {};
  eimg = function(c){
    if (!EIMG[c]) {
      EIMG[c] = new Image();
      EIMG[c].onload = function(){
        return draw();
      };
      EIMG[c].src = "/assets/emoji/noto/" + c + ".svg";
    }
    return EIMG[c];
  };
  load = function(si){
    state.si = si;
    state.name = stories[si].name;
    state.steps = stories[si].steps.map(function(arg$){
      var g, t, b;
      g = arg$[0], t = arg$[1], b = arg$[2];
      return step(g, t, b);
    });
    nameBox.value = state.name;
    return render();
  };
  shuffle = function(){
    var si;
    si = Math.floor(Math.random() * stories.length);
    if (stories.length > 1) {
      while (si === state.si) {
        si = Math.floor(Math.random() * stories.length);
      }
    }
    return load(si);
  };
  el = function(tag, cls, text){
    var n;
    n = document.createElement(tag);
    if (cls) {
      n.className = cls;
    }
    if (text != null) {
      n.textContent = text;
    }
    return n;
  };
  gof = function(it){
    if (it.ec) {
      return {
        icon: it.k,
        name: ui.emoji
      };
    } else {
      return gmap[it.g] || {
        icon: '',
        name: it.g
      };
    }
  };
  moodBtn = function(cls, label, aria){
    var b;
    b = el('button', cls);
    b.type = 'button';
    b.title = b.ariaLabel = aria;
    b.setAttribute('aria-haspopup', 'listbox');
    b.appendChild(el('span', '', label));
    b.appendChild(el('i', 'fa fa-caret-down'));
    return b;
  };
  menu = null;
  closeMenu = function(){
    if (menu) {
      menu.m.remove();
      menu.b.setAttribute('aria-expanded', 'false');
      return menu = null;
    }
  };
  popup = function(b, m, W){
    var r, MAX, below, above, ref$;
    if (menu && menu.b === b) {
      closeMenu();
      return false;
    }
    closeMenu();
    dlg.appendChild(m);
    r = b.getBoundingClientRect();
    MAX = 320;
    below = innerHeight - r.bottom - 12;
    above = r.top - 12;
    ref$ = m.style;
    ref$.left = Math.max(8, Math.min(r.left, innerWidth - W - 8)) + "px";
    ref$.width = W + "px";
    if (below >= Math.min(MAX, 200) || below >= above) {
      ref$ = m.style;
      ref$.top = (r.bottom + 4) + "px";
      ref$.maxHeight = Math.min(MAX, below) + "px";
    } else {
      ref$ = m.style;
      ref$.bottom = (innerHeight - r.top + 4) + "px";
      ref$.maxHeight = Math.min(MAX, above) + "px";
    }
    b.setAttribute('aria-expanded', 'true');
    menu = {
      m: m,
      b: b
    };
    return true;
  };
  openMenu = function(b, pickIt){
    var m, o, i$, ref$, len$, sec, j$, ref1$, len1$, g;
    m = el('div', 'mt-km-menu');
    m.setAttribute('role', 'listbox');
    o = el('button', 'mt-km-menu-i mt-km-menu-emo');
    o.type = 'button';
    o.dataset.g = EMO;
    o.appendChild(el('span', 'mt-km-menu-e', '😀'));
    o.appendChild(el('span', '', ui.emoji));
    m.appendChild(o);
    for (i$ = 0, len$ = (ref$ = secs).length; i$ < len$; ++i$) {
      sec = ref$[i$];
      m.appendChild(el('div', 'mt-km-menu-h', sec.name));
      for (j$ = 0, len1$ = (ref1$ = groups).length; j$ < len1$; ++j$) {
        g = ref1$[j$];
        if (g.sec === sec.key) {
          o = el('button', 'mt-km-menu-i');
          o.type = 'button';
          o.dataset.g = g.key;
          o.appendChild(el('span', 'mt-km-menu-e', g.icon));
          o.appendChild(el('span', '', g.name));
          m.appendChild(o);
        }
      }
    }
    m.addEventListener('click', function(e){
      var o;
      if (!(o = e.target.closest('.mt-km-menu-i'))) {
        return;
      }
      closeMenu();
      return pickIt(o.dataset.g);
    });
    return popup(b, m, 240);
  };
  shell = function(title){
    var ov, p, hd, x, bd, o;
    ov = el('div', 'mt-km-kdlg mt-km-hidden');
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    p = el('div', 'mt-km-kdlg-p');
    hd = el('div', 'mt-km-kdlg-h');
    hd.appendChild(el('b', '', title));
    x = el('button', 'mt-km-kdlg-x', '×');
    x.type = 'button';
    x.title = x.ariaLabel = ui.close;
    hd.appendChild(x);
    p.appendChild(hd);
    bd = el('div', 'mt-km-kdlg-b');
    p.appendChild(bd);
    ov.appendChild(p);
    dlg.appendChild(ov);
    o = {
      ov: ov,
      bd: bd,
      pick: null
    };
    o.hide = function(){
      ov.classList.add('mt-km-hidden');
      return o.pick = null;
    };
    o.show = function(pick){
      closeMenu();
      o.pick = pick;
      return ov.classList.remove('mt-km-hidden');
    };
    ov.addEventListener('click', function(e){
      if (e.target === ov || e.target.closest('.mt-km-kdlg-x')) {
        return o.hide();
      }
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && !ov.classList.contains('mt-km-hidden')) {
        return o.hide();
      }
    });
    return o;
  };
  done = function(d){
    var args, res$, i$, to$, f;
    res$ = [];
    for (i$ = 1, to$ = arguments.length; i$ < to$; ++i$) {
      res$.push(arguments[i$]);
    }
    args = res$;
    f = d.pick;
    d.hide();
    return typeof f == 'function' ? f.apply(null, args) : void 8;
  };
  kdlg = null;
  openKdlg = function(it, pickIt){
    var ov, bd, side, i$, ref$, len$, sec, j$, ref1$, len1$, g, o, grid;
    if (!kdlg) {
      kdlg = shell(ui.choose);
      ov = kdlg.ov, bd = kdlg.bd;
      side = el('div', 'mt-km-kdlg-g');
      for (i$ = 0, len$ = (ref$ = secs).length; i$ < len$; ++i$) {
        sec = ref$[i$];
        side.appendChild(el('div', 'mt-km-menu-h', sec.name));
        for (j$ = 0, len1$ = (ref1$ = groups).length; j$ < len1$; ++j$) {
          g = ref1$[j$];
          if (g.sec === sec.key) {
            o = el('button', 'mt-km-menu-i');
            o.type = 'button';
            o.dataset.g = g.key;
            o.appendChild(el('span', 'mt-km-menu-e', g.icon));
            o.appendChild(el('span', '', g.name));
            side.appendChild(o);
          }
        }
      }
      grid = el('div', 'mt-km-kgrid');
      bd.appendChild(side);
      bd.appendChild(grid);
      kdlg.side = side;
      kdlg.grid = grid;
      kdlg.showGroup = function(g){
        var i$, ref$, len$, o, k;
        kdlg.g = g;
        for (i$ = 0, len$ = (ref$ = side.querySelectorAll('.mt-km-menu-i')).length; i$ < len$; ++i$) {
          o = ref$[i$];
          o.classList.toggle('on', o.dataset.g === g);
        }
        grid.innerHTML = '';
        for (i$ = 0, len$ = (ref$ = itemsOf(g)).length; i$ < len$; ++i$) {
          k = ref$[i$];
          o = el('button', k === kdlg.cur ? 'mt-km-ki on' : 'mt-km-ki', k);
          o.type = 'button';
          grid.appendChild(o);
        }
        return grid.scrollTop = 0;
      };
      ov.addEventListener('click', function(e){
        var o;
        if (o = e.target.closest('.mt-km-kdlg-g .mt-km-menu-i')) {
          return kdlg.showGroup(o.dataset.g);
        }
        if (o = e.target.closest('.mt-km-ki')) {
          return done(kdlg, kdlg.g, o.textContent);
        }
      });
    }
    kdlg.cur = it.k;
    kdlg.show(pickIt);
    kdlg.showGroup(it.g);
    if ((ref$ = kdlg.side.querySelector('.mt-km-menu-i.on')) != null) {
      ref$.scrollIntoView({
        block: 'nearest'
      });
    }
    return (ref1$ = kdlg.grid.querySelector('.on')) != null ? ref1$.scrollIntoView({
      block: 'nearest'
    }) : void 8;
  };
  edlg = null;
  openEdlg = function(cur, pickIt){
    var grid, i$, ref$, len$, c, o, img;
    if (!edlg) {
      edlg = shell(ui['choose-emoji']);
      grid = el('div', 'mt-km-kgrid mt-km-egrid');
      for (i$ = 0, len$ = (ref$ = ECODES).length; i$ < len$; ++i$) {
        c = ref$[i$];
        o = el('button', 'mt-km-ei');
        o.type = 'button';
        o.dataset.c = c;
        o.title = ech(c);
        img = el('img');
        img.src = "/assets/emoji/noto/" + c + ".svg";
        img.alt = ech(c);
        img.loading = 'lazy';
        img.width = 40;
        img.height = 40;
        o.appendChild(img);
        grid.appendChild(o);
      }
      edlg.bd.appendChild(grid);
      edlg.grid = grid;
      grid.addEventListener('click', function(e){
        var o;
        if (o = e.target.closest('.mt-km-ei')) {
          return done(edlg, o.dataset.c);
        }
      });
    }
    for (i$ = 0, len$ = (ref$ = edlg.grid.children).length; i$ < len$; ++i$) {
      o = ref$[i$];
      o.classList.toggle('on', o.dataset.c === cur);
    }
    edlg.show(pickIt);
    return (ref$ = edlg.grid.querySelector('.on')) != null ? ref$.scrollIntoView({
      block: 'nearest'
    }) : void 8;
  };
  newItem = function(g, cb){
    if (g === EMO) {
      return openEdlg(null, function(c){
        return cb(eitem(c));
      });
    } else {
      return cb(item(g));
    }
  };
  dlg.addEventListener('pointerdown', function(e){
    if (menu && !menu.m.contains(e.target) && !menu.b.contains(e.target)) {
      return closeMenu();
    }
  });
  window.addEventListener('scroll', function(it){
    if (menu && !menu.m.contains(it.target)) {
      return closeMenu();
    }
  }, true);
  dlg.addEventListener('cancel', function(e){
    if (menu) {
      e.preventDefault();
      return closeMenu();
    }
  });
  renderFlow = function(){
    var i$, ref$, len$, s, gs, name, c, x;
    flow.innerHTML = '';
    for (i$ = 0, len$ = (ref$ = state.steps).length; i$ < len$; ++i$) {
      s = ref$[i$];
      gs = s.items.map(gof);
      name = gs[0].name + (gs.length > 1 ? " +" + (gs.length - 1) : '');
      c = el('span', 'mt-km-chip');
      c.dataset.id = s.id;
      c.appendChild(el('span', 'mt-km-chip-i', gs.map(fn$).join('')));
      c.appendChild(el('span', 'mt-km-chip-n', name));
      c.title = gs.map(fn1$).join(' + ');
      x = el('button', 'mt-km-chip-x', '×');
      x.type = 'button';
      x.setAttribute('aria-label', ui.remove + " " + gs[0].name);
      c.appendChild(x);
      flow.appendChild(c);
    }
    return flow.appendChild(moodBtn('mt-km-add', "+ " + ui.add, ui.add));
    function fn$(it){
      return it.icon;
    }
    function fn1$(it){
      return it.name;
    }
  };
  renderLines = function(it){
    var i$, ref$, len$, n, s, li, pn, pd, body, j$, ref1$, len1$, j, row, k, img, kbox, kl, b, f, t, x, results$ = [];
    lines.innerHTML = '';
    if (!state.steps.length) {
      lines.appendChild(el('li', 'mt-km-story-empty', ui.empty));
    }
    for (i$ = 0, len$ = (ref$ = state.steps).length; i$ < len$; ++i$) {
      n = i$;
      s = ref$[i$];
      li = el('li', 'mt-km-panel');
      li.dataset.id = s.id;
      pn = el('div', 'mt-km-pn');
      pn.appendChild(el('b', '', (n + 1) + ""));
      pd = el('button', 'mt-km-pdel', '×');
      pd.type = 'button';
      pd.title = pd.ariaLabel = ui.remove + " " + (n + 1);
      pn.appendChild(pd);
      li.appendChild(pn);
      body = el('div', 'mt-km-pb');
      for (j$ = 0, len1$ = (ref1$ = s.items).length; j$ < len1$; ++j$) {
        j = j$;
        it = ref1$[j$];
        row = el('div', 'mt-km-row');
        row.dataset.i = j;
        k = el('button', 'mt-km-k', it.ec
          ? ''
          : it.k);
        k.type = 'button';
        k.title = it.ec
          ? ui['choose-emoji']
          : gof(it).name + " · " + ui.reroll;
        if (it.ec) {
          k.classList.add('is-e');
          img = el('img');
          img.src = "/assets/emoji/noto/" + it.ec + ".svg";
          img.alt = it.k;
          img.width = 26;
          img.height = 26;
          k.appendChild(img);
        }
        kbox = el('div', 'mt-km-kw');
        kbox.appendChild(k);
        kl = el('button', 'mt-km-kl');
        kl.type = 'button';
        kl.title = kl.ariaLabel = it.ec
          ? ui['choose-emoji']
          : ui.choose;
        kl.setAttribute('aria-haspopup', 'dialog');
        kl.appendChild(el('i', 'fa fa-caret-down'));
        kbox.appendChild(kl);
        row.appendChild(kbox);
        b = el('button', 'mt-km-b', BICON[it.b]);
        b.type = 'button';
        b.title = b.ariaLabel = ui[it.b];
        row.appendChild(b);
        f = el('button', 'mt-km-f', 'Aa');
        f.type = 'button';
        f.title = f.ariaLabel = it.fn
          ? ui['font-one'] + ": " + it.fn
          : ui['font-one'];
        if (it.f) {
          f.classList.add('on');
          f.style.fontFamily = "\"" + it.f + "\"";
        }
        row.appendChild(f);
        t = el('input', 'form-control form-control-sm mt-km-t');
        t.value = it.t;
        t.placeholder = ui.line;
        t.setAttribute('aria-label', ui.line);
        row.appendChild(t);
        x = el('button', 'mt-km-kx');
        x.type = 'button';
        x.title = x.ariaLabel = ui.remove;
        x.appendChild(el('i', 'fa fa-trash-o'));
        row.appendChild(x);
        body.appendChild(row);
      }
      body.appendChild(moodBtn('mt-km-kadd', "+ " + ui['add-mood'], ui['add-k']));
      li.appendChild(body);
      results$.push(lines.appendChild(li));
    }
    return results$;
  };
  render = function(){
    renderFlow();
    renderLines();
    return draw();
  };
  find = function(id){
    return state.steps.find(function(it){
      return it.id === id;
    });
  };
  flow.addEventListener('click', function(e){
    var x, id;
    if (!(x = e.target.closest('.mt-km-chip-x'))) {
      return;
    }
    id = x.closest('.mt-km-chip').dataset.id;
    state.steps = state.steps.filter(function(it){
      return it.id !== id;
    });
    return render();
  });
  flow.addEventListener('click', function(e){
    var b;
    if (!(b = e.target.closest('.mt-km-add'))) {
      return;
    }
    return openMenu(b, function(g){
      return newItem(g, function(x){
        var ref$;
        state.steps.push({
          id: "s" + (++uid),
          items: [x]
        });
        render();
        return (ref$ = lines.querySelector('li:last-child .mt-km-t')) != null ? ref$.focus() : void 8;
      });
    });
  });
  at = function(e){
    var li, s, row;
    if (!(li = e.target.closest('.mt-km-panel')) || !(s = find(li.dataset.id))) {
      return null;
    }
    row = e.target.closest('.mt-km-row');
    return {
      s: s,
      j: row
        ? +row.dataset.i
        : -1,
      it: row ? s.items[+row.dataset.i] : null
    };
  };
  lines.addEventListener('click', function(e){
    var o, b, s, j, it;
    if (!(o = at(e))) {
      return;
    }
    if (e.target.closest('.mt-km-pdel')) {
      state.steps = state.steps.filter(function(it){
        return it !== o.s;
      });
      state.sel = null;
      return render();
    }
    if (b = e.target.closest('.mt-km-kadd')) {
      return openMenu(b, function(g){
        return newItem(g, function(x){
          var ref$;
          o.s.items.push(x);
          state.sel = {
            id: o.s.id,
            j: o.s.items.length - 1
          };
          renderFlow();
          renderLines();
          draw();
          return (ref$ = lines.querySelector("[data-id=" + o.s.id + "] .mt-km-row:last-of-type .mt-km-t")) != null ? ref$.focus() : void 8;
        });
      });
    }
    if (!o.it) {
      return;
    }
    s = o.s, j = o.j, it = o.it;
    if (e.target.closest('.mt-km-kx')) {
      s.items.splice(j, 1);
      if (!s.items.length) {
        state.steps = state.steps.filter(function(it){
          return it !== s;
        });
      }
      state.sel = null;
      renderFlow();
      renderLines();
      return draw();
    } else if (it.ec && e.target.closest('.mt-km-k, .mt-km-kl')) {
      return openEdlg(it.ec, function(c){
        it.k = ech(c);
        it.ec = c;
        renderFlow();
        renderLines();
        return draw();
      });
    } else if (e.target.closest('.mt-km-k')) {
      it.k = pick(it.g, it.k);
      renderLines();
      return draw();
    } else if (b = e.target.closest('.mt-km-kl')) {
      return openKdlg(it, function(g, k){
        it.g = g;
        it.k = k;
        renderFlow();
        renderLines();
        return draw();
      });
    } else if (e.target.closest('.mt-km-f')) {
      return chooseFont(it);
    } else if (b = e.target.closest('.mt-km-b')) {
      it.b = BUBBLES[(BUBBLES.indexOf(it.b) + 1) % BUBBLES.length];
      b.textContent = BICON[it.b];
      b.title = b.ariaLabel = ui[it.b];
      return draw();
    }
  });
  lines.addEventListener('input', function(e){
    var t, o;
    if (!(t = e.target.closest('.mt-km-t')) || !(o = at(e)) || !o.it) {
      return;
    }
    o.it.t = t.value;
    return draw();
  });
  nameBox.addEventListener('input', function(){
    state.name = nameBox.value;
    return draw();
  });
  authorBox.addEventListener('input', function(){
    state.author = authorBox.value;
    return draw();
  });
  fontBtn.addEventListener('click', function(){
    return chooseFont(null);
  });
  sizeSel.addEventListener('change', function(){
    state.size = +sizeSel.value || 30;
    return draw();
  });
  XFLBASE = 'https://xlfont.maketext.io';
  chooser = null;
  setFont = function(target, font){
    var ref$, css, name;
    ref$ = font
      ? [font.cssName, font.name || font.cssName]
      : [null, null], css = ref$[0], name = ref$[1];
    if (target) {
      target.f = css;
      target.fn = name;
    } else {
      state.font = css;
      state.fontName = name;
    }
    fontBtn.textContent = state.fontName || ui['font-default'];
    if (state.font) {
      fontBtn.style.fontFamily = "\"" + state.font + "\"";
    } else {
      fontBtn.style.fontFamily = '';
    }
    renderLines();
    if (css) {
      return document.fonts.load("30px \"" + css + "\"").then(function(){
        return draw();
      })['catch'](function(){
        return draw();
      });
    } else {
      return draw();
    }
  };
  chooseFont = function(target){
    var overlay, hide, reset;
    if (!chooser) {
      overlay = document.createElement('div');
      overlay.className = 'mt-xfc-overlay mt-xfc-hidden';
      overlay.innerHTML = document.getElementById('mt-xfc-tpl').innerHTML;
      dlg.appendChild(overlay);
      hide = function(){
        return overlay.classList.add('mt-xfc-hidden');
      };
      overlay.addEventListener('mousedown', function(e){
        if (e.target === overlay) {
          return hide();
        }
      });
      reset = overlay.querySelector('[data-act=font-reset]');
      reset.addEventListener('click', function(){
        hide();
        return setFont(chooser.target, null);
      });
      chooser = {
        overlay: overlay,
        hide: hide,
        reset: reset,
        target: null,
        xfc: new xfc({
          root: overlay.querySelector('.xfc'),
          meta: XFLBASE + "/meta",
          links: XFLBASE + "/links",
          initRender: false
        })
      };
      chooser.xfc.on('choose', function(font){
        chooser.hide();
        if (font) {
          return setFont(chooser.target, font);
        }
      });
      chooser.xfc.init().then(function(){
        chooser.xfc.meta.family = chooser.xfc.meta.family.filter(function(it){
          return !/^jsMath /.test(it.n);
        });
        return chooser.xfc.render();
      });
    }
    chooser.target = target;
    chooser.reset.textContent = target
      ? ui['font-reset-one']
      : ui['font-reset'];
    return chooser.overlay.classList.remove('mt-xfc-hidden');
  };
  drag = null;
  flow.addEventListener('pointerdown', function(e){
    var c;
    if (e.button !== 0 || e.target.closest('.mt-km-chip-x') || !(c = e.target.closest('.mt-km-chip'))) {
      return;
    }
    drag = {
      c: c,
      id: e.pointerId,
      moved: false
    };
    return c.setPointerCapture(e.pointerId);
  });
  flow.addEventListener('pointermove', function(e){
    var o, ref$, r, after;
    if (!drag || e.pointerId !== drag.id) {
      return;
    }
    o = (ref$ = document.elementFromPoint(e.clientX, e.clientY)) != null ? ref$.closest('.mt-km-chip') : void 8;
    if (!drag.moved) {
      drag.moved = true;
      drag.c.classList.add('is-drag');
    }
    if (!o || o === drag.c || o.parentNode !== flow) {
      return;
    }
    r = o.getBoundingClientRect();
    after = e.clientX > r.left + r.width / 2;
    return flow.insertBefore(drag.c, after ? o.nextSibling : o);
  });
  endDrag = function(e){
    var ids;
    if (!drag || e.pointerId !== drag.id) {
      return;
    }
    drag.c.classList.remove('is-drag');
    if (drag.moved) {
      ids = Array.from(flow.querySelectorAll('.mt-km-chip')).map(function(it){
        return it.dataset.id;
      });
      state.steps = ids.map(find).filter(function(it){
        return it;
      });
      renderLines();
      draw();
    }
    return drag = null;
  };
  flow.addEventListener('pointerup', endDrag);
  flow.addEventListener('pointercancel', endDrag);
  W = 1080;
  PAD = 28;
  GAP = 18;
  PH = 380;
  HEAD = 78;
  FOOT = 44;
  FONT = '"PingFang TC", "Noto Sans TC", "Hiragino Sans", "Microsoft JhengHei", "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
  MOOD = {
    focus: ['surprise', 'angry', 'table', 'fear', 'fight', 'run', 'cheer', 'sports'],
    love: ['love', 'kiss', 'hug', 'shy', 'friends', 'flowers'],
    gloom: ['sad', 'cry', 'tired', 'sick', 'annoyed', 'weather'],
    happy: ['joy', 'laugh', 'celebrate', 'dance', 'money', 'holiday', 'cool']
  };
  moodOf = function(g){
    var k, l;
    return (function(){
      var ref$, results$ = [];
      for (k in ref$ = MOOD) {
        l = ref$[k];
        if (in$(g, l)) {
          results$.push(k);
        }
      }
      return results$;
    }())[0];
  };
  rng = function(seed){
    var h, i$, to$, i;
    h = 2166136261;
    for (i$ = 0, to$ = seed.length; i$ < to$; ++i$) {
      i = i$;
      h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    }
    return function(){
      h = Math.imul(h ^ h >>> 15, 2246822507);
      h = Math.imul(h ^ h >>> 13, 3266489909);
      return ((h ^ h >>> 16) >>> 0) / 4294967296;
    };
  };
  wrap = function(ctx, text, max){
    var toks, out, cur, i$, len$, t, n, m;
    toks = text.match(/[⺀-鿿豈-﫿＀-￯]|[^\s⺀-鿿豈-﫿＀-￯]+|\s+/g) || [];
    out = [];
    cur = '';
    for (i$ = 0, len$ = toks.length; i$ < len$; ++i$) {
      t = toks[i$];
      if (ctx.measureText(cur + t).width > max && cur.trim()) {
        out.push(cur.trim());
        cur = t.trimStart();
      } else {
        cur += t;
      }
    }
    if (cur.trim()) {
      out.push(cur.trim());
    }
    for (i$ = out.length - 1; i$ > 0; --i$) {
      n = i$;
      if ((m = /^[，,。.、！!？?」』）)：:；;…~～]+/.exec(out[n])) && out[n].length > m[0].length) {
        out[n - 1] += m[0];
        out[n] = out[n].slice(m[0].length).trim();
      }
    }
    return out;
  };
  wrapEven = function(ctx, text, max){
    var ls, n, w, r;
    ls = wrap(ctx, text, max);
    if (ls.length < 2) {
      return ls;
    }
    n = ls.length;
    w = ctx.measureText(text).width / n;
    while (w < max && (r = wrap(ctx, text, w)).length > n) {
      w += 8;
    }
    if (w < max) {
      return r;
    } else {
      return ls;
    }
  };
  dots = function(ctx, x, y, w, h, color, gap, r){
    var i$, to$, j, lresult$, j$, to1$, i, results$ = [];
    gap == null && (gap = 12);
    r == null && (r = 1.8);
    ctx.fillStyle = color;
    for (i$ = 0, to$ = Math.ceil(h / gap) + 1; i$ < to$; ++i$) {
      j = i$;
      lresult$ = [];
      for (j$ = 0, to1$ = Math.ceil(w / gap) + 1; j$ < to1$; ++j$) {
        i = j$;
        ctx.beginPath();
        ctx.arc(x + i * gap + (j % 2 ? gap / 2 : 0), y + j * gap, r, 0, Math.PI * 2);
        lresult$.push(ctx.fill());
      }
      results$.push(lresult$);
    }
    return results$;
  };
  drawBg = function(ctx, x, y, w, h, s, kx, ky, rand){
    var ref$, R, r0, i$, i, a, da, r1, to$, results$ = [], results1$ = [];
    switch (moodOf((ref$ = s.items[0]) != null ? ref$.g : void 8)) {
    case 'focus':
      ctx.fillStyle = 'rgba(0,0,0,.16)';
      R = Math.hypot(w, h);
      r0 = Math.min(w, h) * 0.34;
      for (i$ = 0; i$ < 110; ++i$) {
        i = i$;
        a = rand() * Math.PI * 2;
        da = 0.004 + rand() * 0.01;
        r1 = r0 + rand() * r0 * 0.5;
        ctx.beginPath();
        ctx.moveTo(kx + Math.cos(a) * r1, ky + Math.sin(a) * r1);
        ctx.lineTo(kx + Math.cos(a - da) * R, ky + Math.sin(a - da) * R);
        ctx.lineTo(kx + Math.cos(a + da) * R, ky + Math.sin(a + da) * R);
        results$.push(ctx.fill());
      }
      return results$;
      break;
    case 'love':
      ctx.fillStyle = '#fff0f5';
      ctx.fillRect(x, y, w, h);
      return dots(ctx, x, y, w, h, 'rgba(255,120,170,.28)', 14, 2.2);
    case 'gloom':
      ctx.fillStyle = '#eef2f7';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = 'rgba(70,90,130,.28)';
      ctx.lineWidth = 2;
      for (i$ = 0, to$ = Math.floor(w / 9); i$ < to$; ++i$) {
        i = i$;
        ctx.beginPath();
        ctx.moveTo(x + i * 9 + 4, y);
        ctx.lineTo(x + i * 9 + 4, y + h * (0.25 + rand() * 0.35));
        results1$.push(ctx.stroke());
      }
      return results1$;
      break;
    case 'happy':
      ctx.fillStyle = '#fffbe6';
      ctx.fillRect(x, y, w, h);
      return dots(ctx, x, y, w, h, 'rgba(255,190,40,.32)', 16, 2.6);
    }
  };
  bubSize = function(){
    return state.size || 30;
  };
  LH = function(){
    return Math.round(bubSize() * 1.27);
  };
  bubFont = function(it){
    var f;
    f = it.f || state.font;
    return ("bold " + bubSize() + "px ") + (f ? "\"" + f + "\", " + FONT : FONT);
  };
  measureBubble = function(ctx, it, w, nb){
    var ls, bw, share, max, tw, th, rx, ry, m;
    if (!it.t.trim()) {
      return null;
    }
    ctx.font = bubFont(it);
    if (it.b === 'note') {
      ls = wrapEven(ctx, it.t.trim(), w * 0.62);
      bw = Math.max.apply(null, ls.map(function(it){
        return ctx.measureText(it).width;
      })) + 28;
      return {
        type: 'note',
        ls: ls,
        w: bw,
        h: ls.length * LH() + 18,
        font: ctx.font
      };
    }
    share = (w - 32) / Math.max(nb, 1);
    max = Math.min(w * (it.b === 'think' ? 0.4 : 0.5), 420, (share - 28) / 1.42);
    ls = wrapEven(ctx, it.t.trim(), Math.max(max, 90));
    tw = Math.max.apply(null, ls.map(function(it){
      return ctx.measureText(it).width;
    }));
    th = ls.length * LH();
    if (it.b === 'say' && th / tw < 0.3) {
      bw = Math.min(tw + 48, w - 32);
      return {
        type: 'say',
        shape: 'rect',
        ls: ls,
        rx: bw / 2,
        ry: (th + 30) / 2,
        m: 0,
        font: ctx.font
      };
    }
    rx = tw / 2 * 1.42 + 14;
    ry = th / 2 * 1.42 + 12;
    m = it.b === 'think' ? bumpR(rx, ry) + 2 : 0;
    return {
      type: it.b,
      shape: 'ellipse',
      ls: ls,
      rx: Math.min(rx, w / 2 - 16 - m),
      ry: ry,
      m: m,
      font: ctx.font
    };
  };
  bumpR = function(rx, ry){
    return Math.max(12, Math.min(26, Math.min(rx, ry) * 0.42));
  };
  toward = function(x, y, tx, ty){
    var dx, dy, d;
    dx = tx - x;
    dy = Math.max(ty - y, 20);
    d = Math.hypot(dx, dy);
    return [dx / d, dy / d];
  };
  TAIL_W = 16;
  sayPath = function(ctx, b, kx, ktop){
    var cx, cy, rx, ry, L, x0, x1, y0, y1, r, bx, ref$, ux, uy, t, d, px, py;
    cx = b.cx, cy = b.cy, rx = b.rx, ry = b.ry;
    L = ry * 0.15 + 40;
    ctx.beginPath();
    if (b.shape === 'rect') {
      x0 = cx - rx;
      x1 = cx + rx;
      y0 = cy - ry;
      y1 = cy + ry;
      r = Math.min(ry, 22);
      bx = Math.max(x0 + r + 18, Math.min(x1 - r - 18, cx + (kx - cx) * 0.4));
      ref$ = toward(bx, y1, kx, ktop), ux = ref$[0], uy = ref$[1];
      ctx.moveTo(x0 + r, y0);
      ctx.arcTo(x1, y0, x1, y1, r);
      ctx.arcTo(x1, y1, x0, y1, r);
      ctx.lineTo(bx + TAIL_W / 2, y1);
      ctx.lineTo(bx + ux * L, y1 + uy * L);
      ctx.lineTo(bx - TAIL_W / 2, y1);
      ctx.arcTo(x0, y1, x0, y0, r);
      ctx.arcTo(x0, y0, x1, y0, r);
    } else {
      t = Math.atan2((ktop - cy) / ry, (kx - cx) / rx);
      t = Math.max(Math.PI * 0.2, Math.min(Math.PI * 0.8, t));
      d = TAIL_W / 2 / Math.hypot(rx * Math.sin(t), ry * Math.cos(t));
      px = cx + Math.cos(t) * rx;
      py = cy + Math.sin(t) * ry;
      ref$ = toward(px, py, kx, ktop), ux = ref$[0], uy = ref$[1];
      ctx.ellipse(cx, cy, rx, ry, 0, t + d, t - d + Math.PI * 2);
      ctx.lineTo(px + ux * L, py + uy * L);
    }
    return ctx.closePath();
  };
  drawBubble = function(ctx, b, kx, ktop){
    var i$, ref$, len$, j, l, cx, cy, rx, ry, r, per, n, bumps, res$, a, px, py, pr, ux, uy, ref1$, d, rr, results$ = [];
    ctx.font = b.font;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#111';
    ctx.fillStyle = '#fff';
    if (b.type === 'note') {
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = '#111';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      for (i$ = 0, len$ = (ref$ = b.ls).length; i$ < len$; ++i$) {
        j = i$;
        l = ref$[i$];
        ctx.fillText(l, b.x + 14, b.y + 9 + LH() * j + LH() / 2);
      }
      return;
    }
    cx = b.cx, cy = b.cy, rx = b.rx, ry = b.ry;
    if (b.type === 'think') {
      r = bumpR(rx, ry);
      per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
      n = Math.max(8, Math.round(per / (r * 1.5)));
      res$ = [];
      for (i$ = 0; i$ < n; ++i$) {
        j = i$;
        a = j / n * Math.PI * 2;
        res$.push([cx + Math.cos(a) * (rx - r * 0.3), cy + Math.sin(a) * (ry - r * 0.3), r]);
      }
      bumps = res$;
      for (i$ = 0, len$ = bumps.length; i$ < len$; ++i$) {
        ref$ = bumps[i$], px = ref$[0], py = ref$[1], pr = ref$[2];
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      for (i$ = 0, len$ = bumps.length; i$ < len$; ++i$) {
        ref$ = bumps[i$], px = ref$[0], py = ref$[1], pr = ref$[2];
        ctx.beginPath();
        ctx.arc(px, py, pr - 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx - r * 0.3, ry - r * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ref$ = toward(cx, cy + ry, kx, ktop), ux = ref$[0], uy = ref$[1];
      for (i$ = 0, len$ = (ref$ = [[r * 0.9 + 10, 9], [r * 0.9 + 32, 6]]).length; i$ < len$; ++i$) {
        ref1$ = ref$[i$], d = ref1$[0], rr = ref1$[1];
        ctx.beginPath();
        ctx.arc(cx + ux * d, cy + ry + uy * d, rr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else {
      sayPath(ctx, b, kx, ktop);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (i$ = 0, len$ = (ref$ = b.ls).length; i$ < len$; ++i$) {
      j = i$;
      l = ref$[i$];
      results$.push(ctx.fillText(l, cx, cy - (b.ls.length - 1) * LH() / 2 + j * LH()));
    }
    return results$;
  };
  kw = function(ctx, k){
    return Math.max.apply(null, k.split('\n').map(function(it){
      return ctx.measureText(it).width;
    }));
  };
  kn = function(k){
    return k.split('\n').length;
  };
  fit = function(ctx, k, max, w){
    var fs;
    fs = max;
    ctx.font = fs + "px " + FONT;
    while (fs > 22 && kw(ctx, k) > w) {
      fs -= 4;
      ctx.font = fs + "px " + FONT;
    }
    return fs;
  };
  drawPanel = function(ctx, x, y, w, h, s, i, hits){
    var rand, nb, bubs, ny, i$, len$, b, band, top, autos, na, GAPK, base, aw, rowScale, rows, h1, scale, afs, ax, arow, ri, r, ws, cur, j$, len1$, q, n, nrow, geo, res$, ref$, j, it, fs, cx, cy, bh, mid, spk, hw, far, prev, g, over, m, img, ls, l, results$ = [];
    rand = rng(s.id);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = '#fff';
    ctx.fillRect(x, y, w, h);
    nb = s.items.filter(function(it){
      return it.t.trim() && it.b !== 'note';
    }).length;
    bubs = s.items.map(function(it){
      return measureBubble(ctx, it, w, nb);
    });
    ny = y;
    for (i$ = 0, len$ = bubs.length; i$ < len$; ++i$) {
      b = bubs[i$];
      if (b && b.type === 'note') {
        b.x = x;
        b.y = ny;
        b.bottom = ny + b.h;
        ny += b.h - 3;
      }
    }
    band = ny > y
      ? ny + 10
      : y + 16;
    for (i$ = 0, len$ = bubs.length; i$ < len$; ++i$) {
      b = bubs[i$];
      if (b && b.type !== 'note') {
        b.cy = band + b.m + b.ry;
        b.bottom = b.cy + b.ry + b.m;
      }
    }
    top = Math.max.apply(null, [y].concat(bubs.filter(function(it){
      return it;
    }).map(function(it){
      return it.bottom + 24;
    })));
    autos = s.items.filter(function(it){
      return it.fx == null;
    });
    na = autos.length;
    GAPK = 28;
    base = na > 1 ? 64 : 76;
    ctx.font = base + "px " + FONT;
    aw = autos.map(function(it){
      return kw(ctx, it.k);
    });
    rowScale = function(ws){
      return Math.min(1, (w * 0.85 - GAPK * (ws.length - 1)) / Math.max(ws.reduce(function(a, b){
        return a + b;
      }, 0), 1));
    };
    rows = [aw.map(function(v, n){
      return n;
    })];
    if (na >= 3 && rowScale(aw) < 0.55) {
      h1 = Math.ceil(na / 2);
      rows = [
        (function(){
          var i$, to$, results$ = [];
          for (i$ = 0, to$ = h1; i$ < to$; ++i$) {
            results$.push(i$);
          }
          return results$;
        }()), (function(){
          var i$, to$, results$ = [];
          for (i$ = h1, to$ = na; i$ < to$; ++i$) {
            results$.push(i$);
          }
          return results$;
        }())
      ];
    }
    scale = Math.min.apply(null, rows.map(function(it){
      return rowScale(it.map(function(it){
        return aw[it];
      }));
    }));
    afs = Math.max(18, base * scale);
    ax = [];
    arow = [];
    for (i$ = 0, len$ = rows.length; i$ < len$; ++i$) {
      ri = i$;
      r = rows[i$];
      ws = r.map(fn$);
      cur = x + (w - (ws.reduce(fn1$, 0) + GAPK * (r.length - 1))) / 2;
      for (j$ = 0, len1$ = r.length; j$ < len1$; ++j$) {
        q = j$;
        n = r[j$];
        ax[n] = cur + ws[q] / 2;
        arow[n] = ri;
        cur += ws[q] + GAPK;
      }
    }
    nrow = rows.length;
    res$ = [];
    for (i$ = 0, len$ = (ref$ = s.items).length; i$ < len$; ++i$) {
      j = i$;
      it = ref$[i$];
      if (it.fx != null) {
        fs = fit(ctx, it.k, 60, w * 0.6) * it.sc;
        cx = x + it.fx * w;
        cy = y + it.fy * h;
      } else {
        n = autos.indexOf(it);
        fs = afs * it.sc;
        cx = ax[n];
        bh = afs * 1.25 * nrow;
        mid = Math.min(y + h - bh / 2 - 14, Math.max(top + bh / 2 + 14, y + h * 0.62));
        cy = mid + (arow[n] - (nrow - 1) / 2) * afs * 1.25;
      }
      ctx.font = fs + "px " + FONT;
      if (it.ec) {
        res$.push({
          it: it,
          j: j,
          fs: fs,
          cx: cx,
          cy: cy,
          w: fs * 1.15,
          h: fs * 1.15,
          r: it.r
        });
      } else {
        res$.push({
          it: it,
          j: j,
          fs: fs,
          cx: cx,
          cy: cy,
          w: kw(ctx, it.k),
          h: fs * 1.15 * kn(it.k),
          r: it.r
        });
      }
    }
    geo = res$;
    res$ = [];
    for (i$ = 0, len$ = bubs.length; i$ < len$; ++i$) {
      j = i$;
      b = bubs[i$];
      if (b && b.type !== 'note') {
        res$.push([b, geo[j]]);
      }
    }
    spk = res$;
    if (s.items.length === 1 && spk.length) {
      b = spk[0][0];
      hw = b.rx + b.m;
      cx = i % 2
        ? x + w - 24 - hw
        : x + 24 + hw;
      mid = x + w / 2;
      far = hw + w * 0.08;
      b.cx = Math.max(mid - far, Math.min(mid + far, cx));
    } else {
      spk.sort(function(a, b){
        return a[1].cx - b[1].cx;
      });
      prev = x + 16;
      for (i$ = 0, len$ = spk.length; i$ < len$; ++i$) {
        ref$ = spk[i$], b = ref$[0], g = ref$[1];
        hw = b.rx + b.m;
        b.cx = Math.max(g.cx, prev + hw);
        prev = b.cx + hw + 10;
      }
      over = prev - 10 - (x + w - 16);
      if (over > 0) {
        for (i$ = 0, len$ = spk.length; i$ < len$; ++i$) {
          b = spk[i$][0];
          b.cx -= over;
        }
      }
    }
    m = geo[0];
    drawBg(ctx, x, y, w, h, s, m.cx, m.cy, rand);
    ctx.fillStyle = '#111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (i$ = 0, len$ = geo.length; i$ < len$; ++i$) {
      g = geo[i$];
      ctx.save();
      ctx.translate(g.cx, g.cy);
      ctx.rotate(g.r);
      ctx.font = g.fs + "px " + FONT;
      if (g.it.ec && (img = eimg(g.it.ec)).complete && img.naturalWidth) {
        ctx.drawImage(img, -g.w / 2, -g.h / 2, g.w, g.h);
      } else {
        ls = g.it.k.split('\n');
        for (j$ = 0, len1$ = ls.length; j$ < len1$; ++j$) {
          q = j$;
          l = ls[j$];
          ctx.fillText(l, 0, (q - (ls.length - 1) / 2) * g.fs * 1.15);
        }
      }
      ctx.restore();
    }
    for (i$ = 0, len$ = bubs.length; i$ < len$; ++i$) {
      j = i$;
      b = bubs[i$];
      if (b) {
        drawBubble(ctx, b, geo[j].cx, geo[j].cy - geo[j].h / 2);
      }
    }
    ctx.fillStyle = '#111';
    ctx.fillRect(x, y + h - 30, 32, 30);
    ctx.fillStyle = '#fff';
    ctx.font = "bold 18px " + FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText((i + 1) + "", x + 16, y + h - 14);
    ctx.restore();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#111';
    ctx.strokeRect(x, y, w, h);
    if (hits) {
      for (i$ = 0, len$ = geo.length; i$ < len$; ++i$) {
        g = geo[i$];
        results$.push(hits.push((g.s = s, g.px = x, g.py = y, g.pw = w, g.ph = h, g)));
      }
      return results$;
    }
    function fn$(it){
      return aw[it] * scale;
    }
    function fn1$(a, b){
      return a + b;
    }
  };
  drawComic = function(cv, name, steps, opts){
    var n, cols, rows, H, ctx, tf, title, tx, pw, i$, len$, i, s, r, c, full, x, y, h;
    opts == null && (opts = {});
    if (opts.ui) {
      hits.length = 0;
    }
    n = steps.length;
    cols = n <= 3 ? 1 : 2;
    rows = Math.max(1, Math.ceil(n / cols));
    H = HEAD + rows * PH + (rows - 1) * GAP + FOOT + PAD;
    cv.width = W;
    cv.height = H;
    ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#111';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    tf = state.font ? "\"" + state.font + "\", " + FONT : FONT;
    ctx.font = "bold 36px " + tf;
    title = name.trim() || ui.title;
    ctx.fillText(title, PAD, HEAD / 2 + 4);
    if (state.author.trim()) {
      tx = PAD + ctx.measureText(title).width + 18;
      ctx.fillStyle = '#666';
      ctx.font = "22px " + tf;
      ctx.fillText(ui.by.replace('%s', state.author.trim()), tx, HEAD / 2 + 8);
    }
    pw = (W - PAD * 2 - GAP * (cols - 1)) / cols;
    for (i$ = 0, len$ = steps.length; i$ < len$; ++i$) {
      i = i$;
      s = steps[i$];
      r = Math.floor(i / cols);
      c = i % cols;
      full = cols === 2 && i === n - 1 && n % 2;
      x = PAD + c * (pw + GAP);
      y = HEAD + r * (PH + GAP);
      drawPanel(ctx, x, y, full ? W - PAD * 2 : pw, PH, s, i, opts.ui ? hits : null);
    }
    ctx.fillStyle = '#999';
    ctx.textAlign = 'right';
    ctx.font = "20px " + FONT;
    ctx.fillText('maketext.io/symbols/kaomoji/story', W - PAD, H - FOOT / 2 - 4);
    if (opts.ui && (h = selHit())) {
      return drawSel(ctx, h);
    }
  };
  hits = [];
  ROT_D = 40;
  HANDLE = 14;
  selHit = function(){
    if (state.sel) {
      return hits.find(function(it){
        return it.s.id === state.sel.id && it.j === state.sel.j;
      });
    } else {
      return null;
    }
  };
  drawSel = function(ctx, h){
    var hw, hh;
    ctx.save();
    ctx.translate(h.cx, h.cy);
    ctx.rotate(h.r);
    hw = h.w / 2 + 8;
    hh = h.h / 2 + 4;
    ctx.strokeStyle = '#1a73e8';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(-hw, -hh, hw * 2, hh * 2);
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(0, -hh);
    ctx.lineTo(0, -hh - ROT_D + HANDLE);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, -hh - ROT_D, HANDLE, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(hw - HANDLE, hh - HANDLE, HANDLE * 2, HANDLE * 2);
    ctx.strokeRect(hw - HANDLE, hh - HANDLE, HANDLE * 2, HANDLE * 2);
    return ctx.restore();
  };
  toCanvas = function(e){
    var r;
    r = cv.getBoundingClientRect();
    return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height];
  };
  local = function(h, px, py){
    var dx, dy, c, n;
    dx = px - h.cx;
    dy = py - h.cy;
    c = Math.cos(-h.r);
    n = Math.sin(-h.r);
    return [dx * c - dy * n, dx * n + dy * c];
  };
  hitTest = function(px, py){
    var h, ref$, lx, ly, hw, hh, i$, len$, ref1$;
    if (h = selHit()) {
      ref$ = local(h, px, py), lx = ref$[0], ly = ref$[1];
      hw = h.w / 2 + 8;
      hh = h.h / 2 + 4;
      if (Math.hypot(lx, ly + hh + ROT_D) < HANDLE + 10) {
        return {
          h: h,
          mode: 'rotate'
        };
      }
      if (Math.abs(lx - hw) < HANDLE + 10 && Math.abs(ly - hh) < HANDLE + 10) {
        return {
          h: h,
          mode: 'scale'
        };
      }
    }
    for (i$ = 0, len$ = (ref$ = hits.slice().reverse()).length; i$ < len$; ++i$) {
      h = ref$[i$];
      ref1$ = local(h, px, py), lx = ref1$[0], ly = ref1$[1];
      if (Math.abs(lx) < h.w / 2 + 8 && Math.abs(ly) < h.h / 2 + 6) {
        return {
          h: h,
          mode: 'move'
        };
      }
    }
    return null;
  };
  CURSOR = {
    move: 'move',
    rotate: 'grab',
    scale: 'nwse-resize'
  };
  pdrag = null;
  cv.addEventListener('pointerdown', function(e){
    var ref$, px, py, t, h, already, it;
    ref$ = toCanvas(e), px = ref$[0], py = ref$[1];
    t = hitTest(px, py);
    if (!t) {
      if (state.sel) {
        state.sel = null;
        cv.style.touchAction = '';
        draw();
      }
      return;
    }
    h = t.h;
    already = state.sel && state.sel.id === h.s.id && state.sel.j === h.j;
    state.sel = {
      id: h.s.id,
      j: h.j
    };
    cv.style.touchAction = 'none';
    if (e.pointerType === 'touch' && !already) {
      draw();
      return;
    }
    e.preventDefault();
    cv.setPointerCapture(e.pointerId);
    it = h.it;
    pdrag = {
      mode: t.mode,
      id: e.pointerId,
      h: h,
      px: px,
      py: py,
      fx: (h.cx - h.px) / h.pw,
      fy: (h.cy - h.py) / h.ph,
      sc: it.sc,
      d: Math.hypot(px - h.cx, py - h.cy)
    };
    return draw();
  });
  cv.addEventListener('pointermove', function(e){
    var ref$, px, py, t, h, it, a;
    ref$ = toCanvas(e), px = ref$[0], py = ref$[1];
    if (!pdrag || e.pointerId !== pdrag.id) {
      if (e.pointerType !== 'touch') {
        t = hitTest(px, py);
        cv.style.cursor = t ? CURSOR[t.mode] : '';
      }
      return;
    }
    h = pdrag.h;
    it = h.it;
    switch (pdrag.mode) {
    case 'move':
      it.fx = Math.max(0, Math.min(1, pdrag.fx + (px - pdrag.px) / h.pw));
      it.fy = Math.max(0, Math.min(1, pdrag.fy + (py - pdrag.py) / h.ph));
      break;
    case 'rotate':
      a = Math.atan2(py - h.cy, px - h.cx) + Math.PI / 2;
      if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.08) {
        a = 0;
      }
      it.r = a;
      break;
    case 'scale':
      it.sc = Math.max(0.3, Math.min(3, pdrag.sc * Math.hypot(px - h.cx, py - h.cy) / Math.max(pdrag.d, 1)));
    }
    return draw();
  });
  endPdrag = function(e){
    if (pdrag && e.pointerId === pdrag.id) {
      return pdrag = null;
    }
  };
  cv.addEventListener('pointerup', endPdrag);
  cv.addEventListener('pointercancel', endPdrag);
  drawAll = function(){
    drawComic(cv, state.name, state.steps, {
      ui: true
    });
    if (demoCv) {
      return drawComic(demoCv, state.name, state.steps.slice(0, 4));
    }
  };
  pending = false;
  draw = function(){
    if (pending) {
      return;
    }
    pending = true;
    return requestAnimationFrame(function(){
      pending = false;
      return drawAll();
    });
  };
  copy = function(text){
    var ref$;
    if ((ref$ = navigator.clipboard) != null && ref$.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(res, rej){
      var ta, ref$, ok, e;
      ta = document.createElement('textarea');
      ta.value = text;
      ref$ = ta.style;
      ref$.position = 'fixed';
      ref$.opacity = 0;
      dlg.appendChild(ta);
      ta.select();
      ok = (function(){
        try {
          return document.execCommand('copy');
        } catch (e$) {
          e = e$;
          return false;
        }
      }());
      ta.remove();
      if (ok) {
        return res();
      } else {
        return rej();
      }
    });
  };
  flash = function(b, ok){
    var label;
    label = b.innerHTML;
    b.textContent = ok ? "✓ " + ui.copied : '×';
    return setTimeout(function(){
      return b.innerHTML = label;
    }, 1500);
  };
  dlg.querySelector('.mt-km-story-f').addEventListener('click', function(e){
    var b, i$, ref$, len$, s, j$, ref1$, len1$, it, text;
    if (!(b = e.target.closest('[data-act]'))) {
      return;
    }
    switch (b.dataset.act) {
    case 'shuffle':
      return shuffle();
    case 'regen':
      for (i$ = 0, len$ = (ref$ = state.steps).length; i$ < len$; ++i$) {
        s = ref$[i$];
        for (j$ = 0, len1$ = (ref1$ = s.items).length; j$ < len1$; ++j$) {
          it = ref1$[j$];
          if (!it.ec) {
            it.k = pick(it.g, it.k);
          }
        }
      }
      renderLines();
      return draw();
    case 'copy':
      text = state.steps.map(function(s){
        return s.items.map(function(it){
          return [it.k, it.t.trim()].filter(function(it){
            return it;
          }).join(' ');
        }).join('\n');
      }).join('\n\n');
      if (!text) {
        return;
      }
      return copy(text).then(function(){
        return flash(b, true);
      }, function(){
        return flash(b, false);
      });
    case 'png':
      drawComic(cv, state.name, state.steps);
      return cv.toBlob(function(blob){
        var a;
        draw();
        if (!blob) {
          return;
        }
        a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = "kaomoji-comic.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        return setTimeout(function(){
          return URL.revokeObjectURL(a.href);
        }, 4000);
      });
    }
  });
  if (dlg.classList.contains('mt-km-story-page')) {
    fitTop = function(){
      return dlg.style.setProperty('--km-top', Math.round(dlg.getBoundingClientRect().top + window.scrollY) + "px");
    };
    fitTop();
    window.addEventListener('resize', fitTop);
    window.addEventListener('load', fitTop);
  }
  shuffle();
  return (ref$ = document.fonts) != null ? ref$.ready.then(function(){
    return draw();
  }) : void 8;
})();
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}