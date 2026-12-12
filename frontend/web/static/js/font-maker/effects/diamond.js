(function(){
  var L, coverage, cutOf, poly;
  L = fontMaker.lib;
  coverage = L.coverage, cutOf = L.cutOf, poly = L.poly;
  return fontMaker.register({
    key: 'diamond',
    version: 1,
    slug: 'diamond-tiles',
    name: 'Diamond Tiles',
    zh: '菱格磁磚',
    font: {
      name: 'Paytone One',
      weight: '400'
    },
    desc: 'Builds every letter from small diamond tiles, like a harlequin pattern or a tiled floor.',
    features: ['Letters are made of rotated squares on a grid, a crisp geometric look for posters, fashion and Art Deco themes.', 'Grid sets how many diamonds fit in the height of a letter.', 'Tile size sets how big each diamond is: at 100% the tiles fit edge to edge, below that thin gaps open between them.', 'Threshold decides how much of a diamond must be inside the letter before it is drawn.'],
    how: 'Every glyph is rasterized onto a fine square grid. The diamonds sit on a lattice turned 45 degrees, so at full size they tile the plane edge to edge. Each diamond measures how much of it is covered by the letter and is drawn when that passes the threshold.',
    samples: [
      {
        font: 'Paytone One',
        weight: '400',
        text: 'Diamond',
        caption: 'Paytone One, default settings'
      }, {
        font: 'Abril Fatface',
        weight: '400',
        text: 'Deco',
        params: {
          grid: 22,
          size: 100
        },
        caption: 'Abril Fatface, small diamonds fitted edge to edge'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '菱格',
        params: {
          grid: 20
        },
        caption: 'jf Open Huninn, grid 20'
      }
    ],
    params: {
      grid: {
        name: 'Grid',
        min: 8,
        max: 40,
        step: 1,
        value: 12,
        adapt: -0.5
      },
      size: {
        name: 'Tile size',
        min: 40,
        max: 130,
        step: 1,
        value: 84,
        unit: '%'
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
      var upm, p, f, cells, K, m, i$, len$, ref$, c, r, v, q, list, seen, j$, len1$, ref1$, i, j, k, th, w, out, x, y;
      upm = arg$.upm, p = arg$.p;
      f = upm / p.grid / 2;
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
      q = function(c, r){
        return m.get(K(c, r)) || 0;
      };
      list = [];
      seen = new Set;
      for (i$ = 0, len$ = cells.length; i$ < len$; ++i$) {
        ref$ = cells[i$], c = ref$[0], r = ref$[1];
        for (j$ = 0, len1$ = (ref$ = [[c, r], [c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]]).length; j$ < len1$; ++j$) {
          ref1$ = ref$[j$], i = ref1$[0], j = ref1$[1];
          if ((i + j & 1) === 0) {
            k = K(i, j);
            if (seen.has(k)) {
              continue;
            }
            seen.add(k);
            list.push([i, j, q(i, j) / 2 + (q(i + 1, j) + q(i - 1, j) + q(i, j + 1) + q(i, j - 1)) / 8]);
          }
        }
      }
      th = cutOf(list, p.cut / 100);
      w = f * p.size / 100;
      out = [];
      for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
        ref$ = list[i$], i = ref$[0], j = ref$[1], v = ref$[2];
        if (v >= th) {
          ref$ = [(i + 0.5) * f, (j + 0.5) * f], x = ref$[0], y = ref$[1];
          out.push.apply(out, poly([[x, y - w], [x - w, y], [x, y + w], [x + w, y]]));
        }
      }
      return out;
    }
  });
})();