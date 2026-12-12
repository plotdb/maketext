(function(){
  var L, coverage, cutOf, rand, star;
  L = fontMaker.lib;
  coverage = L.coverage, cutOf = L.cutOf, rand = L.rand, star = L.star;
  return fontMaker.register({
    key: 'star',
    version: 1,
    slug: 'star-sprinkle',
    name: 'Star Sprinkle',
    zh: '星星點點',
    font: {
      name: 'Sniglet',
      weight: '800'
    },
    desc: 'Builds every letter from little stars, each turned a bit differently, like glitter or a starry night.',
    features: ['Letters are made of small five-pointed stars, a sparkly look for party invitations, kids themes and holiday cards.', 'Grid sets how many stars fit in the height of a letter.', 'Star size sets how big each star is; above 100% neighboring stars overlap and the letters look denser.', 'Spin turns each star by a random angle, from neat rows of stars to a playful scattered look.'],
    how: 'Every glyph is rasterized onto a square grid. Each covered cell gets a five-pointed star. The rotation of each star is random but seeded by the character and the cell position, so the same letter always comes out the same.',
    samples: [
      {
        font: 'Sniglet',
        weight: '800',
        text: 'Stars',
        caption: 'Sniglet ExtraBold, default settings'
      }, {
        font: 'Archivo Black',
        weight: '400',
        text: 'Party',
        params: {
          grid: 22,
          size: 90,
          spin: 0
        },
        caption: 'Archivo Black, neat rows of stars'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '星星',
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
        value: 13,
        adapt: -0.5
      },
      size: {
        name: 'Star size',
        min: 50,
        max: 160,
        step: 1,
        value: 130,
        unit: '%'
      },
      spin: {
        name: 'Spin',
        min: 0,
        max: 100,
        step: 1,
        value: 60,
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
          rot = (rnd() - 0.5) * (2 * Math.PI / 5) * p.spin / 100;
          out.push.apply(out, star((c + 0.5) * cell, (r + 0.5) * cell, cell * p.size / 200, 5, 0.45, rot));
        }
      }
      return out;
    }
  });
})();