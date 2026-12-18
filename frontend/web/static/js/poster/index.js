var SVGNS, XLINK, FONTLINKS, ART, TEMPLATES, SIZES, XFLBASE, SKIP, $$, $1, el, fontCache, loadFont, scopeIds, fxName, paint, st, uid, svg, layerRoot, selRoot, cur, place, fillArt, fillText, ARTBASE, LIB, artUrl, fillImg, fill, addLayer, removeLayer, reorder, duplicate, setBg, setSize, loadTemplate, fitStage, localBox, toStage, unit, drawSel, select, toSvg, drag, esc, baseW, layerName, colorField, posterHtml, commonHtml, editHtml, transformHtml, layersHtml, syncTransform, pickers, pickerId, initColors, colorChange, panel, panelRoot, chooser, chooseFont, showTab, tplThumb, initPanes, blobToDataurl, textToPath, downloadPng, layerDrag, side;
SVGNS = 'http://www.w3.org/2000/svg';
XLINK = 'http://www.w3.org/1999/xlink';
FONTLINKS = 'https://xlfont.maketext.io/links';
ART = window.posterArt;
TEMPLATES = window.posterTemplates;
SIZES = [
  {
    key: 'square',
    name: 'Square 1:1',
    w: 1080,
    h: 1080
  }, {
    key: 'portrait',
    name: 'Portrait 4:5',
    w: 1080,
    h: 1350
  }, {
    key: 'story',
    name: 'Story 9:16',
    w: 1080,
    h: 1920
  }, {
    key: 'wide',
    name: 'Wide 16:9',
    w: 1920,
    h: 1080
  }
];
XFLBASE = 'https://xlfont.maketext.io';
SKIP = ['brick-neon', 'cloud', 'confetti', 'echo', 'frosted', 'galaxy', 'groovy', 'highlighter', 'led', 'love', 'manga', 'pumpkin', 'rain', 'sakura', 'shadow', 'sunset', 'synthwave', 'underwater', 'vintage', 'goldstamp'];
$$ = function(s, n){
  n == null && (n = document);
  return Array.from(n.querySelectorAll(s));
};
$1 = function(s, n){
  n == null && (n = document);
  return n.querySelector(s);
};
el = function(tag, attrs){
  var n, k, v;
  attrs == null && (attrs = {});
  n = document.createElementNS(SVGNS, tag);
  for (k in attrs) {
    v = attrs[k];
    n.setAttribute(k, v);
  }
  return n;
};
fontCache = {};
loadFont = function(name){
  var that, path;
  if (that = fontCache[name]) {
    return that;
  }
  path = in$('/', name)
    ? name
    : name + "/normal/400.ttf";
  return fontCache[name] = xfl.load({
    path: FONTLINKS + "/" + encodeURI(path),
    name: name
  }).then(function(f){
    return document.fonts.load("64px \"" + f.cssName + "\"").then(function(){
      return f;
    });
  })['catch'](function(e){
    delete fontCache[name];
    return Promise.reject(e);
  });
};
scopeIds = function(html, pre){
  var ids, i$, len$, id, esc;
  ids = Array.from(html.matchAll(/\sid="([^"]+)"/g)).map(function(m){
    return m[1];
  });
  for (i$ = 0, len$ = ids.length; i$ < len$; ++i$) {
    id = ids[i$];
    esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html.replace(new RegExp('id="' + esc + '"', 'g'), 'id="' + pre + id + '"').replace(new RegExp('#' + esc + '(?=[)"\'\\s])', 'g'), '#' + pre + id);
  }
  return html;
};
fxName = function(k){
  var ref$;
  return ((ref$ = effects[k]) != null ? ref$.name : void 8) || k.split('-').map(function(it){
    return it[0].toUpperCase() + it.slice(1);
  }).join(' ');
};
paint = function(s, cs){
  return s.replace(/\{(\d)\}/g, function(m, i){
    return cs[+i - 1] || '#000';
  });
};
st = {
  w: 1080,
  h: 1350,
  bg: {
    c1: '#ffffff',
    c2: '#ffffff'
  },
  layers: [],
  sel: null
};
uid = 0;
svg = $1('#pt-svg');
layerRoot = $1('#pt-layers');
selRoot = $1('#pt-sel');
cur = function(){
  return st.layers.find(function(it){
    return it.id === st.sel;
  });
};
place = function(l){
  l.node.setAttribute('transform', "translate(" + l.x + " " + l.y + ") rotate(" + (l.r || 0) + ") scale(" + l.s * (l.fh ? -1 : 1) + " " + l.s * (l.fv ? -1 : 1) + ")");
  if (l.op != null && l.op < 1) {
    l.node.setAttribute('opacity', l.op);
  } else {
    l.node.removeAttribute('opacity');
  }
  if (l.id === st.sel) {
    drawSel();
    return syncTransform();
  }
};
fillArt = function(l){
  l.inner.setAttribute('transform', 'translate(-100 -100)');
  return l.inner.innerHTML = paint(ART[l.key].svg, l.colors);
};
fillText = function(l){
  var ver, fx, font, that;
  ver = l.ver = (l.ver || 0) + 1;
  fx = effects[l.effect];
  font = (that = l.fontPick)
    ? document.fonts.load("64px \"" + that.cssName + "\"").then(function(){
      return l.fontPick;
    })
    : loadFont(l.font || fx.font);
  return Promise.all([
    mteffect.load(l.effect), font['catch'](function(){
      return null;
    })
  ]).then(function(arg$){
    var e, f, body, texts, err;
    e = arg$[0], f = arg$[1];
    if (ver !== l.ver) {
      return;
    }
    body = scopeIds(e.html, "pt" + l.id + "-").replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    l.inner.setAttribute('transform', 'translate(-250 -75)');
    l.inner.innerHTML = body;
    l.fx = e;
    l.fontObj = f;
    texts = $$('text', l.inner);
    texts.map(function(it){
      return mtSetText(it, l.text);
    });
    if (f) {
      texts.map(function(it){
        return it.style.fontFamily = "\"" + f.cssName + "\"";
      });
    }
    if (e.js && e.js.watch && Object.keys(l.params).length) {
      try {
        e.js.watch(l.params, {}, l.inner);
      } catch (e$) {
        err = e$;
        console.warn("[poster] watch", err);
      }
    }
    if (l.id === st.sel) {
      drawSel();
      return panel();
    }
  })['catch'](function(e){
    return console.warn("[poster] effect", e);
  });
};
ARTBASE = '/assets/poster/art';
LIB = {
  art: {},
  bg: {}
};
artUrl = function(a){
  return ARTBASE + "/" + a.key + "." + (a.svg ? 'svg' : 'png');
};
fillImg = function(l){
  var a;
  a = LIB.art[l.key];
  l.inner.innerHTML = '';
  return l.inner.appendChild(el('image', {
    href: artUrl(a),
    x: -a.w / 2,
    y: -a.h / 2,
    width: a.w,
    height: a.h
  }));
};
fill = function(l){
  switch (l.type) {
  case 'art':
    return fillArt(l);
  case 'img':
    return fillImg(l);
  default:
    return fillText(l);
  }
};
addLayer = function(o, opt){
  var l;
  opt == null && (opt = {});
  l = import$({
    id: ++uid,
    x: st.w / 2,
    y: st.h / 2,
    r: 0,
    params: {}
  }, o);
  if (l.type === 'art') {
    l.colors = (l.colors || ART[l.key].colors).slice();
    l.s = (l.w || 300) / 200;
  } else if (l.type === 'img') {
    l.s = (l.w || 300) / LIB.art[l.key].w;
  } else {
    l.s = (l.size || 96) / 64;
    l.text == null && (l.text = 'Your Text');
  }
  delete l.w;
  delete l.size;
  l.node = el('g', {
    'class': "pt-layer pt-" + l.type,
    'data-id': l.id
  });
  l.inner = el('g');
  l.node.appendChild(l.inner);
  layerRoot.appendChild(l.node);
  st.layers.push(l);
  place(l);
  fill(l);
  if (opt.select) {
    select(l.id);
  }
  return l;
};
removeLayer = function(l){
  l.node.remove();
  st.layers.splice(st.layers.indexOf(l), 1);
  if (st.sel === l.id) {
    return select(null);
  } else if (st.tab === 'layers') {
    return panel();
  }
};
reorder = function(l, d){
  var i, j;
  i = st.layers.indexOf(l);
  j = Math.max(0, Math.min(st.layers.length - 1, i + d));
  if (i === j) {
    return;
  }
  st.layers.splice(i, 1);
  st.layers.splice(j, 0, l);
  st.layers.map(function(it){
    return layerRoot.appendChild(it.node);
  });
  if (st.tab === 'layers') {
    return panel();
  }
};
duplicate = function(l){
  var o, ref$;
  o = (ref$ = {}, ref$.type = l.type, ref$.key = l.key, ref$.effect = l.effect, ref$.text = l.text, ref$.font = l.font, ref$.fontPick = l.fontPick, ref$.r = l.r, ref$.fh = l.fh, ref$.fv = l.fv, ref$.op = l.op, ref$);
  o.x = l.x + 40;
  o.y = l.y + 40;
  o.params = import$({}, l.params);
  if (l.type === 'art') {
    o.colors = l.colors.slice();
    o.w = l.s * 200;
  } else if (l.type === 'img') {
    o.w = l.s * baseW(l);
  } else {
    o.size = l.s * 64;
  }
  return addLayer(o, {
    select: true
  });
};
setBg = function(){
  var stops, img;
  stops = $$('#pt-grad stop');
  stops[0].setAttribute('stop-color', st.bg.c1);
  stops[1].setAttribute('stop-color', st.bg.c2);
  img = $1('#pt-bgimg');
  if (st.bg.img) {
    img.setAttribute('href', ARTBASE + "/bg/" + st.bg.img + ".webp");
  } else {
    img.removeAttribute('href');
  }
  return img.style.display = st.bg.img ? '' : 'none';
};
setSize = function(w, h, rescale){
  var ref$, kx, ky, k;
  rescale == null && (rescale = true);
  if (rescale) {
    ref$ = [w / st.w, h / st.h], kx = ref$[0], ky = ref$[1];
    k = Math.min(kx, ky);
    st.layers.map(function(l){
      l.x = l.x * kx;
      l.y = l.y * ky;
      l.s = l.s * k;
      return place(l);
    });
  }
  st.w = w;
  st.h = h;
  svg.setAttribute('viewBox', "0 0 " + w + " " + h);
  $1('#pt-bg').setAttribute('width', w);
  $1('#pt-bg').setAttribute('height', h);
  $1('#pt-bgimg').setAttribute('width', w);
  $1('#pt-bgimg').setAttribute('height', h);
  $$('.pt-sizes button').map(function(it){
    return it.classList.toggle('active', it.dataset.w === w + "" && it.dataset.h === h + "");
  });
  fitStage();
  return drawSel();
};
loadTemplate = function(t){
  st.layers.slice().map(function(it){
    return it.node.remove();
  });
  st.layers = [];
  select(null);
  st.bg = import$({
    img: null
  }, t.bg);
  setBg();
  setSize(t.w, t.h, false);
  t.layers.map(function(it){
    return addLayer(import$({}, it));
  });
  $$('.pt-tpl').map(function(it){
    return it.classList.toggle('active', it.dataset.key === t.key);
  });
  return panel();
};
fitStage = function(){
  var box, pad, k;
  box = $1('.pt-stage');
  pad = 32;
  k = Math.min((box.clientWidth - pad * 2) / st.w, (box.clientHeight - pad * 2) / st.h);
  svg.style.width = Math.floor(st.w * k) + "px";
  return svg.style.height = Math.floor(st.h * k) + "px";
};
localBox = function(l){
  var b, e, ref$, ox, oy;
  b = (function(){
    try {
      return l.inner.getBBox();
    } catch (e$) {
      e = e$;
      return null;
    }
  }());
  if (!b) {
    return null;
  }
  if (!b.width && !b.height) {
    return null;
  }
  ref$ = (function(){
    switch (l.type) {
    case 'art':
      return [-100, -100];
    case 'img':
      return [0, 0];
    default:
      return [-250, -75];
    }
  }()), ox = ref$[0], oy = ref$[1];
  b = {
    x: b.x + ox,
    y: b.y + oy,
    width: b.width,
    height: b.height
  };
  if (l.fh) {
    b.x = -(b.x + b.width);
  }
  if (l.fv) {
    b.y = -(b.y + b.height);
  }
  return b;
};
toStage = function(l, px, py){
  var a, ref$, x, y;
  a = (l.r || 0) * Math.PI / 180;
  ref$ = [px * l.s, py * l.s], x = ref$[0], y = ref$[1];
  return [l.x + x * Math.cos(a) - y * Math.sin(a), l.y + x * Math.sin(a) + y * Math.cos(a)];
};
unit = function(){
  return st.w / (svg.clientWidth || st.w);
};
drawSel = function(){
  var l, b, u, pad, pts, top, knob;
  selRoot.innerHTML = '';
  if (!(l = cur()) || !(b = localBox(l))) {
    return;
  }
  u = unit();
  pad = 8 * u / l.s;
  b = {
    x: b.x - pad,
    y: b.y - pad,
    width: b.width + pad * 2,
    height: b.height + pad * 2
  };
  pts = [[b.x, b.y], [b.x + b.width, b.y], [b.x + b.width, b.y + b.height], [b.x, b.y + b.height]].map(function(arg$){
    var x, y;
    x = arg$[0], y = arg$[1];
    return toStage(l, x, y);
  });
  selRoot.appendChild(el('polygon', {
    points: pts.map(function(it){
      return it.join(',');
    }).join(' '),
    'class': 'pt-sel-box',
    'stroke-width': 2 * u
  }));
  top = toStage(l, b.x + b.width / 2, b.y);
  knob = toStage(l, b.x + b.width / 2, b.y - 28 * u / l.s);
  selRoot.appendChild(el('line', {
    x1: top[0],
    y1: top[1],
    x2: knob[0],
    y2: knob[1],
    'class': 'pt-sel-box',
    'stroke-width': 2 * u
  }));
  selRoot.appendChild(el('circle', {
    cx: knob[0],
    cy: knob[1],
    r: 9 * u,
    'class': 'pt-handle pt-rotate',
    'stroke-width': 2 * u,
    'data-act': 'rotate'
  }));
  return pts.map(function(p, i){
    var a, cursor;
    a = ((l.r || 0) + [225, 315, 45, 135][i] + 360) % 180;
    cursor = a < 22.5 || a >= 157.5
      ? 'ew-resize'
      : a < 67.5
        ? 'nwse-resize'
        : a < 112.5 ? 'ns-resize' : 'nesw-resize';
    return selRoot.appendChild(el('rect', {
      x: p[0] - 8 * u,
      y: p[1] - 8 * u,
      width: 16 * u,
      height: 16 * u,
      rx: 3 * u,
      'class': 'pt-handle pt-scale',
      'stroke-width': 2 * u,
      'data-act': 'scale',
      style: "cursor:" + cursor
    }));
  });
};
select = function(id){
  st.sel = id;
  $$('.pt-layer').map(function(it){
    return it.classList.toggle('selected', +it.dataset.id === id);
  });
  drawSel();
  return panel();
};
toSvg = function(e){
  var p;
  p = svg.createSVGPoint();
  p.x = e.clientX;
  p.y = e.clientY;
  return p.matrixTransform(svg.getScreenCTM().inverse());
};
drag = null;
svg.addEventListener('pointerdown', function(e){
  var p, act, l, n;
  p = toSvg(e);
  if ((act = e.target.dataset.act) && (l = cur())) {
    drag = {
      act: act,
      l: l,
      p: p,
      x: l.x,
      y: l.y,
      s: l.s,
      r: l.r || 0
    };
  } else if (n = e.target.closest('.pt-layer')) {
    l = st.layers.find(function(it){
      return it.id === +n.dataset.id;
    });
    if (st.sel !== l.id) {
      select(l.id);
    }
    drag = {
      act: 'move',
      l: l,
      p: p,
      x: l.x,
      y: l.y
    };
  } else {
    select(null);
    return;
  }
  svg.setPointerCapture(e.pointerId);
  return e.preventDefault();
});
svg.addEventListener('pointermove', function(e){
  var p, l, d0, d1, a0, a1, r, snap;
  if (!drag) {
    return;
  }
  p = toSvg(e);
  l = drag.l;
  switch (drag.act) {
  case 'move':
    l.x = drag.x + p.x - drag.p.x;
    l.y = drag.y + p.y - drag.p.y;
    break;
  case 'scale':
    d0 = Math.hypot(drag.p.x - drag.x, drag.p.y - drag.y);
    d1 = Math.hypot(p.x - drag.x, p.y - drag.y);
    l.s = Math.max(0.05, drag.s * d1 / (d0 || 1));
    break;
  case 'rotate':
    a0 = Math.atan2(drag.p.y - drag.y, drag.p.x - drag.x);
    a1 = Math.atan2(p.y - drag.y, p.x - drag.x);
    r = drag.r + (a1 - a0) * 180 / Math.PI;
    r = (r % 360 + 540) % 360 - 180;
    snap = Math.round(r / 45) * 45;
    l.r = Math.abs(r - snap) < 4
      ? snap
      : Math.round(r);
  }
  return place(l);
});
svg.addEventListener('pointerup', function(){
  if (!drag) {
    return;
  }
  drag = null;
  return panel();
});
svg.addEventListener('dblclick', function(e){
  var ref$;
  if (e.target.closest('.pt-text')) {
    return (ref$ = $1('#pt-panel textarea')) != null ? ref$.focus() : void 8;
  }
});
document.addEventListener('keydown', function(e){
  var ref$, l, step;
  if (/input|textarea|select/i.test((ref$ = document.activeElement) != null ? ref$.tagName : void 8) || !(l = cur())) {
    return;
  }
  step = e.shiftKey ? 20 : 2;
  switch (e.key) {
  case 'Delete':
  case 'Backspace':
    removeLayer(l);
    break;
  case 'ArrowLeft':
    l.x -= step;
    break;
  case 'ArrowRight':
    l.x += step;
    break;
  case 'ArrowUp':
    l.y -= step;
    break;
  case 'ArrowDown':
    l.y += step;
    break;
  case 'Escape':
    select(null);
    break;
  default:
    return;
  }
  if (st.layers.includes(l)) {
    place(l);
  }
  return e.preventDefault();
});
esc = function(s){
  return (s + "").replace(/[&<>"']/g, function(c){
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c];
  });
};
st.tab = 'edit';
baseW = function(l){
  switch (l.type) {
  case 'text':
    return 64;
  case 'img':
    return LIB.art[l.key].w;
  default:
    return 200;
  }
};
layerName = function(l){
  switch (l.type) {
  case 'text':
    return l.text.split('\n')[0] || 'Text';
  case 'img':
    return LIB.art[l.key].name;
  default:
    return ART[l.key].name;
  }
};
colorField = function(label, attr, value){
  return "<div class=\"pt-f\"><label>" + esc(label) + "</label><div class=\"color\"><input class=\"form-control form-control-sm\" " + attr + " value=\"" + value + "\" data-classname=\"no-button compact-palette flat\" data-exclusive=\"true\"><div class=\"inner\" style=\"background:" + value + "\"></div></div></div>";
};
posterHtml = function(){
  return "<h6>Poster</h6>\n<label>Size</label>\n<div class=\"pt-sizes\">" + SIZES.map(function(s){
    return "<button type='button' data-w='" + s.w + "' data-h='" + s.h + "' class='" + (s.w === st.w && s.h === st.h ? 'active' : '') + "'>" + s.name + "<small>" + s.w + "×" + s.h + "</small></button>";
  }).join('') + "</div>\n<div class=\"pt-grid\">\n  " + colorField('Background top', "data-bg='c1'", st.bg.c1) + "\n  " + colorField('Background bottom', "data-bg='c2'", st.bg.c2) + "\n</div>\n<p class=\"pt-hint\">Click anything on the poster to edit it, or drag an illustration onto it. Drag to move, use the corners to resize and the dot to rotate. Double-click a text to type.</p>";
};
commonHtml = function(l){
  var ref$;
  return "<div class=\"pt-grid\">\n  <div class=\"pt-f\"><label>Opacity <span data-v=\"op\">" + Math.round(((ref$ = l.op) != null ? ref$ : 1) * 100) + "%</span></label><input type=\"range\" min=\"0\" max=\"100\" value=\"" + Math.round(((ref$ = l.op) != null ? ref$ : 1) * 100) + "\" data-k=\"op\"></div>\n  <div class=\"pt-f\"><label>Flip</label><div class=\"btn-group btn-group-sm d-flex\">\n    <button type=\"button\" class=\"btn btn-outline-secondary" + (l.fh ? ' active' : '') + "\" data-act=\"fh\" title=\"Flip horizontally\"><i class=\"fa fa-arrows-h\"></i></button>\n    <button type=\"button\" class=\"btn btn-outline-secondary" + (l.fv ? ' active' : '') + "\" data-act=\"fv\" title=\"Flip vertically\"><i class=\"fa fa-arrows-v\"></i></button>\n  </div></div>\n</div>";
};
editHtml = function(l){
  var html, fname, ref$, ref1$, edit, ref2$, ref3$, k, v, ref4$, val;
  html = "<h6>" + esc(l.type === 'text'
    ? fxName(l.effect)
    : layerName(l)) + "</h6>";
  if (l.type === 'text') {
    fname = ((ref$ = l.fontPick) != null ? ref$.cssName : void 8) || l.font || ((ref1$ = effects[l.effect]) != null ? ref1$.font : void 8) || '';
    html += "<label>Text</label>\n<textarea rows=\"3\" class=\"form-control\" data-k=\"text\">" + esc(l.text) + "</textarea>\n<div class=\"pt-grid\">\n<div class=\"pt-f\"><label>Font" + (l.fontPick || l.font ? ' <a href="#" data-act="font-reset">reset</a>' : '') + "</label><button type=\"button\" class=\"btn btn-sm btn-outline-secondary btn-block pt-font\" data-act=\"font\" title=\"" + esc(fname) + "\">" + esc(fname) + "</button></div>";
    edit = ((ref2$ = l.fx) != null ? (ref3$ = ref2$.js) != null ? ref3$.edit : void 8 : void 8) || {};
    for (k in edit) {
      v = edit[k];
      if ((ref4$ = v.type) === 'color' || ref4$ === 'number') {
        val = (ref4$ = l.params[k]) != null
          ? ref4$
          : v['default'];
        if (v.type === 'color') {
          html += colorField(v.name || k, "data-p='" + k + "'", val);
        } else {
          html += "<div class='pt-f'><label>" + esc(v.name || k) + "</label><input type='range' data-p='" + k + "' min='" + ((ref4$ = v.min) != null ? ref4$ : 0) + "' max='" + ((ref4$ = v.max) != null ? ref4$ : 10) + "' step='" + ((ref4$ = v.step) != null ? ref4$ : 1) + "' value='" + val + "'></div>";
        }
      }
    }
    html += "</div>";
  } else if (l.type === 'img') {
    html += "<p class='pt-hint'>" + LIB.art[l.key].tags.map(esc).join(' · ') + "</p>";
  } else {
    html += "<div class='pt-grid'>" + l.colors.map(function(c, i){
      return colorField("Color " + (i + 1), "data-c='" + i + "'", c);
    }).join('') + "</div>";
  }
  return html + commonHtml(l);
};
transformHtml = function(l){
  return "<h6>" + esc(layerName(l)) + "</h6>\n<div class=\"pt-grid\">\n  <div class=\"pt-f\"><label>X</label><input type=\"number\" class=\"form-control form-control-sm\" data-t=\"x\"></div>\n  <div class=\"pt-f\"><label>Y</label><input type=\"number\" class=\"form-control form-control-sm\" data-t=\"y\"></div>\n  <div class=\"pt-f\"><label>" + (l.type === 'text' ? 'Font size' : 'Width') + "</label><input type=\"number\" min=\"1\" class=\"form-control form-control-sm\" data-t=\"w\"></div>\n  <div class=\"pt-f\"><label>Rotate</label><input type=\"number\" min=\"-180\" max=\"180\" class=\"form-control form-control-sm\" data-t=\"r\"></div>\n</div>";
};
layersHtml = function(){
  var rows;
  rows = st.layers.slice().reverse().map(function(l){
    var icon;
    icon = l.type === 'text' ? 'fa-font' : 'fa-picture-o';
    return "<div class=\"pt-li" + (l.id === st.sel ? ' active' : '') + "\" data-id=\"" + l.id + "\" draggable=\"true\">\n<i class=\"fa fa-bars pt-grip\"></i><i class=\"fa " + icon + "\"></i><span>" + esc(layerName(l)) + "</span>\n<button type=\"button\" data-act=\"dup\" title=\"Duplicate\"><i class=\"fa fa-clone\"></i></button>\n<button type=\"button\" data-act=\"del\" title=\"Delete\"><i class=\"fa fa-trash-o\"></i></button></div>";
  });
  return "<h6>Layers</h6><div class='pt-lis'>" + rows.join('') + "</div><p class='pt-hint'>Drag to reorder. Top of the list is in front.</p>";
};
syncTransform = function(){
  var l, v, i$, ref$, len$, n, results$ = [];
  if (st.tab !== 'transform' || !(l = cur())) {
    return;
  }
  v = {
    x: Math.round(l.x),
    y: Math.round(l.y),
    w: Math.round(l.s * baseW(l)),
    r: Math.round(l.r || 0)
  };
  for (i$ = 0, len$ = (ref$ = $$('[data-t]', panelRoot)).length; i$ < len$; ++i$) {
    n = ref$[i$];
    if (document.activeElement !== n) {
      results$.push(n.value = v[n.dataset.t]);
    }
  }
  return results$;
};
pickers = [];
pickerId = 0;
initColors = function(){
  var pal, i$, ref$, len$, l, k, ref1$, v;
  pickers.map(function(it){
    try {
      it.toggle(false);
    } catch (e$) {}
    try {
      return it.destroy();
    } catch (e$) {}
  });
  pickers = [];
  pal = [st.bg.c1, st.bg.c2];
  for (i$ = 0, len$ = (ref$ = st.layers).length; i$ < len$; ++i$) {
    l = ref$[i$];
    if (l.colors) {
      pal = pal.concat(l.colors);
    }
    for (k in ref1$ = l.params) {
      v = ref1$[k];
      if (/^#/.test(v)) {
        pal.push(v);
      }
    }
  }
  pal = Array.from(new Set(pal.map(function(it){
    return it.toLowerCase();
  }))).slice(0, 10);
  return $$('.color input', panelRoot).map(function(input, i){
    var value, p;
    input.dataset.context = "pt-" + (++pickerId);
    value = input.value;
    p = new ldcolorpicker(input);
    p._input = input;
    p._init = true;
    p.on('change', function(c){
      if (!p._init) {
        return colorChange(p, ldcolor.web(c));
      }
    });
    pickers.push(p);
    return setTimeout(function(){
      p.setPalette({
        colors: pal.map(function(it){
          return {
            hex: it
          };
        })
      });
      p.setColor(value);
      input.value = value;
      return p._init = false;
    }, 0);
  });
};
colorChange = function(p, c){
  var input, l, ref$, ref1$, ref2$, err;
  input = p._input;
  input.value = c;
  input.nextElementSibling.style.background = c;
  l = cur();
  if (input.dataset.bg) {
    st.bg[input.dataset.bg] = c;
    return setBg();
  }
  if (!l) {
    return;
  }
  if (input.dataset.c != null) {
    l.colors[+input.dataset.c] = c;
    return fillArt(l);
  }
  if (input.dataset.p) {
    l.params[input.dataset.p] = c;
    if ((ref$ = l.fx) != null && ((ref1$ = ref$.js) != null && ref1$.watch)) {
      try {
        return l.fx.js.watch((ref2$ = {}, ref2$[input.dataset.p] = c, ref2$), {}, l.inner);
      } catch (e$) {
        err = e$;
        return console.warn("[poster] watch", err);
      }
    }
  }
};
panel = function(){
  var root, l;
  root = $1('#pt-panel');
  $$('.pt-rtabs button').map(function(it){
    return it.classList.toggle('active', it.dataset.tab === st.tab);
  });
  l = cur();
  root.innerHTML = (function(){
    switch (false) {
    case st.tab !== 'layers':
      return layersHtml();
    case !!l:
      return posterHtml();
    case st.tab !== 'transform':
      return transformHtml(l);
    default:
      return editHtml(l);
    }
  }());
  syncTransform();
  return initColors();
};
panelRoot = $1('#pt-panel');
panelRoot.addEventListener('input', function(e){
  var t, l, p, v, ref$, ref1$, ref2$, err;
  t = e.target;
  l = cur();
  if (t.closest('.color')) {
    if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(t.value) && (p = pickers.find(function(it){
      return it._input === t;
    }))) {
      p.setColor(t.value);
      colorChange(p, t.value);
    }
    return;
  }
  if (!l) {
    return;
  }
  if (t.dataset.p) {
    v = t.type === 'range'
      ? +t.value
      : t.value;
    l.params[t.dataset.p] = v;
    if ((ref$ = l.fx) != null && ((ref1$ = ref$.js) != null && ref1$.watch)) {
      try {
        l.fx.js.watch((ref2$ = {}, ref2$[t.dataset.p] = v, ref2$), {}, l.inner);
      } catch (e$) {
        err = e$;
        console.warn("[poster] watch", err);
      }
    }
    return;
  }
  if (t.dataset.t && t.value !== '') {
    v = +t.value;
    switch (t.dataset.t) {
    case 'x':
      l.x = v;
      break;
    case 'y':
      l.y = v;
      break;
    case 'w':
      l.s = Math.max(1, v) / baseW(l);
      break;
    case 'r':
      l.r = v;
    }
    return place(l);
  }
  switch (t.dataset.k) {
  case 'op':
    l.op = +t.value / 100;
    $1('[data-v=op]', panelRoot).textContent = t.value + "%";
    return place(l);
  case 'text':
    l.text = t.value;
    $$('text', l.inner).map(function(it){
      return mtSetText(it, l.text);
    });
    return drawSel();
  }
});
panelRoot.addEventListener('click', function(e){
  var li, l, ref$, b;
  if (li = e.target.closest('.pt-li')) {
    l = st.layers.find(function(it){
      return it.id === +li.dataset.id;
    });
    switch ((ref$ = e.target.closest('button')) != null && ref$.dataset.act) {
    case 'dup':
      duplicate(l);
      break;
    case 'del':
      removeLayer(l);
      break;
    default:
      select(l.id);
    }
    return;
  }
  if (!(b = e.target.closest('button, a'))) {
    return;
  }
  e.preventDefault();
  if (b.dataset.w) {
    return setSize(+b.dataset.w, +b.dataset.h);
  }
  l = cur();
  switch (b.dataset.act) {
  case 'bg-same':
    st.bg.c2 = st.bg.c1;
    setBg();
    return panel();
  case 'font':
    return chooseFont(l);
  case 'font-reset':
    l.font = null;
    l.fontPick = null;
    return fillText(l);
  case 'fh':
  case 'fv':
    l[b.dataset.act] = !l[b.dataset.act];
    b.classList.toggle('active', !!l[b.dataset.act]);
    return place(l);
  }
});
chooser = null;
chooseFont = function(l){
  var overlay, hide;
  if (!chooser) {
    overlay = document.createElement('div');
    overlay.className = 'mt-xfc-overlay mt-xfc-hidden';
    overlay.innerHTML = $1('#mt-xfc-tpl').innerHTML;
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
      target: null,
      xfc: new xfc({
        root: overlay.querySelector('.xfc'),
        meta: XFLBASE + "/meta",
        links: XFLBASE + "/links",
        initRender: false
      })
    };
    chooser.xfc.on('choose', function(font){
      var t;
      chooser.hide();
      if (font && (t = chooser.target) && st.layers.includes(t)) {
        t.fontPick = font;
        t.font = null;
        return fillText(t);
      }
    });
    chooser.xfc.init().then(function(){
      chooser.xfc.meta.family = chooser.xfc.meta.family.filter(function(it){
        return !/^jsMath /.test(it.n);
      });
      return chooser.xfc.render();
    });
  }
  chooser.target = l;
  return chooser.overlay.classList.remove('mt-xfc-hidden');
};
showTab = function(k){
  $$('.pt-tabs button').map(function(it){
    return it.classList.toggle('active', it.dataset.tab === k);
  });
  return $$('.pt-pane').map(function(it){
    return it.classList.toggle('d-none', it.dataset.pane !== k);
  });
};
tplThumb = function(t){
  var body;
  body = t.layers.map(function(l){
    var a, h, s, lines;
    if (l.type === 'img') {
      a = LIB.art[l.key];
      if (!a) {
        return '';
      }
      h = l.w * a.h / a.w;
      return "<image href='" + ARTBASE + "/" + a.key + ".png' x='" + (l.x - l.w / 2) + "' y='" + (l.y - h / 2) + "' width='" + l.w + "' height='" + h + "' transform='rotate(" + (l.r || 0) + " " + l.x + " " + l.y + ")'/>";
    }
    if (l.type === 'art') {
      a = ART[l.key];
      s = l.w / 200;
      return "<g transform='translate(" + l.x + " " + l.y + ") rotate(" + (l.r || 0) + ") scale(" + s + ") translate(-100 -100)'>" + paint(a.svg, l.colors || a.colors) + "</g>";
    } else {
      lines = l.text.split('\n');
      return lines.map(function(line, i){
        return "<text x='" + l.x + "' y='" + (l.y + (i - (lines.length - 1) / 2) * l.size * 1.1) + "' font-size='" + l.size + "' font-weight='900' fill='#fff' stroke='#000' stroke-width='" + l.size / 14 + "' paint-order='stroke' style='font-family:Arial Black,sans-serif'>" + esc(line) + "</text>";
      }).join('');
    }
  }).join('');
  return "<svg viewBox='0 0 " + t.w + " " + t.h + "'><defs><linearGradient id='tg-" + t.key + "' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + t.bg.c1 + "'/><stop offset='1' stop-color='" + t.bg.c2 + "'/></linearGradient></defs><rect width='" + t.w + "' height='" + t.h + "' fill='url(#tg-" + t.key + ")'/>" + (t.bg.img ? "<image href='" + ARTBASE + "/bg/" + t.bg.img + ".webp' width='" + t.w + "' height='" + t.h + "' preserveAspectRatio='xMidYMid slice'/>" : '') + body + "</svg>";
};
initPanes = function(){
  var ok, q, bgs, k, v, gen, basic, a, list, res$;
  ok = function(t){
    return (!t.bg.img || LIB.bg[t.bg.img]) && t.layers.every(function(l){
      return l.type !== 'img' || LIB.art[l.key];
    });
  };
  $1('[data-pane=template]').innerHTML = TEMPLATES.filter(ok).map(function(t){
    return "<button type='button' class='pt-tpl' data-key='" + t.key + "'>" + tplThumb(t) + "<span>" + esc(t.name) + "</span></button>";
  }).join('');
  q = function(name, tags){
    tags == null && (tags = []);
    return esc(([name].concat(tags)).join(' ').toLowerCase());
  };
  bgs = (function(){
    var ref$, results$ = [];
    for (k in ref$ = LIB.bg) {
      v = ref$[k];
      results$.push(v);
    }
    return results$;
  }()).map(function(b){
    return "<button type='button' draggable='true' class='pt-bgi' data-bg='" + b.key + "' data-q='" + q(b.name, b.tags) + "' title='" + esc(b.name) + "'><img src='" + ARTBASE + "/bg/" + b.key + ".webp' loading='lazy' draggable='false' alt=''></button>";
  }).join('');
  gen = (function(){
    var ref$, results$ = [];
    for (k in ref$ = LIB.art) {
      v = ref$[k];
      results$.push(v);
    }
    return results$;
  }()).map(function(a){
    return "<button type='button' draggable='true' class='pt-art' data-img='" + a.key + "' data-q='" + q(a.name, a.tags) + "' title='" + esc(a.name) + "'><img src='" + ARTBASE + "/" + a.key + ".png' loading='lazy' draggable='false' alt=''></button>";
  }).join('');
  basic = (function(){
    var ref$, results$ = [];
    for (k in ref$ = ART) {
      a = ref$[k];
      results$.push([k, a]);
    }
    return results$;
  }()).map(function(arg$){
    var k, a;
    k = arg$[0], a = arg$[1];
    return "<button type='button' draggable='true' class='pt-art' data-key='" + k + "' data-q='" + q(a.name) + "' title='" + esc(a.name) + "'><svg viewBox='0 0 200 200'>" + paint(a.svg, a.colors) + "</svg></button>";
  }).join('');
  $1('[data-pane=art]').innerHTML = "<input type=\"search\" class=\"form-control form-control-sm pt-art-q\" placeholder=\"Search illustrations\">\n" + (bgs ? "<h6 class='pt-sec'>Backgrounds</h6><div class='pt-bgs'>" + bgs + "<button type='button' class='pt-bgi pt-bg-none' data-bg=''>None</button></div>" : '') + "\n" + (gen ? "<h6 class='pt-sec'>Christmas</h6><div class='pt-arts'>" + gen + "</div>" : '') + "\n<h6 class=\"pt-sec\">Shapes <small>( recolor )</small></h6><div class=\"pt-arts\">" + basic + "</div>";
  res$ = [];
  for (k in effects) {
    if (!in$(k, SKIP)) {
      res$.push(k);
    }
  }
  list = res$;
  return $1('[data-pane=text] .pt-fx-list').innerHTML = list.map(function(k){
    return "<button type='button' draggable='true' class='pt-fx' data-fx='" + k + "' title='" + esc(fxName(k)) + "'><img src='/assets/thumb/" + k + ".webp' loading='lazy' draggable='false' alt=''><span>" + esc(fxName(k)) + "</span></button>";
  }).join('');
};
$1('.pt-tabs').addEventListener('click', function(e){
  var b;
  if (b = e.target.closest('button')) {
    return showTab(b.dataset.tab);
  }
});
$1('.pt-side').addEventListener('click', function(e){
  var b, l;
  if (!(b = e.target.closest('button'))) {
    return;
  }
  if (b.classList.contains('pt-tpl')) {
    return loadTemplate(TEMPLATES.find(function(it){
      return it.key === b.dataset.key;
    }));
  }
  if (b.dataset.img) {
    return addLayer({
      type: 'img',
      key: b.dataset.img,
      w: Math.min(st.w, st.h) * 0.35
    }, {
      select: true
    });
  }
  if (b.dataset.bg != null) {
    st.bg.img = b.dataset.bg || null;
    return setBg();
  }
  if (b.classList.contains('pt-art')) {
    return addLayer({
      type: 'art',
      key: b.dataset.key,
      w: Math.min(st.w, st.h) * 0.35
    }, {
      select: true
    });
  }
  if (b.dataset.act === 'add-text') {
    return addLayer({
      type: 'text',
      effect: 'pop-stack',
      text: 'Your Text',
      size: Math.round(st.w / 9)
    }, {
      select: true
    });
  }
  if (b.dataset.fx) {
    if ((l = cur()) && l.type === 'text') {
      l.effect = b.dataset.fx;
      l.params = {};
      return fillText(l);
    } else {
      return addLayer({
        type: 'text',
        effect: b.dataset.fx,
        text: 'Your Text',
        size: Math.round(st.w / 9)
      }, {
        select: true
      });
    }
  }
});
blobToDataurl = function(blob){
  return new Promise(function(res, rej){
    var r;
    r = new FileReader();
    r.onload = function(){
      return res(r.result);
    };
    r.onerror = rej;
    return r.readAsDataURL(blob);
  });
};
textToPath = function(text, otf){
  var cs, box, fs, lh, d, g1, g2, path, i$, ref$, len$, name, that, pb, x, y;
  if (Array.from(mtTextLines(text).join('')).some(function(c){
    return c.trim() && !otf.charToGlyphIndex(c);
  })) {
    cs = getComputedStyle(text);
    text.style.cssText = "font-size:" + cs.fontSize + ";font-weight:bold;text-anchor:middle;dominant-baseline:central;font-family:" + cs.fontFamily + ",'PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif";
    return;
  }
  box = text.getBBox();
  fs = parseFloat(getComputedStyle(text).fontSize) || 64;
  lh = mtTextStyle.lineHeight;
  d = mtTextLines(text).map(function(line, i){
    return otf.getPath(line, -otf.getAdvanceWidth(line, fs) / 2, i * fs * lh, fs).toPathData();
  }).join(' ');
  g1 = el('g');
  g2 = el('g');
  path = el('path', {
    d: d
  });
  for (i$ = 0, len$ = (ref$ = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linejoin', 'paint-order', 'mask']).length; i$ < len$; ++i$) {
    name = ref$[i$];
    if (that = text.getAttribute(name)) {
      path.setAttribute(name, that);
    }
  }
  if (that = text.getAttribute('filter')) {
    g1.setAttribute('filter', that);
  }
  if (that = text.getAttribute('transform')) {
    g1.setAttribute('transform', that);
  }
  text.parentNode.insertBefore(g1, text);
  g1.appendChild(g2);
  g2.appendChild(path);
  text.remove();
  pb = path.getBBox();
  x = -pb.width / 2 - pb.x + box.width / 2 + box.x;
  y = -pb.height / 2 - pb.y + box.height / 2 + box.y;
  return g2.setAttribute('transform', "translate(" + x + " " + y + ")");
};
downloadPng = function(){
  var btn, clone, work, images, texts;
  btn = $1('#pt-download');
  btn.disabled = true;
  select(null);
  clone = svg.cloneNode(true);
  clone.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns:xlink', XLINK);
  clone.removeAttribute('style');
  clone.setAttribute('width', st.w);
  clone.setAttribute('height', st.h);
  $1('#pt-sel', clone).remove();
  work = document.createElement('div');
  work.style.cssText = 'position:fixed;left:-20000px;top:0;width:10px;height:10px;overflow:hidden';
  work.appendChild(clone);
  document.body.appendChild(work);
  $$('feImage', clone).map(function(n){
    var href, m, raw, e, url;
    href = n.getAttributeNS(XLINK, 'href') || n.getAttribute('href');
    if (!(m = /^(data:image\/svg\+xml[^,]*?),([^]+)$/.exec(href)) || /base64/.test(m[1])) {
      return;
    }
    raw = (function(){
      try {
        return decodeURIComponent(m[2]);
      } catch (e$) {
        e = e$;
        return m[2];
      }
    }());
    url = m[1] + ";base64," + btoa(unescape(encodeURIComponent(raw)));
    if (n.hasAttribute('href')) {
      return n.setAttribute('href', url);
    } else {
      return n.setAttributeNS(XLINK, 'href', url);
    }
  });
  images = $$('image', clone).map(function(n){
    var href;
    href = n.getAttributeNS(XLINK, 'href') || n.getAttribute('href');
    if (!href || /^data:/.test(href)) {
      return;
    }
    return fetch(href).then(function(it){
      return it.blob();
    }).then(blobToDataurl).then(function(url){
      if (n.hasAttribute('href')) {
        return n.setAttribute('href', url);
      } else {
        return n.setAttributeNS(XLINK, 'href', url);
      }
    });
  });
  texts = st.layers.filter(function(it){
    return it.type === 'text' && it.fontObj;
  }).map(function(l){
    return l.fontObj.getotf().then(function(otf){
      return $$("[data-id='" + l.id + "'] text", clone).map(function(it){
        return textToPath(it, otf);
      });
    });
  });
  return Promise.all(images.concat(texts)).then(function(){
    var src;
    src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    return new Promise(function(res, rej){
      var img;
      img = new Image();
      img.onload = function(){
        return res(img);
      };
      img.onerror = rej;
      return img.src = src;
    });
  }).then(function(img){
    var canvas;
    canvas = document.createElement('canvas');
    canvas.width = st.w;
    canvas.height = st.h;
    canvas.getContext('2d').drawImage(img, 0, 0, st.w, st.h);
    return new Promise(function(res){
      return canvas.toBlob(res, 'image/png');
    });
  }).then(function(blob){
    var a;
    a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'poster.png';
    document.body.appendChild(a);
    a.click();
    return a.remove();
  })['catch'](function(e){
    return console.warn("[poster] download", e);
  })['finally'](function(){
    work.remove();
    return btn.disabled = false;
  });
};
$1('#pt-download').addEventListener('click', downloadPng);
window.addEventListener('resize', function(){
  fitStage();
  return drawSel();
});
$1('.pt-side').addEventListener('input', function(e){
  var v;
  if (!e.target.classList.contains('pt-art-q')) {
    return;
  }
  v = e.target.value.trim().toLowerCase();
  return $$('[data-pane=art] [data-q]').map(function(it){
    return it.classList.toggle('d-none', !!v) && !it.dataset.q.includes(v);
  });
});
fetch(ARTBASE + "/index.json").then(function(r){
  if (r.ok) {
    return r.json();
  } else {
    return {};
  }
})['catch'](function(){
  return {};
}).then(function(d){
  var i$, ref$, len$, a, b;
  d == null && (d = {});
  for (i$ = 0, len$ = (ref$ = d.art || []).length; i$ < len$; ++i$) {
    a = ref$[i$];
    LIB.art[a.key] = a;
  }
  for (i$ = 0, len$ = (ref$ = d.bg || []).length; i$ < len$; ++i$) {
    b = ref$[i$];
    LIB.bg[b.key] = b;
  }
  initPanes();
  loadTemplate(TEMPLATES.find(function(t){
    return $1(".pt-tpl[data-key='" + t.key + "']");
  }) || TEMPLATES[0]);
  return showTab('template');
});
$1('.pt-rtabs').addEventListener('click', function(e){
  var b;
  if (!(b = e.target.closest('button'))) {
    return;
  }
  st.tab = b.dataset.tab;
  return panel();
});
layerDrag = null;
panelRoot.addEventListener('dragstart', function(e){
  var li;
  if (!(li = e.target.closest('.pt-li'))) {
    return;
  }
  layerDrag = +li.dataset.id;
  e.dataTransfer.effectAllowed = 'move';
  return e.dataTransfer.setData('text/plain', '');
});
panelRoot.addEventListener('dragover', function(e){
  var li, r;
  if (!layerDrag || !(li = e.target.closest('.pt-li'))) {
    return;
  }
  e.preventDefault();
  r = li.getBoundingClientRect();
  $$('.pt-li', panelRoot).map(function(it){
    return it.classList.remove('drop-above', 'drop-below');
  });
  return li.classList.add(e.clientY < r.top + r.height / 2 ? 'drop-above' : 'drop-below');
});
panelRoot.addEventListener('drop', function(e){
  var li, l, t, above;
  if (!layerDrag || !(li = e.target.closest('.pt-li'))) {
    return;
  }
  e.preventDefault();
  l = st.layers.find(function(it){
    return it.id === layerDrag;
  });
  t = st.layers.find(function(it){
    return it.id === +li.dataset.id;
  });
  above = li.classList.contains('drop-above');
  layerDrag = null;
  if (!l || !t || l === t) {
    return panel();
  }
  st.layers.splice(st.layers.indexOf(l), 1);
  st.layers.splice(st.layers.indexOf(t) + (above ? 1 : 0), 0, l);
  st.layers.map(function(it){
    return layerRoot.appendChild(it.node);
  });
  return panel();
});
panelRoot.addEventListener('dragend', function(){
  layerDrag = null;
  return $$('.pt-li', panelRoot).map(function(it){
    return it.classList.remove('drop-above', 'drop-below');
  });
});
side = $1('.pt-side');
side.addEventListener('dragstart', function(e){
  var b, ref$;
  if (!(b = e.target.closest('.pt-art, .pt-bgi, .pt-fx'))) {
    return;
  }
  e.dataTransfer.effectAllowed = 'copy';
  return e.dataTransfer.setData('application/x-poster', JSON.stringify({
    img: (ref$ = b.dataset).img,
    key: ref$.key,
    bg: ref$.bg,
    fx: ref$.fx
  }));
});
svg.addEventListener('dragover', function(e){
  if (in$('application/x-poster', e.dataTransfer.types)) {
    return e.preventDefault();
  }
});
svg.addEventListener('drop', function(e){
  var d, p, w, o;
  d = (function(){
    try {
      return JSON.parse(e.dataTransfer.getData('application/x-poster'));
    } catch (e$) {
      e = e$;
      return null;
    }
  }());
  if (!d) {
    return;
  }
  e.preventDefault();
  p = toSvg(e);
  w = Math.min(st.w, st.h) * 0.35;
  if (d.bg != null) {
    st.bg.img = d.bg || null;
    return setBg();
  }
  o = d.img
    ? {
      type: 'img',
      key: d.img,
      w: w
    }
    : d.key
      ? {
        type: 'art',
        key: d.key,
        w: w
      }
      : {
        type: 'text',
        effect: d.fx,
        text: 'Your Text',
        size: Math.round(st.w / 9)
      };
  return addLayer((o.x = p.x, o.y = p.y, o), {
    select: true
  });
});
function in$(x, xs){
  var i = -1, l = xs.length >>> 0;
  while (++i < l) if (x === xs[i]) return true;
  return false;
}
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}