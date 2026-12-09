(function(){
  var d, $, box, btn, result, slip, esc, colon, cur, busy, rand, KAN, kan, noText, pick, shareUrl, info, render, textOf, go, wrap, makePng, flash, k, ref$, lv, wk, num;
  d = JSON.parse(document.getElementById('mt-omikuji-data').textContent);
  $ = function(s, r){
    r == null && (r = document);
    return r.querySelector(s);
  };
  box = $('.mt-omikuji-box');
  btn = $('.mt-omikuji-go');
  result = $('.mt-omikuji-result');
  slip = $('.mt-omikuji-slip');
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
  colon = d.lng === 'en' ? ': ' : '：';
  cur = null;
  busy = false;
  rand = function(n){
    var a;
    a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] % n;
  };
  KAN = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  kan = function(n){
    var t, o;
    if (n === 100) {
      return '百';
    }
    t = Math.floor(n / 10);
    o = n % 10;
    return (t > 1 ? KAN[t] : '') + (t > 0 ? '十' : '') + (o > 0 ? KAN[o] : '');
  };
  noText = function(n){
    return d.L.no.replace('{n}', d.lng === 'en'
      ? n
      : kan(n));
  };
  pick = function(){
    var r, lv, acc, i$, ref$, len$, i, l, tone, pool, res$, w;
    r = rand(100);
    lv = 0;
    acc = 0;
    for (i$ = 0, len$ = (ref$ = d.levels).length; i$ < len$; ++i$) {
      i = i$;
      l = ref$[i$];
      acc += l.p;
      if (r < acc) {
        lv = i;
        break;
      }
    }
    tone = d.levels[lv].tone;
    res$ = [];
    for (i$ = 0, len$ = (ref$ = d.waka).length; i$ < len$; ++i$) {
      i = i$;
      w = ref$[i$];
      if (w.tone === tone) {
        res$.push(i);
      }
    }
    pool = res$;
    return {
      lv: lv,
      wk: pool[rand(pool.length)],
      no: rand(100) + 1
    };
  };
  shareUrl = function(){
    return location.origin + d.base + ("?k=" + cur.lv + "-" + cur.wk + "-" + cur.no);
  };
  info = function(){
    var l, w;
    l = d.levels[cur.lv];
    w = d.waka[cur.wk];
    return {
      l: l,
      w: w,
      items: d.items.map(function(it){
        return {
          n: it.n,
          v: it.v[cur.lv]
        };
      })
    };
  };
  render = function(anim){
    var ref$, l, w, items, sub;
    ref$ = info(), l = ref$.l, w = ref$.w, items = ref$.items;
    sub = d.lng === 'ja'
      ? l.ro
      : l.ro + " · " + l.n;
    slip.className = "mt-omikuji-slip tone-" + l.tone + (anim ? ' unfold' : '');
    slip.innerHTML = "<div class=\"hd\"><span>" + esc(d.L.title) + "</span><span>" + esc(noText(cur.no)) + "</span></div>\n<div class=\"lv\"><b lang=\"ja\">" + esc(l.ja) + "</b><small>" + esc(sub) + "</small></div>\n<p class=\"sum\">" + esc(l.s) + "</p>\n<div class=\"wk\"><div class=\"lbl\">" + esc(d.L.waka) + "</div><div class=\"wt\" lang=\"ja\">" + esc(w.text) + "</div><div class=\"ws\">" + esc(w.by) + "《" + esc(w.src) + "》</div><p>" + esc(w.ex) + "</p></div>\n<dl class=\"its\">" + items.map(function(it){
      return "<div><dt>" + esc(it.n) + "</dt><dd>" + esc(it.v) + "</dd></div>";
    }).join('') + "</dl>";
    result.classList.remove('d-none');
    box.classList.add('done');
    $('.stick span', box).textContent = d.lng === 'en'
      ? cur.no
      : kan(cur.no);
    if (history.replaceState) {
      return history.replaceState(null, '', shareUrl().replace(location.origin, ''));
    }
  };
  textOf = function(){
    var ref$, l, w, items;
    ref$ = info(), l = ref$.l, w = ref$.w, items = ref$.items;
    return ([d.L.title + " " + noText(cur.no), l.ja + " (" + l.ro + (d.lng !== 'ja' ? ' · ' + l.n : '') + ")", l.s, '', d.L.waka + "" + colon + w.text, "  " + w.by + "《" + w.src + "》", "  " + w.ex, ''].concat(items.map(function(it){
      return it.n + "" + colon + it.v;
    }), ['', shareUrl()])).join('\n');
  };
  go = function(){
    if (busy) {
      return;
    }
    busy = true;
    cur = pick();
    result.classList.add('d-none');
    box.classList.remove('done');
    box.classList.add('shake');
    btn.classList.add('disabled');
    if (typeof gtag === 'function') {
      gtag('event', 'omikuji_draw', {
        level: d.levels[cur.lv].key
      });
    }
    setTimeout(function(){
      box.classList.remove('shake');
      $('.stick span', box).textContent = d.lng === 'en'
        ? cur.no
        : kan(cur.no);
      return box.classList.add('done');
    }, 1200);
    return setTimeout(function(){
      render(true);
      busy = false;
      btn.classList.remove('disabled');
      return result.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 1900);
  };
  wrap = function(ctx, text, w){
    var tokens, lines, s, i$, len$, t;
    tokens = text.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+\s*|\s+/g) || [];
    lines = [];
    s = '';
    for (i$ = 0, len$ = tokens.length; i$ < len$; ++i$) {
      t = tokens[i$];
      if (s && ctx.measureText(s + t).width > w) {
        lines.push(s.trim());
        s = t.replace(/^\s+/, '');
      } else {
        s += t;
      }
    }
    if (s.trim()) {
      lines.push(s.trim());
    }
    return lines;
  };
  makePng = function(){
    var ref$, l, w, items, W, P, serif, sans, c, ctx, tw, sum, wt, ex, col, its, rows, H, y;
    ref$ = info(), l = ref$.l, w = ref$.w, items = ref$.items;
    W = 1080;
    P = 90;
    serif = '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", "Noto Serif CJK JP", "Songti TC", serif';
    sans = '"Helvetica Neue", Arial, "Hiragino Sans", "PingFang TC", "Microsoft JhengHei", sans-serif';
    c = document.createElement('canvas');
    ctx = c.getContext('2d');
    tw = W - P * 2;
    ctx.font = "30px " + sans;
    sum = wrap(ctx, l.s, tw);
    ctx.font = "38px " + serif;
    wt = wrap(ctx, w.text, tw - 40);
    ctx.font = "26px " + sans;
    ex = wrap(ctx, w.ex, tw - 40);
    ctx.font = "26px " + sans;
    col = (tw - 30) / 2;
    its = items.map(function(it){
      return wrap(ctx, it.v, col - 20);
    });
    rows = (function(){
      var i$, to$, results$ = [];
      for (i$ = 0, to$ = Math.ceil(items.length / 2); i$ < to$; ++i$) {
        results$.push(i$);
      }
      return results$;
    }()).map(function(r){
      return Math.max(its[r * 2].length, (its[r * 2 + 1] || []).length);
    });
    H = 360 + sum.length * 44 + 60 + 70 + wt.length * 54 + 50 + ex.length * 38 + 60 + rows.reduce(function(a, b){
      return a + 50 + b * 36 + 20;
    }, 0) + 110;
    c.width = W;
    c.height = H;
    ctx.fillStyle = '#fbf5e6';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#b3261e';
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(44, 44, W - 88, H - 88);
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#b3261e';
    ctx.font = "30px " + serif;
    ctx.fillText(d.L.title, P, 80);
    ctx.textAlign = 'right';
    ctx.fillText(noText(cur.no), W - P, 80);
    ctx.textAlign = 'center';
    ctx.font = "bold 150px " + serif;
    ctx.fillText(l.ja, W / 2, 120);
    ctx.fillStyle = '#7a5a3a';
    ctx.font = "28px " + sans;
    ctx.fillText(d.lng === 'ja'
      ? l.ro
      : l.ro + " · " + l.n, W / 2, 285);
    ctx.textAlign = 'left';
    y = 350;
    ctx.fillStyle = '#3a2a1a';
    ctx.font = "30px " + sans;
    sum.forEach(function(s, i){
      return ctx.fillText(s, P, y + i * 44);
    });
    y += sum.length * 44 + 30;
    ctx.strokeStyle = '#d9c9a8';
    ctx.beginPath();
    ctx.moveTo(P, y);
    ctx.lineTo(W - P, y);
    ctx.stroke();
    y += 30;
    ctx.fillStyle = '#b3261e';
    ctx.font = "24px " + sans;
    ctx.fillText(d.L.waka, P, y);
    y += 40;
    ctx.fillStyle = '#2a1a0a';
    ctx.font = "38px " + serif;
    wt.forEach(function(s, i){
      return ctx.fillText(s, P + 20, y + i * 54);
    });
    y += wt.length * 54 + 6;
    ctx.fillStyle = '#7a5a3a';
    ctx.font = "24px " + sans;
    ctx.fillText(w.by + "《" + w.src + "》", P + 20, y);
    y += 44;
    ctx.fillStyle = '#3a2a1a';
    ctx.font = "26px " + sans;
    ex.forEach(function(s, i){
      return ctx.fillText(s, P + 20, y + i * 38);
    });
    y += ex.length * 38 + 30;
    ctx.strokeStyle = '#d9c9a8';
    ctx.beginPath();
    ctx.moveTo(P, y);
    ctx.lineTo(W - P, y);
    ctx.stroke();
    y += 30;
    rows.forEach(function(h, r){
      var i$, j, k, x;
      for (i$ = 0; i$ <= 1; ++i$) {
        j = i$;
        k = r * 2 + j;
        if (!items[k]) {
          continue;
        }
        x = P + j * (col + 30);
        ctx.fillStyle = '#b3261e';
        ctx.font = "bold 26px " + sans;
        ctx.fillText(items[k].n, x, y);
        ctx.fillStyle = '#3a2a1a';
        ctx.font = "26px " + sans;
        its[k].forEach(fn$);
      }
      return y += 50 + h * 36 + 20;
      function fn$(s, i){
        return ctx.fillText(s, x, y + 40 + i * 36);
      }
    });
    ctx.fillStyle = '#a08a6a';
    ctx.font = "22px " + sans;
    ctx.fillText("maketext.io/fortune/omikuji/", P, H - 90);
    return c.toBlob(function(blob){
      var a;
      a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = "omikuji.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return setTimeout(function(){
        return URL.revokeObjectURL(a.href);
      }, 1000);
    });
  };
  btn.addEventListener('click', go);
  box.addEventListener('click', go);
  box.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      return go();
    }
  });
  flash = function(b){
    var old;
    old = b.innerHTML;
    b.innerHTML = "<i class=\"fa fa-check\"></i> " + esc(d.L.copied);
    return setTimeout(function(){
      return b.innerHTML = old;
    }, 1500);
  };
  result.addEventListener('click', function(e){
    var b, act, u;
    if (!(b = e.target.closest('[data-act]'))) {
      return;
    }
    act = b.dataset.act;
    if (typeof gtag === 'function') {
      gtag('event', 'omikuji_share', {
        method: act
      });
    }
    if (act === 'copy') {
      return navigator.clipboard.writeText(textOf()).then(function(){
        return flash(b);
      });
    } else if (act === 'share') {
      u = shareUrl();
      if (navigator.share) {
        return navigator.share({
          title: document.title,
          url: u
        })['catch'](function(){});
      } else {
        return navigator.clipboard.writeText(u).then(function(){
          return flash(b);
        });
      }
    } else if (act === 'png') {
      return makePng();
    } else if (act === 'again') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return go();
    }
  });
  if (k = new URLSearchParams(location.search).get('k')) {
    ref$ = k.split('-').map(function(it){
      return parseInt(it);
    }), lv = ref$[0], wk = ref$[1], num = ref$[2];
    if (d.levels[lv] && d.waka[wk] && d.waka[wk].tone === d.levels[lv].tone && num >= 1 && num <= 100) {
      cur = {
        lv: lv,
        wk: wk,
        no: num
      };
      return render(false);
    }
  }
})();