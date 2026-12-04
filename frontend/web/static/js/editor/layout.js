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