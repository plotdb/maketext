var SLIDERS, frames;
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
        if ((ref1$ = $(document.querySelector("#" + SLIDERS[k] + " .up.irs-input")).data('ionRangeSlider')) != null) {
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
    return this.list[this.idx] = this.snapshot();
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
  go: function(i){
    if (i === this.idx || i < 0 || i >= this.list.length) {
      return Promise.resolve();
    }
    this.save();
    return this.show(i);
  },
  add: function(){
    var s, ref$;
    this.save();
    s = this.list[this.idx];
    this.list.splice(this.idx + 1, 0, (ref$ = import$({}, s), ref$.cur = import$({}, s.cur), ref$.offset = import$({}, s.offset), ref$));
    this.idx++;
    this.render();
    return mtTrack('frame_add', {
      effect: editor.effects.type,
      count: this.list.length
    });
  },
  remove: function(){
    if (this.list.length < 2) {
      return;
    }
    this.list.splice(this.idx, 1);
    return this.show(Math.min(this.idx, this.list.length - 1));
  },
  reset: function(){
    this.list = [null];
    this.idx = 0;
    return this.render();
  },
  render: function(){
    var cooltext, ref$, n, last, next, box, this$ = this;
    if (!(cooltext = document.querySelector('#cooltext'))) {
      return;
    }
    if (!this.root) {
      this.root = document.createElement('div');
      this.root.className = 'mt-frames';
      this.root.innerHTML = '<div class="mt-frames-btn mt-frames-prev" title="previous frame ( &#8592; )">&#8249;</div>\n<div class="mt-frames-btn mt-frames-next"></div>\n<div class="mt-frames-bar"><span class="mt-frames-dots"></span><span class="mt-frames-del" title="delete this frame">&times;</span></div>';
      this.root.addEventListener('click', function(e){
        var n;
        if (e.target.closest('.mt-frames-prev')) {
          return this$.go(this$.idx - 1);
        } else if (e.target.closest('.mt-frames-next')) {
          if (this$.idx < this$.list.length - 1) {
            return this$.go(this$.idx + 1);
          } else {
            return this$.add();
          }
        } else if (e.target.closest('.mt-frames-del')) {
          return this$.remove();
        } else if (n = e.target.closest('.mt-frames-dot')) {
          return this$.go(+n.dataset.i);
        }
      });
    }
    if (this.root.parentNode !== cooltext) {
      cooltext.appendChild(this.root);
    }
    ref$ = [this.list.length, this.idx === this.list.length - 1], n = ref$[0], last = ref$[1];
    this.root.classList.toggle('multi', n > 1);
    this.root.querySelector('.mt-frames-prev').classList.toggle('d-none', this.idx === 0);
    next = this.root.querySelector('.mt-frames-next');
    next.classList.toggle('add', last);
    next.innerHTML = last ? '+' : '&#8250;';
    next.title = last ? 'add a frame: copy this one, then edit it. download all frames as a GIF / MP4' : 'next frame ( → )';
    this.root.querySelector('.mt-frames-dots').innerHTML = (function(){
      var i$, to$, results$ = [];
      for (i$ = 0, to$ = n; i$ < to$; ++i$) {
        results$.push(i$);
      }
      return results$;
    }()).map(function(i){
      return "<span class=\"mt-frames-dot" + (i === this$.idx ? ' active' : '') + "\" data-i=\"" + i + "\">" + (i + 1) + "</span>";
    }).join('');
    if (box = document.querySelector('#editor-frames-export')) {
      box.style.display = n < 2 ? 'none' : '';
      box.querySelector('.mt-frames-count').textContent = n;
    }
    return this.place();
  },
  place: function(){
    var cooltext, box, r, crop, ref$, x1, x2, y1, y2, cy, bottom, f;
    if (!(this.root && (cooltext = this.root.parentNode))) {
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
    bottom = (f = document.querySelector('#editor .footer'))
      ? f.getBoundingClientRect().top - box.top - 32
      : box.height;
    return ref$ = this.root.querySelector('.mt-frames-bar').style, ref$.left = Math.round((x1 + x2) / 2) + "px", ref$.top = Math.round(Math.min(y2 + 8, bottom)) + "px", ref$;
  }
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
  var n;
  if (n = document.querySelector('#frames-interval')) {
    if (n.querySelector("option[value=\"" + mtFrame.opt.interval + "\"]")) {
      n.value = mtFrame.opt.interval + "";
    }
    return n.addEventListener('change', function(){
      return mtFrame.setOpt('interval', +n.value);
    });
  }
});
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}