window.idle = function(cb, timeout){
  var run;
  timeout == null && (timeout = 2000);
  run = function(){
    if (window.requestIdleCallback) {
      return requestIdleCallback(cb, {
        timeout: timeout
      });
    } else {
      return setTimeout(cb, 200);
    }
  };
  if (document.readyState === 'complete') {
    return run();
  } else {
    return window.addEventListener('load', run);
  }
};
window.mtTrack = function(name, params){
  params == null && (params = {});
  if (typeof gtag === 'function') {
    return gtag('event', name, params);
  }
};
window.mtTextStyle = {
  lineHeight: 1.2
};
window.mtSetText = function(node, value){
  var lines, x, i$, len$, i, line, t, lh, results$ = [];
  lines = (value + "").split(/\r?\n/);
  node.dataset.mtText = value;
  if (lines.length < 2) {
    return node.textContent = value;
  }
  node.textContent = '';
  x = node.getAttribute('x') || 0;
  for (i$ = 0, len$ = lines.length; i$ < len$; ++i$) {
    i = i$;
    line = lines[i$];
    t = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
    t.setAttribute('x', x);
    lh = mtTextStyle.lineHeight;
    t.setAttribute('dy', (i === 0 ? -(lines.length - 1) / 2 * lh : lh) + "em");
    t.textContent = line || ' ';
    results$.push(node.appendChild(t));
  }
  return results$;
};
window.mtTextLines = function(node){
  var ref$;
  return (((ref$ = node.dataset.mtText) != null
    ? ref$
    : node.textContent) + "").split(/\r?\n/);
};
history.scrollRestoration = 'manual';
$(document).ready(function(){
  var svgHtml, stageBg, editor, gallery, updateText, scrollto, landingInput, hasStar, galleryRows, initSlider, initColorpicker, openEffect, clusterize, onScroll, scrollPending, maketext, queries, i$, ref$, len$, ref1$, id, name, opt, d;
  svgHtml = function(e){
    return e.html.replace("<svg", "<svg width='100%' height='100%'");
  };
  stageBg = function(){
    var ed, svg, c;
    ed = document.querySelector('#editor');
    svg = document.querySelector('#cooltext svg');
    c = svg && document.body.classList.contains('editing') ? getComputedStyle(svg).backgroundColor : '';
    return ed.style.background = !c || c === 'rgba(0, 0, 0, 0)' || c === 'transparent' ? '' : c;
  };
  window.editor = editor = {
    effects: effects,
    toggle: function(v){
      var svg;
      if (v == null) {
        v = !document.body.classList.contains('editing');
      }
      document.body.classList[!v ? 'remove' : 'add']('editing');
      if (!v) {
        svg = document.querySelector('#cooltext svg');
        svg.parentNode.removeChild(svg);
        document.querySelector('#cooltext').style.height = '';
        return stageBg();
      }
    },
    config: {
      cur: {
        fontSize: 64
      },
      old: {}
    }
  };
  gallery = {
    state: {
      fontSize: 64,
      font: null,
      lineHeight: 1.2,
      letterSpacing: 0
    },
    ver: 0,
    queue: [],
    timer: null,
    running: false
  };
  gallery.stale = function(item){
    return +(item.dataset.v || 0) !== this.ver;
  };
  gallery.sync = function(item){
    var ver, type, this$ = this;
    ver = this.ver;
    type = item.dataset.type;
    return Promise.all([
      mteffect.load(type), mtFont.of(type)['catch'](function(){
        return null;
      })
    ]).then(function(arg$){
      var e, font, inner, ref$, text, fontSize, background, letterSpacing;
      e = arg$[0], font = arg$[1];
      inner = item.querySelector('.inner');
      if (!inner.querySelector('svg')) {
        inner.insertAdjacentHTML('beforeend', svgHtml(e));
      }
      if (font) {
        mtFont.apply(item, font);
      }
      item.classList.add('live');
      ref$ = this$.state, text = ref$.text, fontSize = ref$.fontSize, background = ref$.background, letterSpacing = ref$.letterSpacing;
      Array.from(item.querySelectorAll('text')).map(function(it){
        var ref$;
        return mtSetText(it, text != null
          ? text
          : (ref$ = it.dataset.mtText) != null
            ? ref$
            : it.textContent);
      });
      Array.from(item.querySelectorAll('text')).map(function(it){
        return it.style.letterSpacing = +letterSpacing ? letterSpacing + "em" : '';
      });
      if (fontSize != null) {
        Array.from(item.querySelectorAll('text')).map(function(it){
          return it.style.fontSize = fontSize + "px";
        });
      }
      if (background != null) {
        item.querySelector('svg').style.background = background;
      }
      return item.dataset.v = ver;
    })['catch'](function(e){
      return console.warn("[maketext] gallery:", e);
    });
  };
  gallery.fallback = function(img){
    var item;
    item = img.closest('.item');
    item.dataset.v = -1;
    return this.enqueue(item.closest('.line'));
  };
  gallery.enqueue = function(line){
    var i$, ref$, len$, item;
    for (i$ = 0, len$ = (ref$ = Array.from(line.querySelectorAll('.item'))).length; i$ < len$; ++i$) {
      item = ref$[i$];
      if (this.stale(item) && !in$(item, this.queue)) {
        this.queue.push(item);
      }
    }
    return this.run();
  };
  gallery.run = function(){
    var step, this$ = this;
    if (this.running) {
      return;
    }
    this.running = true;
    step = function(){
      var item;
      while ((item = this$.queue.shift()) && !this$.stale(item)) {}
      if (!item) {
        return this$.running = false;
      }
      return this$.sync(item).then(function(){
        return requestAnimationFrame(step);
      });
    };
    return requestAnimationFrame(step);
  };
  gallery.set = function(k, v){
    var this$ = this;
    if (this.state[k] === v) {
      return;
    }
    this.state[k] = v;
    this.ver++;
    clearTimeout(this.timer);
    return this.timer = setTimeout(function(){
      return Array.from(document.querySelectorAll('.gallery .line')).filter(function(it){
        return it.style.visibility === 'visible';
      }).map(function(it){
        return this$.enqueue(it);
      });
    }, 120);
  };
  editor.gallery = gallery;
  updateText = function(node){
    var textInput, value;
    node = node || document.querySelector('#text-input');
    textInput = document.querySelector('#text-input');
    value = node.value || 'Hello World!';
    gallery.set('text', value);
    Array.from(document.querySelectorAll('#cooltext svg:not(.mt-frames-ghost) text')).map(function(it){
      return mtSetText(it, value);
    });
    if (textInput.value !== value && node !== textInput) {
      textInput.value = value;
    }
    return mtFrame.refresh();
  };
  window.scrollto = scrollto = function(node){
    return $('html,body').animate({
      scrollTop: $(node).offset().top
    }, 300);
  };
  landingInput = document.querySelector('#landing input');
  landingInput.addEventListener('input', function(){
    return updateText(this);
  });
  landingInput.addEventListener('keydown', function(e){
    var btn;
    if (e.keyCode !== 13 || e.isComposing) {
      return;
    }
    if (btn = document.querySelector('#landing.mt-effect-hero .btn-action')) {
      return btn.click();
    } else {
      return scrollto('#top');
    }
  });
  document.querySelector('#text-input').addEventListener('input', function(){
    return updateText(this);
  });
  (function(){
    var n;
    n = document.querySelector('#text-input');
    n.addEventListener('focus', function(){
      return n.parentNode.classList.add('open');
    });
    return n.addEventListener('blur', function(){
      return n.parentNode.classList.remove('open');
    });
  })();
  editor.update = function(name, value){
    var svg;
    this.config.old = JSON.parse(JSON.stringify(this.config.cur));
    this.config.cur[name] = value;
    svg = document.querySelector('#cooltext svg');
    if (document.body.classList.contains('editing')) {
      this.effects[effects.type].js.watch(this.config.cur, this.config.old, svg);
      if (name === 'background') {
        svg.style.background = value;
        stageBg();
      }
      if (name === 'fontSize') {
        Array.from(svg.querySelectorAll('text')).map(function(it){
          return it.style.fontSize = value + "px";
        });
      }
      if (name === 'lineHeight') {
        mtTextStyle.lineHeight = value;
        Array.from(svg.querySelectorAll('text')).map(function(it){
          var ref$;
          return mtSetText(it, (ref$ = it.dataset.mtText) != null
            ? ref$
            : it.textContent);
        });
      }
      if (name === 'letterSpacing') {
        Array.from(svg.querySelectorAll('text')).map(function(it){
          return it.style.letterSpacing = +value ? value + "em" : '';
        });
      }
      mtPattern.apply(svg);
      mtFrame.refresh();
      return;
    }
    if (name === 'lineHeight') {
      mtTextStyle.lineHeight = value;
    }
    if (name === 'fontSize' || name === 'background' || name === 'lineHeight' || name === 'letterSpacing') {
      return gallery.set(name, value);
    }
  };
  gallery.cols = function(){
    if (window.innerWidth >= 992) {
      return 3;
    } else if (window.innerWidth >= 576) {
      return 2;
    } else {
      return 1;
    }
  };
  hasStar = !!document.querySelector('#mt-core-scripts');
  galleryRows = function(keys){
    var list, res$, i$, ref$, k, len$, html, cols, d, thumb, link, item, desc, demo, to$, i, code, j$, j, star, num;
    res$ = [];
    for (i$ = 0, len$ = (ref$ = keys || (fn$())).length; i$ < len$; ++i$) {
      k = ref$[i$];
      if (effects[k]) {
        res$.push([k, effects[k]]);
      }
    }
    list = res$;
    html = [];
    cols = gallery.cols();
    for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
      d = list[i$];
      if (d[1].page && !keys) {
        thumb = "<img class=\"thumb\" src=\"/assets/thumb/" + d[0] + ".webp\" loading=\"lazy\" alt=\"" + (d[1].name || d[0]) + "\"\nonerror=\"editor.gallery.fallback(this)\">";
        link = "<a class=\"mt-effect-link\" href=\"" + d[1].page + "\" title=\"" + (d[1].name || d[0]) + "\">&#8599;</a>";
        item = "<div class=\"item\" data-type=\"" + d[0] + "\"><div class=\"inner\" style=\"background:" + d[1].bk + "\">" + thumb + "</div>" + link + "</div>";
        desc = "<div class=\"mt-tool-desc\" data-type=\"" + d[0] + "\"><div class=\"mt-tool-name\">" + (d[1].name || d[0]) + "</div><div>" + (d[1].desc || '') + "</div></div>";
        html.push("<div class=\"line c" + cols + " mt-tool-line\" style=\"visibility:hidden\">" + item + desc + "</div>");
      }
    }
    if (!keys && hasStar) {
      demo = "<a class=\"mt-fm-demo\" href=\"/font-maker/\" aria-label=\"Font Maker\">\n<img src=\"/assets/img/landing/font-maker-before.svg\" alt=\"original font\"><span class=\"mt-fm-arrow\"></span>\n<img src=\"/assets/img/landing/font-maker-after.svg\" alt=\"the same font with a slice effect\"></a>";
      desc = "<a class=\"mt-tool-desc mt-fm-desc\" href=\"/font-maker/\"><div class=\"mt-tool-name\">Font Maker <span class=\"mt-fm-new\">new</span></div>\n<div>Remix any font into a new one: cut, outline, bend or fill it with patterns, then download it as a font file you can install.</div></a>";
      html.push("<div class=\"line c" + cols + " mt-tool-line mt-fm-line\" style=\"visibility:hidden\">" + demo + desc + "</div>");
    }
    list = list.filter(function(it){
      return !it[1].page;
    });
    for (i$ = 0, to$ = list.length; cols < 0 ? i$ > to$ : i$ < to$; i$ += cols) {
      i = i$;
      code = "";
      for (j$ = 0; j$ < cols; ++j$) {
        j = j$;
        d = list[i + j];
        if (!d) {
          break;
        }
        thumb = "<img class=\"thumb\" src=\"/assets/thumb/" + d[0] + ".webp\" loading=\"lazy\" alt=\"" + d[0] + "\"\nonerror=\"editor.gallery.fallback(this)\">";
        link = "<a class=\"mt-effect-link\" href=\"/effect/" + d[0] + "/\" title=\"" + d[0] + " text effect\">&#8599;</a>";
        star = !hasStar
          ? ''
          : "<a class=\"mt-star\" href=\"#\" data-star=\"" + d[0] + "\" title=\"star\">&#9733;</a>";
        num = "<span class=\"mt-effect-no\">&#35;" + d[1].no + "</span>";
        code += "<div class=\"item\" data-type=\"" + d[0] + "\"><div class=\"inner\" style=\"background:" + d[1].bk + "\">" + thumb + "</div>" + num + star + link + "</div>";
      }
      html.push("<div class=\"line c" + cols + "\" style=\"visibility:hidden\">" + code + "</div>");
    }
    return html;
    function fn$(){
      var results$ = [];
      for (k in effects) {
        results$.push(k);
      }
      return results$;
    }
  };
  gallery.show = function(keys){
    gallery.keys = keys;
    clusterize.update(galleryRows(keys));
    return document.dispatchEvent(new Event('scroll'));
  };
  window.addEventListener('resize', function(){
    if (gallery.cols() !== gallery.curCols) {
      gallery.curCols = gallery.cols();
      return gallery.show(gallery.keys);
    }
  });
  initSlider = function(node, key, value){
    var n, x$;
    n = node.querySelector('.irs-input');
    n.setAttribute('data-name', key);
    x$ = $(n);
    x$.val(value['default']) || 0;
    x$.ionRangeSlider({
      min: value.min || 0,
      max: value.max || 100,
      step: value.step || 1,
      onChange: function(data){
        return editor.update(key, data.from);
      }
    });
    return x$;
  };
  initColorpicker = function(node, key, value){
    var ldcp;
    ldcp = new ldcolorpicker(node.querySelector('input'));
    return ldcp.on('change', function(it){
      var c;
      c = ldcolor.web(it);
      editor.update(key, c);
      return node.querySelector('.inner').style.background = c;
    });
  };
  document.querySelector('.gallery').addEventListener('click', function(e){
    var target, type;
    if (!e.target.closest || e.target.closest('a')) {
      return;
    }
    if (!(target = e.target.closest('.item, .mt-tool-desc'))) {
      return;
    }
    type = target.getAttribute('data-type');
    if (!type) {
      return;
    }
    mtTrack('effect_select', {
      effect: type,
      from: 'gallery'
    });
    return mteffect.load(type).then(function(e){
      return openEffect(type, e);
    })['catch'](function(e){
      return console.warn("[maketext] editor:", e);
    });
  });
  window.openEffect = function(type){
    var node;
    if ((node = document.querySelector('#landing input')).value) {
      updateText(node);
    }
    mtTrack('effect_select', {
      effect: type,
      from: 'effect_page'
    });
    return mteffect.load(type).then(function(e){
      return openEffect(type, e);
    })['catch'](function(e){
      return console.warn("[maketext] editor:", e);
    });
  };
  openEffect = function(type, e){
    var html, svg, bkcolor, effect, options, colors, k, v, ref$, node, ref1$, n;
    html = svgHtml(e);
    html = html.replace(/id="([^"]+)"/g, 'id="editing-$1"');
    html = html.replace(/url\(#([^)]+)\)/g, 'url(#editing-$1)');
    document.querySelector('#cooltext').innerHTML = html;
    svg = document.querySelector('#cooltext svg');
    mtFrame.init(svg);
    mtFont.of(type).then(function(f){
      return mtFont.apply(document.querySelector('#cooltext'), f);
    })['catch'](function(e){
      return console.warn("[maketext] font:", e);
    });
    bkcolor = getComputedStyle(svg).backgroundColor || '#fff';
    Array.from(svg.querySelectorAll('feImage')).map(function(d, i){
      var href, ref$, w, h;
      href = d.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || d.getAttribute('href');
      if (/^data:image/.exec(href)) {
        return;
      }
      ref$ = [d.getAttribute('width'), d.getAttribute('height')].map(function(it){
        return (/(\d+)/.exec(it) || [0, 1024])[1];
      }), w = ref$[0], h = ref$[1];
      return smiltool.urlToDataurl(href, w, h).then(function(it){
        return d.setAttributeNS('http://www.w3.org/1999/xlink', 'href', it);
      });
    });
    editor.toggle(true);
    Array.from(document.querySelectorAll('#cooltext text')).map(function(it){
      return mtSetText(it, document.querySelector('#text-input').value || 'Hello World');
    });
    editor.effects.type = type;
    effect = editor.effects[type];
    document.querySelector('#editor-svg-code-btn').classList.toggle('d-none', !(effects[type] && effects[type].code));
    options = document.querySelector('#editor-custom-options');
    options.innerHTML = '';
    if (effect.js && effect.js.edit) {
      colors = (function(){
        var ref$, results$ = [];
        for (k in ref$ = effect.js.edit) {
          v = ref$[k];
          results$.push(v);
        }
        return results$;
      }()).filter(function(it){
        return it.type === 'color';
      }).map(function(it){
        return it['default'];
      });
      for (k in ref$ = effect.js.edit) {
        v = ref$[k];
        node = document.querySelector("#editor-option-sample-" + v.type);
        if (!node) {
          continue;
        }
        node = node.cloneNode(true);
        if (v.type === 'color') {
          node.querySelector('label').textContent = v.name;
          node.querySelector('input').setAttribute('name', k);
          initColorpicker(node, k, v);
          mtPattern.decorate(node, k);
        } else if (v.type === 'number') {
          node.querySelector('label').textContent = v.name;
          node.querySelector('input').setAttribute('name', k, v);
          initSlider(node, k, v);
        }
        options.appendChild(node);
      }
      setPalette([bkcolor].concat(colors));
      for (k in ref$ = effect.js.edit) {
        v = ref$[k];
        editor.update(k, v['default']);
      }
    } else {
      options.innerHTML = "<div class='col-sm'><div class='empty'></div></div>";
      setPalette([bkcolor]);
    }
    for (k in ref$ = (ref1$ = editor.config).cur || (ref1$.cur = {})) {
      v = ref$[k];
      editor.update(k, v);
    }
    if (effects[type].transparent) {
      editor.update('background', '');
      if (n = document.querySelector('#editor input[name=background]')) {
        n.value = 'transparent';
        n.parentNode.querySelector('.inner').style.background = '';
      }
    }
    if ((ref$ = window.mtFrames) != null) {
      ref$.reset();
    }
    return stageBg();
  };
  gallery.curCols = gallery.cols();
  clusterize = new Clusterize({
    rows: galleryRows(),
    scrollElem: document.querySelector('body'),
    contentElem: document.querySelector('#gallery'),
    rows_in_block: 10,
    no_data_text: ''
  });
  onScroll = function(){
    var scrolltop, editor, height, lines, boxes;
    scrolltop = document.scrollingElement.scrollTop;
    editor = document.querySelector('#editor');
    if (scrolltop > 200) {
      editor.classList.add('on');
    } else {
      editor.classList.remove('on');
    }
    height = window.innerHeight;
    lines = Array.from(document.querySelectorAll('.gallery .line'));
    boxes = lines.map(function(it){
      return it.getBoundingClientRect();
    });
    return lines.map(function(d, i){
      var box;
      box = boxes[i];
      if (box.y + box.height < 0 || box.y > height) {
        d.style.visibility = 'hidden';
      } else {
        d.style.visibility = 'visible';
        gallery.enqueue(d);
      }
      if (box.y + box.height < 0 || box.y + box.height / 3 > height) {
        d.style.opacity = 0;
        return d.style.transform = "scale(0.9)";
      } else {
        d.style.opacity = 1;
        return d.style.transform = "scale(1)";
      }
    });
  };
  scrollPending = false;
  document.addEventListener('scroll', function(){
    if (scrollPending) {
      return;
    }
    scrollPending = true;
    return requestAnimationFrame(function(){
      scrollPending = false;
      return onScroll();
    });
  }, {
    passive: true
  });
  /*
  # API Functionality
   * Export Input
     -  t: [text input]
           auto fill text input and scroll into gallery
     -  s: [font size]
           pre-set font size
  
   * Export events:
     - image.ready / fired when use click SVG/PNG button
       - type: ANY(image/png image/svg+xml)
       - name: [name]
  
   * Eventbus usage example:
     - maketext.editor.on \image.ready, -> console.log it
  
   DOM that is expected to be used by API user:
     editor-download-btn
       .btn[data-type=svg]
       .btn[data-type=png]
  
  */
  window.maketext = maketext = {
    editor: {
      input: function(it){
        var node;
        document.querySelector('#landing input').value = it;
        node = document.querySelector('#text-input');
        node.value = it;
        return updateText(node);
      },
      evtHandler: {},
      on: function(n, cb){
        var ref$;
        return ((ref$ = this.evtHandler)[n] || (ref$[n] = [])).push(cb);
      },
      fire: function(n){
        var v, res$, i$, to$, ref$, len$, cb;
        res$ = [];
        for (i$ = 1, to$ = arguments.length; i$ < to$; ++i$) {
          res$.push(arguments[i$]);
        }
        v = res$;
        for (i$ = 0, len$ = (ref$ = this.evtHandler[n] || []).length; i$ < len$; ++i$) {
          cb = ref$[i$];
          cb.apply(this, v);
        }
        return window.postMessage({
          n: n,
          data: v
        }, '*');
      }
    }
  };
  queries = (window.location.search || "?").substring(1).split('&').map(function(it){
    return it.split('=');
  }).filter(function(it){
    return it[0];
  });
  queries.filter(function(it){
    return it[0] === 't';
  }).slice(0, 1).map(function(it){
    maketext.editor.input(decodeURIComponent(it[1]));
    return scrollto('#top');
  });
  queries.filter(function(it){
    return it[0] === 's' && !isNaN(+it[1]);
  }).slice(0, 1).map(function(it){
    return $('#font-size-slider .up.irs-input input').val(+it[1]);
  });
  Array.from(document.querySelectorAll('input[data-toggle="colorpicker"]')).map(function(it){
    return new ldcolorpicker(it);
  });
  for (i$ = 0, len$ = (ref$ = [
    [
      'line-height-slider', 'lineHeight', {
        min: 0.6,
        max: 3,
        step: 0.05,
        from: 1.2
      }
    ], [
      'letter-spacing-slider', 'letterSpacing', {
        min: -0.2,
        max: 1,
        step: 0.01,
        from: 0
      }
    ]
  ]).length; i$ < len$; ++i$) {
    ref1$ = ref$[i$], id = ref1$[0], name = ref1$[1], opt = ref1$[2];
    if (!(d = document.querySelector("#" + id + " .up.irs-input input"))) {
      continue;
    }
    (fn$.call(this, name, d, opt));
  }
  Array.from(document.querySelectorAll('#font-size-slider .up.irs-input input')).map(function(d, i){
    var v, x$;
    editor.update('fontSize', v = +d.value || 64);
    x$ = $(d);
    x$.val(v);
    x$.ionRangeSlider({
      onChange: function(data){
        return editor.update('fontSize', data.from);
      },
      max: 200
    });
    return x$;
  });
  return function(){
    var q, i$, ref$, len$, ref1$, k, v, type, that;
    q = {};
    for (i$ = 0, len$ = (ref$ = queries).length; i$ < len$; ++i$) {
      ref1$ = ref$[i$], k = ref1$[0], v = ref1$[1];
      q[decodeURIComponent(k)] = decodeURIComponent((v || '').replace(/\+/g, ' '));
    }
    type = (that = /^\/effect\/([^\/]+)/.exec(location.pathname))
      ? that[1]
      : (function(){
        var ref$, results$ = [];
        for (k in ref$ = effects) {
          v = ref$[k];
          if (v.page === location.pathname) {
            results$.push(k);
          }
        }
        return results$;
      }())[0];
    if (!((q.d || q.edit) && type && effects[type])) {
      return;
    }
    return Promise.all([mteffect.load(type), mtShare.parse(q)]).then(function(arg$){
      var e, s;
      e = arg$[0], s = arg$[1];
      if (!s) {
        return;
      }
      openEffect(type, e);
      return mtShare.apply(s, !!q.d);
    })['catch'](function(e){
      return console.warn("[maketext] share:", e);
    });
  }();
  function fn$(name, d, opt){
    var x$;
    editor.update(name, opt.from);
    x$ = $(d);
    x$.val(opt.from);
    x$.ionRangeSlider((opt.onChange = function(data){
      return editor.update(name, data.from);
    }, opt));
  }
});
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}
$(document).ready(function(){
  var pals, setPalette, palette, picker, getPicker;
  pals = palettes.map(function(arg$){
    var name, colors;
    name = arg$[0], colors = arg$[1];
    return {
      name: name,
      colors: colors
    };
  });
  window.setPalette = setPalette = function(colors, name){
    name == null && (name = 'Palette');
    colors = colors.map(function(it){
      return ldcolor.web(it);
    });
    document.querySelector('#palette-btn label').textContent = name;
    document.querySelector('#palette-btn .palette').innerHTML = colors.map(function(it){
      return "<div class=\"color\" style=\"background:" + it + "\"></div>";
    }).join('');
    return Array.from(document.querySelectorAll("#editor *[data-toggle='colorpicker']")).map(function(d, i){
      var ldcp;
      ldcp = d.getColorPicker();
      ldcp.setPalette({
        colors: colors.map(function(it){
          return {
            hex: it
          };
        })
      });
      ldcp.setIdx(i % colors.length);
      return ldcp.fire('change', ldcp.getColor('hsl'));
    });
  };
  palette = pals[Math.floor(Math.random() * pals.length)];
  setPalette(palette.colors, palette.name);
  picker = null;
  getPicker = function(){
    return picker || (picker = new ldpp({
      root: document.querySelector('#palette-picker .ldpp'),
      ldcv: true,
      useVscroll: true,
      palettes: pals
    }));
  };
  idle(function(){
    return getPicker();
  }, 2000);
  window.pickPalette = function(){
    mtTrack('palette_picker_open');
    return getPicker().get().then(function(pal){
      if (!(pal && pal.colors && pal.colors.length)) {
        return;
      }
      return setPalette(pal.colors.map(function(c){
        return c.value || c;
      }), pal.name);
    });
  };
  return Array.from(document.querySelectorAll('.color input[data-toggle="colorpicker"]')).map(function(d, i){
    var ldcp, name;
    ldcp = d.getColorPicker();
    name = d.getAttribute('name');
    return ldcp.on('change', function(it){
      var c;
      c = ldcolor.web(it);
      editor.update(name, c);
      return d.parentNode.querySelector('.inner').style.background = c;
    });
  });
});
var XFLBASE, FONTLINKS, fontPath, loaded, load, mtFont, chooser, getChooser;
XFLBASE = 'https://xlfont.maketext.io';
FONTLINKS = XFLBASE + "/links";
fontPath = function(name){
  if (in$('/', name)) {
    return name;
  } else {
    return name + "/normal/400.ttf";
  }
};
loaded = {};
load = function(name){
  var that;
  if (that = loaded[name]) {
    return that;
  }
  return loaded[name] = xfl.load({
    path: FONTLINKS + "/" + encodeURI(fontPath(name)),
    name: name
  }).then(function(f){
    return document.fonts.load("64px \"" + f.cssName + "\"").then(function(){
      return f;
    });
  })['catch'](function(e){
    delete loaded[name];
    return Promise.reject(e);
  });
};
window.mtFont = mtFont = {
  override: null,
  load: load,
  of: function(type){
    var f;
    if (!(f = this.override)) {
      return load(effects[type].font);
    }
    return document.fonts.load("64px \"" + f.cssName + "\"").then(function(){
      return f;
    });
  },
  apply: function(node, font){
    return Array.from(node.querySelectorAll('svg:not(.mt-frames-ghost) text')).map(function(it){
      return it.style.fontFamily = "\"" + font.cssName + "\"";
    });
  },
  setOverride: function(font){
    this.override = font;
    document.querySelector('#font-name').textContent = font ? font.cssName : 'Choose ...';
    document.querySelector('#font-reset').classList.toggle('d-none', !font);
    editor.gallery.set('font', font ? font.cssName : null);
    if (document.body.classList.contains('editing')) {
      return this.of(editor.effects.type).then(function(f){
        return mtFont.apply(document.querySelector('#cooltext'), f);
      });
    }
  }
};
window.resetFont = function(){
  return mtFont.setOverride(null);
};
chooser = null;
getChooser = function(){
  var overlay, hide;
  if (chooser) {
    return chooser;
  }
  overlay = document.createElement('div');
  overlay.className = 'mt-xfc-overlay mt-xfc-hidden';
  overlay.innerHTML = document.getElementById('mt-xfc-tpl').innerHTML;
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
      links: FONTLINKS,
      initRender: false
    })
  };
  chooser.xfc.on('choose', function(font){
    hide();
    if (font) {
      return mtFont.setOverride(font);
    }
  });
  chooser.rendered = chooser.xfc.init().then(function(){
    chooser.xfc.meta.family = chooser.xfc.meta.family.filter(function(it){
      return !/^jsMath /.test(it.n);
    });
    return chooser.xfc.render();
  });
  chooser.rendered['catch'](function(e){
    return console.warn("[maketext] font chooser:", e);
  });
  return chooser;
};
window.chooseFont = function(){
  mtTrack('font_chooser_open');
  return getChooser().overlay.classList.remove('mt-xfc-hidden');
};
idle(function(){
  return getChooser();
}, 2000);
$(function(){
  var m;
  m = /[?&]font=([^&]+)/.exec(location.search);
  if (!m || /[?&](d|edit)=/.test(location.search)) {
    return;
  }
  return load(decodeURIComponent(m[1])).then(function(f){
    return mtFont.setOverride(f);
  })['catch'](function(e){
    return console.warn("[maketext] font:", e);
  });
});
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}
var SVGNS, NONGRAPHIC, loadOpt, frame, drag;
SVGNS = 'http://www.w3.org/2000/svg';
NONGRAPHIC = ['defs', 'style', 'filter', 'linearGradient', 'radialGradient', 'pattern', 'mask', 'clipPath', 'symbol', 'title', 'desc', 'metadata', 'script'];
loadOpt = function(){
  var e;
  try {
    return JSON.parse(localStorage.getItem('mt-export') || '{}');
  } catch (e$) {
    e = e$;
    return {};
  }
};
window.mtFrame = frame = {
  offset: {
    x: 0,
    y: 0
  },
  opt: import$({
    padding: 20,
    scale: 1,
    size: '',
    interval: 1000
  }, loadOpt()),
  size: function(){
    var o;
    if (!(this.opt.size && (o = document.querySelector("#export-size [data-value=\"" + this.opt.size + "\"]")))) {
      return null;
    }
    return {
      key: this.opt.size,
      w: +o.dataset.w,
      h: +o.dataset.h
    };
  },
  svg: function(){
    return document.querySelector('#cooltext svg');
  },
  init: function(svg){
    var g, i$, ref$, len$, n, crop;
    g = document.createElementNS(SVGNS, 'g');
    g.setAttribute('class', 'mt-offset');
    for (i$ = 0, len$ = (ref$ = Array.from(svg.childNodes)).length; i$ < len$; ++i$) {
      n = ref$[i$];
      if (!(n.nodeType === 1 && in$(n.localName, NONGRAPHIC))) {
        g.appendChild(n);
      }
    }
    svg.appendChild(g);
    svg.dataset.vb = svg.getAttribute('viewBox') || '0 0 500 150';
    crop = document.createElementNS(SVGNS, 'g');
    crop.setAttribute('class', 'mt-crop');
    crop.innerHTML = '<rect class="under"/><rect class="over"/>';
    svg.appendChild(crop);
    this.offset = {
      x: 0,
      y: 0
    };
    return this.apply();
  },
  box: function(svg){
    var ctm, rs, ref$, x1, y1, x2, y2, p, b, s, cx, cy, r, w, h;
    svg == null && (svg = this.svg());
    if (!(svg && (ctm = svg.getScreenCTM()))) {
      return null;
    }
    rs = Array.from(svg.querySelectorAll('text')).map(function(it){
      return it.getBoundingClientRect();
    }).filter(function(it){
      return it.width && it.height;
    });
    if (!rs.length) {
      return null;
    }
    ref$ = [
      Math.min.apply(Math, rs.map(function(it){
        return it.left;
      })), Math.min.apply(Math, rs.map(function(it){
        return it.top;
      }))
    ], x1 = ref$[0], y1 = ref$[1];
    ref$ = [
      Math.max.apply(Math, rs.map(function(it){
        return it.right;
      })), Math.max.apply(Math, rs.map(function(it){
        return it.bottom;
      }))
    ], x2 = ref$[0], y2 = ref$[1];
    ref$ = [x1, x2].map(function(it){
      return (it - ctm.e) / ctm.a;
    }), x1 = ref$[0], x2 = ref$[1];
    ref$ = [y1, y2].map(function(it){
      return (it - ctm.f) / ctm.d;
    }), y1 = ref$[0], y2 = ref$[1];
    p = +this.opt.padding || 0;
    b = {
      x: x1 - p - this.offset.x,
      y: y1 - p - this.offset.y,
      width: x2 - x1 + 2 * p,
      height: y2 - y1 + 2 * p
    };
    if (!(s = this.size())) {
      return b;
    }
    ref$ = [b.x + b.width / 2, b.y + b.height / 2, s.w / s.h], cx = ref$[0], cy = ref$[1], r = ref$[2];
    ref$ = b.width / b.height < r
      ? [b.height * r, b.height]
      : [b.width, b.width / r], w = ref$[0], h = ref$[1];
    return {
      x: cx - w / 2,
      y: cy - h / 2,
      width: w,
      height: h
    };
  },
  apply: function(){
    var svg, g, btn;
    if (!(svg = this.svg())) {
      return;
    }
    if (g = svg.querySelector('.mt-offset')) {
      g.setAttribute('transform', "translate(" + this.offset.x + "," + this.offset.y + ")");
    }
    if (btn = document.querySelector('#editor-reset-offset')) {
      btn.classList.toggle('d-none', !(this.offset.x || this.offset.y));
    }
    return this.refresh();
  },
  refresh: function(){
    var this$ = this;
    clearTimeout(this._timer);
    return this._timer = setTimeout(function(){
      var svg, crop, rects, b, i$, len$, r, k, v, ref$, ref1$;
      if (!((svg = this$.svg()) && (crop = svg.querySelector('.mt-crop')))) {
        return;
      }
      rects = Array.from(crop.children);
      if (!(b = this$.box(svg))) {
        return rects.map(function(it){
          return it.setAttribute('width', 0);
        });
      }
      for (i$ = 0, len$ = rects.length; i$ < len$; ++i$) {
        r = rects[i$];
        for (k in b) {
          v = b[k];
          r.setAttribute(k, v);
        }
      }
      this$.fit(svg, b);
      if ((ref$ = window.mtFrames) != null) {
        ref$.place();
      }
      return (ref1$ = window.mtFrames) != null ? ref1$.touch() : void 8;
    }, 60);
  },
  fit: function(svg, b){
    var ref$, x, y, w, h, x1, x2, y1, y2, height, n;
    ref$ = svg.dataset.vb.split(/[\s,]+/).map(function(it){
      return +it;
    }), x = ref$[0], y = ref$[1], w = ref$[2], h = ref$[3];
    x1 = Math.min(x, b.x - 10);
    x2 = Math.max(x + w, b.x + b.width + 10);
    y1 = Math.min(y, b.y - 10);
    y2 = Math.max(y + h, b.y + b.height + 10);
    svg.setAttribute('viewBox', [x1, y1, x2 - x1, y2 - y1].join(' '));
    height = 170 * (y2 - y1) / h * Math.min(1, w / (x2 - x1));
    if (n = document.querySelector('#cooltext')) {
      return n.style.height = Math.round(Math.min(height, Math.max(170, window.innerHeight * 0.5))) + "px";
    }
  },
  reset: function(){
    this.offset = {
      x: 0,
      y: 0
    };
    return this.apply();
  },
  setOpt: function(k, v){
    var e;
    this.opt[k] = v;
    try {
      localStorage.setItem('mt-export', JSON.stringify(this.opt));
    } catch (e$) {
      e = e$;
      null;
    }
    return this.refresh();
  }
};
drag = null;
document.addEventListener('DOMContentLoaded', function(){
  var cooltext, end, n, x$, item, m, sizeChanged;
  if (cooltext = document.querySelector('#cooltext')) {
    cooltext.addEventListener('pointerdown', function(e){
      var svg, ctm;
      if (!(document.body.classList.contains('editing') && (svg = frame.svg()) && (ctm = svg.getScreenCTM()))) {
        return;
      }
      if (e.target.closest('.mt-frames')) {
        return;
      }
      drag = {
        x: e.clientX,
        y: e.clientY,
        o: import$({}, frame.offset),
        s: ctm.a
      };
      cooltext.setPointerCapture(e.pointerId);
      cooltext.classList.add('dragging');
      return e.preventDefault();
    });
    cooltext.addEventListener('pointermove', function(e){
      if (!drag) {
        return;
      }
      frame.offset = {
        x: drag.o.x + (e.clientX - drag.x) / drag.s,
        y: drag.o.y + (e.clientY - drag.y) / drag.s
      };
      return frame.apply();
    });
    end = function(e){
      if (!drag) {
        return;
      }
      drag = null;
      cooltext.classList.remove('dragging');
      return mtTrack('offset', {
        effect: editor.effects.type
      });
    };
    cooltext.addEventListener('pointerup', end);
    cooltext.addEventListener('pointercancel', end);
  }
  if (document.fonts) {
    document.fonts.addEventListener('loadingdone', function(){
      return frame.refresh();
    });
  }
  if (n = document.querySelector('#export-padding-slider .irs-input input')) {
    x$ = $(n);
    x$.val(frame.opt.padding);
    x$.ionRangeSlider({
      min: 0,
      max: 200,
      step: 1,
      onChange: function(data){
        return frame.setOpt('padding', data.from);
      }
    });
  }
  if (n = document.querySelector('#export-scale')) {
    n.value = frame.opt.scale + "";
    n.addEventListener('change', function(){
      return frame.setOpt('scale', +n.value) || 1;
    });
  }
  if (n = document.querySelector('#export-size')) {
    item = function(v){
      return n.querySelector("[data-value=\"" + v + "\"]");
    };
    if ((m = /[?&]sz=([^&]+)/.exec(location.search)) && item(decodeURIComponent(m[1]))) {
      frame.opt.size = decodeURIComponent(m[1]);
    }
    if (!item(frame.opt.size)) {
      frame.opt.size = '';
    }
    sizeChanged = function(){
      var cur, s;
      cur = item(frame.opt.size) || item("");
      n.querySelector('.dropdown-toggle').textContent = cur.dataset.name;
      Array.from(n.querySelectorAll('.dropdown-item')).map(function(it){
        return it.classList.toggle('active', it === cur);
      });
      if (s = document.querySelector('.mt-export-scale')) {
        return s.classList.toggle('disabled', !!frame.opt.size);
      }
    };
    sizeChanged();
    n.addEventListener('click', function(e){
      var d;
      if (!(d = e.target.closest('.dropdown-item'))) {
        return;
      }
      e.preventDefault();
      frame.setOpt('size', d.dataset.value);
      sizeChanged();
      return mtTrack('export_size', {
        size: d.dataset.value || 'fit',
        effect: editor.effects.type
      });
    });
    return frame.onSize = sizeChanged;
  }
});
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}
var SVGNS, ID, pattern, gifFrames;
SVGNS = 'http://www.w3.org/2000/svg';
ID = 'editing-mt-pattern';
window.mtPattern = pattern = {
  cur: null,
  list: null,
  loadList: function(){
    return this.list || (this.list = ld$.fetch('/assets/pattern/index.json', {
      method: 'GET'
    }, {
      type: 'json'
    }).then(function(list){
      return list.map(function(it){
        return it.url = "/assets/pattern/" + it.name + ".gif", it;
      });
    }));
  },
  usable: function(){
    var e;
    e = editor.effects[editor.effects.type];
    return !!(e && e.js && e.js.edit && e.js.edit.fill && e.js.edit.fill.type === 'color');
  },
  apply: function(svg){
    var old, texts, fill, i$, len$, t, p, defs, img, k, ref$, v, results$ = [];
    svg == null && (svg = document.querySelector('#cooltext svg'));
    if (!svg) {
      return;
    }
    old = svg.querySelector("pattern#" + ID);
    texts = Array.from(svg.querySelectorAll('text'));
    if (!(this.cur && this.usable())) {
      if (old) {
        old.remove();
      }
      fill = editor.config.cur.fill;
      for (i$ = 0, len$ = texts.length; i$ < len$; ++i$) {
        t = texts[i$];
        if (t.hasAttribute('data-mt-pattern')) {
          t.removeAttribute('data-mt-pattern');
          if (fill) {
            t.setAttribute('fill', fill);
          }
        }
      }
      return;
    }
    if (!(p = old)) {
      defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(SVGNS, 'defs'), svg.firstChild);
      p = document.createElementNS(SVGNS, 'pattern');
      p.setAttribute('id', ID);
      p.setAttribute('patternUnits', 'userSpaceOnUse');
      p.appendChild(document.createElementNS(SVGNS, 'image'));
      defs.appendChild(p);
    }
    img = p.querySelector('image');
    for (k in ref$ = {
      width: this.cur.width,
      height: this.cur.height
    }) {
      v = ref$[k];
      p.setAttribute(k, v);
      img.setAttribute(k, v);
    }
    if (img.dataset.src !== this.cur.url) {
      img.dataset.src = this.cur.url;
      img.setAttribute('href', this.cur.url);
    }
    fill = editor.config.cur.fill;
    for (i$ = 0, len$ = texts.length; i$ < len$; ++i$) {
      t = texts[i$];
      if (t.hasAttribute('data-mt-pattern') || (fill && t.getAttribute('fill') === fill)) {
        t.setAttribute('data-mt-pattern', 1);
        results$.push(t.setAttribute('fill', "url(#" + ID + ")"));
      }
    }
    return results$;
  },
  set: function(cur, silent){
    var this$ = this;
    this.cur = cur;
    this.apply();
    this.animate();
    if (cur && !silent) {
      mtTrack('pattern', {
        pattern: cur.name,
        effect: editor.effects.type
      });
    }
    this.renderBtn();
    return Array.from(document.querySelectorAll('#editor-download-btn [data-anim]')).map(function(it){
      return it.classList.toggle('d-none', !this$.cur);
    });
  },
  animate: function(){
    var cur, this$ = this;
    clearTimeout(this._timer);
    cur = this.cur;
    if (!(cur && window.ImageDecoder)) {
      return;
    }
    (this._frames = this._frames || {})[cur.url] = this._frames[cur.url] || gifFrames(cur.url)['catch'](function(e){
      console.warn("[maketext] pattern frames:", e);
      return [];
    });
    return this._frames[cur.url].then(function(frames){
      var i, tick;
      if (this$.cur !== cur || frames.length < 2) {
        return;
      }
      i = 0;
      tick = function(){
        var img;
        if (this$.cur !== cur) {
          return;
        }
        if (document.body.classList.contains('editing') && (img = document.querySelector("#cooltext pattern#" + ID + " image"))) {
          img.setAttribute('href', frames[i].url);
        }
        this$._timer = setTimeout(tick, frames[i].delay);
        return i = (i + 1) % frames.length;
      };
      return tick();
    });
  },
  renderBtn: function(box){
    box == null && (box = document.querySelector('#editor-custom-options .mt-fill'));
    if (!box) {
      return;
    }
    box.classList.toggle('on', !!this.cur);
    return box.querySelector('.mt-pattern-btn').style.backgroundImage = this.cur ? "url(" + this.cur.url + ")" : '';
  },
  decorate: function(node, key){
    var color, box, this$ = this;
    if (key !== 'fill') {
      return;
    }
    color = node.querySelector('.color');
    box = document.createElement('div');
    box.className = 'mt-fill';
    color.parentNode.insertBefore(box, color);
    box.appendChild(color);
    box.insertAdjacentHTML('beforeend', '<div class="mt-pattern-btn" title="fill with an animated pattern"><span class="mt-pattern-label">GIF</span><span class="mt-pattern-clear" title="back to color">&times;</span></div>');
    box.querySelector('.mt-pattern-btn').addEventListener('click', function(e){
      if (e.target.closest('.mt-pattern-clear')) {
        return this$.set(null);
      }
      return this$.pick();
    });
    color.addEventListener('click', function(){
      if (this$.cur) {
        return this$.set(null);
      }
    }, true);
    return this.renderBtn(box);
  },
  pick: function(){
    var root, this$ = this;
    root = this.root;
    this.ldcv = this.ldcv || new ldcover({
      root: root
    });
    return this.loadList().then(function(list){
      var grid;
      grid = root.querySelector('.mt-pattern-grid');
      grid.innerHTML = (["<div class=\"mt-pattern-item none\" data-name=\"\">none</div>"].concat(list.map(function(it){
        return "<div class=\"mt-pattern-item\" data-name=\"" + it.name + "\" style=\"background-image:url(" + it.url + ")\"></div>";
      }))).join('');
      return this$.ldcv.toggle(true);
    });
  },
  upload: function(file){
    var fr, this$ = this;
    if (!file) {
      return;
    }
    fr = new FileReader();
    fr.onload = function(){
      var img;
      img = new Image();
      img.onload = function(){
        var r;
        r = Math.min(1, 200 / Math.max(img.width, img.height));
        this$.set({
          name: 'upload',
          url: fr.result,
          width: img.width * r,
          height: img.height * r
        });
        return this$.ldcv.toggle(false);
      };
      return img.src = fr.result;
    };
    return fr.readAsDataURL(file);
  }
};
gifFrames = function(url){
  return fetch(url).then(function(r){
    return r.blob();
  }).then(function(blob){
    return blob.arrayBuffer().then(function(data){
      return {
        data: data,
        type: blob.type || 'image/gif'
      };
    });
  }).then(function(arg$){
    var data, type, dec;
    data = arg$.data, type = arg$.type;
    dec = new ImageDecoder({
      data: data,
      type: type
    });
    return Promise.all([dec.tracks.ready, dec.completed]).then(function(){
      var count, frames, step;
      count = Math.min(60, dec.tracks.selectedTrack.frameCount || 1);
      frames = [];
      step = function(i){
        if (i >= count) {
          return frames;
        }
        return dec.decode({
          frameIndex: i
        }).then(function(arg$){
          var image, canvas, delay;
          image = arg$.image;
          canvas = document.createElement('canvas');
          canvas.width = image.displayWidth;
          canvas.height = image.displayHeight;
          canvas.getContext('2d').drawImage(image, 0, 0);
          delay = Math.max(20, Math.round((image.duration || 100000) / 1000));
          image.close();
          return new Promise(function(res){
            return canvas.toBlob(res);
          }).then(function(b){
            frames.push({
              url: URL.createObjectURL(b),
              delay: delay
            });
            return step(i + 1);
          });
        });
      };
      return step(0);
    });
  });
};
document.addEventListener('DOMContentLoaded', function(){
  var root;
  if (!(root = pattern.root = document.querySelector('#pattern-picker'))) {
    return;
  }
  root.addEventListener('click', function(e){
    var n, name;
    if (!(n = e.target.closest('.mt-pattern-item'))) {
      return;
    }
    name = n.dataset.name;
    return pattern.loadList().then(function(list){
      pattern.set(name ? list.find(function(it){
        return it.name === name;
      }) : null);
      return pattern.ldcv.toggle(false);
    });
  });
  return root.querySelector('input[type=file]').addEventListener('change', function(){
    pattern.upload(this.files[0]);
    return this.value = '';
  });
});
var b64url, unb64url, pipe, shareEncode, shareDecode, settings, shareUrl, share, setParam, setColor;
b64url = function(bytes){
  var s, i$, to$, i;
  s = '';
  for (i$ = 0, to$ = bytes.length; i$ < to$; i$ += 0x8000) {
    i = i$;
    s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
unb64url = function(str){
  var s;
  s = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(s, function(c){
    return c.charCodeAt(0);
  });
};
pipe = function(bytes, stream){
  return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function(it){
    return new Uint8Array(it);
  });
};
shareEncode = function(obj){
  var bytes;
  bytes = new TextEncoder().encode(JSON.stringify(obj));
  if (!window.CompressionStream) {
    return Promise.resolve('0' + b64url(bytes));
  }
  return pipe(bytes, new CompressionStream('deflate-raw')).then(function(it){
    return '1' + b64url(it);
  });
};
shareDecode = function(d){
  return Promise.resolve().then(function(){
    var bytes;
    bytes = unb64url(d.substring(1));
    if (d[0] === '1') {
      return pipe(bytes, new DecompressionStream('deflate-raw'));
    } else {
      return bytes;
    }
  }).then(function(it){
    return JSON.parse(new TextDecoder().decode(it));
  });
};
settings = function(){
  var cur, o, f, p, that, e, k;
  cur = editor.config.cur;
  o = {
    t: document.querySelector('#text-input').value,
    s: cur.fontSize
  };
  if (cur.background) {
    o.bg = cur.background;
  }
  if (f = mtFont.override) {
    o.font = (f.style || 'normal') === 'normal' && (f.weight || 400) + "" === '400'
      ? f.name
      : f.name + "/" + f.style + "/" + f.weight + ".ttf";
  }
  if ((p = mtPattern.cur) && p.name !== 'upload') {
    o.pat = p.name;
  }
  o.pad = mtFrame.opt.padding;
  if (that = mtFrame.opt.size) {
    o.sz = that;
  }
  if (cur.lineHeight != null && +cur.lineHeight !== 1.2) {
    o.lh = cur.lineHeight;
  }
  if (+cur.letterSpacing) {
    o.ls = cur.letterSpacing;
  }
  if (mtFrame.offset.x || mtFrame.offset.y) {
    o.ox = Math.round(mtFrame.offset.x);
    o.oy = Math.round(mtFrame.offset.y);
  }
  e = editor.effects[editor.effects.type];
  o.p = {};
  for (k in (e && e.js && e.js.edit) || {}) {
    if (cur[k] != null) {
      o.p[k] = cur[k];
    }
  }
  return o;
};
shareUrl = function(){
  var type;
  type = editor.effects.type;
  return shareEncode(settings()).then(function(d){
    return location.origin + "" + (effects[type].page || "/effect/" + type + "/") + "?d=" + d;
  });
};
window.mtShare = share = {
  open: function(){
    var this$ = this;
    return shareUrl().then(function(url){
      var root;
      mtTrack('share', {
        effect: editor.effects.type
      });
      root = this$.root;
      root.querySelector('input').value = url;
      root.querySelector('.mt-share-x').href = "https://x.com/intent/post?url=" + encodeURIComponent(url);
      root.querySelector('.mt-share-fb').href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);
      this$.ldcv = this$.ldcv || new ldcover({
        root: root
      });
      return this$.ldcv.toggle(true);
    });
  },
  copy: function(){
    var input, p, this$ = this;
    input = this.root.querySelector('input');
    p = navigator.clipboard
      ? navigator.clipboard.writeText(input.value)
      : (input.select(), Promise.resolve(document.execCommand('copy')));
    return p.then(function(){
      var btn;
      btn = this$.root.querySelector('.mt-share-copy');
      btn.classList.add('tip-on');
      clearTimeout(this$._tip);
      return this$._tip = setTimeout(function(){
        return btn.classList.remove('tip-on');
      }, 1200);
    });
  },
  parse: function(q){
    if (q.d) {
      return shareDecode(q.d).then(function(o){
        var ret, k, ref$, v;
        ret = import$({}, o);
        delete ret.p;
        for (k in ref$ = o.p || {}) {
          v = ref$[k];
          ret["p." + k] = v;
        }
        return ret;
      })['catch'](function(e){
        console.warn("[maketext] share:", e);
        return null;
      });
    } else {
      return Promise.resolve(q.edit ? q : null);
    }
  },
  apply: function(q, fromD){
    var n, ref$, k, v, ref1$, i$, ref2$, len$, ref3$, name, id;
    if (fromD && q.t != null) {
      maketext.editor.input(q.t + "");
    }
    if (fromD && q.s != null && (n = document.querySelector('#font-size-slider .up.irs-input input'))) {
      if ((ref$ = $(n).data('ionRangeSlider')) != null) {
        ref$.update({
          from: +q.s
        });
      }
      editor.update('fontSize', +q.s);
    }
    if (q.bg) {
      setColor('background', q.bg);
    }
    for (k in q) {
      v = q[k];
      if (/^p\./.exec(k)) {
        setParam(k.substring(2), v);
      }
    }
    if (q.pad != null) {
      mtFrame.setOpt('padding', +q.pad);
      if ((ref1$ = $(document.querySelector('#export-padding-slider .irs-input input')).data('ionRangeSlider')) != null) {
        ref1$.update({
          from: +q.pad
        });
      }
    }
    mtFrame.setOpt('size', q.sz || '');
    if (typeof mtFrame.onSize == 'function') {
      mtFrame.onSize();
    }
    for (i$ = 0, len$ = (ref2$ = [['lh', 'lineHeight', 'line-height-slider'], ['ls', 'letterSpacing', 'letter-spacing-slider']]).length; i$ < len$; ++i$) {
      ref3$ = ref2$[i$], k = ref3$[0], name = ref3$[1], id = ref3$[2];
      if (q[k] != null) {
        if ((ref3$ = $(document.querySelector("#" + id + " .up.irs-input input")).data('ionRangeSlider')) != null) {
          ref3$.update({
            from: +q[k]
          });
        }
        editor.update(name, +q[k]);
      }
    }
    if (q.ox != null || q.oy != null) {
      mtFrame.offset = {
        x: +q.ox || 0,
        y: +q.oy || 0
      };
      mtFrame.apply();
    }
    if (q.pat) {
      mtPattern.loadList().then(function(list){
        var p;
        if (p = list.find(function(it){
          return it.name === q.pat;
        })) {
          return mtPattern.set(p);
        }
      });
    }
    if (q.font) {
      return mtFont.load(q.font).then(function(f){
        return mtFont.setOverride(f);
      })['catch'](function(e){
        return console.warn("[maketext] share font:", e);
      });
    }
  }
};
setParam = function(name, v){
  var n, ref$;
  if (document.querySelector("#editor-custom-options input[name=\"" + name + "\"][data-toggle=colorpicker]")) {
    return setColor(name, v);
  } else if (n = document.querySelector("#editor-custom-options .irs-input[data-name=\"" + name + "\"]")) {
    if ((ref$ = $(n).data('ionRangeSlider')) != null) {
      ref$.update({
        from: +v
      });
    }
    return editor.update(name, +v);
  } else {
    return editor.update(name, v);
  }
};
share.setParam = setParam;
setColor = function(name, value){
  var n, ldcp, inner;
  if ((n = document.querySelector("#editor input[name=\"" + name + "\"][data-toggle=colorpicker]")) && (ldcp = n.getColorPicker())) {
    ldcp.setColor(value);
    if (inner = n.parentNode.querySelector('.inner')) {
      inner.style.background = value;
    }
  }
  return editor.update(name, value);
};
share.setColor = setColor;
document.addEventListener('DOMContentLoaded', function(){
  var root;
  if (!(root = share.root = document.querySelector('#share-panel'))) {
    return;
  }
  root.querySelector('.mt-share-copy').addEventListener('click', function(){
    return share.copy();
  });
  return root.querySelector('input').addEventListener('focus', function(){
    return this.select();
  });
});
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}
var loadFont, safeName, crcTable, crc32, zipBlob, busy, toFile, canCopy, canShare, RASTER, backgroundColor, backgroundOf, blobToDataurl, gifenc, gifencLoad, gifBlob, loadImage, dataurlCache, inlineImages, patternFrames, decodeFrames, ANIMATED, mediabunny, mediabunnyLoad, videoSink, webpAnimate;
loadFont = function(){
  return mtFont.of(editor.effects.type).then(function(f){
    return f.getotf();
  }).then(function(otf){
    return {
      getD: function(lines, arg$){
        var fontSize, spacing, ref$;
        fontSize = arg$.fontSize, spacing = (ref$ = arg$.spacing) != null ? ref$ : 0;
        return lines.map(function(line, i){
          var y, x, scale, glyphs, pos, i$, len$, j, g;
          y = i * fontSize * mtTextStyle.lineHeight;
          if (!spacing) {
            x = -otf.getAdvanceWidth(line, fontSize) / 2;
            return otf.getPath(line, x, y, fontSize).toPathData();
          }
          scale = fontSize / otf.unitsPerEm;
          glyphs = otf.stringToGlyphs(line);
          pos = [];
          x = 0;
          for (i$ = 0, len$ = glyphs.length; i$ < len$; ++i$) {
            j = i$;
            g = glyphs[i$];
            if (j > 0) {
              x += spacing + otf.getKerningValue(glyphs[j - 1], g) * scale;
            }
            pos.push(x);
            x += (g.advanceWidth || 0) * scale;
          }
          return glyphs.map(function(g, j){
            return g.getPath(pos[j] - x / 2, y, fontSize).toPathData();
          }).join(' ');
        }).join(' ');
      }
    };
  });
};
window.convert = {
  prepare: function(fit){
    return new Promise(function(res, rej){
      var live, box, ref$, scale, svg, n, svgWidth, feImages, style, node;
      live = document.querySelector('#cooltext svg');
      box = mtFrame.box(live) || {
        x: 0,
        y: 0,
        width: 500,
        height: 150
      };
      if (fit && !mtFrame.size()) {
        box = (ref$ = {
          x: box.x + (box.width - fit.width) / 2,
          y: box.y + (box.height - fit.height) / 2
        }, ref$.width = fit.width, ref$.height = fit.height, ref$);
      }
      scale = +mtFrame.opt.scale || 1;
      svg = live.cloneNode(true);
      svg.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns:xlink', 'http://www.w3.org/1999/xlink');
      if (n = svg.querySelector('.mt-crop')) {
        n.remove();
      }
      if (mtPattern.cur && (n = svg.querySelector('pattern image'))) {
        n.setAttribute('href', mtPattern.cur.url);
      }
      svgWidth = document.querySelector('#cooltext').getBoundingClientRect().width;
      svg.setAttribute('width', svgWidth + "px");
      svg.setAttribute('height', '170px');
      feImages = Array.from(svg.querySelectorAll('feImage')).map(function(d, i){
        var href, ret;
        href = d.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || d.getAttribute('href');
        ret = /^(data:image\/svg\+xml[^,]*?),([^]+)$/gm.exec(href);
        if (ret && !/base64/.exec(ret[1])) {
          href = ret[1] + ";base64," + btoa(ret[2]);
          return d.setAttributeNS('http://www.w3.org/1999/xlink', 'href', href);
        }
      });
      style = document.createElement("style");
      style.textContent = "text {\n  font-size: 64px;\n  font-family: Arial Black;\n  dominant-baseline: central;\n  text-anchor: middle;\n}";
      svg.appendChild(style);
      node = document.querySelector('#svg-work-area');
      if (!node) {
        node = document.createElement("div");
        node.setAttribute('id', 'svg-work-area');
        document.body.appendChild(node);
      }
      node.appendChild(svg);
      return Promise.all([loadFont(), inlineImages(svg)]).then(function(arg$){
        var tts;
        tts = arg$[0];
        return Array.from(svg.querySelectorAll('text')).map(function(text, i){
          var textbox, fontSize, lines, textValue, spacing, d, g1, g2, path, parent, i$, ref$, len$, name, that, pbox, x, y, width, height;
          textbox = text.getBBox();
          fontSize = getComputedStyle(text).fontSize;
          fontSize = +(/(\d+)/.exec(fontSize) || [0, 64])[1];
          lines = mtTextLines(text);
          textValue = lines.join(' ').trim() || 'Hello World';
          spacing = parseFloat(getComputedStyle(text).letterSpacing) || 0;
          d = tts.getD(lines, {
            fontSize: fontSize,
            spacing: spacing
          });
          g1 = document.createElementNS("http://www.w3.org/2000/svg", "g");
          g2 = document.createElementNS("http://www.w3.org/2000/svg", "g");
          path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          parent = text.parentNode;
          path.setAttribute('d', d);
          for (i$ = 0, len$ = (ref$ = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linejoin', 'paint-order', 'mask']).length; i$ < len$; ++i$) {
            name = ref$[i$];
            if (that = text.getAttribute(name)) {
              path.setAttribute(name, that);
            }
          }
          parent.insertBefore(g1, text);
          g1.appendChild(g2);
          g2.appendChild(path);
          if (that = text.getAttribute('filter')) {
            g1.setAttribute('filter', that);
          }
          if (that = text.getAttribute('transform')) {
            g1.setAttribute('transform', that);
          }
          parent.removeChild(text);
          pbox = path.getBBox();
          x = -path.getBBox().width * 0.5 - path.getBBox().x + textbox.width * 0.5 + textbox.x;
          y = -path.getBBox().height * 0.5 - path.getBBox().y + textbox.height * 0.5 + textbox.y;
          g2.setAttribute("transform", "translate(" + x + ", " + y + ")");
          ref$ = (that = mtFrame.size())
            ? [that.w, that.h]
            : [box.width, box.height].map(function(it){
              return Math.round(it * scale);
            }), width = ref$[0], height = ref$[1];
          svg.setAttribute('viewBox', [box.x, box.y, box.width, box.height].join(' '));
          svg.setAttribute('preserveAspectRatio', 'xMidYMid');
          svg.setAttribute('width', width + "px");
          svg.setAttribute('height', height + "px");
          return res({
            svg: svg,
            text: textValue,
            width: width,
            height: height
          });
        });
      });
    });
  },
  download: function(option){
    var that, blob, url, img, video, filename, x$, root, ref$;
    option == null && (option = {});
    busy(null);
    $('#download').modal('show');
    if (that = option.blob) {
      blob = that;
    } else if (option.content) {
      blob = new Blob([option.content], {
        type: option.type
      });
    } else {
      null;
    }
    url = URL.createObjectURL(blob);
    img = document.querySelector('#download img');
    video = document.querySelector('#download video');
    img.classList.toggle('d-none', !!option.video);
    video.classList.toggle('d-none', !option.video);
    if (option.video) {
      video.src = url;
    } else {
      video.removeAttribute('src');
      img.setAttribute('src', option.preview || url);
    }
    filename = (option.name || 'output') + "." + (option.postfix || 'png');
    x$ = document.querySelector('#download .mt-download-save');
    x$.setAttribute('href', url);
    x$.setAttribute('download', filename);
    this._file = {
      blob: blob,
      type: blob.type || option.type,
      name: filename.replace(/[\\\/:*?"<>|\r\n]+/g, ' ').trim() || "output.png"
    };
    root = document.querySelector('#download');
    root.querySelector('.mt-download-copy').classList.toggle('d-none', !canCopy(this._file.type));
    root.querySelector('.mt-download-share').classList.toggle('d-none', !canShare(this._file));
    return maketext.editor.fire('image.ready', (ref$ = {
      url: url
    }, ref$.name = option.name, ref$.type = option.type, ref$.dataurl = option.dataurl, ref$));
  },
  copy: function(){
    var f, btn, ref$;
    if (!(f = this._file)) {
      return;
    }
    mtTrack('copy_image', {
      effect: editor.effects.type,
      type: f.type
    });
    btn = document.querySelector('#download .mt-download-copy');
    return navigator.clipboard.write([new ClipboardItem((ref$ = {}, ref$[f.type + ""] = f.blob, ref$))]).then(function(){
      btn.classList.add('tip-on');
      return setTimeout(function(){
        return btn.classList.remove('tip-on');
      }, 1200);
    })['catch'](function(e){
      return console.warn("[maketext] copy:", e);
    });
  },
  share: function(){
    var f;
    if (!(f = this._file)) {
      return;
    }
    mtTrack('share_image', {
      effect: editor.effects.type,
      type: f.type
    });
    return navigator.share({
      files: [toFile(f)]
    })['catch'](function(e){
      if (e && e.name !== 'AbortError') {
        return console.warn("[maketext] share:", e);
      }
    });
  },
  svg: function(){
    var local, this$ = this;
    mtTrack('download', {
      format: 'svg',
      effect: editor.effects.type
    });
    local = {};
    return this.prepare().then(function(ret){
      ret == null && (ret = {});
      local.svg = ret.svg;
      local.text = ret.text;
      local.width = ret.width;
      local.height = ret.height;
      return smiltool.svgToDataurl("<?xml version=\"1.0\" encoding=\"utf-8\"?>" + local.svg.outerHTML);
    }).then(function(it){
      var ref$;
      return this$.download((ref$ = {
        dataurl: it,
        name: local.text,
        content: local.svg.outerHTML,
        type: 'image/svg+xml',
        postfix: 'svg'
      }, ref$.width = local.width, ref$.height = local.height, ref$));
    });
  },
  code: function(){
    var root, textarea;
    mtTrack('download', {
      format: 'code',
      effect: editor.effects.type
    });
    root = document.querySelector('#svg-code-panel');
    this._codeLdcv = this._codeLdcv || new ldcover({
      root: root
    });
    textarea = root.querySelector('textarea');
    textarea.value = '';
    this._codeLdcv.toggle(true);
    return this.prepare().then(function(arg$){
      var svg;
      svg = arg$.svg;
      Array.from(svg.querySelectorAll('style')).map(function(it){
        return it.remove();
      });
      textarea.value = svg.outerHTML;
      return svg.remove();
    });
  },
  codeCopy: function(){
    var root, textarea, p;
    root = document.querySelector('#svg-code-panel');
    textarea = root.querySelector('textarea');
    p = navigator.clipboard
      ? navigator.clipboard.writeText(textarea.value)
      : (textarea.select(), Promise.resolve(document.execCommand('copy')));
    return p.then(function(){
      var btn;
      btn = root.querySelector('.mt-svg-code-copy');
      btn.classList.add('tip-on');
      return setTimeout(function(){
        return btn.classList.remove('tip-on');
      }, 1200);
    });
  },
  png: function(){
    return this.raster('png');
  },
  raster: function(format){
    var fmt, local, this$ = this;
    format == null && (format = 'png');
    if (!(fmt = RASTER[format])) {
      return;
    }
    if ((format === 'gif' || format === 'webp') && mtPattern.cur && window.ImageDecoder) {
      return this.animated(format);
    }
    mtTrack('download', {
      format: format,
      effect: editor.effects.type
    });
    local = {};
    return this.prepare().then(function(arg$){
      var svg, text, width, height;
      svg = arg$.svg, text = arg$.text, width = arg$.width, height = arg$.height;
      local.text = text;
      local.width = width;
      local.height = height;
      return smiltool.svgToDataurl(svg.outerHTML);
    }).then(function(url){
      return new Promise(function(res, rej){
        var img;
        img = new Image();
        img.onload = function(){
          return res(img);
        };
        img.onerror = rej;
        return img.src = url;
      }).then(function(img){
        var canvas, ctx;
        canvas = document.createElement('canvas');
        canvas.width = local.width;
        canvas.height = local.height;
        ctx = canvas.getContext('2d');
        if (fmt.opaque) {
          ctx.fillStyle = backgroundColor();
          ctx.fillRect(0, 0, local.width, local.height);
        }
        ctx.drawImage(img, 0, 0, local.width, local.height);
        if (format === 'gif') {
          return gifBlob(ctx, local.width, local.height);
        }
        return new Promise(function(res){
          return canvas.toBlob(res, fmt.type, 0.92);
        });
      }).then(function(blob){
        return blobToDataurl(blob).then(function(dataurl){
          return {
            blob: blob,
            dataurl: dataurl
          };
        });
      });
    }).then(function(arg$){
      var blob, dataurl, ref$;
      blob = arg$.blob, dataurl = arg$.dataurl;
      return this$.download((ref$ = {
        dataurl: dataurl,
        blob: blob,
        name: local.text,
        postfix: fmt.ext,
        type: fmt.type
      }, ref$.width = local.width, ref$.height = local.height, ref$));
    });
  },
  video: function(format){
    if (mtPattern.cur) {
      return this.animated(format);
    }
  },
  animated: function(format){
    var fmt, progress, local, this$ = this;
    mtTrack('download', {
      format: format,
      effect: editor.effects.type,
      animated: true
    });
    fmt = ANIMATED[format];
    progress = busy;
    $('#download').modal('show');
    document.querySelector('#download img').removeAttribute('src');
    progress("rendering ...", 0);
    local = {};
    return Promise.all([this.prepare(), decodeFrames(mtPattern.cur.url)]).then(function(arg$){
      var ref$, svg, text, width, height, frames, total, canvas, ctx, bk, image;
      ref$ = arg$[0], svg = ref$.svg, text = ref$.text, width = ref$.width, height = ref$.height, frames = arg$[1];
      if (fmt.video) {
        ref$ = [width, height].map(function(it){
          return Math.ceil(it / 2) * 2;
        }), width = ref$[0], height = ref$[1];
      }
      local.text = text;
      local.width = width;
      local.height = height;
      if (fmt.video) {
        total = frames.reduce(function(a, f){
          return a + f.delay;
        }, 0);
        frames = (function(){
          var i$, to$, results$ = [];
          for (i$ = 0, to$ = Math.max(1, Math.ceil(3000 / total)); i$ < to$; ++i$) {
            results$.push(i$);
          }
          return results$;
        }()).reduce(function(a){
          return a.concat(frames);
        }, []);
      }
      canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      ctx = canvas.getContext('2d');
      bk = backgroundColor();
      image = svg.querySelector("pattern image");
      return fmt.sink(width, height).then(function(sink){
        var render;
        render = function(i){
          if (i >= frames.length) {
            return;
          }
          progress("rendering frame " + (i + 1) + " / " + frames.length + " ...", i / frames.length * 0.9);
          image.setAttribute('href', frames[i].url);
          return smiltool.svgToDataurl(svg.outerHTML).then(function(url){
            return loadImage(url);
          }).then(function(img){
            ctx.clearRect(0, 0, width, height);
            if (fmt.opaque) {
              ctx.fillStyle = bk;
              ctx.fillRect(0, 0, width, height);
            }
            ctx.drawImage(img, 0, 0, width, height);
            return sink.add(canvas, frames[i].delay);
          }).then(function(){
            return render(i + 1);
          });
        };
        return render(0).then(function(){
          progress("encoding ...", 0.95);
          return sink.finish();
        });
      });
    }).then(function(blob){
      if (!blob) {
        return Promise.reject(new Error(format + " is not supported by this browser"));
      }
      if (fmt.video) {
        return {
          blob: blob,
          dataurl: null
        };
      }
      return blobToDataurl(blob).then(function(dataurl){
        return {
          blob: blob,
          dataurl: dataurl
        };
      });
    }).then(function(arg$){
      var blob, dataurl, ref$;
      blob = arg$.blob, dataurl = arg$.dataurl;
      busy(null);
      return this$.download((ref$ = {
        dataurl: dataurl,
        blob: blob,
        name: local.text,
        postfix: fmt.ext,
        type: fmt.type,
        video: fmt.video
      }, ref$.width = local.width, ref$.height = local.height, ref$));
    })['catch'](function(e){
      console.warn("[maketext] " + format + ":", e);
      return busy("failed to render the animated " + format.toUpperCase() + ": " + (e.message || e), 1, true);
    });
  },
  frames: function(format){
    var fmt, list, back, delay, progress, shots, fit, measure, step, name, this$ = this;
    fmt = format === 'zip'
      ? {
        type: 'application/zip',
        ext: 'zip'
      }
      : ANIMATED[format];
    if (!fmt) {
      return;
    }
    list = mtFrames.all();
    back = mtFrames.idx;
    mtFrames.busy = true;
    delay = +mtFrame.opt.interval || 1000;
    mtTrack('download', {
      format: format,
      effect: editor.effects.type,
      frames: list.length
    });
    progress = busy;
    $('#download').modal('show');
    document.querySelector('#download img').removeAttribute('src');
    shots = [];
    fit = null;
    measure = function(i, acc){
      if (mtFrame.size()) {
        return null;
      }
      if (i >= list.length) {
        return acc;
      }
      progress("measuring frame " + (i + 1) + " / " + list.length + " ...", i / list.length * 0.1);
      return mtFrames.show(i).then(function(){
        var b;
        b = mtFrame.box() || {
          width: 0,
          height: 0
        };
        return measure(i + 1, {
          width: Math.max(acc.width, b.width),
          height: Math.max(acc.height, b.height)
        });
      });
    };
    step = function(i){
      if (i >= list.length) {
        return;
      }
      progress("rendering frame " + (i + 1) + " / " + list.length + " ...", 0.1 + i / list.length * 0.5);
      return mtFrames.show(i).then(function(){
        return this$.prepare(fit);
      }).then(function(arg$){
        var svg, text, width, height, bk, image, pat;
        svg = arg$.svg, text = arg$.text, width = arg$.width, height = arg$.height;
        bk = backgroundOf();
        image = svg.querySelector('pattern image');
        pat = format !== 'zip' && image && mtPattern.cur && window.ImageDecoder ? mtPattern.cur.url : null;
        return (pat
          ? patternFrames[pat] || (patternFrames[pat] = decodeFrames(pat))
          : Promise.resolve(null))['catch'](function(){
          return null;
        }).then(function(pf){
          var subs, t, f, render;
          subs = [];
          if (pf && pf.length > 1) {
            t = 0;
            while (t < delay && subs.length < 50) {
              f = pf[subs.length % pf.length];
              subs.push([f.url, Math.min(f.delay, delay - t)]);
              t += f.delay;
            }
          } else {
            subs.push([null, delay]);
          }
          render = function(k){
            if (k >= subs.length) {
              return;
            }
            if (subs[k][0]) {
              image.setAttribute('href', subs[k][0]);
            }
            return smiltool.svgToDataurl(svg.outerHTML).then(function(url){
              return loadImage(url);
            }).then(function(img){
              var canvas;
              canvas = document.createElement('canvas');
              canvas.width = width;
              canvas.height = height;
              canvas.getContext('2d').drawImage(img, 0, 0, width, height);
              shots.push({
                canvas: canvas,
                text: text,
                width: width,
                height: height,
                bk: bk,
                delay: subs[k][1],
                frame: i
              });
              return render(k + 1);
            });
          };
          return render(0);
        }).then(function(){
          return svg.remove();
        });
      }).then(function(){
        return step(i + 1);
      });
    };
    name = '';
    return Promise.resolve().then(function(){
      return measure(0, {
        width: 0,
        height: 0
      });
    }).then(function(f){
      fit = f && f.width && f.height ? f : null;
      return step(0);
    }).then(function(){
      return mtFrames.show(back);
    }, function(e){
      return mtFrames.show(back).then(function(){
        return Promise.reject(e);
      });
    })['finally'](function(){
      return mtFrames.busy = false;
    }).then(function(){
      var ref$, w, h, seq, total, canvas, ctx;
      name = safeName(shots[0].text);
      if (format === 'zip') {
        return Promise.all(shots.map(function(s, i){
          return new Promise(function(res){
            return s.canvas.toBlob(res, 'image/png');
          }).then(function(b){
            return b.arrayBuffer();
          }).then(function(buf){
            return {
              name: name + "-" + (i + 1) + ".png",
              data: new Uint8Array(buf),
              blob: new Blob([buf], {
                type: 'image/png'
              })
            };
          });
        })).then(function(files){
          return {
            blob: zipBlob(files),
            preview: URL.createObjectURL(files[0].blob),
            width: shots[0].width,
            height: shots[0].height
          };
        });
      }
      ref$ = [
        Math.max.apply(Math, shots.map(function(it){
          return it.width;
        })), Math.max.apply(Math, shots.map(function(it){
          return it.height;
        }))
      ], w = ref$[0], h = ref$[1];
      if (fmt.video) {
        ref$ = [w, h].map(function(it){
          return Math.ceil(it / 2) * 2;
        }), w = ref$[0], h = ref$[1];
      }
      seq = shots;
      if (fmt.video) {
        total = shots.reduce(function(a, s){
          return a + s.delay;
        }, 0);
        seq = (function(){
          var i$, to$, results$ = [];
          for (i$ = 0, to$ = Math.max(1, Math.ceil(3000 / total)); i$ < to$; ++i$) {
            results$.push(i$);
          }
          return results$;
        }()).reduce(function(a){
          return a.concat(shots);
        }, []);
      }
      canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      ctx = canvas.getContext('2d');
      return fmt.sink(w, h).then(function(sink){
        var add;
        add = function(i){
          var s;
          if (i >= seq.length) {
            return;
          }
          s = seq[i];
          ctx.clearRect(0, 0, w, h);
          if (s.bk || fmt.opaque) {
            ctx.fillStyle = s.bk || '#fff';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(s.canvas, Math.round((w - s.width) / 2), Math.round((h - s.height) / 2));
          progress("encoding frame " + (i + 1) + " / " + seq.length + " ...", 0.6 + i / seq.length * 0.35);
          return Promise.resolve(sink.add(canvas, s.delay)).then(function(){
            return add(i + 1);
          });
        };
        return add(0).then(function(){
          progress("encoding ...", 0.97);
          return sink.finish();
        }).then(function(blob){
          if (!blob) {
            return Promise.reject(new Error(format + " is not supported by this browser"));
          }
          return {
            blob: blob,
            width: w,
            height: h
          };
        });
      });
    }).then(function(ret){
      if (fmt.video || format === 'zip') {
        return ret;
      }
      return blobToDataurl(ret.blob).then(function(dataurl){
        return ret.dataurl = dataurl, ret;
      });
    }).then(function(ret){
      var ref$;
      busy(null);
      return this$.download((ref$ = {
        name: name,
        postfix: fmt.ext,
        type: fmt.type,
        video: fmt.video
      }, ref$.blob = ret.blob, ref$.dataurl = ret.dataurl, ref$.preview = ret.preview, ref$.width = ret.width, ref$.height = ret.height, ref$));
    })['catch'](function(e){
      console.warn("[maketext] frames " + format + ":", e);
      return busy("failed to render the frames: " + (e.message || e), 1, true);
    });
  }
};
safeName = function(s){
  return (s + "").replace(/[\\\/:*?"<>|\r\n]+/g, ' ').trim().substring(0, 40).trim() || 'output';
};
crcTable = null;
crc32 = function(d){
  var c, i$, to$, i;
  if (!crcTable) {
    crcTable = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255].map(function(n){
      var c, i$, k;
      c = n;
      for (i$ = 0; i$ < 8; ++i$) {
        k = i$;
        c = c & 1
          ? 0xEDB88320 ^ c >>> 1
          : c >>> 1;
      }
      return c;
    });
  }
  c = -1;
  for (i$ = 0, to$ = d.length; i$ < to$; ++i$) {
    i = i$;
    c = crcTable[(c ^ d[i]) & 255] ^ c >>> 8;
  }
  return (c ^ -1) >>> 0;
};
zipBlob = function(files){
  var u16, u32, ref$, parts, central, offset, cdSize, i$, len$, f, name, crc, size, common, head, cd, n, end;
  u16 = function(v){
    return [v & 255, v >>> 8 & 255];
  };
  u32 = function(v){
    return [v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24 & 255];
  };
  ref$ = [[], [], 0, 0], parts = ref$[0], central = ref$[1], offset = ref$[2], cdSize = ref$[3];
  for (i$ = 0, len$ = files.length; i$ < len$; ++i$) {
    f = files[i$];
    name = new TextEncoder().encode(f.name);
    ref$ = [crc32(f.data), f.data.length], crc = ref$[0], size = ref$[1];
    common = u16(0x0800).concat(u16(0), u16(0), u16(0x21), u32(crc), u32(size), u32(size), u16(name.length), u16(0));
    head = new Uint8Array([0x50, 0x4b, 0x03, 0x04].concat(u16(20), common));
    cd = new Uint8Array([0x50, 0x4b, 0x01, 0x02].concat(u16(20), u16(20), common, u16(0), u16(0), u16(0), u32(0), u32(offset)));
    parts.push(head, name, f.data);
    central.push(cd, name);
    offset += head.length + name.length + size;
    cdSize += cd.length + name.length;
  }
  n = files.length;
  end = new Uint8Array([0x50, 0x4b, 0x05, 0x06].concat(u16(0), u16(0), u16(n), u16(n), u32(cdSize), u32(offset), u16(0)));
  return new Blob(parts.concat(central, [end]), {
    type: 'application/zip'
  });
};
busy = function(text, ratio, failed){
  var root, bar;
  ratio == null && (ratio = 0);
  root = document.querySelector('#download .card');
  root.classList.toggle('busy', text != null);
  if (text == null) {
    return;
  }
  bar = root.querySelector('.progress-bar');
  bar.style.width = Math.round(ratio * 100) + "%";
  bar.classList.toggle('bg-danger', !!failed);
  bar.classList.toggle('progress-bar-animated', !failed);
  return root.querySelector('.mt-download-progress-text').textContent = text;
};
toFile = function(f){
  return new File([f.blob], f.name, {
    type: f.type
  });
};
canCopy = function(type){
  return !!(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) && type === 'image/png';
};
canShare = function(f){
  var e;
  if (!(navigator.share && navigator.canShare)) {
    return false;
  }
  try {
    return navigator.canShare({
      files: [toFile(f)]
    });
  } catch (e$) {
    e = e$;
    return false;
  }
};
RASTER = {
  png: {
    type: 'image/png',
    ext: 'png'
  },
  jpg: {
    type: 'image/jpeg',
    ext: 'jpg',
    opaque: true
  },
  webp: {
    type: 'image/webp',
    ext: 'webp'
  },
  gif: {
    type: 'image/gif',
    ext: 'gif',
    opaque: true
  }
};
backgroundColor = function(){
  return backgroundOf() || '#fff';
};
backgroundOf = function(){
  var c;
  c = getComputedStyle(document.querySelector('#cooltext svg')).backgroundColor;
  if (!c || c === 'transparent' || /rgba\(.*,\s*0\)$/.exec(c)) {
    return null;
  } else {
    return c;
  }
};
blobToDataurl = function(blob){
  return new Promise(function(res, rej){
    var fr;
    fr = new FileReader();
    fr.onload = function(){
      return res(fr.result);
    };
    fr.onerror = rej;
    return fr.readAsDataURL(blob);
  });
};
gifenc = null;
gifencLoad = function(){
  return gifenc = gifenc || new Function('u', 'return import(u)')('/assets/lib/gifenc/main/gifenc.esm.js');
};
gifBlob = function(ctx, w, h){
  return gifencLoad().then(function(arg$){
    var GIFEncoder, quantize, applyPalette, data, palette, enc;
    GIFEncoder = arg$.GIFEncoder, quantize = arg$.quantize, applyPalette = arg$.applyPalette;
    data = ctx.getImageData(0, 0, w, h).data;
    palette = quantize(data, 256);
    enc = GIFEncoder();
    enc.writeFrame(applyPalette(data, palette), w, h, {
      palette: palette
    });
    enc.finish();
    return new Blob([enc.bytes()], {
      type: 'image/gif'
    });
  });
};
if (!/^data:image\/webp/.exec(document.createElement('canvas').toDataURL('image/webp'))) {
  document.addEventListener('DOMContentLoaded', function(){
    return Array.from(document.querySelectorAll('#editor-download-btn [data-type=webp]')).map(function(it){
      return it.remove();
    });
  });
}
loadImage = function(url){
  return new Promise(function(res, rej){
    var img;
    img = new Image();
    img.onload = function(){
      return res(img);
    };
    img.onerror = rej;
    return img.src = url;
  });
};
dataurlCache = {};
inlineImages = function(svg){
  return Promise.all(Array.from(svg.querySelectorAll('image')).map(function(img){
    var href;
    href = img.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || img.getAttribute('href');
    if (!href || /^data:/.exec(href)) {
      return;
    }
    return (dataurlCache[href] || (dataurlCache[href] = fetch(href).then(function(it){
      return it.blob();
    }).then(blobToDataurl))).then(function(url){
      if (img.hasAttribute('href')) {
        return img.setAttribute('href', url);
      } else {
        return img.setAttributeNS('http://www.w3.org/1999/xlink', 'href', url);
      }
    });
  }));
};
patternFrames = {};
decodeFrames = function(url){
  return fetch(url).then(function(r){
    return r.blob();
  }).then(function(blob){
    return blob.arrayBuffer().then(function(data){
      return {
        data: data,
        type: blob.type || 'image/gif'
      };
    });
  }).then(function(arg$){
    var data, type, dec;
    data = arg$.data, type = arg$.type;
    dec = new ImageDecoder({
      data: data,
      type: type
    });
    return Promise.all([dec.tracks.ready, dec.completed]).then(function(){
      var count, canvas, frames, step;
      count = Math.min(60, dec.tracks.selectedTrack.frameCount || 1);
      canvas = document.createElement('canvas');
      frames = [];
      step = function(i){
        if (i >= count) {
          return frames;
        }
        return dec.decode({
          frameIndex: i
        }).then(function(arg$){
          var image;
          image = arg$.image;
          canvas.width = image.displayWidth;
          canvas.height = image.displayHeight;
          canvas.getContext('2d').drawImage(image, 0, 0);
          frames.push({
            url: canvas.toDataURL(),
            delay: Math.max(20, Math.round((image.duration || 100000) / 1000))
          });
          image.close();
          return step(i + 1);
        });
      };
      return step(0);
    });
  });
};
ANIMATED = {
  gif: {
    type: 'image/gif',
    ext: 'gif',
    opaque: true,
    sink: function(w, h){
      return gifencLoad().then(function(arg$){
        var GIFEncoder, quantize, applyPalette, enc;
        GIFEncoder = arg$.GIFEncoder, quantize = arg$.quantize, applyPalette = arg$.applyPalette;
        enc = GIFEncoder();
        return {
          add: function(canvas, delay){
            var data, palette;
            data = canvas.getContext('2d').getImageData(0, 0, w, h).data;
            palette = quantize(data, 256);
            return enc.writeFrame(applyPalette(data, palette), w, h, {
              palette: palette,
              delay: delay
            });
          },
          finish: function(){
            enc.finish();
            return new Blob([enc.bytes()], {
              type: 'image/gif'
            });
          }
        };
      });
    }
  },
  webp: {
    type: 'image/webp',
    ext: 'webp',
    sink: function(w, h){
      return Promise.resolve({
        frames: [],
        add: function(canvas, delay){
          var this$ = this;
          return new Promise(function(res){
            return canvas.toBlob(res, 'image/webp', 0.9);
          }).then(function(b){
            return b.arrayBuffer();
          }).then(function(buf){
            return this$.frames.push({
              data: new Uint8Array(buf),
              delay: delay
            });
          });
        },
        finish: function(){
          return webpAnimate(this.frames, w, h);
        }
      });
    }
  },
  mp4: {
    type: 'video/mp4',
    ext: 'mp4',
    video: true,
    opaque: true,
    sink: function(w, h){
      return videoSink('mp4', w, h);
    }
  },
  webm: {
    type: 'video/webm',
    ext: 'webm',
    video: true,
    sink: function(w, h){
      return videoSink('webm', w, h);
    }
  }
};
mediabunny = null;
mediabunnyLoad = function(){
  return mediabunny = mediabunny || fetch('/assets/lib/mediabunny/main/mediabunny.min.mjs').then(function(r){
    if (r.ok) {
      return r.text();
    } else {
      return Promise.reject(new Error("cannot load mediabunny ( " + r.status + " )"));
    }
  }).then(function(code){
    return new Function('u', 'return import(u)')(URL.createObjectURL(new Blob([code], {
      type: 'text/javascript'
    })));
  })['catch'](function(e){
    mediabunny = null;
    return Promise.reject(e);
  });
};
videoSink = function(format, w, h){
  var codec;
  if (!window.VideoEncoder) {
    return Promise.resolve({
      add: function(){},
      finish: function(){
        return null;
      }
    });
  }
  codec = format === 'mp4' ? 'avc' : 'vp9';
  return mediabunnyLoad().then(function(M){
    return M.canEncodeVideo(codec, {
      width: w,
      height: h
    }).then(function(ok){
      var canvas, ctx, output, source, t, started;
      if (!ok) {
        return {
          add: function(){},
          finish: function(){
            return null;
          }
        };
      }
      canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      ctx = canvas.getContext('2d');
      output = new M.Output({
        format: format === 'mp4'
          ? new M.Mp4OutputFormat({
            fastStart: 'in-memory'
          })
          : new M.WebMOutputFormat(),
        target: new M.BufferTarget()
      });
      source = new M.CanvasSource(canvas, {
        codec: codec,
        quality: M.QUALITY_HIGH,
        alpha: format === 'mp4' ? 'discard' : 'keep'
      });
      output.addVideoTrack(source);
      t = 0;
      started = output.start();
      return {
        add: function(src, delay){
          return started.then(function(){
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(src, 0, 0);
            return source.add(t / 1000, delay / 1000).then(function(){
              return t = t + delay;
            });
          });
        },
        finish: function(){
          return started.then(function(){
            return output.finalize();
          }).then(function(){
            return new Blob([output.target.buffer], {
              type: format === 'mp4' ? 'video/mp4' : 'video/webm'
            });
          });
        }
      };
    });
  });
};
webpAnimate = function(frames, w, h){
  var u24, u32, str, chunk, imageChunks, body, i$, len$, f;
  u24 = function(v){
    return [v & 255, v >> 8 & 255, v >> 16 & 255];
  };
  u32 = function(v){
    return [v & 255, v >> 8 & 255, v >> 16 & 255, v >> 24 & 255];
  };
  str = function(s){
    var i$, i, results$ = [];
    for (i$ = 0; i$ < 4; ++i$) {
      i = i$;
      results$.push(s.charCodeAt(i));
    }
    return results$;
  };
  chunk = function(id, data){
    var out;
    out = str(id).concat(u32(data.length), Array.from(data));
    if (data.length % 2) {
      out.push(0);
    }
    return out;
  };
  imageChunks = function(bytes){
    var out, o, id, size, end;
    out = [];
    o = 12;
    while (o + 8 <= bytes.length) {
      id = String.fromCharCode(bytes[o], bytes[o + 1], bytes[o + 2], bytes[o + 3]);
      size = bytes[o + 4] | bytes[o + 5] << 8 | bytes[o + 6] << 16 | bytes[o + 7] << 24;
      end = o + 8 + size + size % 2;
      if (id === 'ALPH' || id === 'VP8 ' || id === 'VP8L') {
        out = out.concat(Array.from(bytes.subarray(o, end)));
      }
      o = end;
    }
    return out;
  };
  body = str('WEBP');
  body = body.concat(chunk('VP8X', [0x12, 0, 0, 0].concat(u24(w - 1), u24(h - 1))));
  body = body.concat(chunk('ANIM', [0, 0, 0, 0, 0, 0]));
  for (i$ = 0, len$ = frames.length; i$ < len$; ++i$) {
    f = frames[i$];
    body = body.concat(chunk('ANMF', u24(0).concat(u24(0), u24(w - 1), u24(h - 1), u24(f.delay), [0x02], imageChunks(f.data))));
  }
  return new Blob([new Uint8Array(str('RIFF').concat(u32(body.length), body))], {
    type: 'image/webp'
  });
};
var SLIDERS, frames, FORMATS;
SLIDERS = {
  fontSize: 'font-size-slider',
  lineHeight: 'line-height-slider',
  letterSpacing: 'letter-spacing-slider'
};
window.mtFrames = frames = {
  list: [null],
  idx: 0,
  snapshot: function(){
    var cur, e, keys, k;
    cur = editor.config.cur;
    e = editor.effects[editor.effects.type];
    keys = ['fontSize', 'lineHeight', 'letterSpacing', 'background'].concat((function(){
      var results$ = [];
      for (k in (e && e.js && e.js.edit) || {}) {
        results$.push(k);
      }
      return results$;
    }()));
    return {
      text: document.querySelector('#text-input').value,
      cur: (function(){
        var i$, ref$, len$, resultObj$ = {};
        for (i$ = 0, len$ = (ref$ = keys).length; i$ < len$; ++i$) {
          k = ref$[i$];
          if (cur[k] != null) {
            resultObj$[k] = cur[k];
          }
        }
        return resultObj$;
      }()),
      font: mtFont.override,
      pattern: mtPattern.cur,
      offset: import$({}, mtFrame.offset)
    };
  },
  restore: function(s){
    var k, ref$, v, n, ref1$;
    maketext.editor.input(s.text);
    for (k in ref$ = s.cur) {
      v = ref$[k];
      if (k === 'background' && !v) {
        editor.update(k, '');
        if (n = document.querySelector('#editor input[name=background]')) {
          n.parentNode.querySelector('.inner').style.background = '';
        }
      } else if (k === 'background') {
        mtShare.setColor(k, v);
      } else if (SLIDERS[k]) {
        if ((ref1$ = $(document.querySelector("#" + SLIDERS[k] + " .up.irs-input input")).data('ionRangeSlider')) != null) {
          ref1$.update({
            from: +v
          });
        }
        editor.update(k, +v);
      } else {
        mtShare.setParam(k, v);
      }
    }
    if (s.font !== mtFont.override) {
      mtFont.setOverride(s.font);
    }
    if (s.pattern !== mtPattern.cur) {
      mtPattern.set(s.pattern, true);
    }
    mtFrame.offset = import$({}, s.offset);
    mtFrame.apply();
    return mtFont.of(editor.effects.type).then(function(f){
      return mtFont.apply(document.querySelector('#cooltext'), f);
    })['catch'](function(){
      return null;
    }).then(function(){
      if (document.fonts) {
        return document.fonts.ready;
      }
    }).then(function(){
      return new Promise(function(res){
        return requestAnimationFrame(function(){
          return requestAnimationFrame(res);
        });
      });
    });
  },
  save: function(){
    return this.list[this.idx] = import$(this.list[this.idx] || {}, this.snapshot());
  },
  capture: function(s){
    var p, this$ = this;
    p = convert.prepare().then(function(arg$){
      var svg, width, height;
      svg = arg$.svg, width = arg$.width, height = arg$.height;
      svg.remove();
      return smiltool.svgToDataurl(svg.outerHTML).then(function(url){
        return s.thumb = url, s.ratio = width / height, s;
      });
    })['catch'](function(e){
      return console.warn("[maketext] frame thumb:", e);
    });
    this._cap = Promise.all([this._cap, p]);
    return p.then(function(){
      return this$.renderStrip();
    });
  },
  touch: function(){
    var this$ = this;
    clearTimeout(this._touch);
    if (this.list.length < 2 || this.busy) {
      return;
    }
    return this._touch = setTimeout(function(){
      if (!this$.busy) {
        return this$.capture(this$.save());
      }
    }, 1000);
  },
  all: function(){
    this.save();
    return this.list;
  },
  show: function(i){
    this.idx = i;
    this.render();
    return this.restore(this.list[i]);
  },
  freeze: function(){
    var svg, d, ghost, ref$;
    if (!(svg = document.querySelector('#cooltext svg'))) {
      return null;
    }
    d = document.createElement('div');
    d.innerHTML = svg.outerHTML.replace(/(id="|#)editing-/g, '$1frz-editing-');
    ghost = d.firstChild;
    ghost.classList.add('mt-frames-ghost');
    ref$ = ghost.style;
    ref$.position = 'absolute';
    ref$.left = 0;
    ref$.top = 0;
    ref$.width = '100%';
    ref$.height = svg.getBoundingClientRect().height + "px";
    ref$.pointerEvents = 'none';
    svg.parentNode.insertBefore(ghost, svg.nextSibling);
    return ghost;
  },
  enter: function(dir, ghost){
    var svg, opt, a, this$ = this;
    if (!(svg = document.querySelector('#cooltext svg'))) {
      if (ghost) {
        ghost.remove();
      }
      return Promise.resolve();
    }
    this.animating = true;
    opt = {
      duration: 260,
      easing: 'ease-out'
    };
    a = svg.animate([
      {
        transform: "translateX(" + dir * 4 + "%)"
      }, {
        transform: 'none'
      }
    ], opt);
    if (ghost) {
      ghost.animate([
        {
          opacity: 1
        }, {
          opacity: 0
        }
      ], opt);
    }
    return a.finished['catch'](function(){}).then(function(){
      if (ghost) {
        ghost.remove();
      }
      this$.animating = false;
      return this$.place();
    });
  },
  slide: function(i, dir){
    var ghost, this$ = this;
    ghost = this.freeze();
    return this.show(i).then(function(){
      return this$.enter(dir, ghost);
    });
  },
  go: function(i){
    var this$ = this;
    if (this.busy || i === this.idx || i < 0 || i >= this.list.length) {
      return Promise.resolve();
    }
    this.busy = true;
    clearTimeout(this._touch);
    this.capture(this.save());
    return this._cap.then(function(){
      return this$.slide(i, i > this$.idx
        ? 1
        : -1);
    })['finally'](function(){
      return this$.busy = false;
    });
  },
  add: function(){
    var s, t, ref$;
    if (this.busy) {
      return;
    }
    s = this.save();
    t = (ref$ = import$({}, s), ref$.cur = import$({}, s.cur), ref$.offset = import$({}, s.offset), ref$);
    this.list.splice(this.idx + 1, 0, t);
    this.idx++;
    this.capture(s);
    this._cap.then(function(){
      return t.thumb = s.thumb, t.ratio = s.ratio, t;
    });
    this.render();
    this.enter(1, this.freeze());
    return mtTrack('frame_add', {
      effect: editor.effects.type,
      count: this.list.length
    });
  },
  remove: function(i){
    var j;
    i == null && (i = this.idx);
    if (this.busy || this.list.length < 2) {
      return;
    }
    this.save();
    this.list.splice(i, 1);
    if (i < this.idx) {
      this.idx--;
      return this.render();
    }
    if (i > this.idx) {
      return this.render();
    }
    j = Math.min(i, this.list.length - 1);
    return this.slide(j, j < i ? -1 : 1);
  },
  reset: function(){
    this.list = [null];
    this.idx = 0;
    return this.render();
  },
  'export': function(format){
    var root;
    if (format === 'zip') {
      return convert.frames('zip');
    }
    if (!(root = this.panel)) {
      return convert.frames(format);
    }
    this._format = format;
    root.querySelector('.mt-frames-go').textContent = "Create " + (FORMATS[format] || format.toUpperCase());
    this.syncInterval();
    this._ldcv = this._ldcv || new ldcover({
      root: root
    });
    return this._ldcv.toggle(true);
  },
  syncInterval: function(){
    var root, ms;
    if (!(root = this.panel)) {
      return;
    }
    ms = +mtFrame.opt.interval || 1000;
    Array.from(root.querySelectorAll('[data-ms]')).map(function(it){
      return it.classList.toggle('active', +it.dataset.ms === ms);
    });
    root.querySelector('.mt-frames-total').textContent = Math.round(ms * this.list.length / 100) / 10 + "s";
    return root.querySelector('.mt-frames-count').textContent = this.list.length;
  },
  render: function(){
    var cooltext, n, i$, ref$, len$, menu, c, t, this$ = this;
    if (!(cooltext = document.querySelector('#cooltext'))) {
      return;
    }
    if (!this.root) {
      this.root = document.createElement('div');
      this.root.className = 'mt-frames';
      this.root.innerHTML = '<div class="mt-frames-btn mt-frames-prev" title="previous frame ( &#8592; )">&#8249;</div>\n<div class="mt-frames-btn mt-frames-next" title="next frame ( &#8594; )">&#8250;</div>\n<div class="mt-frames-strip"><div class="mt-frames-list"></div><div class="mt-frames-add" title="add a frame: copy this one, then edit it. download all frames as a GIF / MP4">+</div></div>';
      this.root.addEventListener('click', function(e){
        var n;
        if (e.target.closest('.mt-frames-prev')) {
          return this$.go(this$.idx - 1);
        } else if (e.target.closest('.mt-frames-next')) {
          return this$.go(this$.idx + 1);
        } else if (e.target.closest('.mt-frames-add')) {
          return this$.add();
        } else if (n = e.target.closest('.mt-frames-item')) {
          if (e.target.closest('.mt-frames-del')) {
            return this$.remove(+n.dataset.i);
          } else {
            return this$.go(+n.dataset.i);
          }
        }
      });
    }
    if (this.root.parentNode !== cooltext) {
      cooltext.appendChild(this.root);
    }
    n = this.list.length;
    this.root.classList.toggle('multi', n > 1);
    this.root.querySelector('.mt-frames-prev').classList.toggle('d-none', this.idx === 0);
    this.root.querySelector('.mt-frames-next').classList.toggle('d-none', this.idx >= n - 1);
    this.renderStrip();
    for (i$ = 0, len$ = (ref$ = Array.from(document.querySelectorAll('#editor-download-btn .mt-frames-menu'))).length; i$ < len$; ++i$) {
      menu = ref$[i$];
      menu.style.display = n < 2 ? 'none' : '';
      if (c = menu.querySelector('.mt-frames-count')) {
        c.textContent = n;
      }
      if (c = menu.querySelector('.mt-frames-cur')) {
        c.textContent = (this.idx + 1) + " of " + n;
      }
    }
    if (t = document.querySelector('#editor-download-btn .dropdown-toggle')) {
      t.classList.toggle('mt-has-frames', n > 1);
      t.dataset.frames = n;
    }
    return this.place();
  },
  renderStrip: function(){
    var list, n, items, i$, ref$, len$, i, s, d, img, a, strip;
    if (!(this.root && (list = this.root.querySelector('.mt-frames-list')))) {
      return;
    }
    n = this.list.length;
    items = Array.from(list.children);
    while (items.length > (n > 1 ? n : 0)) {
      items.pop().remove();
    }
    if (n < 2) {
      return;
    }
    for (i$ = 0, len$ = (ref$ = this.list).length; i$ < len$; ++i$) {
      i = i$;
      s = ref$[i$];
      if (!(d = items[i])) {
        d = document.createElement('div');
        d.className = 'mt-frames-item';
        d.innerHTML = '<img alt=""><span class="mt-frames-no"></span><span class="mt-frames-del" title="delete this frame">&times;</span>';
        list.appendChild(d);
        items.push(d);
      }
      d.dataset.i = i;
      d.classList.toggle('active', i === this.idx);
      d.querySelector('.mt-frames-no').textContent = i + 1;
      img = d.querySelector('img');
      if (s && s.thumb) {
        if (img.getAttribute('src') !== s.thumb) {
          img.src = s.thumb;
        }
      } else {
        img.removeAttribute('src');
      }
      d.style.width = Math.round(Math.max(40, Math.min(160, 44 * ((s && s.ratio) || 2)))) + "px";
    }
    if (a = list.children[this.idx]) {
      strip = this.root.querySelector('.mt-frames-strip');
      if (a.offsetLeft < strip.scrollLeft || a.offsetLeft + a.offsetWidth > strip.scrollLeft + strip.clientWidth) {
        return strip.scrollLeft = a.offsetLeft - strip.clientWidth / 2 + a.offsetWidth / 2;
      }
    }
  },
  place: function(){
    var cooltext, box, r, crop, ref$, x1, x2, y1, y2, cy, strip, bottom, f;
    if (this.animating || !(this.root && (cooltext = this.root.parentNode))) {
      return;
    }
    box = cooltext.getBoundingClientRect();
    r = (crop = cooltext.querySelector('.mt-crop')) ? crop.getBoundingClientRect() : null;
    if (!(r && r.width)) {
      r = {
        left: box.left + box.width / 2 - 150,
        right: box.left + box.width / 2 + 150,
        top: box.top,
        bottom: box.bottom
      };
    }
    ref$ = [r.left - box.left, r.right - box.left, r.top - box.top, r.bottom - box.top], x1 = ref$[0], x2 = ref$[1], y1 = ref$[2], y2 = ref$[3];
    cy = Math.round((y1 + y2) / 2) + "px";
    ref$ = this.root.querySelector('.mt-frames-prev').style;
    ref$.left = Math.round(Math.max(4, x1 - 52)) + "px";
    ref$.top = cy;
    ref$ = this.root.querySelector('.mt-frames-next').style;
    ref$.left = Math.round(Math.min(box.width - 48, x2 + 8)) + "px";
    ref$.top = cy;
    strip = this.root.querySelector('.mt-frames-strip');
    bottom = (f = document.querySelector('#editor .footer'))
      ? f.getBoundingClientRect().top - box.top - strip.offsetHeight - 8
      : box.height;
    return ref$ = strip.style, ref$.left = Math.round(box.width / 2) + "px", ref$.top = Math.round(Math.min(y2 + 12, bottom)) + "px", ref$.maxWidth = Math.round(box.width - 32) + "px", ref$;
  }
};
FORMATS = {
  gif: 'GIF',
  webp: 'WebP',
  mp4: 'MP4',
  webm: 'WebM'
};
window.addEventListener('resize', function(){
  return frames.place();
});
document.addEventListener('keydown', function(e){
  var t;
  if (!(document.body.classList.contains('editing') && frames.list.length > 1)) {
    return;
  }
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) {
    return;
  }
  if ((t = e.target) && (t.isContentEditable || t.closest('input, textarea, select, .modal.show, .ldcv.active'))) {
    return;
  }
  if (e.key === 'ArrowLeft') {
    frames.go(frames.idx - 1);
  } else if (e.key === 'ArrowRight') {
    frames.go(frames.idx + 1);
  } else {
    return;
  }
  return e.preventDefault();
});
document.addEventListener('DOMContentLoaded', function(){
  var root;
  if (!(root = frames.panel = document.querySelector('#frames-panel'))) {
    return;
  }
  return root.addEventListener('click', function(e){
    var n;
    if (n = e.target.closest('[data-ms]')) {
      mtFrame.setOpt('interval', +n.dataset.ms);
      return frames.syncInterval();
    } else if (e.target.closest('.mt-frames-go')) {
      frames._ldcv.toggle(false);
      return convert.frames(frames._format);
    }
  });
});
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}
var tpl, style, star, n, k, v, wrap, bar, gallery;
tpl = document.querySelector('#mt-core-scripts');
style = document.createElement('style');
document.head.appendChild(style);
star = window.mtStar = {
  list: [],
  filter: 'all',
  has: function(name){
    return in$(name, this.list);
  },
  set: function(list){
    var n;
    this.list = list;
    style.textContent = list.map(function(it){
      return "[data-star=\"" + it + "\"]";
    }).join(',') + (list.length ? '{color:#f5b301 !important;opacity:1 !important}' : '');
    if (n = document.querySelector('[data-star-filter=starred] .mt-count')) {
      n.textContent = list.length || '';
    }
    if (this.filter === 'starred') {
      return this.show('starred');
    }
  },
  fetch: function(){
    var this$ = this;
    return ld$.fetch('/api/star', {
      method: 'GET'
    }, {
      type: 'json'
    }).then(function(list){
      list == null && (list = []);
      return this$.set(list);
    });
  },
  core: function(){
    return mtCore.load();
  },
  preload: function(){
    return mtCore.preload();
  },
  toggle: function(name){
    var this$ = this;
    return this.core().then(function(core){
      return core.auth.ensure();
    }).then(function(){
      return this$.fetch();
    }).then(function(){
      var add;
      add = !this$.has(name);
      mtTrack(add ? 'star' : 'unstar', {
        effect: name
      });
      return ld$.fetch("/api/star/" + encodeURIComponent(name), {
        method: add ? 'PUT' : 'DELETE'
      }, {
        type: 'json'
      }).then(function(){
        return this$.set(add
          ? this$.list.concat([name])
          : this$.list.filter(function(it){
            return it !== name;
          }));
      });
    })['catch'](function(e){
      if (e && e.id === 1000) {
        return;
      }
      return console.warn("[maketext] star:", e);
    });
  },
  show: function(filter){
    var n;
    this.filter = filter;
    Array.from(document.querySelectorAll('[data-star-filter]')).map(function(it){
      return it.classList.toggle('active', it.dataset.starFilter === filter);
    });
    editor.gallery.show(filter === 'starred' ? this.list : null);
    if (n = document.querySelector('.mt-star-empty')) {
      return n.classList.toggle('d-none', !(filter === 'starred' && !this.list.length));
    }
  }
};
if (tpl) {
  if (n = document.querySelector('[data-star-filter=all] .mt-count')) {
    n.textContent = (function(){
      var ref$, results$ = [];
      for (k in ref$ = effects) {
        v = ref$[k];
        if (!v.page) {
          results$.push(k);
        }
      }
      return results$;
    }()).length;
  }
  if (wrap = document.querySelector('.mt-star-filter-wrap')) {
    bar = wrap.querySelector('.mt-star-filter');
    gallery = document.querySelector('#gallery');
    document.addEventListener('scroll', function(){
      return bar.classList.toggle('fixed', wrap.getBoundingClientRect().top < 84 && (!gallery || gallery.getBoundingClientRect().bottom > 84 + wrap.offsetHeight));
    }, {
      passive: true
    });
  }
  document.addEventListener('click', function(e){
    var n;
    if (n = e.target.closest('[data-star]')) {
      e.preventDefault();
      return star.toggle(n.dataset.star);
    }
    if (n = e.target.closest('[data-star-filter]')) {
      e.preventDefault();
      return star.show(n.dataset.starFilter);
    }
  });
  idle(function(){
    return star.fetch().then(function(){
      var ref$;
      if (!/[?&]starred=1/.test(location.search)) {
        return;
      }
      star.show('starred');
      return (ref$ = document.querySelector('.mt-star-filter-wrap')) != null ? ref$.scrollIntoView() : void 8;
    })['catch'](function(e){
      return console.warn("[maketext] star:", e);
    });
  }, 1000);
  document.addEventListener('mt-user', function(){
    return star.fetch()['catch'](function(e){
      return console.warn("[maketext] star:", e);
    });
  });
  idle(function(){
    return star.preload();
  }, 4000);
  document.addEventListener('pointerover', function(e){
    if (e.target.closest('[data-star], [data-star-filter]')) {
      return star.preload();
    }
  });
}
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}