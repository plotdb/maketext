(function(){
  var PHASE, L, clipBand, toPolys;
  PHASE = fontMaker.PHASE, L = fontMaker.lib;
  clipBand = L.clipBand, toPolys = L.toPolys;
  return fontMaker.register({
    key: 'stripe',
    version: 1,
    slug: 'candy-stripe',
    name: 'Candy Stripe',
    zh: '糖果條紋',
    font: {
      name: 'Rubik Mono One',
      weight: '400'
    },
    desc: 'Fills letters with diagonal stripes. Change the width, spacing and angle of the stripes.',
    features: ['Fills every letter with stripes, like candy canes, warning tape or a retro sports logo.', 'Stripe and Spacing set the width of the stripes and of the gaps between them.', 'Angle turns the stripes from horizontal through diagonal to vertical.', 'The stripes are centered on each letter, so every letter gets the same clean pattern.'],
    how: 'The outline of each glyph is turned into polygons and cut by a set of parallel bands, rotated around the center of the letter. Only the parts inside both the letter and a band are kept, and they become the new outline.',
    samples: [
      {
        font: 'Bangers',
        weight: '400',
        text: 'CANDY',
        caption: 'Bangers, default settings'
      }, {
        font: 'Poppins',
        weight: '700',
        text: 'Stripe',
        params: {
          bar: 30,
          gap: 30,
          angle: 0
        },
        caption: 'Poppins Bold, horizontal stripes'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '條紋字',
        params: {
          bar: 60,
          gap: 40,
          angle: -45
        },
        caption: 'jf Open Huninn, wide stripes at -45°'
      }
    ],
    params: {
      bar: {
        name: 'Stripe',
        min: 10,
        max: 120,
        step: 1,
        value: 45,
        unit: '‰',
        adapt: 1
      },
      gap: {
        name: 'Spacing',
        min: 10,
        max: 120,
        step: 1,
        value: 30,
        unit: '‰',
        adapt: 1
      },
      angle: {
        name: 'Angle',
        min: -90,
        max: 90,
        step: 5,
        value: 45,
        unit: '°'
      },
      phase: PHASE
    },
    run: function(cmds, arg$){
      var upm, adv, p, bar, step, t, ref$, cx, cy, R, n, o, polys, out, y;
      upm = arg$.upm, adv = arg$.adv, p = arg$.p;
      bar = upm * p.bar / 1000;
      step = bar + upm * p.gap / 1000;
      t = p.angle * Math.PI / 180;
      ref$ = [adv / 2, upm * 0.35], cx = ref$[0], cy = ref$[1];
      R = upm * 1.5;
      n = [-Math.sin(t), Math.cos(t)];
      o = cx * n[0] + cy * n[1] + step * p.phase / 100;
      polys = toPolys(cmds, upm / 150);
      out = [];
      y = -R;
      while (y < R) {
        out.push.apply(out, clipBand(polys, n, o + y, o + y + bar));
        y += step;
      }
      return out;
    }
  });
})();