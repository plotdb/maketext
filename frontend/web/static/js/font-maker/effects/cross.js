(function(){
  var L, coverage, cutOf, poly;
  L = fontMaker.lib;
  coverage = L.coverage, cutOf = L.cutOf, poly = L.poly;
  return fontMaker.register({
    key: 'cross',
    version: 1,
    slug: 'cross-stitch',
    name: 'Cross Stitch',
    zh: '十字繡',
    font: {
      name: 'Poppins',
      weight: '800'
    },
    desc: 'Rebuilds every letter from little x-shaped stitches on a grid, like embroidery on a sampler.',
    features: ['Letters are stitched from small crosses on a grid, the look of cross-stitch embroidery and handmade samplers.', 'Grid sets how many stitches fit in the height of a letter.', 'Thread sets how thick each stitch is.', 'Threshold decides how much of a cell has to be inside the letter to get a stitch.'],
    how: 'Every glyph is rasterized onto a square grid. Each cell covered by the letter gets a cross made of two thin diagonal bars. The bars overlap in the same direction, so the font renderer fills them as one shape without any extra merging.',
    samples: [
      {
        font: 'Poppins',
        weight: '800',
        text: 'Stitch',
        caption: 'Poppins ExtraBold, default settings'
      }, {
        font: 'Lobster',
        weight: '400',
        text: 'Home',
        params: {
          grid: 26,
          thread: 30
        },
        caption: 'Lobster, finer grid'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '十字繡',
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
        max: 36,
        step: 1,
        value: 18,
        adapt: -0.5
      },
      thread: {
        name: 'Thread',
        min: 10,
        max: 60,
        step: 1,
        value: 26,
        unit: '%'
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
      var upm, p, cell, cells, th, h, e, out, i$, len$, ref$, c, r, v, x0, y0, x1, y1;
      upm = arg$.upm, p = arg$.p;
      cell = upm / p.grid;
      cells = coverage(cmds, cell);
      th = cutOf(cells, p.cut / 100);
      h = cell * p.thread / 200 / Math.SQRT2;
      e = cell * 0.08;
      out = [];
      for (i$ = 0, len$ = cells.length; i$ < len$; ++i$) {
        ref$ = cells[i$], c = ref$[0], r = ref$[1], v = ref$[2];
        if (v >= th) {
          ref$ = [c * cell + e, r * cell + e, (c + 1) * cell - e, (r + 1) * cell - e], x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
          out.push.apply(out, poly([[x0 - h, y0 + h], [x1 - h, y1 + h], [x1 + h, y1 - h], [x0 + h, y0 - h]]));
          out.push.apply(out, poly([[x0 + h, y1 + h], [x1 + h, y0 + h], [x1 - h, y0 - h], [x0 - h, y1 - h]]));
        }
      }
      return out;
    }
  });
})();