(function(){
  var L, clean, ring, stroke;
  L = fontMaker.lib;
  clean = L.clean, ring = L.ring, stroke = L.stroke;
  return fontMaker.register({
    key: 'double',
    version: 1,
    needs: ['paper'],
    slug: 'double-outline',
    name: 'Double Outline',
    zh: '雙線空心',
    font: {
      name: 'Bungee',
      weight: '400'
    },
    desc: 'Traces every letter with two parallel lines and a gap between them, a hollow double-line look like a vintage sign.',
    features: ['Each letter becomes two parallel outlines, one just inside the original edge and one just outside, with the inside left empty.', 'Line sets how wide each of the two lines is.', 'Gap sets the space between them, centered on the original outline, so the letter keeps its size and spacing.', 'Works best on bold fonts; on thin fonts the inner line has no room and the letter turns into a single clean outline.'],
    how: 'The outline is stroked twice with round joins ( PathKit ): once with a wide line and once with a narrower one. Subtracting the narrow stroke from the wide one with a path boolean ( paper.js ) leaves a band on each side of the original edge, which are the two parallel lines.',
    samples: [
      {
        font: 'Bungee',
        weight: '400',
        text: 'DOUBLE',
        caption: 'Bungee, default settings'
      }, {
        font: 'Lobster',
        weight: '400',
        text: 'Motel',
        params: {
          line: 10,
          gap: 24
        },
        caption: 'Lobster, thin lines and a wider gap'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '雙線字',
        params: {
          line: 12,
          gap: 14
        },
        caption: 'jf Open Huninn, finer lines'
      }
    ],
    params: {
      line: {
        name: 'Line',
        min: 4,
        max: 60,
        step: 1,
        value: 18,
        unit: '‰',
        adapt: 1
      },
      gap: {
        name: 'Gap',
        min: 4,
        max: 100,
        step: 1,
        value: 26,
        unit: '‰',
        adapt: 1
      }
    },
    run: function(cmds, arg$){
      var upm, p, c, ref$, w, g, r;
      upm = arg$.upm, p = arg$.p;
      c = clean(cmds);
      if (!c.length) {
        return c;
      }
      ref$ = [upm * p.line / 1000, upm * p.gap / 1000], w = ref$[0], g = ref$[1];
      r = ring(c, g / 2, g / 2 + w);
      if (r.length) {
        return r;
      } else {
        return stroke(c, w);
      }
    }
  });
})();