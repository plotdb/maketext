(function(){
  var stats, L, area, clean, coverage, dilate, erode, inside, toPolys, strokeW, lost, safe, topo;
  stats = fontMaker.stats, L = fontMaker.lib;
  area = L.area, clean = L.clean, coverage = L.coverage, dilate = L.dilate, erode = L.erode, inside = L.inside, toPolys = L.toPolys;
  strokeW = function(cmds, step){
    var polys, ref$, a, per, i$, len$, i, p, depth, j$, len1$, k, q;
    polys = toPolys(cmds, step);
    ref$ = [0, 0], a = ref$[0], per = ref$[1];
    for (i$ = 0, len$ = polys.length; i$ < len$; ++i$) {
      i = i$;
      p = polys[i$];
      depth = polys.filter(fn$).length;
      a += (depth % 2 ? -1 : 1) * Math.abs(area(p));
      for (j$ = 0, len1$ = p.length; j$ < len1$; ++j$) {
        k = j$;
        q = p[j$];
        per += Math.hypot(p[(k + 1) % p.length][0] - q[0], p[(k + 1) % p.length][1] - q[1]);
      }
    }
    if (per > 0) {
      return 2 * a / per;
    } else {
      return 0;
    }
    function fn$(q, j){
      return j !== i && inside(p[0][0], p[0][1], q);
    }
  };
  lost = function(src, res, reach, cell){
    var a, b, i$, ref$, len$, ref1$, c, r, v, n, miss, ink, ok, j$, to$, i, k$, to1$, j;
    a = coverage(src, cell);
    b = {};
    for (i$ = 0, len$ = (ref$ = coverage(res, cell)).length; i$ < len$; ++i$) {
      ref1$ = ref$[i$], c = ref1$[0], r = ref1$[1], v = ref1$[2];
      if (v > 0.3) {
        b[c + "," + r] = 1;
      }
    }
    n = Math.ceil(reach / cell);
    ref$ = [0, 0], miss = ref$[0], ink = ref$[1];
    for (i$ = 0, len$ = a.length; i$ < len$; ++i$) {
      ref$ = a[i$], c = ref$[0], r = ref$[1], v = ref$[2];
      if (v > 0.6) {
        ink++;
        ok = false;
        for (j$ = c - n, to$ = c + n; j$ <= to$; ++j$) {
          i = j$;
          for (k$ = r - n, to1$ = r + n; k$ <= to1$; ++k$) {
            j = k$;
            if (b[i + "," + j] && Math.pow(i - c, 2) + Math.pow(j - r, 2) <= n * n) {
              ok = true;
              break;
            }
          }
          if (ok) {
            break;
          }
        }
        if (!ok) {
          miss++;
        }
      }
    }
    return miss > Math.max(3, ink * 0.01);
  };
  safe = function(f){
    var f0, r;
    f0 = stats.fallback;
    r = f();
    if (stats.fallback > f0) {
      return null;
    } else {
      return r;
    }
  };
  topo = function(cmds, upm){
    var polys, r, i$, len$, i, p, depth;
    polys = toPolys(cmds, upm / 50).filter(function(it){
      return Math.abs(area(it)) > Math.pow(upm * 0.004, 2);
    });
    r = [0, 0];
    for (i$ = 0, len$ = polys.length; i$ < len$; ++i$) {
      i = i$;
      p = polys[i$];
      depth = polys.filter(fn$).length;
      r[depth % 2]++;
    }
    return r;
    function fn$(q, j){
      return j !== i && inside(p[0][0], p[0][1], q);
    }
  };
  return fontMaker.register({
    key: 'slim',
    version: 1,
    needs: ['paper'],
    slug: 'skinny',
    name: 'Skinny',
    zh: '瘦身細字',
    font: {
      name: 'Titan One',
      weight: '400'
    },
    desc: 'Makes every letter thinner by shaving the same amount off each side of the strokes, optionally with rounded stroke ends.',
    features: ['Turns a heavy font into a lighter version of itself, keeping the letter shapes, size and spacing.', 'Thinning sets how much is shaved off each side of every stroke.', 'Round ends softens stroke ends and corners, for a light, rounded monoline feel.', 'Thin parts are never shaved away: if a letter would lose a stroke, it is thinned less, so every letter stays readable.'],
    how: 'The outline is stroked with a line twice the thinning amount ( PathKit ) and the stroke is subtracted from the letter with a path boolean ( paper.js ), moving every edge inward. For round ends, the letter is shrunk a little more and grown back with a round stroke. The program then checks the result against the original letter on a fine grid: if part of a stroke went missing, it tries again with less thinning.',
    samples: [
      {
        font: 'Titan One',
        weight: '400',
        text: 'Skinny',
        caption: 'Titan One, default settings'
      }, {
        font: 'Anton',
        weight: '400',
        text: 'LIGHT',
        params: {
          thin: 30,
          round: 20
        },
        caption: 'Anton, thinner with round ends'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '瘦身字',
        params: {
          thin: 15
        },
        caption: 'jf Open Huninn, thinning 15‰'
      }
    ],
    params: {
      thin: {
        name: 'Thinning',
        min: 2,
        max: 80,
        step: 1,
        value: 40,
        unit: '‰',
        adapt: 1
      },
      round: {
        name: 'Round ends',
        min: 0,
        max: 60,
        step: 1,
        value: 0,
        unit: '‰',
        adapt: 1
      }
    },
    run: function(cmds, arg$){
      var upm, p, c, cell, ref$, t, r, w, k, t0, i$, i, e, o;
      upm = arg$.upm, p = arg$.p;
      c = clean(cmds);
      if (!c.length) {
        return c;
      }
      cell = upm / 100;
      ref$ = [upm * p.thin / 1000, upm * p.round / 1000], t = ref$[0], r = ref$[1];
      w = strokeW(c, upm / 100);
      k = Math.min(1, Math.max(0, Math.min(0.38 * w, (w - upm * 0.012) / 2)) / (t + r));
      if (k <= 0) {
        return c;
      }
      ref$ = [t * k, r * k], t = ref$[0], r = ref$[1];
      t0 = topo(c, upm) + '';
      for (i$ = 0; i$ < 5; ++i$) {
        i = i$;
        e = safe(fn$);
        if (e && e.length) {
          o = r > 0 ? safe(fn1$) : e;
          if (o && o.length && topo(o, upm) + '' === t0 && !lost(c, o, 1.5 * (t + r) + 1.5 * cell, cell)) {
            return o;
          }
        }
        ref$ = [t * 0.6, r * 0.6], t = ref$[0], r = ref$[1];
      }
      return c;
      function fn$(){
        return erode(c, t + r);
      }
      function fn1$(){
        return dilate(e, r);
      }
    }
  });
})();