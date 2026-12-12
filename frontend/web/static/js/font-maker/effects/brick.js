(function(){
  var L, toPolys, clipHalf, area, toCmds;
  L = fontMaker.lib;
  toPolys = L.toPolys, clipHalf = L.clipHalf, area = L.area;
  toCmds = function(q){
    return [{
      type: 'M',
      x: q[0][0],
      y: q[0][1]
    }].concat(q.slice(1).map(function(it){
      return {
        type: 'L',
        x: it[0],
        y: it[1]
      };
    }), [{
      type: 'Z'
    }]);
  };
  return fontMaker.register({
    key: 'brick',
    version: 1,
    slug: 'brick-wall',
    name: 'Brick Wall',
    zh: '磚牆',
    font: {
      name: 'Alfa Slab One',
      weight: '400'
    },
    desc: 'Cuts every letter into rows of bricks with mortar lines between them, as if the letters were built from a brick wall.',
    features: ['Letters are cut into bricks laid in running bond, every other row shifted by half a brick, like a real wall.', 'Brick height and Brick length set the size of the bricks.', 'Mortar sets the width of the gaps between the bricks.', 'The bricks are laid on one wall shared by all letters, so the rows line up across a whole word.'],
    how: 'The outline of each glyph is turned into polygons and cut into horizontal rows. Each row is cut again into bricks, with every other row shifted by half a brick length. The mortar gap is left out on every side of a brick, and tiny slivers at the edges of the letter are dropped.',
    samples: [
      {
        font: 'Alfa Slab One',
        weight: '400',
        text: 'Brick',
        caption: 'Alfa Slab One, default settings'
      }, {
        font: 'Anton',
        weight: '400',
        text: 'WALL',
        params: {
          height: 50,
          length: 140,
          gap: 12
        },
        caption: 'Anton, small bricks'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '磚牆',
        params: {
          height: 60,
          length: 150
        },
        caption: 'jf Open Huninn, bricks 60‰ tall'
      }
    ],
    params: {
      height: {
        name: 'Brick height',
        min: 30,
        max: 200,
        step: 1,
        value: 80,
        unit: '‰',
        adapt: 0.5
      },
      length: {
        name: 'Brick length',
        min: 60,
        max: 400,
        step: 1,
        value: 200,
        unit: '‰',
        adapt: 0.5
      },
      gap: {
        name: 'Mortar',
        min: 4,
        max: 60,
        step: 1,
        value: 16,
        unit: '‰',
        adapt: 1
      },
      min: {
        name: 'Drop slivers',
        min: 0,
        max: 50,
        step: 1,
        value: 20,
        unit: '%'
      }
    },
    run: function(cmds, arg$){
      var upm, p, bh, bl, g, polys, ref$, yLo, yHi, xLo, xHi, i$, len$, q, j$, len1$, x, y, full, out, to$, j, ya, yb, row, o, to1$, i, xa, xb, parts, k$, s;
      upm = arg$.upm, p = arg$.p;
      bh = upm * p.height / 1000;
      bl = upm * p.length / 1000;
      g = Math.min(upm * p.gap / 1000, bh * 0.6) / 2;
      polys = toPolys(cmds, upm / 150);
      if (!polys.length) {
        return [];
      }
      ref$ = [Infinity, -Infinity, Infinity, -Infinity], yLo = ref$[0], yHi = ref$[1], xLo = ref$[2], xHi = ref$[3];
      for (i$ = 0, len$ = polys.length; i$ < len$; ++i$) {
        q = polys[i$];
        for (j$ = 0, len1$ = q.length; j$ < len1$; ++j$) {
          ref$ = q[j$], x = ref$[0], y = ref$[1];
          xLo = Math.min(xLo, x);
          xHi = Math.max(xHi, x);
          yLo = Math.min(yLo, y);
          yHi = Math.max(yHi, y);
        }
      }
      full = (bh - 2 * g) * (bh - 2 * g);
      out = [];
      for (i$ = Math.floor(yLo / bh), to$ = Math.floor(yHi / bh); i$ <= to$; ++i$) {
        j = i$;
        ref$ = [j * bh + g, (j + 1) * bh - g], ya = ref$[0], yb = ref$[1];
        row = [];
        for (j$ = 0, len$ = polys.length; j$ < len$; ++j$) {
          q = polys[j$];
          q = clipHalf(q, fn$);
          q = clipHalf(q, fn1$);
          if (q.length > 2) {
            row.push(q);
          }
        }
        if (!row.length) {
          continue;
        }
        o = j & 1 ? bl / 2 : 0;
        for (j$ = Math.floor((xLo - o) / bl), to1$ = Math.floor((xHi - o) / bl); j$ <= to1$; ++j$) {
          i = j$;
          ref$ = [i * bl + o + g, (i + 1) * bl + o - g], xa = ref$[0], xb = ref$[1];
          parts = [];
          for (k$ = 0, len$ = row.length; k$ < len$; ++k$) {
            q = row[k$];
            q = clipHalf(q, fn2$);
            q = clipHalf(q, fn3$);
            if (q.length > 2) {
              parts.push(q);
            }
          }
          if (!parts.length) {
            continue;
          }
          s = Math.abs(parts.reduce(fn4$, 0));
          if (s < full * p.min / 100) {
            continue;
          }
          for (k$ = 0, len$ = parts.length; k$ < len$; ++k$) {
            q = parts[k$];
            out.push.apply(out, toCmds(q));
          }
        }
      }
      return out;
      function fn$(it){
        return it[1] - ya;
      }
      function fn1$(it){
        return yb - it[1];
      }
      function fn2$(it){
        return it[0] - xa;
      }
      function fn3$(it){
        return xb - it[0];
      }
      function fn4$(a, q){
        return a + area(q);
      }
    }
  });
})();