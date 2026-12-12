(function(){
  var L, coverage, cutOf, rand, poly, inset, cw;
  L = fontMaker.lib;
  coverage = L.coverage, cutOf = L.cutOf, rand = L.rand, poly = L.poly;
  inset = function(pts, d){
    var a, b, c, la, lb, lc, s, ix, iy, ar, r, k;
    a = pts[0], b = pts[1], c = pts[2];
    la = Math.hypot(b[0] - c[0], b[1] - c[1]);
    lb = Math.hypot(a[0] - c[0], a[1] - c[1]);
    lc = Math.hypot(a[0] - b[0], a[1] - b[1]);
    s = la + lb + lc;
    ix = (la * a[0] + lb * b[0] + lc * c[0]) / s;
    iy = (la * a[1] + lb * b[1] + lc * c[1]) / s;
    ar = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
    r = 2 * ar / s;
    k = Math.max(0, (r - d) / r);
    if (k < 0.05) {
      return null;
    }
    return pts.map(function(it){
      return [ix + (it[0] - ix) * k, iy + (it[1] - iy) * k];
    });
  };
  cw = function(pts){
    var a, b, c;
    a = pts[0], b = pts[1], c = pts[2];
    if ((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]) > 0) {
      return [a, c, b];
    } else {
      return pts;
    }
  };
  return fontMaker.register({
    key: 'mosaic',
    version: 1,
    slug: 'triangle-mosaic',
    name: 'Triangle Mosaic',
    zh: '三角馬賽克',
    font: {
      name: 'Russo One',
      weight: '400'
    },
    desc: 'Builds every letter from small triangles with thin gaps, a low-poly mosaic look.',
    features: ['Letters are made of triangular tiles, a faceted low-poly look for tech, gaming and modern geometric designs.', 'Grid sets how many cells fit in the height of a letter; every cell is split into two triangles.', 'Gap sets the width of the lines between the triangles, from a solid faceted letter to loose shards.', 'The diagonal of each cell is picked at random, but seeded by the character, so the same letter always comes out the same.'],
    how: 'Every glyph is rasterized onto a square grid at twice the resolution of the cells. Each cell is split along one of its diagonals, chosen at random, into two triangles. A triangle is kept when the letter covers enough of it, measured from the four quarter-cells, and is shrunk toward its center by half the gap.',
    samples: [
      {
        font: 'Russo One',
        weight: '400',
        text: 'Mosaic',
        caption: 'Russo One, default settings'
      }, {
        font: 'Black Ops One',
        weight: '400',
        text: 'POLY',
        params: {
          grid: 20,
          gap: 8
        },
        caption: 'Black Ops One, fine triangles with thin gaps'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '馬賽克',
        params: {
          grid: 20
        },
        caption: 'jf Open Huninn, grid 20'
      }
    ],
    params: {
      grid: {
        name: 'Grid',
        min: 6,
        max: 32,
        step: 1,
        value: 12,
        adapt: -0.5
      },
      gap: {
        name: 'Gap',
        min: 0,
        max: 40,
        step: 1,
        value: 12,
        unit: '‰',
        adapt: 0.5
      },
      cut: {
        name: 'Threshold',
        min: 10,
        max: 90,
        step: 1,
        value: 45,
        unit: '%'
      }
    },
    run: function(cmds, arg$){
      var upm, code, p, cell, h, fine, K, m, keys, i$, len$, ref$, c, r, v, q, d, tris, list, th, out, pts, t;
      upm = arg$.upm, code = arg$.code, p = arg$.p;
      cell = upm / p.grid;
      h = cell / 2;
      fine = coverage(cmds, h);
      if (!fine.length) {
        return [];
      }
      K = function(c, r){
        return (c + 4096) * 8192 + r + 4096;
      };
      m = new Map;
      keys = new Set;
      for (i$ = 0, len$ = fine.length; i$ < len$; ++i$) {
        ref$ = fine[i$], c = ref$[0], r = ref$[1], v = ref$[2];
        m.set(K(c, r), v);
        keys.add(K(Math.floor(c / 2), Math.floor(r / 2)));
      }
      q = function(c, r){
        return m.get(K(c, r)) || 0;
      };
      d = upm * p.gap / 1000 / 2;
      tris = [];
      keys.forEach(function(k){
        var ref$, c, r, bl, br, tl, tr, x0, y0, x1, y1, rnd;
        ref$ = [Math.floor(k / 8192) - 4096, k % 8192 - 4096], c = ref$[0], r = ref$[1];
        ref$ = [q(2 * c, 2 * r), q(2 * c + 1, 2 * r), q(2 * c, 2 * r + 1), q(2 * c + 1, 2 * r + 1)], bl = ref$[0], br = ref$[1], tl = ref$[2], tr = ref$[3];
        ref$ = [c * cell, r * cell, (c + 1) * cell, (r + 1) * cell], x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
        rnd = rand(code * 131 + (c + 50) * 977 + (r + 50) * 7919);
        rnd();
        if (rnd() < 0.5) {
          tris.push([[[x0, y0], [x1, y1], [x1, y0]], br + (tr + bl) / 2]);
          return tris.push([[[x0, y0], [x0, y1], [x1, y1]], tl + (tr + bl) / 2]);
        } else {
          tris.push([[[x0, y0], [x0, y1], [x1, y0]], bl + (tl + br) / 2]);
          return tris.push([[[x1, y0], [x0, y1], [x1, y1]], tr + (tl + br) / 2]);
        }
      });
      list = tris.map(function(it){
        return [0, 0, it[1] / 2];
      });
      th = cutOf(list, p.cut / 100);
      out = [];
      for (i$ = 0, len$ = tris.length; i$ < len$; ++i$) {
        ref$ = tris[i$], pts = ref$[0], v = ref$[1];
        if (v / 2 >= th) {
          if (t = inset(cw(pts), d)) {
            out.push.apply(out, poly(t));
          }
        }
      }
      return out;
    }
  });
})();