(function(){
  var TAU, PHASE, L, warp;
  TAU = fontMaker.TAU, PHASE = fontMaker.PHASE, L = fontMaker.lib;
  warp = L.warp;
  return fontMaker.register({
    key: 'wave',
    version: 1,
    slug: 'wavy-baseline',
    name: 'Wavy Baseline',
    zh: '波浪字',
    font: {
      name: 'Lilita One',
      weight: '400'
    },
    desc: 'Bends every letter up and down along a sine wave, so a line of text ripples like a flag in the wind.',
    features: ['Every letter rides on a smooth wave, so headlines look like a waving flag, a ribbon or water.', 'The wave starts and ends at the same height in every letter, so the waves of neighboring letters join into one long ripple.', 'Height sets how far the letters move up and down, from a gentle sway to a bouncy wave.', 'Wavelength sets how long each wave is: about one letter wide for a ripple, longer for a slow swell. Tilt turns the letters along the slope of the wave.'],
    how: 'The outline of each glyph is split into short curve segments, then every point is moved up or down by a sine wave over the width of the letter ( the advance width ). Each letter gets a whole number of waves ( the number closest to the wavelength ), so every letter starts and ends at the same height and the waves line up across a word. Tilt also shifts points sideways along the slope, so the letters lean with the wave.',
    samples: [
      {
        font: 'Lilita One',
        weight: '400',
        text: 'Waves',
        caption: 'Lilita One, default settings'
      }, {
        font: 'Poppins',
        weight: '700',
        text: 'Summer',
        params: {
          amp: 60,
          wave: 300
        },
        caption: 'Poppins Bold, short waves'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '波浪字',
        params: {
          amp: 50
        },
        caption: 'jf Open Huninn, height 50‰'
      }
    ],
    params: {
      amp: {
        name: 'Height',
        min: 0,
        max: 150,
        step: 1,
        value: 80,
        unit: '‰'
      },
      wave: {
        name: 'Wavelength',
        min: 200,
        max: 1500,
        step: 10,
        value: 600,
        unit: '‰'
      },
      tilt: {
        name: 'Tilt',
        min: 0,
        max: 100,
        step: 1,
        value: 60,
        unit: '%'
      },
      phase: PHASE
    },
    run: function(cmds, arg$){
      var upm, adv, p, W, n, k, A, ph, yc, T, f;
      upm = arg$.upm, adv = arg$.adv, p = arg$.p;
      W = adv > 0
        ? adv
        : upm / 2;
      n = Math.max(1, Math.round(W / (upm * p.wave / 1000)));
      k = TAU * n / W;
      A = Math.min(upm * p.amp / 1000, 0.9 / k);
      ph = TAU * p.phase / 100;
      yc = upm * 0.35;
      T = Math.min(p.tilt / 100, 0.5 / (A * k * k * upm * 0.5 + 1e-9));
      f = function(x, y){
        var a;
        a = k * x + ph;
        return [x - T * A * k * Math.cos(a) * (y - yc), y + A * Math.sin(a)];
      };
      return warp(cmds, f, upm * 0.05);
    }
  });
})();