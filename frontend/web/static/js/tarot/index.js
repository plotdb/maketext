(function(){
  var d, $, $$, table, slots, deck, hint, qin, btnGo, btnFlip, result, esc, colon, gtagEvent, LAYOUT, spread, draw, rand, pick, sizeTable, setSpread, reset, deal, flip, shareUrl, item, textOf, showResult, wrap, loadImg, makePng, go, qs, s, c, list;
  d = JSON.parse(document.getElementById('mt-tarot-data').textContent);
  $ = function(s, r){
    r == null && (r = document);
    return r.querySelector(s);
  };
  $$ = function(s, r){
    r == null && (r = document);
    return Array.from(r.querySelectorAll(s));
  };
  table = $('.mt-tarot-table');
  slots = $('.mt-tarot-slots');
  deck = $('.mt-tarot-deck');
  hint = $('.mt-tarot-hint');
  qin = $('.mt-tarot-q');
  btnGo = $('.mt-tarot-go');
  btnFlip = $('.mt-tarot-flip');
  result = $('.mt-tarot-result');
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
  gtagEvent = function(n, o){
    if (typeof gtag === 'function') {
      return gtag('event', n, o);
    }
  };
  LAYOUT = {
    one: {
      w: 1,
      h: 1,
      max: 220,
      pos: [[0.5, 0.5]]
    },
    three: {
      w: 3.4,
      h: 1,
      max: 600,
      pos: [[0.5, 0.5], [1.7, 0.5], [2.9, 0.5]]
    },
    celtic: {
      w: 5.3,
      h: 4.24,
      max: 480,
      pos: [[1.9, 2.12], [1.9, 2.12, 90], [1.9, 3.22], [0.5, 2.12], [1.9, 1.02], [3.3, 2.12], [4.8, 3.74], [4.8, 2.66], [4.8, 1.58], [4.8, 0.5]]
    }
  };
  spread = 'three';
  draw = null;
  rand = function(n){
    var a;
    a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] % n;
  };
  pick = function(n){
    var idx, res$, i$, to$, ridx$, i, j, ref$;
    res$ = [];
    for (i$ = 0, to$ = d.cards.length; i$ < to$; ++i$) {
      ridx$ = i$;
      res$.push(ridx$);
    }
    idx = res$;
    for (i$ = idx.length - 1; i$ > 0; --i$) {
      i = i$;
      j = rand(i + 1);
      ref$ = [idx[j], idx[i]], idx[i] = ref$[0], idx[j] = ref$[1];
    }
    return idx.slice(0, n).map(function(it){
      return {
        i: it,
        r: rand(2) === 1
      };
    });
  };
  sizeTable = function(){
    var l;
    l = LAYOUT[spread];
    table.dataset.spread = spread;
    table.style.maxWidth = l.max + "px";
    return table.style.aspectRatio = l.w + " / " + l.h * 1.7;
  };
  setSpread = function(s){
    spread = s;
    $$('[data-spread]', $('.mt-tarot-spreads')).forEach(function(it){
      it.classList.toggle('btn-dark', it.dataset.spread === s);
      return it.classList.toggle('btn-outline-dark', it.dataset.spread !== s);
    });
    return reset();
  };
  reset = function(){
    draw = null;
    slots.innerHTML = '';
    deck.classList.remove('hide', 'shuffling');
    btnFlip.classList.add('d-none');
    hint.textContent = '';
    result.classList.add('d-none');
    return sizeTable();
  };
  deal = function(flipped){
    var l, pos;
    l = LAYOUT[spread];
    pos = d.spreads[spread].pos;
    slots.innerHTML = draw.map(function(c, k){
      var p, card, style;
      p = l.pos[k];
      card = d.cards[c.i];
      style = "width:" + 100 / l.w + "%;left:" + (p[0] - 0.5) / l.w * 100 + "%;top:" + (p[1] - 0.5) / l.h * 100 + "%;height:" + 100 / l.h + "%;transition-delay:" + k * 0.12 + "s";
      return "<div class=\"mt-tarot-slot" + (p[2] ? ' cross' : '') + "\" style=\"" + style + "\" data-k=\"" + k + "\">\n<div class=\"mt-tarot-card" + (flipped ? ' flipped' : '') + "\" role=\"button\" tabindex=\"0\" aria-label=\"" + esc(pos[k].n) + "\">\n<div class=\"c\"><img class=\"b\" src=\"" + d.img + "back.webp\" alt=\"\"><div class=\"f" + (c.r ? ' rev' : '') + "\"><img src=\"" + d.img + card.s + ".webp\" alt=\"" + esc(card.n) + "\"><span class=\"nm\">" + esc(card.n) + "</span></div></div></div>\n<span class=\"no\">" + (k + 1) + "</span></div>";
    }).join('');
    deck.classList.add('hide');
    requestAnimationFrame(function(){
      return requestAnimationFrame(function(){
        return $$('.mt-tarot-slot', slots).forEach(function(it){
          return it.classList.add('in');
        });
      });
    });
    if (flipped) {
      return showResult();
    }
    btnFlip.classList.remove('d-none');
    return hint.textContent = d.L.tap;
  };
  flip = function(el){
    if (!el || el.classList.contains('flipped')) {
      return;
    }
    el.classList.add('flipped');
    if ($$('.mt-tarot-card:not(.flipped)', slots).length === 0) {
      btnFlip.classList.add('d-none');
      hint.textContent = '';
      return setTimeout(showResult, 650);
    }
  };
  shareUrl = function(){
    return location.origin + d.base + ("?s=" + spread + "&c=") + draw.map(function(it){
      return it.i + (it.r ? 'r' : '');
    }).join(',');
  };
  item = function(c, k){
    var card, p, o;
    card = d.cards[c.i];
    p = d.spreads[spread].pos[k];
    o = c.r
      ? card.rev
      : card.up;
    return {
      card: card,
      p: p,
      k: o[0],
      m: o[1],
      ori: c.r
        ? d.L.rev
        : d.L.up,
      url: d.base + card.s + '/'
    };
  };
  textOf = function(){
    var q, lines;
    q = qin.value.trim();
    lines = [d.L.result + " - " + d.spreads[spread].name];
    if (q) {
      lines.push(d.L.question + "" + colon + q);
    }
    lines.push('');
    draw.forEach(function(c, k){
      var it;
      it = item(c, k);
      return lines.push((k + 1) + ". " + it.p.n + " - " + it.card.n + " (" + it.ori + ")", "   " + d.L.kw + colon + it.k, "   " + it.m, '');
    });
    lines.push(shareUrl());
    return lines.join('\n');
  };
  showResult = function(){
    var q;
    q = qin.value.trim();
    $('.mt-tarot-reading').innerHTML = (q ? "<p class=\"mt-tarot-rq\"><b>" + esc(d.L.question) + colon + "</b>" + esc(q) + "</p>" : '') + draw.map(function(c, k){
      var it;
      it = item(c, k);
      return "<div class=\"mt-tarot-item\"><a href=\"" + it.url + "\"><img src=\"" + d.img + it.card.s + ".webp\" class=\"" + (c.r ? 'rev' : '') + "\" alt=\"" + esc(it.card.n) + "\" width=\"60\" height=\"102\"></a>\n<div><div class=\"pos\">" + (k + 1) + ". " + esc(it.p.n) + " <span class=\"text-muted\">· " + esc(it.p.d) + "</span></div>\n<h3><a href=\"" + it.url + "\">" + esc(it.card.n) + "</a> <small class=\"" + (c.r ? 'rev' : 'up') + "\">" + esc(it.ori) + "</small></h3>\n<div class=\"kw\">" + esc(it.k) + "</div><p>" + esc(it.m) + "</p></div></div>";
    }).join('');
    result.classList.remove('d-none');
    if (history.replaceState) {
      return history.replaceState(null, '', shareUrl().replace(location.origin, ''));
    }
  };
  wrap = function(ctx, text, w){
    var tokens, lines, cur, i$, len$, t;
    tokens = text.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+\s*|\s+/g) || [];
    lines = [];
    cur = '';
    for (i$ = 0, len$ = tokens.length; i$ < len$; ++i$) {
      t = tokens[i$];
      if (cur && ctx.measureText(cur + t).width > w) {
        lines.push(cur.trim());
        cur = t.replace(/^\s+/, '');
      } else {
        cur += t;
      }
    }
    if (cur.trim()) {
      lines.push(cur.trim());
    }
    return lines;
  };
  loadImg = function(src){
    return new Promise(function(res){
      var img;
      img = new Image();
      img.onload = function(){
        return res(img);
      };
      img.onerror = function(){
        return res(null);
      };
      return img.src = src;
    });
  };
  makePng = function(){
    var W, P, font, items;
    W = 1080;
    P = 60;
    font = '"Helvetica Neue", Arial, "PingFang TC", "Hiragino Sans", "Microsoft JhengHei", "Noto Sans CJK TC", sans-serif';
    items = draw.map(function(c, k){
      return item(c, k);
    });
    return Promise.all(draw.map(function(it){
      return loadImg(d.img + d.cards[it.i].s + '.webp');
    })).then(function(imgs){
      var c, ctx, tw, blocks, q, H, g, y;
      c = document.createElement('canvas');
      ctx = c.getContext('2d');
      tw = W - P * 2 - 130;
      ctx.font = "26px " + font;
      blocks = items.map(function(it){
        return wrap(ctx, it.m, tw);
      });
      q = qin.value.trim();
      H = 200 + (q ? 60 : 0) + blocks.reduce(function(a, b, i){
        return a + Math.max(190, 120 + b.length * 36) + 30;
      }, 0) + 80;
      c.width = W;
      c.height = H;
      g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#2b2160');
      g.addColorStop(1, '#120e28');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#e2c376';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, W - 40, H - 40);
      ctx.fillStyle = '#e2c376';
      ctx.textBaseline = 'top';
      ctx.font = "bold 46px " + font;
      ctx.fillText(d.L.result, P, 70);
      ctx.font = "28px " + font;
      ctx.fillStyle = '#cfc6ef';
      ctx.fillText(d.spreads[spread].name + " · " + new Date().toLocaleDateString(document.documentElement.lang), P, 130);
      y = 200;
      if (q) {
        ctx.fillStyle = '#fff';
        ctx.font = "italic 28px " + font;
        ctx.fillText(wrap(ctx, d.L.question + "" + colon + q, W - P * 2)[0] || '', P, y - 10);
        y += 60;
      }
      items.forEach(function(it, k){
        var img, x, nw;
        img = imgs[k];
        if (img) {
          ctx.save();
          if (draw[k].r) {
            ctx.translate(P + 100, y + 170);
            ctx.rotate(Math.PI);
            ctx.drawImage(img, 0, 0, 100, 170);
          } else {
            ctx.drawImage(img, P, y, 100, 170);
          }
          ctx.restore();
        }
        x = P + 130;
        ctx.fillStyle = '#cfc6ef';
        ctx.font = "24px " + font;
        ctx.fillText((k + 1) + ". " + it.p.n, x, y);
        ctx.fillStyle = '#fff';
        ctx.font = "bold 34px " + font;
        ctx.fillText(it.card.n, x, y + 32);
        nw = ctx.measureText(it.card.n).width;
        ctx.fillStyle = draw[k].r ? '#ff9a8a' : '#9be8b0';
        ctx.font = "26px " + font;
        ctx.fillText(it.ori, x + nw + 16, y + 38);
        ctx.fillStyle = '#e2c376';
        ctx.font = "24px " + font;
        ctx.fillText(wrap(ctx, it.k, tw)[0] || '', x, y + 82);
        ctx.fillStyle = '#eeeaf8';
        ctx.font = "26px " + font;
        blocks[k].forEach(function(l, i){
          return ctx.fillText(l, x, y + 120 + i * 36);
        });
        return y += Math.max(190, 120 + blocks[k].length * 36) + 30;
      });
      ctx.fillStyle = '#8f86b8';
      ctx.font = "22px " + font;
      ctx.fillText("maketext.io/fortune/tarot/", P, H - 70);
      return c.toBlob(function(blob){
        var a;
        a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = "tarot-reading.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        return setTimeout(function(){
          return URL.revokeObjectURL(a.href);
        }, 1000);
      });
    });
  };
  go = function(){
    reset();
    draw = pick(d.spreads[spread].pos.length);
    deck.classList.add('shuffling');
    btnGo.classList.add('disabled');
    gtagEvent('tarot_draw', {
      spread: spread
    });
    return setTimeout(function(){
      deck.classList.remove('shuffling');
      btnGo.classList.remove('disabled');
      return deal(false);
    }, 1300);
  };
  $('.mt-tarot-spreads').addEventListener('click', function(e){
    var s;
    if ((s = e.target.dataset.spread) && !btnGo.classList.contains('disabled')) {
      return setSpread(s);
    }
  });
  btnGo.addEventListener('click', function(){
    if (!this.classList.contains('disabled')) {
      return go();
    }
  });
  deck.addEventListener('click', function(){
    if (!btnGo.classList.contains('disabled')) {
      return go();
    }
  });
  btnFlip.addEventListener('click', function(){
    return $$('.mt-tarot-card:not(.flipped)', slots).forEach(function(el, i){
      return setTimeout(function(){
        return flip(el);
      }, i * 150);
    });
  });
  slots.addEventListener('click', function(e){
    return flip(e.target.closest('.mt-tarot-card'));
  });
  slots.addEventListener('keydown', function(e){
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      return flip(e.target.closest('.mt-tarot-card'));
    }
  });
  result.addEventListener('click', function(e){
    var b, act, u;
    if (!(b = e.target.closest('[data-act]'))) {
      return;
    }
    act = b.dataset.act;
    gtagEvent('tarot_share', {
      method: act
    });
    if (act === 'copy') {
      return navigator.clipboard.writeText(textOf()).then(function(){
        var old;
        old = b.innerHTML;
        b.innerHTML = "<i class=\"fa fa-check\"></i> " + esc(d.L.copied);
        return setTimeout(function(){
          return b.innerHTML = old;
        }, 1500);
      });
    } else if (act === 'share') {
      u = shareUrl();
      if (navigator.share) {
        return navigator.share({
          title: document.title,
          text: textOf().split('\n')[0],
          url: u
        })['catch'](function(){});
      } else {
        return navigator.clipboard.writeText(u).then(function(){
          var old;
          old = b.innerHTML;
          b.innerHTML = "<i class=\"fa fa-check\"></i> " + esc(d.L.copied);
          return setTimeout(function(){
            return b.innerHTML = old;
          }, 1500);
        });
      }
    } else if (act === 'png') {
      return makePng();
    } else if (act === 'again') {
      history.replaceState(null, '', d.base);
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return go();
    }
  });
  qs = new URLSearchParams(location.search);
  if ((s = qs.get('s')) && LAYOUT[s] && (c = qs.get('c'))) {
    list = c.split(',').map(function(it){
      return {
        i: parseInt(it),
        r: /r$/.test(it)
      };
    }).filter(function(it){
      return it.i >= 0 && it.i < d.cards.length;
    });
    if (list.length === d.spreads[s].pos.length) {
      setSpread(s);
      draw = list;
      deal(true);
      return;
    }
  }
  return setSpread(spread);
})();