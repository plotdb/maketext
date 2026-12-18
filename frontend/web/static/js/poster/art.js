var star, rand, confetti, balloon, leaf, snowflake, ART;
star = function(cx, cy, n, ro, ri){
  return (function(){
    var i$, to$, results$ = [];
    for (i$ = 0, to$ = n * 2; i$ < to$; ++i$) {
      results$.push(i$);
    }
    return results$;
  }()).map(function(i){
    var r, a;
    r = i % 2 ? ri : ro;
    a = Math.PI * i / n - Math.PI / 2;
    return (cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1);
  }).join(' ');
};
rand = function(){
  var s;
  s = 7;
  return function(){
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}();
confetti = function(){
  return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map(function(i){
    var x, y, r, c;
    x = (rand() * 190 + 5).toFixed(1);
    y = (rand() * 190 + 5).toFixed(1);
    r = Math.round(rand() * 180);
    c = "{" + (i % 3 + 1) + "}";
    switch (i % 3) {
    case 0:
      return '<rect x="' + x + '" y="' + y + '" width="12" height="6" rx="2" fill="' + c + '" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>';
    case 1:
      return '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="' + c + '"/>';
    default:
      return '<path d="M' + x + ' ' + y + ' q6 -8 12 0 q6 8 12 0" fill="none" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/>';
    }
  }).join('');
};
balloon = function(cx, cy, c){
  return '<path d="M' + cx + ' ' + (cy + 38) + ' C' + (cx - 6) + ' ' + (cy + 70) + ' ' + (cx + 12) + ' ' + (cy + 90) + ' 100 196" fill="none" stroke="#8a8a8a" stroke-width="1.5"/>' + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="30" ry="38" fill="' + c + '"/>' + '<path d="M' + (cx - 5) + ' ' + (cy + 42) + ' l5 -6 l5 6 z" fill="' + c + '"/>' + '<ellipse cx="' + (cx - 11) + '" cy="' + (cy - 14) + '" rx="7" ry="12" fill="#fff" opacity=".35" transform="rotate(25 ' + (cx - 11) + ' ' + (cy - 14) + ')"/>';
};
leaf = function(x, y, a, len, c){
  return '<path d="M0 0 Q' + len * 0.5 + ' ' + -len * 0.42 + ' ' + len + ' 0 Q' + len * 0.5 + ' ' + len * 0.42 + ' 0 0 Z" fill="' + c + '" transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"/>';
};
snowflake = function(){
  return [0, 1, 2, 3, 4, 5].map(function(i){
    return '<path d="M100 100 V16 M100 46 l-20 -20 M100 46 l20 -20 M100 72 l-14 -14 M100 72 l14 -14" transform="rotate(' + i * 60 + ' 100 100)"/>';
  }).join('');
};
ART = {
  sun: {
    name: 'Sun',
    colors: ['#ffb703', '#ffd166'],
    svg: '<polygon points="' + star(100, 100, 12, 96, 64) + '" fill="{1}"/><circle cx="100" cy="100" r="56" fill="{2}"/><circle cx="82" cy="82" r="16" fill="#fff" opacity=".3"/>'
  },
  cloud: {
    name: 'Cloud',
    colors: ['#ffffff', '#cfe3f7'],
    svg: '<g fill="{2}" transform="translate(5 8)"><circle cx="62" cy="118" r="32"/><circle cx="98" cy="92" r="42"/><circle cx="140" cy="110" r="34"/><rect x="40" y="110" width="128" height="42" rx="21"/></g><g fill="{1}"><circle cx="62" cy="118" r="32"/><circle cx="98" cy="92" r="42"/><circle cx="140" cy="110" r="34"/><rect x="40" y="110" width="128" height="42" rx="21"/></g>'
  },
  heart: {
    name: 'Heart',
    colors: ['#ef476f', '#ffb3c6'],
    svg: '<path d="M100 175 C40 130 15 95 30 60 C45 25 90 25 100 60 C110 25 155 25 170 60 C185 95 160 130 100 175 Z" fill="{1}"/><ellipse cx="60" cy="66" rx="15" ry="9" fill="{2}" opacity=".8" transform="rotate(-40 60 66)"/>'
  },
  star: {
    name: 'Star',
    colors: ['#ffd166', '#f4a100'],
    svg: '<polygon points="' + star(100, 106, 5, 92, 40) + '" fill="{1}" stroke="{2}" stroke-width="7" stroke-linejoin="round"/>'
  },
  sparkles: {
    name: 'Sparkles',
    colors: ['#ffd166', '#ffffff'],
    svg: '<polygon points="' + star(78, 96, 4, 62, 14) + '" fill="{1}"/><polygon points="' + star(152, 46, 4, 30, 7) + '" fill="{2}"/><polygon points="' + star(150, 150, 4, 24, 6) + '" fill="{1}"/>'
  },
  balloons: {
    name: 'Balloons',
    colors: ['#ef476f', '#06d6a0', '#ffd166'],
    svg: balloon(64, 70, '{2}') + balloon(136, 62, '{3}') + balloon(100, 96, '{1}')
  },
  gift: {
    name: 'Gift',
    colors: ['#ef476f', '#ffd166'],
    svg: '<rect x="35" y="88" width="130" height="94" rx="6" fill="{1}"/><rect x="25" y="66" width="150" height="32" rx="6" fill="{1}"/><rect x="25" y="92" width="150" height="8" fill="#000" opacity=".15"/><rect x="90" y="66" width="20" height="116" fill="{2}"/><ellipse cx="78" cy="56" rx="24" ry="13" fill="none" stroke="{2}" stroke-width="9" transform="rotate(20 78 56)"/><ellipse cx="122" cy="56" rx="24" ry="13" fill="none" stroke="{2}" stroke-width="9" transform="rotate(-20 122 56)"/>'
  },
  cake: {
    name: 'Cake',
    colors: ['#f4a261', '#fff1e6', '#ef476f'],
    svg: '<ellipse cx="100" cy="180" rx="84" ry="10" fill="#000" opacity=".12"/><rect x="35" y="104" width="130" height="74" rx="8" fill="{1}"/><rect x="35" y="140" width="130" height="10" fill="{3}" opacity=".85"/><path d="M30 106 a12 12 0 0 1 12 -12 h116 a12 12 0 0 1 12 12 v6 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 a9 9 0 0 1 -18 0 z" fill="{2}"/>' + [65, 100, 135].map(function(x){
      return '<rect x="' + (x - 5) + '" y="58" width="10" height="38" rx="3" fill="{3}"/><ellipse cx="' + x + '" cy="47" rx="7" ry="11" fill="#ffb703"/>';
    }).join('')
  },
  coffee: {
    name: 'Coffee',
    colors: ['#ffffff', '#6f4e37', '#e9d5c4'],
    svg: '<path d="M70 60 q-12 -12 0 -24 q12 -12 0 -24 M98 60 q-12 -12 0 -24 q12 -12 0 -24 M126 60 q-12 -12 0 -24 q12 -12 0 -24" fill="none" stroke="{3}" stroke-width="7" stroke-linecap="round"/><circle cx="152" cy="118" r="22" fill="none" stroke="{1}" stroke-width="13"/><path d="M42 78 h116 l-12 94 a12 12 0 0 1 -12 10 h-68 a12 12 0 0 1 -12 -10 z" fill="{1}"/><ellipse cx="100" cy="80" rx="56" ry="9" fill="{2}"/><ellipse cx="100" cy="190" rx="70" ry="7" fill="#000" opacity=".15"/>'
  },
  leaves: {
    name: 'Leaves',
    colors: ['#2a9d8f', '#264653'],
    svg: '<path d="M30 185 Q90 120 170 20" fill="none" stroke="{2}" stroke-width="5" stroke-linecap="round"/>' + [[60, 150, -150, 50], [72, 137, -40, 54], [98, 110, -160, 56], [108, 98, -30, 56], [132, 72, -165, 50], [140, 60, -35, 50], [163, 30, -60, 40]].map(function(arg$){
      var x, y, a, l;
      x = arg$[0], y = arg$[1], a = arg$[2], l = arg$[3];
      return leaf(x, y, a, l, '{1}');
    }).join('')
  },
  flower: {
    name: 'Flower',
    colors: ['#ff8fab', '#ffd166'],
    svg: [0, 1, 2, 3, 4, 5].map(function(i){
      return '<ellipse cx="100" cy="52" rx="25" ry="44" fill="{1}" transform="rotate(' + i * 60 + ' 100 100)"/>';
    }).join('') + '<circle cx="100" cy="100" r="28" fill="{2}"/><circle cx="92" cy="92" r="4" fill="#fff" opacity=".6"/>'
  },
  tree: {
    name: 'Christmas Tree',
    colors: ['#2d6a4f', '#ffd166', '#7f5539'],
    svg: '<rect x="88" y="170" width="24" height="24" fill="{3}"/><polygon points="100,22 148,88 52,88" fill="{1}"/><polygon points="100,52 164,132 36,132" fill="{1}"/><polygon points="100,92 182,176 18,176" fill="{1}"/>' + [[78, 80], [118, 108], [70, 124], [130, 152], [86, 160], [104, 72], [56, 164], [148, 170]].map(function(arg$){
      var x, y;
      x = arg$[0], y = arg$[1];
      return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="{2}"/>';
    }).join('') + '<polygon points="' + star(100, 22, 5, 18, 8) + '" fill="{2}"/>'
  },
  snowflake: {
    name: 'Snowflake',
    colors: ['#ffffff'],
    svg: '<g fill="none" stroke="{1}" stroke-width="10" stroke-linecap="round">' + snowflake() + '</g>'
  },
  confetti: {
    name: 'Confetti',
    colors: ['#ef476f', '#ffd166', '#118ab2'],
    svg: confetti()
  },
  ribbon: {
    name: 'Ribbon',
    colors: ['#e63946', '#a4161a'],
    svg: '<polygon points="42,82 0,82 16,116 0,150 42,150" fill="{2}"/><polygon points="158,82 200,82 184,116 200,150 158,150" fill="{2}"/><polygon points="24,130 42,150 42,130" fill="#000" opacity=".35"/><polygon points="176,130 158,150 158,130" fill="#000" opacity=".35"/><rect x="24" y="62" width="152" height="68" fill="{1}"/>'
  },
  badge: {
    name: 'Badge',
    colors: ['#ffd166', '#e63946'],
    svg: '<polygon points="' + star(100, 100, 20, 96, 82) + '" fill="{1}"/><circle cx="100" cy="100" r="70" fill="none" stroke="{2}" stroke-width="4" stroke-dasharray="8 6"/>'
  },
  blob: {
    name: 'Blob',
    colors: ['#bde0fe'],
    svg: '<path d="M100 14 C152 8 192 48 186 100 C180 156 140 192 94 186 C44 180 8 146 14 94 C20 44 54 20 100 14 Z" fill="{1}"/>'
  },
  bubble: {
    name: 'Speech Bubble',
    colors: ['#ffffff', '#222222'],
    svg: '<path d="M32 36 h136 a20 20 0 0 1 20 20 v72 a20 20 0 0 1 -20 20 h-78 l-36 32 l8 -32 h-30 a20 20 0 0 1 -20 -20 v-72 a20 20 0 0 1 20 -20 z" fill="{1}" stroke="{2}" stroke-width="6" stroke-linejoin="round"/>'
  },
  bolt: {
    name: 'Lightning',
    colors: ['#ffd166', '#222222'],
    svg: '<polygon points="118,10 44,112 94,112 78,190 160,80 108,80 132,10" fill="{1}" stroke="{2}" stroke-width="6" stroke-linejoin="round"/>'
  },
  mountains: {
    name: 'Mountains',
    colors: ['#6c8ebf', '#3d5a80', '#ffffff'],
    svg: '<polygon points="0,180 70,64 140,180" fill="{1}"/><polygon points="60,180 130,40 200,180" fill="{2}"/><polygon points="130,40 111.5,77 121,70 130,80 139,70 148.5,77" fill="{3}"/>'
  },
  palm: {
    name: 'Palm Tree',
    colors: ['#2a9d8f', '#8d6e63'],
    svg: '<path d="M96 196 Q84 130 110 70" fill="none" stroke="{2}" stroke-width="14" stroke-linecap="round"/>' + [-170, -140, -100, -30, 5, -60].map(function(a){
      return leaf(110, 70, a, 80, '{1}');
    }).join('')
  },
  moon: {
    name: 'Moon & Stars',
    colors: ['#ffe8a3', '#ffffff'],
    svg: '<path d="M112 24 A76 76 0 1 0 176 140 A60 60 0 1 1 112 24 Z" fill="{1}"/><polygon points="' + star(150, 50, 4, 14, 4) + '" fill="{2}"/><polygon points="' + star(172, 92, 4, 9, 3) + '" fill="{2}"/>'
  }
};
if (typeof module !== 'undefined') {
  module.exports = ART;
}
if (typeof window !== 'undefined') {
  window.posterArt = ART;
}