(function(){
  var L, bbox, clipBand, toPolys;
  L = fontMaker.lib;
  bbox = L.bbox, clipBand = L.clipBand, toPolys = L.toPolys;
  return fontMaker.register({
    key: 'stencil',
    version: 1,
    slug: 'stencil-cut',
    name: 'Stencil Cut',
    zh: '噴漆鏤空',
    font: {
      name: 'Anton',
      weight: '400'
    },
    desc: 'Cuts thin vertical gaps through every letter, like letters sprayed through a stencil on a crate.',
    features: ['Each letter is split by thin vertical gaps, the look of military crates, shipping labels and spray-painted signs.', 'Bridge sets how wide the gaps are.', 'Spacing sets the distance between gaps, so narrow letters get one gap and wide letters get more.', 'The gaps are centered on each letter, so every letter keeps a balanced shape.'],
    how: 'The outline of each glyph is turned into polygons and clipped into vertical bands. The gaps are placed at regular spacing, centered on the middle of the letter, and only the parts between the gaps are kept.',
    samples: [
      {
        font: 'Anton',
        weight: '400',
        text: 'STENCIL',
        caption: 'Anton, default settings'
      }, {
        font: 'Archivo Black',
        weight: '400',
        text: 'Cargo',
        params: {
          bridge: 40,
          spacing: 200
        },
        caption: 'Archivo Black, more and wider gaps'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '鏤空',
        params: {
          bridge: 25,
          spacing: 260
        },
        caption: 'jf Open Huninn'
      }
    ],
    params: {
      bridge: {
        name: 'Bridge',
        min: 5,
        max: 80,
        step: 1,
        value: 40,
        unit: '‰',
        adapt: 1
      },
      spacing: {
        name: 'Spacing',
        min: 100,
        max: 600,
        step: 10,
        value: 320,
        unit: '‰'
      }
    },
    run: function(cmds, arg$){
      var upm, p, ref$, x0, y0, x1, y1, w, s, cx, xs, k, i$, i, polys, edges, out, to$;
      upm = arg$.upm, p = arg$.p;
      ref$ = bbox(cmds), x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
      if (!isFinite(x0)) {
        return [];
      }
      w = upm * p.bridge / 1000;
      s = upm * p.spacing / 1000;
      cx = (x0 + x1) / 2;
      xs = [];
      k = Math.floor((cx - x0) / s);
      for (i$ = -k; i$ <= k; ++i$) {
        i = i$;
        xs.push(cx + i * s);
      }
      xs = xs.filter(function(it){
        return it - w / 2 > x0 + w && it + w / 2 < x1 - w;
      });
      if (!xs.length) {
        return cmds;
      }
      polys = toPolys(cmds, upm / 150);
      edges = [x0 - upm].concat(xs.flatMap(function(it){
        return [it - w / 2, it + w / 2];
      }), [x1 + upm]);
      out = [];
      for (i$ = 0, to$ = edges.length; i$ < to$; i$ += 2) {
        i = i$;
        out.push.apply(out, clipBand(polys, [1, 0], edges[i], edges[i + 1]));
      }
      return out;
    }
  });
})();