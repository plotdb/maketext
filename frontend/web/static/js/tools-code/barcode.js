(function(){
  var root, L, $, val, v, chk, fmt, gs1Check, gs1, formats, opts, svg, preview, previewUrl, showPreview, cur, note, enableDl, update, save, fileName, track, pngBlob;
  root = document.getElementById('tc-bar');
  L = JSON.parse(document.getElementById('tc-i18n').textContent);
  $ = function(s){
    return root.querySelector(s);
  };
  val = function(name){
    return root.querySelector("[name=" + name + "]");
  };
  v = function(name){
    return val(name).value;
  };
  chk = function(name){
    return val(name).checked;
  };
  fmt = function(s, o){
    return s.replace(/\{(\w+)\}/g, function(m, k){
      if (o[k] != null) {
        return o[k];
      } else {
        return m;
      }
    });
  };
  gs1Check = function(body){
    var sum, i$, ref$, len$, i, d;
    sum = 0;
    for (i$ = 0, len$ = (ref$ = body.split('').reverse()).length; i$ < len$; ++i$) {
      i = i$;
      d = ref$[i$];
      sum += (+d) * (i % 2 === 0 ? 3 : 1);
    }
    return (10 - sum % 10) % 10;
  };
  gs1 = function(n){
    return function(raw){
      var s, c;
      s = raw.replace(/[\s-]/g, '');
      if (!s) {
        return {};
      }
      if (!/^\d+$/.test(s)) {
        return {
          err: L['err-digits']
        };
      }
      if (s.length === n) {
        c = gs1Check(s);
        return {
          value: s + c,
          note: fmt(L['note-added'], {
            d: c
          })
        };
      }
      if (s.length === n + 1) {
        c = gs1Check(s.slice(0, n));
        if (+s[n] !== c) {
          return {
            err: fmt(L['err-check'], {
              d: s[n],
              c: c,
              v: s.slice(0, n) + c
            })
          };
        }
        return {
          value: s,
          note: fmt(L['note-ok'], {
            d: c
          })
        };
      }
      return {
        err: fmt(L['err-len'], {
          n: n,
          m: n + 1
        })
      };
    };
  };
  formats = {
    CODE128: function(raw){
      if (!raw) {
        return {};
      }
      if (!/^[\x20-\x7E]+$/.test(raw)) {
        return {
          err: L['err-ascii']
        };
      }
      return {
        value: raw
      };
    },
    EAN13: gs1(12),
    UPC: gs1(11),
    EAN8: gs1(7),
    ITF14: gs1(13),
    CODE39: function(raw){
      var s;
      s = raw.toUpperCase();
      if (!s) {
        return {};
      }
      if (!/^[0-9A-Z\-. $\/+%]+$/.test(s)) {
        return {
          err: L['err-code39']
        };
      }
      return {
        value: s,
        note: s !== raw ? L['note-upper'] : ''
      };
    }
  };
  opts = function(k){
    k == null && (k = 1);
    return {
      format: v('format'),
      width: +v('barWidth') * k,
      height: +v('barHeight') * k,
      displayValue: chk('showText'),
      fontSize: +v('fontSize') * k,
      textMargin: 2 * k,
      margin: +v('margin') * k,
      lineColor: v('fg'),
      background: chk('transparent')
        ? 'transparent'
        : v('bg'),
      font: 'monospace',
      mod43: v('format') === 'CODE39' && chk('mod43')
    };
  };
  svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  preview = $('.tc-bar-preview img');
  previewUrl = null;
  showPreview = function(){
    var ref$, w, h;
    ref$ = [parseFloat(svg.getAttribute('width')), parseFloat(svg.getAttribute('height'))], w = ref$[0], h = ref$[1];
    svg.setAttribute('viewBox', "0 0 " + w + " " + h);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    previewUrl = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], {
      type: 'image/svg+xml'
    }));
    preview.src = previewUrl;
    return preview.style.width = w + "px";
  };
  cur = null;
  note = function(text, err){
    var n;
    n = $('.tc-check-digit');
    n.textContent = text || '';
    return n.classList.toggle('err', !!err);
  };
  enableDl = function(ok){
    return root.querySelectorAll('.tc-dl .btn, .tc-dl select').forEach(function(n){
      n.classList.toggle('disabled', !ok);
      return n.disabled = !ok;
    });
  };
  update = function(){
    var f, r, ok, ref$, e;
    f = v('format');
    $('.tc-format-hint').textContent = L["h-" + f] || '';
    val('text').placeholder = L["p-" + f] || '';
    $('.tc-mod43').classList.toggle('d-none', f !== 'CODE39');
    r = formats[f](val('text').value);
    cur = null;
    if (r.err || !r.value) {
      note(r.err, true);
      preview.style.display = 'none';
      $('.tc-empty').classList.toggle('d-none', !!r.err);
      return enableDl(false);
    }
    ok = true;
    try {
      JsBarcode(svg, r.value, (ref$ = opts(), ref$.valid = function(it){
        return ok = it;
      }, ref$));
    } catch (e$) {
      e = e$;
      ok = false;
    }
    if (!ok) {
      note(L['err-invalid'], true);
      preview.style.display = 'none';
      return enableDl(false);
    }
    showPreview();
    preview.style.display = '';
    $('.tc-empty').classList.add('d-none');
    note(r.note);
    cur = r.value;
    return enableDl(true);
  };
  save = function(blob, name){
    var a;
    a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    return setTimeout(function(){
      URL.revokeObjectURL(a.href);
      return a.remove();
    }, 1000);
  };
  fileName = function(){
    return "barcode-" + v('format').toLowerCase() + "-" + cur.replace(/[^a-zA-Z0-9-]+/g, '_').slice(0, 40);
  };
  track = function(kind){
    if (typeof gtag === 'function') {
      return gtag('event', 'barcode_download', {
        kind: kind,
        format: v('format')
      });
    }
  };
  pngBlob = function(){
    var cv;
    cv = document.createElement('canvas');
    JsBarcode(cv, cur, opts(+v('pngScale')));
    return new Promise(function(res){
      return cv.toBlob(res, 'image/png');
    });
  };
  $('.tc-dl-png').addEventListener('click', function(){
    if (!cur) {
      return;
    }
    pngBlob().then(function(b){
      return save(b, fileName() + ".png");
    });
    return track('png');
  });
  $('.tc-dl-svg').addEventListener('click', function(){
    var s;
    if (!cur) {
      return;
    }
    s = new XMLSerializer().serializeToString(svg);
    save(new Blob(["<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" + s], {
      type: 'image/svg+xml'
    }), fileName() + ".svg");
    return track('svg');
  });
  $('.tc-copy-img').addEventListener('click', function(){
    var ref$, btn;
    if (!cur || !(window.ClipboardItem && ((ref$ = navigator.clipboard) != null && ref$.write))) {
      return;
    }
    btn = this;
    navigator.clipboard.write([new ClipboardItem({
      'image/png': pngBlob()
    })]).then(function(){
      btn.innerHTML = "<i class=\"fa fa-check\"></i> " + L.copied;
      return setTimeout(function(){
        return btn.innerHTML = '<i class="fa fa-copy"></i>';
      }, 1500);
    })['catch'](function(it){
      return console.warn(it);
    });
    return track('copy');
  });
  val('format').addEventListener('change', function(){
    var f, r;
    f = v('format');
    r = formats[f](val('text').value);
    if (r.err && L["p-" + f]) {
      return val('text').value = L["p-" + f];
    }
  });
  root.addEventListener('input', function(e){
    if (e.target.name !== 'pngScale') {
      return update();
    }
  });
  root.addEventListener('change', function(e){
    if (e.target.name !== 'pngScale') {
      return update();
    }
  });
  return update();
})();