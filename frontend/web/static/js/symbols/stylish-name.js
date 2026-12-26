(function(){
  var tool, input, list, decos, e, sample, abc, cp, math, chars, range, FONTS, conv, font, cards, render, q;
  if (!(tool = document.querySelector('.mt-nm-tool'))) {
    return;
  }
  input = tool.querySelector('input');
  list = document.querySelector('.mt-nm-list');
  decos = (function(){
    try {
      return JSON.parse(tool.dataset.decos);
    } catch (e$) {
      e = e$;
      return [];
    }
  }());
  sample = tool.dataset.sample || 'Name';
  abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  cp = function(it){
    return String.fromCodePoint(it);
  };
  math = function(up, digit, holes){
    var m, i$, i;
    holes == null && (holes = {});
    m = {};
    for (i$ = 0; i$ < 52; ++i$) {
      i = i$;
      m[abc[i]] = cp(up + i);
    }
    if (digit) {
      for (i$ = 0; i$ < 10; ++i$) {
        i = i$;
        m[abc[52 + i]] = cp(digit + i);
      }
    }
    return import$(m, holes);
  };
  chars = function(upper, lower, digits){
    var ref$, u, l, d, m, i$, i;
    ref$ = [upper, lower || upper, digits].map(function(it){
      if (it) {
        return Array.from(it);
      } else {
        return null;
      }
    }), u = ref$[0], l = ref$[1], d = ref$[2];
    m = {};
    for (i$ = 0; i$ < 26; ++i$) {
      i = i$;
      m[abc[i]] = u[i];
      m[abc[26 + i]] = l[i];
    }
    if (d) {
      for (i$ = 0; i$ < 10; ++i$) {
        i = i$;
        m[abc[52 + i]] = d[i];
      }
    }
    return m;
  };
  range = function(up, low, digits){
    var m, i$, i;
    m = {};
    for (i$ = 0; i$ < 26; ++i$) {
      i = i$;
      m[abc[i]] = cp(up + i);
      m[abc[26 + i]] = cp((low || up) + i);
    }
    if (digits) {
      Array.from(digits).map(function(d, i){
        return m[abc[52 + i]] = d;
      });
    }
    return m;
  };
  FONTS = {
    plain: {},
    "bold-script": math(0x1D4D0),
    bold: math(0x1D400, 0x1D7CE),
    "bold-italic": math(0x1D468),
    fraktur: math(0x1D504, null, {
      C: 'ℭ',
      H: 'ℌ',
      I: 'ℑ',
      R: 'ℜ',
      Z: 'ℨ'
    }),
    double: math(0x1D538, 0x1D7D8, {
      C: 'ℂ',
      H: 'ℍ',
      N: 'ℕ',
      P: 'ℙ',
      Q: 'ℚ',
      R: 'ℝ',
      Z: 'ℤ'
    }),
    "sans-bold": math(0x1D5D4, 0x1D7EC),
    "small-caps": chars("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"),
    mono: math(0x1D670, 0x1D7F6),
    wide: range(0xFF21, 0xFF41, "０１２３４５６７８９"),
    circled: range(0x24B6, 0x24D0, "⓪①②③④⑤⑥⑦⑧⑨"),
    "squared-dark": range(0x1F170),
    asian: chars("卂乃匚刀乇下厶卄工丁长乚从𠘨口尸㔿尺丂丅凵リ山乂丫乙"),
    "greek-lower": chars("αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz"),
    canadian: chars("ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ")
  };
  conv = function(f, t){
    var m;
    m = FONTS[f] || {};
    return Array.from(t).map(function(it){
      return m[it] || it;
    }).join('');
  };
  font = 'plain';
  cards = Array.from(list.querySelectorAll('.mt-nm-card'));
  render = function(){
    var name, i$, ref$, len$, b, s, pv, i, d, c, results$ = [];
    name = input.value.trim() || sample;
    for (i$ = 0, len$ = (ref$ = tool.querySelectorAll('.mt-nm-font')).length; i$ < len$; ++i$) {
      b = ref$[i$];
      b.querySelector('.mt-nm-fs').textContent = conv(b.dataset.f, name);
    }
    s = conv(font, name);
    if (pv = tool.querySelector('.mt-nm-preview')) {
      pv.textContent = s;
    }
    for (i$ = 0, len$ = (ref$ = decos).length; i$ < len$; ++i$) {
      i = i$;
      d = ref$[i$];
      if (!(b = cards[i])) {
        continue;
      }
      c = d.replace('%s', fn$);
      b.dataset.c = c;
      results$.push(b.querySelector('.mt-s2-c').textContent = c);
    }
    return results$;
    function fn$(){
      return s;
    }
  };
  if (q = new URLSearchParams(location.search).get('name')) {
    input.value = q.slice(0, 40);
  }
  input.addEventListener('input', render);
  tool.querySelector('.mt-nm-fonts').addEventListener('click', function(e){
    var b, i$, ref$, len$, x;
    if (!(b = e.target.closest('.mt-nm-font'))) {
      return;
    }
    font = b.dataset.f;
    for (i$ = 0, len$ = (ref$ = tool.querySelectorAll('.mt-nm-font')).length; i$ < len$; ++i$) {
      x = ref$[i$];
      x.classList.toggle('on', x === b);
      x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
    }
    return render();
  });
  return render();
})();
function import$(obj, src){
  var own = {}.hasOwnProperty;
  for (var key in src) if (own.call(src, key)) obj[key] = src[key];
  return obj;
}