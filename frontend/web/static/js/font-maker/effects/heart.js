(function(){
  var L, coverage, cutOf, rand, HEART, heart;
  L = fontMaker.lib;
  coverage = L.coverage, cutOf = L.cutOf, rand = L.rand;
  HEART = [[[-0.5, -0.5], [-1, -0.1], [-1, 0.35]], [[-1, 0.75], [-0.75, 0.95], [-0.5, 0.95]], [[-0.25, 0.95], [0, 0.8], [0, 0.58]], [[0, 0.8], [0.25, 0.95], [0.5, 0.95]], [[0.75, 0.95], [1, 0.75], [1, 0.35]], [[1, -0.1], [0.5, -0.5], [0, -0.95]]];
  heart = function(x, y, r, rot){
    var ref$, cs, sn, tx, ty, out, i$, len$, ref1$, a, b, c;
    rot == null && (rot = 0);
    ref$ = [Math.cos(rot) * r, Math.sin(rot) * r], cs = ref$[0], sn = ref$[1];
    tx = function(p){
      return x + p[0] * cs - p[1] * sn;
    };
    ty = function(p){
      return y + p[0] * sn + p[1] * cs;
    };
    out = [{
      type: 'M',
      x: tx([0, -0.95]),
      y: ty([0, -0.95])
    }];
    for (i$ = 0, len$ = (ref$ = HEART).length; i$ < len$; ++i$) {
      ref1$ = ref$[i$], a = ref1$[0], b = ref1$[1], c = ref1$[2];
      out.push({
        type: 'C',
        x1: tx(a),
        y1: ty(a),
        x2: tx(b),
        y2: ty(b),
        x: tx(c),
        y: ty(c)
      });
    }
    out.push({
      type: 'Z'
    });
    return out;
  };
  return fontMaker.register({
    key: 'heart',
    version: 1,
    slug: 'heart-sprinkle',
    name: 'Heart Sprinkle',
    zh: '愛心點點',
    font: {
      name: 'Chewy',
      weight: '400'
    },
    desc: 'Builds every letter from little hearts, a sweet look for love notes, Valentine cards and wedding invitations.',
    features: ['Letters are made of small hearts on a grid, cute and romantic for Valentine posts, love letters and baby showers.', 'Grid sets how many hearts fit in the height of a letter.', 'Heart size sets how big each heart is; above 100% neighboring hearts overlap and the letters look fuller.', 'Tilt turns each heart by a small random angle, from neat rows to a playful hand-sprinkled look.'],
    how: 'Every glyph is rasterized onto a square grid. Each cell covered by the letter gets a heart drawn with smooth curves. The tilt of each heart is random but seeded by the character and the cell position, so the same letter always comes out the same.',
    samples: [
      {
        font: 'Chewy',
        weight: '400',
        text: 'Love',
        caption: 'Chewy, default settings'
      }, {
        font: 'Lobster',
        weight: '400',
        text: 'Sweet',
        params: {
          grid: 22,
          size: 110,
          tilt: 0
        },
        caption: 'Lobster, neat rows of small hearts'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '愛你',
        params: {
          grid: 18
        },
        caption: 'jf Open Huninn, grid 18'
      }
    ],
    params: {
      grid: {
        name: 'Grid',
        min: 8,
        max: 32,
        step: 1,
        value: 11,
        adapt: -0.5
      },
      size: {
        name: 'Heart size',
        min: 50,
        max: 160,
        step: 1,
        value: 100,
        unit: '%'
      },
      tilt: {
        name: 'Tilt',
        min: 0,
        max: 100,
        step: 1,
        value: 40,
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
      var upm, code, p, cell, cells, th, out, i$, len$, ref$, c, r, v, rnd, rot;
      upm = arg$.upm, code = arg$.code, p = arg$.p;
      cell = upm / p.grid;
      cells = coverage(cmds, cell);
      th = cutOf(cells, p.cut / 100);
      out = [];
      for (i$ = 0, len$ = cells.length; i$ < len$; ++i$) {
        ref$ = cells[i$], c = ref$[0], r = ref$[1], v = ref$[2];
        if (v >= th) {
          rnd = rand(code * 131 + (c + 50) * 977 + (r + 50) * 7919);
          rot = (rnd() - 0.5) * (Math.PI / 3) * p.tilt / 100;
          out.push.apply(out, heart((c + 0.5) * cell, (r + 0.5) * cell, cell * p.size / 200, rot));
        }
      }
      return out;
    }
  });
})();