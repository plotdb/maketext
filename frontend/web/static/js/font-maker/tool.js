var slice$ = [].slice, arrayFrom$ = Array.from || function(x){return slice$.call(x);};
(function(){
  var root, $, fm, XFLBASE, LINKS, ASCII, i, key, effect, params, st, refSw, adaptOn, eff, selWeight, btnItalic, input, LARGE, COMMON, charset, setCharset, LICENSES, preview, status, say, loading, fonts, styleName, fontsReady, fontUrl, openFont, otfOf, pickStyle, italic, findStyle, syncItalic, setFont, loadFont, chooser, getChooser, toSvg, WEIGHTTEXT, measure, renderId, render, stage, ref$, SIZEMIN, SIZEMAX, SIZEAUTO, size, auto, sizeSlider, fit, draw, debouncedRender, linesTag, showLines, paramsBox, sliders, i$, n, v, resetBtn, side, save, curCodes, sourceName, busy, samples, drawSample, io;
  root = document.getElementById('fm');
  $ = function(s){
    return root.querySelector(s);
  };
  fm = window.fontMaker;
  XFLBASE = 'https://xlfont.maketext.io';
  LINKS = XFLBASE + "/links/";
  ASCII = (function(){
    var i$, results$ = [];
    for (i$ = 32; i$ < 127; ++i$) {
      i = i$;
      results$.push(String.fromCharCode(i));
    }
    return results$;
  }()).join('');
  key = root.dataset.effect;
  effect = fm.effects[key];
  params = fm.defaults(key);
  fm.init();
  st = {
    font: null,
    style: null,
    otf: null,
    xl: false,
    xfl: null,
    k: 1,
    count: 0,
    per: 0
  };
  refSw = +root.dataset.sw || null;
  adaptOn = true;
  eff = function(){
    if (adaptOn) {
      return fm.adapt(key, params, st.k);
    } else {
      return params;
    }
  };
  selWeight = $('[name=weight]');
  btnItalic = $('.fm-italic');
  input = $('[name=text]');
  LARGE = 600;
  COMMON = (function(){
    var i$, results$ = [];
    for (i$ = 0x20; i$ < 0x7f; ++i$) {
      i = i$;
      results$.push(i);
    }
    return results$;
  }()).concat((function(){
    var i$, results$ = [];
    for (i$ = 0xa0; i$ < 0x180; ++i$) {
      i = i$;
      results$.push(i);
    }
    return results$;
  }()), (function(){
    var i$, results$ = [];
    for (i$ = 0x2010; i$ < 0x2028; ++i$) {
      i = i$;
      results$.push(i);
    }
    return results$;
  }()), (function(){
    var i$, results$ = [];
    for (i$ = 0x2030; i$ < 0x203b; ++i$) {
      i = i$;
      results$.push(i);
    }
    return results$;
  }()), [0x20ac, 0x2122]);
  charset = {
    value: 'full'
  };
  setCharset = function(v, user){
    var t, i$, ref$, len$, n, results$ = [];
    if (user && v === 'full' && st.count > LARGE) {
      t = st.per ? " ( about " + Math.max(1, Math.round(st.count * st.per / 1000)) + "s )" : '';
      say("Whole font: " + st.count.toLocaleString() + " characters, takes longer to make" + t + ".");
    }
    charset.value = v;
    $('.fm-charset-name').textContent = $(".fm-charset [data-value=" + v + "]").textContent.replace(/ \(.*/, '');
    for (i$ = 0, len$ = (ref$ = root.querySelectorAll('.fm-charset .dropdown-item')).length; i$ < len$; ++i$) {
      n = ref$[i$];
      results$.push(n.classList.toggle('active', n.dataset.value === v));
    }
    return results$;
  };
  root.querySelectorAll('.fm-charset .dropdown-item').forEach(function(n){
    return n.addEventListener('click', function(e){
      e.preventDefault();
      return setCharset(n.dataset.value, true);
    });
  });
  LICENSES = {
    OFL: ['SIL Open Font License 1.1', 'https://openfontlicense.org/open-font-license-official-text/'],
    APACHE2: ['Apache License 2.0', 'https://www.apache.org/licenses/LICENSE-2.0'],
    UFL: ['Ubuntu Font Licence 1.0', 'https://ubuntu.com/legal/font-licence']
  };
  preview = $('.fm-preview');
  status = $('.fm-status');
  say = function(s){
    return status.textContent = s;
  };
  loading = function(v){
    return root.classList.toggle('fm-loading', v);
  };
  fonts = {};
  styleName = function(s){
    return s.weight + (s.style === 'italic' ? ' italic' : '');
  };
  fontsReady = ld$.fetch('/js/fonts/meta.json', {
    method: 'GET'
  }, {
    type: 'json'
  }).then(function(meta){
    var k, v, ref$;
    for (k in meta) {
      v = meta[k];
      if ((ref$ = v.license) === 'OFL' || ref$ === 'APACHE2' || ref$ === 'UFL') {
        fonts[v.name] = v;
      }
    }
    return fonts;
  });
  fontUrl = function(f, s){
    return LINKS + encodeURI(f.name + "/" + s.style + "/" + s.weight) + (s.xl ? '' : '.ttf');
  };
  openFont = function(f, s){
    return xfl.load({
      path: fontUrl(f, s),
      name: "fm-" + f.slug + "-" + s.style + "-" + s.weight
    });
  };
  otfOf = function(x, xl, text){
    return (xl
      ? x.sync(text)
      : Promise.resolve()).then(function(){
      return x.getotf();
    });
  };
  pickStyle = function(f, want){
    return f.styles.find(function(it){
      return it.style === 'normal' && it.weight === want;
    }) || f.styles.find(function(it){
      return it.style === 'normal' && it.weight === '400';
    }) || f.styles[0];
  };
  italic = false;
  findStyle = function(f, w, ita){
    return f.styles.find(function(it){
      return it.weight === w && (it.style === 'italic') === ita;
    });
  };
  syncItalic = function(f){
    var has;
    has = !!findStyle(f, selWeight.value, true);
    if (!has) {
      italic = false;
    }
    btnItalic.disabled = !has;
    btnItalic.classList.toggle('active', italic);
    return btnItalic.setAttribute('aria-pressed', '' + italic);
  };
  setFont = function(f, want){
    var weights;
    weights = Array.from(new Set(f.styles.map(function(it){
      return it.weight;
    }))).sort(function(a, b){
      return a - b;
    });
    selWeight.innerHTML = weights.map(function(it){
      return "<option value='" + it + "'>" + it + "</option>";
    }).join('');
    selWeight.value = pickStyle(f, want).weight;
    root.classList.toggle('fm-one-weight', weights.length < 2);
    root.classList.toggle('fm-no-italic', !f.styles.some(function(it){
      return it.style === 'italic';
    }));
    syncItalic(f);
    $('.fm-font-name').textContent = f.local || f.name;
    return loadFont(f);
  };
  loadFont = function(f){
    var s, xl, lic, ref$;
    s = findStyle(f, selWeight.value, italic) || findStyle(f, selWeight.value, false) || f.styles[0];
    xl = !!s.xl;
    loading(true);
    say("Loading " + (f.local || f.name) + " ...");
    st.font = f;
    st.style = s;
    st.otf = null;
    st.xl = xl;
    st.xfl = null;
    st.k = 1;
    st.count = 0;
    st.measured = false;
    $('.fm-charset-count').textContent = '';
    root.classList.toggle('fm-is-xl', xl);
    setCharset(xl ? 'text' : 'full');
    lic = $('.fm-license');
    ref$ = LICENSES[f.license] || [f.license, ''], lic.textContent = ref$[0], lic.href = ref$[1];
    lic.title = (f.local || f.name) + " is licensed under the " + lic.textContent;
    if (!input.dataset.edited) {
      input.value = f.zh ? '你好 ANY TEXT' : 'ANY TEXT ANY PLACE';
    }
    return openFont(f, s).then(function(x){
      if (st.font !== f || st.style !== s) {
        return;
      }
      st.xfl = x;
      return render();
    })['catch'](function(e){
      console.warn(e);
      loading(false);
      return say("Failed to load this font. Please try another one.");
    });
  };
  fontsReady.then(function(){
    var k, v;
    italic = root.dataset.style === 'italic';
    return setFont(fonts[root.dataset.showcase] || (function(){
      var ref$, results$ = [];
      for (k in ref$ = fonts) {
        v = ref$[k];
        results$.push(v);
      }
      return results$;
    }())[0], root.dataset.weight);
  });
  selWeight.addEventListener('change', function(){
    if (st.font) {
      syncItalic(st.font);
      return loadFont(st.font);
    }
  });
  btnItalic.addEventListener('click', function(){
    if (!st.font) {
      return;
    }
    italic = !italic;
    syncItalic(st.font);
    return loadFont(st.font);
  });
  chooser = null;
  getChooser = function(){
    var overlay, hide;
    if (chooser) {
      return chooser;
    }
    overlay = document.createElement('div');
    overlay.className = 'mt-xfc-overlay mt-xfc-hidden';
    overlay.innerHTML = document.getElementById('fm-xfc-tpl').innerHTML;
    document.body.appendChild(overlay);
    hide = function(){
      return overlay.classList.add('mt-xfc-hidden');
    };
    overlay.addEventListener('mousedown', function(e){
      if (e.target === overlay) {
        return hide();
      }
    });
    chooser = {
      overlay: overlay,
      hide: hide,
      xfc: new xfc({
        root: overlay.querySelector('.xfc'),
        meta: XFLBASE + "/meta",
        links: LINKS.replace(/\/$/, ''),
        initRender: false
      })
    };
    chooser.xfc.on('choose', function(font){
      var f, ref$;
      hide();
      if (!font) {
        return;
      }
      if (!(f = fonts[font.name])) {
        return say(font.name + " can't be used here. Please choose another font.");
      }
      return setFont(f, (ref$ = st.style) != null ? ref$.weight : void 8) || '400';
    });
    chooser.rendered = Promise.all([chooser.xfc.init(), fontsReady]).then(function(){
      chooser.xfc.meta.family = chooser.xfc.meta.family.filter(function(it){
        return fonts[it.n];
      });
      return chooser.xfc.render();
    });
    chooser.rendered['catch'](function(e){
      return console.warn("[font-maker] font chooser:", e);
    });
    return chooser;
  };
  $('.fm-font-btn').addEventListener('click', function(){
    return getChooser().overlay.classList.remove('mt-xfc-hidden');
  });
  setTimeout(function(){
    return getChooser();
  }, 2500);
  toSvg = function(otf, text, p, label){
    var upm, h, cache, lines, w, d, i$, len$, i, l, j$, ref$, len1$, ref1$, ng, x;
    upm = otf.unitsPerEm;
    h = otf.ascender - otf.descender;
    cache = {};
    lines = (text || ' ').split(/\r?\n/).map(function(line){
      var x, gs, i$, ref$, len$, ch, g, h0, e, code;
      x = 0;
      gs = [];
      for (i$ = 0, len$ = (ref$ = Array.from(line)).length; i$ < len$; ++i$) {
        ch = ref$[i$];
        g = (fn$());
        code = ch.codePointAt(0);
        if (!g || !g.index && code !== 32) {
          x += upm / 2;
          continue;
        }
        gs.push([cache[code] || (cache[code] = fm.glyph(g, code, upm, key, p)), x]);
        x += g.advanceWidth;
      }
      return {
        gs: gs,
        w: x
      };
      function fn$(){
        try {
          h0 = otf.charToGlyph(ch);
          if (h0.path) {
            return h0;
          } else {
            return null;
          }
        } catch (e$) {
          e = e$;
          return null;
        }
      }
    });
    w = Math.max.apply(Math, [1].concat(arrayFrom$(lines.map(function(it){
      return it.w;
    }))));
    d = [];
    for (i$ = 0, len$ = lines.length; i$ < len$; ++i$) {
      i = i$;
      l = lines[i$];
      for (j$ = 0, len1$ = (ref$ = l.gs).length; j$ < len1$; ++j$) {
        ref1$ = ref$[j$], ng = ref1$[0], x = ref1$[1];
        d.push(ng.getPath(x + (w - l.w) / 2, otf.ascender + i * h, upm).toPathData(1));
      }
    }
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + w + " " + h * lines.length + "\" preserveAspectRatio=\"xMidYMid meet\" role=\"img\" aria-label=\"" + label + "\"><path fill=\"currentColor\" d=\"" + d.join(' ') + "\"/></svg>";
  };
  WEIGHTTEXT = 'nolHE';
  measure = function(otf){
    var seen, i$, to$, i, j$, ref$, len$, u;
    st.measured = true;
    st.k = fm.ratio(fm.weight(otf), refSw);
    $('.fm-adapt').title = "Scale line widths, gaps and grid to this font's stroke weight ( " + st.k.toFixed(2) + " x the default font )";
    if (st.xl) {
      return;
    }
    seen = {};
    for (i$ = 0, to$ = otf.glyphs.length; i$ < to$; ++i$) {
      i = i$;
      for (j$ = 0, len$ = (ref$ = otf.glyphs.get(i).unicodes || []).length; j$ < len$; ++j$) {
        u = ref$[j$];
        seen[u] = 1;
      }
    }
    st.count = Object.keys(seen).length;
    $('.fm-charset-count').textContent = " ( " + st.count.toLocaleString() + " characters )";
    return setCharset(st.count > LARGE ? 'common' : 'full');
  };
  renderId = 0;
  render = function(){
    var id;
    if (!st.xfl) {
      return;
    }
    id = ++renderId;
    return Promise.all([fm.init(), otfOf(st.xfl, st.xl, (input.value || ' ') + WEIGHTTEXT)]).then(function(arg$){
      var _, otf;
      _ = arg$[0], otf = arg$[1];
      if (id !== renderId) {
        return;
      }
      st.otf = otf;
      if (!st.measured) {
        measure(otf);
      }
      draw();
      return loading(false);
    })['catch'](function(e){
      console.warn(e);
      loading(false);
      return say("Preview failed: " + (e.message || e));
    });
  };
  stage = $('.fm-stage');
  ref$ = [24, 320, 160], SIZEMIN = ref$[0], SIZEMAX = ref$[1], SIZEAUTO = ref$[2];
  size = SIZEAUTO;
  auto = true;
  sizeSlider = new ldslider({
    root: $('.fm-field-size .ldrs'),
    min: SIZEMIN,
    max: SIZEMAX,
    step: 1,
    from: size,
    unit: 'px'
  });
  fit = function(){
    var svg, ref$, _, w, h, upm, k;
    if (!(svg = stage.querySelector('svg')) || !st.otf) {
      return;
    }
    ref$ = svg.getAttribute('viewBox').split(' ').map(function(it){
      return +it;
    }), _ = ref$[0], _ = ref$[1], w = ref$[2], h = ref$[3];
    upm = st.otf.unitsPerEm;
    if (auto) {
      size = Math.max(SIZEMIN, Math.min(SIZEAUTO, Math.floor((stage.clientWidth - 48) * upm / w)));
      sizeSlider.set(size);
    }
    k = size / upm;
    return ref$ = svg.style, ref$.width = w * k + "px", ref$.height = h * k + "px", ref$;
  };
  sizeSlider.on('change', function(it){
    if (it !== size) {
      auto = false;
      size = it;
      return fit();
    }
  });
  window.addEventListener('resize', function(){
    if (auto) {
      return fit();
    }
  });
  draw = function(){
    var t0, n;
    t0 = performance.now();
    stage.innerHTML = toSvg(st.otf, input.value, eff(), 'preview');
    if (n = Array.from(input.value).filter(function(it){
      return !/\s/.test(it);
    }).length) {
      st.per = (performance.now() - t0) / n;
    }
    fit();
    return say((st.font.local || st.font.name) + " " + styleName(st.style) + " · " + effect.name);
  };
  debouncedRender = function(){
    var h;
    h = null;
    return function(){
      clearTimeout(h);
      return h = setTimeout(render, 120);
    };
  }();
  linesTag = $('.fm-text-lines');
  showLines = function(){
    var n;
    n = input.value.split(/\n/).length;
    return linesTag.textContent = n > 1 ? n + " lines" : '';
  };
  input.addEventListener('input', function(){
    input.dataset.edited = 1;
    showLines();
    return debouncedRender();
  });
  input.addEventListener('keydown', function(it){
    if (it.key === 'Escape') {
      return input.blur();
    }
  });
  input.addEventListener('blur', function(){
    input.scrollTop = 0;
    return input.scrollLeft = 0;
  });
  paramsBox = $('.fm-params');
  sliders = [];
  for (i$ in ref$ = effect.params) {
    n = i$;
    v = ref$[i$];
    if (!(v.loop || v.anim)) {
      (fn$.call(this, n, v));
    }
  }
  resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'btn btn-sm btn-link fm-reset';
  resetBtn.innerHTML = '<i class="fa fa-undo"></i> Reset';
  resetBtn.addEventListener('click', function(){
    var d, i$, ref$, len$, ref1$, n, s;
    d = fm.defaults(key);
    for (i$ = 0, len$ = (ref$ = sliders).length; i$ < len$; ++i$) {
      ref1$ = ref$[i$], n = ref1$.n, s = ref1$.s;
      s.set(d[n]);
      params[n] = d[n];
    }
    return render();
  });
  side = document.createElement('div');
  side.className = 'fm-side';
  side.innerHTML = '<label class="fm-adapt"><input type="checkbox" checked> Fit stroke weight</label>';
  side.querySelector('input').addEventListener('change', function(it){
    adaptOn = it.target.checked;
    return render();
  });
  side.appendChild(resetBtn);
  paramsBox.appendChild(side);
  paramsBox.style.setProperty('--n', Math.max(sliders.length, 3));
  save = function(buf, name){
    var a, url;
    a = document.createElement('a');
    a.href = url = URL.createObjectURL(new Blob([buf], {
      type: 'font/ttf'
    }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return setTimeout(function(){
      return URL.revokeObjectURL(url);
    }, 10000);
  };
  curCodes = function(){
    var text;
    if (charset.value === 'full' && !st.xl) {
      return null;
    }
    text = Array.from(input.value.replace(/[\r\n]/g, '') + ASCII).map(function(it){
      return it.codePointAt(0);
    });
    return Array.from(new Set(charset.value === 'common' && !st.xl ? COMMON.concat(text) : text));
  };
  sourceName = function(){
    return st.font.name + " " + styleName(st.style);
  };
  $('.fm-license-btn').addEventListener('click', function(){
    var m, ref$, name, href;
    if (!st.font) {
      return;
    }
    m = document.getElementById('fm-license-modal');
    ref$ = LICENSES[st.font.license] || [st.font.license, ''], name = ref$[0], href = ref$[1];
    m.querySelector('.fm-lic-font').textContent = (st.font.local || st.font.name) + " " + styleName(st.style);
    ref$ = m.querySelector('.fm-lic-license');
    ref$.textContent = name;
    ref$.href = href;
    return m.querySelector('.fm-lic-family').textContent = fm.family({
      source: sourceName(),
      key: key,
      params: eff(),
      codes: curCodes()
    });
  });
  busy = false;
  $('.fm-download').addEventListener('click', function(){
    var text, t0, f, src;
    if (busy || !st.xfl) {
      return;
    }
    busy = true;
    root.classList.add('fm-busy');
    text = input.value;
    t0 = performance.now();
    f = st.font;
    src = st.xl
      ? otfOf(st.xfl, st.xl, text + ASCII).then(function(otf){
        return {
          otf: otf
        };
      })
      : fetch(fontUrl(f, st.style)).then(function(r){
        if (r.ok) {
          return r.arrayBuffer();
        } else {
          return Promise.reject(new Error("can't load the font ( " + r.status + " )"));
        }
      }).then(function(buf){
        return {
          buf: buf
        };
      });
    return src.then(function(o){
      return fm.build(import$(o, {
        key: key,
        params: eff(),
        codes: curCodes(),
        source: sourceName(),
        license: f.license,
        progress: function(i, n){
          return say("Making your font ... " + i + " / " + n);
        }
      }));
    }).then(function(ret){
      var buf, fam, ff;
      buf = ret.buffer;
      fam = ret.family;
      save(buf, fam.replace(/\s+/g, '') + '.ttf');
      if (window.gtag) {
        gtag('event', 'download', {
          format: 'ttf',
          from: 'font_maker',
          effect: key,
          font: f.name
        });
      }
      if (ret.errors.length) {
        console.warn("[font-maker] " + ret.errors.length + " glyphs left empty:", ret.errors.slice(0, 5));
      }
      ff = new FontFace(fam, buf);
      ff.load().then(function(){
        document.fonts.add(ff);
        $('.fm-try').style.fontFamily = "\"" + fam + "\"";
        $('.fm-try').textContent = text || 'ANY TEXT ANY PLACE';
        return root.classList.add('fm-has-try');
      });
      return say("Done: " + fam + ", " + (ret.glyphs - 1) + " glyphs, " + Math.round(buf.byteLength / 1024) + " KB, " + ((performance.now() - t0) / 1000).toFixed(1) + "s");
    })['catch'](function(e){
      console.warn(e);
      return say("Failed to make the font: " + (e.message || e));
    })['finally'](function(){
      busy = false;
      return root.classList.remove('fm-busy');
    });
  });
  samples = Array.from(document.querySelectorAll('.fm-sample'));
  drawSample = function(node){
    var ref$, font, weight, text, p;
    ref$ = node.dataset, font = ref$.font, weight = ref$.weight, text = ref$.text;
    p = import$(import$({}, fm.defaults(key)), JSON.parse(node.dataset.params || '{}'));
    return fontsReady.then(function(){
      var f, s;
      if (!(f = fonts[font])) {
        return Promise.reject(new Error("font not found: " + font));
      }
      s = pickStyle(f, weight);
      return Promise.all([
        fm.init(), openFont(f, s).then(function(x){
          return otfOf(x, !!s.xl, text);
        })
      ]);
    }).then(function(arg$){
      var _, otf;
      _ = arg$[0], otf = arg$[1];
      return node.querySelector('.fm-sample-img').innerHTML = toSvg(otf, text, fm.adapt(key, p, fm.ratio(fm.weight(otf), refSw)), text);
    })['catch'](function(e){
      return console.warn("[font-maker] sample:", e);
    });
  };
  if (samples.length && window.IntersectionObserver) {
    io = new IntersectionObserver(function(list){
      if (!list.some(function(it){
        return it.isIntersecting;
      })) {
        return;
      }
      io.disconnect();
      return samples.reduce(function(p, n){
        return p.then(function(){
          return drawSample(n);
        });
      }, Promise.resolve());
    }, {
      rootMargin: '200px'
    });
    return io.observe($('.fm-samples'));
  }
  function fn$(n, v){
    var row, s;
    row = document.createElement('div');
    row.className = 'fm-param';
    row.innerHTML = "<small>" + v.name + "</small><div class='ldrs tone'></div>";
    paramsBox.appendChild(row);
    s = new ldslider({
      root: row.querySelector('.ldrs'),
      min: v.min,
      max: v.max,
      step: v.step,
      from: params[n],
      unit: v.unit || ''
    });
    sliders.push({
      n: n,
      s: s
    });
    s.on('change', function(it){
      if (params[n] === it) {
        return;
      }
      params[n] = it;
      return debouncedRender();
    });
  }
})();
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}