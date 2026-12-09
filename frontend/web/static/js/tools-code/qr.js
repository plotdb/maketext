(function(){
  var root, L, $, $$, f, loaded, loadScript, state, val, v, chk, escWifi, escVc, buildData, makeMatrix, rrect, dotPath, eyeOuterPath, eyeInnerPath, xmlEsc, textEm, buildSvg, toCanvas, lum, contrast, readOpts, previewUrl, cur, setStatus, enableDl, update, vtimer, verify, readQr, zxRead, runVerify, save, pngBlob, track, setType;
  root = document.getElementById('tc-qr');
  L = JSON.parse(document.getElementById('tc-i18n').textContent);
  $ = function(s){
    return root.querySelector(s);
  };
  $$ = function(s){
    return Array.from(root.querySelectorAll(s));
  };
  qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];
  f = function(it){
    return +it.toFixed(3);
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
  state = {
    type: 'url',
    dots: 'square',
    eyeOuter: 'square',
    eyeInner: 'square',
    logo: null
  };
  val = function(name){
    return root.querySelector("[name=" + name + "]");
  };
  v = function(name){
    var ref$;
    return (((ref$ = val(name)) != null ? ref$.value : void 8) || '').trim();
  };
  chk = function(name){
    var ref$;
    return !!((ref$ = val(name)) != null && ref$.checked);
  };
  escWifi = function(it){
    return (it || '').replace(/([\\;,:"])/g, '\\$1');
  };
  escVc = function(it){
    return (it || '').replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\r?\n/g, '\\n');
  };
  buildData = function(){
    var u, ssid, enc, ref$, first, last, fields, org, job, tel, mail, site, addr, lines, to, q, n, lat, lng, a, b;
    switch (state.type) {
    case 'url':
      u = v('url');
      if (u && !/^[a-z][a-z0-9+.-]*:/i.test(u)) {
        u = "https://" + u;
      }
      return {
        data: u
      };
    case 'text':
      return {
        data: val('text').value
      };
    case 'wifi':
      if (!(ssid = val('ssid').value)) {
        return {
          data: ''
        };
      }
      enc = v('enc');
      return {
        data: ("WIFI:T:" + enc + ";S:" + escWifi(ssid) + ";") + (enc !== 'nopass' && val('pass').value ? "P:" + escWifi(val('pass').value) + ";" : '') + (chk('hidden') ? "H:true;" : '') + ";"
      };
    case 'vcard':
      ref$ = [v('first'), v('last')], first = ref$[0], last = ref$[1];
      fields = ['org', 'job', 'tel', 'mail', 'site', 'addr'].map(function(it){
        return v(it);
      });
      if (!(first || last || fields.some(function(it){
        return it;
      }))) {
        return {
          data: ''
        };
      }
      org = fields[0], job = fields[1], tel = fields[2], mail = fields[3], site = fields[4], addr = fields[5];
      lines = [
        "BEGIN:VCARD", "VERSION:3.0", "N:" + escVc(last) + ";" + escVc(first) + ";;;", "FN:" + (escVc([first, last].filter(function(it){
          return it;
        }).join(' ')) || org)
      ];
      if (org) {
        lines.push("ORG:" + escVc(org));
      }
      if (job) {
        lines.push("TITLE:" + escVc(job));
      }
      if (tel) {
        lines.push("TEL;TYPE=CELL:" + tel.replace(/[^\d+*#]/g, ''));
      }
      if (mail) {
        lines.push("EMAIL:" + escVc(mail));
      }
      if (site) {
        lines.push("URL:" + escVc(site));
      }
      if (addr) {
        lines.push("ADR:;;" + escVc(addr) + ";;;;");
      }
      lines.push("END:VCARD");
      return {
        data: lines.join("\n")
      };
    case 'email':
      if (!(to = v('to'))) {
        return {
          data: ''
        };
      }
      q = [['subject', v('subject')], ['body', val('body').value]].filter(function(it){
        return it[1];
      }).map(function(it){
        return it[0] + "=" + encodeURIComponent(it[1]);
      });
      return {
        data: ("mailto:" + to) + (q.length ? "?" + q.join('&') : '')
      };
    case 'phone':
      n = v('phone').replace(/[^\d+*#]/g, '');
      return {
        data: n ? "tel:" + n : ''
      };
    case 'sms':
      n = v('smsto').replace(/[^\d+*#]/g, '');
      return {
        data: n ? "SMSTO:" + n + ":" + val('smsbody').value : ''
      };
    case 'geo':
      ref$ = [v('lat'), v('lng')], lat = ref$[0], lng = ref$[1];
      if (!lat && !lng) {
        return {
          data: ''
        };
      }
      ref$ = [+lat, +lng], a = ref$[0], b = ref$[1];
      if (!(lat && lng && isFinite(a) && isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180)) {
        return {
          error: 'bad-geo'
        };
      }
      if (v('geofmt') === 'geo') {
        return {
          data: "geo:" + lat + "," + lng
        };
      } else {
        return {
          data: "https://maps.google.com/?q=" + lat + "," + lng
        };
      }
    }
  };
  makeMatrix = function(data, ec){
    var qr, n;
    qr = qrcode(0, ec);
    qr.addData(data, 'Byte');
    qr.make();
    n = qr.getModuleCount();
    return {
      n: n,
      version: (n - 17) / 4,
      dark: function(r, c){
        return r >= 0 && c >= 0 && r < n && c < n && qr.isDark(r, c);
      }
    };
  };
  rrect = function(x, y, w, h, r){
    var ref$, tl, tr, br, bl, arc;
    ref$ = Array.isArray(r)
      ? r
      : [r, r, r, r], tl = ref$[0], tr = ref$[1], br = ref$[2], bl = ref$[3];
    arc = function(rr, x1, y1){
      if (rr) {
        return "A" + f(rr) + " " + f(rr) + " 0 0 1 " + f(x1) + " " + f(y1);
      } else {
        return '';
      }
    };
    return ("M" + f(x + tl) + " " + f(y) + "H" + f(x + w - tr) + arc(tr, x + w, y + tr)) + ("V" + f(y + h - br) + arc(br, x + w - br, y + h)) + ("H" + f(x + bl) + arc(bl, x, y + h - bl)) + ("V" + f(y + tl) + arc(tl, x + tl, y) + "Z");
  };
  dotPath = function(style, c, r, nb){
    var ref$, u, d, l, rt;
    switch (style) {
    case 'rounded':
      return rrect(c + 0.05, r + 0.05, 0.9, 0.9, 0.3);
    case 'dots':
      return "M" + f(c + 0.05) + " " + f(r + 0.5) + "a.45 0.45 0 1 0 0.9 0a.45 0.45 0 1 0 -0.9 0Z";
    case 'diamond':
      return "M" + f(c + 0.5) + " " + f(r - 0.02) + "L" + f(c + 1.02) + " " + f(r + 0.5) + "L" + f(c + 0.5) + " " + f(r + 1.02) + "L" + f(c - 0.02) + " " + f(r + 0.5) + "Z";
    case 'smooth':
      ref$ = [nb(-1, 0), nb(1, 0), nb(0, -1), nb(0, 1)], u = ref$[0], d = ref$[1], l = ref$[2], rt = ref$[3];
      return rrect(c, r, 1, 1, [!u && !l ? 0.5 : 0, !u && !rt ? 0.5 : 0, !d && !rt ? 0.5 : 0, !d && !l ? 0.5 : 0]);
    default:
      return "M" + c + " " + r + "h1v1h-1Z";
    }
  };
  eyeOuterPath = function(style, x, y){
    var ref$, ro, ri;
    ref$ = (function(){
      switch (style) {
      case 'rounded':
        return [2.2, 1.3];
      case 'circle':
        return [3.5, 2.5];
      case 'leaf':
        return [[3, 0, 3, 0], [2, 0, 2, 0]];
      default:
        return [0, 0];
      }
    }()), ro = ref$[0], ri = ref$[1];
    return rrect(x, y, 7, 7, ro) + rrect(x + 1, y + 1, 5, 5, ri);
  };
  eyeInnerPath = function(style, x, y){
    var r;
    r = (function(){
      switch (style) {
      case 'rounded':
        return 0.9;
      case 'circle':
        return 1.5;
      case 'leaf':
        return [1.4, 0, 1.4, 0];
      default:
        return 0;
      }
    }());
    return rrect(x + 2, y + 2, 3, 3, r);
  };
  xmlEsc = function(it){
    return (it || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  textEm = function(s){
    return Array.from(s).reduce(function(a, ch){
      return a + (/[ᄀ-￿]/.test(ch) ? 1 : 0.62);
    }, 0);
  };
  buildSvg = function(m, o, raster){
    var n, q, S, ref$, bw, lh, W, H, qy, x0, y0, out, logo, lw, iw, ih, w, h, pad, cleared, inEye, nb, d, i$, r, j$, c, eyes, eo, ei, crisp, fs, ty, maxw, fit, color, logoBox, svg;
    n = m.n;
    q = o.margin;
    S = n + q * 2;
    ref$ = [0, 0], bw = ref$[0], lh = ref$[1];
    if (o.frame !== 'none') {
      lh = Math.max(4, S * 0.17);
      if (o.frame !== 'below') {
        bw = Math.max(1, Math.round(S * 0.035));
      }
    }
    W = S + bw * 2;
    H = S + bw * 2 + lh;
    qy = bw + (o.frame === 'top' ? lh : 0);
    x0 = bw + q;
    y0 = qy + q;
    out = [];
    if ((ref$ = o.frame) === 'bottom' || ref$ === 'top') {
      out.push("<path fill=\"" + o.frameColor + "\" fill-rule=\"evenodd\" d=\"" + rrect(0, 0, W, H, bw * 1.6) + rrect(bw, qy, S, S, bw * 0.6) + "\"/>");
      if (!o.transparent) {
        out.push("<rect x=\"" + bw + "\" y=\"" + f(qy) + "\" width=\"" + S + "\" height=\"" + S + "\" rx=\"" + f(bw * 0.6) + "\" fill=\"" + o.bg + "\"/>");
      }
    } else if (!o.transparent) {
      out.push("<rect x=\"0\" y=\"0\" width=\"" + f(W) + "\" height=\"" + f(H) + "\" fill=\"" + o.bg + "\"/>");
    }
    logo = null;
    if (o.logo) {
      lw = n * o.logoSize;
      ref$ = [o.logo.width, o.logo.height], iw = ref$[0], ih = ref$[1];
      ref$ = iw >= ih
        ? [lw, lw * ih / iw]
        : [lw * iw / ih, lw], w = ref$[0], h = ref$[1];
      logo = {
        x: (n - w) / 2,
        y: (n - h) / 2,
        w: w,
        h: h
      };
    }
    pad = 0.6;
    cleared = function(r, c){
      return logo && o.logoClear && c + 1 > logo.x - pad && c < logo.x + logo.w + pad && r + 1 > logo.y - pad && r < logo.y + logo.h + pad;
    };
    inEye = function(r, c){
      return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    };
    nb = function(r, c){
      return function(dr, dc){
        return m.dark(r + dr, c + dc) && !inEye(r + dr, c + dc) && !cleared(r + dr, c + dc);
      };
    };
    d = [];
    for (i$ = 0; i$ < n; ++i$) {
      r = i$;
      for (j$ = 0; j$ < n; ++j$) {
        c = j$;
        if (m.dark(r, c) && !inEye(r, c) && !cleared(r, c)) {
          d.push(dotPath(o.dots, c, r, nb(r, c)));
        }
      }
    }
    eyes = [[0, 0], [n - 7, 0], [0, n - 7]];
    eo = eyes.map(function(arg$){
      var x, y;
      x = arg$[0], y = arg$[1];
      return eyeOuterPath(o.eyeOuter, x, y);
    }).join('');
    ei = eyes.map(function(arg$){
      var x, y;
      x = arg$[0], y = arg$[1];
      return eyeInnerPath(o.eyeInner, x, y);
    }).join('');
    crisp = o.dots === 'square' ? ' shape-rendering="crispEdges"' : '';
    out.push("<g transform=\"translate(" + f(x0) + " " + f(y0) + ")\">");
    out.push("<path fill=\"" + o.fg + "\"" + crisp + " d=\"" + d.join('') + "\"/>");
    out.push("<path fill=\"" + o.eye + "\" fill-rule=\"evenodd\" d=\"" + eo + "\"/>");
    out.push("<path fill=\"" + o.eye + "\" d=\"" + ei + "\"/>");
    out.push("</g>");
    if (o.frame !== 'none' && o.frameText) {
      fs = lh * 0.52;
      ty = o.frame === 'top'
        ? bw + lh * 0.5
        : qy + S + lh * 0.5 - (o.frame === 'below' ? lh * 0.08 : 0);
      maxw = W - bw * 2 - 2;
      fit = textEm(o.frameText) * fs > maxw ? " textLength=\"" + f(maxw) + "\" lengthAdjust=\"spacingAndGlyphs\"" : '';
      color = o.frame === 'below'
        ? o.frameColor
        : o.frameTextColor;
      out.push("<text x=\"" + f(W / 2) + "\" y=\"" + f(ty) + "\" font-family=\"Helvetica, Arial, 'PingFang TC', 'Noto Sans CJK TC', 'Hiragino Sans', sans-serif\" font-weight=\"700\" font-size=\"" + f(fs) + "\" fill=\"" + color + "\" text-anchor=\"middle\" dominant-baseline=\"central\"" + fit + ">" + xmlEsc(o.frameText) + "</text>");
    }
    logoBox = logo ? {
      x: x0 + logo.x,
      y: y0 + logo.y,
      w: logo.w,
      h: logo.h
    } : null;
    if (logoBox && !raster) {
      out.push("<image x=\"" + f(logoBox.x) + "\" y=\"" + f(logoBox.y) + "\" width=\"" + f(logoBox.w) + "\" height=\"" + f(logoBox.h) + "\" preserveAspectRatio=\"none\" href=\"" + o.logo.src + "\"/>");
    }
    svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 " + f(W) + " " + f(H) + "\" width=\"" + f(W * 10) + "\" height=\"" + f(H * 10) + "\">" + out.join('') + "</svg>";
    return {
      svg: svg,
      w: W,
      h: H,
      logo: logoBox
    };
  };
  toCanvas = function(m, o, size, bg){
    var ref$, svg, w, h, logo, url, img;
    ref$ = buildSvg(m, o, true), svg = ref$.svg, w = ref$.w, h = ref$.h, logo = ref$.logo;
    url = URL.createObjectURL(new Blob([svg], {
      type: 'image/svg+xml'
    }));
    img = new Image();
    return new Promise(function(res, rej){
      img.onload = res;
      img.onerror = function(){
        return rej(new Error('svg render failed'));
      };
      return img.src = url;
    }).then(function(){
      var k, cv, ctx;
      URL.revokeObjectURL(url);
      k = size / w;
      cv = document.createElement('canvas');
      cv.width = Math.round(size);
      cv.height = Math.round(h * k);
      ctx = cv.getContext('2d');
      if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, cv.width, cv.height);
      }
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
      if (logo) {
        ctx.drawImage(o.logo.img, logo.x * k, logo.y * k, logo.w * k, logo.h * k);
      }
      return cv;
    });
  };
  lum = function(hex){
    var ref$, r, g, b;
    ref$ = [1, 3, 5].map(function(i){
      var c;
      c = parseInt(hex.substr(i, 2), 16) / 255;
      if (c <= 0.03928) {
        return c / 12.92;
      } else {
        return Math.pow((c + 0.055) / 1.055, 2.4);
      }
    }), r = ref$[0], g = ref$[1], b = ref$[2];
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  contrast = function(a, b){
    var ref$, x, y;
    ref$ = [lum(a), lum(b)].sort(function(p, q){
      return q - p;
    }), x = ref$[0], y = ref$[1];
    return (x + 0.05) / (y + 0.05);
  };
  readOpts = function(){
    var fg;
    fg = v('fg');
    return {
      ec: v('ec'),
      fg: fg,
      bg: v('bg'),
      transparent: chk('transparent'),
      eye: chk('eyesame')
        ? fg
        : v('eye'),
      dots: state.dots,
      eyeOuter: state.eyeOuter,
      eyeInner: state.eyeInner,
      logo: state.logo,
      logoSize: +v('logoSize') / 100,
      logoClear: chk('logoClear'),
      margin: +v('margin'),
      frame: v('frame'),
      frameText: v('frameText'),
      frameColor: v('frameColor'),
      frameTextColor: v('frameTextColor')
    };
  };
  previewUrl = null;
  cur = null;
  setStatus = function(cls, msg){
    var el;
    el = $('.tc-status');
    el.className = "tc-status " + (cls || '');
    return el.textContent = msg || '';
  };
  enableDl = function(ok){
    return $$(".tc-dl .btn, .tc-dl select").map(function(n){
      n.classList.toggle('disabled', !ok);
      return n.disabled = !ok;
    });
  };
  update = function(){
    var ret, o, showEmpty, m, e, svg;
    ret = buildData();
    o = readOpts();
    $('.tc-logo-pct').textContent = Math.round(o.logoSize * 100) + "%";
    $('.tc-margin-v').textContent = o.margin;
    $('.tc-frame-opts').classList.toggle('d-none', o.frame === 'none');
    $('[name=eye]').disabled = chk('eyesame');
    if (chk('eyesame')) {
      val('eye').value = val('fg').value;
    }
    cur = null;
    showEmpty = function(msg){
      $('.tc-canvas').innerHTML = '';
      $('.tc-empty').classList.remove('d-none');
      $('.tc-empty').textContent = msg;
      $('.tc-raw').textContent = '';
      $('.tc-info').textContent = '';
      setStatus(null, '');
      return enableDl(false);
    };
    if (ret.error) {
      return showEmpty(L[ret.error]);
    }
    if (!ret.data) {
      return showEmpty(L.empty);
    }
    try {
      m = makeMatrix(ret.data, o.ec);
    } catch (e$) {
      e = e$;
      return showEmpty(L.overflow);
    }
    $('.tc-empty').classList.add('d-none');
    svg = buildSvg(m, o, false).svg;
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    previewUrl = URL.createObjectURL(new Blob([svg], {
      type: 'image/svg+xml'
    }));
    $('.tc-canvas').innerHTML = "<img alt=\"QR code\" src=\"" + previewUrl + "\">";
    $('.tc-raw').textContent = ret.data;
    $('.tc-info').textContent = L.info.replace('{c}', Array.from(ret.data).length).replace('{v}', m.version).replace(/\{n\}/g, m.n);
    cur = {
      m: m,
      o: o,
      data: ret.data
    };
    enableDl(true);
    return verify();
  };
  vtimer = null;
  verify = function(){
    setStatus('checking', L.checking);
    clearTimeout(vtimer);
    return vtimer = setTimeout(function(){
      return runVerify(cur);
    }, 350);
  };
  readQr = function(cv){
    var img, e;
    img = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height);
    try {
      return jsQR(img.data, cv.width, cv.height, {
        inversionAttempts: 'dontInvert'
      });
    } catch (e$) {
      e = e$;
      return null;
    }
  };
  zxRead = function(cv){
    var Z, w, h, d, g, i$, to$, i, reader, e;
    Z = window.ZXing;
    w = cv.width, h = cv.height;
    d = cv.getContext('2d').getImageData(0, 0, w, h).data;
    g = new Uint8ClampedArray(w * h);
    for (i$ = 0, to$ = w * h; i$ < to$; ++i$) {
      i = i$;
      g[i] = d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29 >> 8;
    }
    reader = new Z.QRCodeReader();
    try {
      return {
        data: reader.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.RGBLuminanceSource(g, w, h)))).getText()
      };
    } catch (e$) {
      e = e$;
      return null;
    }
  };
  runVerify = async function(c){
    var fill, bg, ref$, r, cv, i$, len$, size, rs, e, low;
    if (!c) {
      return;
    }
    if (lum(c.o.fg) > lum(c.o.transparent
      ? '#ffffff'
      : c.o.bg)) {
      return setStatus('warn', L.inverted);
    }
    try {
      (await loadScript('/assets/lib/jsqr/main/jsQR.js'));
      fill = c.o.transparent ? '#ffffff' : null;
      bg = c.o.transparent
        ? '#ffffff'
        : c.o.bg;
      ref$ = [null, null], r = ref$[0], cv = ref$[1];
      for (i$ = 0, len$ = (ref$ = [Math.min(1200, Math.max(360, c.m.n * 6 + 60)), Math.min(1800, c.m.n * 10 + 100)]).length; i$ < len$; ++i$) {
        size = ref$[i$];
        cv = (await toCanvas(c.m, c.o, size, fill));
        if (c !== cur) {
          return;
        }
        if (r = readQr(cv)) {
          break;
        }
      }
      if (!r && window.BarcodeDetector) {
        try {
          rs = (await new BarcodeDetector({
            formats: ['qr_code']
          }).detect(cv));
          if (rs[0]) {
            r = {
              data: rs[0].rawValue
            };
          }
        } catch (e$) {
          e = e$;
        }
      }
      if (!r) {
        (await loadScript('/assets/lib/@zxing/library/main/index.min.js'));
        r = zxRead(cv);
      }
      if (c !== cur) {
        return;
      }
      low = contrast(c.o.fg, bg) < 3 || contrast(c.o.eye, bg) < 3;
      if (!r) {
        return setStatus('fail', L.fail);
      } else if (r.data !== c.data) {
        return setStatus('fail', L.mismatch);
      } else if (low) {
        return setStatus('warn', L['low-contrast']);
      } else {
        return setStatus('ok', L.ok);
      }
    } catch (e$) {
      e = e$;
      console.error(e);
      return setStatus(null, '');
    }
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
  pngBlob = function(size){
    return toCanvas(cur.m, cur.o, size, null).then(function(cv){
      return new Promise(function(res){
        return cv.toBlob(res, 'image/png');
      });
    });
  };
  track = function(kind){
    if (typeof gtag === 'function') {
      return gtag('event', 'qr_download', {
        kind: kind,
        type: state.type
      });
    }
  };
  $('.tc-dl-png').addEventListener('click', function(){
    if (!cur) {
      return;
    }
    pngBlob(+v('pngSize')).then(function(b){
      return save(b, 'qr-code.png');
    });
    return track('png');
  });
  $('.tc-dl-svg').addEventListener('click', function(){
    if (!cur) {
      return;
    }
    save(new Blob(["<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" + buildSvg(cur.m, cur.o, false).svg], {
      type: 'image/svg+xml'
    }), 'qr-code.svg');
    return track('svg');
  });
  $('.tc-copy-img').addEventListener('click', function(){
    var ref$, btn;
    if (!cur || !(window.ClipboardItem && ((ref$ = navigator.clipboard) != null && ref$.write))) {
      return;
    }
    btn = this;
    navigator.clipboard.write([new ClipboardItem({
      'image/png': pngBlob(1024)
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
  setType = function(t){
    state.type = t;
    $$('.tc-types [data-type]').map(function(it){
      it.classList.toggle('btn-dark', it.dataset.type === t);
      return it.classList.toggle('btn-outline-dark', it.dataset.type !== t);
    });
    $$('.tc-fields').map(function(it){
      return it.classList.toggle('d-none', it.dataset['for'] !== t);
    });
    return update();
  };
  $('.tc-types').addEventListener('click', function(e){
    var that;
    if (that = e.target.dataset.type) {
      return setType(that);
    }
  });
  $$('.tc-opts').map(function(g){
    return g.addEventListener('click', function(e){
      var o;
      if (!(o = e.target.closest('.tc-opt'))) {
        return;
      }
      g.querySelectorAll('.tc-opt').forEach(function(it){
        return it.classList.toggle('on', it === o);
      });
      state[g.dataset.name] = o.dataset.v;
      return update();
    });
  });
  $('[name=logo]').addEventListener('change', function(){
    var file, reader;
    if (!(file = this.files[0])) {
      return;
    }
    this.value = '';
    reader = new FileReader();
    reader.onload = function(){
      var img;
      img = new Image();
      img.onload = function(){
        var w, h;
        w = img.naturalWidth || 300;
        h = img.naturalHeight || 300;
        state.logo = {
          src: reader.result,
          img: img,
          width: w,
          height: h
        };
        $('.tc-logo-thumb').src = reader.result;
        ['.tc-logo-thumb', '.tc-logo-remove', '.tc-logo-opts'].map(function(it){
          return $(it).classList.remove('d-none');
        });
        val('ec').value = 'H';
        return update();
      };
      img.onerror = function(){
        return alert(L['bad-img']);
      };
      return img.src = reader.result;
    };
    return reader.readAsDataURL(file);
  });
  $('.tc-logo-remove').addEventListener('click', function(){
    state.logo = null;
    ['.tc-logo-thumb', '.tc-logo-remove', '.tc-logo-opts'].map(function(it){
      return $(it).classList.add('d-none');
    });
    return update();
  });
  val('fg').addEventListener('input', function(){
    if (!root.dataset.frameColorSet) {
      return val('frameColor').value = this.value;
    }
  });
  val('frameColor').addEventListener('input', function(){
    return root.dataset.frameColorSet = 1;
  });
  root.addEventListener('input', function(e){
    if (e.target.name !== 'logo') {
      return update();
    }
  });
  root.addEventListener('change', function(e){
    var ref$;
    if ((ref$ = e.target.name) !== 'logo' && ref$ !== 'pngSize') {
      return update();
    }
  });
  return setType('url');
})();