(function(){
  var L, circle, coverage, cutOf;
  L = fontMaker.lib;
  circle = L.circle, coverage = L.coverage, cutOf = L.cutOf;
  return fontMaker.register({
    key: 'halftone',
    version: 1,
    slug: 'halftone-fade',
    name: 'Halftone Fade',
    zh: '網點漸層',
    font: {
      name: 'Archivo Black',
      weight: '400'
    },
    desc: 'Fills letters with halftone dots that grow from tiny at the top to full at the bottom, like an old printed comic.',
    features: ['Letters are made of dots that change size from top to bottom, the halftone gradient of comics and pop-art prints.', 'Grid sets how many dots fit in the height of a letter.', 'Top and Bottom set the dot size at the top and at the bottom of the letters, so the fade can also go the other way.', 'The fade is measured from the baseline to the cap height, so all letters in a word fade the same way.'],
    how: 'Every glyph is rasterized onto a square grid. Cells covered by the letter get a circle whose size depends on the height of the cell: it is interpolated between the Top and Bottom sizes, from the cap height down to the baseline.',
    samples: [
      {
        font: 'Archivo Black',
        weight: '400',
        text: 'Halftone',
        caption: 'Archivo Black, default settings'
      }, {
        font: 'Bangers',
        weight: '400',
        text: 'POP ART',
        params: {
          grid: 16,
          top: 100,
          bottom: 30
        },
        caption: 'Bangers, fading downward'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '網點字',
        params: {
          grid: 18
        },
        caption: 'jf Open Huninn, grid 18'
      }
    ],
    params: {
      grid: {
        name: 'Grid',
        min: 10,
        max: 40,
        step: 1,
        value: 22,
        adapt: -0.5
      },
      top: {
        name: 'Top',
        min: 0,
        max: 120,
        step: 1,
        value: 25,
        unit: '%'
      },
      bottom: {
        name: 'Bottom',
        min: 0,
        max: 120,
        step: 1,
        value: 105,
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
      var upm, p, cell, cells, th, out, i$, len$, ref$, c, r, v, t, k;
      upm = arg$.upm, p = arg$.p;
      cell = upm / p.grid;
      cells = coverage(cmds, cell);
      th = cutOf(cells, p.cut / 100);
      out = [];
      for (i$ = 0, len$ = cells.length; i$ < len$; ++i$) {
        ref$ = cells[i$], c = ref$[0], r = ref$[1], v = ref$[2];
        if (v >= th) {
          t = Math.max(0, Math.min(1, (r + 0.5) * cell / (upm * 0.72)));
          k = (p.bottom + (p.top - p.bottom) * t) / 100;
          if (k > 0.04) {
            out.push.apply(out, circle((c + 0.5) * cell, (r + 0.5) * cell, cell * k / 2));
          }
        }
      }
      return out;
    }
  });
})();