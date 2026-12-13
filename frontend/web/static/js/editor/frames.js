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