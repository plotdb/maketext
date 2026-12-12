(function(){
  var PK, pkReady, init, toPk, fromPk, fixWinding, flatten, area, inside, reverse, free, toPkSimple, rect, circle, poly, star, bbox, pp, paperScope, cmdD, toPaper, fromPaper, MN, NB, mcanvas, mctx, drawMask, maskDiff, bbOf, stats, pickBest, OPS, bool, clean, uniteAll, stroke, translate, dilate, erode, ring, toPolys, clipHalf, lerp, clipBand, SS, canvas, ctx, covCache, coverage, cutOf, coverageRaw, PHASE, TAU, rand, effects, register, warp, defaults, WEIGHTCHARS, weight, ratio, adapt, glyph, family, describe, tick, build, reset, libObj;
  PK = null;
  pkReady = null;
  init = function(lib){
    lib == null && (lib = '/assets/lib/pathkit-wasm/main/');
    return pkReady != null
      ? pkReady
      : pkReady = PathKitInit({
        locateFile: function(f){
          return lib + f;
        }
      }).then(function(it){
        return PK = libObj.PK = it;
      });
  };
  toPk = function(cmds){
    var p, i$, len$, c;
    p = PK.NewPath();
    for (i$ = 0, len$ = cmds.length; i$ < len$; ++i$) {
      c = cmds[i$];
      switch (c.type) {
      case 'M':
        p.moveTo(c.x, c.y);
        break;
      case 'L':
        p.lineTo(c.x, c.y);
        break;
      case 'Q':
        p.quadTo(c.x1, c.y1, c.x, c.y);
        break;
      case 'C':
        p.cubicTo(c.x1, c.y1, c.x2, c.y2, c.x, c.y);
        break;
      case 'Z':
        p.close();
      }
    }
    return p;
  };
  fromPk = function(p){
    var out, cx, cy, i$, ref$, len$, c, ref1$, k;
    out = [];
    cx = cy = 0;
    for (i$ = 0, len$ = (ref$ = p.toCmds()).length; i$ < len$; ++i$) {
      c = ref$[i$];
      switch (c[0]) {
      case PK.MOVE_VERB:
        out.push({
          type: 'M',
          x: c[1],
          y: c[2]
        });
        ref1$ = [c[1], c[2]], cx = ref1$[0], cy = ref1$[1];
        break;
      case PK.LINE_VERB:
        out.push({
          type: 'L',
          x: c[1],
          y: c[2]
        });
        ref1$ = [c[1], c[2]], cx = ref1$[0], cy = ref1$[1];
        break;
      case PK.QUAD_VERB:
        out.push({
          type: 'Q',
          x1: c[1],
          y1: c[2],
          x: c[3],
          y: c[4]
        });
        ref1$ = [c[3], c[4]], cx = ref1$[0], cy = ref1$[1];
        break;
      case PK.CUBIC_VERB:
        out.push({
          type: 'C',
          x1: c[1],
          y1: c[2],
          x2: c[3],
          y2: c[4],
          x: c[5],
          y: c[6]
        });
        ref1$ = [c[5], c[6]], cx = ref1$[0], cy = ref1$[1];
        break;
      case PK.CONIC_VERB:
        k = 4 * c[5] / (3 * (1 + c[5]));
        out.push({
          type: 'C',
          x: c[3],
          y: c[4],
          x1: cx + (c[1] - cx) * k,
          y1: cy + (c[2] - cy) * k,
          x2: c[3] + (c[1] - c[3]) * k,
          y2: c[4] + (c[2] - c[4]) * k
        });
        ref1$ = [c[3], c[4]], cx = ref1$[0], cy = ref1$[1];
        break;
      case PK.CLOSE_VERB:
        out.push({
          type: 'Z'
        });
      }
    }
    return fixWinding(out);
  };
  fixWinding = function(cmds){
    var contours, i$, len$, c, polys, out, i, cs, poly, ref$, px, py, depth, j$, len1$, j, q;
    contours = [];
    for (i$ = 0, len$ = cmds.length; i$ < len$; ++i$) {
      c = cmds[i$];
      if (c.type === 'M') {
        contours.push([]);
      }
      if (contours.length) {
        contours[contours.length - 1].push(c);
      }
    }
    polys = contours.map(flatten);
    out = [];
    for (i$ = 0, len$ = contours.length; i$ < len$; ++i$) {
      i = i$;
      cs = contours[i$];
      poly = polys[i];
      if (poly.length < 3) {
        continue;
      }
      ref$ = poly[0], px = ref$[0], py = ref$[1];
      depth = 0;
      for (j$ = 0, len1$ = polys.length; j$ < len1$; ++j$) {
        j = j$;
        q = polys[j$];
        if (j !== i && inside(px, py, q)) {
          depth++;
        }
      }
      out = out.concat(area(poly) > 0 === (depth % 2 === 0)
        ? cs
        : reverse(cs));
    }
    return out;
  };
  flatten = function(cs){
    var pts, i$, len$, c, ref$, x0, y0, j$, k, t, u;
    pts = [];
    for (i$ = 0, len$ = cs.length; i$ < len$; ++i$) {
      c = cs[i$];
      ref$ = pts.length
        ? pts[pts.length - 1]
        : [0, 0], x0 = ref$[0], y0 = ref$[1];
      switch (c.type) {
      case 'M':
      case 'L':
        pts.push([c.x, c.y]);
        break;
      case 'Q':
        for (j$ = 1; j$ <= 8; ++j$) {
          k = j$;
          t = k / 8;
          u = 1 - t;
          pts.push([u * u * x0 + 2 * u * t * c.x1 + t * t * c.x, u * u * y0 + 2 * u * t * c.y1 + t * t * c.y]);
        }
        break;
      case 'C':
        for (j$ = 1; j$ <= 8; ++j$) {
          k = j$;
          t = k / 8;
          u = 1 - t;
          pts.push([u * u * u * x0 + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t * t * t * c.x, u * u * u * y0 + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t * t * t * c.y]);
        }
      }
    }
    return pts;
  };
  area = function(poly){
    var s, i$, len$, i, ref$, x0, y0, x1, y1;
    s = 0;
    for (i$ = 0, len$ = poly.length; i$ < len$; ++i$) {
      i = i$;
      ref$ = poly[i$], x0 = ref$[0], y0 = ref$[1];
      ref$ = poly[(i + 1) % poly.length], x1 = ref$[0], y1 = ref$[1];
      s += x0 * y1 - x1 * y0;
    }
    return s / 2;
  };
  inside = function(x, y, poly){
    var r, i$, len$, i, ref$, x0, y0, x1, y1;
    r = false;
    for (i$ = 0, len$ = poly.length; i$ < len$; ++i$) {
      i = i$;
      ref$ = poly[i$], x0 = ref$[0], y0 = ref$[1];
      ref$ = poly[(i + 1) % poly.length], x1 = ref$[0], y1 = ref$[1];
      if (y0 > y !== y1 > y && x < (x1 - x0) * (y - y0) / (y1 - y0) + x0) {
        r = !r;
      }
    }
    return r;
  };
  reverse = function(cs){
    var start, segs, pts, last, out, i$, k, s, ref$, x, y;
    start = cs[0];
    segs = cs.slice(1).filter(function(it){
      return it.type !== 'Z';
    });
    pts = [[start.x, start.y]].concat(segs.map(function(it){
      return [it.x, it.y];
    }));
    last = pts[pts.length - 1];
    if (last[0] !== start.x || last[1] !== start.y) {
      segs.push({
        type: 'L',
        x: start.x,
        y: start.y
      });
      pts.push([start.x, start.y]);
    }
    out = [{
      type: 'M',
      x: pts[pts.length - 1][0],
      y: pts[pts.length - 1][1]
    }];
    for (i$ = segs.length - 1; i$ >= 0; --i$) {
      k = i$;
      s = segs[k];
      ref$ = pts[k], x = ref$[0], y = ref$[1];
      out.push((fn$()));
    }
    out.push({
      type: 'Z'
    });
    return out;
    function fn$(){
      switch (s.type) {
      case 'L':
        return {
          type: 'L',
          x: x,
          y: y
        };
      case 'Q':
        return {
          type: 'Q',
          x1: s.x1,
          y1: s.y1,
          x: x,
          y: y
        };
      case 'C':
        return {
          type: 'C',
          x1: s.x2,
          y1: s.y2,
          x2: s.x1,
          y2: s.y1,
          x: x,
          y: y
        };
      }
    }
  };
  free = function(){
    var ps, res$, i$, to$;
    res$ = [];
    for (i$ = 0, to$ = arguments.length; i$ < to$; ++i$) {
      res$.push(arguments[i$]);
    }
    ps = res$;
    return ps.map(function(it){
      return it['delete']();
    });
  };
  toPkSimple = function(cmds){
    var p;
    p = toPk(cmds);
    p.simplify();
    return p;
  };
  rect = function(x0, y0, x1, y1){
    return [
      {
        type: 'M',
        x: x0,
        y: y0
      }, {
        type: 'L',
        x: x0,
        y: y1
      }, {
        type: 'L',
        x: x1,
        y: y1
      }, {
        type: 'L',
        x: x1,
        y: y0
      }, {
        type: 'Z'
      }
    ];
  };
  circle = function(x, y, r){
    var k;
    k = r * 0.5523;
    return [
      {
        type: 'M',
        x: x,
        y: y + r
      }, {
        type: 'C',
        x1: x + k,
        y1: y + r,
        x2: x + r,
        y2: y + k,
        x: x + r,
        y: y
      }, {
        type: 'C',
        x1: x + r,
        y1: y - k,
        x2: x + k,
        y2: y - r,
        x: x,
        y: y - r
      }, {
        type: 'C',
        x1: x - k,
        y1: y - r,
        x2: x - r,
        y2: y - k,
        x: x - r,
        y: y
      }, {
        type: 'C',
        x1: x - r,
        y1: y + k,
        x2: x - k,
        y2: y + r,
        x: x,
        y: y + r
      }, {
        type: 'Z'
      }
    ];
  };
  poly = function(pts){
    return [{
      type: 'M',
      x: pts[0][0],
      y: pts[0][1]
    }].concat(pts.slice(1).map(function(it){
      return {
        type: 'L',
        x: it[0],
        y: it[1]
      };
    }), [{
      type: 'Z'
    }]);
  };
  star = function(x, y, r, n, inner, rot){
    n == null && (n = 5);
    inner == null && (inner = 0.45);
    rot == null && (rot = 0);
    return poly((function(){
      var i$, to$, results$ = [];
      for (i$ = 0, to$ = n * 2; i$ < to$; ++i$) {
        results$.push(i$);
      }
      return results$;
    }()).map(function(i){
      var a, k;
      a = rot + Math.PI / 2 - i * Math.PI / n;
      k = i % 2 ? r * inner : r;
      return [x + k * Math.cos(a), y + k * Math.sin(a)];
    }));
  };
  bbox = function(cmds){
    var b, i$, len$, c, j$, ref$, len1$, ref1$, kx, ky;
    b = [Infinity, Infinity, -Infinity, -Infinity];
    for (i$ = 0, len$ = cmds.length; i$ < len$; ++i$) {
      c = cmds[i$];
      for (j$ = 0, len1$ = (ref$ = [['x', 'y'], ['x1', 'y1'], ['x2', 'y2']]).length; j$ < len1$; ++j$) {
        ref1$ = ref$[j$], kx = ref1$[0], ky = ref1$[1];
        if (c[kx] != null) {
          b[0] = Math.min(b[0], c[kx]);
          b[1] = Math.min(b[1], c[ky]);
          b[2] = Math.max(b[2], c[kx]);
          b[3] = Math.max(b[3], c[ky]);
        }
      }
    }
    return b;
  };
  pp = null;
  paperScope = function(){
    if (!pp) {
      pp = new paper.PaperScope();
      pp.setup(new pp.Size(1, 1));
    }
    return pp;
  };
  cmdD = function(c){
    switch (c.type) {
    case 'M':
      return "M" + c.x + " " + c.y;
    case 'L':
      return "L" + c.x + " " + c.y;
    case 'Q':
      return "Q" + c.x1 + " " + c.y1 + " " + c.x + " " + c.y;
    case 'C':
      return "C" + c.x1 + " " + c.y1 + " " + c.x2 + " " + c.y2 + " " + c.x + " " + c.y;
    case 'Z':
      return "Z";
    }
  };
  toPaper = function(cmds){
    var ps;
    ps = paperScope();
    return new ps.CompoundPath({
      pathData: cmds.map(cmdD).join(' '),
      insert: false,
      fillRule: 'nonzero'
    });
  };
  fromPaper = function(item){
    var out, i$, ref$, len$, p, segs, n, j$, i, ref1$, a, b;
    out = [];
    for (i$ = 0, len$ = (ref$ = item.children
      ? item.children
      : [item]).length; i$ < len$; ++i$) {
      p = ref$[i$];
      if (p.segments && p.segments.length) {
        segs = p.segments;
        out.push({
          type: 'M',
          x: segs[0].point.x,
          y: segs[0].point.y
        });
        n = p.closed
          ? segs.length
          : segs.length - 1;
        for (j$ = 1; j$ <= n; ++j$) {
          i = j$;
          ref1$ = [segs[i - 1], segs[i % segs.length]], a = ref1$[0], b = ref1$[1];
          if (a.handleOut.isZero() && b.handleIn.isZero()) {
            out.push({
              type: 'L',
              x: b.point.x,
              y: b.point.y
            });
          } else {
            out.push({
              type: 'C',
              x: b.point.x,
              y: b.point.y,
              x1: a.point.x + a.handleOut.x,
              y1: a.point.y + a.handleOut.y,
              x2: b.point.x + b.handleIn.x,
              y2: b.point.y + b.handleIn.y
            });
          }
        }
        if (p.closed) {
          out.push({
            type: 'Z'
          });
        }
      }
    }
    return fixWinding(out);
  };
  MN = 128;
  NB = [-MN - 1, -MN, -MN + 1, -1, 1, MN - 1, MN, MN + 1];
  mcanvas = mctx = null;
  drawMask = function(list, bb){
    var s, i$, len$, ref$, cmds, op, p, j$, len1$, c, d, m, to$, k;
    if (!mcanvas) {
      mcanvas = document.createElement('canvas');
      mcanvas.width = mcanvas.height = MN;
      mctx = mcanvas.getContext('2d', {
        willReadFrequently: true
      });
    }
    mctx.globalCompositeOperation = 'source-over';
    mctx.clearRect(0, 0, MN, MN);
    s = (MN - 2) / Math.max(bb[2] - bb[0], bb[3] - bb[1], 1);
    for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
      ref$ = list[i$], cmds = ref$[0], op = ref$[1];
      p = new Path2D();
      for (j$ = 0, len1$ = cmds.length; j$ < len1$; ++j$) {
        c = cmds[j$];
        switch (c.type) {
        case 'M':
          p.moveTo(1 + (c.x - bb[0]) * s, 1 + (bb[3] - c.y) * s);
          break;
        case 'L':
          p.lineTo(1 + (c.x - bb[0]) * s, 1 + (bb[3] - c.y) * s);
          break;
        case 'Q':
          p.quadraticCurveTo(1 + (c.x1 - bb[0]) * s, 1 + (bb[3] - c.y1) * s, 1 + (c.x - bb[0]) * s, 1 + (bb[3] - c.y) * s);
          break;
        case 'C':
          p.bezierCurveTo(1 + (c.x1 - bb[0]) * s, 1 + (bb[3] - c.y1) * s, 1 + (c.x2 - bb[0]) * s, 1 + (bb[3] - c.y2) * s, 1 + (c.x - bb[0]) * s, 1 + (bb[3] - c.y) * s);
          break;
        case 'Z':
          p.closePath();
        }
      }
      mctx.globalCompositeOperation = op || 'source-over';
      mctx.fillStyle = '#000';
      mctx.fill(p, 'nonzero');
    }
    d = mctx.getImageData(0, 0, MN, MN).data;
    m = new Uint8Array(MN * MN);
    for (i$ = 0, to$ = MN * MN; i$ < to$; ++i$) {
      k = i$;
      m[k] = d[k * 4 + 3] > 127 ? 1 : 0;
    }
    return m;
  };
  maskDiff = function(m, ref){
    var ref$, n, t, c, i$, to$, y, j$, to1$, x, k, v;
    ref$ = [0, 0, 0], n = ref$[0], t = ref$[1], c = ref$[2];
    for (i$ = 1, to$ = MN - 1; i$ < to$; ++i$) {
      y = i$;
      for (j$ = 1, to1$ = MN - 1; j$ < to1$; ++j$) {
        x = j$;
        k = y * MN + x;
        if (m[k]) {
          c++;
        }
        if (ref[k]) {
          t++;
        }
        if (m[k] === ref[k]) {
          continue;
        }
        v = ref[k];
        if (NB.every(fn$)) {
          n++;
        }
      }
    }
    if (Math.abs(c - t) > t * 0.25 + 4) {
      return 1;
    }
    return n / Math.max(t, 1);
    function fn$(it){
      return ref[k + it] === v;
    }
  };
  bbOf = function(){
    var list, res$, i$, to$, b, len$, cmds, q;
    res$ = [];
    for (i$ = 0, to$ = arguments.length; i$ < to$; ++i$) {
      res$.push(arguments[i$]);
    }
    list = res$;
    b = [Infinity, Infinity, -Infinity, -Infinity];
    for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
      cmds = list[i$];
      q = bbox(cmds);
      b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])];
    }
    return b;
  };
  stats = {
    ops: 0,
    retry: 0,
    inexact: 0,
    fallback: 0,
    kinds: {}
  };
  pickBest = function(ref, bb, tries, fallback, tol, kind){
    var best, i$, len$, i, f, r, e, d;
    tol == null && (tol = 0.02);
    kind == null && (kind = 'op');
    stats.ops++;
    best = null;
    for (i$ = 0, len$ = tries.length; i$ < len$; ++i$) {
      i = i$;
      f = tries[i$];
      r = (fn$());
      if (!r) {
        continue;
      }
      d = maskDiff(drawMask([[r]], bb), ref);
      if (d <= tol) {
        if (i) {
          stats.retry++;
        }
        return r;
      }
      if (!best || d < best.d) {
        best = {
          r: r,
          d: d
        };
      }
    }
    if (fallback && (!best || best.d > tol * 5)) {
      stats.fallback++;
      stats.kinds[kind] = (stats.kinds[kind] || 0) + 1;
      return fallback();
    }
    stats.inexact++;
    if (best) {
      return best.r;
    } else {
      return [];
    }
    function fn$(){
      try {
        return f();
      } catch (e$) {
        e = e$;
        return null;
      }
    }
  };
  OPS = {
    unite: 'source-over',
    subtract: 'destination-out',
    intersect: 'destination-in',
    exclude: 'xor'
  };
  bool = function(kind, a, b){
    var bb, ref, pa, pb, pb2, tries, pkOp, fallback;
    if (!a.length) {
      return kind === 'unite' || kind === 'exclude'
        ? b
        : [];
    }
    if (!b.length) {
      return kind === 'intersect' ? [] : a;
    }
    bb = bbOf(a, b);
    ref = drawMask([[a], [b, OPS[kind]]], bb);
    pa = function(){
      return toPaper(a);
    };
    pb = function(){
      return toPaper(b);
    };
    pb2 = function(){
      return toPaper(translate(b, 0.013, 0.007));
    };
    tries = [
      function(){
        return fromPaper(pa()[kind](pb(), {
          insert: false
        }));
      }, function(){
        return fromPaper(pa()[kind](pb2(), {
          insert: false
        }));
      }
    ];
    pkOp = PK.PathOp[{
      unite: 'UNION',
      subtract: 'DIFFERENCE',
      intersect: 'INTERSECT',
      exclude: 'XOR'
    }[kind]];
    tries.push(function(){
      var ref$, x, y;
      ref$ = [toPk(a), toPk(b)], x = ref$[0], y = ref$[1];
      try {
        if (!x.op(y, pkOp)) {
          return null;
        }
        x.simplify();
        return fromPk(x);
      } finally {
        free(x, y);
      }
    });
    if (kind === 'subtract') {
      tries = [
        function(){
          var x;
          x = pa();
          return fromPaper(x.exclude(x.intersect(pb(), {
            insert: false
          }), {
            insert: false
          }));
        }, function(){
          var x;
          x = pa();
          return fromPaper(x.intersect(x.exclude(pb(), {
            insert: false
          }), {
            insert: false
          }));
        }, function(){
          var x;
          x = pa();
          return fromPaper(x.exclude(x.intersect(pb2(), {
            insert: false
          }), {
            insert: false
          }));
        }
      ].concat(tries);
    }
    fallback = (function(){
      switch (kind) {
      case 'unite':
        return function(){
          return a.concat(b);
        };
      case 'subtract':
        return function(){
          return a;
        };
      default:
        return null;
      }
    }());
    return pickBest(ref, bb, tries, fallback, 0.02, kind);
  };
  clean = function(cmds){
    var bb, ref, empty;
    if (!cmds.length) {
      return cmds;
    }
    bb = bbOf(cmds);
    ref = drawMask([[cmds]], bb);
    empty = function(){
      return new (paperScope()).CompoundPath({
        insert: false
      });
    };
    return pickBest(ref, bb, [
      function(){
        return fromPaper(toPaper(cmds).unite(empty(), {
          insert: false
        }));
      }, function(){
        var r;
        r = toPaper(cmds);
        r.resolveCrossings();
        r.reorient(true, true);
        return fromPaper(r.unite(empty(), {
          insert: false
        }));
      }, function(){
        var r;
        r = toPaper(cmds);
        return fromPaper(r.unite(toPaper(cmds), {
          insert: false
        }));
      }, function(){
        var x;
        x = toPkSimple(cmds);
        try {
          return fromPk(x);
        } finally {
          free(x);
        }
      }
    ], function(){
      return cmds;
    }, 0.02, 'clean');
  };
  uniteAll = function(list){
    list = list.filter(function(it){
      return it.length;
    });
    if (!list.length) {
      return [];
    }
    return list.slice(1).reduce(function(r, x){
      return bool('unite', r, x);
    }, list[0]);
  };
  stroke = function(cmds, w, round){
    var a, j, c, ret;
    round == null && (round = true);
    if (!cmds.length || w <= 0) {
      return [];
    }
    a = toPkSimple(cmds);
    j = round
      ? PK.StrokeJoin.ROUND
      : PK.StrokeJoin.MITER;
    c = round
      ? PK.StrokeCap.ROUND
      : PK.StrokeCap.BUTT;
    a.stroke({
      width: w,
      join: j,
      cap: c
    });
    a.simplify();
    ret = fromPk(a);
    free(a);
    return ret;
  };
  translate = function(cmds, dx, dy){
    return cmds.map(function(c){
      var r, i$, ref$, len$, ref1$, kx, ky;
      r = import$({}, c);
      for (i$ = 0, len$ = (ref$ = [['x', 'y'], ['x1', 'y1'], ['x2', 'y2']]).length; i$ < len$; ++i$) {
        ref1$ = ref$[i$], kx = ref1$[0], ky = ref1$[1];
        if (c[kx] != null) {
          r[kx] = c[kx] + dx;
          r[ky] = c[ky] + dy;
        }
      }
      return r;
    });
  };
  dilate = function(cmds, d, round){
    if (d > 0) {
      return bool('unite', cmds, stroke(cmds, 2 * d, round));
    } else {
      return cmds;
    }
  };
  erode = function(cmds, d, round){
    if (d > 0) {
      return bool('subtract', cmds, stroke(cmds, 2 * d, round));
    } else {
      return cmds;
    }
  };
  ring = function(cmds, d0, d1, round){
    var outer, f0, r;
    outer = stroke(cmds, 2 * d1, round);
    if (d0 <= 0) {
      return outer;
    }
    f0 = stats.fallback;
    r = bool('subtract', outer, stroke(cmds, 2 * d0, round));
    if (stats.fallback > f0) {
      return [];
    } else {
      return r;
    }
  };
  toPolys = function(cmds, step){
    var polys, cur, i$, len$, c, ref$, x0, y0, len, n, j$, k, t, u;
    polys = [];
    cur = null;
    for (i$ = 0, len$ = cmds.length; i$ < len$; ++i$) {
      c = cmds[i$];
      switch (c.type) {
      case 'M':
        polys.push(cur = [[c.x, c.y]]);
        break;
      case 'L':
        cur.push([c.x, c.y]);
        break;
      case 'Q':
      case 'C':
        ref$ = cur[cur.length - 1], x0 = ref$[0], y0 = ref$[1];
        len = Math.hypot(c.x1 - x0, c.y1 - y0) + (c.type === 'C'
          ? Math.hypot(c.x2 - c.x1, c.y2 - c.y1) + Math.hypot(c.x - c.x2, c.y - c.y2)
          : Math.hypot(c.x - c.x1, c.y - c.y1));
        n = Math.max(2, Math.ceil(len / step));
        for (j$ = 1; j$ <= n; ++j$) {
          k = j$;
          t = k / n;
          u = 1 - t;
          cur.push(c.type === 'Q'
            ? [u * u * x0 + 2 * u * t * c.x1 + t * t * c.x, u * u * y0 + 2 * u * t * c.y1 + t * t * c.y]
            : [u * u * u * x0 + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t * t * t * c.x, u * u * u * y0 + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t * t * t * c.y]);
        }
      }
    }
    return polys.filter(function(it){
      return it.length > 2;
    });
  };
  clipHalf = function(poly, f){
    var out, i$, len$, i, cur, prev, ref$, fc, fp;
    out = [];
    for (i$ = 0, len$ = poly.length; i$ < len$; ++i$) {
      i = i$;
      cur = poly[i$];
      prev = poly[(i + poly.length - 1) % poly.length];
      ref$ = [f(cur), f(prev)], fc = ref$[0], fp = ref$[1];
      if (fc >= 0) {
        if (fp < 0) {
          out.push(lerp(prev, cur, fp / (fp - fc)));
        }
        out.push(cur);
      } else if (fp >= 0) {
        out.push(lerp(prev, cur, fp / (fp - fc)));
      }
    }
    return out;
  };
  lerp = function(a, b, t){
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  clipBand = function(polys, n, lo, hi){
    var out, i$, len$, poly, q, j$, to$, i;
    out = [];
    for (i$ = 0, len$ = polys.length; i$ < len$; ++i$) {
      poly = polys[i$];
      q = clipHalf(poly, fn$);
      q = clipHalf(q, fn1$);
      if (q.length < 3) {
        continue;
      }
      out.push({
        type: 'M',
        x: q[0][0],
        y: q[0][1]
      });
      for (j$ = 1, to$ = q.length; j$ < to$; ++j$) {
        i = j$;
        out.push({
          type: 'L',
          x: q[i][0],
          y: q[i][1]
        });
      }
      out.push({
        type: 'Z'
      });
    }
    return out;
    function fn$(p){
      return p[0] * n[0] + p[1] * n[1] - lo;
    }
    function fn1$(p){
      return hi - p[0] * n[0] - p[1] * n[1];
    }
  };
  SS = 4;
  canvas = ctx = null;
  covCache = new WeakMap;
  coverage = function(cmds, cell){
    var m, ref$;
    if (!(m = covCache.get(cmds))) {
      covCache.set(cmds, m = {});
    }
    return (ref$ = m[cell]) != null
      ? ref$
      : m[cell] = coverageRaw(cmds, cell);
  };
  cutOf = function(cells, cut){
    var vs;
    if (!cells.length) {
      return cut;
    }
    vs = cells.map(function(it){
      return it[2];
    }).sort(function(a, b){
      return b - a;
    });
    return Math.min(cut, vs[Math.floor(vs.length * 0.05)] * 0.6);
  };
  coverageRaw = function(cmds, cell){
    var ref$, x0, y0, x1, y1, c0, c1, r0, r1, cols, rows, s, tx, ty, p, i$, len$, c, data, ret, r, j$, sum, k$, to$, j, l$, to1$, i;
    ref$ = bbox(cmds), x0 = ref$[0], y0 = ref$[1], x1 = ref$[2], y1 = ref$[3];
    if (!isFinite(x0)) {
      return [];
    }
    c0 = Math.floor(x0 / cell);
    c1 = Math.ceil(x1 / cell);
    r0 = Math.floor(y0 / cell);
    r1 = Math.ceil(y1 / cell);
    cols = c1 - c0;
    rows = r1 - r0;
    if (!canvas) {
      canvas = document.createElement('canvas');
      ctx = canvas.getContext('2d', {
        willReadFrequently: true
      });
    }
    canvas.width = cols * SS;
    canvas.height = rows * SS;
    s = SS / cell;
    tx = function(x){
      return (x - c0 * cell) * s;
    };
    ty = function(y){
      return (r1 * cell - y) * s;
    };
    p = new Path2D();
    for (i$ = 0, len$ = cmds.length; i$ < len$; ++i$) {
      c = cmds[i$];
      switch (c.type) {
      case 'M':
        p.moveTo(tx(c.x), ty(c.y));
        break;
      case 'L':
        p.lineTo(tx(c.x), ty(c.y));
        break;
      case 'Q':
        p.quadraticCurveTo(tx(c.x1), ty(c.y1), tx(c.x), ty(c.y));
        break;
      case 'C':
        p.bezierCurveTo(tx(c.x1), ty(c.y1), tx(c.x2), ty(c.y2), tx(c.x), ty(c.y));
        break;
      case 'Z':
        p.closePath();
      }
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000';
    ctx.fill(p, 'nonzero');
    data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    ret = [];
    for (i$ = 0; i$ < rows; ++i$) {
      r = i$;
      for (j$ = 0; j$ < cols; ++j$) {
        c = j$;
        sum = 0;
        for (k$ = 0, to$ = SS; k$ < to$; ++k$) {
          j = k$;
          for (l$ = 0, to1$ = SS; l$ < to1$; ++l$) {
            i = l$;
            sum += data[((r * SS + j) * canvas.width + c * SS + i) * 4 + 3];
          }
        }
        if (sum) {
          ret.push([c0 + c, r1 - r - 1, sum / (SS * SS * 255)]);
        }
      }
    }
    return ret;
  };
  PHASE = {
    name: 'Phase',
    min: 0,
    max: 100,
    step: 1,
    value: 0,
    unit: '%',
    loop: true
  };
  TAU = 2 * Math.PI;
  rand = function(seed){
    return function(){
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  };
  effects = {};
  register = function(e){
    return effects[e.key] = e;
  };
  warp = function(cmds, f, step){
    var out, cx, cy, seg, i$, len$, c, ref$, x, y, x0, y0, n;
    out = [];
    cx = cy = 0;
    seg = function(P, D, n){
      var i$, i, ref$, t0, t1, dt, a, b, da, db, p1, p2, e, results$ = [];
      for (i$ = 0; i$ < n; ++i$) {
        i = i$;
        ref$ = [i / n, (i + 1) / n], t0 = ref$[0], t1 = ref$[1];
        dt = (t1 - t0) / 3;
        ref$ = [P(t0), P(t1)], a = ref$[0], b = ref$[1];
        ref$ = [D(t0), D(t1)], da = ref$[0], db = ref$[1];
        p1 = f(a[0] + da[0] * dt, a[1] + da[1] * dt);
        p2 = f(b[0] - db[0] * dt, b[1] - db[1] * dt);
        e = f(b[0], b[1]);
        results$.push(out.push({
          type: 'C',
          x1: p1[0],
          y1: p1[1],
          x2: p2[0],
          y2: p2[1],
          x: e[0],
          y: e[1]
        }));
      }
      return results$;
    };
    for (i$ = 0, len$ = cmds.length; i$ < len$; ++i$) {
      c = cmds[i$];
      switch (c.type) {
      case 'M':
        ref$ = f(c.x, c.y), x = ref$[0], y = ref$[1];
        out.push({
          type: 'M',
          x: x,
          y: y
        });
        break;
      case 'L':
        ref$ = [cx, cy], x0 = ref$[0], y0 = ref$[1];
        n = Math.max(1, Math.ceil(Math.hypot(c.x - x0, c.y - y0) / step));
        seg(fn$, fn1$, n);
        break;
      case 'Q':
        ref$ = [cx, cy], x0 = ref$[0], y0 = ref$[1];
        n = Math.max(1, Math.ceil((Math.hypot(c.x1 - x0, c.y1 - y0) + Math.hypot(c.x - c.x1, c.y - c.y1)) / step));
        seg(fn2$, fn3$, n);
        break;
      case 'C':
        ref$ = [cx, cy], x0 = ref$[0], y0 = ref$[1];
        n = Math.max(1, Math.ceil((Math.hypot(c.x1 - x0, c.y1 - y0) + Math.hypot(c.x2 - c.x1, c.y2 - c.y1) + Math.hypot(c.x - c.x2, c.y - c.y2)) / step));
        seg(fn4$, fn5$, n);
        break;
      case 'Z':
        out.push({
          type: 'Z'
        });
      }
      if (c.x != null) {
        ref$ = [c.x, c.y], cx = ref$[0], cy = ref$[1];
      }
    }
    return out;
    function fn$(t){
      return [x0 + (c.x - x0) * t, y0 + (c.y - y0) * t];
    }
    function fn1$(){
      return [c.x - x0, c.y - y0];
    }
    function fn2$(t){
      var u;
      u = 1 - t;
      return [u * u * x0 + 2 * u * t * c.x1 + t * t * c.x, u * u * y0 + 2 * u * t * c.y1 + t * t * c.y];
    }
    function fn3$(t){
      var u;
      u = 1 - t;
      return [2 * u * (c.x1 - x0) + 2 * t * (c.x - c.x1), 2 * u * (c.y1 - y0) + 2 * t * (c.y - c.y1)];
    }
    function fn4$(t){
      var u;
      u = 1 - t;
      return [u * u * u * x0 + 3 * u * u * t * c.x1 + 3 * u * t * t * c.x2 + t * t * t * c.x, u * u * u * y0 + 3 * u * u * t * c.y1 + 3 * u * t * t * c.y2 + t * t * t * c.y];
    }
    function fn5$(t){
      var u;
      u = 1 - t;
      return [3 * u * u * (c.x1 - x0) + 6 * u * t * (c.x2 - c.x1) + 3 * t * t * (c.x - c.x2), 3 * u * u * (c.y1 - y0) + 6 * u * t * (c.y2 - c.y1) + 3 * t * t * (c.y - c.y2)];
    }
  };
  defaults = function(key){
    var n, ref$, v, resultObj$ = {};
    for (n in ref$ = effects[key].params) {
      v = ref$[n];
      resultObj$[n] = v.value;
    }
    return resultObj$;
  };
  WEIGHTCHARS = 'nolHEIu一口中永';
  weight = function(otf){
    var ws, i$, ref$, len$, ch, cmds, g, e, polys, a, j$, len1$, i, p, depth, per, k$, len2$, q;
    ws = [];
    for (i$ = 0, len$ = (ref$ = Array.from(WEIGHTCHARS)).length; i$ < len$; ++i$) {
      ch = ref$[i$];
      cmds = (fn$());
      if (!(cmds && cmds.length)) {
        continue;
      }
      polys = toPolys(cmds, otf.unitsPerEm / 50);
      a = 0;
      for (j$ = 0, len1$ = polys.length; j$ < len1$; ++j$) {
        i = j$;
        p = polys[j$];
        depth = polys.filter(fn1$).length;
        a += (depth % 2 ? -1 : 1) * Math.abs(area(p));
      }
      per = 0;
      for (j$ = 0, len1$ = polys.length; j$ < len1$; ++j$) {
        p = polys[j$];
        for (k$ = 0, len2$ = p.length; k$ < len2$; ++k$) {
          i = k$;
          q = p[k$];
          per += Math.hypot(p[(i + 1) % p.length][0] - q[0], p[(i + 1) % p.length][1] - q[1]);
        }
      }
      if (per > 0 && a > 0) {
        ws.push(2 * a / per / otf.unitsPerEm);
      }
    }
    if (!ws.length) {
      return null;
    }
    ws.sort(function(a, b){
      return a - b;
    });
    return ws[Math.floor(ws.length / 2)];
    function fn$(){
      try {
        g = otf.charToGlyph(ch);
        if (g && g.index && g.path) {
          return g.path.commands;
        } else {
          return null;
        }
      } catch (e$) {
        e = e$;
        return null;
      }
    }
    function fn1$(q, j){
      return j !== i && inside(p[0][0], p[0][1], q);
    }
  };
  ratio = function(w, ref){
    if (!w || !ref) {
      return 1;
    } else {
      return Math.min(2.5, Math.max(0.2, w / ref));
    }
  };
  adapt = function(key, params, k){
    var ret, n, ref$, v, s;
    if (!k || k === 1) {
      return params;
    }
    ret = Object.assign({}, params);
    for (n in ref$ = effects[key].params) {
      v = ref$[n];
      if (v.adapt && params[n] != null) {
        s = v.step || 1;
        ret[n] = Math.min(v.max, Math.max(v.min, Math.round(params[n] * Math.pow(k, v.adapt) / s) * s));
      }
    }
    return ret;
  };
  glyph = function(g, code, upm, key, params){
    var cmds, path;
    cmds = (g.path && g.path.commands) || [];
    path = new opentype.Path();
    path.unitsPerEm = upm;
    if (cmds.length) {
      path.commands = effects[key].run(cmds, {
        upm: upm,
        adv: g.advanceWidth,
        code: code,
        p: params
      });
    }
    return new opentype.Glyph({
      name: g.name || 'uni' + code.toString(16).toUpperCase(),
      unicode: code,
      advanceWidth: g.advanceWidth,
      path: path
    });
  };
  family = function(arg$){
    var source, key, params, codes, s, h1, h2, i$, to$, i, c, h;
    source = arg$.source, key = arg$.key, params = arg$.params, codes = arg$.codes;
    s = JSON.stringify([
      effects[key].version || 1, source, key, params, codes ? codes.slice().sort(function(a, b){
        return a - b;
      }).join(',') : 'full'
    ]);
    h1 = 0xdeadbeef;
    h2 = 0x41c6ce57;
    for (i$ = 0, to$ = s.length; i$ < to$; ++i$) {
      i = i$;
      c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
    h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
    h = 4294967296 * (2097151 & h2) + (h1 >>> 0);
    return "maketext-gen-" + (h % 281474976710656).toString(16).padStart(12, '0');
  };
  describe = function(key, params){
    var n, v;
    return (function(){
      var ref$, results$ = [];
      for (n in ref$ = effects[key].params) {
        v = ref$[n];
        if (!(v.loop || v.anim)) {
          results$.push(v.name + " " + params[n] + (v.unit || ''));
        }
      }
      return results$;
    }()).join(', ');
  };
  tick = function(){
    return new Promise(function(res){
      return setTimeout(res, 0);
    });
  };
  build = function(opt){
    var otf, key, params;
    otf = opt.otf, key = opt.key, params = opt.params;
    params = params || defaults(key);
    return init().then(function(){
      var list, i$, ref$, len$, code, g, seen, to$, i, j$, u, glyphs, step;
      list = [];
      if (opt.codes) {
        for (i$ = 0, len$ = (ref$ = opt.codes).length; i$ < len$; ++i$) {
          code = ref$[i$];
          g = otf.charToGlyph(String.fromCodePoint(code));
          if (g && (g.index || code === 32)) {
            list.push([code, g]);
          }
        }
      } else {
        seen = {};
        for (i$ = 0, to$ = otf.glyphs.length; i$ < to$; ++i$) {
          i = i$;
          g = otf.glyphs.get(i);
          for (j$ = 0, len$ = (ref$ = g.unicodes || []).length; j$ < len$; ++j$) {
            u = ref$[j$];
            if (!seen[u]) {
              seen[u] = 1;
              list.push([u, g]);
            }
          }
        }
      }
      glyphs = [new opentype.Glyph({
        name: '.notdef',
        advanceWidth: otf.unitsPerEm / 2,
        path: new opentype.Path()
      })];
      i = 0;
      step = function(){
        var end, ref$, code, g;
        end = Math.min(list.length, i + 40);
        while (i < end) {
          ref$ = list[i++], code = ref$[0], g = ref$[1];
          glyphs.push(glyph(g, code, otf.unitsPerEm, key, params));
        }
        if (opt.progress) {
          opt.progress(i, list.length);
        }
        if (i < list.length) {
          return tick().then(step);
        } else {
          return Promise.resolve();
        }
      };
      return step().then(function(){
        var names, en, lic, source;
        names = otf.names || {};
        en = function(k){
          return (names[k] || {}).en || '';
        };
        lic = opt.license || '';
        source = opt.source || en('fontFamily');
        return new opentype.Font({
          familyName: opt.name || family({
            source: source,
            key: key,
            params: params,
            codes: opt.codes
          }),
          styleName: 'Regular',
          unitsPerEm: otf.unitsPerEm,
          ascender: otf.ascender,
          descender: otf.descender,
          designer: en('designer'),
          copyright: (en('copyright') + ("\nModified with maketext.io Font Maker ( " + effects[key].name + " ).")).trim(),
          description: "Generated by maketext.io Font Maker from " + source + ", effect: " + effects[key].name + " ( " + describe(key, params) + " ). The name is derived from these settings: the same settings always make the same font, so please keep the name.",
          license: en('license') || (lic === 'OFL'
            ? 'SIL Open Font License 1.1'
            : lic === 'APACHE2' ? 'Apache License 2.0' : lic),
          licenseURL: en('licenseURL') || (lic === 'OFL'
            ? 'https://openfontlicense.org'
            : lic === 'APACHE2' ? 'https://www.apache.org/licenses/LICENSE-2.0' : ''),
          version: 'Version 1.000',
          glyphs: glyphs
        });
      });
    });
  };
  reset = function(){
    return covCache = new WeakMap;
  };
  libObj = {
    PK: PK,
    toPk: toPk,
    fromPk: fromPk,
    fixWinding: fixWinding,
    flatten: flatten,
    area: area,
    inside: inside,
    reverse: reverse,
    free: free,
    toPkSimple: toPkSimple,
    rect: rect,
    circle: circle,
    poly: poly,
    star: star,
    bbox: bbox,
    toPolys: toPolys,
    clipHalf: clipHalf,
    clipBand: clipBand,
    lerp: lerp,
    coverage: coverage,
    cutOf: cutOf,
    rand: rand,
    warp: warp,
    TAU: TAU,
    bool: bool,
    uniteAll: uniteAll,
    toPaper: toPaper,
    fromPaper: fromPaper,
    clean: clean,
    stroke: stroke,
    translate: translate,
    dilate: dilate,
    erode: erode,
    ring: ring
  };
  return window.fontMaker = {
    init: init,
    effects: effects,
    register: register,
    stats: stats,
    defaults: defaults,
    weight: weight,
    ratio: ratio,
    adapt: adapt,
    glyph: glyph,
    family: family,
    describe: describe,
    build: build,
    reset: reset,
    lib: libObj,
    PHASE: PHASE,
    TAU: TAU
  };
})();
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}