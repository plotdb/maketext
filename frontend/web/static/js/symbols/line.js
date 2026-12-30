(function(){
  var tool, $, $$, replies, e, names, readLabel, ref$, meIn, stIn, otherIn, groupIn, phone, msgsEl, len, LETTER, EMO, esc, paint, put, deco, who, msgs, used, pick, now, myName, nameOf, initial, avatar, renderChat, renderFriends, render, replyTimer, send, moreBtn, moreLabel, setDeco, bgMore, setBg, advBtn, dlg, target, lastFocus, sel, showCur, filter, openDlg, closeDlg;
  if (!(tool = document.querySelector('.mt-ln-tool'))) {
    return;
  }
  $ = function(it){
    return tool.querySelector(it);
  };
  $$ = function(it){
    return Array.from(tool.querySelectorAll(it));
  };
  replies = (function(){
    try {
      return JSON.parse(tool.dataset.replies);
    } catch (e$) {
      e = e$;
      return [];
    }
  }());
  names = (function(){
    try {
      return JSON.parse(tool.dataset.names);
    } catch (e$) {
      e = e$;
      return [];
    }
  }());
  readLabel = tool.dataset.read || 'Read';
  ref$ = ['#mt-ln-me', '#mt-ln-status', '#mt-ln-other', '#mt-ln-group'].map($), meIn = ref$[0], stIn = ref$[1], otherIn = ref$[2], groupIn = ref$[3];
  phone = $('.mt-ln-phone');
  msgsEl = $('.mt-ln-msgs');
  len = function(it){
    return Array.from(it).length;
  };
  LETTER = new RegExp('[\\p{L}\\p{N}]', 'u');
  EMO = null;
  esc = function(it){
    return String(it).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  };
  paint = function(el){
    var hit, walk, nodes, n, i$, len$, box;
    if (!EMO) {
      return false;
    }
    hit = false;
    walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    nodes = [];
    while (n = walk.nextNode()) {
      if (EMO.test(n.data)) {
        nodes.push(n);
      }
    }
    for (i$ = 0, len$ = nodes.length; i$ < len$; ++i$) {
      n = nodes[i$];
      hit = true;
      box = document.createElement('span');
      box.innerHTML = esc(n.data).replace(new RegExp(EMO.source, 'gu'), fn$);
      while (box.firstChild) {
        n.parentNode.insertBefore(box.firstChild, n);
      }
      n.remove();
    }
    return hit;
    function fn$(c){
      return "<span class=\"mt-ln-emo\">" + c.replace(/\uFE0F$/, '') + "\uFE0F</span>";
    }
  };
  put = function(el, s){
    el.textContent = s;
    return paint(el);
  };
  deco = '%s';
  who = 'other';
  msgs = [];
  used = [];
  pick = function(){
    var pool, r;
    pool = replies.filter(function(it){
      return !in$(it, used);
    });
    if (!pool.length) {
      pool = replies;
    }
    r = pool[Math.floor(Math.random() * pool.length)] || '…';
    used = ([r].concat(used)).slice(0, Math.min(6, replies.length - 1));
    return r;
  };
  now = function(){
    var d;
    d = new Date();
    return d.getHours() + ":" + ('0' + d.getMinutes()).slice(-2);
  };
  myName = function(){
    return deco.replace('%s', function(){
      return meIn.value.trim() || ' ';
    });
  };
  nameOf = function(side){
    if (side === 'me') {
      return myName();
    } else {
      return otherIn.value.trim() || ' ';
    }
  };
  initial = function(n){
    var a;
    a = Array.from(n.trim());
    return a.find(function(it){
      return LETTER.test(it);
    }) || a[0] || '?';
  };
  avatar = function(el, side){
    el.textContent = initial(side === 'me'
      ? meIn.value.trim() || ' '
      : nameOf(side));
    return el.className = "mt-ln-av is-" + side;
  };
  renderChat = function(){
    var group, i$, ref$, len$, m, mine, row, av, body, nm, line, bub, meta;
    group = groupIn.value.trim();
    put($('.mt-ln-title'), group
      ? group + " (2)"
      : nameOf(who === 'me' ? 'other' : 'me'));
    msgsEl.innerHTML = '';
    for (i$ = 0, len$ = (ref$ = msgs).length; i$ < len$; ++i$) {
      m = ref$[i$];
      mine = m.from === who;
      row = document.createElement('div');
      row.className = "mt-ln-m " + (mine ? 'is-r' : 'is-l');
      if (!mine) {
        av = document.createElement('i');
        avatar(av, m.from);
        row.appendChild(av);
      }
      body = document.createElement('div');
      body.className = 'mt-ln-mb';
      if (!mine && group) {
        nm = document.createElement('div');
        nm.className = 'mt-ln-mn';
        put(nm, nameOf(m.from));
        body.appendChild(nm);
      }
      line = document.createElement('div');
      line.className = 'mt-ln-ml';
      bub = document.createElement('div');
      bub.className = 'mt-ln-bub' + (m.typing ? ' is-typing' : '');
      put(bub, m.typing
        ? '•••'
        : m.text);
      meta = document.createElement('small');
      meta.className = 'mt-ln-meta';
      if (!m.typing) {
        meta.textContent = (mine ? readLabel + '\n' : '') + m.t;
      }
      if (mine) {
        line.appendChild(meta);
        line.appendChild(bub);
      } else {
        line.appendChild(bub);
        line.appendChild(meta);
      }
      body.appendChild(line);
      row.appendChild(body);
      msgsEl.appendChild(row);
    }
    return msgsEl.scrollTop = msgsEl.scrollHeight;
  };
  renderFriends = function(){
    var ref$, p, o, i$, len$, ref1$, sel, side, r, results$ = [];
    ref$ = who === 'me'
      ? ['me', 'other']
      : ['other', 'me'], p = ref$[0], o = ref$[1];
    for (i$ = 0, len$ = (ref$ = [['.is-me', p], ['.is-other', o]]).length; i$ < len$; ++i$) {
      ref1$ = ref$[i$], sel = ref1$[0], side = ref1$[1];
      r = $(".mt-ln-fr" + sel);
      avatar(r.querySelector('.mt-ln-av'), side);
      put(r.querySelector('.mt-ln-fn'), nameOf(side));
      results$.push(put(r.querySelector('.mt-ln-fs'), side === 'me' ? stIn.value : ''));
    }
    return results$;
  };
  render = function(){
    var n, c;
    n = myName().trim();
    c = $('.mt-ln-count[data-for=me]');
    c.textContent = len(n) + "/20";
    c.classList.toggle('is-over', len(n) > 20);
    $('.mt-ln-over').hidden = len(n) <= 20;
    put($('.mt-ln-pvn'), n);
    $('.mt-ln-count[data-for=status]').textContent = len(stIn.value) + "/500";
    $('.mt-ln-cbtn[data-k=name]').dataset.c = n;
    $('.mt-ln-cbtn[data-k=status]').dataset.c = stIn.value;
    renderChat();
    return renderFriends();
  };
  replyTimer = null;
  send = function(text){
    var from, to;
    from = who;
    clearTimeout(replyTimer);
    msgs = msgs.filter(function(it){
      return !it.typing;
    });
    msgs.push({
      from: from,
      text: text,
      t: now()
    });
    renderChat();
    to = from === 'me' ? 'other' : 'me';
    return replyTimer = setTimeout(function(){
      var t;
      msgs.push(t = {
        from: to,
        typing: true
      });
      renderChat();
      return replyTimer = setTimeout(function(){
        msgs = msgs.filter(function(it){
          return it !== t;
        });
        msgs.push({
          from: to,
          text: pick(),
          t: now()
        });
        return renderChat();
      }, 900 + Math.random() * 900);
    }, 400);
  };
  $('.mt-ln-input').addEventListener('submit', function(e){
    var inp, v;
    e.preventDefault();
    inp = e.target.querySelector('input');
    if (!(v = inp.value.trim())) {
      return;
    }
    inp.value = '';
    return send(v);
  });
  [meIn, stIn, otherIn, groupIn].map(function(it){
    return it.addEventListener('input', render);
  });
  moreBtn = $('.mt-ln-more');
  moreLabel = moreBtn.querySelector('span').textContent;
  setDeco = function(d){
    var quick, i$, ref$, len$, x;
    deco = d;
    quick = $$('.mt-ln-frame').find(function(it){
      return it.dataset.d === d;
    });
    for (i$ = 0, len$ = (ref$ = $$('.mt-ln-frame')).length; i$ < len$; ++i$) {
      x = ref$[i$];
      x.classList.toggle('on', x === quick);
    }
    moreBtn.classList.toggle('on', !quick);
    moreBtn.querySelector('span').textContent = quick
      ? moreLabel
      : d.replace('%s', '·');
    return render();
  };
  $('.mt-ln-frames').addEventListener('click', function(e){
    var b;
    if (!(b = e.target.closest('.mt-ln-frame'))) {
      return;
    }
    if (b.dataset.blank) {
      meIn.value = 'ㅤ';
      return setDeco('%s');
    }
    return setDeco(b.dataset.d);
  });
  bgMore = $('.mt-ln-bgmore');
  setBg = function(k){
    var quick, i$, ref$, len$, x;
    phone.className = "mt-ln-phone is-" + k;
    quick = $$('.mt-ln-bg[data-bg]').find(function(it){
      return it.dataset.bg === k;
    });
    for (i$ = 0, len$ = (ref$ = $$('.mt-ln-bg[data-bg]')).length; i$ < len$; ++i$) {
      x = ref$[i$];
      x.classList.toggle('on', x === quick);
    }
    bgMore.classList.toggle('on', !quick);
    return bgMore.querySelector('i').className = "mt-ln-sw is-" + (quick ? 'more' : k);
  };
  $('.mt-ln-bgs').addEventListener('click', function(e){
    var b;
    if (b = e.target.closest('.mt-ln-bg[data-bg]')) {
      return setBg(b.dataset.bg);
    }
  });
  advBtn = $('.mt-ln-advb');
  advBtn.addEventListener('click', function(){
    var open;
    open = advBtn.getAttribute('aria-expanded') !== 'true';
    advBtn.setAttribute('aria-expanded', open + "");
    return $('#mt-ln-adv').hidden = !open;
  });
  $('.mt-ln-views').addEventListener('click', function(e){
    var b, i$, ref$, len$, x;
    if (b = e.target.closest('.mt-ln-tab')) {
      for (i$ = 0, len$ = (ref$ = $$('.mt-ln-tab')).length; i$ < len$; ++i$) {
        x = ref$[i$];
        x.classList.toggle('on', x === b);
      }
      $('.mt-ln-chat').hidden = b.dataset.tab !== 'chat';
      $('.mt-ln-friends').hidden = b.dataset.tab === 'chat';
    }
    if (b = e.target.closest('.mt-ln-who')) {
      for (i$ = 0, len$ = (ref$ = $$('.mt-ln-who')).length; i$ < len$; ++i$) {
        x = ref$[i$];
        x.classList.toggle('on', x === b);
      }
      who = b.dataset.who;
      return render();
    }
  });
  dlg = null;
  target = null;
  lastFocus = null;
  sel = [0, 0];
  showCur = function(){
    var c;
    if (!(dlg && (c = dlg.querySelector('.mt-ln-dlg-cur')))) {
      return;
    }
    return put(c, target ? target === meIn
      ? myName()
      : target.value : '');
  };
  filter = function(q){
    var qs, n, i$, ref$, len$, sec, k, j$, ref1$, len1$, b, show;
    qs = q.trim().toLowerCase().split(/\s+/).filter(function(it){
      return it;
    });
    n = 0;
    for (i$ = 0, len$ = (ref$ = dlg.querySelectorAll('.mt-ln-dlg-sec')).length; i$ < len$; ++i$) {
      sec = ref$[i$];
      k = 0;
      for (j$ = 0, len1$ = (ref1$ = sec.querySelectorAll('button[data-v]')).length; j$ < len1$; ++j$) {
        b = ref1$[j$];
        show = qs.every(fn$);
        b.hidden = !show;
        if (show) {
          k++;
        }
      }
      sec.hidden = !k;
      n += k;
    }
    return dlg.querySelector('.mt-ln-dlg-none').hidden = n > 0;
    function fn$(it){
      return b.dataset.s.indexOf(it) >= 0;
    }
  };
  openDlg = function(key, opener){
    var f, n, i$, ref$, len$, b;
    dlg = $(".mt-ln-dlg[data-key=" + key + "]");
    lastFocus = opener;
    dlg.hidden = false;
    document.documentElement.classList.add('mt-ln-noscroll');
    if (f = dlg.querySelector('.mt-ln-dlg-find')) {
      f.value = '';
      filter('');
    }
    if (key === 'frames' && (n = meIn.value.trim())) {
      for (i$ = 0, len$ = (ref$ = dlg.querySelectorAll('button[data-v]')).length; i$ < len$; ++i$) {
        b = ref$[i$];
        put(b, b.dataset.v.replace('%s', fn$));
      }
    }
    showCur();
    dlg.querySelector('.mt-ln-dlg-body').scrollTop = 0;
    if ((f = dlg.querySelector('.mt-ln-dlg-find')) && !matchMedia('(pointer: coarse)').matches) {
      return f.focus();
    } else {
      return dlg.querySelector('.mt-ln-dlg-x').focus();
    }
    function fn$(){
      return n;
    }
  };
  closeDlg = function(){
    if (!dlg) {
      return;
    }
    dlg.hidden = true;
    dlg = null;
    document.documentElement.classList.remove('mt-ln-noscroll');
    if (lastFocus) {
      return lastFocus.focus();
    }
  };
  tool.addEventListener('click', function(e){
    var ds, b, ref$, s, body, v, t;
    if (e.target.closest('.mt-ln-rand')) {
      meIn.value = names[Math.floor(Math.random() * names.length)] || meIn.value;
      ds = Array.from(tool.querySelectorAll('.mt-ln-frame[data-d], .mt-ln-dlg[data-key=frames] button[data-v]')).map(function(it){
        return it.dataset.d || it.dataset.v;
      });
      return setDeco(ds[Math.floor(Math.random() * ds.length)] || '%s');
    }
    if (b = e.target.closest('.mt-ln-ins')) {
      target = document.getElementById(b.dataset.target);
      sel = [
        (ref$ = target.selectionStart) != null
          ? ref$
          : target.value.length, (ref$ = target.selectionEnd) != null
          ? ref$
          : target.value.length
      ];
      return openDlg('symbols', b);
    }
    if (b = e.target.closest('[data-dlg]')) {
      return openDlg(b.dataset.dlg, b);
    }
    if (!dlg) {
      return;
    }
    if (e.target === dlg || e.target.closest('.mt-ln-dlg-x')) {
      return closeDlg();
    }
    if (b = e.target.closest('.mt-ln-dlg-nav button')) {
      if (s = document.getElementById("dlg-" + b.dataset.sec)) {
        body = dlg.querySelector('.mt-ln-dlg-body');
        body.scrollTo({
          top: s.offsetTop - 4,
          behavior: 'smooth'
        });
      }
      return;
    }
    if (!(b = e.target.closest('button[data-v]'))) {
      return;
    }
    v = b.dataset.v;
    switch (dlg.dataset.key) {
    case 'frames':
      setDeco(v);
      return closeDlg();
    case 'bgs':
      setBg(v);
      return closeDlg();
    case 'symbols':
      s = sel[0], t = sel[1];
      target.value = target.value.slice(0, s) + v + target.value.slice(t);
      sel = [s + v.length, s + v.length];
      target.dispatchEvent(new Event('input', {
        bubbles: true
      }));
      showCur();
      b.classList.add('is-hit');
      return setTimeout(function(){
        return b.classList.remove('is-hit');
      }, 300);
    }
  });
  tool.addEventListener('input', function(e){
    if (e.target.classList.contains('mt-ln-dlg-find')) {
      return filter(e.target.value);
    }
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && dlg) {
      return closeDlg();
    }
  });
  msgs = [
    {
      from: 'other',
      text: pick(),
      t: now()
    }, {
      from: 'me',
      text: pick(),
      t: now()
    }, {
      from: 'other',
      text: pick(),
      t: now()
    }
  ];
  render();
  return fetch('/assets/symbols/line-render.json').then(function(r){
    return r.json();
  }).then(function(d){
    var cs, n, i$, ref$, len$, b, p, results$ = [];
    cs = d.chars.filter(function(it){
      return it.ios === 'emoji';
    }).map(function(it){
      return it.c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    });
    if (!cs.length) {
      return;
    }
    EMO = new RegExp("(?:" + cs.join('|') + ")\uFE0F?(?!\uFE0E)", 'u');
    render();
    n = 0;
    for (i$ = 0, len$ = (ref$ = document.querySelectorAll('.mt-sym[data-c]:not(.mt-ln-cbtn), .mt-ln-frame, .mt-ln-dlg button[data-v]')).length; i$ < len$; ++i$) {
      b = ref$[i$];
      if (paint(b)) {
        b.classList.add('is-ln-emo');
        n++;
      }
    }
    if (n) {
      for (i$ = 0, len$ = (ref$ = document.querySelectorAll('.mt-ln-emo-note')).length; i$ < len$; ++i$) {
        p = ref$[i$];
        results$.push(p.hidden = false);
      }
      return results$;
    }
  })['catch'](function(){});
})();
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}