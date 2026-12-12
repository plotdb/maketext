(function(){
  var L, warp;
  L = fontMaker.lib;
  warp = L.warp;
  return fontMaker.register({
    key: 'taper',
    version: 1,
    slug: 'perspective-taper',
    name: 'Perspective Taper',
    zh: '透視漸窄',
    font: {
      name: 'Anton',
      weight: '400'
    },
    desc: 'Narrows every letter toward the top or the bottom, so text looks like it is tilted back into the distance.',
    features: ['Letters get narrower toward the top, like a title crawl receding into space or words painted on a road.', 'Amount sets how strong the taper is; negative values narrow the letters toward the bottom instead, as if seen from below.', 'Foreshorten also squeezes the far end of each letter vertically, the way real perspective does.', 'Every letter is tapered around its own center and keeps its spacing, so words stay easy to read.'],
    how: 'The outline of each glyph is split into short curve segments and every point is scaled horizontally around the center of the letter. The scale follows a perspective curve, 1 / ( 1 + a × height ), measured in em so all letters in a word taper alike. With foreshortening, heights are also mapped through the integral of the same curve, so the far end of the letter gets shorter.',
    samples: [
      {
        font: 'Anton',
        weight: '400',
        text: 'GALAXY',
        caption: 'Anton, default settings'
      }, {
        font: 'Archivo Black',
        weight: '400',
        text: 'Road',
        params: {
          amount: 70,
          fore: 80
        },
        caption: 'Archivo Black, strong taper'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '遠方',
        params: {
          amount: -40
        },
        caption: 'jf Open Huninn, narrower at the bottom'
      }
    ],
    params: {
      amount: {
        name: 'Amount',
        min: -80,
        max: 80,
        step: 1,
        value: 50,
        unit: '%'
      },
      fore: {
        name: 'Foreshorten',
        min: 0,
        max: 100,
        step: 1,
        value: 40,
        unit: '%'
      }
    },
    run: function(cmds, arg$){
      var upm, adv, p, H, a, top, cx, F, lo, hi, clamp, lg, f;
      upm = arg$.upm, adv = arg$.adv, p = arg$.p;
      if (!p.amount) {
        return cmds;
      }
      H = upm * 0.75;
      a = 1.2 * Math.abs(p.amount) / 100;
      top = p.amount > 0;
      cx = adv > 0 ? adv / 2 : 0;
      F = p.fore / 100;
      lo = top
        ? Math.max(-0.6, -0.4 / a)
        : -0.6;
      hi = top
        ? 1.6
        : Math.min(1.6, 1 + 0.4 / a);
      clamp = function(u){
        return Math.max(lo, Math.min(hi, u));
      };
      lg = function(v){
        return Math.log(1 + a * v);
      };
      f = function(x, y){
        var u, s, yy;
        u = clamp(y / H);
        if (top) {
          s = 1 / (1 + a * u);
          yy = H * lg(u) / a;
        } else {
          s = 1 / (1 + a * (1 - u));
          yy = H * (lg(1) - lg(1 - u)) / a;
        }
        yy += (y - u * H) * s;
        return [cx + (x - cx) * s, y + (yy - y) * F];
      };
      return warp(cmds, f, upm * 0.05);
    }
  });
})();