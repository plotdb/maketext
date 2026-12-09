(function(){
  var root, mode, L, $, loaded, loadScript, native, zxReader, zxing, zxDecode, jsQr, jsDecode, toCanvas, decodeImage, pretty, el, parseWifi, describe, results, last, addResult, fallbackCopy, msg, handleFile, drop, input, video, stream, timer, busy, camUi, stopCam, camError, tick, startCam;
  root = document.getElementById('tc-scan');
  mode = root.dataset.mode;
  L = JSON.parse(document.getElementById('tc-i18n').textContent);
  $ = function(s){
    return root.querySelector(s);
  };
  loaded = {};
  loadScript = function(url){
    var ref$;
    return (ref$ = loaded[url]) != null
      ? ref$
      : loaded[url] = new Promise(function(res, rej){
        var s;
        s = document.createElement('script');
        s.src = url;
        s.onload = res;
        s.onerror = function(){
          return rej(new Error("load " + url + " failed"));
        };
        return document.head.appendChild(s);
      });
  };
  native = function(){
    if (!window.BarcodeDetector || /[?&]engine=js\b/.test(location.search)) {
      return Promise.resolve(null);
    }
    return BarcodeDetector.getSupportedFormats().then(function(fs){
      var f;
      f = mode === 'qr' ? fs.filter(function(it){
        return it === 'qr_code';
      }) : fs;
      if (f.length) {
        return new BarcodeDetector({
          formats: f
        });
      } else {
        return null;
      }
    })['catch'](function(){
      return null;
    });
  }();
  zxReader = null;
  zxing = function(){
    return loadScript('/assets/lib/@zxing/library/main/index.min.js').then(function(){
      var Z, hints;
      if (zxReader) {
        return zxReader;
      }
      Z = window.ZXing;
      hints = new Map();
      hints.set(Z.DecodeHintType.TRY_HARDER, true);
      hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, ['QR_CODE', 'DATA_MATRIX', 'AZTEC', 'PDF_417', 'EAN_13', 'EAN_8', 'UPC_A', 'UPC_E', 'CODE_128', 'CODE_39', 'CODE_93', 'ITF', 'CODABAR', 'RSS_14'].map(function(it){
        return Z.BarcodeFormat[it];
      }));
      zxReader = new Z.MultiFormatReader();
      zxReader.setHints(hints);
      return zxReader;
    });
  };
  zxDecode = function(cv){
    return zxing().then(function(reader){
      var Z, w, h, d, g, i$, to$, i, r, e;
      Z = window.ZXing;
      w = cv.width, h = cv.height;
      d = cv.getContext('2d').getImageData(0, 0, w, h).data;
      g = new Uint8ClampedArray(w * h);
      for (i$ = 0, to$ = w * h; i$ < to$; ++i$) {
        i = i$;
        g[i] = d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29 >> 8;
      }
      try {
        r = reader.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.RGBLuminanceSource(g, w, h))));
        return [{
          format: Z.BarcodeFormat[r.getBarcodeFormat()].toLowerCase(),
          text: r.getText()
        }];
      } catch (e$) {
        e = e$;
        return [];
      }
    });
  };
  jsQr = function(cv){
    return loadScript('/assets/lib/jsqr/main/jsQR.js').then(function(){
      var d, r, e;
      d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height);
      r = (function(){
        try {
          return jsQR(d.data, cv.width, cv.height, {
            inversionAttempts: 'attemptBoth'
          });
        } catch (e$) {
          e = e$;
          return null;
        }
      }());
      if (r && r.data) {
        return [{
          format: 'qr_code',
          text: r.data
        }];
      } else {
        return [];
      }
    });
  };
  jsDecode = function(cv){
    if (mode === 'qr') {
      return jsQr(cv);
    } else {
      return zxDecode(cv);
    }
  };
  toCanvas = function(src, w, h, max){
    var k, cv, ctx;
    k = Math.min(1, max / Math.max(w, h));
    cv = document.createElement('canvas');
    cv.width = Math.round(w * k);
    cv.height = Math.round(h * k);
    ctx = cv.getContext('2d', {
      willReadFrequently: true
    });
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(src, 0, 0, cv.width, cv.height);
    return cv;
  };
  decodeImage = async function(img, w, h){
    var det, rs, e, sizes, i$, len$, max;
    det = (await native);
    if (det) {
      try {
        rs = (await det.detect(img));
        if (rs.length) {
          return rs.map(function(it){
            return {
              format: it.format,
              text: it.rawValue
            };
          });
        }
      } catch (e$) {
        e = e$;
      }
    }
    sizes = [1000, 800, 640, 480, 360, 1600].filter(function(it){
      return it <= Math.max(w, h) * 1.5;
    });
    if (!sizes.length) {
      sizes = [Math.max(w, h)];
    }
    for (i$ = 0, len$ = sizes.length; i$ < len$; ++i$) {
      max = sizes[i$];
      rs = (await jsDecode(toCanvas(img, w, h, max)));
      if (rs.length) {
        return rs;
      }
    }
    if (mode === 'qr') {
      for (i$ = 0, len$ = sizes.length; i$ < len$; ++i$) {
        max = sizes[i$];
        rs = (await zxDecode(toCanvas(img, w, h, max))).filter(fn$);
        if (rs.length) {
          return rs;
        }
      }
    }
    return [];
    function fn$(it){
      return it.format === 'qr_code';
    }
  };
  pretty = function(f){
    var m;
    m = {
      qr_code: 'QR Code',
      ean_13: 'EAN-13',
      ean_8: 'EAN-8',
      upc_a: 'UPC-A',
      upc_e: 'UPC-E',
      code_128: 'Code 128'
    };
    m.code_39 = 'Code 39';
    m.code_93 = 'Code 93';
    m.itf = 'ITF';
    m.codabar = 'Codabar';
    m.data_matrix = 'Data Matrix';
    m.aztec = 'Aztec';
    m.pdf417 = 'PDF417';
    m.pdf_417 = 'PDF417';
    m.rss_14 = 'GS1 DataBar';
    return m[f] || (f || '').toUpperCase().replace(/_/g, '-');
  };
  el = function(tag, cls, text){
    var n;
    n = document.createElement(tag);
    if (cls) {
      n.className = cls;
    }
    if (text != null) {
      n.textContent = text;
    }
    return n;
  };
  parseWifi = function(s){
    var ret, body, re, m;
    ret = {};
    body = s.replace(/^WIFI:/i, '');
    re = /([A-Z]+):((?:\\.|[^;])*);/gi;
    while (m = re.exec(body)) {
      ret[m[1].toUpperCase()] = m[2].replace(/\\(.)/g, '$1');
    }
    return ret;
  };
  describe = function(text){
    var t, w;
    t = text.trim();
    if (/^https?:\/\//i.test(t)) {
      return {
        kind: 'url'
      };
    } else if (/^WIFI:/i.test(t)) {
      w = parseWifi(t);
      return {
        kind: 'wifi',
        kv: [[L['wifi-ssid'], w.S || ''], [L['wifi-pass'], w.P || '—'], [L['wifi-sec'], w.T || 'nopass']].concat(w.H === 'true'
          ? [[L['wifi-hidden'], '✓']]
          : [])
      };
    } else if (/^BEGIN:VCARD/i.test(t)) {
      return {
        kind: 'vcard'
      };
    } else if (/^mailto:/i.test(t)) {
      return {
        kind: 'email'
      };
    } else if (/^tel:/i.test(t)) {
      return {
        kind: 'phone'
      };
    } else if (/^(smsto|sms):/i.test(t)) {
      return {
        kind: 'sms'
      };
    } else if (/^geo:/i.test(t)) {
      return {
        kind: 'geo'
      };
    } else {
      return {
        kind: 'text'
      };
    }
  };
  results = $('.tc-results');
  last = {};
  addResult = function(r, src){
    var key, now, d, card, head, dl, i$, ref$, len$, ref1$, k, v, act, copy, u, info, a, e;
    if (r.format === 'ean_13' && /^0\d{12}$/.test(r.text)) {
      r = {
        format: 'upc_a',
        text: r.text.slice(1)
      };
    }
    key = r.format + "|" + r.text;
    now = Date.now();
    if (src === 'cam' && last[key] && now - last[key] < 3000) {
      last[key] = now;
      return;
    }
    last[key] = now;
    d = describe(r.text);
    card = el('div', 'tc-result');
    head = el('div', 'tc-r-head');
    head.appendChild(el('span', 'badge badge-dark', pretty(r.format)));
    head.appendChild(el('span', 'badge badge-light', L["k-" + d.kind] || d.kind));
    head.appendChild(el('span', 'tc-r-time', new Date().toLocaleTimeString()));
    card.appendChild(head);
    if (d.kv) {
      dl = el('dl', 'tc-r-kv');
      for (i$ = 0, len$ = (ref$ = d.kv).length; i$ < len$; ++i$) {
        ref1$ = ref$[i$], k = ref1$[0], v = ref1$[1];
        dl.appendChild(el('dt', null, k));
        dl.appendChild(el('dd', null, v));
      }
      card.appendChild(dl);
    }
    card.appendChild(el('pre', 'tc-r-text', r.text));
    act = el('div', 'tc-r-act');
    copy = el('button', 'btn btn-sm btn-dark', '');
    copy.innerHTML = "<i class=\"fa fa-copy\"></i> " + L.copy;
    copy.addEventListener('click', function(){
      var done, ref$;
      done = function(){
        copy.innerHTML = "<i class=\"fa fa-check\"></i> " + L.copied;
        return setTimeout(function(){
          return copy.innerHTML = "<i class=\"fa fa-copy\"></i> " + L.copy;
        }, 1500);
      };
      if ((ref$ = navigator.clipboard) != null && ref$.writeText) {
        return navigator.clipboard.writeText(r.text).then(done, function(){
          fallbackCopy(r.text);
          return done();
        });
      } else {
        fallbackCopy(r.text);
        return done();
      }
    });
    act.appendChild(copy);
    if (d.kind === 'url') {
      try {
        u = new URL(r.text.trim());
        info = el('div', 'tc-r-url');
        info.appendChild(document.createTextNode(L['link-check'] + " "));
        info.appendChild(el('b', null, u.hostname));
        card.appendChild(info);
        a = el('a', 'btn btn-sm btn-outline-dark', '');
        a.href = u.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer nofollow';
        a.innerHTML = "<i class=\"fa fa-external-link\"></i> " + L['open-link'];
        act.appendChild(a);
      } catch (e$) {
        e = e$;
      }
    }
    card.appendChild(act);
    results.insertBefore(card, results.firstChild);
    $('.tc-results-head').classList.remove('d-none');
    if (src === 'cam' && navigator.vibrate) {
      navigator.vibrate(60);
    }
    if (typeof gtag === 'function') {
      return gtag('event', 'code_scan', {
        mode: mode,
        src: src,
        format: r.format
      });
    }
  };
  fallbackCopy = function(text){
    var ta;
    ta = el('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    return ta.remove();
  };
  msg = function(text, err){
    var m;
    m = $('.tc-msg');
    m.textContent = text || '';
    return m.classList.toggle('err', !!err);
  };
  $('.tc-clear').addEventListener('click', function(){
    results.innerHTML = '';
    last = {};
    return $('.tc-results-head').classList.add('d-none');
  });
  handleFile = function(file){
    var url, img;
    if (!file || !/^image\//.test(file.type)) {
      return msg(L['err-notimg'], true);
    }
    msg('');
    url = URL.createObjectURL(file);
    img = new Image();
    img.onload = async function(){
      var rs;
      $('.tc-shot').src = url;
      $('.tc-shot').classList.remove('d-none');
      rs = (await decodeImage(img, img.naturalWidth, img.naturalHeight));
      if (!rs.length) {
        return msg(L["none-found-" + mode]);
      }
      return rs.map(function(it){
        return addResult(it, 'img');
      });
    };
    img.onerror = function(){
      return msg(L['err-notimg'], true);
    };
    return img.src = url;
  };
  drop = $('.tc-drop');
  input = $('[name=file]');
  drop.addEventListener('click', function(){
    return input.click();
  });
  drop.addEventListener('keydown', function(e){
    var ref$;
    if ((ref$ = e.key) === 'Enter' || ref$ === ' ') {
      e.preventDefault();
      return input.click();
    }
  });
  input.addEventListener('change', function(){
    handleFile(this.files[0]);
    return this.value = '';
  });
  drop.addEventListener('dragover', function(e){
    e.preventDefault();
    return drop.classList.add('over');
  });
  drop.addEventListener('dragleave', function(){
    return drop.classList.remove('over');
  });
  drop.addEventListener('drop', function(e){
    var ref$, ref1$;
    e.preventDefault();
    drop.classList.remove('over');
    return handleFile((ref$ = e.dataTransfer) != null ? (ref1$ = ref$.files) != null ? ref1$[0] : void 8 : void 8);
  });
  document.addEventListener('paste', function(e){
    var items, ref$, item;
    items = Array.from(((ref$ = e.clipboardData) != null ? ref$.items : void 8) || []);
    if (!(item = items.find(function(it){
      return it.kind === 'file' && /^image\//.test(it.type);
    }))) {
      return;
    }
    e.preventDefault();
    return handleFile(item.getAsFile());
  });
  video = $('video');
  stream = null;
  timer = null;
  busy = false;
  camUi = function(show){
    $('.tc-cam').classList.toggle('d-none', !show);
    return $('.tc-cam-start').classList.toggle('d-none', show);
  };
  stopCam = function(){
    clearTimeout(timer);
    if (stream) {
      stream.getTracks().forEach(function(it){
        return it.stop();
      });
    }
    stream = null;
    video.srcObject = null;
    return camUi(false);
  };
  camError = function(e){
    var key;
    stopCam();
    key = (function(){
      switch (e != null && e.name) {
      case 'NotAllowedError':
      case 'SecurityError':
        return 'err-denied';
      case 'NotFoundError':
      case 'OverconstrainedError':
      case 'DevicesNotFoundError':
        return 'err-nocam';
      case 'NotReadableError':
      case 'TrackStartError':
      case 'AbortError':
        return 'err-busy';
      case 'Insecure':
        return 'err-insecure';
      case 'NoApi':
        return 'err-noapi';
      default:
        return 'err-other';
      }
    }());
    return msg(L[key], true);
  };
  tick = async function(){
    var det, rs, e;
    if (!stream) {
      return;
    }
    if (!busy && video.readyState >= 2 && video.videoWidth) {
      busy = true;
      try {
        det = (await native);
        rs = det
          ? (await det.detect(video)).map(function(it){
            return {
              format: it.format,
              text: it.rawValue
            };
          })
          : (await jsDecode(toCanvas(video, video.videoWidth, video.videoHeight, 800)));
        rs.map(function(it){
          return addResult(it, 'cam');
        });
      } catch (e$) {
        e = e$;
        console.warn(e);
      }
      busy = false;
    }
    return timer = setTimeout(tick, 200);
  };
  startCam = async function(deviceId){
    var ref$, videoC, devs, sel, curId, ref1$, ref2$, e;
    msg('');
    $('.tc-shot').classList.add('d-none');
    if (!window.isSecureContext) {
      return camError({
        name: 'Insecure'
      });
    }
    if (!((ref$ = navigator.mediaDevices) != null && ref$.getUserMedia)) {
      return camError({
        name: 'NoApi'
      });
    }
    if (stream) {
      stream.getTracks().forEach(function(it){
        return it.stop();
      });
    }
    try {
      videoC = deviceId
        ? {
          deviceId: {
            exact: deviceId
          }
        }
        : {
          facingMode: {
            ideal: 'environment'
          }
        };
      videoC.width = {
        ideal: 1280
      };
      videoC.height = {
        ideal: 720
      };
      stream = (await navigator.mediaDevices.getUserMedia({
        video: videoC,
        audio: false
      }));
      video.srcObject = stream;
      video.setAttribute('playsinline', '');
      video.muted = true;
      camUi(true);
      (await video.play());
      devs = (await navigator.mediaDevices.enumerateDevices()).filter(function(it){
        return it.kind === 'videoinput';
      });
      sel = $('[name=camera]');
      curId = (ref1$ = stream.getVideoTracks()[0]) != null ? (ref2$ = ref1$.getSettings()) != null ? ref2$.deviceId : void 8 : void 8;
      sel.innerHTML = '';
      devs.forEach(function(d, i){
        var o;
        o = el('option', null, d.label) || L.camera + " " + (i + 1);
        o.value = d.deviceId;
        if (d.deviceId === curId) {
          o.selected = true;
        }
        return sel.appendChild(o);
      });
      sel.classList.toggle('d-none', devs.length < 2);
      clearTimeout(timer);
      return tick();
    } catch (e$) {
      e = e$;
      return camError(e);
    }
  };
  $('.tc-cam-start').addEventListener('click', function(){
    return startCam();
  });
  $('.tc-cam-stop').addEventListener('click', stopCam);
  $('[name=camera]').addEventListener('change', function(){
    return startCam(this.value);
  });
  return document.addEventListener('visibilitychange', function(){
    if (document.hidden && stream) {
      return stopCam();
    }
  });
})();