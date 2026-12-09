// 擲筊 / 求籤頁 ( /fortune/moon-blocks/, /fortune/fortune-sticks/ ) 共用: 複製、分享、結果文字圖
/* 用法:
   import {copyText, shareResult, makeCard, downloadCanvas, flash} from '/js/fortune/tw/share.js';
   copyText(text) -> Promise
   shareResult({title, text, url}) -> Promise<'shared' | 'copied'>   // 不支援 Web Share 時複製文字 + 網址
   makeCard({title, big, bigSize, sub, lines: [...], lineSize, poem: [...], vertical, foot, lang}) -> canvas ( 1080 x 1350 )
   // lines 超出版面時最後一行以 … 結尾
   downloadCanvas(canvas, 'name.png') */

export function copyText(text) {
  if(navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text); }
  return new Promise(function(res, rej) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy') ? res() : rej(new Error('copy failed')); } catch(e) { rej(e); }
    ta.remove();
  });
}

export function shareResult(o) {
  if(navigator.share) {
    return navigator.share({title: o.title, text: o.text, url: o.url}).then(function() { return 'shared'; }, function(e) {
      // 使用者取消: 不當成錯誤, 也不改用複製
      if(e && e.name == 'AbortError') { return 'cancel'; }
      return copyText(o.text + '\n' + o.url).then(function() { return 'copied'; });
    });
  }
  return copyText(o.text + '\n' + o.url).then(function() { return 'copied'; });
}

// 按鈕上短暫顯示訊息
export function flash(btn, html) {
  if(!btn._html) { btn._html = btn.innerHTML; }
  btn.innerHTML = html;
  clearTimeout(btn._t);
  btn._t = setTimeout(function() { btn.innerHTML = btn._html; }, 1600);
}

// 依寬度自動換行 ( 中日文逐字, 英文以空白斷詞 )
function wrap(ctx, text, maxW) {
  var out = [], line = '';
  var tokens = /[　-鿿＀-￯]/.test(text) ? Array.from(text) : text.split(/(\s+)/);
  tokens.forEach(function(tk) {
    var t = line + tk;
    if(ctx.measureText(t).width > maxW && line.trim()) {
      out.push(line.trim());
      line = tk.trim() ? tk : '';
    } else {
      line = t;
    }
  });
  if(line.trim()) { out.push(line.trim()); }
  return out;
}

var SERIF = '"Noto Serif TC", "Noto Serif JP", "Songti TC", "PMingLiU", "Hiragino Mincho ProN", "Yu Mincho", serif';
var SANS = '"Noto Sans TC", "Noto Sans JP", "PingFang TC", "Hiragino Sans", "Microsoft JhengHei", "Meiryo", sans-serif';

/* 結果文字圖: 朱紅底 + 金框, 由上而下: 標題, 大字, 副標, 籤詩 ( 可直排 ), 說明, 頁尾
 o.poem: 籤詩四句; o.vertical: 直排 ( 中文 ) */
export function makeCard(o) {
  var W = 1080, H = 1350, P = 90;
  var cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  var c = cv.getContext('2d');
  var g = c.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#8e1b10');
  g.addColorStop(1, '#5a0f0a');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  // 紙: 米色, 金框
  c.fillStyle = '#f6ead2';
  c.fillRect(50, 50, W - 100, H - 100);
  c.strokeStyle = '#b8862b';
  c.lineWidth = 6;
  c.strokeRect(66, 66, W - 132, H - 132);
  c.lineWidth = 2;
  c.strokeRect(78, 78, W - 156, H - 156);
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  var y = 175;
  c.fillStyle = '#8e1b10';
  c.font = '600 40px ' + SANS;
  c.fillText(o.title || '', W / 2, y);
  y += 30;
  if(o.question) {
    c.fillStyle = '#5b4636';
    c.font = '34px ' + SANS;
    wrap(c, o.question, W - P * 2 - 40).slice(0, 2).forEach(function(l) { y += 48; c.fillText(l, W / 2, y); });
  }
  y += 40;
  if(o.big) {
    c.fillStyle = '#8e1b10';
    var bs = o.bigSize || (o.big.length > 8 ? 96 : 150);
    c.font = '900 ' + bs + 'px ' + SERIF;
    y += bs;
    c.fillText(o.big, W / 2, y);
  }
  if(o.sub) {
    c.fillStyle = '#3a2a1e';
    c.font = '600 44px ' + SERIF;
    y += 76;
    c.fillText(o.sub, W / 2, y);
  }
  if(o.poem && o.poem.length) {
    y += 40;
    c.fillStyle = '#2a1c12';
    if(o.vertical) {
      // 直排: 右到左, 每句一行
      var fs = 52, colW = 92, x0 = W / 2 + colW * (o.poem.length - 1) / 2, rows = 0;
      c.font = '700 ' + fs + 'px ' + SERIF;
      o.poem.forEach(function(s, i) {
        var chs = Array.from(s);
        rows = Math.max(rows, chs.length);
        chs.forEach(function(ch, j) { c.fillText(ch, x0 - i * colW, y + fs + j * (fs + 6)); });
      });
      y += fs + (rows - 1) * (fs + 6) + 16;
    } else {
      c.font = '600 44px ' + SERIF;
      o.poem.forEach(function(s) {
        wrap(c, s, W - P * 2).forEach(function(l) { y += 60; c.fillText(l, W / 2, y); });
      });
      y += 10;
    }
  }
  if(o.lines && o.lines.length) {
    y += 30;
    c.fillStyle = '#3a2a1e';
    var ls = o.lineSize || 36, lh = Math.round(ls * 1.5), maxY = H - (o.marks ? 250 : 190), full = false;
    c.font = ls + 'px ' + SANS;
    o.lines.forEach(function(t) {
      if(full) { return; }
      var ws = wrap(c, t, W - P * 2 - 20);
      ws.forEach(function(l, i) {
        if(full || y + lh > maxY) { full = true; return; }
        // 放不下了: 這一行加上 … 結束
        if(y + lh * 2 > maxY && i < ws.length - 1) {
          while(l.length > 1 && c.measureText(l + '…').width > W - P * 2 - 20) { l = l.slice(0, -1); }
          l += '…';
          full = true;
        }
        y += lh;
        c.fillText(l, W / 2, y);
      });
      y += 14;
    });
  }
  if(o.marks) {
    // 擲筊紀錄 ( 例: 連續三聖筊 )
    c.font = '600 40px ' + SANS;
    c.fillStyle = '#8e1b10';
    c.fillText(o.marks, W / 2, H - 200);
  }
  c.fillStyle = '#8a7360';
  c.font = '28px ' + SANS;
  c.fillText(o.foot || '', W / 2, H - 140);
  c.fillStyle = '#b8862b';
  c.font = '600 30px ' + SANS;
  c.fillText('maketext.io/fortune', W / 2, H - 100);
  return cv;
}

export function downloadCanvas(cv, name) {
  return new Promise(function(res) {
    cv.toBlob(function(blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(function() { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      res(blob);
    }, 'image/png');
  });
}
