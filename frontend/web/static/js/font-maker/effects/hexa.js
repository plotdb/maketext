(function(){
  var L, coverage, cutOf, poly, S3;
  L = fontMaker.lib;
  coverage = L.coverage, cutOf = L.cutOf, poly = L.poly;
  S3 = Math.sqrt(3);
  return fontMaker.register({
    key: 'hexa',
    version: 1,
    slug: 'honeycomb',
    name: 'Honeycomb',
    zh: '蜂巢格',
    font: {
      name: 'Bungee',
      weight: '400'
    },
    desc: 'Builds every letter from hexagon cells packed like a honeycomb, with thin gaps between the cells.',
    features: ['Letters are made of hexagons in a honeycomb pattern, a techy, sci-fi or bee-themed look for games, logos and posters.', 'Grid sets how many rows of hexagons fit in the height of a letter.', 'Gap sets the width of the lines between the cells, from a tight honeycomb to scattered tiles.', 'Threshold decides how much of a cell must be inside the letter before the hexagon is drawn.'],
    how: 'Every glyph is rasterized onto a fine square grid. Hexagon centers are laid out in rows, every other row shifted by half a cell. Each hexagon measures how much of its area is covered by the letter and is drawn, shrunk by the gap, when that coverage passes the threshold.',
    samples: [
      {
        font: 'Bungee',
        weight: '400',
        text: 'HONEY',
        caption: 'Bungee, default settings'
      }, {
        font: 'Russo One',
        weight: '400',
        text: 'Hexa',
        params: {
          grid: 20,
          gap: 6
        },
        caption: 'Russo One, fine cells with thin gaps'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '蜂巢',
        params: {
          grid: 18
        },
        caption: 'jf Open Huninn, grid 18'
      }
    ],
    params: {
      grid: {
        name: 'Grid',
        min: 6,
        max: 30,
        step: 1,
        value: 14,
        adapt: -0.5
      },
      gap: {
        name: 'Gap',
        min: 0,
        max: 40,
        step: 1,
        value: 10,
        unit: '‰',
        adapt: 0.5
      },
      cut: {
        name: 'Threshold',
        min: 10,
        max: 90,
        step: 1,
        value: 40,
        unit: '%'
      }
    },
    run: function(cmds, arg$){
      var upm, p, R, f, cells, K, m, i$, len$, ref$, c, r, v, c0, c1, r0, r1, ap, cov, list, to$, j, y, o, j$, to1$, i, x, th, out, pts;
      upm = arg$.upm, p = arg$.p;
      R = upm / p.grid / 1.5;
      f = R / 2;
      cells = coverage(cmds, f);
      if (!cells.length) {
        return [];
      }
      K = function(c, r){
        return (c + 4096) * 8192 + r + 4096;
      };
      m = new Map;
      for (i$ = 0, len$ = cells.length; i$ < len$; ++i$) {
        ref$ = cells[i$], c = ref$[0], r = ref$[1], v = ref$[2];
        m.set(K(c, r), v);
      }
      ref$ = [Infinity, -Infinity, Infinity, -Infinity], c0 = ref$[0], c1 = ref$[1], r0 = ref$[2], r1 = ref$[3];
      for (i$ = 0, len$ = cells.length; i$ < len$; ++i$) {
        ref$ = cells[i$], c = ref$[0], r = ref$[1];
        c0 = Math.min(c0, c);
        c1 = Math.max(c1, c);
        r0 = Math.min(r0, r);
        r1 = Math.max(r1, r);
      }
      ap = R * S3 / 2;
      cov = function(x, y){
        var ref$, sum, n, i$, to$, c, j$, to1$, r, dx, dy;
        ref$ = [0, 0], sum = ref$[0], n = ref$[1];
        for (i$ = Math.floor((x - ap) / f), to$ = Math.floor((x + ap) / f); i$ <= to$; ++i$) {
          c = i$;
          for (j$ = Math.floor((y - ap) / f), to1$ = Math.floor((y + ap) / f); j$ <= to1$; ++j$) {
            r = j$;
            ref$ = [(c + 0.5) * f - x, (r + 0.5) * f - y], dx = ref$[0], dy = ref$[1];
            if (dx * dx + dy * dy > ap * ap) {
              continue;
            }
            sum += m.get(K(c, r)) || 0;
            n++;
          }
        }
        if (n) {
          return sum / n;
        } else {
          return 0;
        }
      };
      list = [];
      for (i$ = Math.floor(r0 * f / (1.5 * R)) - 1, to$ = Math.ceil((r1 + 1) * f / (1.5 * R)) + 1; i$ <= to$; ++i$) {
        j = i$;
        y = j * 1.5 * R;
        o = j & 1 ? S3 * R / 2 : 0;
        for (j$ = Math.floor((c0 * f - o) / (S3 * R)) - 1, to1$ = Math.ceil(((c1 + 1) * f - o) / (S3 * R)) + 1; j$ <= to1$; ++j$) {
          i = j$;
          x = i * S3 * R + o;
          if ((v = cov(x, y)) > 0) {
            list.push([x, y, v]);
          }
        }
      }
      th = cutOf(list, p.cut / 100);
      r = Math.max(R * 0.15, R - upm * p.gap / 1000 / S3);
      out = [];
      for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
        ref$ = list[i$], x = ref$[0], y = ref$[1], v = ref$[2];
        if (v >= th) {
          pts = [0, 1, 2, 3, 4, 5].map(fn$);
          out.push.apply(out, poly(pts));
        }
      }
      return out;
      function fn$(k){
        var a;
        a = -Math.PI / 2 - k * Math.PI / 3;
        return [x + r * Math.cos(a), y + r * Math.sin(a)];
      }
    }
  });
})();