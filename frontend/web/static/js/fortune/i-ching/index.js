(function(){
  var cfg, ui, cl, sep, root, $, fmt, esc, reduceMotion, data, dataP, byLines, load, randBit, vals, busy, coins, rot, fig, renderBuild, animate, tally, add, toss, tossAll, reset, reading, hname, hurl, passage, r, show, renderResult, shareUrl, asText, flash, copy, toImage, m;
  cfg = JSON.parse(document.getElementById('ic-cfg').textContent);
  ui = cfg.ui;
  cl = cfg.lng === 'en' ? ': ' : '：';
  sep = cfg.lng === 'en' ? ', ' : '、';
  root = document.getElementById('ic-cast');
  if (!root) {
    return;
  }
  $ = function(it){
    return document.querySelector(it);
  };
  fmt = function(s, o){
    return s.replace(/\{(\w+)\}/g, function(m, k){
      if (o[k] != null) {
        return o[k];
      } else {
        return m;
      }
    });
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
  reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  data = null;
  dataP = null;
  byLines = {};
  load = function(){
    if (!dataP) {
      dataP = fetch(cfg.data).then(function(it){
        return it.json();
      }).then(function(it){
        var i$, len$, h;
        data = it;
        for (i$ = 0, len$ = data.length; i$ < len$; ++i$) {
          h = data[i$];
          byLines[h.lines] = h;
        }
        return data;
      });
    }
    return dataP;
  };
  randBit = function(){
    var a;
    if (window.crypto && crypto.getRandomValues) {
      a = new Uint8Array(1);
      crypto.getRandomValues(a);
      return (a[0] & 1) === 1;
    }
    return Math.random() < 0.5;
  };
  vals = [];
  busy = false;
  coins = Array.from(root.querySelectorAll('.ic-coin-in'));
  rot = coins.map(function(){
    return 0;
  });
  fig = function(lines, chg, v){
    var s, i$, i, y, cls;
    chg == null && (chg = []);
    v == null && (v = []);
    s = '<svg class="ic-fig" viewBox="0 0 100 86" aria-hidden="true">';
    for (i$ = 5; i$ >= 0; --i$) {
      i = i$;
      y = (5 - i) * 15;
      cls = in$(i, chg) ? ' class="chg"' : '';
      if (lines[i] === 1 || lines[i] === '1') {
        s += "<rect" + cls + " x=\"0\" y=\"" + y + "\" width=\"100\" height=\"11\" rx=\"1.5\"/>";
      } else {
        s += "<rect" + cls + " x=\"0\" y=\"" + y + "\" width=\"43\" height=\"11\" rx=\"1.5\"/><rect" + cls + " x=\"57\" y=\"" + y + "\" width=\"43\" height=\"11\" rx=\"1.5\"/>";
      }
    }
    return s + '</svg>';
  };
  renderBuild = function(){
    var i$, ref$, len$, row, i, v, btn;
    for (i$ = 0, len$ = (ref$ = root.querySelectorAll('.ic-row')).length; i$ < len$; ++i$) {
      row = ref$[i$];
      i = +row.dataset.i;
      v = vals[i];
      row.className = "ic-row" + (v != null ? " v" + v : "") + (i === vals.length && vals.length < 6 ? " next" : "");
      row.querySelector('.ic-row-line').innerHTML = v == null
        ? ''
        : v % 2 ? '<i></i>' : '<i></i><i></i>';
      row.querySelector('.ic-row-val').textContent = v != null ? v + " · " + ui.names[v] : '';
    }
    btn = $('#ic-toss');
    btn.textContent = vals.length >= 6
      ? ui.again
      : fmt(ui.tossN, {
        n: vals.length + 1
      });
    $('#ic-all').style.display = vals.length >= 6 ? 'none' : '';
    return $('#ic-reset').style.display = vals.length > 0 && vals.length < 6 ? '' : 'none';
  };
  animate = function(faces){
    if (!coins.length || !coins[0].animate) {
      coins.map(function(c, i){
        return c.style.transform = "rotateX(" + (faces[i] ? 0 : 180) + "deg)";
      });
      return Promise.resolve();
    }
    return Promise.all(coins.map(function(c, i){
      var start, end, dx, rz, h, dur, a;
      start = rot[i] % 360;
      end = 360 * (3 + Math.floor(Math.random() * 3)) + (faces[i] ? 0 : 180);
      rot[i] = end;
      dx = Math.round(Math.random() * 30 - 15);
      rz = Math.round(Math.random() * 40 - 20);
      h = 90 + Math.random() * 50;
      dur = reduceMotion
        ? 200
        : 900 + i * 120 + Math.random() * 200;
      a = c.animate([
        {
          transform: "translate(0,0) rotateZ(0deg) rotateX(" + start + "deg)"
        }, {
          transform: "translate(" + dx / 2 + "px,-" + h + "px) rotateZ(" + rz / 2 + "deg) rotateX(" + (start + end) / 2 + "deg)",
          offset: 0.45
        }, {
          transform: "translate(" + dx + "px,0) rotateZ(" + rz + "deg) rotateX(" + end + "deg)",
          offset: 0.85
        }, {
          transform: "translate(" + dx + "px,-6px) rotateZ(" + rz + "deg) rotateX(" + end + "deg)",
          offset: 0.92
        }, {
          transform: "translate(" + dx + "px,0) rotateZ(" + rz + "deg) rotateX(" + end + "deg)"
        }
      ], {
        duration: dur,
        easing: 'ease-out',
        fill: 'forwards'
      });
      return new Promise(function(res){
        return a.onfinish = res;
      });
    }));
  };
  tally = function(faces, v){
    var n, w;
    n = faces.map(function(it){
      if (it) {
        return 2;
      } else {
        return 3;
      }
    });
    w = faces.map(function(it){
      if (it) {
        return ui.front;
      } else {
        return ui.back;
      }
    });
    return $('#ic-tally').innerHTML = "<span>" + w.join(' · ') + "</span> <b>" + fmt(ui.sum, {
      a: n[0],
      b: n[1],
      c: n[2],
      s: v
    }) + "</b> <em>" + ui.names[v] + "</em>";
  };
  add = function(v){
    vals.push(v);
    renderBuild();
    if (vals.length === 6) {
      return show();
    }
  };
  toss = function(){
    var faces, v;
    if (busy) {
      return;
    }
    if (vals.length >= 6) {
      return reset();
    }
    load();
    busy = true;
    faces = [randBit(), randBit(), randBit()];
    v = faces.reduce(function(a, b){
      return a + (b ? 2 : 3);
    }, 0);
    $('#ic-tally').innerHTML = '&nbsp;';
    return animate(faces).then(function(){
      tally(faces, v);
      busy = false;
      return add(v);
    });
  };
  tossAll = function(){
    var step, wait;
    if (busy) {
      return;
    }
    step = function(){
      if (vals.length < 6) {
        toss();
        return wait();
      }
    };
    wait = function(){
      if (busy) {
        return setTimeout(wait, 100);
      } else if (vals.length < 6) {
        return step();
      }
    };
    return step();
  };
  reset = function(){
    vals = [];
    $('#ic-tally').innerHTML = '&nbsp;';
    $('#ic-result').style.display = 'none';
    $('#ic-result').innerHTML = '';
    renderBuild();
    if (history.replaceState) {
      return history.replaceState(null, '', location.pathname);
    }
  };
  reading = function(v){
    var pri, chg, res$, i$, len$, i, x, rel, P, R, un, k, items;
    pri = v.map(function(it){
      if (it === 7 || it === 9) {
        return 1;
      } else {
        return 0;
      }
    });
    res$ = [];
    for (i$ = 0, len$ = v.length; i$ < len$; ++i$) {
      i = i$;
      x = v[i$];
      if (x === 6 || x === 9) {
        res$.push(i);
      }
    }
    chg = res$;
    rel = pri.map(function(b, i){
      if (in$(i, chg)) {
        return 1 - b;
      } else {
        return b;
      }
    });
    P = byLines[pri.join('')];
    R = byLines[rel.join('')];
    res$ = [];
    for (i$ = 0; i$ < 6; ++i$) {
      i = i$;
      if (!in$(i, chg)) {
        res$.push(i);
      }
    }
    un = res$;
    k = chg.length;
    items = (function(){
      switch (k) {
      case 0:
        return [{
          h: P,
          j: true
        }];
      case 1:
        return [{
          h: P,
          i: chg[0]
        }];
      case 2:
        return [
          {
            h: P,
            i: chg[1],
            main: true
          }, {
            h: P,
            i: chg[0]
          }
        ];
      case 3:
        return [
          {
            h: P,
            j: true,
            main: true
          }, {
            h: R,
            j: true
          }
        ];
      case 4:
        return [
          {
            h: R,
            i: un[0],
            main: true
          }, {
            h: R,
            i: un[1]
          }
        ];
      case 5:
        return [{
          h: R,
          i: un[0]
        }];
      default:
        if (P.n === 1 || P.n === 2) {
          return [{
            h: P,
            i: 6
          }];
        } else {
          return [{
            h: R,
            j: true
          }];
        }
      }
    }());
    return {
      v: v,
      pri: pri,
      rel: rel,
      chg: chg,
      P: P,
      R: R,
      k: k,
      items: items
    };
  };
  hname = function(h){
    if (cfg.lng === 'en') {
      return h.n + ". " + h.full + " " + h.pinyin + " (" + h.title + ")";
    } else if (cfg.lng === 'ja') {
      return h.n + ". " + h.full + "（" + h.reading + "）";
    } else {
      return h.n + ". " + h.full + "（" + h.title + "）";
    }
  };
  hurl = function(h){
    return cfg.base + "" + h.key + "/";
  };
  passage = function(it){
    var h;
    h = it.h;
    if (it.j) {
      return {
        label: (h === r.R && r.k
          ? ui.relating
          : ui.primary) + " · " + ui.judgment,
        orig: h.name + "：" + h.judgment,
        tr: h.tj,
        ex: h.exJudgment,
        main: it.main,
        h: h
      };
    } else {
      return {
        label: (h === r.R && r.k > 3
          ? ui.relating
          : ui.primary) + " · " + ui.posLabel[it.i],
        orig: h.yao[it.i],
        tr: (h.tl || [])[it.i],
        ex: h.exLines[it.i],
        main: it.main,
        h: h
      };
    }
  };
  r = null;
  show = function(){
    $('#ic-result').style.display = '';
    $('#ic-result').innerHTML = "<p class=\"text-muted\">" + ui.loading + "</p>";
    return load().then(function(){
      r = reading(vals);
      r.passages = r.items.map(passage);
      renderResult();
      if (history.replaceState) {
        return history.replaceState(null, '', location.pathname + "?cast=" + vals.join(''));
      }
    });
  };
  renderResult = function(){
    var P, R, k, chg, q, head, lines, pas, body, hs, more;
    P = r.P, R = r.R, k = r.k, chg = r.chg;
    q = $('#ic-q').value.trim();
    head = "<div class=\"ic-res-hex\"><a href=\"" + hurl(P) + "\">" + fig(r.pri, chg) + "<span>" + ui.primary + "</span><b>" + esc(hname(P)) + "</b></a>";
    if (k) {
      head += "<i class=\"fa fa-long-arrow-right ic-res-arrow\"></i><a href=\"" + hurl(R) + "\">" + fig(r.rel) + "<span>" + ui.relating + "</span><b>" + esc(hname(R)) + "</b></a>";
    }
    head += "</div>";
    lines = k
      ? chg.map(function(it){
        return ui.posLabel[it];
      }).join(sep)
      : ui.none;
    pas = function(p){
      return "<div class=\"ic-pas" + (p.main ? ' main' : '') + "\">\n<div class=\"ic-pas-label\">" + esc(p.label) + (p.main && r.passages.length > 1 ? " <em>" + ui.main + "</em>" : '') + "</div>\n<div class=\"ic-orig\">" + esc(p.orig) + "</div>\n" + (p.tr ? "<div class=\"ic-tr\"><span class=\"ic-tag\">" + ui.lt + "</span> " + esc(p.tr) + "</div>" : '') + "\n<p>" + esc(p.ex) + "</p></div>";
    };
    body = r.passages.map(pas).join('');
    hs = [P].concat(k
      ? [R]
      : []);
    more = hs.map(function(h){
      return "<a href=\"" + hurl(h) + "\">" + fmt(ui.more, {
        n: h.n
      }) + " &rarr;</a>";
    }).join(' ');
    $('#ic-result').innerHTML = "<h2>" + ui.heading + "</h2>\n" + (q ? "<p class=\"ic-res-q\">" + esc(ui.question) + cl + esc(q) + "</p>" : '') + "\n" + head + "\n<p class=\"ic-res-meta\">" + ui.coins + cl + vals.join(' ') + " · " + ui.changing + cl + esc(lines) + "</p>\n<h3>" + ui.read + "</h3>\n<p class=\"ic-res-rule\">" + esc(ui.rule[k]) + " <span class=\"text-muted\">" + esc(ui.ruleSrc) + "</span></p>\n" + body + "\n<div class=\"ic-res-more\">" + more + "</div>\n<div class=\"ic-res-btns\">\n  <span class=\"btn btn-dark\" data-act=\"copy\"><i class=\"fa fa-copy\"></i> " + ui.copy + "</span>\n  <span class=\"btn btn-outline-dark\" data-act=\"share\"><i class=\"fa fa-share-alt\"></i> " + ui.share + "</span>\n  <span class=\"btn btn-outline-dark\" data-act=\"image\"><i class=\"fa fa-image\"></i> " + ui.image + "</span>\n  <span class=\"btn btn-outline-dark\" data-act=\"again\"><i class=\"fa fa-refresh\"></i> " + ui.again + "</span>\n</div>";
    if (!reduceMotion) {
      return $('#ic-result').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  shareUrl = function(){
    return cfg.page + "?cast=" + vals.join('');
  };
  asText = function(){
    var P, R, k, chg, q, ret, i$, ref$, len$, p;
    P = r.P, R = r.R, k = r.k, chg = r.chg;
    q = $('#ic-q').value.trim();
    ret = [ui.heading + " — maketext.io"];
    if (q) {
      ret.push(ui.question + "" + cl + q);
    }
    ret.push(ui.coins + "" + cl + vals.join(' '));
    ret.push(ui.primary + "" + cl + hname(P));
    if (k) {
      ret.push(ui.changing + "" + cl + chg.map(function(it){
        return ui.posLabel[it];
      }).join(sep));
      ret.push(ui.relating + "" + cl + hname(R));
    }
    ret.push('', ui.rule[k]);
    for (i$ = 0, len$ = (ref$ = r.passages).length; i$ < len$; ++i$) {
      p = ref$[i$];
      ret.push('', "【" + p.label + "】", p.orig);
      if (p.tr) {
        ret.push(p.tr);
      }
      ret.push(p.ex);
    }
    ret.push('', shareUrl());
    return ret.join('\n');
  };
  flash = function(btn, html){
    var old;
    old = btn.innerHTML;
    btn.innerHTML = html;
    return setTimeout(function(){
      return btn.innerHTML = old;
    }, 1500);
  };
  copy = function(text, btn){
    var done, fallback;
    done = function(){
      return flash(btn, "<i class=\"fa fa-check\"></i> " + ui.copied);
    };
    fallback = function(){
      var ta;
      ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e$) {}
      document.body.removeChild(ta);
      return done();
    };
    if (navigator.clipboard) {
      return navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      return fallback();
    }
  };
  toImage = function(){
    var W, pad, cv, ctx, serif, sans, wrap, blocks, addBlock, q, i$, ref$, len$, p, figH, H, drawHex, top, names, y, b, j$, len1$, l;
    W = 1080;
    pad = 72;
    cv = document.createElement('canvas');
    ctx = cv.getContext('2d');
    serif = '"Noto Serif TC","Noto Serif JP","Songti TC","Hiragino Mincho ProN","PMingLiU",Georgia,serif';
    sans = '-apple-system,"Segoe UI","Noto Sans TC","Noto Sans JP","PingFang TC","Hiragino Sans","Microsoft JhengHei",sans-serif';
    wrap = function(text, font, width){
      var out, line, tokens, i$, len$, tk;
      ctx.font = font;
      out = [];
      line = '';
      tokens = (text || '').match(/[A-Za-z0-9À-ɏ'’\-.,;:!?()“”"]+\s*|\s+|./g) || [];
      for (i$ = 0, len$ = tokens.length; i$ < len$; ++i$) {
        tk = tokens[i$];
        if (ctx.measureText(line + tk).width > width && line.trim()) {
          out.push(line.trimEnd());
          line = tk.trimStart();
        } else {
          line += tk;
        }
      }
      if (line.trim()) {
        out.push(line.trimEnd());
      }
      return out;
    };
    blocks = [];
    addBlock = function(text, font, color, size, gap){
      var lines;
      gap == null && (gap = 10);
      lines = wrap(text, font, W - pad * 2);
      return blocks.push({
        lines: lines,
        font: font,
        color: color,
        lh: size * 1.45,
        gap: gap
      });
    };
    q = $('#ic-q').value.trim();
    if (q) {
      addBlock(ui.question + "" + cl + q, "500 30px " + sans, '#555', 30, 18);
    }
    addBlock(ui.rule[r.k], "26px " + sans, '#666', 26, 26);
    for (i$ = 0, len$ = (ref$ = r.passages).length; i$ < len$; ++i$) {
      p = ref$[i$];
      addBlock(p.label, "bold 24px " + sans, '#a0522d', 24, 6);
      addBlock(p.orig, "bold 34px " + serif, '#222', 34, 8);
      if (p.tr) {
        addBlock(p.tr, "italic 26px " + serif, '#555', 26, 8);
      }
      addBlock(p.ex, "28px " + sans, '#333', 28, 30);
    }
    figH = 250;
    H = pad + 60 + figH + 40 + blocks.reduce(function(a, b){
      return a + b.lines.length * b.lh + b.gap;
    }, 0) + 90;
    cv.width = W;
    cv.height = Math.ceil(H);
    ctx.fillStyle = '#fbf6ec';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#d9c9a8';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#7a5a2e';
    ctx.font = "bold 30px " + sans;
    ctx.textAlign = 'center';
    ctx.fillText(ui.heading, W / 2, pad);
    drawHex = function(lines, cx, top, chg){
      var w, h, gap, i$, i, y, results$ = [];
      chg == null && (chg = []);
      w = 170;
      h = 22;
      gap = 12;
      for (i$ = 0; i$ < 6; ++i$) {
        i = i$;
        y = top + (5 - i) * (h + gap);
        ctx.fillStyle = in$(i, chg) ? '#b5452b' : '#2b2b2b';
        if (lines[i] === 1) {
          results$.push(ctx.fillRect(cx - w / 2, y, w, h));
        } else {
          ctx.fillRect(cx - w / 2, y, w * 0.43, h);
          results$.push(ctx.fillRect(cx + w / 2 - w * 0.43, y, w * 0.43, h));
        }
      }
      return results$;
    };
    top = pad + 60;
    names = [[r.pri, r.P, ui.primary, r.chg]].concat(r.k
      ? [[r.rel, r.R, ui.relating, []]]
      : []);
    names.map(function(arg$, i){
      var ls, h, lab, chg, cx, t;
      ls = arg$[0], h = arg$[1], lab = arg$[2], chg = arg$[3];
      cx = names.length === 1
        ? W / 2
        : i === 0
          ? W * 0.3
          : W * 0.7;
      drawHex(ls, cx, top, chg);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#888';
      ctx.font = "22px " + sans;
      ctx.fillText(lab, cx, top + 210);
      ctx.fillStyle = '#222';
      ctx.font = "bold 28px " + serif;
      t = cfg.lng === 'en'
        ? h.n + ". " + h.full + " " + h.pinyin
        : h.n + ". " + h.full;
      return ctx.fillText(t, cx, top + 236);
    });
    if (r.k) {
      ctx.fillStyle = '#999';
      ctx.font = "48px " + sans;
      ctx.textAlign = 'center';
      ctx.fillText('→', W / 2, top + 70);
    }
    y = top + figH + 40;
    ctx.textAlign = 'left';
    for (i$ = 0, len$ = blocks.length; i$ < len$; ++i$) {
      b = blocks[i$];
      ctx.font = b.font;
      ctx.fillStyle = b.color;
      for (j$ = 0, len1$ = (ref$ = b.lines).length; j$ < len1$; ++j$) {
        l = ref$[j$];
        ctx.fillText(l, pad, y);
        y += b.lh;
      }
      y += b.gap;
    }
    ctx.fillStyle = '#999';
    ctx.font = "22px " + sans;
    ctx.textAlign = 'center';
    ctx.fillText(cfg.page.replace(/^https:\/\//, ''), W / 2, H - pad - 4);
    return cv.toBlob(function(blob){
      var a;
      a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = "i-ching-" + vals.join('') + ".png";
      document.body.appendChild(a);
      a.click();
      return setTimeout(function(){
        URL.revokeObjectURL(a.href);
        return a.remove();
      }, 1000);
    }, 'image/png');
  };
  $('#ic-result').addEventListener('click', function(e){
    var btn;
    btn = e.target.closest('[data-act]');
    if (!btn) {
      return;
    }
    switch (btn.dataset.act) {
    case 'copy':
      copy(asText(), btn);
      break;
    case 'share':
      if (navigator.share) {
        navigator.share({
          title: document.title,
          text: ui.heading + ": " + hname(r.P),
          url: shareUrl()
        })['catch'](function(){});
      } else {
        copy(shareUrl(), btn);
      }
      break;
    case 'image':
      toImage();
      break;
    case 'again':
      reset();
      root.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    if (typeof gtag === 'function') {
      return gtag('event', "iching_" + btn.dataset.act);
    }
  });
  $('#ic-toss').addEventListener('click', toss);
  $('#ic-all').addEventListener('click', tossAll);
  $('#ic-reset').addEventListener('click', reset);
  root.querySelector('.ic-manual-btns').addEventListener('click', function(e){
    var v;
    v = +(e.target.closest('[data-v]') || {
      dataset: {}
    }).dataset.v;
    if (!v || busy || vals.length >= 6) {
      return;
    }
    load();
    $('#ic-tally').innerHTML = '&nbsp;';
    return add(v);
  });
  m = /[?&]cast=([6-9]{6})(?:&|$)/.exec(location.search);
  if (m) {
    vals = m[1].split('').map(function(it){
      return +it;
    });
    renderBuild();
    return show();
  } else {
    return renderBuild();
  }
})();
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}