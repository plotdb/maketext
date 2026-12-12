(function(){
  var L, warp, bbox;
  L = fontMaker.lib;
  warp = L.warp, bbox = L.bbox;
  return fontMaker.register({
    key: 'bulge',
    version: 1,
    slug: 'bulge',
    name: 'Bulge',
    zh: '魚眼膨脹',
    font: {
      name: 'Russo One',
      weight: '400'
    },
    desc: 'Swells the middle of every letter outward like a balloon or a fisheye lens, while the edges stay in place.',
    features: ['The middle of each letter puffs up as if seen through a fisheye lens or blown up like a balloon.', 'Amount sets how strong the swelling is; negative values pinch the middle in instead.', 'Size sets how large the swollen area is compared with the letter.', 'The distortion is centered on each letter, so every letter bulges on its own and the text stays readable.'],
    how: 'The outline of each glyph is split into short curve segments. Each point is moved away from the center of the letter ( the middle of its bounding box ) by a factor that is largest at the center and fades smoothly toward the edges of the bounding box, so the middle swells while the outer edges stay where they were and letters do not run into each other. The fading is gentle enough that the outline never folds over itself.',
    samples: [
      {
        font: 'Russo One',
        weight: '400',
        text: 'Bulge',
        caption: 'Russo One, default settings'
      }, {
        font: 'Playfair Display',
        weight: '400',
        text: 'Pinch',
        params: {
          amount: -40
        },
        caption: 'Playfair Display, pinched inward'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '膨脹',
        params: {
          amount: 80
        },
        caption: 'jf Open Huninn, amount 80%'
      }
    ],
    params: {
      amount: {
        name: 'Amount',
        min: -50,
        max: 150,
        step: 1,
        value: 110,
        unit: '%'
      },
      size: {
        name: 'Size',
        min: 40,
        max: 120,
        step: 1,
        value: 80,
        unit: '%'
      }
    },
    run: function(cmds, arg$){
      var upm, p, k, ref$, x0, y0, x1, y1, cx, cy, hw, hh, S2, norm, f;
      upm = arg$.upm, p = arg$.p;
      k = p.amount / 100;
      if (!k) {
        return cmds;
      }
      ref$ = bbox(cmds), x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
      if (!isFinite(x0)) {
        return cmds;
      }
      cx = (x0 + x1) / 2;
      cy = (y0 + y1) / 2;
      hw = Math.max((x1 - x0) / 2, upm * 0.15);
      hh = Math.max((y1 - y0) / 2, upm * 0.15);
      S2 = Math.pow(p.size / 100, 2);
      norm = 1 + k * Math.exp(-2 / S2);
      f = function(x, y){
        var dx, dy, r2, s;
        dx = x - cx;
        dy = y - cy;
        r2 = Math.pow(dx / hw, 2) + Math.pow(dy / hh, 2);
        s = (1 + k * Math.exp(-2 * r2 / S2)) / norm;
        return [cx + dx * s, cy + dy * s];
      };
      return warp(cmds, f, upm * 0.04);
    }
  });
})();