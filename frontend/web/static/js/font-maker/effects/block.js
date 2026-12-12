(function(){
  var TAU, PHASE, L, coverage, cutOf, rect;
  TAU = fontMaker.TAU, PHASE = fontMaker.PHASE, L = fontMaker.lib;
  coverage = L.coverage, cutOf = L.cutOf, rect = L.rect;
  return fontMaker.register({
    key: 'block',
    version: 2,
    slug: 'pixel-blocks',
    name: 'Pixel Blocks',
    zh: '方塊積木',
    font: {
      name: 'Bungee',
      weight: '400'
    },
    desc: 'Rebuilds each letter from small square tiles with a gap between them, a crisp pixel-art look.',
    features: ['Letters become square tiles on a grid, a clean pixel-art or mosaic look that still keeps the character of the original font.', 'Grid sets the resolution: low values give retro 8-bit letters, high values look like a fine mosaic.', 'Gap adds space between tiles. Set it to 0 for solid pixel letters.', 'Threshold makes strokes thinner or bolder by changing how full a cell has to be to become a tile.'],
    how: 'Like Pearl Dots, every glyph is sampled on a grid, but each filled cell becomes a square tile. The gap is taken from every side of the cell, so the tiles never touch unless the gap is 0.',
    samples: [
      {
        font: 'Lobster',
        weight: '400',
        text: 'Pixel',
        caption: 'Lobster, default settings'
      }, {
        font: 'Archivo Black',
        weight: '400',
        text: 'GAME',
        params: {
          grid: 10,
          gap: 8
        },
        caption: 'Archivo Black, grid 10, gap 8%'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '方塊字',
        params: {
          grid: 18,
          gap: 0
        },
        caption: 'jf Open Huninn, grid 18, no gap'
      }
    ],
    params: {
      grid: {
        name: 'Grid',
        min: 8,
        max: 40,
        step: 1,
        value: 24,
        adapt: -0.5
      },
      gap: {
        name: 'Gap',
        min: 0,
        max: 40,
        step: 1,
        value: 16,
        unit: '%'
      },
      cut: {
        name: 'Threshold',
        min: 10,
        max: 90,
        step: 1,
        value: 50,
        unit: '%'
      },
      bounce: {
        name: 'Bounce',
        min: 0,
        max: 100,
        step: 1,
        value: 0,
        unit: '%',
        play: 60,
        anim: true
      },
      phase: PHASE
    },
    run: function(cmds, arg$){
      var upm, code, p, cell, g, out, cells, th, i$, len$, ref$, c, r, v, dy;
      upm = arg$.upm, code = arg$.code, p = arg$.p;
      cell = upm / p.grid;
      g = cell * p.gap / 200;
      out = [];
      cells = coverage(cmds, cell);
      th = cutOf(cells, p.cut / 100);
      for (i$ = 0, len$ = cells.length; i$ < len$; ++i$) {
        ref$ = cells[i$], c = ref$[0], r = ref$[1], v = ref$[2];
        if (v >= th) {
          dy = cell * 0.5 * p.bounce / 100 * Math.sin(TAU * (p.phase / 100 - c / p.grid));
          out.push.apply(out, rect(c * cell + g, r * cell + g + dy, (c + 1) * cell - g, (r + 1) * cell - g + dy));
        }
      }
      return out;
    }
  });
})();