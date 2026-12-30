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
    
    (function (Array, IMG, JSON, L, Object, SPREADS, alternates, asseturl, b64img, blockLoader, bundleurl, c, card, cards, cn, cssLoader, data, debug, decache, defer, description, escape, favicon, footCols, footPartners, gaIds, groupOf, h1, hashfile, idx, images, libLoader, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, noindex, ogLng, ogLocale, page, pageUrl, scriptLoader, secPath, section, slugs, sub, thumb, thumbnail, title, url, version, webapp) {
      pug_mixins["cardList"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
// iterate ["major", "wands", "cups", "swords", "pentacles"]
;(function(){
  var $$obj = ["major", "wands", "cups", "swords", "pentacles"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var grp = $$obj[pug_index0];
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = t(L[grp])) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cdiv class=\"mt-tarot-list\"\u003E";
// iterate slugs
;(function(){
  var $$obj = slugs;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var s = $$obj[pug_index1];
if (groupOf(s) == grp) {
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes([s == locals.sub ? "active" : ""], [true]), false, true)+pug_attr("href", lurl("/fortune/tarot/" + s + "/"), true, true)) + "\u003E\u003Cimg" + (pug_attr("src", IMG + s + ".webp", true, true)+pug_attr("alt", t(cards[s].name), true, true)+" loading=\"lazy\" width=\"60\" height=\"102\"") + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(cards[s].name)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var s = $$obj[pug_index1];
if (groupOf(s) == grp) {
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes([s == locals.sub ? "active" : ""], [true]), false, true)+pug_attr("href", lurl("/fortune/tarot/" + s + "/"), true, true)) + "\u003E\u003Cimg" + (pug_attr("src", IMG + s + ".webp", true, true)+pug_attr("alt", t(cards[s].name), true, true)+" loading=\"lazy\" width=\"60\" height=\"102\"") + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(cards[s].name)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var grp = $$obj[pug_index0];
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = t(L[grp])) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cdiv class=\"mt-tarot-list\"\u003E";
// iterate slugs
;(function(){
  var $$obj = slugs;
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var s = $$obj[pug_index2];
if (groupOf(s) == grp) {
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes([s == locals.sub ? "active" : ""], [true]), false, true)+pug_attr("href", lurl("/fortune/tarot/" + s + "/"), true, true)) + "\u003E\u003Cimg" + (pug_attr("src", IMG + s + ".webp", true, true)+pug_attr("alt", t(cards[s].name), true, true)+" loading=\"lazy\" width=\"60\" height=\"102\"") + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(cards[s].name)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var s = $$obj[pug_index2];
if (groupOf(s) == grp) {
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes([s == locals.sub ? "active" : ""], [true]), false, true)+pug_attr("href", lurl("/fortune/tarot/" + s + "/"), true, true)) + "\u003E\u003Cimg" + (pug_attr("src", IMG + s + ".webp", true, true)+pug_attr("alt", t(cards[s].name), true, true)+" loading=\"lazy\" width=\"60\" height=\"102\"") + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(cards[s].name)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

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
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var o = $$obj[pug_index3];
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
    for (var pug_index3 in $$obj) {
      $$l++;
      var o = $$obj[pug_index3];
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
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var o = $$obj[pug_index4];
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
    for (var pug_index4 in $$obj) {
      $$l++;
      var o = $$obj[pug_index4];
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
var cards = page.cards || {};
var slugs = page.subs || [];
var IMG = "/assets/fortune/tarot/";
//- 介面文字
var L = {
  fortune: {en: "Fortune", "zh-tw": "占卜", ja: "占い"},
  h1: {en: "Free Tarot Reading", "zh-tw": "線上塔羅牌占卜", ja: "無料タロット占い"},
  lead: {en: "Think of your question, choose a spread and let the cards be shuffled. Tap each card to turn it over; your reading is written out below.", "zh-tw": "心裡想著你的問題，選一種牌陣後洗牌。點每張牌翻開，解讀會整理在下方。", ja: "質問を心に思い浮かべ、スプレッドを選んでシャッフル。カードをタップしてめくると、下に結果がまとまります。"},
  one: {en: "One card", "zh-tw": "單張牌", ja: "1枚引き"},
  three: {en: "Past · Present · Future", "zh-tw": "過去・現在・未來", ja: "過去・現在・未来"},
  celtic: {en: "Celtic Cross", "zh-tw": "凱爾特十字", ja: "ケルト十字"},
  q: {en: "Your question (optional)", "zh-tw": "你的問題（可不填）", ja: "質問（任意）"},
  shuffle: {en: "Shuffle & draw", "zh-tw": "洗牌並抽牌", ja: "シャッフルして引く"},
  flipAll: {en: "Turn all", "zh-tw": "全部翻開", ja: "すべてめくる"},
  again: {en: "Draw again", "zh-tw": "重新抽牌", ja: "もう一度引く"},
  tap: {en: "Tap a card to turn it over", "zh-tw": "點牌翻開", ja: "カードをタップしてめくる"},
  result: {en: "Your Tarot Reading", "zh-tw": "你的塔羅解讀", ja: "あなたのタロットリーディング"},
  copy: {en: "Copy text", "zh-tw": "複製文字", ja: "テキストをコピー"},
  copied: {en: "Copied", "zh-tw": "已複製", ja: "コピーしました"},
  share: {en: "Share link", "zh-tw": "分享連結", ja: "リンクをシェア"},
  png: {en: "Save as image", "zh-tw": "存成圖片", ja: "画像で保存"},
  up: {en: "Upright", "zh-tw": "正位", ja: "正位置"},
  rev: {en: "Reversed", "zh-tw": "逆位", ja: "逆位置"},
  kw: {en: "Keywords", "zh-tw": "關鍵字", ja: "キーワード"},
  general: {en: "Meaning", "zh-tw": "整體", ja: "全体"},
  love: {en: "Love", "zh-tw": "愛情", ja: "恋愛"},
  work: {en: "Career", "zh-tw": "工作", ja: "仕事"},
  money: {en: "Money", "zh-tw": "財運", ja: "金運"},
  advice: {en: "Advice", "zh-tw": "建議", ja: "アドバイス"},
  more: {en: "Full meaning", "zh-tw": "完整牌義", ja: "詳しい意味"},
  question: {en: "Question", "zh-tw": "問題", ja: "質問"},
  fun: {en: "For entertainment only. The reading is generated at random by your browser and is not advice on health, money, law or any real decision.", "zh-tw": "僅供娛樂。抽牌結果由瀏覽器隨機產生，不構成健康、財務、法律或任何實際決定的建議。", ja: "娯楽目的のコンテンツです。結果はブラウザでランダムに決まり、健康・お金・法律などの判断の助言ではありません。"},
  all: {en: "All 78 Tarot Cards", "zh-tw": "78 張塔羅牌牌義", ja: "タロットカード78枚の意味"},
  major: {en: "Major Arcana", "zh-tw": "大阿爾克那", ja: "大アルカナ"},
  wands: {en: "Wands", "zh-tw": "權杖", ja: "ワンド"},
  cups: {en: "Cups", "zh-tw": "聖杯", ja: "カップ"},
  swords: {en: "Swords", "zh-tw": "寶劍", ja: "ソード"},
  pentacles: {en: "Pentacles", "zh-tw": "錢幣", ja: "ペンタクル"},
  art: {en: "Card art: illustrations AI-generated by maketext.io (not the Rider-Waite images). Meanings follow the traditional Rider-Waite-Smith system, written in our own words.", "zh-tw": "牌面：由 maketext.io 以 AI 生成的插畫（非 Rider-Waite 原圖）。牌義依循 Rider-Waite-Smith 體系的傳統解釋，文字由本站撰寫。", ja: "カードの絵：maketext.io が AI で生成したイラスト（ライダー版の絵ではありません）。意味はライダー・ウェイト・スミス版の伝統的な解釈に沿って、当サイトが書き下ろしたものです。"},
  back: {en: "Draw tarot cards", "zh-tw": "回到線上抽牌", ja: "タロットを引く"}
};
//- 牌陣: 每個位置的名稱與說明
var SPREADS = {
  one: [{n: {en: "The card", "zh-tw": "指引", ja: "メッセージ"}, d: {en: "The main energy around your question", "zh-tw": "此刻與問題相關的主要能量", ja: "質問をめぐる今いちばん大切なテーマ"}}],
  three: [
    {n: {en: "Past", "zh-tw": "過去", ja: "過去"}, d: {en: "What led to the situation", "zh-tw": "造成現況的原因", ja: "今の状況に至った背景"}},
    {n: {en: "Present", "zh-tw": "現在", ja: "現在"}, d: {en: "Where things stand now", "zh-tw": "目前的狀態", ja: "いまの状態"}},
    {n: {en: "Future", "zh-tw": "未來", ja: "未来"}, d: {en: "Where things are heading", "zh-tw": "接下來的走向", ja: "この先の流れ"}}
  ],
  celtic: [
    {n: {en: "Present", "zh-tw": "現況", ja: "現状"}, d: {en: "The heart of the matter", "zh-tw": "問題的核心", ja: "問題の中心"}},
    {n: {en: "Challenge", "zh-tw": "阻礙", ja: "障害"}, d: {en: "What crosses you, for better or worse", "zh-tw": "橫在面前的助力或阻力", ja: "立ちはだかるもの（助けにも妨げにもなる）"}},
    {n: {en: "Foundation", "zh-tw": "根源", ja: "根底"}, d: {en: "The root beneath the situation", "zh-tw": "事情的根本、潛意識", ja: "状況の根っこ、潜在意識"}},
    {n: {en: "Recent past", "zh-tw": "過去", ja: "過去"}, d: {en: "What is passing away", "zh-tw": "正在遠去的事", ja: "過ぎ去りつつあること"}},
    {n: {en: "Goal", "zh-tw": "目標", ja: "目標"}, d: {en: "What you aim for, the best possible result", "zh-tw": "意識到的目標、可能的最佳結果", ja: "意識している目標、望みうる結果"}},
    {n: {en: "Near future", "zh-tw": "近未來", ja: "近い未来"}, d: {en: "What is coming next", "zh-tw": "即將發生的事", ja: "まもなく訪れること"}},
    {n: {en: "Yourself", "zh-tw": "自己", ja: "本人"}, d: {en: "Your attitude and position", "zh-tw": "你的態度與立場", ja: "あなたの姿勢と立場"}},
    {n: {en: "Environment", "zh-tw": "環境", ja: "周囲"}, d: {en: "People and circumstances around you", "zh-tw": "周遭的人與環境", ja: "まわりの人や環境"}},
    {n: {en: "Hopes and fears", "zh-tw": "希望與恐懼", ja: "願望と恐れ"}, d: {en: "What you hope for or worry about", "zh-tw": "你期待或擔心的事", ja: "望んでいること、恐れていること"}},
    {n: {en: "Outcome", "zh-tw": "結果", ja: "最終結果"}, d: {en: "Where things are likely to end up", "zh-tw": "最可能的結果", ja: "最終的に向かう先"}}
  ]
};
var card = locals.sub ? cards[sub] : null;
var idx = card ? slugs.indexOf(sub) : -1;
var groupOf = function(s) { var m = /-of-(\w+)$/.exec(s); return m ? m[1] : "major"; };
if (card) {
  var cn = t(card.name);
  title = {
    en: cn + " Tarot Card Meaning - Upright & Reversed · maketext.io",
    "zh-tw": "塔羅牌「" + cn + "」牌義 - 正位、逆位解釋 · maketext.io",
    ja: "タロット「" + cn + "」の意味 - 正位置・逆位置の解釈 · maketext.io"
  }[lng];
  description = {
    en: cn + " tarot card meaning. Upright: " + t(card.up.kw) + ". Reversed: " + t(card.rev.kw) + ". Love, career, money and advice.",
    "zh-tw": "塔羅牌「" + cn + "」的意思。正位：" + t(card.up.kw) + "。逆位：" + t(card.rev.kw) + "。愛情、工作、財運與建議。",
    ja: "タロット「" + cn + "」の意味。正位置：" + t(card.up.kw) + "。逆位置：" + t(card.rev.kw) + "。恋愛・仕事・金運・アドバイス。"
  }[lng];
  var h1 = {en: cn + " Tarot Card Meaning", "zh-tw": "塔羅牌「" + cn + "」牌義", ja: "タロット「" + cn + "」の意味"}[lng];
}
//- 給抽牌程式的資料 ( 目前語言 ). < 換掉, 避免內容出現 </script>
var data = card ? "" : JSON.stringify({
  lng: lng, base: lurl("/fortune/tarot/"), img: IMG,
  cards: slugs.map(function(s) { var c = cards[s]; return {s: s, n: t(c.name), up: [t(c.up.kw), t(c.up.general)], rev: [t(c.rev.kw), t(c.rev.general)]}; }),
  spreads: Object.keys(SPREADS).reduce(function(a, k) { a[k] = {name: t(L[k]), pos: SPREADS[k].map(function(p) { return {n: t(p.n), d: t(p.d)}; })}; return a; }, {}),
  L: ["result", "copy", "copied", "share", "png", "up", "rev", "kw", "more", "question", "fun", "tap"].reduce(function(a, k) { a[k] = t(L[k]); return a; }, {})
}).replace(/</g, "\\u003c");
var pageUrl = url
pug_html = pug_html + "\u003Chead prefix=\"og: http:\u002F\u002Fogp.me\u002Fns#\"\u003E";
if (!debug) {
var gaIds = ["G-9220DQ9M90"]
pug_html = pug_html + "\u003Cscript" + (pug_attr("async", true, true, true)+pug_attr("src", "https://www.googletagmanager.com/gtag/js?id=" + gaIds[0], true, true)) + "\u003E\u003C\u002Fscript\u003E\u003Cscript\u003Ewindow.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\u003C\u002Fscript\u003E";
// iterate gaIds
;(function(){
  var $$obj = gaIds;
  if ('number' == typeof $$obj.length) {
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var id = $$obj[pug_index5];
pug_html = pug_html + "\u003Cscript\u003Egtag('config', '" + (pug_escape(null == (pug_interp = id) ? "" : pug_interp)) + "');\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var id = $$obj[pug_index5];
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
      for (var pug_index6 = 0, $$l = $$obj.length; pug_index6 < $$l; pug_index6++) {
        var a = $$obj[pug_index6];
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug_attr("hreflang", lngTag[a.lng], true, true)+pug_attr("href", a.href, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index6 in $$obj) {
      $$l++;
      var a = $$obj[pug_index6];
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
      for (var pug_index7 = 0, $$l = $$obj.length; pug_index7 < $$l; pug_index7++) {
        var n = $$obj[pug_index7];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var i = $$obj[pug_index8];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var i = $$obj[pug_index8];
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
    for (var pug_index7 in $$obj) {
      $$l++;
      var n = $$obj[pug_index7];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var i = $$obj[pug_index9];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var i = $$obj[pug_index9];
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
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var l = $$obj[pug_index10];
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
    for (var pug_index10 in $$obj) {
      $$l++;
      var l = $$obj[pug_index10];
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
if (card) {
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini mt-tarot-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/tarot/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(page.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = h1) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-tarot-card-head\"\u003E\u003Cdiv class=\"mt-tarot-card-img\"\u003E\u003Cimg" + (pug_attr("src", IMG + sub + ".webp", true, true)+pug_attr("alt", cn, true, true)+" width=\"640\" height=\"1088\"") + "\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-tarot-card-sum text-left\"\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = t(card.desc)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cdl\u003E\u003Cdt\u003E" + (pug_escape(null == (pug_interp = t(L.up)) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = t(L.kw)) ? "" : pug_interp)) + "\u003C\u002Fdt\u003E\u003Cdd\u003E" + (pug_escape(null == (pug_interp = t(card.up.kw)) ? "" : pug_interp)) + "\u003C\u002Fdd\u003E\u003Cdt\u003E" + (pug_escape(null == (pug_interp = t(L.rev)) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = t(L.kw)) ? "" : pug_interp)) + "\u003C\u002Fdt\u003E\u003Cdd\u003E" + (pug_escape(null == (pug_interp = t(card.rev.kw)) ? "" : pug_interp)) + "\u003C\u002Fdd\u003E\u003C\u002Fdl\u003E\u003Ca" + (" class=\"btn btn-dark\""+pug_attr("href", lurl("/fortune/tarot/"), true, true)) + "\u003E\u003Ci class=\"fa fa-random\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.back)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info mt-tarot-info\"\u003E";
// iterate ["up", "rev"]
;(function(){
  var $$obj = ["up", "rev"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var o = $$obj[pug_index11];
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = cn) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = t(L[o])) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-meaning\"\u003E";
// iterate ["general", "love", "work", "money", "advice"]
;(function(){
  var $$obj = ["general", "love", "work", "money", "advice"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index12 = 0, $$l = $$obj.length; pug_index12 < $$l; pug_index12++) {
        var k = $$obj[pug_index12];
pug_html = pug_html + "\u003Cdt\u003E" + (pug_escape(null == (pug_interp = t(L[k])) ? "" : pug_interp)) + "\u003C\u002Fdt\u003E\u003Cdd\u003E" + (pug_escape(null == (pug_interp = t(card[o][k])) ? "" : pug_interp)) + "\u003C\u002Fdd\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index12 in $$obj) {
      $$l++;
      var k = $$obj[pug_index12];
pug_html = pug_html + "\u003Cdt\u003E" + (pug_escape(null == (pug_interp = t(L[k])) ? "" : pug_interp)) + "\u003C\u002Fdt\u003E\u003Cdd\u003E" + (pug_escape(null == (pug_interp = t(card[o][k])) ? "" : pug_interp)) + "\u003C\u002Fdd\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdl\u003E";
pug_mixins["nbr"](1);
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var o = $$obj[pug_index11];
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = cn) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = t(L[o])) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-meaning\"\u003E";
// iterate ["general", "love", "work", "money", "advice"]
;(function(){
  var $$obj = ["general", "love", "work", "money", "advice"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index13 = 0, $$l = $$obj.length; pug_index13 < $$l; pug_index13++) {
        var k = $$obj[pug_index13];
pug_html = pug_html + "\u003Cdt\u003E" + (pug_escape(null == (pug_interp = t(L[k])) ? "" : pug_interp)) + "\u003C\u002Fdt\u003E\u003Cdd\u003E" + (pug_escape(null == (pug_interp = t(card[o][k])) ? "" : pug_interp)) + "\u003C\u002Fdd\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index13 in $$obj) {
      $$l++;
      var k = $$obj[pug_index13];
pug_html = pug_html + "\u003Cdt\u003E" + (pug_escape(null == (pug_interp = t(L[k])) ? "" : pug_interp)) + "\u003C\u002Fdt\u003E\u003Cdd\u003E" + (pug_escape(null == (pug_interp = t(card[o][k])) ? "" : pug_interp)) + "\u003C\u002Fdd\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdl\u003E";
pug_mixins["nbr"](1);
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cdiv class=\"mt-tarot-nav\"\u003E";
if (idx > 0) {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", lurl("/fortune/tarot/" + slugs[idx - 1] + "/"), true, true)) + "\u003E&larr; " + (pug_escape(null == (pug_interp = t(cards[slugs[idx - 1]].name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + "\u003Cspan\u003E\u003C\u002Fspan\u003E";
}
if (idx < slugs.length - 1) {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", lurl("/fortune/tarot/" + slugs[idx + 1] + "/"), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(cards[slugs[idx + 1]].name)) ? "" : pug_interp)) + " &rarr;\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t(L.all)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
pug_mixins["cardList"]();
pug_html = pug_html + "\u003Cp class=\"text-muted small mt-4\"\u003E" + (pug_escape(null == (pug_interp = t(L.fun)) ? "" : pug_interp)) + " " + (pug_escape(null == (pug_interp = t(L.art)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
else {
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini mt-tarot-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.fortune)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = t(L.h1)) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = t(L.lead)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-tarot-app\"\u003E\u003Cdiv class=\"mt-tarot-spreads\"\u003E";
// iterate ["one", "three", "celtic"]
;(function(){
  var $$obj = ["one", "three", "celtic"];
  if ('number' == typeof $$obj.length) {
      for (var i = 0, $$l = $$obj.length; i < $$l; i++) {
        var k = $$obj[i];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["btn","btn-sm",i == 1 ? "btn-dark" : "btn-outline-dark"], [false,false,true]), false, true)+pug_attr("data-spread", k, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(L[k])) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var i in $$obj) {
      $$l++;
      var k = $$obj[i];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["btn","btn-sm",i == 1 ? "btn-dark" : "btn-outline-dark"], [false,false,true]), false, true)+pug_attr("data-spread", k, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(L[k])) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cinput" + (" class=\"form-control mt-tarot-q\""+" type=\"text\" maxlength=\"120\""+pug_attr("placeholder", t(L.q), true, true)+pug_attr("aria-label", t(L.q), true, true)) + "\u003E\u003Cdiv class=\"mt-tarot-table\" data-spread=\"three\"\u003E\u003Cdiv class=\"mt-tarot-deck\"\u003E";
// iterate [0, 1, 2, 3, 4, 5, 6, 7]
;(function(){
  var $$obj = [0, 1, 2, 3, 4, 5, 6, 7];
  if ('number' == typeof $$obj.length) {
      for (var pug_index15 = 0, $$l = $$obj.length; pug_index15 < $$l; pug_index15++) {
        var i = $$obj[pug_index15];
pug_html = pug_html + "\u003Cimg" + (pug_attr("src", IMG + "back.webp", true, true)+" alt=\"\" width=\"640\" height=\"1088\"") + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index15 in $$obj) {
      $$l++;
      var i = $$obj[pug_index15];
pug_html = pug_html + "\u003Cimg" + (pug_attr("src", IMG + "back.webp", true, true)+" alt=\"\" width=\"640\" height=\"1088\"") + "\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-tarot-slots\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-tarot-hint text-muted\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-tarot-actions\"\u003E\u003Cdiv class=\"btn btn-dark mt-tarot-go\"\u003E\u003Ci class=\"fa fa-random\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.shuffle)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark mt-tarot-flip d-none\"\u003E\u003Ci class=\"fa fa-eye\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.flipAll)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info mt-tarot-info\"\u003E\u003Cdiv class=\"mt-tarot-result d-none\"\u003E\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t(L.result)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-tarot-reading\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-tarot-share\"\u003E\u003Cdiv class=\"btn btn-dark\" data-act=\"copy\"\u003E\u003Ci class=\"fa fa-copy\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.copy)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-act=\"share\"\u003E\u003Ci class=\"fa fa-share-alt\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.share)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-act=\"png\"\u003E\u003Ci class=\"fa fa-image\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.png)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-act=\"again\"\u003E\u003Ci class=\"fa fa-random\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(L.again)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cp class=\"text-muted small mt-3\"\u003E" + (pug_escape(null == (pug_interp = t(L.fun)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Ch2\u003E什麼是塔羅牌？\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E塔羅牌共 78 張，分成 22 張大阿爾克那與 56 張小阿爾克那。大阿爾克那從「愚者」到「世界」，描繪人生的大主題與轉折；小阿爾克那分為權杖（火、行動）、聖杯（水、情感）、寶劍（風、思考）、錢幣（土、物質）四個花色，各有王牌到十的數字牌，以及侍者、騎士、王后、國王四張宮廷牌，對應日常生活的細節。\u003C\u002Fp\u003E\u003Cp\u003E每張牌抽出時可能是正位或逆位。正位通常是這張牌能量順暢的表現；逆位則代表能量受阻、過度、轉向內在或延遲，不一定是壞事。\u003C\u002Fp\u003E\u003Ch2\u003E牌陣說明\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-faq\"\u003E\u003Cdt\u003E單張牌\u003C\u002Fdt\u003E\u003Cdd\u003E最簡單的占卜，適合每日指引或一個明確的是非題。專注在這張牌的關鍵字與建議就好。\u003C\u002Fdd\u003E\u003Cdt\u003E過去・現在・未來\u003C\u002Fdt\u003E\u003Cdd\u003E三張牌依序代表造成現況的原因、目前的狀態與接下來的走向，適合想看一件事來龍去脈的時候。\u003C\u002Fdd\u003E\u003Cdt\u003E凱爾特十字\u003C\u002Fdt\u003E\u003Cdd\u003E最經典的十張牌陣。中央兩張是現況與交叉的阻礙；下、左、上、右分別是根源、過去、目標與近未來；右側由下往上四張是自己、環境、希望與恐懼，以及最終結果。適合較複雜、需要全面檢視的問題。\u003C\u002Fdd\u003E\u003C\u002Fdl\u003E\u003Ch2\u003E常見問題\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-faq\"\u003E\u003Cdt\u003E線上抽牌準嗎？\u003C\u002Fdt\u003E\u003Cdd\u003E本頁以瀏覽器的亂數洗牌，每張牌與正逆位出現的機率相同。塔羅比較像是一面鏡子，幫你換個角度整理想法；請把結果當作參考與娛樂。\u003C\u002Fdd\u003E\u003Cdt\u003E同一個問題可以一直抽嗎？\u003C\u002Fdt\u003E\u003Cdd\u003E可以，但一般建議同一個問題靜下心抽一次就好，反覆抽到想要的答案，反而看不清自己的想法。\u003C\u002Fdd\u003E\u003Cdt\u003E抽到死神或高塔是不是很糟？\u003C\u002Fdt\u003E\u003Cdd\u003E不用害怕。死神多半代表結束與重生，高塔代表舊結構的瓦解，兩者都在提醒改變的時機到了。\u003C\u002Fdd\u003E\u003Cdt\u003E結果可以分享嗎？\u003C\u002Fdt\u003E\u003Cdd\u003E可以複製文字、分享連結（打開後會看到同樣的牌），或存成一張圖片。\u003C\u002Fdd\u003E\u003C\u002Fdl\u003E";
}
else
if (lng == "ja") {
pug_html = pug_html + "\u003Ch2\u003Eタロットとは\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003Eタロットは全部で78枚。22枚の大アルカナと56枚の小アルカナに分かれます。「愚者」から「世界」までの大アルカナは人生の大きなテーマや転機を、小アルカナはワンド（火・行動）、カップ（水・感情）、ソード（風・思考）、ペンタクル（地・物質）の4つのスートで、エースから10までの数札と、ペイジ・ナイト・クイーン・キングのコートカードが日常の細かな出来事を表します。\u003C\u002Fp\u003E\u003Cp\u003Eカードは正位置か逆位置で出ます。正位置はそのカードの力が素直に表れた状態、逆位置は力が滞る・行き過ぎる・内側に向かう・遅れるといった状態で、必ずしも悪い意味ではありません。\u003C\u002Fp\u003E\u003Ch2\u003Eスプレッド（展開法）\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-faq\"\u003E\u003Cdt\u003E1枚引き\u003C\u002Fdt\u003E\u003Cdd\u003Eいちばんシンプルな占い方。今日のメッセージや、はっきりした質問に向いています。キーワードとアドバイスに注目しましょう。\u003C\u002Fdd\u003E\u003Cdt\u003E過去・現在・未来\u003C\u002Fdt\u003E\u003Cdd\u003E3枚で、今の状況に至った背景、いまの状態、この先の流れを見ます。物事の流れをつかみたいときに。\u003C\u002Fdd\u003E\u003Cdt\u003Eケルト十字\u003C\u002Fdt\u003E\u003Cdd\u003E10枚を使う代表的なスプレッド。中央の2枚が現状と交差する障害、その下・左・上・右が根底・過去・目標・近い未来、右側の縦の列が下から本人・周囲・願望と恐れ・最終結果です。複雑な悩みをじっくり見たいときに。\u003C\u002Fdd\u003E\u003C\u002Fdl\u003E\u003Ch2\u003Eよくある質問\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-faq\"\u003E\u003Cdt\u003Eオンラインのタロットは当たりますか？\u003C\u002Fdt\u003E\u003Cdd\u003Eこのページはブラウザの乱数でシャッフルしており、どのカードも正逆も同じ確率で出ます。タロットは考えを整理するための鏡のようなもの。結果は参考・娯楽として楽しんでください。\u003C\u002Fdd\u003E\u003Cdt\u003E同じ質問で何度も引いていいですか？\u003C\u002Fdt\u003E\u003Cdd\u003E引くことはできますが、同じ質問は気持ちを落ち着けて一度だけ引くのがおすすめです。望む答えが出るまで引き直すと、かえって自分の気持ちが見えにくくなります。\u003C\u002Fdd\u003E\u003Cdt\u003E死神や塔が出たら悪い意味ですか？\u003C\u002Fdt\u003E\u003Cdd\u003E怖がる必要はありません。死神は終わりと再生、塔は古い枠組みが崩れることを表し、どちらも変化のタイミングを知らせるカードです。\u003C\u002Fdd\u003E\u003Cdt\u003E結果をシェアできますか？\u003C\u002Fdt\u003E\u003Cdd\u003Eテキストのコピー、リンクのシェア（開くと同じカードが表示されます）、画像での保存ができます。\u003C\u002Fdd\u003E\u003C\u002Fdl\u003E";
}
else {
pug_html = pug_html + "\u003Ch2\u003EWhat Is Tarot?\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EA tarot deck has 78 cards: 22 Major Arcana and 56 Minor Arcana. The Major Arcana, from The Fool to The World, describe life's big themes and turning points. The Minor Arcana come in four suits, Wands (fire, action), Cups (water, feelings), Swords (air, thought) and Pentacles (earth, material life), each with Ace to Ten plus four court cards: Page, Knight, Queen and King.\u003C\u002Fp\u003E\u003Cp\u003EEach card can land upright or reversed. Upright shows the card's energy flowing freely; reversed points to energy that is blocked, overdone, turned inward or delayed, which is not necessarily bad.\u003C\u002Fp\u003E\u003Ch2\u003ETarot Spreads Explained\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-faq\"\u003E\u003Cdt\u003EOne card\u003C\u002Fdt\u003E\u003Cdd\u003EThe simplest reading, good for a daily message or a single clear question. Focus on the keywords and the advice.\u003C\u002Fdd\u003E\u003Cdt\u003EPast, Present, Future\u003C\u002Fdt\u003E\u003Cdd\u003EThree cards show what led to the situation, where it stands now and where it is heading. Useful when you want to see how a story unfolds.\u003C\u002Fdd\u003E\u003Cdt\u003ECeltic Cross\u003C\u002Fdt\u003E\u003Cdd\u003EThe classic ten-card spread. The two center cards are the present and what crosses it; below, left, above and right are the foundation, recent past, goal and near future; the column on the right, from bottom to top, shows yourself, your environment, hopes and fears, and the outcome. Best for complex questions.\u003C\u002Fdd\u003E\u003C\u002Fdl\u003E\u003Ch2\u003EFAQ\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdl class=\"mt-tarot-faq\"\u003E\u003Cdt\u003EIs an online tarot reading accurate?\u003C\u002Fdt\u003E\u003Cdd\u003EThe cards here are shuffled with your browser's random number generator, so every card and orientation is equally likely. Tarot works best as a mirror for your own thinking; treat the result as a prompt for reflection and for fun.\u003C\u002Fdd\u003E\u003Cdt\u003ECan I ask the same question again?\u003C\u002Fdt\u003E\u003Cdd\u003EYou can, but it is usually better to ask once with a calm mind. Drawing until you get the answer you want makes it harder to hear what you really think.\u003C\u002Fdd\u003E\u003Cdt\u003EIs it bad to draw Death or The Tower?\u003C\u002Fdt\u003E\u003Cdd\u003ENot at all. Death usually means an ending that makes room for something new, and The Tower means an old structure falling away. Both say it is time for change.\u003C\u002Fdd\u003E\u003Cdt\u003ECan I share my reading?\u003C\u002Fdt\u003E\u003Cdd\u003EYes. Copy the text, share a link that shows the same cards, or save the reading as an image.\u003C\u002Fdd\u003E\u003C\u002Fdl\u003E";
}
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t(L.all)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
pug_mixins["cardList"]();
pug_html = pug_html + "\u003Cp class=\"text-muted small mt-4\"\u003E" + (pug_escape(null == (pug_interp = t(L.art)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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
      for (var pug_index16 = 0, $$l = $$obj.length; pug_index16 < $$l; pug_index16++) {
        var c = $$obj[pug_index16];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index17 = 0, $$l = $$obj.length; pug_index17 < $$l; pug_index17++) {
        var i = $$obj[pug_index17];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index17 in $$obj) {
      $$l++;
      var i = $$obj[pug_index17];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index16 in $$obj) {
      $$l++;
      var c = $$obj[pug_index16];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index18 = 0, $$l = $$obj.length; pug_index18 < $$l; pug_index18++) {
        var i = $$obj[pug_index18];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index18 in $$obj) {
      $$l++;
      var i = $$obj[pug_index18];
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
      for (var pug_index19 = 0, $$l = $$obj.length; pug_index19 < $$l; pug_index19++) {
        var p = $$obj[pug_index19];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index19 in $$obj) {
      $$l++;
      var p = $$obj[pug_index19];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-bottom\"\u003E\u003Cspan\u003E&copy; 2018 ~ \u003Cspan class=\"mt-year\"\u003E2026\u003C\u002Fspan\u003E Maketext.io\u003C\u002Fspan\u003E\u003Cspan class=\"mt-foot-links\"\u003E\u003Ca href=\"\u002Ftos\"\u003ETerms of Use\u003C\u002Fa\u003E\u003Ca href=\"\u002Fprivacy\"\u003EPrivacy Policy\u003C\u002Fa\u003E\u003Ca href=\"\u002Farticles\u002Fawesome-text-makers\u002F\"\u003EAwesome Text Makers\u003C\u002Fa\u003E\u003Ca href=\"mailto:contact@maketext.io\"\u003EContact\u003C\u002Fa\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003EArray.from(document.querySelectorAll('.mt-year')).map(function(n) { n.textContent = new Date().getFullYear(); });\u003C\u002Fscript\u003E";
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
if (!card) {
pug_html = pug_html + "\u003Cscript id=\"mt-tarot-data\" type=\"application\u002Fjson\"\u003E" + (null == (pug_interp = data) ? "" : pug_interp) + "\u003C\u002Fscript\u003E\u003Cscript src=\"\u002Fjs\u002Ftarot\u002Findex.js\"\u003E\u003C\u002Fscript\u003E";
}
pug_html = pug_html + "\u003C\u002Fbody\u003E\u003C\u002Fhtml\u003E";
    }.call(this, "Array" in locals_for_with ?
        locals_for_with.Array :
        typeof Array !== 'undefined' ? Array : undefined, "IMG" in locals_for_with ?
        locals_for_with.IMG :
        typeof IMG !== 'undefined' ? IMG : undefined, "JSON" in locals_for_with ?
        locals_for_with.JSON :
        typeof JSON !== 'undefined' ? JSON : undefined, "L" in locals_for_with ?
        locals_for_with.L :
        typeof L !== 'undefined' ? L : undefined, "Object" in locals_for_with ?
        locals_for_with.Object :
        typeof Object !== 'undefined' ? Object : undefined, "SPREADS" in locals_for_with ?
        locals_for_with.SPREADS :
        typeof SPREADS !== 'undefined' ? SPREADS : undefined, "alternates" in locals_for_with ?
        locals_for_with.alternates :
        typeof alternates !== 'undefined' ? alternates : undefined, "asseturl" in locals_for_with ?
        locals_for_with.asseturl :
        typeof asseturl !== 'undefined' ? asseturl : undefined, "b64img" in locals_for_with ?
        locals_for_with.b64img :
        typeof b64img !== 'undefined' ? b64img : undefined, "blockLoader" in locals_for_with ?
        locals_for_with.blockLoader :
        typeof blockLoader !== 'undefined' ? blockLoader : undefined, "bundleurl" in locals_for_with ?
        locals_for_with.bundleurl :
        typeof bundleurl !== 'undefined' ? bundleurl : undefined, "c" in locals_for_with ?
        locals_for_with.c :
        typeof c !== 'undefined' ? c : undefined, "card" in locals_for_with ?
        locals_for_with.card :
        typeof card !== 'undefined' ? card : undefined, "cards" in locals_for_with ?
        locals_for_with.cards :
        typeof cards !== 'undefined' ? cards : undefined, "cn" in locals_for_with ?
        locals_for_with.cn :
        typeof cn !== 'undefined' ? cn : undefined, "cssLoader" in locals_for_with ?
        locals_for_with.cssLoader :
        typeof cssLoader !== 'undefined' ? cssLoader : undefined, "data" in locals_for_with ?
        locals_for_with.data :
        typeof data !== 'undefined' ? data : undefined, "debug" in locals_for_with ?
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
        typeof gaIds !== 'undefined' ? gaIds : undefined, "groupOf" in locals_for_with ?
        locals_for_with.groupOf :
        typeof groupOf !== 'undefined' ? groupOf : undefined, "h1" in locals_for_with ?
        locals_for_with.h1 :
        typeof h1 !== 'undefined' ? h1 : undefined, "hashfile" in locals_for_with ?
        locals_for_with.hashfile :
        typeof hashfile !== 'undefined' ? hashfile : undefined, "idx" in locals_for_with ?
        locals_for_with.idx :
        typeof idx !== 'undefined' ? idx : undefined, "images" in locals_for_with ?
        locals_for_with.images :
        typeof images !== 'undefined' ? images : undefined, "libLoader" in locals_for_with ?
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
        typeof navActive !== 'undefined' ? navActive : undefined, "noindex" in locals_for_with ?
        locals_for_with.noindex :
        typeof noindex !== 'undefined' ? noindex : undefined, "ogLng" in locals_for_with ?
        locals_for_with.ogLng :
        typeof ogLng !== 'undefined' ? ogLng : undefined, "ogLocale" in locals_for_with ?
        locals_for_with.ogLocale :
        typeof ogLocale !== 'undefined' ? ogLocale : undefined, "page" in locals_for_with ?
        locals_for_with.page :
        typeof page !== 'undefined' ? page : undefined, "pageUrl" in locals_for_with ?
        locals_for_with.pageUrl :
        typeof pageUrl !== 'undefined' ? pageUrl : undefined, "scriptLoader" in locals_for_with ?
        locals_for_with.scriptLoader :
        typeof scriptLoader !== 'undefined' ? scriptLoader : undefined, "secPath" in locals_for_with ?
        locals_for_with.secPath :
        typeof secPath !== 'undefined' ? secPath : undefined, "section" in locals_for_with ?
        locals_for_with.section :
        typeof section !== 'undefined' ? section : undefined, "slugs" in locals_for_with ?
        locals_for_with.slugs :
        typeof slugs !== 'undefined' ? slugs : undefined, "sub" in locals_for_with ?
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