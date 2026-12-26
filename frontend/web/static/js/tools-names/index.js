(function(){
  var tool, cfg, ui, $, res, selCountry, selEra, selCount, chkMiddle, cache, names, seg, i$, ref$, len$, g, val, country, load, pick, fillEras, fillOpts, one, render, msg, generate, copy, toast, timer, notify, doCopy, view, s;
  tool = document.querySelector('.mt-ng-tool');
  if (!tool) {
    return;
  }
  cfg = JSON.parse(document.getElementById('ng-cfg').textContent);
  ui = cfg.ui;
  $ = function(s){
    return tool.querySelector(s);
  };
  res = $('.mt-ng2-res');
  selCountry = $('select[name=country]');
  selEra = $('select[name=era]');
  selCount = $('select[name=count]');
  chkMiddle = $('input[name=middle]');
  cache = {};
  names = [];
  seg = {};
  for (i$ = 0, len$ = (ref$ = tool.querySelectorAll('.mt-ng-seg[data-name]')).length; i$ < len$; ++i$) {
    g = ref$[i$];
    (fn$.call(this, g));
  }
  val = function(k){
    return seg[k].dataset.value;
  };
  country = function(){
    return tool.dataset.country || selCountry.value;
  };
  load = function(c){
    if (cache[c]) {
      return cache[c];
    }
    return cache[c] = fetch("/js/names/" + c + ".json").then(function(r){
      if (r.ok) {
        return r.json();
      } else {
        return Promise.reject(new Error(r.status));
      }
    })['catch'](function(e){
      delete cache[c];
      return Promise.reject(e);
    });
  };
  pick = function(o, style){
    var key, sum, cum, r, ref$, lo, hi, mid;
    key = "_c" + style;
    if (!o[key]) {
      sum = 0;
      o[key] = o.w.map(function(w){
        return sum += style === 'rare'
          ? 1
          : style === 'mixed' ? Math.sqrt(w) : w;
      });
    }
    cum = o[key];
    r = Math.random() * cum[cum.length - 1];
    ref$ = [0, cum.length - 1], lo = ref$[0], hi = ref$[1];
    while (lo < hi) {
      mid = lo + hi >> 1;
      if (cum[mid] > r) {
        hi = mid;
      } else {
        lo = mid + 1;
      }
    }
    return o.n[lo];
  };
  fillEras = function(d){
    var wrap, old, i$, ref$, len$, e, opt;
    wrap = $('.mt-ng-era');
    old = selEra.value;
    selEra.innerHTML = '';
    for (i$ = 0, len$ = (ref$ = d.eras).length; i$ < len$; ++i$) {
      e = ref$[i$];
      opt = document.createElement('option');
      opt.value = e.key;
      opt.textContent = e.from != null
        ? ui["era-range"].replace('%s', e.from + "–" + e.to)
        : ui["era-pre"].replace('%s', e.to + 1);
      selEra.appendChild(opt);
    }
    if (d.eras.some(function(e){
      return e.key === old;
    })) {
      selEra.value = old;
    }
    return wrap.hidden = !d.eras.length;
  };
  fillOpts = function(c, d){
    var conf;
    conf = cfg.countries[c] || {};
    $('.mt-ng-format').hidden = !d.last;
    return $('.mt-ng-middle').hidden = !(d.middle && conf.middle);
  };
  one = function(c, d){
    var conf, style, sex, era, src, first, parts, m, i$, i, mid, a, b;
    conf = cfg.countries[c] || {};
    style = val('style');
    sex = val('sex');
    if (sex === 'any') {
      sex = Math.random() < 0.5 ? 'f' : 'm';
    }
    era = d.eras.length ? selEra.value : 'all';
    src = d.first[sex][era] || d.first[sex][Object.keys(d.first[sex])[0]];
    first = pick(src, style);
    parts = [first];
    if (d.middle && conf.middle && chkMiddle.checked) {
      m = d.middle[sex].all;
      for (i$ = 0; i$ < 10; ++i$) {
        i = i$;
        if ((mid = pick(m, style)) !== first) {
          break;
        }
      }
      parts.push(mid);
    }
    if (d.last && val('format') === 'full') {
      a = pick(d.last, style);
      parts.push(a);
      if (conf.surname === 'spanish') {
        for (i$ = 0; i$ < 10; ++i$) {
          i = i$;
          if ((b = pick(d.last, style)) !== a) {
            break;
          }
        }
        parts.push(b);
      }
    }
    return {
      name: parts.join(' '),
      sex: sex,
      first: first
    };
  };
  render = function(){
    var sex;
    sex = {
      f: ui.female,
      m: ui.male
    };
    return view.set(names.map(function(it){
      return {
        text: it.name,
        note: sex[it.sex],
        face: [it.sex + ":" + it.first],
        cls: " is-" + it.sex
      };
    }));
  };
  msg = function(text){
    res.innerHTML = '<p class="mt-ng-msg text-muted"></p>';
    return res.firstChild.textContent = text;
  };
  generate = function(){
    var c;
    c = country();
    if (!c) {
      return;
    }
    return load(c).then(function(d){
      var n, seen, tries, x;
      if (c !== country()) {
        return;
      }
      fillEras(d);
      fillOpts(c, d);
      n = +selCount.value || 10;
      seen = {};
      names = [];
      tries = 0;
      while (names.length < n && tries++ < n * 20) {
        x = one(c, d);
        if (seen[x.name]) {
          continue;
        }
        seen[x.name] = true;
        names.push(x);
      }
      return view.load("country-" + c).then(render);
    })['catch'](function(){
      return msg(ui["load-failed"]);
    });
  };
  copy = function(text){
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(res, rej){
      var ta, ref$, ok, e;
      ta = document.createElement('textarea');
      ta.value = text;
      ref$ = ta.style;
      ref$.position = 'fixed';
      ref$.top = 0;
      ref$.opacity = 0;
      document.body.appendChild(ta);
      ta.select();
      ok = (function(){
        try {
          return document.execCommand('copy');
        } catch (e$) {
          e = e$;
          return false;
        }
      }());
      document.body.removeChild(ta);
      if (ok) {
        return res();
      } else {
        return rej();
      }
    });
  };
  toast = document.createElement('div');
  toast.className = 'mt-ng-toast';
  document.body.appendChild(toast);
  timer = null;
  notify = function(text){
    toast.textContent = text;
    toast.classList.add('on');
    clearTimeout(timer);
    return timer = setTimeout(function(){
      return toast.classList.remove('on');
    }, 1600);
  };
  doCopy = function(text, label){
    return copy(text).then(function(){
      return notify(ui.copied + ": " + label);
    })['catch'](function(){
      return notify(ui.failed);
    });
  };
  view = ngFace({
    el: res,
    menu: tool.querySelector('.mt-ng2-allw'),
    view: tool.querySelector('.mt-ng2-view'),
    viewBox: tool.querySelector('.mt-ng2-viewbox'),
    copy: function(s, label){
      return doCopy(s, label) || s;
    },
    label: function(n){
      return n + "";
    },
    meta: function(){
      return (cfg.countries[country()] || {}).name;
    }
  });
  $('.mt-ng-go').addEventListener('click', generate);
  for (i$ = 0, len$ = (ref$ = [selEra, selCount, chkMiddle]).length; i$ < len$; ++i$) {
    s = ref$[i$];
    s.addEventListener('change', generate);
  }
  if (selCountry) {
    selCountry.addEventListener('change', function(){
      selEra.value = '';
      return generate();
    });
  }
  return generate();
  function fn$(g){
    seg[g.dataset.name] = g;
    g.dataset.value = (g.querySelector('.btn-dark') || g.querySelector('button')).dataset.v;
    g.addEventListener('click', function(e){
      var b, i$, ref$, len$, x;
      b = e.target.closest('button');
      if (!b) {
        return;
      }
      for (i$ = 0, len$ = (ref$ = g.querySelectorAll('button')).length; i$ < len$; ++i$) {
        x = ref$[i$];
        x.classList.toggle('btn-dark', x === b);
        x.classList.toggle('btn-outline-dark', x !== b);
      }
      g.dataset.value = b.dataset.v;
      return generate();
    });
  }
})();