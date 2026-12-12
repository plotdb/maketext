(function(){
  var stats, L, circle, clean, erode, toPolys;
  stats = fontMaker.stats, L = fontMaker.lib;
  circle = L.circle, clean = L.clean, erode = L.erode, toPolys = L.toPolys;
  return fontMaker.register({
    key: 'dotline',
    version: 1,
    needs: ['paper'],
    slug: 'bead-outline',
    name: 'Bead Outline',
    zh: '串珠外框',
    font: {
      name: 'Paytone One',
      weight: '400'
    },
    desc: 'Traces the outline of every letter with evenly spaced round dots, like a string of beads or marquee lights.',
    features: ['Each letter is outlined by a row of round beads, like a bead necklace, a string of lights or a dotted cut line.', 'Dot size sets how big each bead is.', 'Spacing sets the space between beads, from beads that almost touch to an airy dotted line.', 'Fill adds a solid inner letter inside the ring of beads, for a lit-up sign look.'],
    how: 'The outline of each glyph ( with overlapping parts merged first ) is flattened into polygons, and beads are placed along each contour at an even distance, adjusted so every contour closes without a gap. Beads that would touch a bead from another part of the letter are skipped. With fill, the letter is shrunk ( a stroke subtracted with paper.js ) so the inner shape stays clear of the beads.',
    samples: [
      {
        font: 'Paytone One',
        weight: '400',
        text: 'Beads',
        caption: 'Paytone One, default settings'
      }, {
        font: 'Bungee',
        weight: '400',
        text: 'MARQUEE',
        params: {
          size: 40,
          space: 40,
          fill: 1
        },
        caption: 'Bungee, beads around a filled letter'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '珍珠字',
        params: {
          size: 30,
          space: 40
        },
        caption: 'jf Open Huninn, smaller beads'
      }
    ],
    params: {
      size: {
        name: 'Dot size',
        min: 10,
        max: 80,
        step: 1,
        value: 50,
        unit: '‰',
        adapt: 0.5
      },
      space: {
        name: 'Spacing',
        min: 10,
        max: 200,
        step: 5,
        value: 40,
        unit: '%'
      },
      fill: {
        name: 'Fill',
        min: 0,
        max: 1,
        step: 1,
        value: 0
      }
    },
    run: function(cmds, arg$){
      var upm, p, c, d, gap, polys, out, grid, cell, near, put, i$, len$, poly, segs, len, n, cx, cy, sp, ref$, i, pos, j$, k, at, t, a, b, f0, e, fn1$ = curry$(function(x$, y$){
        return x$ + y$;
      });
      upm = arg$.upm, p = arg$.p;
      c = clean(cmds);
      if (!c.length) {
        return c;
      }
      d = upm * p.size / 1000;
      gap = d * (1 + p.space / 100);
      polys = toPolys(c, d / 6);
      out = [];
      grid = {};
      cell = d;
      near = function(x, y){
        var ref$, gx, gy, i$, to$, i, j$, to1$, j, k$, len$, ref1$, px, py;
        ref$ = [Math.floor(x / cell), Math.floor(y / cell)], gx = ref$[0], gy = ref$[1];
        for (i$ = gx - 1, to$ = gx + 1; i$ <= to$; ++i$) {
          i = i$;
          for (j$ = gy - 1, to1$ = gy + 1; j$ <= to1$; ++j$) {
            j = j$;
            for (k$ = 0, len$ = (ref$ = grid[i + "," + j] || []).length; k$ < len$; ++k$) {
              ref1$ = ref$[k$], px = ref1$[0], py = ref1$[1];
              if (Math.hypot(px - x, py - y) < d * 1.08) {
                return true;
              }
            }
          }
        }
        return false;
      };
      put = function(x, y){
        var key$, ref$;
        if (near(x, y)) {
          return;
        }
        ((ref$ = grid[key$ = Math.floor(x / cell) + "," + Math.floor(y / cell)]) != null
          ? ref$
          : grid[key$] = []).push([x, y]);
        return out = out.concat(circle(x, y, d / 2));
      };
      for (i$ = 0, len$ = polys.length; i$ < len$; ++i$) {
        poly = polys[i$];
        segs = poly.map(fn$);
        len = segs.reduce(fn1$, 0);
        n = Math.round(len / gap);
        if (n < 3) {
          cx = poly.reduce(fn2$, 0) / poly.length;
          cy = poly.reduce(fn3$, 0) / poly.length;
          put(cx, cy);
          continue;
        }
        sp = len / n;
        ref$ = [0, 0], i = ref$[0], pos = ref$[1];
        for (j$ = 0; j$ < n; ++j$) {
          k = j$;
          at = k * sp;
          while (i < segs.length - 1 && pos + segs[i] < at) {
            pos += segs[i];
            i++;
          }
          t = segs[i] ? (at - pos) / segs[i] : 0;
          ref$ = [poly[i], poly[(i + 1) % poly.length]], a = ref$[0], b = ref$[1];
          put(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
        }
      }
      if (p.fill) {
        f0 = stats.fallback;
        e = erode(c, d * 1.1);
        if (stats.fallback === f0) {
          out = out.concat(e);
        }
      }
      return out;
      function fn$(q, i){
        return Math.hypot(poly[(i + 1) % poly.length][0] - q[0], poly[(i + 1) % poly.length][1] - q[1]);
      }
      function fn2$(s, q){
        return s + q[0];
      }
      function fn3$(s, q){
        return s + q[1];
      }
    }
  });
})();
function curry$(f, bound){
  var context,
  _curry = function(args) {
    return f.length > 1 ? function(){
      var params = args ? args.concat() : [];
      context = bound ? context || this : this;
      return params.push.apply(params, arguments) <
          f.length && arguments.length ?
        _curry.call(context, params) : f.apply(context, params);
    } : f;
  };
  return _curry();
}