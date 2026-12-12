(function(){
  var L, warp, bbox;
  L = fontMaker.lib;
  warp = L.warp, bbox = L.bbox;
  return fontMaker.register({
    key: 'twist',
    version: 1,
    slug: 'twist',
    name: 'Twist',
    zh: '扭轉',
    font: {
      name: 'Bebas Neue',
      weight: '400'
    },
    desc: 'Twists every letter around its vertical axis like a ribbon, turning more and more from the bottom to the top.',
    features: ['Each letter turns around its own vertical center line, more toward the top, like a twisted ribbon or a spinning sign.', 'Twist sets how far the top turns relative to the bottom, from a subtle turn to a strong spiral.', 'Perspective makes the side turning toward you bigger and the side turning away smaller, so the twist looks three-dimensional.', 'Letters keep their spacing and height, so the twist works for headlines and logos.'],
    how: 'The outline of each glyph is split into short curve segments. Every horizontal slice of the letter is rotated around the vertical center line of the letter by an angle that grows with the height, then projected back to the page with a simple perspective: points turned toward the viewer get a bit bigger, points turned away a bit smaller.',
    samples: [
      {
        font: 'Bebas Neue',
        weight: '400',
        text: 'TWIST',
        caption: 'Bebas Neue, default settings'
      }, {
        font: 'Poppins',
        weight: '800',
        text: 'Spin',
        params: {
          twist: 150,
          persp: 100
        },
        caption: 'Poppins ExtraBold, strong twist'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '扭轉',
        params: {
          twist: 100
        },
        caption: 'jf Open Huninn, twist 100°'
      }
    ],
    params: {
      twist: {
        name: 'Twist',
        min: -160,
        max: 160,
        step: 1,
        value: 120,
        unit: '°'
      },
      persp: {
        name: 'Perspective',
        min: 0,
        max: 100,
        step: 1,
        value: 90,
        unit: '%'
      }
    },
    run: function(cmds, arg$){
      var upm, adv, p, ref$, x0, y0, x1, y1, cx, b, H, T, lim, D, yc, f;
      upm = arg$.upm, adv = arg$.adv, p = arg$.p;
      if (!p.twist) {
        return cmds;
      }
      ref$ = bbox(cmds), x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
      if (!isFinite(x0)) {
        return cmds;
      }
      cx = (x0 + x1) / 2;
      ref$ = y1 - y0 > upm * 0.85
        ? [y0, y1 - y0]
        : [0, upm * 0.75], b = ref$[0], H = ref$[1];
      T = p.twist * Math.PI / 180;
      lim = 78 * Math.PI / 180;
      D = p.persp > 0 ? upm * 1.5 / (p.persp / 100) : 0;
      yc = b + H / 2;
      f = function(x, y){
        var a, dx, z, s;
        a = Math.max(-lim, Math.min(lim, T * ((y - b) / H - 0.5)));
        dx = x - cx;
        z = dx * Math.sin(a);
        s = D ? D / (D - z) : 1;
        return [cx + dx * Math.cos(a) * s, yc + (y - yc) * s];
      };
      return warp(cmds, f, upm * 0.04);
    }
  });
})();