(function(){
  var L, bbox, clean, rect, reverse, rand;
  L = fontMaker.lib;
  bbox = L.bbox, clean = L.clean, rect = L.rect, reverse = L.reverse, rand = L.rand;
  return fontMaker.register({
    key: 'ransom',
    version: 1,
    needs: ['paper'],
    slug: 'ransom-note',
    name: 'Ransom Note',
    zh: '怪盜剪貼',
    font: {
      name: 'Archivo Black',
      weight: '400'
    },
    desc: 'Cuts every letter out as its own tile and pastes them slightly crooked, like a ransom note or a phantom thief\'s calling card.',
    features: ['Every letter sits on its own black tile with the letter cut out, tilted and shifted a little, like words clipped from magazines.', 'Some tiles are white with a black frame instead, so the line looks pasted together from different sources.', 'Tilt and Jitter set how crooked and uneven the tiles are; set both to 0 for neat, even tiles.', 'Each character always gets the same tilt, so the font stays consistent wherever you type it.'],
    how: 'The program measures each glyph and draws a tile around it with a random margin on each side. For a black tile the letter is cut out of the tile, for a framed tile the letter stays black inside an outline. The tile and letter are then rotated and shifted together, using a random seed taken from the character, and scaled down if needed so neighbouring tiles don\'t overlap.',
    samples: [
      {
        font: 'Archivo Black',
        weight: '400',
        text: 'NOTICE',
        caption: 'Archivo Black, default settings'
      }, {
        font: 'Dela Gothic One',
        weight: '400',
        text: 'Phantom',
        params: {
          tilt: 10,
          frame: 40
        },
        caption: 'Dela Gothic One, more tilt and more framed tiles'
      }, {
        font: 'Taipei Sans TC',
        weight: '700',
        text: '南去經三國',
        params: {
          pad: 80
        },
        caption: 'Taipei Sans TC Bold'
      }
    ],
    params: {
      pad: {
        name: 'Margin',
        min: 20,
        max: 200,
        step: 1,
        value: 70,
        unit: '‰'
      },
      tilt: {
        name: 'Tilt',
        min: 0,
        max: 20,
        step: 1,
        value: 6,
        unit: '°'
      },
      jitter: {
        name: 'Jitter',
        min: 0,
        max: 150,
        step: 1,
        value: 40,
        unit: '‰'
      },
      frame: {
        name: 'Framed tiles',
        min: 0,
        max: 100,
        step: 1,
        value: 20,
        unit: '%'
      },
      border: {
        name: 'Frame width',
        min: 10,
        max: 80,
        step: 1,
        value: 35,
        unit: '‰',
        adapt: 1
      }
    },
    run: function(cmds, arg$){
      var upm, adv, code, p, ref$, x0, y0, x1, y1, h, r, i$, i, pad, l, b, rr, t, w, d, glyph, framed, tile, bw, a, dy, cx, cy, ext, k, co, si, ax, f;
      upm = arg$.upm, adv = arg$.adv, code = arg$.code, p = arg$.p;
      ref$ = bbox(cmds), x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
      if (!isFinite(x0)) {
        return [];
      }
      h = Math.imul(code ^ 0x9e3779b9, 2654435761);
      h = Math.imul(h ^ h >>> 15, 2246822507) >>> 0;
      r = rand(h % 2147483646 + 1);
      for (i$ = 0; i$ < 4; ++i$) {
        i = i$;
        r();
      }
      pad = upm * p.pad / 1000;
      ref$ = [x0 - pad * (0.7 + 0.6 * r()), y0 - pad * (0.7 + 0.6 * r()), x1 + pad * (0.7 + 0.6 * r()), y1 + pad * (0.7 + 0.6 * r())], l = ref$[0], b = ref$[1], rr = ref$[2], t = ref$[3];
      if ((w = rr - l) < (h = t - b) * 0.55) {
        d = (h * 0.55 - w) / 2;
        l -= d;
        rr += d;
      }
      glyph = clean(cmds);
      framed = r() * 100 < p.frame;
      tile = framed
        ? (bw = upm * p.border / 1000, rect(l, b, rr, t).concat(reverse(rect(l + bw, b + bw, rr - bw, t - bw)), glyph))
        : rect(l, b, rr, t).concat(glyph);
      a = (r() * 2 - 1) * p.tilt * Math.PI / 180;
      dy = (r() * 2 - 1) * upm * p.jitter / 1000;
      ref$ = [(l + rr) / 2, (b + t) / 2], cx = ref$[0], cy = ref$[1];
      ext = Math.abs(Math.cos(a)) * (rr - l) + Math.abs(Math.sin(a)) * (t - b);
      k = Math.min(1, adv * 0.88 / ext);
      ref$ = [Math.cos(a) * k, Math.sin(a) * k], co = ref$[0], si = ref$[1];
      ax = adv / 2;
      f = function(x, y){
        return [ax + (x - cx) * co - (y - cy) * si, cy + dy + (x - cx) * si + (y - cy) * co];
      };
      return tile.map(function(c){
        var o, i$, ref$, len$, ref1$, kx, ky;
        o = {
          type: c.type
        };
        for (i$ = 0, len$ = (ref$ = [['x', 'y'], ['x1', 'y1'], ['x2', 'y2']]).length; i$ < len$; ++i$) {
          ref1$ = ref$[i$], kx = ref1$[0], ky = ref1$[1];
          if (c[kx] != null) {
            ref1$ = f(c[kx], c[ky]), o[kx] = ref1$[0], o[ky] = ref1$[1];
          }
        }
        return o;
      });
    }
  });
})();