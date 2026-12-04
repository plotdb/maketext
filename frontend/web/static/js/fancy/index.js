var abc, cp, math, chars, range, maps, charsOf, map, mark, each, between, wrap, pipe, regional, flipPunct, flipMap, flip, mirror, zalgo, m, groups, config, input, list, stars, e, saveStars, card, section, items, styles, fav, i$, len$, g, s, grid, j$, ref$, len1$, ref1$, key, name, fn, renderFav, update, copy, copied;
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
maps = {
  bold: math(0x1D400, 0x1D7CE),
  italic: math(0x1D434, null, {
    h: 'ℎ'
  }),
  "bold-italic": math(0x1D468),
  script: math(0x1D49C, null, {
    B: 'ℬ',
    E: 'ℰ',
    F: 'ℱ',
    H: 'ℋ',
    I: 'ℐ',
    L: 'ℒ',
    M: 'ℳ',
    R: 'ℛ',
    e: 'ℯ',
    g: 'ℊ',
    o: 'ℴ'
  }),
  "bold-script": math(0x1D4D0),
  fraktur: math(0x1D504, null, {
    C: 'ℭ',
    H: 'ℌ',
    I: 'ℑ',
    R: 'ℜ',
    Z: 'ℨ'
  }),
  "bold-fraktur": math(0x1D56C),
  double: math(0x1D538, 0x1D7D8, {
    C: 'ℂ',
    H: 'ℍ',
    N: 'ℕ',
    P: 'ℙ',
    Q: 'ℚ',
    R: 'ℝ',
    Z: 'ℤ'
  }),
  sans: math(0x1D5A0, 0x1D7E2),
  "sans-bold": math(0x1D5D4, 0x1D7EC),
  "sans-italic": math(0x1D608),
  "sans-bold-italic": math(0x1D63C),
  mono: math(0x1D670, 0x1D7F6),
  wide: range(0xFF21, 0xFF41, "０１２３４５６７８９"),
  circled: range(0x24B6, 0x24D0, "⓪①②③④⑤⑥⑦⑧⑨"),
  "circled-dark": range(0x1F150, null, "⓿❶❷❸❹❺❻❼❽❾"),
  squared: range(0x1F130),
  "squared-dark": range(0x1F170),
  paren: range(0x1F110, 0x249C, "0⑴⑵⑶⑷⑸⑹⑺⑻⑼"),
  "small-caps": chars("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"),
  'super': chars("ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ", "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ", "⁰¹²³⁴⁵⁶⁷⁸⁹"),
  sub: chars("ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz", null, "₀₁₂₃₄₅₆₇₈₉"),
  flip: chars("∀ᙠƆᗡƎℲ⅁HIſꓘ˥WNOԀΌᴚS⊥∩ΛMX⅄Z", "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz", "0ƖᄅƐㄣϛ9ㄥ86"),
  mirror: chars("AᙠƆᗡƎꟻᎮHIႱꓘ⅃MИOꟼỌЯƧTUVWXYZ", "ɒdɔbɘʇϱʜiįʞlmnoqpɿƨƚuvwxγz"),
  asian: chars("卂乃匚刀乇下厶卄工丁长乚从𠘨口尸㔿尺丂丅凵リ山乂丫乙"),
  currency: chars("₳฿₵ĐɆ₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩ӾɎⱫ"),
  greek: chars("ΛBᄃDΣFGΉIJKᄂMПӨPQЯƧƬЦVЩXYZ"),
  "greek-lower": chars("αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz"),
  cyrillic: chars("ДБҀↁЄFБНІЈЌLМИФРQЯЅГЦVЩЖЧZ"),
  ethiopic: chars("ልጌርዕቿቻኗዘጎጋጕረጠክዐየዒዪነፕሁሀሠሸሃጊ"),
  yi: chars("ꍏꌃꏳꀷꏂꎇꁅꀍꀤ꒻ꀘ꒒ꎭꈤꂦᖘꆰꋪꌚ꓄ꀎ꒦ꅐꉧꌩꁴ"),
  cherokee: chars("ᎪᏴᏟᎠᎬҒᏀᎻᏆᎫᏦᏞᎷΝᎾᏢϘᎡՏͲႮᏙᎳХᎽᏃ"),
  cherokee2: chars("ᏗᏰፈᎴᏋᎦᎶᏂᎥᏠᏦᏝᎷᏁᎧᎮᎤᏒᏕᏖᏬᏉᏇጀᎩፚ"),
  canadian: chars("ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ"),
  canadian2: chars("ᗅᗷᑕᗞᗴᖴᏀᕼᏆᒍᏦᏞᗰᑎᝪᑭᑫᖇᔑᎢᑌᐯᗯ᙭ᎩᏃ"),
  thai: chars("ค๒ς๔єŦﻮђเןкɭ๓ภ๏קợгรՇยשฬאץչ"),
  hook: chars("ąცƈɖɛʄɠɧıʝƙƖɱŋơ℘զཞʂɬų۷ῳҳყʑ"),
  armenian: chars("ǟɮƈɖɛʄɢɦɨʝӄʟʍռօքզʀֆȶʊʋաӼʏʐ"),
  latin: chars("ÄßÇÐÈ£GHÌJKLMñÖþQR§†ÚVW×¥Z", "äßçðèfghìjklmñöþqr§†úvw×ÿz"),
  slashed: chars("ȺɃȻĐɆFǤĦƗɈꝀŁMNØⱣꝖɌSŦᵾVWXɎƵ", "ⱥƀȼđɇfǥħɨɉꝁłmnøᵽꝗɍsŧᵾvwxɏƶ"),
  "tai-viet": chars("ꪖ᥇ᥴᦔꫀᠻᧁꫝ꠸꠹ᛕꪶꪑꪀꪮρꪇ᥅𝘴𝓽ꪊꪜ᭙᥊ꪗɀ"),
  rune: chars("ᚨᛒᏟᛞᛖᚠᏀᚺᛁᛃᛕᛚᛗᚾᛟᚹᛩᚱᛊᛏᚢᛉᚹᚷᛦZ")
};
charsOf = function(from, to){
  var o;
  o = {};
  Array.from(to).map(function(c, i){
    return o[Array.from(from)[i]] = c;
  });
  return o;
};
map = function(m){
  return function(t){
    return Array.from(t).map(function(it){
      return m[it] || it;
    }).join('');
  };
};
mark = function(){
  var codes, res$, i$, to$;
  res$ = [];
  for (i$ = 0, to$ = arguments.length; i$ < to$; ++i$) {
    res$.push(arguments[i$]);
  }
  codes = res$;
  return function(t){
    return Array.from(t).map(function(it){
      if (/\s/.test(it)) {
        return it;
      } else {
        return it + codes.map(cp).join('');
      }
    }).join('');
  };
};
each = function(l, r){
  return function(t){
    return Array.from(t).map(function(it){
      if (/\s/.test(it)) {
        return it;
      } else {
        return l + it + r;
      }
    }).join('');
  };
};
between = function(s){
  return function(t){
    return t.split(' ').map(function(it){
      return Array.from(it).join(s);
    }).join(s === ' ' ? '   ' : ' ');
  };
};
wrap = function(l, r){
  return function(t){
    return l + t + r;
  };
};
pipe = function(){
  var fs, res$, i$, to$;
  res$ = [];
  for (i$ = 0, to$ = arguments.length; i$ < to$; ++i$) {
    res$.push(arguments[i$]);
  }
  fs = res$;
  return function(t){
    return fs.reduce(function(a, f){
      return f(a);
    }, t);
  };
};
regional = function(t){
  return Array.from(t).map(function(it){
    var i;
    i = abc.indexOf(it);
    if (i < 0 || i >= 52) {
      return it;
    } else {
      return cp(0x1F1E6 + i % 26) + cp(0x200B);
    }
  }).join('');
};
flipPunct = charsOf("!?.,'\"()[]{}<>", "¡¿˙',„)(][}{><");
flipMap = import$(import$({}, maps.flip), flipPunct);
flip = function(t){
  return Array.from(map(flipMap)(t)).reverse().join('');
};
mirror = function(t){
  return Array.from(map(maps.mirror)(t)).reverse().join('');
};
zalgo = function(t){
  var up, down, pick;
  up = [0x030D, 0x030E, 0x0304, 0x0305, 0x033F, 0x0311, 0x0306, 0x0310, 0x0352, 0x0357, 0x0351, 0x0307, 0x0308, 0x030A, 0x0342, 0x0343, 0x0344, 0x034A, 0x034B, 0x034C];
  down = [0x0316, 0x0317, 0x0318, 0x0319, 0x031C, 0x031D, 0x031E, 0x031F, 0x0320, 0x0324, 0x0325, 0x0326, 0x0329, 0x032A, 0x032B, 0x032C, 0x032D, 0x032E, 0x032F, 0x0330];
  pick = function(list, n){
    var i;
    return (function(){
      var i$, to$, results$ = [];
      for (i$ = 0, to$ = n; i$ < to$; ++i$) {
        i = i$;
        results$.push(cp(list[Math.floor(Math.random() * list.length)]));
      }
      return results$;
    }()).join('');
  };
  return Array.from(t).map(function(it){
    if (/\s/.test(it)) {
      return it;
    } else {
      return it + pick(up, 1 + Math.floor(Math.random() * 3)) + pick(down, 1 + Math.floor(Math.random() * 3));
    }
  }).join('');
};
m = function(k){
  return map(maps[k]);
};
groups = [
  {
    key: 'letters',
    name: "Fancy Letters",
    list: [['bold', "Bold", m('bold')], ['italic', "Italic", m('italic')], ['bold-italic', "Bold Italic", m('bold-italic')], ['script', "Script", m('script')], ['bold-script', "Bold Script", m('bold-script')], ['fraktur', "Gothic", m('fraktur')], ['bold-fraktur', "Bold Gothic", m('bold-fraktur')], ['double', "Double Struck", m('double')], ['sans', "Sans", m('sans')], ['sans-bold', "Sans Bold", m('sans-bold')], ['sans-italic', "Sans Italic", m('sans-italic')], ['sans-bold-italic', "Sans Bold Italic", m('sans-bold-italic')], ['mono', "Monospace", m('mono')], ['wide', "Fullwidth", m('wide')], ['aesthetic', "Aesthetic", pipe(m('wide'), between(' '))], ['small-caps', "Small Caps", m('small-caps')], ['super', "Superscript", m('super')], ['sub', "Subscript", m('sub')], ['flip', "Upside Down", flip], ['mirror', "Mirrored", mirror]]
  }, {
    key: 'bubbles',
    name: "Bubbles & Boxes",
    list: [['circled', "Bubble", m('circled')], ['circled-dark', "Black Bubble", m('circled-dark')], ['squared', "Square", m('squared')], ['squared-dark', "Black Square", m('squared-dark')], ['paren', "Parenthesized", m('paren')], ['regional', "Letter Tiles", regional], ['brackets', "Brackets", each('【', '】')], ['corner', "Corner Brackets", each('『', '』')], ['lenticular', "Lenticular", each('〖', '〗')], ['boxed', "Boxed", each('[̲̅', ']')], ['angle', "Angle", each('⟦', '⟧')], ['curly', "Curly", each('⦃', '⦄')], ['chevron', "Chevrons", each('⟨', '⟩')], ['quote', "Quote Brackets", each('「', '」')], ['shell', "Tortoise Shell", each('〔', '〕')], ['paren-each', "Round", each('(', ')')]]
  }, {
    key: 'lookalike',
    name: "Look-alike Alphabets",
    list: [['asian', "Asian Style", m('asian')], ['currency', "Currency", m('currency')], ['greek', "Greek Style", m('greek')], ['greek-lower', "Greek Lowercase", m('greek-lower')], ['cyrillic', "Russian Style", m('cyrillic')], ['ethiopic', "Ethiopic", m('ethiopic')], ['yi', "Yi Script", m('yi')], ['cherokee', "Cherokee", m('cherokee')], ['cherokee2', "Cherokee Lowercase", m('cherokee2')], ['canadian', "Canadian Aboriginal", m('canadian')], ['canadian2', "Canadian Bold", m('canadian2')], ['thai', "Thai Style", m('thai')], ['hook', "Hooked", m('hook')], ['armenian', "Armenian Style", m('armenian')], ['latin', "Accented", m('latin')], ['slashed', "Slashed", m('slashed')], ['tai-viet', "Cute Curly", m('tai-viet')], ['rune', "Runic", m('rune')]]
  }, {
    key: 'marks',
    name: "Lines & Marks",
    list: [['strike', "Strikethrough", mark(0x0336)], ['slash', "Slash Through", mark(0x0338)], ['short-slash', "Short Slash", mark(0x0337)], ['wave', "Tilde Through", mark(0x0334)], ['underline', "Underline", mark(0x0332)], ['double-underline', "Double Underline", mark(0x0333)], ['overline', "Overline", mark(0x0305)], ['over-under', "Over & Underline", mark(0x0305, 0x0332)], ['cross-above', "Cross Above", mark(0x033D)], ['dots-below', "Dots Below", mark(0x0324)], ['arrow-below', "Arrow Below", mark(0x034E)], ['seagull', "Seagull Below", mark(0x033C)], ['bridge', "Bridge", mark(0x0346)], ['x-below', "X Below", mark(0x0353)], ['diaeresis', "Diaeresis", mark(0x0308)], ['zalgo', "Glitch ( Zalgo )", zalgo], ['spaced', "Spaced", between(' ')], ['dots', "Dotted", between('·')], ['stars-between', "Stars", between('☆')], ['hearts-between', "Hearts", between('♡')], ['sparkles-between', "Sparkles", between('✧')], ['tilde-between', "Wavy", between('~')]]
  }, {
    key: 'decorated',
    name: "Decorated",
    list: [['fancy-wings', "Royal", wrap('꧁༺ ', ' ༻꧂')], ['star-wave', "Star Wave", wrap('★彡 ', ' 彡★')], ['sparkle', "Sparkle", wrap('✧･ﾟ: *✧･ﾟ:* ', ' *:･ﾟ✧*:･ﾟ✧')], ['heart', "Hearts", wrap('♡ ', ' ♡')], ['heart-hug', "Heart Hug", wrap('(っ◔◡◔)っ ♥ ', ' ♥')], ['music', "Music", wrap('·.¸¸.·♩♪♫ ', ' ♫♪♩·.¸¸.·')], ['flourish', "Flourish", wrap('•°¯`•• ', ' ••´¯°•')], ['wave-line', "Wave", wrap('¸„.-•~¹°”ˆ˜¨ ', ' ¨˜ˆ”°¹~•-.„¸')], ['bars', "Equalizer", wrap('▁ ▂ ▄ ▅ ▆ ▇ █ ', ' █ ▇ ▆ ▅ ▄ ▂ ▁')], ['blocks', "Pixel", wrap('▀▄▀▄▀▄ ', ' ▄▀▄▀▄▀')], ['flowers', "Flowers", wrap('✿ ', ' ✿')], ['stars', "Stars", wrap('☆ﾟ.*･｡ﾟ ', ' ﾟ｡･*.ﾟ☆')], ['fire', "Fire", wrap('🔥 ', ' 🔥')], ['lightning', "Lightning", wrap('⚡ ', ' ⚡')], ['arrows', "Arrows", wrap('➶➶➶➶➶ ', ' ➷➷➷➷➷')], ['guillemets', "Double Angle", wrap('« ', ' »')], ['tribal', "Tribal", wrap('⫷ ', ' ⫸')], ['banner', "Banner", wrap('▶ ', ' ◀')], ['diamond', "Diamond", wrap('◆◇ ', ' ◇◆')], ['bow', "Ribbon", wrap('୨୧ ', ' ୨୧')], ['crown', "Crown", wrap('♛ ', ' ♛')], ['skull', "Skull", wrap('☠ ', ' ☠')]]
  }, {
    key: 'combos',
    name: "Combos",
    list: [['royal-script', "Royal Script", pipe(m('bold-script'), wrap('꧁༺ ', ' ༻꧂'))], ['star-gothic', "Star Gothic", pipe(m('bold-fraktur'), wrap('★彡 ', ' 彡★'))], ['cute-bubble', "Cute Bubble", pipe(m('circled'), wrap('ʚ ', ' ɞ'))], ['aesthetic-sparkle', "Aesthetic Sparkle", pipe(m('wide'), between(' '), wrap('✧ ', ' ✧'))], ['heart-script', "Heart Script", pipe(m('script'), wrap('♡ ', ' ♡'))], ['gamer', "Gamer Tag", pipe(m('squared-dark'), wrap('꧁', '꧂'))], ['dark-gothic', "Dark Gothic", pipe(m('bold-fraktur'), wrap('†', '†'))], ['strike-mono', "Strike Mono", pipe(m('mono'), mark(0x0336))], ['underline-bold', "Bold Underline", pipe(m('bold'), mark(0x0332))], ['tiny-stars', "Tiny Stars", pipe(m('small-caps'), between('⋆'))], ['flower-italic', "Flower Italic", pipe(m('sans-italic'), wrap('❀ ', ' ❀'))], ['japanese', "Japanese Style", pipe(m('asian'), wrap('【', '】'))], ['vaporwave', "Vaporwave", pipe(m('wide'), wrap('▁ ▂ ▄ ', ' ▄ ▂ ▁'))], ['cursed', "Cursed", pipe(m('bold-fraktur'), zalgo)]]
  }
];
config = {
  upper: false
};
input = document.querySelector('#text-input');
list = document.querySelector('#fancy-list');
stars = (function(){
  try {
    return JSON.parse(localStorage.getItem('mt-fancy-star') || '[]');
  } catch (e$) {
    e = e$;
    return [];
  }
}());
if (!Array.isArray(stars)) {
  stars = [];
}
saveStars = function(){
  var e;
  try {
    return localStorage.setItem('mt-fancy-star', JSON.stringify(stars));
  } catch (e$) {
    return e = e$;
  }
};
card = function(key, name, fn){
  var item;
  item = document.createElement('div');
  item.className = 'mt-fancy-item';
  item.setAttribute('role', 'button');
  item.setAttribute('tabindex', 0);
  item.innerHTML = "<div class='mt-fancy-name'>" + name + "</div><div class='mt-fancy-text'></div>\n<span class='mt-fancy-star' role='button' title='add to favorites'>☆</span><span class='mt-fancy-copy'>Copy</span>";
  item._key = key;
  item._fn = fn;
  item._text = item.querySelector('.mt-fancy-text');
  item._star = item.querySelector('.mt-fancy-star');
  items.push(item);
  return item;
};
section = function(id, title){
  var n;
  n = document.createElement('section');
  n.id = id;
  n.innerHTML = "<h2>" + title + " <small class='text-muted'></small></h2><div class='mt-fancy-grid'></div>";
  return n;
};
items = [];
styles = {};
fav = section('fancy-favorites', "★ Favorites");
list.appendChild(fav);
for (i$ = 0, len$ = groups.length; i$ < len$; ++i$) {
  g = groups[i$];
  s = section("fancy-" + g.key, g.name);
  s.querySelector('small').textContent = "( " + g.list.length + " )";
  grid = s.querySelector('.mt-fancy-grid');
  for (j$ = 0, len1$ = (ref$ = g.list).length; j$ < len1$; ++j$) {
    ref1$ = ref$[j$], key = ref1$[0], name = ref1$[1], fn = ref1$[2];
    styles[key] = {
      key: key,
      name: name,
      fn: fn
    };
    grid.appendChild(card(key, name, fn));
  }
  list.appendChild(s);
}
document.querySelector('#fancy-count').textContent = Object.keys(styles).length;
renderFav = function(){
  var i$, ref$, len$, d, grid, k, starred, results$ = [];
  stars = stars.filter(function(it){
    return styles[it];
  });
  for (i$ = 0, len$ = (ref$ = items.filter(fn$)).length; i$ < len$; ++i$) {
    d = ref$[i$];
    items.splice(items.indexOf(d), 1);
  }
  grid = fav.querySelector('.mt-fancy-grid');
  grid.innerHTML = '';
  for (i$ = 0, len$ = stars.length; i$ < len$; ++i$) {
    k = stars[i$];
    grid.appendChild(card(k, styles[k].name, styles[k].fn));
  }
  fav.classList.toggle('d-none', !stars.length);
  fav.querySelector('small').textContent = "( " + stars.length + " )";
  document.querySelector('#fancy-nav a[href="#fancy-favorites"]').classList.toggle('d-none', !stars.length);
  for (i$ = 0, len$ = (ref$ = items).length; i$ < len$; ++i$) {
    d = ref$[i$];
    starred = in$(d._key, stars);
    d._star.classList.toggle('on', starred);
    d._star.textContent = starred ? '★' : '☆';
    results$.push(d._star.setAttribute('title', starred ? 'remove from favorites' : 'add to favorites'));
  }
  return results$;
  function fn$(it){
    return it.parentNode && it.parentNode.parentNode === fav;
  }
};
update = function(){
  var value;
  value = input.value || 'Fancy Text!';
  if (config.upper) {
    value = value.toUpperCase();
  }
  return items.map(function(d){
    d._text.textContent = d._value = d._fn(value);
    return d._text.setAttribute('title', d._value);
  });
};
input.addEventListener('input', update);
document.querySelector('#text-case').addEventListener('click', function(e){
  var btn;
  if (!(btn = e.target.closest('.btn'))) {
    return;
  }
  config.upper = btn.getAttribute('data-value') === 'on';
  Array.from(this.querySelectorAll('.btn')).map(function(it){
    return it.classList.toggle('active', it === btn);
  });
  return update();
});
copy = function(text){
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise(function(res, rej){
    var ta, ref$, ok;
    ta = document.createElement('textarea');
    ta.value = text;
    ref$ = ta.style;
    ref$.position = 'fixed';
    ref$.top = 0;
    ref$.opacity = 0;
    document.body.appendChild(ta);
    ta.select();
    ok = document.execCommand('copy');
    document.body.removeChild(ta);
    if (ok) {
      return res();
    } else {
      return rej();
    }
  });
};
copied = function(n){
  n.classList.add('active');
  if (n._handle) {
    clearTimeout(n._handle);
  }
  return n._handle = setTimeout(function(){
    return n.classList.remove('active');
  }, 1000);
};
list.addEventListener('click', function(e){
  var n;
  if (!(n = e.target.closest('.mt-fancy-item'))) {
    return;
  }
  if (e.target.closest('.mt-fancy-star')) {
    if (in$(n._key, stars)) {
      stars = stars.filter(function(it){
        return it !== n._key;
      });
    } else {
      stars.push(n._key);
    }
    saveStars();
    renderFav();
    update();
    if (typeof gtag === 'function') {
      gtag('event', 'fancy_star', {
        style: n._key
      });
    }
    return;
  }
  copy(n._value).then(function(){
    return copied(n);
  });
  if (typeof gtag === 'function') {
    return gtag('event', 'fancy_copy', {
      style: n._key
    });
  }
});
list.addEventListener('keydown', function(e){
  var ref$, n;
  if (((ref$ = e.key) === 'Enter' || ref$ === ' ') && (n = e.target.closest('.mt-fancy-item'))) {
    e.preventDefault();
    return n.click();
  }
});
document.querySelector('#fancy-nav').addEventListener('click', function(e){
  var a, n, bar;
  if (!(a = e.target.closest('a'))) {
    return;
  }
  e.preventDefault();
  if (!(n = document.querySelector(a.getAttribute('href')))) {
    return;
  }
  bar = document.querySelector('.mt-fancy-bar').getBoundingClientRect().height;
  return window.scrollTo({
    top: n.getBoundingClientRect().top + window.scrollY - bar - 10,
    behavior: 'smooth'
  });
});
renderFav();
update();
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