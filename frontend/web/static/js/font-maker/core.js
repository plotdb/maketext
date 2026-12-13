(function(){
  var L, toPolys, inside, area, init, PHASE, TAU, effects, register, defaults, WEIGHTCHARS, weight, ratio, adapt, glyph, family, describe, build;
  L = xfcraft.lib;
  toPolys = L.toPolys, inside = L.inside, area = L.area;
  init = function(lib){
    lib == null && (lib = '/assets/lib/pathkit-wasm/main/');
    return xfcraft.init({
      wasm: lib
    });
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
  effects = {};
  register = function(e){
    return effects[e.key] = e;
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
  build = function(opt){
    var key, params;
    key = opt.key;
    params = opt.params || defaults(key);
    return init().then(function(){
      var font, lic, source;
      font = xfcraft.open(opt.buf || opt.otf);
      lic = opt.license || '';
      source = opt.source || font.names.family;
      return xfcraft.make({
        font: font,
        effect: {
          run: effects[key].run
        },
        params: params,
        codes: opt.codes,
        progress: opt.progress,
        name: {
          family: opt.name || family({
            source: source,
            key: key,
            params: params,
            codes: opt.codes
          }),
          copyright: "Modified with maketext.io Font Maker ( " + effects[key].name + " ).",
          description: "Generated by maketext.io Font Maker from " + source + ", effect: " + effects[key].name + " ( " + describe(key, params) + " ). The name is derived from these settings: the same settings always make the same font, so please keep the name.",
          license: lic === 'OFL'
            ? 'SIL Open Font License 1.1'
            : lic === 'APACHE2' ? 'Apache License 2.0' : lic,
          licenseURL: lic === 'OFL'
            ? 'https://openfontlicense.org'
            : lic === 'APACHE2' ? 'https://www.apache.org/licenses/LICENSE-2.0' : ''
        }
      });
    });
  };
  return window.fontMaker = {
    init: init,
    effects: effects,
    register: register,
    stats: L.stats,
    defaults: defaults,
    weight: weight,
    ratio: ratio,
    adapt: adapt,
    glyph: glyph,
    family: family,
    describe: describe,
    build: build,
    reset: L.reset,
    lib: L,
    PHASE: PHASE,
    TAU: TAU
  };
})();