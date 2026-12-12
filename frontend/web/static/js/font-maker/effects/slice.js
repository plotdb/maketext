(function(){
  var TAU, PHASE, L, bbox, clipBand, rand, toPolys, ref$;
  TAU = fontMaker.TAU, PHASE = fontMaker.PHASE, L = fontMaker.lib;
  bbox = L.bbox, clipBand = L.clipBand, rand = L.rand, toPolys = L.toPolys;
  return fontMaker.register({
    key: 'slice',
    version: 2,
    slug: 'slice-shift',
    name: 'Slice Shift',
    zh: '錯位切片',
    font: {
      name: 'Anton',
      weight: '400'
    },
    desc: 'Cuts every letter horizontally and slides the middle slice sideways, a glitchy split look.',
    features: ['Cuts the letters into horizontal slices and shifts them sideways, a glitch or split-screen look for posters and titles.', 'Cuts sets how many slices each letter has.', 'Shift is how far the slices move, Cut gap is the empty space between slices.', 'Every other slice moves and the cut positions vary a little from letter to letter, so the text looks glitched but stays readable.'],
    how: 'Every glyph is cut into horizontal bands across its height, with the cut positions slightly randomized per letter. Every other band is moved left or right by the shift amount, and a thin strip is removed at each cut for the cut gap. The pieces together form the outline of the new glyph.',
    samples: [
      {
        font: 'Anton',
        weight: '400',
        text: 'GLITCH',
        caption: 'Anton, default settings'
      }, {
        font: 'Montserrat',
        weight: '400',
        text: 'Split',
        params: {
          cuts: 1,
          shift: 120,
          gap: 20
        },
        caption: 'Montserrat, one cut, shift 120‰'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '錯位',
        params: {
          cuts: 4,
          shift: 40
        },
        caption: 'jf Open Huninn, 4 cuts'
      }
    ],
    params: {
      cuts: {
        name: 'Cuts',
        min: 1,
        max: 6,
        step: 1,
        value: 2
      },
      shift: {
        name: 'Shift',
        min: 0,
        max: 200,
        step: 1,
        value: 60,
        unit: '‰'
      },
      gap: {
        name: 'Cut gap',
        min: 0,
        max: 60,
        step: 1,
        value: 14,
        unit: '‰',
        adapt: 1
      },
      phase: (ref$ = clone$(PHASE), ref$.value = 25, ref$)
    },
    run: function(cmds, arg$){
      var upm, adv, code, p, rnd, ref$, x0, y0, x1, y1, h, g, ys, i$, to$, i, dir, polys, sh, out, b0, b1, dx, j$, len$, c, ref1$;
      upm = arg$.upm, adv = arg$.adv, code = arg$.code, p = arg$.p;
      rnd = rand(code + 1);
      ref$ = bbox(cmds), x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
      if (!isFinite(x0)) {
        return [];
      }
      h = (y1 - y0) / (p.cuts + 1);
      g = upm * p.gap / 2000;
      if (h < g * 8) {
        return cmds;
      }
      ys = [y0 - upm];
      for (i$ = 1, to$ = p.cuts; i$ <= to$; ++i$) {
        i = i$;
        ys.push(y0 + h * (i + (rnd() - 0.5) * 0.5));
      }
      ys.push(y1 + upm);
      dir = rnd() < 0.5
        ? 1
        : -1;
      polys = toPolys(cmds, upm / 150);
      sh = upm * p.shift / 1000;
      out = [];
      for (i$ = 0, to$ = ys.length - 1; i$ < to$; ++i$) {
        i = i$;
        ref$ = [ys[i] + (i ? g : 0), ys[i + 1] - (i < ys.length - 2 ? g : 0)], b0 = ref$[0], b1 = ref$[1];
        dx = i % 2 ? dir * sh * Math.sin(TAU * p.phase / 100) : 0;
        for (j$ = 0, len$ = (ref$ = clipBand(polys, [0, 1], b0, b1)).length; j$ < len$; ++j$) {
          c = ref$[j$];
          out.push(c.x != null ? (ref1$ = clone$(c), ref1$.x = c.x + dx, ref1$) : c);
        }
      }
      return out;
    }
  });
})();
function clone$(it){
  function fun(){} fun.prototype = it;
  return new fun;
}