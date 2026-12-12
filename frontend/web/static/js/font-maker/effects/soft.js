(function(){
  var stats, L, area, clean, coverage, dilate, erode, inside, toPolys, strokeW, lost, safe, count, topo;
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
  count = function(cmds){
    return cmds.filter(function(it){
      return it.type === 'M';
    }).length;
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
    key: 'soft',
    version: 1,
    needs: ['paper'],
    slug: 'soft-round',
    name: 'Soft Round',
    zh: '圓角軟糖',
    font: {
      name: 'Archivo Black',
      weight: '400'
    },
    desc: 'Rounds off every corner of every letter for a soft, friendly look, while keeping the weight of the strokes.',
    features: ['Sharp corners, serifs and stroke ends turn round, like soft candy or rounded signage lettering.', 'Outer corners sets how round the corners sticking out of the letter become.', 'Inner corners rounds the corners pointing into the letter too, filling the sharp joints where strokes meet.', 'Stroke weight stays the same, so the font keeps its spacing and readability; corners on thin strokes round as much as the stroke allows.'],
    how: 'For outer corners, the letter is first shrunk and then grown back by the same radius ( morphological opening ): growing with a round stroke turns every corner into an arc. For inner corners the order is reversed ( closing ). Each step is a stroke along the outline ( PathKit ) merged with or subtracted from the letter by a path boolean ( paper.js ). If shrinking would remove thin parts of a letter, the radius is reduced for that letter.',
    samples: [
      {
        font: 'Archivo Black',
        weight: '400',
        text: 'SOFT',
        caption: 'Archivo Black, default settings'
      }, {
        font: 'Playfair Display',
        weight: '700',
        text: 'Candy',
        params: {
          outer: 15,
          inner: 20
        },
        caption: 'Playfair Display Bold, serifs rounded'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '圓角軟糖',
        params: {
          outer: 20,
          inner: 15
        },
        caption: 'jf Open Huninn, rounder'
      }
    ],
    params: {
      outer: {
        name: 'Outer corners',
        min: 0,
        max: 80,
        step: 1,
        value: 50,
        unit: '‰',
        adapt: 1
      },
      inner: {
        name: 'Inner corners',
        min: 0,
        max: 80,
        step: 1,
        value: 25,
        unit: '‰',
        adapt: 1
      }
    },
    run: function(cmds, arg$){
      var upm, p, c, cell, out, r, t0, e, o, ri, n0, d;
      upm = arg$.upm, p = arg$.p;
      c = clean(cmds);
      if (!c.length) {
        return c;
      }
      cell = upm / 100;
      out = c;
      r = Math.min(upm * p.outer / 1000, 0.4 * strokeW(c, upm / 100));
      t0 = topo(c, upm) + '';
      while (r >= upm / 100) {
        e = safe(fn$);
        if (e && e.length && (o = safe(fn1$)) && o.length && topo(o, upm) + '' === t0 && !lost(c, o, 0.6 * r + 1.5 * cell, cell)) {
          out = o;
          break;
        }
        r = r / 2;
      }
      ri = upm * p.inner / 1000;
      n0 = count(out);
      while (ri >= upm / 100) {
        d = safe(fn2$);
        if (d && (e = safe(fn3$)) && e.length && count(e) >= n0) {
          out = e;
          break;
        }
        ri = ri / 2;
      }
      return out;
      function fn$(){
        return erode(c, r);
      }
      function fn1$(){
        return dilate(e, r);
      }
      function fn2$(){
        return dilate(out, ri);
      }
      function fn3$(){
        return erode(d, ri);
      }
    }
  });
})();