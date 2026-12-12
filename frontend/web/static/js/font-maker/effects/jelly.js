(function(){
  var TAU, PHASE, L, warp;
  TAU = fontMaker.TAU, PHASE = fontMaker.PHASE, L = fontMaker.lib;
  warp = L.warp;
  return fontMaker.register({
    key: 'jelly',
    version: 1,
    slug: 'jelly-wobble',
    name: 'Jelly Wobble',
    zh: '果凍搖擺',
    font: {
      name: 'Chewy',
      weight: '400'
    },
    desc: 'Bends the outline with a soft wave so letters look wobbly, like jelly or a drawing by hand.',
    features: ['Bends every letter with a soft wave, so text looks wobbly, melted or drawn by hand.', 'Amplitude sets how strong the wobble is, from a slight hand-drawn feel to letters that look like they are underwater.', 'Wavelength sets how long the waves are: short waves look shaky, long waves look like soft jelly.', 'Letters keep their spacing, so wobbly text stays easy to read.'],
    how: 'The outline of each glyph is first split into many short curve segments, then every point is moved by a smooth sine wave: horizontal positions shift with the height and vertical positions with the width. Because the segments are short, straight strokes bend into soft curves.',
    samples: [
      {
        font: 'Fredoka',
        weight: '400',
        text: 'Jelly',
        caption: 'Fredoka, default settings'
      }, {
        font: 'Roboto Slab',
        weight: '400',
        text: 'Melting',
        params: {
          amp: 40,
          wave: 600
        },
        caption: 'Roboto Slab, amplitude 40‰, long waves'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '果凍字',
        params: {
          amp: 15,
          wave: 200
        },
        caption: 'jf Open Huninn, short waves'
      }
    ],
    params: {
      amp: {
        name: 'Amplitude',
        min: 0,
        max: 60,
        step: 1,
        value: 22,
        unit: '‰',
        adapt: 0.5
      },
      wave: {
        name: 'Wavelength',
        min: 100,
        max: 800,
        step: 10,
        value: 340,
        unit: '‰'
      },
      phase: PHASE
    },
    run: function(cmds, arg$){
      var upm, p, A, W, ph, f;
      upm = arg$.upm, p = arg$.p;
      A = upm * p.amp / 1000;
      W = upm * p.wave / 1000;
      ph = TAU * p.phase / 100;
      f = function(x, y){
        return [x + A * Math.sin(TAU * y / W - ph), y + A * Math.sin(TAU * x / W + 1 - ph)];
      };
      return warp(cmds, f, upm * 0.06);
    }
  });
})();