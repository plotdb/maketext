 (function() { function pug_attr(t,e,n,r){if(!1===e||null==e||!e&&("class"===t||"style"===t))return"";if(!0===e)return" "+(r?t:t+'="'+t+'"');var f=typeof e;return"object"!==f&&"function"!==f||"function"!=typeof e.toJSON||(e=e.toJSON()),"string"==typeof e||(e=JSON.stringify(e),n||-1===e.indexOf('"'))?(n&&(e=pug_escape(e))," "+t+'="'+e+'"'):" "+t+"='"+e.replace(/'/g,"&#39;")+"'"}
function pug_attrs(t,r){var a="";for(var s in t)if(pug_has_own_property.call(t,s)){var u=t[s];if("class"===s){u=pug_classes(u),a=pug_attr(s,u,!1,r)+a;continue}"style"===s&&(u=pug_style(u)),a+=pug_attr(s,u,!1,r)}return a}
function pug_classes(s,r){return Array.isArray(s)?pug_classes_array(s,r):s&&"object"==typeof s?pug_classes_object(s):s||""}
function pug_classes_array(r,a){for(var s,e="",u="",c=Array.isArray(a),g=0;g<r.length;g++)(s=pug_classes(r[g]))&&(c&&a[g]&&(s=pug_escape(s)),e=e+u+s,u=" ");return e}
function pug_classes_object(r){var a="",n="";for(var o in r)o&&r[o]&&pug_has_own_property.call(r,o)&&(a=a+n+o,n=" ");return a}
function pug_escape(e){var a=""+e,t=pug_match_html.exec(a);if(!t)return e;var r,c,n,s="";for(r=t.index,c=0;r<a.length;r++){switch(a.charCodeAt(r)){case 34:n="&quot;";break;case 38:n="&amp;";break;case 60:n="&lt;";break;case 62:n="&gt;";break;default:continue}c!==r&&(s+=a.substring(c,r)),c=r+1,s+=n}return c!==r?s+a.substring(c,r):s}
var pug_has_own_property=Object.prototype.hasOwnProperty;
var pug_match_html=/["&<>]/;
function pug_merge(e,r){if(1===arguments.length){for(var t=e[0],g=1;g<e.length;g++)t=pug_merge(t,e[g]);return t}for(var l in r)if("class"===l){var n=e[l]||[];e[l]=(Array.isArray(n)?n:[n]).concat(r[l]||[])}else if("style"===l){var n=pug_style(e[l]);n=n&&";"!==n[n.length-1]?n+";":n;var a=pug_style(r[l]);a=a&&";"!==a[a.length-1]?a+";":a,e[l]=n+a}else e[l]=r[l];return e}
function pug_style(r){if(!r)return"";if("object"==typeof r){var t="";for(var e in r)pug_has_own_property.call(r,e)&&(t=t+e+":"+r[e]+";");return t}return r+""}function template(locals) {var pug_html = "", pug_mixins = {}, pug_interp;;
    var locals_for_with = (locals || {});
    
    (function (Array, H, JSON, Object, TRI, UI, X, alternates, asseturl, b64img, base, blockLoader, bundleurl, c, cfg, cssLoader, debug, decache, defer, description, escape, favicon, footCols, footPartners, gaIds, hashfile, hex, images, jaMap, libLoader, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, nm, noindex, ogLng, ogLocale, page, pageUrl, posName, scriptLoader, secPath, section, sub, thumb, thumbnail, title, url, version, webapp) {
      pug_mixins["hexfig"] = pug_interp = function(lines, cls){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Csvg" + (pug_attr("class", pug_classes(["ic-fig",cls], [false,true]), false, true)+" viewBox=\"0 0 100 86\" role=\"img\" aria-hidden=\"true\"") + "\u003E";
// iterate [5, 4, 3, 2, 1, 0]
;(function(){
  var $$obj = [5, 4, 3, 2, 1, 0];
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var i = $$obj[pug_index0];
var y = (5 - i) * 15
if (lines[i] == "1") {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", y, true, true)+" width=\"100\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
else {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", y, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E\u003Crect" + (" x=\"57\""+pug_attr("y", y, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var i = $$obj[pug_index0];
var y = (5 - i) * 15
if (lines[i] == "1") {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", y, true, true)+" width=\"100\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
else {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", y, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E\u003Crect" + (" x=\"57\""+pug_attr("y", y, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fsvg\u003E";
};
pug_mixins["hexPage"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
var prev = H[(hex.n + 62) % 64], next = H[hex.n % 64];
var up = TRI[hex.upper], lo = TRI[hex.lower];
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini ic-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl(base), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t({en: "I Ching · 64 hexagrams", "zh-tw": "易經 · 六十四卦", ja: "易経 · 六十四卦"})) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-hero-head\"\u003E";
pug_mixins["hexfig"](hex.lines, "ic-fig-lg");
pug_html = pug_html + "\u003Cdiv class=\"ic-hero-text\"\u003E\u003Ch1\u003E";
if (lng == "en") {
pug_html = pug_html + "Hexagram " + (pug_escape(null == (pug_interp = hex.n) ? "" : pug_interp)) + ": " + (pug_escape(null == (pug_interp = X.pinyin) ? "" : pug_interp)) + " (" + (pug_escape(null == (pug_interp = X.title) ? "" : pug_interp)) + ")";
}
else
if (lng == "zh-tw") {
pug_html = pug_html + "第 " + (pug_escape(null == (pug_interp = hex.n) ? "" : pug_interp)) + " 卦 " + (pug_escape(null == (pug_interp = hex.full) ? "" : pug_interp)) + "（" + (pug_escape(null == (pug_interp = hex.name) ? "" : pug_interp)) + "卦）";
}
else {
pug_html = pug_html + "第" + (pug_escape(null == (pug_interp = hex.n) ? "" : pug_interp)) + "卦 " + (pug_escape(null == (pug_interp = jaName(hex.full)) ? "" : pug_interp)) + "（" + (pug_escape(null == (pug_interp = X.reading) ? "" : pug_interp)) + "）";
}
pug_html = pug_html + "\u003C\u002Fh1\u003E\u003Cdiv class=\"ic-hero-sub\"\u003E\u003Cspan class=\"ic-zh\"\u003E" + (pug_escape(null == (pug_interp = hex.name) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t({en: X.title, "zh-tw": X.title, ja: X.title})) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = X.summary) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-tri\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = up.s) ? "" : pug_interp)) + " " + (pug_escape(null == (pug_interp = t({en: "Upper:", "zh-tw": "上卦", ja: "上卦"})) ? "" : pug_interp)) + " " + (pug_escape(null == (pug_interp = t({en: up.en + " (" + up.py + ")", "zh-tw": hex.upper + "（" + up["zh-tw"] + "）", ja: jaName(hex.upper) + "（" + up.ja + "）"})) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = lo.s) ? "" : pug_interp)) + " " + (pug_escape(null == (pug_interp = t({en: "Lower:", "zh-tw": "下卦", ja: "下卦"})) ? "" : pug_interp)) + " " + (pug_escape(null == (pug_interp = t({en: lo.en + " (" + lo.py + ")", "zh-tw": hex.lower + "（" + lo["zh-tw"] + "）", ja: jaName(hex.lower) + "（" + lo.ja + "）"})) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-kw\"\u003E";
// iterate X.keywords
;(function(){
  var $$obj = X.keywords;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var k = $$obj[pug_index1];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = k) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var k = $$obj[pug_index1];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = k) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Ca" + (" class=\"btn btn-dark ic-hero-btn\""+pug_attr("href", lurl(base), true, true)) + "\u003E\u003Ci class=\"fa fa-circle-o\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t({en: "Cast your own hexagram", "zh-tw": "擲錢起卦", ja: "コインで占う"})) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info ic-info\"\u003E\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t({en: "The Judgment", "zh-tw": "卦辭", ja: "卦辞"})) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-orig\"\u003E" + (pug_escape(null == (pug_interp = hex.name) ? "" : pug_interp)) + "：" + (pug_escape(null == (pug_interp = hex.judgment) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
if (lng == "en") {
pug_html = pug_html + "\u003Cdiv class=\"ic-tr\"\u003E\u003Cspan class=\"ic-tag\"\u003ELegge\u003C\u002Fspan\u003E " + (pug_escape(null == (pug_interp = hex.legge.judgment) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
else
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Cdiv class=\"ic-tr\"\u003E\u003Cspan class=\"ic-tag\"\u003E白話\u003C\u002Fspan\u003E " + (pug_escape(null == (pug_interp = X.judgment_plain) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Cp\u003E" + (pug_escape(null == (pug_interp = X.judgment) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
pug_mixins["nbr"](1);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t({en: "The Image", "zh-tw": "大象", ja: "大象"})) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-orig\"\u003E" + (pug_escape(null == (pug_interp = t({en: "Xiang (The Image): ", "zh-tw": "象曰：", ja: "象に曰く："})) ? "" : pug_interp)) + (pug_escape(null == (pug_interp = hex.daxiang) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = X.image) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
pug_mixins["nbr"](1);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t({en: "The Six Lines", "zh-tw": "六爻爻辭", ja: "六爻の爻辞"})) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp class=\"ic-note\"\u003E" + (pug_escape(null == (pug_interp = t({en: "Lines are counted from the bottom up. “Nine” marks a solid (yang) line and “six” a broken (yin) line.", "zh-tw": "爻由下往上數，九代表陽爻，六代表陰爻。", ja: "爻は下から数えます。九は陽爻、六は陰爻を表します。"})) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
// iterate hex.yao
;(function(){
  var $$obj = hex.yao;
  if ('number' == typeof $$obj.length) {
      for (var i = 0, $$l = $$obj.length; i < $$l; i++) {
        var y = $$obj[i];
pug_html = pug_html + "\u003Cdiv" + (" class=\"ic-line\""+pug_attr("id", "line-" + (i + 1), true, true)) + "\u003E\u003Cdiv class=\"ic-line-head\"\u003E";
if (i < 6) {
pug_html = pug_html + "\u003Csvg class=\"ic-mini\" viewBox=\"0 0 100 86\" aria-hidden=\"true\"\u003E";
// iterate [5, 4, 3, 2, 1, 0]
;(function(){
  var $$obj = [5, 4, 3, 2, 1, 0];
  if ('number' == typeof $$obj.length) {
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var j = $$obj[pug_index3];
var yy = (5 - j) * 15
pug_html = pug_html + "\u003Cg" + (pug_attr("class", pug_classes([j == i ? "on" : ""], [true]), false, true)) + "\u003E";
if (hex.lines[j] == "1") {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"100\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
else {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E\u003Crect" + (" x=\"57\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
pug_html = pug_html + "\u003C\u002Fg\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index3 in $$obj) {
      $$l++;
      var j = $$obj[pug_index3];
var yy = (5 - j) * 15
pug_html = pug_html + "\u003Cg" + (pug_attr("class", pug_classes([j == i ? "on" : ""], [true]), false, true)) + "\u003E";
if (hex.lines[j] == "1") {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"100\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
else {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E\u003Crect" + (" x=\"57\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
pug_html = pug_html + "\u003C\u002Fg\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fsvg\u003E";
}
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = posName[lng][i]) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = y.split("：")[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-orig\"\u003E" + (pug_escape(null == (pug_interp = y) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
if (lng == "en") {
pug_html = pug_html + "\u003Cdiv class=\"ic-tr\"\u003E\u003Cspan class=\"ic-tag\"\u003ELegge\u003C\u002Fspan\u003E " + (pug_escape(null == (pug_interp = hex.legge.lines[i]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
else
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Cdiv class=\"ic-tr\"\u003E\u003Cspan class=\"ic-tag\"\u003E白話\u003C\u002Fspan\u003E " + (pug_escape(null == (pug_interp = X.lines_plain[i]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Cp\u003E" + (pug_escape(null == (pug_interp = X.lines[i]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cdiv class=\"ic-xx\"\u003E" + (pug_escape(null == (pug_interp = t({en: "Small image", "zh-tw": "小象", ja: "小象"})) ? "" : pug_interp)) + "：" + (pug_escape(null == (pug_interp = hex.xiaoxiang[i]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var i in $$obj) {
      $$l++;
      var y = $$obj[i];
pug_html = pug_html + "\u003Cdiv" + (" class=\"ic-line\""+pug_attr("id", "line-" + (i + 1), true, true)) + "\u003E\u003Cdiv class=\"ic-line-head\"\u003E";
if (i < 6) {
pug_html = pug_html + "\u003Csvg class=\"ic-mini\" viewBox=\"0 0 100 86\" aria-hidden=\"true\"\u003E";
// iterate [5, 4, 3, 2, 1, 0]
;(function(){
  var $$obj = [5, 4, 3, 2, 1, 0];
  if ('number' == typeof $$obj.length) {
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var j = $$obj[pug_index4];
var yy = (5 - j) * 15
pug_html = pug_html + "\u003Cg" + (pug_attr("class", pug_classes([j == i ? "on" : ""], [true]), false, true)) + "\u003E";
if (hex.lines[j] == "1") {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"100\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
else {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E\u003Crect" + (" x=\"57\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
pug_html = pug_html + "\u003C\u002Fg\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index4 in $$obj) {
      $$l++;
      var j = $$obj[pug_index4];
var yy = (5 - j) * 15
pug_html = pug_html + "\u003Cg" + (pug_attr("class", pug_classes([j == i ? "on" : ""], [true]), false, true)) + "\u003E";
if (hex.lines[j] == "1") {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"100\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
else {
pug_html = pug_html + "\u003Crect" + (" x=\"0\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E\u003Crect" + (" x=\"57\""+pug_attr("y", yy, true, true)+" width=\"43\" height=\"11\" rx=\"1.5\"") + "\u003E\u003C\u002Frect\u003E";
}
pug_html = pug_html + "\u003C\u002Fg\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fsvg\u003E";
}
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = posName[lng][i]) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = y.split("：")[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-orig\"\u003E" + (pug_escape(null == (pug_interp = y) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
if (lng == "en") {
pug_html = pug_html + "\u003Cdiv class=\"ic-tr\"\u003E\u003Cspan class=\"ic-tag\"\u003ELegge\u003C\u002Fspan\u003E " + (pug_escape(null == (pug_interp = hex.legge.lines[i]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
else
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Cdiv class=\"ic-tr\"\u003E\u003Cspan class=\"ic-tag\"\u003E白話\u003C\u002Fspan\u003E " + (pug_escape(null == (pug_interp = X.lines_plain[i]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Cp\u003E" + (pug_escape(null == (pug_interp = X.lines[i]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cdiv class=\"ic-xx\"\u003E" + (pug_escape(null == (pug_interp = t({en: "Small image", "zh-tw": "小象", ja: "小象"})) ? "" : pug_interp)) + "：" + (pug_escape(null == (pug_interp = hex.xiaoxiang[i]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_mixins["nbr"](1);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t({en: "Commentary on the Judgment (Tuan)", "zh-tw": "彖傳", ja: "彖伝"})) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-orig\"\u003E" + (pug_escape(null == (pug_interp = t({en: "", "zh-tw": "彖曰：", ja: "彖に曰く："})) ? "" : pug_interp)) + (pug_escape(null == (pug_interp = hex.tuan) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
if (lng == "en") {
pug_html = pug_html + "\u003Cp class=\"ic-note\"\u003EThe Tuan Zhuan is one of the “Ten Wings”, the early commentaries traditionally attributed to Confucius. It is shown here in the original Chinese.\u003C\u002Fp\u003E";
}
pug_mixins["nbr"](1);
pug_html = pug_html + "\u003Cdiv class=\"ic-pager\"\u003E\u003Ca" + (pug_attr("href", lurl(base + prev.key + "/"), true, true)) + "\u003E&larr; " + (pug_escape(null == (pug_interp = prev.n) ? "" : pug_interp)) + ". " + (pug_escape(null == (pug_interp = lng == "en" ? (prev.en.pinyin + " " + prev.en.title) : jaName(prev.full)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Ca" + (pug_attr("href", lurl(base), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t({en: "All 64 hexagrams", "zh-tw": "六十四卦", ja: "六十四卦一覧"})) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Ca" + (pug_attr("href", lurl(base + next.key + "/"), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = next.n) ? "" : pug_interp)) + ". " + (pug_escape(null == (pug_interp = lng == "en" ? (next.en.pinyin + " " + next.en.title) : jaName(next.full)) ? "" : pug_interp)) + " &rarr;\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E";
pug_mixins["nbr"](2);
pug_mixins["sources"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["castPage"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini ic-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t({en: "Fortune", "zh-tw": "占卜", ja: "占い"})) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = t({en: "I Ching Online: Coin Toss Reading", "zh-tw": "易經線上卜卦", ja: "易経占い（コイン占い）"})) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = t({en: "Think of your question, toss three coins six times and get your hexagram, its changing lines and exactly which text to read, with James Legge's translation and a plain reading.", "zh-tw": "心中默想要問的事，擲三枚錢六次，得出本卦、變爻與之卦，並依朱熹的規則告訴你該看哪一句，附原文、白話與解說。", ja: "占いたいことを思い浮かべて3枚のコインを6回投げると、本卦・変爻・之卦と、どの辞を読めばよいかを原文と解説付きでお伝えします。"})) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-cast\" id=\"ic-cast\"\u003E\u003Cinput" + (" class=\"form-control ic-q\""+" id=\"ic-q\" type=\"text\" maxlength=\"80\""+pug_attr("placeholder", t({en: "Your question (optional)", "zh-tw": "想問的事（可不填）", ja: "占いたいこと（任意）"}), true, true)+pug_attr("aria-label", UI.question, true, true)) + "\u003E\u003Cdiv class=\"ic-table\"\u003E\u003Cdiv class=\"ic-coins\"\u003E";
// iterate [0, 1, 2]
;(function(){
  var $$obj = [0, 1, 2];
  if ('number' == typeof $$obj.length) {
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var c = $$obj[pug_index5];
pug_html = pug_html + "\u003Cdiv class=\"ic-coin\"\u003E\u003Cdiv class=\"ic-coin-in\"\u003E\u003Cdiv class=\"ic-face ic-front\"\u003E\u003Csvg viewBox=\"0 0 100 100\" aria-hidden=\"true\"\u003E\u003Ccircle class=\"ic-c-body\" cx=\"50\" cy=\"50\" r=\"48\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle class=\"ic-c-rim\" cx=\"50\" cy=\"50\" r=\"41\"\u003E\u003C\u002Fcircle\u003E\u003Crect class=\"ic-c-hole-rim\" x=\"38\" y=\"38\" width=\"24\" height=\"24\"\u003E\u003C\u002Frect\u003E\u003Crect class=\"ic-c-hole\" x=\"41\" y=\"41\" width=\"18\" height=\"18\"\u003E\u003C\u002Frect\u003E\u003Ctext class=\"ic-c-t\" x=\"50\" y=\"24\"\u003E開\u003C\u002Ftext\u003E\u003Ctext class=\"ic-c-t\" x=\"50\" y=\"76\"\u003E元\u003C\u002Ftext\u003E\u003Ctext class=\"ic-c-t\" x=\"76\" y=\"50\"\u003E通\u003C\u002Ftext\u003E\u003Ctext class=\"ic-c-t\" x=\"24\" y=\"50\"\u003E寶\u003C\u002Ftext\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-face ic-back\"\u003E\u003Csvg viewBox=\"0 0 100 100\" aria-hidden=\"true\"\u003E\u003Ccircle class=\"ic-c-body\" cx=\"50\" cy=\"50\" r=\"48\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle class=\"ic-c-rim\" cx=\"50\" cy=\"50\" r=\"41\"\u003E\u003C\u002Fcircle\u003E\u003Crect class=\"ic-c-hole-rim\" x=\"38\" y=\"38\" width=\"24\" height=\"24\"\u003E\u003C\u002Frect\u003E\u003Crect class=\"ic-c-hole\" x=\"41\" y=\"41\" width=\"18\" height=\"18\"\u003E\u003C\u002Frect\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var c = $$obj[pug_index5];
pug_html = pug_html + "\u003Cdiv class=\"ic-coin\"\u003E\u003Cdiv class=\"ic-coin-in\"\u003E\u003Cdiv class=\"ic-face ic-front\"\u003E\u003Csvg viewBox=\"0 0 100 100\" aria-hidden=\"true\"\u003E\u003Ccircle class=\"ic-c-body\" cx=\"50\" cy=\"50\" r=\"48\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle class=\"ic-c-rim\" cx=\"50\" cy=\"50\" r=\"41\"\u003E\u003C\u002Fcircle\u003E\u003Crect class=\"ic-c-hole-rim\" x=\"38\" y=\"38\" width=\"24\" height=\"24\"\u003E\u003C\u002Frect\u003E\u003Crect class=\"ic-c-hole\" x=\"41\" y=\"41\" width=\"18\" height=\"18\"\u003E\u003C\u002Frect\u003E\u003Ctext class=\"ic-c-t\" x=\"50\" y=\"24\"\u003E開\u003C\u002Ftext\u003E\u003Ctext class=\"ic-c-t\" x=\"50\" y=\"76\"\u003E元\u003C\u002Ftext\u003E\u003Ctext class=\"ic-c-t\" x=\"76\" y=\"50\"\u003E通\u003C\u002Ftext\u003E\u003Ctext class=\"ic-c-t\" x=\"24\" y=\"50\"\u003E寶\u003C\u002Ftext\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-face ic-back\"\u003E\u003Csvg viewBox=\"0 0 100 100\" aria-hidden=\"true\"\u003E\u003Ccircle class=\"ic-c-body\" cx=\"50\" cy=\"50\" r=\"48\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle class=\"ic-c-rim\" cx=\"50\" cy=\"50\" r=\"41\"\u003E\u003C\u002Fcircle\u003E\u003Crect class=\"ic-c-hole-rim\" x=\"38\" y=\"38\" width=\"24\" height=\"24\"\u003E\u003C\u002Frect\u003E\u003Crect class=\"ic-c-hole\" x=\"41\" y=\"41\" width=\"18\" height=\"18\"\u003E\u003C\u002Frect\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-tally\" id=\"ic-tally\"\u003E&nbsp;\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-build\" id=\"ic-build\"\u003E";
// iterate [5, 4, 3, 2, 1, 0]
;(function(){
  var $$obj = [5, 4, 3, 2, 1, 0];
  if ('number' == typeof $$obj.length) {
      for (var pug_index6 = 0, $$l = $$obj.length; pug_index6 < $$l; pug_index6++) {
        var i = $$obj[pug_index6];
pug_html = pug_html + "\u003Cdiv" + (" class=\"ic-row\""+pug_attr("data-i", i, true, true)) + "\u003E\u003Cspan class=\"ic-row-pos\"\u003E" + (pug_escape(null == (pug_interp = UI.posLabel[i]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan class=\"ic-row-line\"\u003E\u003C\u002Fspan\u003E\u003Cspan class=\"ic-row-val\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index6 in $$obj) {
      $$l++;
      var i = $$obj[pug_index6];
pug_html = pug_html + "\u003Cdiv" + (" class=\"ic-row\""+pug_attr("data-i", i, true, true)) + "\u003E\u003Cspan class=\"ic-row-pos\"\u003E" + (pug_escape(null == (pug_interp = UI.posLabel[i]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan class=\"ic-row-line\"\u003E\u003C\u002Fspan\u003E\u003Cspan class=\"ic-row-val\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-btns\"\u003E\u003Cdiv class=\"btn btn-dark btn-lg\" id=\"ic-toss\"\u003E" + (pug_escape(null == (pug_interp = UI.tossN.replace("{n}", 1)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" id=\"ic-all\"\u003E" + (pug_escape(null == (pug_interp = UI.tossAll) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-link text-muted\" id=\"ic-reset\" style=\"display:none\"\u003E" + (pug_escape(null == (pug_interp = UI.reset) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-manual\"\u003E\u003Cdetails\u003E\u003Csummary\u003E" + (pug_escape(null == (pug_interp = t({en: "Tossed real coins? Enter your lines", "zh-tw": "自己擲了錢幣？直接輸入結果", ja: "自分でコインを投げた場合はこちらから入力"})) ? "" : pug_interp)) + "\u003C\u002Fsummary\u003E\u003Cdiv class=\"ic-manual-btns\"\u003E";
// iterate [6, 7, 8, 9]
;(function(){
  var $$obj = [6, 7, 8, 9];
  if ('number' == typeof $$obj.length) {
      for (var pug_index7 = 0, $$l = $$obj.length; pug_index7 < $$l; pug_index7++) {
        var v = $$obj[pug_index7];
pug_html = pug_html + "\u003Cdiv" + (" class=\"btn btn-sm btn-outline-dark\""+pug_attr("data-v", v, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = v) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = UI.names[v]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index7 in $$obj) {
      $$l++;
      var v = $$obj[pug_index7];
pug_html = pug_html + "\u003Cdiv" + (" class=\"btn btn-sm btn-outline-dark\""+pug_attr("data-v", v, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = v) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = UI.names[v]) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdetails\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-result\" id=\"ic-result\" style=\"display:none\" aria-live=\"polite\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info ic-info\"\u003E\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t({en: "The 64 Hexagrams", "zh-tw": "六十四卦", ja: "六十四卦の一覧"})) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ic-grid\"\u003E";
// iterate H
;(function(){
  var $$obj = H;
  if ('number' == typeof $$obj.length) {
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var h = $$obj[pug_index8];
var x = h[lng] || h.en
pug_html = pug_html + "\u003Ca" + (" class=\"ic-card\""+pug_attr("href", lurl(base + h.key + "/"), true, true)) + "\u003E";
pug_mixins["hexfig"](h.lines);
pug_html = pug_html + "\u003Cspan class=\"ic-card-n\"\u003E" + (pug_escape(null == (pug_interp = h.n) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = lng == "en" ? x.pinyin : jaName(h.full)) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cspan class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = lng == "en" ? x.title : (lng == "ja" ? x.reading : x.title)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var h = $$obj[pug_index8];
var x = h[lng] || h.en
pug_html = pug_html + "\u003Ca" + (" class=\"ic-card\""+pug_attr("href", lurl(base + h.key + "/"), true, true)) + "\u003E";
pug_mixins["hexfig"](h.lines);
pug_html = pug_html + "\u003Cspan class=\"ic-card-n\"\u003E" + (pug_escape(null == (pug_interp = h.n) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = lng == "en" ? x.pinyin : jaName(h.full)) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cspan class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = lng == "en" ? x.title : (lng == "ja" ? x.reading : x.title)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
pug_mixins["nbr"](2);
pug_mixins["castSeo"]();
pug_mixins["nbr"](2);
pug_mixins["sources"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["sources"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv class=\"ic-sources\"\u003E";
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Ch2\u003E資料來源\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E《周易》經文與彖傳、象傳取自維基文庫（zh.wikisource.org）的《周易》，屬公有領域，我們已核對整理。英文譯文為 James Legge 1882 年的譯本（The Sacred Books of the East 第 16 冊 The Yî King，公有領域），第 1 到 32 卦取自英文維基文庫的校對本，第 33 到 64 卦依 Internet Archive 的原書掃描重新校對。白話翻譯與解說為本站撰寫，參考王弼、孔穎達、程頤《伊川易傳》、朱熹《周易本義》等古注的意思。\u003C\u002Fp\u003E\u003Cp\u003E本頁內容僅供參考與娛樂，不構成任何醫療、法律、財務或人生決定的建議。\u003C\u002Fp\u003E";
}
else
if (lng == "ja") {
pug_html = pug_html + "\u003Ch2\u003E出典\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E『周易』の経文・彖伝・象伝はウィキソース（zh.wikisource.org）の『周易』（パブリックドメイン）を校正して使用しています。英訳はジェームズ・レッグ（James Legge）による1882年の翻訳（The Sacred Books of the East 第16巻 The Yî King、パブリックドメイン）です。日本語の解説は王弼・孔穎達・程頤『伊川易伝』・朱熹『周易本義』などの古注をふまえて、当サイトが独自に書き下ろしたものです。\u003C\u002Fp\u003E\u003Cp\u003Eこのページの内容は参考・娯楽を目的としたもので、医療・法律・金銭などの判断の根拠にはなりません。\u003C\u002Fp\u003E";
}
else {
pug_html = pug_html + "\u003Ch2\u003ESources\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EThe Chinese text of the Zhouyi with the Tuan and Xiang commentaries comes from the public-domain edition on Chinese Wikisource (zh.wikisource.org), checked and cleaned up by us. The English translation is James Legge's \u003Ci\u003EThe Yî King\u003C\u002Fi\u003E (Sacred Books of the East, vol. 16, 1882), which is in the public domain: hexagrams 1–32 from the proofread English Wikisource edition, hexagrams 33–64 corrected by us from the scanned book on the Internet Archive. The plain-English readings are our own, based on the classical commentaries of Wang Bi, Cheng Yi and Zhu Xi.\u003C\u002Fp\u003E\u003Cp\u003EThis page is for reflection and entertainment only. It is not medical, legal, financial or any other professional advice.\u003C\u002Fp\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
};
pug_mixins["castSeo"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
var faq = {
  en: [
    ["Is this I Ching reading free?", "Yes. Casting, the full text of all 64 hexagrams, copying and saving the image are free and need no sign-up."],
    ["Are the coin tosses really random?", "Each coin uses your browser's cryptographic random number generator, so every toss is an independent 50/50, just like a real coin. The odds of 6, 7, 8 and 9 come out as 1/8, 3/8, 3/8 and 1/8."],
    ["Which side of the coin is yin and which is yang?", "We count the inscribed side as 2 and the plain side as 3, following the old Chinese “Huozhulin” method. Some modern books swap them. The probabilities are identical either way, so either convention gives the same kind of reading."],
    ["What is the relating hexagram?", "Old yin (6) and old yang (9) lines are “changing”: they turn into their opposite. Flip them and you get the relating hexagram (zhi gua), which is usually read as where the situation is going."],
    ["Can I use my own coins?", "Yes. Toss three real coins six times, then open “Tossed real coins?” and enter each line from the bottom up. The page works out the hexagrams and the text to read."],
    ["Should I take the answer literally?", "No. The I Ching is best used as a mirror for thinking about a situation. Treat the reading as a prompt for reflection, not as a prediction or as advice for important decisions."]
  ],
  "zh-tw": [
    ["線上卜卦要錢嗎？", "完全免費，起卦、六十四卦全文、複製與存圖都不需要註冊。"],
    ["線上擲錢是真的隨機嗎？", "每枚錢都用瀏覽器的密碼學亂數產生，正反面各一半機率，和真的錢幣一樣。得到 6、7、8、9 的機率分別是 1/8、3/8、3/8、1/8。"],
    ["錢幣哪一面是陰、哪一面是陽？", "本站依《火珠林》的傳統，有字的一面算 2，背面算 3：三個背是老陽（9），三個字是老陰（6）。也有書反過來算，但機率完全相同，不影響占法。"],
    ["什麼是之卦？", "老陰（6）與老陽（9）是會變的爻，陰變陽、陽變陰後得到的卦就是之卦（變卦），一般看作事情發展的方向。"],
    ["可以用自己的錢幣擲嗎？", "可以。用三枚真的錢幣擲六次，打開「自己擲了錢幣？」由下往上輸入每一爻，本站會算出本卦、之卦與該看的爻辭。"],
    ["卜出來的結果要當真嗎？", "易經適合用來整理思緒、換個角度看事情。請把結果當作參考與反思的提示，不要當作預言或重大決定的依據。"]
  ],
  ja: [
    ["この易経占いは無料ですか？", "はい。卦を立てる、64卦の全文を読む、結果のコピーや画像保存まで、すべて無料で登録も不要です。"],
    ["コインは本当にランダムですか？", "ブラウザの暗号用乱数で1枚ずつ表裏を決めるので、本物のコインと同じく毎回1/2の確率です。6・7・8・9が出る確率はそれぞれ1/8・3/8・3/8・1/8になります。"],
    ["コインのどちらが陰でどちらが陽ですか？", "当サイトでは中国の伝統的な『火珠林』の方法に従い、字のある面を2、字のない面を3と数えます。逆に数える本もありますが、確率は同じなので占いの結果に違いはありません。"],
    ["之卦とは何ですか？", "老陰（6）と老陽（9）は「変わる爻」で、陰陽を反転させてできる卦が之卦（変卦）です。物事の行き先を表すと読まれます。"],
    ["自分のコインで占えますか？", "できます。本物のコイン3枚を6回投げ、「自分でコインを投げた場合」を開いて下の爻から順に入力してください。"],
    ["結果をそのまま信じてよいですか？", "易経は状況を見つめ直すための鏡として使うのがおすすめです。予言や重要な決断の根拠ではなく、考えるヒントとして受け取ってください。"]
  ]
}[lng];
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Ch2\u003E什麼是易經？\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E《易經》（《周易》）是中國最古老的經典之一，以陰（⚋）陽（⚊）兩種爻組成八卦，兩兩相重成為六十四卦。每卦有卦辭說明整體，六爻各有爻辭說明變化的階段，後人又加上彖傳、象傳等「十翼」解釋。幾千年來，人們用它來占問，也用它來思考進退與處世。\u003C\u002Fp\u003E\u003Ch2\u003E三枚錢幣起卦法\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E靜下心來，把想問的事想清楚，問題越具體越好。\u003C\u002Fli\u003E\u003Cli\u003E拿三枚錢幣一起擲：有字的一面算 2，背面算 3，三枚加起來會是 6、7、8 或 9。\u003C\u002Fli\u003E\u003Cli\u003E6 是老陰（陰爻，會變）、7 是少陽（陽爻）、8 是少陰（陰爻）、9 是老陽（陽爻，會變）。\u003C\u002Fli\u003E\u003Cli\u003E共擲六次，由下往上畫出六爻，就得到「本卦」。\u003C\u002Fli\u003E\u003Cli\u003E把老陰、老陽變成相反的爻，得到「之卦」。沒有變爻就沒有之卦。\u003C\u002Fli\u003E\u003C\u002Fol\u003E\u003Ch2\u003E該看哪一句？朱熹的變爻規則\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E變爻的數量不同，要看的文字也不同。本站依南宋朱熹《易學啟蒙·考變占》的規則：\u003C\u002Fp\u003E\u003Cul\u003E";
// iterate UI.rule
;(function(){
  var $$obj = UI.rule;
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var r = $$obj[pug_index9];
pug_html = pug_html + "\u003Cli\u003E" + (pug_escape(null == (pug_interp = r) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var r = $$obj[pug_index9];
pug_html = pug_html + "\u003Cli\u003E" + (pug_escape(null == (pug_interp = r) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E\u003Cp class=\"ic-note\"\u003E原文：「凡卦六爻皆不變，則占本卦彖辭……一爻變，則以本卦變爻辭占；二爻變，則以本卦二變爻辭占，仍以上爻為主；三爻變，則占本卦及之卦之彖辭，而以本卦為貞，之卦為悔……四爻變，則以之卦二不變爻占，仍以下爻為主；五爻變，則以之卦不變爻占；六爻變，則乾坤占二用，餘卦占之卦彖辭。」\u003C\u002Fp\u003E";
}
else
if (lng == "ja") {
pug_html = pug_html + "\u003Ch2\u003E易経とは\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E『易経』（『周易』）は中国最古の古典のひとつで、陰（⚋）と陽（⚊）の爻を3本重ねた八卦を、さらに2つ重ねた六十四卦で物事の移り変わりを表します。各卦には全体を説く卦辞と、6本の爻それぞれの段階を説く爻辞があり、のちに彖伝・象伝などの「十翼」が加えられました。占いとしてだけでなく、身の処し方を考える書としても読まれてきました。\u003C\u002Fp\u003E\u003Ch2\u003E3枚のコインで卦を立てる方法\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E心を落ち着けて、占いたいことをはっきり決めます。具体的な問いほど読みやすくなります。\u003C\u002Fli\u003E\u003Cli\u003Eコイン3枚を同時に投げます。字のある面を2、ない面を3として合計します（6・7・8・9のいずれか）。\u003C\u002Fli\u003E\u003Cli\u003E6は老陰（陰爻・変わる）、7は少陽（陽爻）、8は少陰（陰爻）、9は老陽（陽爻・変わる）です。\u003C\u002Fli\u003E\u003Cli\u003Eこれを6回繰り返し、下から順に爻を重ねると「本卦」ができます。\u003C\u002Fli\u003E\u003Cli\u003E老陰・老陽を反転させると「之卦」ができます。変爻がなければ之卦はありません。\u003C\u002Fli\u003E\u003C\u002Fol\u003E\u003Ch2\u003Eどの辞を読むか（朱熹の変爻の規則）\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E変爻の数によって読む辞が変わります。当サイトでは南宋の朱熹『易学啓蒙』考変占の規則に従っています。\u003C\u002Fp\u003E\u003Cul\u003E";
// iterate UI.rule
;(function(){
  var $$obj = UI.rule;
  if ('number' == typeof $$obj.length) {
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var r = $$obj[pug_index10];
pug_html = pug_html + "\u003Cli\u003E" + (pug_escape(null == (pug_interp = r) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index10 in $$obj) {
      $$l++;
      var r = $$obj[pug_index10];
pug_html = pug_html + "\u003Cli\u003E" + (pug_escape(null == (pug_interp = r) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E";
}
else {
pug_html = pug_html + "\u003Ch2\u003EWhat Is the I Ching?\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EThe I Ching (Yijing, the “Book of Changes”) is one of the oldest Chinese classics. Its 64 hexagrams are made of six lines, each either solid (yang ⚊) or broken (yin ⚋). Every hexagram has a judgment about the situation as a whole and a statement for each of its six lines, read as stages of change. Later commentaries, the “Ten Wings”, were added around them. For more than two thousand years people have used it both for divination and as a book of practical wisdom.\u003C\u002Fp\u003E\u003Ch2\u003EHow the Three-Coin Method Works\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003ESettle your mind and frame your question. Specific, open questions (“What should I keep in mind about…?”) work best.\u003C\u002Fli\u003E\u003Cli\u003EToss three coins together. The inscribed side counts 2 and the plain side counts 3, so the total is 6, 7, 8 or 9.\u003C\u002Fli\u003E\u003Cli\u003E6 is old yin (a broken line that changes), 7 young yang (solid), 8 young yin (broken), 9 old yang (a solid line that changes).\u003C\u002Fli\u003E\u003Cli\u003EToss six times and build the hexagram from the bottom up. This is your primary hexagram.\u003C\u002Fli\u003E\u003Cli\u003ETurn every changing line into its opposite to get the relating hexagram. With no changing lines there is no relating hexagram.\u003C\u002Fli\u003E\u003C\u002Fol\u003E\u003Ch2\u003EWhich Text Should You Read?\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EHow many lines change decides what you read. This page follows the rules of the Song-dynasty scholar Zhu Xi in his \u003Ci\u003EYixue Qimeng\u003C\u002Fi\u003E (1186), section “Kao Bian Zhan”:\u003C\u002Fp\u003E\u003Cul\u003E";
// iterate UI.rule
;(function(){
  var $$obj = UI.rule;
  if ('number' == typeof $$obj.length) {
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var r = $$obj[pug_index11];
pug_html = pug_html + "\u003Cli\u003E" + (pug_escape(null == (pug_interp = r) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var r = $$obj[pug_index11];
pug_html = pug_html + "\u003Cli\u003E" + (pug_escape(null == (pug_interp = r) ? "" : pug_interp)) + "\u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E";
}
pug_html = pug_html + "\u003Ch2\u003EFAQ\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate faq
;(function(){
  var $$obj = faq;
  if ('number' == typeof $$obj.length) {
      for (var pug_index12 = 0, $$l = $$obj.length; pug_index12 < $$l; pug_index12++) {
        var q = $$obj[pug_index12];
pug_html = pug_html + "\u003Ch3 class=\"ic-faq-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index12 in $$obj) {
      $$l++;
      var q = $$obj[pug_index12];
pug_html = pug_html + "\u003Ch3 class=\"ic-faq-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cscript type=\"application\u002Fld+json\"\u003E" + (null == (pug_interp = JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(function(q) { return {"@type": "Question", name: q[0], acceptedAnswer: {"@type": "Answer", text: q[1]}}; })}).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E";
};
pug_html = pug_html + "\u003C!DOCTYPE html\u003E";
if(!libLoader) {
  libLoader = {
    js: {url: {}},
    css: {url: {}},
    root: function(r) { libLoader._r = r; },
    _r: "/assets/lib",
    _v: "",
    version: function(v) { libLoader._v = (v ? "?v=" + v : ""); }
  }
  if(version) { libLoader.version(version); }
}

pug_mixins["script"] = pug_interp = function(os,cfg){
var block = (this && this.block), attributes = (this && this.attributes) || {};
var str = '', urls = [];
if(!Array.isArray(os)) { os = [os]; }
// iterate os
;(function(){
  var $$obj = os;
  if ('number' == typeof $$obj.length) {
      for (var pug_index13 = 0, $$l = $$obj.length; pug_index13 < $$l; pug_index13++) {
        var o = $$obj[pug_index13];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.js"); }
if (!libLoader.js.url[url]) {
libLoader.js.url[url] = true;
defer = (typeof(c.defer) == "undefined" ? true : !!c.defer);
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url, true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
var hurl = (typeof(asseturl) == "function") ? asseturl(url, locals.filename) : url;
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", hurl + (hurl == url ? libLoader._v : ""), true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
}
      }
  } else {
    var $$l = 0;
    for (var pug_index13 in $$obj) {
      $$l++;
      var o = $$obj[pug_index13];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.js"); }
if (!libLoader.js.url[url]) {
libLoader.js.url[url] = true;
defer = (typeof(c.defer) == "undefined" ? true : !!c.defer);
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url, true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
var hurl = (typeof(asseturl) == "function") ? asseturl(url, locals.filename) : url;
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", hurl + (hurl == url ? libLoader._v : ""), true, true)+pug_attr("defer", defer, true, true)+pug_attr("async", !!c.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
}
    }
  }
}).call(this);

if (cfg && cfg.pack) {
var name = md5(str);
var min = (typeof(cfg.min) == "undefined" || cfg.min);
hashfile({type: "js", name: name, files: urls, src: locals.filename});
// content-addressed url when the bundle has been built. it needs no `_v`: the
// filename already changes with the content. before the first build there is no
// entry yet, so fall back to the plain name ( which does need `_v` ).
var fn = (typeof(bundleurl) == "function") ? bundleurl({type: "js", name: name, min: min, src: locals.filename}) : null;
if(!fn) { fn = "/assets/bundle/" + name + (min ? ".min" : "") + ".js" + libLoader._v; }
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", fn, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
};
pug_mixins["css"] = pug_interp = function(os,cfg){
var block = (this && this.block), attributes = (this && this.attributes) || {};
var str = '', urls = [];
if(!Array.isArray(os)) { os = [os]; }
// iterate os
;(function(){
  var $$obj = os;
  if ('number' == typeof $$obj.length) {
      for (var pug_index14 = 0, $$l = $$obj.length; pug_index14 < $$l; pug_index14++) {
        var o = $$obj[pug_index14];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.css"); }
if (!libLoader.css.url[url]) {
libLoader.css.url[url] = true;
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", url, true, true)) + "\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
var hurl = (typeof(asseturl) == "function") ? asseturl(url, locals.filename) : url;
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", hurl + (hurl == url ? libLoader._v : ""), true, true)) + "\u003E";
}
}
      }
  } else {
    var $$l = 0;
    for (var pug_index14 in $$obj) {
      $$l++;
      var o = $$obj[pug_index14];
c = o;
if(typeof(o) == "string") { url = o; c = cfg || {};}
else if(o.url) { url = o.url; }
else { url = libLoader._r + "/" + o.name + "/" + (o.version || 'main') + "/" + (o.path || "index.min.css"); }
if (!libLoader.css.url[url]) {
libLoader.css.url[url] = true;
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", url, true, true)) + "\u003E";
}
else
if (cfg && cfg.pack) {
str = str + ';' + url;
urls.push(url);
}
else {
var hurl = (typeof(asseturl) == "function") ? asseturl(url, locals.filename) : url;
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", hurl + (hurl == url ? libLoader._v : ""), true, true)) + "\u003E";
}
}
    }
  }
}).call(this);

if (cfg && cfg.pack) {
var name = md5(str);
var min = (typeof(cfg.min) == "undefined" || cfg.min);
hashfile({type: "css", name: name, files: urls, src: locals.filename});
var fn = (typeof(bundleurl) == "function") ? bundleurl({type: "css", name: name, min: min, src: locals.filename}) : null;
if(!fn) { fn = "/assets/bundle/" + name + (min ? ".min" : "") + ".css" + libLoader._v; }
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", fn, true, true)) + "\u003E";
}
};
var debug = false
var thumbnail = "https://maketext.io/assets/img/thumbnail.png"
var thumb = {type: "image/png", width: "1200", height: "630"}
var images = null
var favicon = "/assets/img/favicon.png"
var title = "Text PNG/SVG Generator - Cool Text & Font PNG Maker, 90+ Effects · maketext.io"
var description = "Free text PNG generator: type your words, pick one of 90+ cool text effects and 800+ fonts, and download a transparent PNG, SVG or GIF in seconds. No sign-up needed."
var url = "https://maketext.io/"
var noindex = false
var webapp = null
var nav = true
var lng = locals.lng || "en"
var lngTag = {en: "en", "zh-tw": "zh-Hant-TW", ja: "ja", ko: "ko", th: "th"}
var lngName = {en: "English", "zh-tw": "繁體中文", ja: "日本語", ko: "한국어", th: "ไทย"}
var lngShort = {en: "EN", "zh-tw": "繁中", ja: "日本語", ko: "한국어", th: "ไทย"}
var ogLocale = {en: "en_US", "zh-tw": "zh_TW", ja: "ja_JP", ko: "ko_KR", th: "th_TH"}
function t(o) { return o == null ? "" : typeof o == "string" ? o : (o[lng] || o.en || ""); }
function lurl(u, l) { l = l || lng; return (l == "en" ? "" : "/" + l) + u; }
var alternates = null
if (locals.section && locals.page) {
var secPath = "/" + section + "/" + (page.key == "index" ? "" : page.key + "/") + (locals.sub ? sub + "/" : "");
url = "https://maketext.io" + lurl(secPath);
if (page.title) { title = t(page.title); }
if (page.desc) { description = t(page.desc); }
alternates = ["en"].concat(page.langs || []).map(function(l) { return {lng: l, href: "https://maketext.io" + lurl(secPath, l)}; });
//- 分享圖 ( tool/maketext/build-og.ls ), 每種語言一張; 塔羅各牌另有一張, 其它子頁用所屬頁面的
var ogLng = lng == "en" || (page.langs || []).indexOf(lng) >= 0 ? lng : "en";
thumbnail = "https://maketext.io/assets/og/" + section + "/" + (locals.sub && page.key == "tarot" ? "tarot/" + sub : page.key) + "." + ogLng + ".jpg";
thumb = {type: "image/jpeg", width: "1200", height: "630"};
}
pug_html = pug_html + "\u003Chtml" + (pug_attr("lang", lngTag[lng] || "en", true, true)) + "\u003E";
if (!(libLoader || scriptLoader)) {
if(!scriptLoader) { scriptLoader = {url: {}, config: {}}; }
if(!decache) { decache = (version? "?v=" + version : ""); }
pug_mixins["script"] = pug_interp = function(url,config){
var block = (this && this.block), attributes = (this && this.attributes) || {};
scriptLoader.config = (config ? config : {});
if (!scriptLoader.url[url]) {
scriptLoader.url[url] = true;
if (/^https?:\/\/./.exec(url)) {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url, true, true)+pug_attr("defer", !!scriptLoader.config.defer, true, true)+pug_attr("async", !!scriptLoader.config.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
else {
pug_html = pug_html + "\u003Cscript" + (" type=\"text\u002Fjavascript\""+pug_attr("src", url + decache, true, true)+pug_attr("defer", !!scriptLoader.config.defer, true, true)+pug_attr("async", !!scriptLoader.config.async, true, true)) + "\u003E\u003C\u002Fscript\u003E";
}
}
};
if(!cssLoader) { cssLoader = {url: {}}; }
pug_mixins["css"] = pug_interp = function(url,config){
var block = (this && this.block), attributes = (this && this.attributes) || {};
cssLoader.config = (config ? config : {});
if (!cssLoader.url[url]) {
cssLoader.url[url] = true;
pug_html = pug_html + "\u003Clink" + (" rel=\"stylesheet\" type=\"text\u002Fcss\""+pug_attr("href", url + decache, true, true)) + "\u003E";
}
};
if(!blockLoader) { blockLoader = {name: {}, config: {}}; }







}
var escjson = function(obj) { return 'JSON.parse(unescape("' + escape(JSON.stringify(obj)) + '"))'; };
var eschtml = (function() { var MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&#34;', "'": '&#39;' }; var repl = function(c) { return MAP[c]; }; return function(s) { return s.replace(/[&<>'"]/g, repl); }; })();
function ellipsis(str, len) {
  return ((str || '').substring(0, len || 200) + (((str || '').length > (len || 200)) ? '...' : ''));
}

pug_mixins["nbr"] = pug_interp = function(count){
var block = (this && this.block), attributes = (this && this.attributes) || {};
for (var i = 0; i < count; i++)
{
pug_html = pug_html + "\u003Cbr\u003E";
}
};






var b64img = {};
b64img.px1 = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEAAAAALAAAAAABAAEAAAIA"
var loremtext = {
  zh: "料何緊許團人受間口語日是藝一選去，得系目、再驗現表爸示片球法中轉國想我樹我，色生早都沒方上情精一廣發！能生運想毒一生人一身德接地，說張在未安人、否臺重壓車亞是我！終力邊技的大因全見起？切問去火極性現中府會行多他千時，來管表前理不開走於展長因，現多上我，工行他眼。總務離子方區面人話同下，這國當非視後得父能民觀基作影輕印度民雖主他是一，星月死較以太就而開後現：國這作有，他你地象的則，引管戰照十都是與行求證來亞電上地言裡先保。大去形上樹。計太風何不先歡的送但假河線己綠？計像因在……初人快政爭連合多考超的得麼此是間不跟代光離制不主政重造的想高據的意臺月飛可成可有時情乎為灣臺我養家小，叫轉於可！錢因其他節，物如盡男府我西上事是似個過孩而過要海？更神施一關王野久沒玩動一趣庭顧倒足要集我民雲能信爸合以物頭容戰度系士我多學一、區作一，過業手：大不結獨星科表小黨上千法值之兒聲價女去大著把己。",
  en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
};























pug_mixins["x-icon"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Csvg class=\"mt-x-icon\" viewBox=\"0 0 24 24\" width=\"0.9em\" height=\"0.9em\"\u003E\u003Cpath fill=\"currentColor\" d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fsvg\u003E";
};
var H = page.hexagrams || [];
var hex = sub ? H.filter(function(h) { return h.key == sub; })[0] : null;
var X = hex ? (hex[lng] || hex.en) : null;
//- 日文的卦名用新字體 ( 例: 澤 → 沢, 觀 → 観 )
var jaMap = {"澤": "沢", "隨": "随", "觀": "観", "剝": "剥", "壯": "壮", "晉": "晋", "歸": "帰", "豐": "豊", "濟": "済", "畜": "畜"};
function jaName(s) { return lng == "ja" ? s.replace(/[澤隨觀剝壯晉歸豐濟]/g, function(c) { return jaMap[c]; }) : s; }
//- 八卦: 符號, 拼音, 各語言的象
var TRI = {
  "乾": {s: "☰", py: "Qián", en: "Heaven", "zh-tw": "天", ja: "天"},
  "兌": {s: "☱", py: "Duì", en: "Lake", "zh-tw": "澤", ja: "沢"},
  "離": {s: "☲", py: "Lí", en: "Fire", "zh-tw": "火", ja: "火"},
  "震": {s: "☳", py: "Zhèn", en: "Thunder", "zh-tw": "雷", ja: "雷"},
  "巽": {s: "☴", py: "Xùn", en: "Wind", "zh-tw": "風", ja: "風"},
  "坎": {s: "☵", py: "Kǎn", en: "Water", "zh-tw": "水", ja: "水"},
  "艮": {s: "☶", py: "Gèn", en: "Mountain", "zh-tw": "山", ja: "山"},
  "坤": {s: "☷", py: "Kūn", en: "Earth", "zh-tw": "地", ja: "地"}
};
//- 爻位的名稱
var posName = {en: ["Line 1 (bottom)", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6 (top)", "All lines changing"], "zh-tw": ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻", "六爻皆變"], ja: ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻", "全爻変"]};
var base = "/fortune/i-ching/";
if (hex) {
  var nm = jaName(hex.full);
  title = t({
    en: "Hexagram " + hex.n + " " + X.pinyin + " (" + X.title + ") - I Ching Meaning & Lines · maketext.io",
    "zh-tw": "易經第" + hex.n + "卦 " + hex.full + "（" + hex.name + "卦）卦辭爻辭白話解說 · maketext.io",
    ja: "易経 第" + hex.n + "卦 " + nm + "（" + X.reading + "）の意味と爻辞の解説 · maketext.io"
  });
  description = t({
    en: "I Ching hexagram " + hex.n + ", " + X.pinyin + " (" + X.title + "): " + X.summary + " The judgment, the image and all six lines in Chinese, with James Legge's translation and a plain-English reading.",
    "zh-tw": "易經第" + hex.n + "卦" + hex.full + "：" + X.summary + "卦辭、彖傳、象傳與六爻爻辭原文，附白話翻譯與解說。",
    ja: "易経 第" + hex.n + "卦 " + nm + "（" + X.reading + "）：" + X.summary + "卦辞・彖伝・象伝と六爻の爻辞の原文に、現代語の解説付き。"
  });
}
//- 起卦程式用的設定與介面文字
var UI = {
  en: {
    toss: "Toss the coins", tossN: "Toss line {n} of 6", tossAll: "Toss all six", again: "Cast again", reset: "Start over",
    front: "inscribed", back: "plain", sum: "{a} + {b} + {c} = {s}",
    names: {6: "old yin · changing", 7: "young yang", 8: "young yin", 9: "old yang · changing"},
    primary: "Primary hexagram", relating: "Relating hexagram", changing: "Changing lines", none: "none",
    judgment: "Judgment", line: "Line {n}", useLine: "All lines changing", main: "main", loading: "Loading…",
    read: "What to read", rule: ["No changing lines: read the judgment of the primary hexagram.", "One changing line: read that line of the primary hexagram.", "Two changing lines: read both lines of the primary hexagram; the upper one carries more weight.", "Three changing lines: read the judgments of both hexagrams; the primary hexagram is the main answer, the relating hexagram shows where things are heading.", "Four changing lines: read the two unchanged lines of the relating hexagram; the lower one carries more weight.", "Five changing lines: read the one unchanged line of the relating hexagram.", "All six lines change: for Qián read “all nines” (用九), for Kūn read “all sixes” (用六); for any other hexagram read the judgment of the relating hexagram."],
    ruleSrc: "Rule from Zhu Xi, Yixue Qimeng (1186), “Kao Bian Zhan”.",
    question: "Question", coins: "Coins (bottom to top)", copy: "Copy text", copied: "Copied", share: "Share", image: "Save image", more: "Full text of hexagram {n}",
    heading: "I Ching reading", lt: "Legge (1882)", ex: "Reading", posLabel: ["Line 1 (bottom)", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6 (top)", "All nines / all sixes"]
  },
  "zh-tw": {
    toss: "擲錢", tossN: "擲第 {n} 爻（共 6 爻）", tossAll: "一次擲完六爻", again: "重新起卦", reset: "重來",
    front: "字", back: "背", sum: "{a} + {b} + {c} = {s}",
    names: {6: "老陰（變）", 7: "少陽", 8: "少陰", 9: "老陽（變）"},
    primary: "本卦", relating: "之卦", changing: "變爻", none: "無",
    judgment: "卦辭", line: "第 {n} 爻", useLine: "六爻皆變", main: "為主", loading: "載入中…",
    read: "該看哪一句", rule: ["六爻皆不變：占本卦卦辭。", "一爻變：以本卦變爻的爻辭占。", "二爻變：以本卦兩個變爻的爻辭占，以上爻為主。", "三爻變：占本卦與之卦的卦辭，以本卦為主（貞），之卦為輔（悔）。", "四爻變：以之卦兩個不變爻的爻辭占，以下爻為主。", "五爻變：以之卦唯一不變爻的爻辭占。", "六爻皆變：乾卦占「用九」、坤卦占「用六」，其餘各卦占之卦卦辭。"],
    ruleSrc: "規則依朱熹《易學啟蒙·考變占》。",
    question: "所問", coins: "六爻（由下而上）", copy: "複製文字", copied: "已複製", share: "分享", image: "存成圖片", more: "第 {n} 卦全文",
    heading: "易經卜卦結果", lt: "白話", ex: "解說", posLabel: ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻", "用九／用六"]
  },
  ja: {
    toss: "コインを投げる", tossN: "第{n}爻を投げる（全6回）", tossAll: "6回まとめて投げる", again: "もう一度占う", reset: "やり直す",
    front: "表（字）", back: "裏", sum: "{a} + {b} + {c} = {s}",
    names: {6: "老陰（変爻）", 7: "少陽", 8: "少陰", 9: "老陽（変爻）"},
    primary: "本卦", relating: "之卦", changing: "変爻", none: "なし",
    judgment: "卦辞", line: "第{n}爻", useLine: "全爻変", main: "主", loading: "読み込み中…",
    read: "読むべき辞", rule: ["変爻なし：本卦の卦辞を読みます。", "変爻が1つ：本卦のその爻の爻辞を読みます。", "変爻が2つ：本卦の2つの爻辞を読み、上の爻を主とします。", "変爻が3つ：本卦と之卦の卦辞を読み、本卦を主とします。", "変爻が4つ：之卦の変わらない2つの爻の爻辞を読み、下の爻を主とします。", "変爻が5つ：之卦の変わらない1つの爻の爻辞を読みます。", "6爻すべてが変わる：乾は用九、坤は用六、それ以外は之卦の卦辞を読みます。"],
    ruleSrc: "朱熹『易学啓蒙』考変占の規則によります。",
    question: "占的", coins: "六爻（下から上へ）", copy: "テキストをコピー", copied: "コピーしました", share: "シェア", image: "画像を保存", more: "第{n}卦の全文",
    heading: "易経占いの結果", lt: "訳", ex: "解説", posLabel: ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻", "用九・用六"]
  }
}[lng];
var cfg = JSON.stringify({lng: lng, data: "/js/fortune/i-ching/" + lng + ".json", base: lurl(base), page: "https://maketext.io" + lurl(base), ui: UI}).replace(/</g, "\\u003c");
var pageUrl = url
pug_html = pug_html + "\u003Chead prefix=\"og: http:\u002F\u002Fogp.me\u002Fns#\"\u003E";
if (!debug) {
var gaIds = ["G-9220DQ9M90"]
pug_html = pug_html + "\u003Cscript" + (pug_attr("async", true, true, true)+pug_attr("src", "https://www.googletagmanager.com/gtag/js?id=" + gaIds[0], true, true)) + "\u003E\u003C\u002Fscript\u003E\u003Cscript\u003Ewindow.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\u003C\u002Fscript\u003E";
// iterate gaIds
;(function(){
  var $$obj = gaIds;
  if ('number' == typeof $$obj.length) {
      for (var pug_index15 = 0, $$l = $$obj.length; pug_index15 < $$l; pug_index15++) {
        var id = $$obj[pug_index15];
pug_html = pug_html + "\u003Cscript\u003Egtag('config', '" + (pug_escape(null == (pug_interp = id) ? "" : pug_interp)) + "');\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index15 in $$obj) {
      $$l++;
      var id = $$obj[pug_index15];
pug_html = pug_html + "\u003Cscript\u003Egtag('config', '" + (pug_escape(null == (pug_interp = id) ? "" : pug_interp)) + "');\u003C\u002Fscript\u003E";
    }
  }
}).call(this);

}
pug_html = pug_html + "\u003Cmeta charset=\"utf-8\"\u003E\u003Cmeta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, maximum-scale=1.0\"\u003E\u003Ctitle\u003E" + (pug_escape(null == (pug_interp = title) ? "" : pug_interp)) + "\u003C\u002Ftitle\u003E\u003Cmeta" + (" name=\"description\""+pug_attr("content", description, true, true)) + "\u003E";
if (noindex) {
pug_html = pug_html + "\u003Cmeta name=\"robots\" content=\"noindex\"\u003E";
}
else {
pug_html = pug_html + "\u003Clink" + (" rel=\"canonical\""+pug_attr("href", url, true, true)) + "\u003E";
if (alternates && alternates.length > 1) {
// iterate alternates
;(function(){
  var $$obj = alternates;
  if ('number' == typeof $$obj.length) {
      for (var pug_index16 = 0, $$l = $$obj.length; pug_index16 < $$l; pug_index16++) {
        var a = $$obj[pug_index16];
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug_attr("hreflang", lngTag[a.lng], true, true)+pug_attr("href", a.href, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index16 in $$obj) {
      $$l++;
      var a = $$obj[pug_index16];
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug_attr("hreflang", lngTag[a.lng], true, true)+pug_attr("href", a.href, true, true)) + "\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\" hreflang=\"x-default\""+pug_attr("href", alternates[0].href, true, true)) + "\u003E";
}
}
pug_html = pug_html + "\u003Cmeta" + (" property=\"og:locale\""+pug_attr("content", ogLocale[lng] || "en_US", true, true)) + "\u003E\u003Cmeta" + (" property=\"og:image\""+pug_attr("content", thumbnail, true, true)) + "\u003E\u003Cmeta" + (" property=\"og:image:type\""+pug_attr("content", thumb.type, true, true)) + "\u003E\u003Cmeta" + (" property=\"og:image:width\""+pug_attr("content", thumb.width, true, true)) + "\u003E\u003Cmeta" + (" property=\"og:image:height\""+pug_attr("content", thumb.height, true, true)) + "\u003E\u003Cmeta property=\"og:type\" content=\"website\"\u003E\u003Cmeta" + (" property=\"og:url\""+pug_attr("content", url, true, true)) + "\u003E\u003Cmeta" + (" property=\"og:title\""+pug_attr("content", title, true, true)) + "\u003E\u003Cmeta" + (" property=\"og:description\""+pug_attr("content", description, true, true)) + "\u003E\u003Cmeta name=\"twitter:card\" content=\"summary_large_image\"\u003E\u003Cmeta" + (" name=\"twitter:title\""+pug_attr("content", title, true, true)) + "\u003E\u003Cmeta" + (" name=\"twitter:description\""+pug_attr("content", description, true, true)) + "\u003E\u003Cmeta" + (" name=\"twitter:image\""+pug_attr("content", thumbnail, true, true)) + "\u003E\u003Clink" + (" rel=\"icon\" type=\"image\u002Fx-icon\""+pug_attr("href", favicon, true, true)) + "\u003E";
if (webapp && !noindex) {
pug_html = pug_html + "\u003Cscript type=\"application\u002Fld+json\"\u003E" + (null == (pug_interp = JSON.stringify({"@context": "https://schema.org", "@type": "WebApplication", name: webapp, url: url, description: description, image: images || thumbnail, applicationCategory: "DesignApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", isAccessibleForFree: true, offers: {"@type": "Offer", price: "0", priceCurrency: "USD"}, publisher: {"@type": "Organization", name: "maketext.io", url: "https://maketext.io/"}}).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E";
}
pug_html = pug_html + "\u003Clink rel=\"preconnect\" href=\"https:\u002F\u002Fxlfont.maketext.io\"\u003E";
pug_mixins["css"]([
      "/assets/vendor/bootstrap/4.0.0/css/bootstrap.min.css",
      "/assets/vendor/fontawesome/4.7.0/css/font-awesome.min.css",
      "/assets/vendor/clusterize/0.18.1/clusterize.css",
      "/assets/vendor/ion-rangeslider/2.1.7/css/ion.rangeSlider.css",
      "/assets/vendor/ion-rangeslider/2.1.7/css/ion.rangeSlider.skinFlat.css",
      {name: "@loadingio/bootstrap.ext"},
      {name: "ldiconfont", path: "ldif.min.css"},
      {name: "ldloader"},
      {name: "ldcover"},
      {name: "ldslider"},
      {name: "@loadingio/ldcolorpicker"},
      {name: "ldpalettepicker"},
      {name: "@xlfont/choose", path: "index.min.css"},
      "/css/mt/index.css"
    ], {pack: true});
if (locals.section) {
pug_html = pug_html + "\u003Clink rel=\"stylesheet\" href=\"\u002Fcss\u002Fmt\u002Fsections.min.css\"\u003E";
}
pug_html = pug_html + "\u003Cstyle type=\"text\u002Fcss\"\u003E@font-face {\n  font-family: 'ldi';\n  src: url('\u002Fassets\u002Flib\u002Fldiconfont\u002Fmain\u002Fldif.ttf') format('truetype');\n}\u003C\u002Fstyle\u003E\u003C\u002Fhead\u003E\u003Cbody\u003E";
if (nav) {
var mtNav = [{href: "/fancy/", name: "Fancy Text"}, {href: "/symbols/", name: {en: "Symbols", "zh-tw": "符號", ja: "記号", ko: "기호", th: "สัญลักษณ์"}, lang: true}, {name: "Fonts", items: [{href: "/font-to-svg/", name: "Font to SVG"}, {href: "/font/", name: "Free Fonts"}, {href: "/font-maker/", name: "Font Maker"}, {href: "/font/fun/", name: {en: "Fun Fonts", "zh-tw": "趣味字型", ja: "おもしろフォント"}, lang: true}]}, {href: "/templates/", name: "Text Templates"}, {href: "/prompts/", name: "AI Prompts"}, {name: {en: "Tools", "zh-tw": "工具", ja: "ツール", ko: "도구", th: "เครื่องมือ"}, items: [{href: "/tools/", name: {en: "All Tools", "zh-tw": "所有工具", ja: "ツール一覧"}, lang: true, also: ["/fortune/"]}, {href: "/name-generator/", name: {en: "Name Generators", "zh-tw": "名字產生器", ja: "名前ジェネレーター"}, lang: true}]}]
pug_html = pug_html + "\u003Cnav class=\"mt-nav\"\u003E\u003Ca class=\"mt-nav-logo\" href=\"\u002F\" title=\"maketext.io - cool text generator\"\u003E\u003Cimg src=\"\u002Fassets\u002Fimg\u002Ffavicon.png\" width=\"28\" height=\"28\" alt=\"\"\u003E\u003Cspan\u003Emaketext.io\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Cbutton" + (" class=\"mt-nav-toggle\""+" type=\"button\" aria-controls=\"mt-nav-links\" aria-expanded=\"false\""+pug_attr("aria-label", t({en: "Menu", "zh-tw": "選單", ja: "メニュー", ko: "메뉴", th: "เมนู"}), true, true)) + "\u003E\u003Ci class=\"fa fa-bars\" aria-hidden=\"true\"\u003E\u003C\u002Fi\u003E\u003C\u002Fbutton\u003E\u003Cdiv class=\"mt-nav-links\" id=\"mt-nav-links\"\u003E";
var navActive = function(href) { return pageUrl && pageUrl.indexOf("maketext.io" + href) >= 0; }
// iterate mtNav
;(function(){
  var $$obj = mtNav;
  if ('number' == typeof $$obj.length) {
      for (var pug_index17 = 0, $$l = $$obj.length; pug_index17 < $$l; pug_index17++) {
        var n = $$obj[pug_index17];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index18 = 0, $$l = $$obj.length; pug_index18 < $$l; pug_index18++) {
        var i = $$obj[pug_index18];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index18 in $$obj) {
      $$l++;
      var i = $$obj[pug_index18];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
else {
var href = n.lang ? lurl(n.href) : n.href
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes([navActive(href) ? "active" : ""], [true]), false, true)+pug_attr("href", href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index17 in $$obj) {
      $$l++;
      var n = $$obj[pug_index17];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index19 = 0, $$l = $$obj.length; pug_index19 < $$l; pug_index19++) {
        var i = $$obj[pug_index19];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index19 in $$obj) {
      $$l++;
      var i = $$obj[pug_index19];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
else {
var href = n.lang ? lurl(n.href) : n.href
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes([navActive(href) ? "active" : ""], [true]), false, true)+pug_attr("href", href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown mt-nav-lang\"\u003E\u003Ca" + (" class=\"dropdown-toggle\""+" href=\"#\" data-toggle=\"dropdown\""+pug_attr("title", lngName[lng], true, true)) + "\u003E\u003Ci class=\"fa fa-globe\"\u003E\u003C\u002Fi\u003E \u003Cspan\u003E" + (pug_escape(null == (pug_interp = lngShort[lng]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu dropdown-menu-right shadow-sm\"\u003E";
// iterate Object.keys(lngName)
;(function(){
  var $$obj = Object.keys(lngName);
  if ('number' == typeof $$obj.length) {
      for (var pug_index20 = 0, $$l = $$obj.length; pug_index20 < $$l; pug_index20++) {
        var l = $$obj[pug_index20];
var a = (alternates || [{lng: "en", href: pageUrl || "/"}]).find(function(x) { return x.lng == l; })
if (a) {
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",l == lng ? "active" : ""], [false,true]), false, true)+pug_attr("href", a.href.replace("https://maketext.io", ""), true, true)+pug_attr("hreflang", lngTag[l], true, true)) + "\u003E" + (pug_escape(null == (pug_interp = lngName[l]) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + "\u003Cspan class=\"dropdown-item disabled\" title=\"not available for this page yet\"\u003E" + (pug_escape(null == (pug_interp = lngName[l]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index20 in $$obj) {
      $$l++;
      var l = $$obj[pug_index20];
var a = (alternates || [{lng: "en", href: pageUrl || "/"}]).find(function(x) { return x.lng == l; })
if (a) {
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",l == lng ? "active" : ""], [false,true]), false, true)+pug_attr("href", a.href.replace("https://maketext.io", ""), true, true)+pug_attr("hreflang", lngTag[l], true, true)) + "\u003E" + (pug_escape(null == (pug_interp = lngName[l]) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + "\u003Cspan class=\"dropdown-item disabled\" title=\"not available for this page yet\"\u003E" + (pug_escape(null == (pug_interp = lngName[l]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-nav-user\"\u003E\u003Ca class=\"mt-nav-login\" href=\"#\"\u003E\u003Ci class=\"fa fa-user-circle-o\"\u003E\u003C\u002Fi\u003E \u003Cspan\u003ELog in\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown mt-nav-me d-none\"\u003E\u003Ca class=\"mt-nav-me-btn dropdown-toggle\" href=\"#\" data-toggle=\"dropdown\"\u003E\u003Ci class=\"fa fa-user-circle\"\u003E\u003C\u002Fi\u003E \u003Cspan class=\"mt-nav-name\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu dropdown-menu-right\"\u003E\u003Cdiv class=\"dropdown-header mt-nav-email\"\u003E\u003C\u002Fdiv\u003E\u003Ca class=\"dropdown-item\" href=\"\u002F?starred=1\"\u003E\u003Cspan class=\"mt-nav-star\"\u003E&#9733;\u003C\u002Fspan\u003E Starred Effects\u003C\u002Fa\u003E\u003Ca class=\"dropdown-item\" href=\"\u002Fme\u002Fsettings\"\u003ESettings\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-divider\"\u003E\u003C\u002Fdiv\u003E\u003Ca class=\"dropdown-item text-danger mt-nav-logout\" href=\"#\"\u003ELog out\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003E(function(){\n  var nav = document.currentScript.parentNode, btn = nav.querySelector(\".mt-nav-toggle\");\n  var set = function(v){ nav.classList.toggle(\"is-open\", v); btn.setAttribute(\"aria-expanded\", v ? \"true\" : \"false\"); };\n  btn.addEventListener(\"click\", function(){ set(!nav.classList.contains(\"is-open\")); });\n  document.addEventListener(\"click\", function(e){ if(!nav.contains(e.target)) set(false); });\n  nav.addEventListener(\"keydown\", function(e){\n    if(e.key != \"Escape\" || !nav.classList.contains(\"is-open\")) return;\n    set(false); btn.focus();\n  });\n})();\u003C\u002Fscript\u003E\u003C\u002Fnav\u003E\u003Ctemplate id=\"mt-core-scripts\"\u003E";
pug_mixins["script"]([
    {name: "i18next", path: "dist/umd/i18next.min.js"},
    {name: "i18next-browser-languagedetector", path: "/dist/umd/i18nextBrowserLanguageDetector.min.js"},
    {name: "zmgr"},
    {name: "@plotdb/httputil"},
    {name: "@plotdb/semver"},
    {name: "@plotdb/rescope"},
    {name: "@plotdb/csscope"},
    {name: "@plotdb/block"},
    {name: "ldform"},
    {name: "curegex", path: "curegex.min.js"},
    {name: "lderror"},
    {name: "ldnotify"},
    {name: "ldcvmgr"},
    {name: "@loadingio/ldc"},
    {name: "@servebase/auth"},
    {name: "@servebase/consent"},
    {name: "@servebase/captcha"},
    {name: "@servebase/erratum"},
    {name: "@servebase/core"},
    "/js/site.min.js"
  ], {pack: true});
pug_html = pug_html + "\u003C\u002Ftemplate\u003E";
}
if (hex) {
pug_mixins["hexPage"]();
}
else {
pug_mixins["castPage"]();
}
pug_mixins["nbr"](5);
var footCols = [{name: {en: "Text", "zh-tw": "文字", ja: "テキスト"}, items: [{href: "/", name: "Cool Text Generator"}, {href: "/fancy/", name: "Fancy Text"}, {href: "/templates/", name: "Text Templates"}, {href: "/prompts/", name: "AI Prompts"}, {href: "/emoji/", name: "Emoji GIF Maker"}]}, {name: {en: "Symbols", "zh-tw": "符號", ja: "記号"}, items: [{href: "/symbols/", name: {en: "All Symbols", "zh-tw": "所有符號", ja: "記号一覧"}, lang: true}, {href: "/symbols/cute/", name: {en: "Cute Symbols", "zh-tw": "可愛符號", ja: "かわいい記号"}, lang: true}, {href: "/symbols/kaomoji/", name: {en: "Kaomoji", "zh-tw": "顏文字", ja: "顔文字"}, lang: true}, {href: "/symbols/stylish-name/", name: {en: "Stylish Name", "zh-tw": "名字裝飾", ja: "名前デコ"}, lang: true}, {href: "/symbols/dividers/", name: {en: "Text Dividers", "zh-tw": "分隔線符號", ja: "区切り線"}, lang: true}, {href: "/symbols/invisible/", name: {en: "Invisible Characters", "zh-tw": "隱形字元", ja: "透明文字"}, lang: true}]}, {name: {en: "Fonts", "zh-tw": "字型", ja: "フォント"}, items: [{href: "/font/", name: "Free Fonts"}, {href: "/font/fun/", name: {en: "Fun Fonts", "zh-tw": "趣味字型", ja: "おもしろフォント"}, lang: true}, {href: "/font-to-svg/", name: "Font to SVG"}, {href: "/font-maker/", name: "Font Maker"}]}, {name: {en: "Tools & Fun", "zh-tw": "工具與占卜", ja: "ツール・占い"}, items: [{href: "/tools/", name: {en: "All Tools", "zh-tw": "所有工具", ja: "ツール一覧"}, lang: true}, {href: "/name-generator/", name: {en: "Name Generators", "zh-tw": "名字產生器", ja: "名前ジェネレーター"}, lang: true}, {href: "/tools/qr-code-generator/", name: {en: "QR Code Generator", "zh-tw": "QR Code 產生器", ja: "QRコード作成"}, lang: true}, {href: "/tools/barcode-generator/", name: {en: "Barcode Generator", "zh-tw": "條碼產生器", ja: "バーコード作成"}, lang: true}, {href: "/fortune/tarot/", name: {en: "Tarot Reading", "zh-tw": "塔羅牌占卜", ja: "タロット占い"}, lang: true}, {href: "/fortune/omikuji/", name: {en: "Omikuji", "zh-tw": "日本御神籤", ja: "おみくじ"}, lang: true}]}]
var footPartners = [{href: "https://loading.io", name: "loading.io", img: "loadingio.png", desc: "animated icons and spinners", round: true}, {href: "https://makeweb.io", name: "makeweb.io", img: "makeweb.svg", desc: "pick a style, make a web page"}, {href: "https://makechart.io", name: "makechart.io", img: "makechart.png", desc: "make charts online for free", round: true}, {href: "https://makecolor.cc", name: "makecolor.cc", img: "makecolor.svg", desc: "3000+ free color palettes"}, {href: "https://memelab.cc", name: "memelab.cc", img: "memelab.svg", desc: "meme generator, 200+ templates"}, {href: "https://funapp.io", name: "funapp.io", img: "funapp.svg", desc: "free web tools and mini games"}]
pug_html = pug_html + "\u003Cdiv id=\"footer\"\u003E\u003Cdiv class=\"mt-foot\"\u003E\u003Cdiv class=\"mt-foot-top\"\u003E\u003Cdiv class=\"mt-foot-brand\"\u003E\u003Cdiv class=\"mt-foot-logo\"\u003EMaketext.io\u003C\u002Fdiv\u003E\u003Cp\u003ESuper fast, vector-based cool text generator powered by modern web technologies.\u003C\u002Fp\u003E\u003Cdiv class=\"mt-foot-share\"\u003E\u003Ca class=\"btn btn-sm btn-outline-light\" href=\"https:\u002F\u002Fwww.facebook.com\u002Fsharer\u002Fsharer.php?u=https:\u002F\u002Fmaketext.io\" target=\"_blank\" rel=\"noopener\"\u003Eshare \u003Ci class=\"fa fa-facebook\"\u003E\u003C\u002Fi\u003E\u003C\u002Fa\u003E\u003Ca class=\"btn btn-sm btn-outline-light\" href=\"https:\u002F\u002Fx.com\u002Fintent\u002Fpost?url=https:\u002F\u002Fmaketext.io&amp;text=quick-browse%20cool%20text%20generator%3A%2090%2B%20effects%2C%20free%20PNG%20%2F%20SVG\" target=\"_blank\" rel=\"noopener\"\u003Eshare ";
pug_mixins["x-icon"]();
pug_html = pug_html + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cnav class=\"mt-foot-cols\" aria-label=\"site\"\u003E";
// iterate footCols
;(function(){
  var $$obj = footCols;
  if ('number' == typeof $$obj.length) {
      for (var pug_index21 = 0, $$l = $$obj.length; pug_index21 < $$l; pug_index21++) {
        var c = $$obj[pug_index21];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index22 = 0, $$l = $$obj.length; pug_index22 < $$l; pug_index22++) {
        var i = $$obj[pug_index22];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index22 in $$obj) {
      $$l++;
      var i = $$obj[pug_index22];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index21 in $$obj) {
      $$l++;
      var c = $$obj[pug_index21];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index23 = 0, $$l = $$obj.length; pug_index23 < $$l; pug_index23++) {
        var i = $$obj[pug_index23];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index23 in $$obj) {
      $$l++;
      var i = $$obj[pug_index23];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fnav\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-partners\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003EPartner Sites\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-plist\"\u003E";
// iterate footPartners
;(function(){
  var $$obj = footPartners;
  if ('number' == typeof $$obj.length) {
      for (var pug_index24 = 0, $$l = $$obj.length; pug_index24 < $$l; pug_index24++) {
        var p = $$obj[pug_index24];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index24 in $$obj) {
      $$l++;
      var p = $$obj[pug_index24];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-bottom\"\u003E\u003Cspan\u003E&copy; 2018 ~ \u003Cspan class=\"mt-year\"\u003E2026\u003C\u002Fspan\u003E Maketext.io\u003C\u002Fspan\u003E\u003Cspan class=\"mt-foot-links\"\u003E\u003Ca href=\"\u002Ftos\"\u003ETerms of Use\u003C\u002Fa\u003E\u003Ca href=\"\u002Fprivacy\"\u003EPrivacy Policy\u003C\u002Fa\u003E\u003Ca href=\"\u002Farticles\u002Fawesome-text-makers\u002F\"\u003EAwesome Text Makers\u003C\u002Fa\u003E\u003Ca href=\"mailto:contact@maketext.io\"\u003EContact\u003C\u002Fa\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003EArray.from(document.querySelectorAll('.mt-year')).map(function(n) { n.textContent = new Date().getFullYear(); });\u003C\u002Fscript\u003E\u003Cscript id=\"ic-cfg\" type=\"application\u002Fjson\"\u003E" + (null == (pug_interp = cfg) ? "" : pug_interp) + "\u003C\u002Fscript\u003E";
pug_mixins["script"]("/js/fortune/i-ching/index.js");
pug_mixins["script"]([
      "/assets/vendor/jquery/1.10.2/jquery.min.js",
      "/assets/vendor/popper/1.12.5/index.js",
      "/assets/vendor/bootstrap/4.0.0/js/bootstrap.min.js",
      "/assets/vendor/clusterize/0.18.1/clusterize.min.js",
      "/assets/vendor/ion-rangeslider/2.1.7/js/ion.rangeSlider.min.js",
      "/assets/vendor/smiltool/latest/index.js",
      "/assets/vendor/d3/d3-color/1.2.3/d3-color.min.js",
      "/assets/vendor/palettes.js",
      {name: "@loadingio/ldquery"},
      {name: "@loadingio/debounce.js"},
      {name: "proxise"},
      {name: "ldcover"},
      {name: "ldcolor"},
      {name: "ldslider"},
      {name: "@loadingio/ldcolorpicker"},
      {name: "@loadingio/paginate"},
      {name: "ldpalettepicker", path: "ldp.min.js"},
      {name: "ldpalettepicker"},
      {name: "ldview"},
      {name: "ldloader"},
      {name: "@loadingio/vscroll"},
      {name: "@plotdb/opentype.js", path: "dist/opentype.min.js"},
      {name: "@xlfont/load"},
      {name: "@xlfont/choose"},
      "/js/effects/index.js"
    ], {pack: true});
pug_html = pug_html + "\u003Cdiv class=\"d-none\" id=\"mt-cookie\"\u003E\u003Cspan class=\"mr-2\"\u003EBy continuing to browse, you agree to our use of cookies.\u003C\u002Fspan\u003E\u003Ca class=\"btn btn-sm btn-outline-light mr-2\" href=\"\u002Fprivacy\"\u003EDetails\u003C\u002Fa\u003E\u003Cdiv class=\"btn btn-sm btn-light\"\u003EOK\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003E(function(){\n  var k = \"mt-cookie-consent\", n = document.getElementById(\"mt-cookie\");\n  try { if (localStorage.getItem(k)) return; } catch (e) {}\n  n.classList.remove(\"d-none\");\n  n.querySelector(\".btn-light\").addEventListener(\"click\", function(){\n    try { localStorage.setItem(k, Date.now()); } catch (e) {}\n    n.parentNode.removeChild(n);\n  });\n})();\u003C\u002Fscript\u003E";
if (nav) {
pug_mixins["script"]("/js/user.js");
}
pug_html = pug_html + "\u003C\u002Fbody\u003E\u003C\u002Fhtml\u003E";
    }.call(this, "Array" in locals_for_with ?
        locals_for_with.Array :
        typeof Array !== 'undefined' ? Array : undefined, "H" in locals_for_with ?
        locals_for_with.H :
        typeof H !== 'undefined' ? H : undefined, "JSON" in locals_for_with ?
        locals_for_with.JSON :
        typeof JSON !== 'undefined' ? JSON : undefined, "Object" in locals_for_with ?
        locals_for_with.Object :
        typeof Object !== 'undefined' ? Object : undefined, "TRI" in locals_for_with ?
        locals_for_with.TRI :
        typeof TRI !== 'undefined' ? TRI : undefined, "UI" in locals_for_with ?
        locals_for_with.UI :
        typeof UI !== 'undefined' ? UI : undefined, "X" in locals_for_with ?
        locals_for_with.X :
        typeof X !== 'undefined' ? X : undefined, "alternates" in locals_for_with ?
        locals_for_with.alternates :
        typeof alternates !== 'undefined' ? alternates : undefined, "asseturl" in locals_for_with ?
        locals_for_with.asseturl :
        typeof asseturl !== 'undefined' ? asseturl : undefined, "b64img" in locals_for_with ?
        locals_for_with.b64img :
        typeof b64img !== 'undefined' ? b64img : undefined, "base" in locals_for_with ?
        locals_for_with.base :
        typeof base !== 'undefined' ? base : undefined, "blockLoader" in locals_for_with ?
        locals_for_with.blockLoader :
        typeof blockLoader !== 'undefined' ? blockLoader : undefined, "bundleurl" in locals_for_with ?
        locals_for_with.bundleurl :
        typeof bundleurl !== 'undefined' ? bundleurl : undefined, "c" in locals_for_with ?
        locals_for_with.c :
        typeof c !== 'undefined' ? c : undefined, "cfg" in locals_for_with ?
        locals_for_with.cfg :
        typeof cfg !== 'undefined' ? cfg : undefined, "cssLoader" in locals_for_with ?
        locals_for_with.cssLoader :
        typeof cssLoader !== 'undefined' ? cssLoader : undefined, "debug" in locals_for_with ?
        locals_for_with.debug :
        typeof debug !== 'undefined' ? debug : undefined, "decache" in locals_for_with ?
        locals_for_with.decache :
        typeof decache !== 'undefined' ? decache : undefined, "defer" in locals_for_with ?
        locals_for_with.defer :
        typeof defer !== 'undefined' ? defer : undefined, "description" in locals_for_with ?
        locals_for_with.description :
        typeof description !== 'undefined' ? description : undefined, "escape" in locals_for_with ?
        locals_for_with.escape :
        typeof escape !== 'undefined' ? escape : undefined, "favicon" in locals_for_with ?
        locals_for_with.favicon :
        typeof favicon !== 'undefined' ? favicon : undefined, "footCols" in locals_for_with ?
        locals_for_with.footCols :
        typeof footCols !== 'undefined' ? footCols : undefined, "footPartners" in locals_for_with ?
        locals_for_with.footPartners :
        typeof footPartners !== 'undefined' ? footPartners : undefined, "gaIds" in locals_for_with ?
        locals_for_with.gaIds :
        typeof gaIds !== 'undefined' ? gaIds : undefined, "hashfile" in locals_for_with ?
        locals_for_with.hashfile :
        typeof hashfile !== 'undefined' ? hashfile : undefined, "hex" in locals_for_with ?
        locals_for_with.hex :
        typeof hex !== 'undefined' ? hex : undefined, "images" in locals_for_with ?
        locals_for_with.images :
        typeof images !== 'undefined' ? images : undefined, "jaMap" in locals_for_with ?
        locals_for_with.jaMap :
        typeof jaMap !== 'undefined' ? jaMap : undefined, "libLoader" in locals_for_with ?
        locals_for_with.libLoader :
        typeof libLoader !== 'undefined' ? libLoader : undefined, "lng" in locals_for_with ?
        locals_for_with.lng :
        typeof lng !== 'undefined' ? lng : undefined, "lngName" in locals_for_with ?
        locals_for_with.lngName :
        typeof lngName !== 'undefined' ? lngName : undefined, "lngShort" in locals_for_with ?
        locals_for_with.lngShort :
        typeof lngShort !== 'undefined' ? lngShort : undefined, "lngTag" in locals_for_with ?
        locals_for_with.lngTag :
        typeof lngTag !== 'undefined' ? lngTag : undefined, "md5" in locals_for_with ?
        locals_for_with.md5 :
        typeof md5 !== 'undefined' ? md5 : undefined, "mtNav" in locals_for_with ?
        locals_for_with.mtNav :
        typeof mtNav !== 'undefined' ? mtNav : undefined, "nav" in locals_for_with ?
        locals_for_with.nav :
        typeof nav !== 'undefined' ? nav : undefined, "navActive" in locals_for_with ?
        locals_for_with.navActive :
        typeof navActive !== 'undefined' ? navActive : undefined, "nm" in locals_for_with ?
        locals_for_with.nm :
        typeof nm !== 'undefined' ? nm : undefined, "noindex" in locals_for_with ?
        locals_for_with.noindex :
        typeof noindex !== 'undefined' ? noindex : undefined, "ogLng" in locals_for_with ?
        locals_for_with.ogLng :
        typeof ogLng !== 'undefined' ? ogLng : undefined, "ogLocale" in locals_for_with ?
        locals_for_with.ogLocale :
        typeof ogLocale !== 'undefined' ? ogLocale : undefined, "page" in locals_for_with ?
        locals_for_with.page :
        typeof page !== 'undefined' ? page : undefined, "pageUrl" in locals_for_with ?
        locals_for_with.pageUrl :
        typeof pageUrl !== 'undefined' ? pageUrl : undefined, "posName" in locals_for_with ?
        locals_for_with.posName :
        typeof posName !== 'undefined' ? posName : undefined, "scriptLoader" in locals_for_with ?
        locals_for_with.scriptLoader :
        typeof scriptLoader !== 'undefined' ? scriptLoader : undefined, "secPath" in locals_for_with ?
        locals_for_with.secPath :
        typeof secPath !== 'undefined' ? secPath : undefined, "section" in locals_for_with ?
        locals_for_with.section :
        typeof section !== 'undefined' ? section : undefined, "sub" in locals_for_with ?
        locals_for_with.sub :
        typeof sub !== 'undefined' ? sub : undefined, "thumb" in locals_for_with ?
        locals_for_with.thumb :
        typeof thumb !== 'undefined' ? thumb : undefined, "thumbnail" in locals_for_with ?
        locals_for_with.thumbnail :
        typeof thumbnail !== 'undefined' ? thumbnail : undefined, "title" in locals_for_with ?
        locals_for_with.title :
        typeof title !== 'undefined' ? title : undefined, "url" in locals_for_with ?
        locals_for_with.url :
        typeof url !== 'undefined' ? url : undefined, "version" in locals_for_with ?
        locals_for_with.version :
        typeof version !== 'undefined' ? version : undefined, "webapp" in locals_for_with ?
        locals_for_with.webapp :
        typeof webapp !== 'undefined' ? webapp : undefined));
    ;;return pug_html;}; module.exports = template; })() 