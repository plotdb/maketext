(function(){
  var S, TAU, XFLBASE, PLATFORMS, FONTS, $, $$, sin, state, fonts, loadFont, fontCss, syncFonts, family, imgs, loadImg, L, mc, layout, drawText, drawImg, comp, rebuild, all, bottom, imgOnly, beat, MOTIONS, framesOf, byKey, hasText, render, tmps, renderTmp, bgColor, cells, buildMotions, drawMotions, big, chats, delayOf, tick, gifenc, gifencLoad, MATTE, encode, status, kb, save, exportGif, exportPng, setCode, setFile, textTimer, fbox, setPlat;
  S = 256;
  TAU = Math.PI * 2;
  XFLBASE = 'https://xlfont.maketext.io';
  PLATFORMS = {
    slack: {
      size: 128,
      limit: 128 * 1024,
      matte: 'light',
      note: 'Slack: 128 × 128, up to 128 KB'
    },
    discord: {
      size: 128,
      limit: 256 * 1024,
      matte: 'dark',
      note: 'Discord: 128 × 128, up to 256 KB'
    },
    custom: {
      limit: 0,
      note: 'Any size, no file size limit'
    }
  };
  FONTS = [
    {
      n: 'Lilita One'
    }, {
      n: 'Luckiest Guy'
    }, {
      n: 'Bangers'
    }, {
      n: 'Permanent Marker'
    }, {
      n: 'Fredoka'
    }, {
      n: 'jf-openhuninn-1-1',
      d: '粉圓',
      cjk: true
    }, {
      n: 'Noto Sans CJK TC',
      d: '思源黑體',
      w: 900,
      cjk: true
    }
  ];
  $ = function(s, n){
    n == null && (n = document);
    return n.querySelector(s);
  };
  $$ = function(s, n){
    n == null && (n = document);
    return Array.from(n.querySelectorAll(s));
  };
  sin = function(t){
    return Math.sin(t * TAU);
  };
  state = {
    code: '1f602',
    img: null,
    text: 'LOL',
    pos: 'below',
    font: FONTS[0],
    fill: '#ffffff',
    stroke: '#111111',
    outline: 0.2,
    bg: '',
    bgc: '#ffd84d',
    plat: 'slack',
    size: 128,
    speed: 1,
    matte: 'light',
    motion: 'bounce'
  };
  fonts = {};
  loadFont = function(f, text){
    var p, key$;
    p = fonts[key$ = f.n] || (fonts[key$] = xfl.load({
      path: XFLBASE + "/links/" + encodeURIComponent(f.n) + "/normal/" + (f.w || 400) + (f.cjk ? '' : '.ttf'),
      name: f.n
    }));
    return p.then(function(font){
      return (f.cjk && font.sync
        ? Promise.resolve(font.sync(text))
        : Promise.resolve()).then(function(){
        return document.fonts.load("100px \"" + font.cssName + "\"", text);
      }).then(function(){
        return font.cssName;
      });
    });
  };
  fontCss = {};
  syncFonts = function(){
    var text, wide, jobs;
    text = state.text || 'A';
    wide = /[^\x00-\x7f]/.test(text);
    jobs = [loadFont(state.font, text)];
    if (wide && !state.font.cjk) {
      jobs.push(loadFont(FONTS[5], text));
    }
    return Promise.all(jobs).then(function(names){
      fontCss.family = names.map(function(it){
        return "\"" + it + "\"";
      }).join(', ');
      return rebuild();
    })['catch'](function(){
      return rebuild();
    });
  };
  family = function(){
    return fontCss.family || 'sans-serif';
  };
  imgs = {};
  loadImg = function(src){
    return imgs[src] || (imgs[src] = new Promise(function(res, rej){
      var i;
      i = new Image();
      i.onload = function(){
        return res(i);
      };
      i.onerror = rej;
      return i.src = src;
    }));
  };
  L = null;
  mc = document.createElement('canvas').getContext('2d');
  layout = function(){
    var pad, lines, img, ib, tb, ih, top, r, ow, ms, A, D, W, lh, bh, f, k, y, n, i$, len$, i, line, chars, x0, pre, cs;
    pad = S * 0.04;
    lines = (state.text || '').split(/\n/).map(function(it){
      return it.trim();
    }).filter(function(it){
      return it;
    });
    img = state.img;
    ib = tb = null;
    if (img && lines.length) {
      if (state.pos === 'over') {
        ib = {
          x: pad,
          y: pad,
          w: S - 2 * pad,
          h: S - 2 * pad
        };
        tb = {
          x: pad,
          y: S * 0.56,
          w: S - 2 * pad,
          h: S * 0.4
        };
      } else {
        ih = S * 0.6;
        top = state.pos === 'above' ? S - pad - ih : pad;
        ib = {
          x: (S - ih) / 2,
          y: top,
          w: ih,
          h: ih
        };
        tb = {
          x: pad,
          y: state.pos === 'above'
            ? pad
            : top + ih,
          w: S - 2 * pad,
          h: S - 2 * pad - ih
        };
      }
    } else if (img) {
      ib = {
        x: pad,
        y: pad,
        w: S - 2 * pad,
        h: S - 2 * pad
      };
    } else if (lines.length) {
      tb = {
        x: pad,
        y: pad,
        w: S - 2 * pad,
        h: S - 2 * pad
      };
    }
    if (ib) {
      r = Math.min(ib.w / img.width, ib.h / img.height);
      ib = {
        x: ib.x + (ib.w - img.width * r) / 2,
        y: ib.y + (ib.h - img.height * r) / 2,
        w: img.width * r,
        h: img.height * r
      };
    }
    L = {
      ib: ib,
      tb: tb,
      lines: [],
      n: 0,
      size: 0,
      lw: 0
    };
    if (!tb) {
      return L;
    }
    ow = +state.outline;
    mc.font = (state.font.w || 400) + " 100px " + family();
    ms = lines.map(function(it){
      return mc.measureText(it);
    });
    A = Math.max.apply(null, ms.map(function(it){
      return it.actualBoundingBoxAscent || 75;
    }));
    D = Math.max.apply(null, ms.map(function(it){
      return it.actualBoundingBoxDescent || 10;
    }));
    W = Math.max.apply(null, ms.map(function(it){
      return it.width;
    }));
    lh = 105;
    bh = (lines.length - 1) * lh + A + D;
    f = Math.min(100 * tb.w / (W + ow * 100), 100 * tb.h / (bh + ow * 100), 160);
    k = f / 100;
    L.size = f;
    L.lw = f * ow;
    L.font = (state.font.w || 400) + " " + f + "px " + family();
    y = tb.y + (tb.h - bh * k) / 2 + A * k;
    n = 0;
    for (i$ = 0, len$ = lines.length; i$ < len$; ++i$) {
      i = i$;
      line = lines[i$];
      chars = Array.from(line);
      x0 = S / 2 - ms[i].width * k / 2;
      pre = '';
      cs = chars.map(fn$);
      L.lines.push({
        y: y + i * lh * k,
        chars: cs
      });
      n += chars.length;
    }
    L.n = n;
    L.A = A * k;
    L.D = D * k;
    L.text = lines.join('  ');
    return L;
    function fn$(ch){
      var o;
      o = {
        c: ch,
        x: x0 + mc.measureText(pre).width * k
      };
      pre += ch;
      return o;
    }
  };
  drawText = function(c, fx){
    var os, i, i$, ref$, len$, line, j$, ref1$, len1$, ch, pass, y, o, x, yy;
    if (!L.lines.length) {
      return;
    }
    c.save();
    c.font = L.font;
    c.textBaseline = 'alphabetic';
    c.lineJoin = 'round';
    c.miterLimit = 2;
    os = [];
    i = 0;
    for (i$ = 0, len$ = (ref$ = L.lines).length; i$ < len$; ++i$) {
      line = ref$[i$];
      for (j$ = 0, len1$ = (ref1$ = line.chars).length; j$ < len1$; ++j$) {
        ch = ref1$[j$];
        os.push({
          ch: ch,
          y: line.y,
          o: fx
            ? fx(i, L.n)
            : {}
        });
        i++;
      }
    }
    for (i$ = 0, len$ = (ref$ = L.lw > 0
      ? [0, 1]
      : [1]).length; i$ < len$; ++i$) {
      pass = ref$[i$];
      for (j$ = 0, len1$ = os.length; j$ < len1$; ++j$) {
        ref1$ = os[j$], ch = ref1$.ch, y = ref1$.y, o = ref1$.o;
        if (o.hide) {
          continue;
        }
        c.globalAlpha = (ref1$ = o.alpha) != null ? ref1$ : 1;
        x = ch.x + (o.dx || 0);
        yy = y + (o.dy || 0);
        if (pass === 0) {
          c.lineWidth = L.lw;
          c.strokeStyle = state.stroke;
          c.strokeText(ch.c, x, yy);
        } else {
          c.fillStyle = o.color || state.fill;
          c.fillText(ch.c, x, yy);
        }
      }
    }
    return c.restore();
  };
  drawImg = function(c){
    if (L.ib) {
      return c.drawImage(state.img, L.ib.x, L.ib.y, L.ib.w, L.ib.h);
    }
  };
  comp = document.createElement('canvas');
  comp.width = comp.height = S * 2;
  rebuild = function(){
    var c;
    status('');
    layout();
    c = comp.getContext('2d');
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.clearRect(0, 0, S, S);
    drawImg(c);
    drawText(c);
    return drawMotions();
  };
  all = function(c, tf, alpha){
    alpha == null && (alpha = 1);
    c.save();
    c.translate(S / 2, S / 2);
    if (typeof tf == 'function') {
      tf(c);
    }
    c.globalAlpha = alpha;
    c.drawImage(comp, -S / 2, -S / 2, S, S);
    return c.restore();
  };
  bottom = function(c, fn){
    c.translate(0, S * 0.46);
    fn();
    return c.translate(0, -S * 0.46);
  };
  imgOnly = function(c, tf){
    if (!L.ib) {
      return;
    }
    c.save();
    if (typeof tf == 'function') {
      tf(c);
    }
    drawImg(c);
    return c.restore();
  };
  beat = function(t, at){
    return Math.exp(-Math.pow((t - at) / 0.06, 2));
  };
  MOTIONS = [
    {
      key: 'none',
      name: 'Still',
      frames: 1,
      draw: function(c){
        return all(c);
      }
    }, {
      key: 'shake',
      name: 'Shake',
      frames: 8,
      draw: function(c, t){
        var p;
        p = [[0, 0], [-1, 1], [1, -1], [-1, -1], [1, 1], [1, 0], [-1, 0], [0, 1]][Math.floor(t * 8) % 8];
        return all(c, function(){
          c.translate(p[0] * S * 0.04, p[1] * S * 0.04);
          return c.rotate(p[0] * 0.03);
        });
      }
    }, {
      key: 'jam',
      name: 'Jam',
      frames: 12,
      draw: function(c, t){
        return all(c, function(){
          return bottom(c, function(){
            c.translate(sin(t) * S * 0.05, 0);
            return c.transform(1, 0, sin(t) * -0.25, 1 - Math.abs(sin(t * 2)) * 0.08, 0, 0);
          });
        });
      }
    }, {
      key: 'tilt',
      name: 'Tilt',
      frames: 16,
      draw: function(c, t){
        return all(c, function(){
          return bottom(c, function(){
            return c.rotate(sin(t) * 0.28);
          });
        });
      }
    }, {
      key: 'bounce',
      name: 'Bounce',
      frames: 14,
      draw: function(c, t){
        var h, sq;
        h = Math.abs(Math.sin(t * Math.PI));
        sq = Math.max(0, 1 - h * 6);
        return all(c, function(){
          c.scale(0.84, 0.84);
          return bottom(c, function(){
            c.translate(0, -h * S * 0.2);
            return c.scale(1 + sq * 0.12, 1 - sq * 0.14);
          });
        });
      }
    }, {
      key: 'zoom',
      name: 'Zoom',
      frames: 14,
      draw: function(c, t){
        var z;
        z = t < 0.7
          ? 0.5 + 1.1 * Math.pow(t / 0.7, 2.2)
          : 1.6 - (t - 0.7) / 0.3 * 1.1;
        return all(c, function(){
          return c.scale(z, z);
        }, Math.min(1, 2.6 - z));
      }
    }, {
      key: 'spin',
      name: 'Spin',
      frames: 16,
      draw: function(c, t){
        return all(c, function(){
          c.scale(0.86, 0.86);
          return c.rotate(t * TAU);
        });
      }
    }, {
      key: 'flip',
      name: 'Flip',
      frames: 16,
      draw: function(c, t){
        var x;
        x = Math.cos(t * TAU);
        return all(c, function(){
          return c.scale(Math.abs(x) < 0.04 ? 0.04 * Math.sign(x || 1) : x, 1);
        });
      }
    }, {
      key: 'party',
      name: 'Party',
      frames: 12,
      draw: function(c, t){
        all(c, function(){
          return c.scale(1 + sin(t * 2) * 0.03, 1 + sin(t * 2) * 0.03);
        });
        c.save();
        c.globalCompositeOperation = 'source-atop';
        c.fillStyle = "hsla(" + Math.round(t * 360) + ", 100%, 55%, 0.5)";
        c.fillRect(0, 0, S, S);
        return c.restore();
      }
    }, {
      key: 'heartbeat',
      name: 'Heartbeat',
      frames: 16,
      draw: function(c, t){
        var z;
        z = 0.86 + 0.16 * Math.max(beat(t, 0.12), 0.75 * beat(t, 0.34));
        return all(c, function(){
          return c.scale(z, z);
        });
      }
    }, {
      key: 'wobble',
      name: 'Jelly',
      frames: 12,
      draw: function(c, t){
        return all(c, function(){
          return bottom(c, function(){
            return c.scale(1 + sin(t) * 0.12, 1 - sin(t) * 0.12);
          });
        });
      }
    }, {
      key: 'blink',
      name: 'Blink',
      frames: 4,
      draw: function(c, t){
        if (t < 0.5) {
          return all(c);
        }
      }
    }, {
      key: 'float',
      name: 'Float',
      frames: 20,
      draw: function(c, t){
        return all(c, function(){
          c.scale(0.9, 0.9);
          c.translate(0, sin(t) * S * 0.05);
          return c.rotate(sin(t + 0.25) * 0.06);
        });
      }
    }, {
      key: 'wave',
      name: 'Wave',
      text: true,
      frames: 16,
      draw: function(c, t){
        imgOnly(c);
        return drawText(c, function(i, n){
          return {
            dy: sin(t - i / Math.max(n, 6)) * L.size * 0.22
          };
        });
      }
    }, {
      key: 'rainbow',
      name: 'Rainbow',
      text: true,
      frames: 12,
      draw: function(c, t){
        imgOnly(c);
        return drawText(c, function(i){
          return {
            color: "hsl(" + Math.round(t * 360 + i * 40) % 360 + ", 95%, 58%)"
          };
        });
      }
    }, {
      key: 'typing',
      name: 'Typing',
      text: true,
      frames: function(){
        return L.n + 6;
      },
      draw: function(c, t){
        var k;
        imgOnly(c);
        k = Math.floor(t * (L.n + 6));
        return drawText(c, function(i){
          return {
            hide: i >= k
          };
        });
      }
    }, {
      key: 'marquee',
      name: 'Marquee',
      text: true,
      frames: 40,
      draw: function(c, t){
        var tb, w, x, y;
        imgOnly(c);
        tb = L.tb;
        c.save();
        c.font = L.font.replace(/[\d.]+px/, L.size2 + "px");
        c.lineJoin = 'round';
        w = c.measureText(L.text).width;
        x = tb.x + tb.w - t * (tb.w + w);
        y = tb.y + tb.h / 2 + L.size2 * 0.36;
        if (L.lw > 0) {
          c.lineWidth = L.size2 * +state.outline;
          c.strokeStyle = state.stroke;
          c.strokeText(L.text, x, y);
        }
        c.fillStyle = state.fill;
        c.fillText(L.text, x, y);
        return c.restore();
      }
    }
  ];
  framesOf = function(m){
    return Math.max(1, Math.round(typeof m.frames === 'function'
      ? m.frames()
      : m.frames));
  };
  byKey = function(k){
    return MOTIONS.find(function(it){
      return it.key === k;
    });
  };
  hasText = function(){
    return L && L.n > 0;
  };
  render = function(c, N, m, t, bg){
    var tmp;
    bg == null && (bg = bgColor());
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, N, N);
    if (bg) {
      c.fillStyle = bg;
      c.fillRect(0, 0, N, N);
    }
    c.setTransform(N / S, 0, 0, N / S, 0, 0);
    c.imageSmoothingQuality = 'high';
    if (m.key === 'marquee') {
      L.size2 = L.tb.h * 0.62;
    }
    if (bg && m.key === 'party') {
      tmp = renderTmp(N);
      render(tmp.getContext('2d'), N, m, t, '');
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(tmp, 0, 0);
      return;
    }
    return m.draw(c, t);
  };
  tmps = {};
  renderTmp = function(N){
    var ref$;
    return tmps[N] || (tmps[N] = (ref$ = document.createElement('canvas'), ref$.width = N, ref$.height = N, ref$));
  };
  bgColor = function(){
    if (state.bg === 'custom') {
      return state.bgc;
    } else {
      return state.bg;
    }
  };
  cells = [];
  buildMotions = function(){
    var box;
    box = $('.em-motions');
    box.innerHTML = '';
    return cells = MOTIONS.map(function(m){
      var b, cv, s;
      b = document.createElement('button');
      b.type = 'button';
      b.className = 'em-m' + (m.key === state.motion ? ' active' : '');
      b.dataset.key = m.key;
      cv = document.createElement('canvas');
      cv.width = cv.height = 192;
      s = document.createElement('span');
      s.textContent = m.name;
      b.append(cv, s);
      b.addEventListener('click', function(){
        state.motion = m.key;
        return $$('.em-m').map(function(it){
          return it.classList.toggle('active', it.dataset.key === m.key);
        });
      });
      box.append(b);
      return {
        m: m,
        b: b,
        cv: cv
      };
    });
  };
  drawMotions = function(){
    return cells.map(function(arg$){
      var m, b;
      m = arg$.m, b = arg$.b;
      return b.classList.toggle('d-none', !!m.text && !hasText());
    });
  };
  big = $('.em-big');
  chats = $$('.em-chat canvas');
  delayOf = function(m){
    return Math.max(20, Math.round(50 * state.speed / 10) * 10);
  };
  tick = function(now){
    var m, frame, i$, ref$, len$, cv, c, ref1$, results$ = [];
    requestAnimationFrame(tick);
    if (!L) {
      return;
    }
    m = byKey(state.motion);
    if (m.text && !hasText()) {
      m = byKey('bounce');
    }
    frame = function(m){
      var n;
      n = framesOf(m);
      return Math.floor(now / delayOf(m)) % n / n;
    };
    render(big.getContext('2d'), big.width, m, frame(m));
    for (i$ = 0, len$ = (ref$ = chats).length; i$ < len$; ++i$) {
      cv = ref$[i$];
      c = cv.getContext('2d');
      c.clearRect(0, 0, cv.width, cv.height);
      c.drawImage(big, 0, 0, cv.width, cv.height);
    }
    for (i$ = 0, len$ = (ref$ = cells).length; i$ < len$; ++i$) {
      ref1$ = ref$[i$], m = ref1$.m, cv = ref1$.cv;
      if (m.text && !hasText()) {
        continue;
      }
      results$.push(render(cv.getContext('2d'), cv.width, m, frame(m)));
    }
    return results$;
  };
  gifenc = null;
  gifencLoad = function(){
    var gifenc;
    return gifenc || (gifenc = new Function('u', 'return import(u)')('/assets/lib/gifenc/main/gifenc.esm.js'));
  };
  MATTE = {
    light: [255, 255, 255],
    dark: [49, 51, 56]
  };
  encode = function(m, N, colors, skip){
    return gifencLoad().then(function(arg$){
      var GIFEncoder, quantize, applyPalette, cv, ref$, c, n, enc, bg, mt, delay, i, data, j, a, r, palette, index, ti;
      GIFEncoder = arg$.GIFEncoder, quantize = arg$.quantize, applyPalette = arg$.applyPalette;
      cv = (ref$ = document.createElement('canvas'), ref$.width = N, ref$.height = N, ref$);
      c = cv.getContext('2d', {
        willReadFrequently: true
      });
      n = framesOf(m);
      enc = GIFEncoder();
      bg = bgColor();
      mt = MATTE[state.matte] || MATTE.light;
      delay = delayOf(m) * skip;
      i = 0;
      while (i < n) {
        render(c, N, m, i / n);
        data = c.getImageData(0, 0, N, N).data;
        if (!bg) {
          j = 0;
          while (j < data.length) {
            a = data[j + 3];
            if (a < 100) {
              data[j] = data[j + 1] = data[j + 2] = data[j + 3] = 0;
            } else if (a < 255) {
              r = a / 255;
              data[j] = data[j] * r + mt[0] * (1 - r);
              data[j + 1] = data[j + 1] * r + mt[1] * (1 - r);
              data[j + 2] = data[j + 2] * r + mt[2] * (1 - r);
              data[j + 3] = 255;
            }
            j += 4;
          }
          palette = quantize(data, colors, {
            format: 'rgba4444',
            oneBitAlpha: true
          });
          index = applyPalette(data, palette, 'rgba4444');
          ti = palette.findIndex(fn$);
          enc.writeFrame(index, N, N, {
            palette: palette,
            delay: delay,
            transparent: ti >= 0,
            transparentIndex: Math.max(0, ti),
            dispose: 2
          });
        } else {
          palette = quantize(data, colors);
          enc.writeFrame(applyPalette(data, palette), N, N, {
            palette: palette,
            delay: delay
          });
        }
        i += skip;
      }
      enc.finish();
      return new Blob([enc.bytes()], {
        type: 'image/gif'
      });
      function fn$(it){
        return it[3] === 0;
      }
    });
  };
  status = function(s){
    return $('.em-status').textContent = s;
  };
  kb = function(it){
    return Math.round(it / 102.4) / 10 + " KB";
  };
  save = function(blob, name){
    var a;
    a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    return setTimeout(function(){
      return URL.revokeObjectURL(a.href);
    }, 5000);
  };
  exportGif = function(){
    var m, p, N, limit, tries, btn, step;
    m = byKey(state.motion);
    if (m.text && !hasText()) {
      m = byKey('bounce');
    }
    p = PLATFORMS[state.plat];
    N = state.plat === 'custom'
      ? state.size
      : p.size;
    limit = p.limit;
    tries = [[N, 256, 1], [N, 128, 1], [N, 64, 1], [N, 64, 2], [N, 32, 2], [Math.round(N * 0.875), 32, 2], [Math.round(N * 0.75), 32, 2], [Math.round(N * 0.5), 32, 2]];
    btn = $('.em-gif');
    btn.disabled = true;
    status('Encoding…');
    step = function(k){
      var ref$, n, colors, skip;
      ref$ = tries[k], n = ref$[0], colors = ref$[1], skip = ref$[2];
      return encode(m, n, colors, skip).then(function(blob){
        var note;
        if (limit && blob.size > limit && k < tries.length - 1) {
          return step(k + 1);
        }
        save(blob, "emoji-" + m.key + ".gif");
        note = k > 0 ? " (reduced to fit " + kb(limit) + ")" : '';
        return status((n + " × " + n + ", " + Math.ceil(framesOf(m) / skip) + " frames, " + kb(blob.size) + note) + (limit && blob.size > limit ? ' — still over the limit, try a simpler motion' : ''));
      });
    };
    return step(0)['catch'](function(e){
      status('Export failed');
      return console.error(e);
    })['finally'](function(){
      return btn.disabled = false;
    });
  };
  exportPng = function(){
    var p, N, cv, ref$;
    p = PLATFORMS[state.plat];
    N = state.plat === 'custom'
      ? state.size
      : p.size;
    cv = (ref$ = document.createElement('canvas'), ref$.width = N, ref$.height = N, ref$);
    render(cv.getContext('2d'), N, byKey('none'), 0);
    return cv.toBlob(function(b){
      return save(b, 'emoji.png');
    });
  };
  setCode = function(code){
    state.code = code;
    state.upload = null;
    $$('.em-pick button').map(function(it){
      return it.classList.toggle('active', it.dataset.code === code);
    });
    if (!code) {
      state.img = null;
      return rebuild();
    }
    return loadImg("/assets/emoji/noto/" + code + ".svg").then(function(i){
      if (state.code !== code) {
        return;
      }
      state.img = i;
      return rebuild();
    });
  };
  setFile = function(file){
    var url;
    if (!file || !/^image\//.test(file.type)) {
      return;
    }
    url = URL.createObjectURL(file);
    return loadImg(url).then(function(i){
      state.code = null;
      state.img = i;
      $$('.em-pick button').map(function(it){
        return it.classList.remove('active');
      });
      return rebuild();
    });
  };
  $$('.em-pick button').map(function(b){
    return b.addEventListener('click', function(){
      return setCode(b.dataset.code);
    });
  });
  $('.em-upload input').addEventListener('change', function(){
    setFile(this.files[0]);
    return this.value = '';
  });
  document.addEventListener('dragover', function(e){
    return e.preventDefault();
  });
  document.addEventListener('drop', function(e){
    var ref$, ref1$;
    e.preventDefault();
    return setFile((ref$ = e.dataTransfer) != null ? (ref1$ = ref$.files) != null ? ref1$[0] : void 8 : void 8);
  });
  document.addEventListener('paste', function(e){
    var f, ref$;
    f = Array.from(((ref$ = e.clipboardData) != null ? ref$.files : void 8) || []).find(function(it){
      return /^image\//.test(it.type);
    });
    if (f) {
      e.preventDefault();
      return setFile(f);
    }
  });
  textTimer = null;
  $('.em-text').addEventListener('input', function(){
    state.text = this.value;
    rebuild();
    clearTimeout(textTimer);
    return textTimer = setTimeout(syncFonts, 250);
  });
  $$('[data-opt]').map(function(n){
    return n.addEventListener(n.type === 'color' ? 'input' : 'change', function(){
      var k;
      k = n.dataset.opt;
      state[k] = k === 'size' || k === 'speed'
        ? +n.value
        : n.value;
      if (k === 'bg') {
        $('[data-opt=bgc]').classList.toggle('d-none', n.value !== 'custom');
      }
      return rebuild();
    });
  });
  fbox = $('.em-fonts');
  FONTS.map(function(f){
    var b;
    b = document.createElement('button');
    b.type = 'button';
    b.textContent = f.d || f.n;
    b.classList.toggle('active', f === state.font);
    b.addEventListener('click', function(){
      state.font = f;
      $$('button', fbox).map(function(it){
        return it.classList.toggle('active', it === b);
      });
      return syncFonts();
    });
    fbox.append(b);
    return loadFont(f, f.d || f.n).then(function(css){
      return b.style.fontFamily = "\"" + css + "\", sans-serif";
    });
  });
  setPlat = function(k){
    var p;
    state.plat = k;
    p = PLATFORMS[k];
    $$('.em-plat button').map(function(it){
      return it.classList.toggle('active', it.dataset.plat === k);
    });
    $('.em-custom').classList.toggle('d-none', k !== 'custom');
    $('.em-plat-note').textContent = p.note;
    if (p.matte) {
      state.matte = p.matte;
      return $('[data-opt=matte]').value = p.matte;
    }
  };
  $$('.em-plat button').map(function(b){
    return b.addEventListener('click', function(){
      return setPlat(b.dataset.plat);
    });
  });
  $('.em-gif').addEventListener('click', exportGif);
  $('.em-png').addEventListener('click', exportPng);
  buildMotions();
  setPlat('slack');
  setCode(state.code);
  syncFonts();
  return requestAnimationFrame(tick);
})();