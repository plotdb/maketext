(function(){
  var L, clipBand, toPolys;
  L = fontMaker.lib;
  clipBand = L.clipBand, toPolys = L.toPolys;
  return fontMaker.register({
    key: 'sunset',
    version: 1,
    slug: 'retro-sunset',
    name: 'Retro Sunset',
    zh: '復古日落',
    font: {
      name: 'Righteous',
      weight: '400'
    },
    desc: 'Cuts the lower part of every letter with horizontal lines that get wider toward the bottom, the 80s sunset look.',
    features: ['The bottom of each letter is cut by horizontal gaps that grow wider downward, like an 80s synthwave sunset.', 'Start sets how high on the letter the lines begin.', 'Lines sets how many gaps there are, and Gap sets how wide the widest one is.', 'The lines are measured from the baseline, so they line up across every letter in a word.'],
    how: 'The outline of each glyph is turned into polygons and clipped by horizontal bands. Below the start height, the space is divided into bands with gaps between them; each gap is wider than the one above. Only the bands are kept, so the letter is cut into stripes that line up from letter to letter.',
    samples: [
      {
        font: 'Righteous',
        weight: '400',
        text: 'Sunset',
        caption: 'Righteous, default settings'
      }, {
        font: 'Bebas Neue',
        weight: '400',
        text: 'SYNTHWAVE',
        params: {
          start: 70,
          lines: 6,
          gap: 30
        },
        caption: 'Bebas Neue, more lines from higher up'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '日落',
        params: {
          start: 50,
          lines: 4
        },
        caption: 'jf Open Huninn, 4 lines'
      }
    ],
    params: {
      start: {
        name: 'Start',
        min: 10,
        max: 90,
        step: 1,
        value: 55,
        unit: '%'
      },
      lines: {
        name: 'Lines',
        min: 1,
        max: 10,
        step: 1,
        value: 5
      },
      gap: {
        name: 'Gap',
        min: 5,
        max: 60,
        step: 1,
        value: 40,
        unit: '‰',
        adapt: 1
      }
    },
    run: function(cmds, arg$){
      var upm, p, top, bot, gaps, res$, i$, to$, i, solid, polys, out, y, len$, g, lo;
      upm = arg$.upm, p = arg$.p;
      top = upm * 0.72 * p.start / 100;
      bot = -upm * 0.1;
      res$ = [];
      for (i$ = 0, to$ = p.lines; i$ < to$; ++i$) {
        i = i$;
        res$.push(p.gap * (i + 1) / p.lines * upm / 1000);
      }
      gaps = res$;
      solid = (top - bot - gaps.reduce(function(a, b){
        return a + b;
      })) / p.lines;
      if (solid <= 0) {
        return cmds;
      }
      polys = toPolys(cmds, upm / 150);
      out = clipBand(polys, [0, 1], top, upm * 3);
      y = top;
      for (i$ = 0, len$ = gaps.length; i$ < len$; ++i$) {
        g = gaps[i$];
        y -= g;
        lo = g === gaps[gaps.length - 1]
          ? -upm * 3
          : y - solid;
        out.push.apply(out, clipBand(polys, [0, 1], lo, y));
        y -= solid;
      }
      if (out.length) {
        return out;
      } else {
        return cmds;
      }
    }
  });
})();