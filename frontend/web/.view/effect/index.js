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
    
    (function (Array, JSON, Object, alternates, asseturl, b64img, blockLoader, bundleurl, c, cssLoader, debug, decache, defer, description, effect, escape, favicon, footCols, footPartners, gaIds, hashfile, images, isApi, libLoader, lng, lngName, lngShort, lngTag, md5, mtEffectList, mtNav, mtResources, mtSizes, nav, navActive, noindex, ogLng, ogLocale, page, pageUrl, scriptLoader, secPath, section, sub, thumb, thumbnail, title, url, version, webapp) {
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
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var o = $$obj[pug_index0];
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
    for (var pug_index0 in $$obj) {
      $$l++;
      var o = $$obj[pug_index0];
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
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var o = $$obj[pug_index1];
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
    for (var pug_index1 in $$obj) {
      $$l++;
      var o = $$obj[pug_index1];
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













pug_mixins["slider"] = pug_interp = function(size){
var block = (this && this.block), attributes = (this && this.attributes) || {};
if(!size) size = "sm"
pug_html = pug_html + "\u003Cdiv class=\"up irs-input\"\u003E\u003Cinput" + (pug_attr("class", pug_classes(["form-control","form-control-" + size], [false,true]), false, true)+" default-switch=\"false\"") + "\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["color-input"] = pug_interp = function(name,size){
var block = (this && this.block), attributes = (this && this.attributes) || {};
if(!size) size = "sm"
pug_html = pug_html + "\u003Cdiv class=\"color\"\u003E\u003Cinput" + (pug_attr("class", pug_classes(["form-control","form-control-" + size], [false,true]), false, true)+pug_attr("name", name, true, true)+" value=\"#f0f0f0\" data-classname=\"no-button compact-palette flat\" data-toggle=\"colorpicker\" data-context=\"random\" data-exclusive=\"true\"") + "\u003E\u003Cdiv class=\"inner\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["x-icon"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Csvg class=\"mt-x-icon\" viewBox=\"0 0 24 24\" width=\"0.9em\" height=\"0.9em\"\u003E\u003Cpath fill=\"currentColor\" d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fsvg\u003E";
};
title = effect.label + " Text Effect #" + effect.no + " - Free Online Generator in SVG / PNG · maketext.io";
description = (effect.desc ? effect.desc + " " : "") + "Make " + effect.label.toLowerCase() + " text effect online, customize colors and fonts, and download it as SVG, PNG, JPG, WEBP or GIF.";
url = "https://maketext.io/effect/" + effect.key + "/";
webapp = "maketext.io " + effect.label + " Text Effect Generator";
//- 有自己網址的效果 ( effect.yaml 的 page )
if (effect.key == "font-to-svg") {
  title = "Font to SVG Converter - Turn Text into SVG Paths with 800+ Fonts · maketext.io";
  webapp = "maketext.io Font to SVG Converter";
  description = "Convert text in any of 800+ free fonts into SVG paths online. Pick a font, type your text and download an SVG ( or transparent PNG ) with an optional outline, ready for Figma, Illustrator, Cricut or the web.";
}
if (effect.page) { url = "https://maketext.io" + effect.page; }
thumbnail = "https://maketext.io/assets/og/" + effect.key + ".jpg";
thumb = {type: "image/jpeg", width: "1200", height: "630"};
var pageUrl = url
pug_html = pug_html + "\u003Chead prefix=\"og: http:\u002F\u002Fogp.me\u002Fns#\"\u003E";
if (!debug) {
var gaIds = ["G-9220DQ9M90"]
pug_html = pug_html + "\u003Cscript" + (pug_attr("async", true, true, true)+pug_attr("src", "https://www.googletagmanager.com/gtag/js?id=" + gaIds[0], true, true)) + "\u003E\u003C\u002Fscript\u003E\u003Cscript\u003Ewindow.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\u003C\u002Fscript\u003E";
// iterate gaIds
;(function(){
  var $$obj = gaIds;
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var id = $$obj[pug_index2];
pug_html = pug_html + "\u003Cscript\u003Egtag('config', '" + (pug_escape(null == (pug_interp = id) ? "" : pug_interp)) + "');\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var id = $$obj[pug_index2];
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
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var a = $$obj[pug_index3];
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug_attr("hreflang", lngTag[a.lng], true, true)+pug_attr("href", a.href, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index3 in $$obj) {
      $$l++;
      var a = $$obj[pug_index3];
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
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var n = $$obj[pug_index4];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var i = $$obj[pug_index5];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var i = $$obj[pug_index5];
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
    for (var pug_index4 in $$obj) {
      $$l++;
      var n = $$obj[pug_index4];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index6 = 0, $$l = $$obj.length; pug_index6 < $$l; pug_index6++) {
        var i = $$obj[pug_index6];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index6 in $$obj) {
      $$l++;
      var i = $$obj[pug_index6];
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
      for (var pug_index7 = 0, $$l = $$obj.length; pug_index7 < $$l; pug_index7++) {
        var l = $$obj[pug_index7];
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
    for (var pug_index7 in $$obj) {
      $$l++;
      var l = $$obj[pug_index7];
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
var isApi = false
pug_mixins["xfc"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv class=\"xfc toolbar d-flex flex-column h-100\"\u003E\u003Cdiv class=\"xfc-head d-flex px-3 py-2 border-bottom\"\u003E\u003Cdiv class=\"mr-2 text-left\"\u003E\u003Cdiv" + (" class=\"text-muted\""+" style=\"font-size:12px\""+pug_attr("t", true, true, true)) + "\u003ECategory\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown\"\u003E\u003Cdiv class=\"btn btn-sm btn-outline-secondary dropdown-toggle text-capitalize\" ld=\"cur-cat\" style=\"min-width:5em\" data-toggle=\"dropdown\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown-menu shadow-sm\" style=\"max-height:50vh;overscroll-behavior:contain;overflow-y:scroll\"\u003E\u003Cdiv class=\"dropdown-item text-capitalize\" ld-each=\"category\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mr-2 text-left\"\u003E\u003Cdiv" + (" class=\"text-muted\""+" style=\"font-size:12px\""+pug_attr("t", true, true, true)) + "\u003ESubset\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown mr-2\"\u003E\u003Cdiv class=\"btn btn-sm btn-outline-secondary dropdown-toggle text-capitalize\" ld=\"cur-subset\" style=\"min-width:5em\" data-toggle=\"dropdown\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown-menu shadow-sm\" style=\"max-height:50vh;overscroll-behavior:contain;overflow-y:scroll\"\u003E\u003Cdiv class=\"dropdown-item text-capitalize\" ld-each=\"subset\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"flex-grow-1 text-left\"\u003E\u003Cdiv" + (" class=\"text-muted\""+" style=\"font-size:12px\""+pug_attr("t", true, true, true)) + "\u003EName\u003C\u002Fdiv\u003E\u003Cinput class=\"form-control form-control-sm\" ld=\"search\" placeholder=\"Search...\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"text-nowrap\"\u003E\u003Cdiv class=\"text-muted\" style=\"font-size:12px\"\u003E&nbsp;\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"btn btn-sm btn-text mx-2\""+pug_attr("t", true, true, true)) + "\u003Eor\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-sm btn-outline-secondary btn-upload\" ld=\"upload-button\"\u003E\u003Cspan" + (pug_attr("t", true, true, true)) + "\u003EUse Your Own Font\u003C\u002Fspan\u003E\u003Cinput type=\"file\" ld=\"upload\"\u003E\u003Ci class=\"i-lock ml-2\"\u003E\u003C\u002Fi\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ml-2\"\u003E\u003Cdiv class=\"text-muted\" style=\"font-size:12px\"\u003E&nbsp;\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"btn btn-sm btn-outline-secondary\""+pug_attr("t", true, true, true)+" ld=\"cancel\"") + "\u003ECancel\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"xfc-content flex-grow-1\" style=\"overflow-y:hidden\"\u003E\u003Cdiv ld=\"font-list\" style=\"max-height:100%\"\u003E\u003Cdiv class=\"xfc-font\" ld-each=\"font\"\u003E\u003Cdiv class=\"preview\" ld=\"preview\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"name\" ld=\"name\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
};
pug_html = pug_html + "\u003Ctemplate id=\"mt-xfc-tpl\"\u003E\u003Cdiv class=\"mt-xfc-panel\"\u003E";
pug_mixins["xfc"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Ftemplate\u003E";



























pug_mixins["ldpe"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv class=\"ldp\"\u003E\u003Cdiv class=\"name\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"colors\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"edit\"\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"row\"\u003E\u003Cdiv class=\"col-sm-6 mb-2\"\u003E\u003Cdiv class=\"ldcolorpicker no-border no-palette\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-sm-6 mb-2\"\u003E\u003Cdiv class=\"d-flex g-2 mb-2\"\u003E\u003Cdiv class=\"w-50\"\u003E\u003Cselect class=\"form-control form-control-local-sm\" value=\"rgb\"\u003E\u003Coption value=\"rgb\"\u003ERGB\u003C\u002Foption\u003E\u003Coption value=\"hsl\"\u003EHSL\u003C\u002Foption\u003E\u003Coption value=\"hcl\"\u003EHCL\u003C\u002Foption\u003E\u003C\u002Fselect\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"w-100\"\u003E\u003Cinput class=\"form-control form-control-local-sm value\" placeholder=\"Hex Value\" data-tag=\"hex\" style=\"margin:0\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
var configs = [["Red", "Green", "Blue", "rgb", "active"], ["Hue", "Saturation", "Luminance", "hsl",""], ["Hue", "Chroma", "Luminance", "hcl",""]];
// iterate configs
;(function(){
  var $$obj = configs;
  if ('number' == typeof $$obj.length) {
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var config = $$obj[pug_index10];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["config","g-2",config[4]], [false,false,true]), false, true)+pug_attr("data-tag", config[3], true, true)) + "\u003E\u003Cdiv class=\"w-100\"\u003E\u003Cdiv class=\"label-group\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = config[0]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cinput" + (" class=\"ldrs sm auto\""+pug_attr("data-tag", config[3] + "-" + config[0][0].toLowerCase(), true, true)) + "\u003E\u003Cdiv class=\"label-group\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = config[1]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cinput" + (" class=\"ldrs sm auto\""+pug_attr("data-tag", config[3] + "-" + config[1][0].toLowerCase(), true, true)) + "\u003E\u003Cdiv class=\"label-group\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = config[2]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cinput" + (" class=\"ldrs sm auto\""+pug_attr("data-tag", config[3] + "-" + config[2][0].toLowerCase(), true, true)) + "\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"w-50\"\u003E\u003Cinput" + (" class=\"value form-control form-control-local-sm\""+pug_attr("data-tag", config[3] + "-" + config[0][0].toLowerCase(), true, true)) + "\u003E\u003Cinput" + (" class=\"value form-control form-control-local-sm\""+pug_attr("data-tag", config[3] + "-" + config[1][0].toLowerCase(), true, true)) + "\u003E\u003Cinput" + (" class=\"value form-control form-control-local-sm\""+pug_attr("data-tag", config[3] + "-" + config[2][0].toLowerCase(), true, true)) + "\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index10 in $$obj) {
      $$l++;
      var config = $$obj[pug_index10];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["config","g-2",config[4]], [false,false,true]), false, true)+pug_attr("data-tag", config[3], true, true)) + "\u003E\u003Cdiv class=\"w-100\"\u003E\u003Cdiv class=\"label-group\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = config[0]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cinput" + (" class=\"ldrs sm auto\""+pug_attr("data-tag", config[3] + "-" + config[0][0].toLowerCase(), true, true)) + "\u003E\u003Cdiv class=\"label-group\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = config[1]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cinput" + (" class=\"ldrs sm auto\""+pug_attr("data-tag", config[3] + "-" + config[1][0].toLowerCase(), true, true)) + "\u003E\u003Cdiv class=\"label-group\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = config[2]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cinput" + (" class=\"ldrs sm auto\""+pug_attr("data-tag", config[3] + "-" + config[2][0].toLowerCase(), true, true)) + "\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"w-50\"\u003E\u003Cinput" + (" class=\"value form-control form-control-local-sm\""+pug_attr("data-tag", config[3] + "-" + config[0][0].toLowerCase(), true, true)) + "\u003E\u003Cinput" + (" class=\"value form-control form-control-local-sm\""+pug_attr("data-tag", config[3] + "-" + config[1][0].toLowerCase(), true, true)) + "\u003E\u003Cinput" + (" class=\"value form-control form-control-local-sm\""+pug_attr("data-tag", config[3] + "-" + config[2][0].toLowerCase(), true, true)) + "\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"my-2\"\u003E\u003Cinput class=\"form-control form-control-local-sm\" data-tag=\"tag\" placeholder=\"Comma separated tags for this color\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["ldpp"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv" + (" class=\"ldpp\""+pug_attr("ldpp", true, true, true)) + "\u003E\u003Cdiv class=\"header d-flex justify-content-center flex-wrap g-2\"\u003E\u003Cdiv style=\"white-space:nowrap;flex:3 0 auto;width:10em\"\u003E\u003Cdiv class=\"input-group\"\u003E\u003Cinput class=\"form-control\" data-tag=\"search\"\u003E\u003Cdiv class=\"input-group-append\"\u003E\u003Cdiv class=\"btn btn-outline-dark dropdown-toggle\" data-toggle=\"dropdown\"\u003E\u003Cspan t=\"filter\"\u003E&nbsp;\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown-menu shadow-sm\" data-tag=\"categories\"\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"\"\u003E\u003Cspan t=\"all\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-divider\"\u003E\u003C\u002Fdiv\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"artwork\"\u003E\u003Cspan t=\"artwork\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"brand\"\u003E\u003Cspan t=\"brand\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"concept\"\u003E\u003Cspan t=\"concept\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-divider\"\u003E\u003C\u002Fdiv\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"gradient\"\u003E\u003Cspan t=\"gradient\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"qualitative\"\u003E\u003Cspan t=\"qualitative\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"diverging\"\u003E\u003Cspan t=\"diverging\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-cat=\"colorbrew\"\u003E\u003Cspan t=\"colorbrew\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"d-none d-md-block\" style=\"flex:5 0 1px\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"d-flex justify-content-end text-nowrap\" style=\"flex:1 0 auto;width:fit-content\"\u003E\u003Cdiv class=\"btn btn-primary\" data-panel=\"view\"\u003E\u003Cspan t=\"view\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-text\" data-panel=\"mypal\"\u003E\u003Cspan t=\"my pals\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-text\" data-panel=\"edit\"\u003E\u003Cspan t=\"edit\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"panels\"\u003E\u003Cdiv class=\"panel active clusterize-scroll\" data-panel=\"view\" style=\"max-height:600px\"\u003E\u003Cdiv class=\"inner clusterize-content\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"panel clusterize-scroll\" data-panel=\"mypal\" style=\"max-height:600px\"\u003E\u003Cdiv class=\"inner clusterize-content\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-primary btn-block ld-over-inverse btn-load\"\u003E\u003Cspan t=\"load more\"\u003E\u003C\u002Fspan\u003E\u003Cdiv class=\"ld ldld ldbtn sm\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"panel\" data-panel=\"edit\"\u003E";
pug_mixins["ldpe"]();
pug_html = pug_html + "\u003Cdiv class=\"foot\"\u003E\u003Chr class=\"mt-0 mb-3\"\u003E\u003Cdiv class=\"d-flex g-1 flex-wrap\"\u003E\u003Cdiv class=\"d-flex g-1 flex-grow-1\"\u003E\u003Cdiv class=\"btn btn-outline-secondary flex-grow-1\" data-action=\"undo\"\u003E\u003Cspan t=\"undo\"\u003E\u003C\u002Fspan\u003E \u003Ci class=\"i-undo\"\u003E\u003C\u002Fi\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-secondary flex-grow-1\" data-action=\"paste\"\u003E\u003Cspan t=\"paste\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"d-none d-md-block\" style=\"flex:10 0 auto\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"d-flex g-1 flex-grow-1\"\u003E\u003Cdiv class=\"btn btn-primary flex-grow-1\" data-action=\"use\"\u003E\u003Cspan t=\"use this palette\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-secondary ld-ext-right flex-grow-1\" data-action=\"save\"\u003E\u003Cspan t=\"save as asset\"\u003E\u003C\u002Fspan\u003E\u003Cdiv class=\"ld ldld ldbtn sm\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
pug_html = pug_html + "\u003Cdiv class=\"ldcv default-size\" id=\"palette-picker\"\u003E\u003Cdiv class=\"base\"\u003E\u003Cdiv class=\"inner ldpp\"\u003E";
pug_mixins["ldpp"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ldcv\" id=\"pattern-picker\"\u003E\u003Cdiv class=\"base\"\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"p-4\"\u003E\u003Ch5 class=\"mb-1\"\u003EPattern Fill\u003C\u002Fh5\u003E\u003Cdiv class=\"small text-muted mb-3\"\u003Efill the text with an animated pattern. download as GIF to keep the animation.\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-pattern-grid\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-3 d-flex align-items-center\"\u003E\u003Clabel class=\"btn btn-sm btn-outline-dark mb-0\"\u003Eupload a GIF ...\u003Cinput class=\"d-none\" type=\"file\" accept=\"image\u002Fgif,image\u002Fpng,image\u002Fjpeg,image\u002Fwebp\"\u003E\u003C\u002Flabel\u003E\u003Cdiv style=\"flex:1 1 auto\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-sm btn-outline-secondary\" data-ldcv-set=\"\"\u003Eclose\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ldcv\" id=\"share-panel\"\u003E\u003Cdiv class=\"base\"\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"p-4\"\u003E\u003Ch5 class=\"mb-1\"\u003EShare\u003C\u002Fh5\u003E\u003Cdiv class=\"small text-muted mb-3\"\u003Ethis link opens the editor with the current effect, text and settings.\u003C\u002Fdiv\u003E\u003Cdiv class=\"d-flex\"\u003E\u003Cinput" + (" class=\"form-control form-control-sm\""+pug_attr("readonly", true, true, true)) + "\u003E\u003Cdiv class=\"btn btn-sm btn-dark ml-2 mt-share-copy has-tips manual\"\u003ECopy\u003Cdiv class=\"hover-tip tip-sm tip-fit top\"\u003Ecopied!\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-3 d-flex align-items-center\"\u003E\u003Ca class=\"btn btn-sm btn-outline-dark mr-2 mt-share-x\" target=\"_blank\" rel=\"noopener\"\u003E";
pug_mixins["x-icon"]();
pug_html = pug_html + "\u003C\u002Fa\u003E\u003Ca class=\"btn btn-sm btn-outline-dark mt-share-fb\" target=\"_blank\" rel=\"noopener\"\u003E\u003Ci class=\"fa fa-facebook\"\u003E\u003C\u002Fi\u003E\u003C\u002Fa\u003E\u003Cdiv style=\"flex:1 1 auto\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-sm btn-outline-secondary\" data-ldcv-set=\"\"\u003Eclose\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ldcv\" id=\"svg-code-panel\"\u003E\u003Cdiv class=\"base\"\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"p-4\"\u003E\u003Ch5 class=\"mb-1\"\u003ESVG Code\u003C\u002Fh5\u003E\u003Cdiv class=\"small text-muted mb-3\"\u003Ethe text is converted into paths. paste it into your html, or save it as an .svg file.\u003C\u002Fdiv\u003E\u003Ctextarea" + (" class=\"form-control form-control-sm mt-svg-code\""+pug_attr("readonly", true, true, true)+" rows=\"8\" spellcheck=\"false\"") + "\u003E\u003C\u002Ftextarea\u003E\u003Cdiv class=\"mt-3 d-flex align-items-center\"\u003E\u003Cdiv class=\"btn btn-sm btn-dark mt-svg-code-copy has-tips manual\" onclick=\"convert.codeCopy()\"\u003ECopy\u003Cdiv class=\"hover-tip tip-sm tip-fit top\"\u003Ecopied!\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv style=\"flex:1 1 auto\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-sm btn-outline-secondary\" data-ldcv-set=\"\"\u003Eclose\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"ldcv\" id=\"frames-panel\"\u003E\u003Cdiv class=\"base\"\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"p-4\"\u003E\u003Ch5 class=\"mb-1\"\u003EAnimation\u003C\u002Fh5\u003E\u003Cdiv class=\"small text-muted mb-3\"\u003Eeach frame is shown for the time below, then the animation loops.\u003C\u002Fdiv\u003E\u003Cdiv class=\"small mb-1\"\u003Eseconds per frame\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-frames-intervals btn-group d-flex mb-2\"\u003E";
// iterate [0.3, 0.5, 0.8, 1, 1.5, 2, 3]
;(function(){
  var $$obj = [0.3, 0.5, 0.8, 1, 1.5, 2, 3];
  if ('number' == typeof $$obj.length) {
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var t = $$obj[pug_index11];
pug_html = pug_html + "\u003Cdiv" + (" class=\"btn btn-sm btn-outline-dark\""+pug_attr("data-ms", t * 1000, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t + "s") ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var t = $$obj[pug_index11];
pug_html = pug_html + "\u003Cdiv" + (" class=\"btn btn-sm btn-outline-dark\""+pug_attr("data-ms", t * 1000, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t + "s") ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"small text-muted mb-3\"\u003Etotal \u003Cspan class=\"mt-frames-total\"\u003E\u003C\u002Fspan\u003E for \u003Cspan class=\"mt-frames-count\"\u003E\u003C\u002Fspan\u003E frames\u003C\u002Fdiv\u003E\u003Cdiv class=\"d-flex align-items-center\"\u003E\u003Cdiv class=\"btn btn-dark mt-frames-go\"\u003ECreate\u003C\u002Fdiv\u003E\u003Cdiv style=\"flex:1 1 auto\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-secondary\" data-ldcv-set=\"\"\u003Ecancel\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"modal\" id=\"download\"\u003E\u003Cdiv class=\"card\"\u003E\u003Cdiv class=\"card-body\"\u003E\u003Ch4\u003EGenerated Image\u003C\u002Fh4\u003E\u003Csmall class=\"gray\"\u003Eclick the download button to download\u003C\u002Fsmall\u003E\u003Cdiv class=\"mt-download-progress\"\u003E\u003Cdiv class=\"progress\"\u003E\u003Cdiv class=\"progress-bar progress-bar-striped progress-bar-animated\" style=\"width:0%\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"small text-muted mt-2 mt-download-progress-text\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"result\"\u003E\u003Cimg\u003E\u003Cvideo" + (" class=\"d-none\""+pug_attr("autoplay", true, true, true)+pug_attr("loop", true, true, true)+pug_attr("muted", true, true, true)+pug_attr("playsinline", true, true, true)+pug_attr("controls", true, true, true)) + "\u003E\u003C\u002Fvideo\u003E\u003C\u002Fdiv\u003E\u003Chr\u003E\u003Cdiv class=\"mt-download-btns\"\u003E\u003Ca class=\"btn btn-lg btn-outline-success mt-download-save\" href=\"#\" download=\"\"\u003EDownload\u003C\u002Fa\u003E\u003Cdiv class=\"btn btn-lg btn-outline-dark mt-download-copy d-none has-tips manual\" onclick=\"convert.copy()\"\u003E\u003Ci class=\"fa fa-clipboard\"\u003E\u003C\u002Fi\u003E Copy Image\u003Cdiv class=\"hover-tip tip-sm tip-fit top\"\u003Ecopied!\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-lg btn-outline-dark mt-download-share d-none\" onclick=\"convert.share()\"\u003E\u003Ci class=\"fa fa-share-square-o\"\u003E\u003C\u002Fi\u003E Share Image\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-lg btn-outline-secondary\" onclick=\"$('#download').modal('hide')\"\u003EClose\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-download-anim small text-muted mt-3\"\u003Ewant it animated? try the \u003Ca href=\"https:\u002F\u002Floading.io\u002Fanimation\u002Ftext\u002F\" target=\"_blank\" rel=\"noopener\"\u003Eanimated text maker on loading.io\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"editor-option-sample\" style=\"display:none\"\u003E\u003Cdiv class=\"col-sm col-4\" id=\"editor-option-sample-color\"\u003E\u003Clabel\u003EColor\u003C\u002Flabel\u003E";
pug_mixins["color-input"]('color');
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-sm col-4\" id=\"editor-option-sample-number\"\u003E\u003Clabel\u003ENumber\u003C\u002Flabel\u003E";
pug_mixins["slider"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"editor\"\u003E\u003Ca class=\"mt-editor-logo\" href=\"\u002F\" title=\"maketext.io - cool text generator\" onclick=\"if(location.pathname=='\u002F'){editor.toggle(false);window.scrollTo({top:0,behavior:'smooth'});return false;}\"\u003E\u003Cimg src=\"\u002Fassets\u002Fimg\u002Flogo.png\" width=\"32\" height=\"32\" alt=\"maketext.io\"\u003E\u003C\u002Fa\u003E\u003Cdiv class=\"config\"\u003E\u003Cdiv class=\"row\" style=\"max-width:1024px;margin:auto\"\u003E\u003Cdiv class=\"col-6 col-sm-3\"\u003E\u003Clabel\u003EText\u003C\u002Flabel\u003E\u003Cdiv class=\"mt-text-box\"\u003E\u003Ctextarea class=\"form-control form-control-sm\" id=\"text-input\" rows=\"1\" spellcheck=\"false\"\u003EHello World!\u003C\u002Ftextarea\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-6 col-sm-3\"\u003E\u003Clabel\u003EFont\u003C\u002Flabel\u003E\u003Cdiv class=\"d-flex\"\u003E\u003Cdiv class=\"btn btn-sm btn-outline-dark text-truncate\" onclick=\"chooseFont()\" style=\"flex:1 1 auto;min-width:0\"\u003E\u003Cspan id=\"font-name\"\u003EChoose ...\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-sm btn-outline-dark ml-1 d-none\" id=\"font-reset\" onclick=\"resetFont()\" title=\"use each effect's own font\"\u003E&#x21ba;\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-4 col-sm-2\" id=\"font-size-slider\"\u003E\u003Clabel\u003EFont Size\u003C\u002Flabel\u003E";
pug_mixins["slider"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-4 col-sm-2\" id=\"line-height-slider\"\u003E\u003Clabel\u003ELine Height\u003C\u002Flabel\u003E";
pug_mixins["slider"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-4 col-sm-2\" id=\"letter-spacing-slider\"\u003E\u003Clabel\u003ELetter Spacing\u003C\u002Flabel\u003E";
pug_mixins["slider"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-6 col-sm-2\"\u003E\u003Clabel\u003EBackground\u003C\u002Flabel\u003E";
pug_mixins["color-input"]('background');
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-6 col-sm-2 adv\" id=\"palette-btn\"\u003E\u003Clabel\u003EPalette\u003C\u002Flabel\u003E\u003Cdiv class=\"palette\" onclick=\"pickPalette()\"\u003E";
// iterate ['#f00','#0f0','#00f','#0ff']
;(function(){
  var $$obj = ['#f00','#0f0','#00f','#0ff'];
  if ('number' == typeof $$obj.length) {
      for (var pug_index12 = 0, $$l = $$obj.length; pug_index12 < $$l; pug_index12++) {
        var i = $$obj[pug_index12];
pug_html = pug_html + "\u003Cdiv" + (" class=\"color\""+pug_attr("style", pug_style("background:" + i), true, true)) + "\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index12 in $$obj) {
      $$l++;
      var i = $$obj[pug_index12];
pug_html = pug_html + "\u003Cdiv" + (" class=\"color\""+pug_attr("style", pug_style("background:" + i), true, true)) + "\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"col-12 col-sm-8 row adv\" id=\"editor-custom-options\" style=\"margin-left:0;padding:0\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cbr\u003E\u003Cdiv id=\"cooltext\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"footer text-center\"\u003E\u003Cdiv class=\"inline-block text-left mr-3 mt-export-opt\" id=\"export-padding-slider\"\u003E\u003Clabel\u003EPadding\u003C\u002Flabel\u003E";
pug_mixins["slider"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
var mtSizes = [
  {key: "youtube-thumbnail", name: "YouTube Thumbnail", w: 1280, h: 720, page: true},
  {key: "instagram-post", name: "Instagram Post", w: 1080, h: 1080, page: true},
  {key: "instagram-portrait", name: "Instagram Portrait", w: 1080, h: 1350},
  {key: "story", name: "Story / Reels", w: 1080, h: 1920, page: true},
  {key: "x-header", name: "X ( Twitter ) Header", w: 1500, h: 500, page: true},
  {key: "facebook-cover", name: "Facebook Cover", w: 851, h: 315},
  {key: "twitch-banner", name: "Twitch Banner", w: 1200, h: 480, page: true},
  {key: "sticker", name: "Sticker", w: 512, h: 512, page: true}
];
pug_html = pug_html + "\u003Cdiv class=\"inline-block text-left mr-3 mt-export-opt mt-export-size\"\u003E\u003Clabel\u003ESize\u003C\u002Flabel\u003E\u003Cdiv class=\"dropup\" id=\"export-size\"\u003E\u003Cdiv class=\"btn btn-outline-dark dropdown-toggle text-truncate\" data-toggle=\"dropdown\"\u003EFit to text\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown-menu\"\u003E\u003Ca class=\"dropdown-item\" href=\"#\" data-value=\"\" data-name=\"Fit to text\"\u003EFit to text\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-divider\"\u003E\u003C\u002Fdiv\u003E";
// iterate mtSizes
;(function(){
  var $$obj = mtSizes;
  if ('number' == typeof $$obj.length) {
      for (var pug_index13 = 0, $$l = $$obj.length; pug_index13 < $$l; pug_index13++) {
        var s = $$obj[pug_index13];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item\""+" href=\"#\""+pug_attr("data-value", s.key, true, true)+pug_attr("data-name", s.name, true, true)+pug_attr("data-w", s.w, true, true)+pug_attr("data-h", s.h, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = s.name) ? "" : pug_interp)) + " \u003Csmall class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = s.w) ? "" : pug_interp)) + "×" + (pug_escape(null == (pug_interp = s.h) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index13 in $$obj) {
      $$l++;
      var s = $$obj[pug_index13];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item\""+" href=\"#\""+pug_attr("data-value", s.key, true, true)+pug_attr("data-name", s.name, true, true)+pug_attr("data-w", s.w, true, true)+pug_attr("data-h", s.h, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = s.name) ? "" : pug_interp)) + " \u003Csmall class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = s.w) ? "" : pug_interp)) + "×" + (pug_escape(null == (pug_interp = s.h) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inline-block text-left mr-2 mt-export-opt mt-export-scale\"\u003E\u003Clabel\u003EScale\u003C\u002Flabel\u003E\u003Cselect class=\"form-control\" id=\"export-scale\"\u003E\u003Coption value=\"1\"\u003E1x\u003C\u002Foption\u003E\u003Coption value=\"2\"\u003E2x\u003C\u002Foption\u003E\u003Coption value=\"3\"\u003E3x\u003C\u002Foption\u003E\u003C\u002Fselect\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inline-block text-left\"\u003E\u003Clabel\u003EDownload As ...\u003C\u002Flabel\u003E\u003Cdiv class=\"block mr-2\" style=\"display:inline-block\"\u003E\u003C!-- NOTE: editor-download-btn will be queried with API users--\u003E\u003Cdiv class=\"btn-group dropup\" id=\"editor-download-btn\"\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-type=\"svg\" onclick=\"convert.svg()\"\u003ESVG\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-type=\"png\" onclick=\"convert.png()\"\u003EPNG\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark dropdown-toggle dropdown-toggle-split\" data-toggle=\"dropdown\" style=\"flex-grow:0\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"dropdown-menu dropdown-menu-right\"\u003E\u003Ch6 class=\"dropdown-header mt-frames-menu\" style=\"display:none\"\u003EThis frame ( \u003Cspan class=\"mt-frames-cur\"\u003E\u003C\u002Fspan\u003E )\u003C\u002Fh6\u003E";
// iterate ["png", "jpg", "webp", "gif"]
;(function(){
  var $$obj = ["png", "jpg", "webp", "gif"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index14 = 0, $$l = $$obj.length; pug_index14 < $$l; pug_index14++) {
        var f = $$obj[pug_index14];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item\""+" href=\"#\""+pug_attr("data-type", f, true, true)+pug_attr("onclick", "convert.raster('" + f + "');return false", true, true)) + "\u003E" + (pug_escape(null == (pug_interp = f.toUpperCase()) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index14 in $$obj) {
      $$l++;
      var f = $$obj[pug_index14];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item\""+" href=\"#\""+pug_attr("data-type", f, true, true)+pug_attr("onclick", "convert.raster('" + f + "');return false", true, true)) + "\u003E" + (pug_escape(null == (pug_interp = f.toUpperCase()) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

// iterate ["mp4", "webm"]
;(function(){
  var $$obj = ["mp4", "webm"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index15 = 0, $$l = $$obj.length; pug_index15 < $$l; pug_index15++) {
        var f = $$obj[pug_index15];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item d-none\""+" href=\"#\""+pug_attr("data-type", f, true, true)+" data-anim=\"\""+pug_attr("onclick", "convert.video('" + f + "');return false", true, true)) + "\u003E" + (pug_escape(null == (pug_interp = f.toUpperCase()) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index15 in $$obj) {
      $$l++;
      var f = $$obj[pug_index15];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item d-none\""+" href=\"#\""+pug_attr("data-type", f, true, true)+" data-anim=\"\""+pug_attr("onclick", "convert.video('" + f + "');return false", true, true)) + "\u003E" + (pug_escape(null == (pug_interp = f.toUpperCase()) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cdiv class=\"mt-frames-menu\" style=\"display:none\"\u003E\u003Cdiv class=\"dropdown-divider\"\u003E\u003C\u002Fdiv\u003E\u003Ch6 class=\"dropdown-header\"\u003EAll \u003Cspan class=\"mt-frames-count\"\u003E\u003C\u002Fspan\u003E frames\u003C\u002Fh6\u003E";
// iterate [["gif", "GIF animation"], ["webp", "WebP animation"], ["mp4", "MP4 video"], ["webm", "WebM video ( transparent )"], ["zip", "PNG images ( zip )"]]
;(function(){
  var $$obj = [["gif", "GIF animation"], ["webp", "WebP animation"], ["mp4", "MP4 video"], ["webm", "WebM video ( transparent )"], ["zip", "PNG images ( zip )"]];
  if ('number' == typeof $$obj.length) {
      for (var pug_index16 = 0, $$l = $$obj.length; pug_index16 < $$l; pug_index16++) {
        var f = $$obj[pug_index16];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item mt-frames-item-all\""+" href=\"#\""+pug_attr("data-type", f[0], true, true)+pug_attr("onclick", "mtFrames.export('" + f[0] + "');return false", true, true)) + "\u003E" + (pug_escape(null == (pug_interp = f[1]) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index16 in $$obj) {
      $$l++;
      var f = $$obj[pug_index16];
pug_html = pug_html + "\u003Ca" + (" class=\"dropdown-item mt-frames-item-all\""+" href=\"#\""+pug_attr("data-type", f[0], true, true)+pug_attr("onclick", "mtFrames.export('" + f[0] + "');return false", true, true)) + "\u003E" + (pug_escape(null == (pug_interp = f[1]) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inline-block\"\u003E\u003Clabel\u003E&nbsp;\u003C\u002Flabel\u003E\u003Cbr\u003E\u003Cdiv class=\"btn btn-outline-dark mr-2 d-none\" id=\"editor-reset-offset\" onclick=\"mtFrame.reset()\" title=\"reset text position\"\u003E&#x21ba; Position\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark mr-2\" onclick=\"editor.toggle(false)\"\u003E\u003Cbig style=\"line-height:1em\"\u003E&times;\u003C\u002Fbig\u003E Close\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark mr-2\" onclick=\"mtShare.open()\"\u003E\u003Ci class=\"fa fa-share-alt\"\u003E\u003C\u002Fi\u003E Share\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark mr-2 d-none\" id=\"editor-svg-code-btn\" onclick=\"convert.code()\"\u003E&lt;\u002F&gt; SVG Code\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-drag-hint\"\u003Edrag the text to adjust its position\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Csvg style=\"height:0;display:inline;display:none\"\u003E\u003Cdefs\u003E\u003Cfilter id=\"cool\" x=\"-100%\" y=\"-100%\" width=\"300%\" height=\"300%\"\u003E\u003CfeGaussianBlur in=\"SourceGraphic\" stdDeviation=\"6\"\u003E\u003C\u002FfeGaussianBlur\u003E\u003CfeComponentTransfer\u003E\u003CfeFuncA type=\"linear\" slope=\"30\" intercept=\"-2\"\u003E\u003C\u002FfeFuncA\u003E\u003C\u002FfeComponentTransfer\u003E\u003CfeComposite operator=\"out\" in2=\"SourceAlpha\"\u003E\u003C\u002FfeComposite\u003E\u003C\u002Ffilter\u003E\u003Cfilter id=\"landing-h1\" x=\"-100%\" y=\"-100%\" width=\"300%\" height=\"300%\"\u003E\u003CfeMorphology operator=\"dilate\" radius=\"1\" result=\"dilate\"\u003E\u003C\u002FfeMorphology\u003E\u003CfeComposite operator=\"out\" in=\"dilate\" in2=\"SourceAlpha\" result=\"border\"\u003E\u003C\u002FfeComposite\u003E\u003CfeOffset dx=\"-3\" dy=\"-2\" result=\"offset\"\u003E\u003C\u002FfeOffset\u003E\u003CfeMerge\u003E\u003CfeMergeNode in=\"SourceGraphic\"\u003E\u003C\u002FfeMergeNode\u003E\u003CfeMergeNode in=\"offset\"\u003E\u003C\u002FfeMergeNode\u003E\u003C\u002FfeMerge\u003E\u003C\u002Ffilter\u003E\u003C\u002Fdefs\u003E\u003C\u002Fsvg\u003E";
if (effect) {
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-cbad-mini mt-cbad-left\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E";
if (effect.page) {
pug_html = pug_html + "\u003Cdiv class=\"subtitle\"\u003E" + (pug_escape(null == (pug_interp = effect.label) ? "" : pug_interp)) + " converter\u003C\u002Fdiv\u003E";
}
else {
pug_html = pug_html + "\u003Cdiv class=\"subtitle\"\u003Etext effect #" + (pug_escape(null == (pug_interp = effect.no) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Ch1\u003E" + (pug_escape(null == (pug_interp = effect.label) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E";
if (effect.desc) {
pug_html = pug_html + "\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = effect.desc) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Cdiv class=\"mt-effect-thumb\"\u003E\u003Cimg" + (pug_attr("src", "/assets/thumb/" + effect.key + ".webp", true, true)+pug_attr("alt", effect.label + (effect.page ? "" : " text effect"), true, true)) + "\u003E";
if (!effect.page) {
pug_html = pug_html + "\u003Ca" + (" class=\"mt-star\""+" href=\"#\""+pug_attr("data-star", effect.key, true, true)+" title=\"star this effect\"") + "\u003E&#9733;\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"widget\"\u003E\u003Cdiv class=\"input-group\"\u003E\u003Cinput class=\"form-control input-lg\" type=\"text\" placeholder=\"type your text here\"\u003E\u003Cdiv class=\"input-group-append\"\u003E\u003Cdiv" + (" class=\"btn btn-action btn-block\""+pug_attr("onclick", "openEffect(" + JSON.stringify(effect.key) + ")", true, true)) + "\u003E" + (pug_escape(null == (pug_interp = effect.page ? "Convert" : "Customize") ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cbr\u003E\u003Ca href=\"\u002F\"\u003Eor, browse all cool text effects\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
else {
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-cbad-mini mt-cbad-left\" id=\"landing\"\u003E";
if (!isApi) {
pug_html = pug_html + "\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Cdiv class=\"share\"\u003E\u003Cspan class=\"mr-2\"\u003Eshare with\u003C\u002Fspan\u003E\u003Ca class=\"mr-2\" href=\"https:\u002F\u002Fwww.facebook.com\u002Fsharer\u002Fsharer.php?u=https:\u002F\u002Fmaketext.io\" style=\"font-size:0.9em;margin-top:-3px\" target=\"_blank\"\u003Efacebook\u003C\u002Fa\u003E\u003Cspan class=\"mr-2\"\u003E\u002F\u003C\u002Fspan\u003E\u003Ca href=\"https:\u002F\u002Fx.com\u002Fintent\u002Fpost?url=https:\u002F\u002Fmaketext.io&amp;text=quick-browse%20cool%20text%20generator%3A%2090%2B%20effects%2C%20free%20PNG%20%2F%20SVG\" target=\"_blank\"\u003Ex\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (pug_attr("class", pug_classes(["inner",isApi ? "" : "mt-landing-inner"], [false,true]), false, true)) + "\u003E\u003Cdiv class=\"subtitle\"\u003ELet's make text cool again\u003C\u002Fdiv\u003E\u003Ch1\u003E\u003Cspan\u003ECool Text\u003C\u002Fspan\u003E \u003Cspan\u003EGenerator\u003C\u002Fspan\u003E\u003Cimg src=\"\u002Fassets\u002Fimg\u002Flanding\u002Fcool.png\"\u003E\u003C\u002Fh1\u003E";
pug_mixins["nbr"](isApi ? 2 : 1);
pug_html = pug_html + "\u003Cdiv class=\"widget\"\u003E\u003Cbig\u003EFirst, type some texts to start with:\u003C\u002Fbig\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Cdiv class=\"input-group\"\u003E\u003Cinput class=\"form-control input-lg\" type=\"text\" placeholder=\"for example, 'Cool Text!'\"\u003E\u003Cdiv class=\"input-group-append\"\u003E\u003Cdiv class=\"btn btn-action btn-block\" onclick=\"scrollto('#top')\"\u003EMake Text \u003Cspan class=\"cool\"\u003ECooler\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
if (isApi) {
pug_html = pug_html + "\u003Cbr\u003E\u003Ca href=\"\u002Ffancy\u002F\"\u003Eor, show me more copyable 𝕗𝕒𝕟𝕔𝕪 𝕥𝕖𝕩𝕥!!\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + "\u003Cdiv class=\"mt-landing-more\"\u003E\u003Ca class=\"mt-landing-card mt-landing-fancy\" href=\"\u002Ffancy\u002F\"\u003E\u003Cdiv class=\"mt-landing-show\"\u003E";
// iterate [["fancy-wings",105,-9,18.7,"#2563eb",12],["bold",206.5,-4.5,17.6,"#a21caf",12],["squared-dark",78,10.5,16.5,"#2563eb",12],["strike-mono",284.5,13,14.1,"#a21caf",12],["armenian",11.5,18,18.7,"#4c3a8a",12],["stars-between",-72,21,18.7,"#4c3a8a",12],["canadian2",249,24.5,14.4,"#2563eb",12],["fraktur",188,34,14.4,"#4c3a8a",12,2],["tai-viet",260.5,50,14.2,"#4c3a8a",12],["guillemets",96,51,17.3,"#db2777",0],["dots-below",6,64,13.4,"#4c3a8a",12],["fraktur",217,65.5,17,"#333",12],["sparkle",-33.5,75,18.7,"#333",12],["wave-line",382.5,76.5,14.4,"#4c3a8a",12],["tai-viet",75,78.5,15.4,"#2563eb",12],["zalgo",288,81.5,14.4,"#4c3a8a",12],["squared",231,94.5,15.9,"#2563eb",13,0,3.5],["royal-script",209,109.5,16.6,"#a21caf",12],["bridge",25,111,18.7,"#2563eb",12],["shell",394,116.5,14.4,"#a21caf",12],["brackets",181.4,123.8,12.2,"#a21caf",12]]
;(function(){
  var $$obj = [["fancy-wings",105,-9,18.7,"#2563eb",12],["bold",206.5,-4.5,17.6,"#a21caf",12],["squared-dark",78,10.5,16.5,"#2563eb",12],["strike-mono",284.5,13,14.1,"#a21caf",12],["armenian",11.5,18,18.7,"#4c3a8a",12],["stars-between",-72,21,18.7,"#4c3a8a",12],["canadian2",249,24.5,14.4,"#2563eb",12],["fraktur",188,34,14.4,"#4c3a8a",12,2],["tai-viet",260.5,50,14.2,"#4c3a8a",12],["guillemets",96,51,17.3,"#db2777",0],["dots-below",6,64,13.4,"#4c3a8a",12],["fraktur",217,65.5,17,"#333",12],["sparkle",-33.5,75,18.7,"#333",12],["wave-line",382.5,76.5,14.4,"#4c3a8a",12],["tai-viet",75,78.5,15.4,"#2563eb",12],["zalgo",288,81.5,14.4,"#4c3a8a",12],["squared",231,94.5,15.9,"#2563eb",13,0,3.5],["royal-script",209,109.5,16.6,"#a21caf",12],["bridge",25,111,18.7,"#2563eb",12],["shell",394,116.5,14.4,"#a21caf",12],["brackets",181.4,123.8,12.2,"#a21caf",12]];
  if ('number' == typeof $$obj.length) {
      for (var pug_index17 = 0, $$l = $$obj.length; pug_index17 < $$l; pug_index17++) {
        var f = $$obj[pug_index17];
pug_html = pug_html + "\u003Cspan" + (pug_attr("data-fancy", f[0], true, true)+pug_attr("style", pug_style(`left:calc(50% + ${f[1] - 136.5}px);top:${f[2]}px;font-size:${f[3]}px;color:${f[4]};transform:translate(-50%,-50%) rotate(${f[5]}deg)` + (f[6] ? `;z-index:${f[6]}` : "") + (f[7] ? `;letter-spacing:${f[7]}px` : "")), true, true)) + "\u003E\u003C\u002Fspan\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index17 in $$obj) {
      $$l++;
      var f = $$obj[pug_index17];
pug_html = pug_html + "\u003Cspan" + (pug_attr("data-fancy", f[0], true, true)+pug_attr("style", pug_style(`left:calc(50% + ${f[1] - 136.5}px);top:${f[2]}px;font-size:${f[3]}px;color:${f[4]};transform:translate(-50%,-50%) rotate(${f[5]}deg)` + (f[6] ? `;z-index:${f[6]}` : "") + (f[7] ? `;letter-spacing:${f[7]}px` : "")), true, true)) + "\u003E\u003C\u002Fspan\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cb\u003ECopyable Fancy Text \u003Ci class=\"fa fa-angle-right\"\u003E\u003C\u002Fi\u003E\u003C\u002Fb\u003E\u003Cspan\u003E100+ unicode styles to paste into Instagram, Discord and chats.\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"mt-landing-card mt-landing-prompts\" href=\"\u002Fprompts\u002F\"\u003E\u003Cdiv class=\"mt-landing-show\"\u003E";
// iterate ["fire-1", "balloon-1", "neon-1", "chocolate-1"]
;(function(){
  var $$obj = ["fire-1", "balloon-1", "neon-1", "chocolate-1"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index18 = 0, $$l = $$obj.length; pug_index18 < $$l; pug_index18++) {
        var k = $$obj[pug_index18];
pug_html = pug_html + "\u003Cimg" + (pug_attr("src", "/assets/prompts/" + k + ".sm.webp", true, true)+" alt=\"\" width=\"480\" height=\"270\" loading=\"lazy\"") + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index18 in $$obj) {
      $$l++;
      var k = $$obj[pug_index18];
pug_html = pug_html + "\u003Cimg" + (pug_attr("src", "/assets/prompts/" + k + ".sm.webp", true, true)+" alt=\"\" width=\"480\" height=\"270\" loading=\"lazy\"") + "\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cb\u003EAI Text Effect Prompts \u003Ci class=\"fa fa-angle-right\"\u003E\u003C\u002Fi\u003E\u003C\u002Fb\u003E\u003Cspan\u003EPrompts to generate 3D, fire, neon and candy text with any AI image generator.\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"mt-landing-card mt-landing-names\" href=\"\u002Fname-generator\u002F\"\u003E\u003Cdiv class=\"mt-landing-show\"\u003E";
// iterate ["gamer", "username", "fantasy", "chuuni"]
;(function(){
  var $$obj = ["gamer", "username", "fantasy", "chuuni"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index19 = 0, $$l = $$obj.length; pug_index19 < $$l; pug_index19++) {
        var k = $$obj[pug_index19];
pug_html = pug_html + "\u003Cimg" + (pug_attr("src", "/assets/name-generator/thumb/" + k + ".en.webp", true, true)+" alt=\"\" width=\"360\" height=\"200\" loading=\"lazy\"") + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index19 in $$obj) {
      $$l++;
      var k = $$obj[pug_index19];
pug_html = pug_html + "\u003Cimg" + (pug_attr("src", "/assets/name-generator/thumb/" + k + ".en.webp", true, true)+" alt=\"\" width=\"360\" height=\"200\" loading=\"lazy\"") + "\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cb\u003EName Generators \u003Ci class=\"fa fa-angle-right\"\u003E\u003C\u002Fi\u003E\u003C\u002Fb\u003E\u003Cspan\u003EGamer tags, usernames, fantasy and Japanese names, ready to copy.\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003E(function () {\n  var abc = \"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\", cp = String.fromCodePoint;\n  \u002F\u002F 對照表: 數學字母 ( 大寫起點, 數字起點, 例外 ) \u002F 連續碼位 \u002F 字串 ( 只給大寫則小寫同一組 )\n  var math = function (up, digit, holes) {\n    var m = {}, i;\n    for (i = 0; i \u003C 52; i++) m[abc[i]] = cp(up + i);\n    if (digit) for (i = 0; i \u003C 10; i++) m[abc[52 + i]] = cp(digit + i);\n    for (i in holes || {}) m[i] = holes[i];\n    return m;\n  };\n  var range = function (up) { var m = {}; for (var i = 0; i \u003C 26; i++) m[abc[i]] = m[abc[26 + i]] = cp(up + i); return m; };\n  var chars = function (s) { var m = {}; Array.from(s).forEach(function (c, i) { m[abc[i]] = m[abc[26 + i]] = c; }); return m; };\n  var map = function (m) { return function (t) { return Array.from(t).map(function (c) { return m[c] || c; }).join(\"\"); }; };\n  var each = function (l, r) { return function (t) { return Array.from(t).map(function (c) { return \u002F\\s\u002F.test(c) ? c : l + c + r; }).join(\"\"); }; };\n  var mark = function (code) { return each(\"\", cp(code)); };\n  var wrap = function (l, r) { return function (t) { return l + t + r; }; };\n  var between = function (s) { return function (t) { return t.split(\" \").map(function (w) { return Array.from(w).join(s); }).join(\" \"); }; };\n  var pipe = function (f, g) { return function (t) { return g(f(t)); }; };\n  var zalgo = function (t) {\n    var pick = function (a, b) { var s = \"\"; for (var n = 1 + Math.floor(Math.random() * 3); n \u003E 0; n--) s += cp(a + Math.floor(Math.random() * (b - a))); return s; };\n    return Array.from(t).map(function (c) { return \u002F\\s\u002F.test(c) ? c : c + pick(0x0300, 0x0315) + pick(0x0316, 0x0333); }).join(\"\");\n  };\n  var royal = wrap(\"꧁༺ \", \" ༻꧂\");\n  var styles = {\n    \"fancy-wings\": royal, bold: map(math(0x1D400, 0x1D7CE)), \"squared-dark\": map(range(0x1F170)), squared: map(range(0x1F130)),\n    \"strike-mono\": pipe(map(math(0x1D670, 0x1D7F6)), mark(0x0336)), armenian: map(chars(\"ǟɮƈɖɛʄɢɦɨʝӄʟʍռօքզʀֆȶʊʋաӼʏʐ\")),\n    \"stars-between\": between(\"☆\"), canadian2: map(chars(\"ᗅᗷᑕᗞᗴᖴᏀᕼᏆᒍᏦᏞᗰᑎᝪᑭᑫᖇᔑᎢᑌᐯᗯ᙭ᎩᏃ\")),\n    fraktur: map(math(0x1D504, null, {C: \"ℭ\", H: \"ℌ\", I: \"ℑ\", R: \"ℜ\", Z: \"ℨ\"})), \"tai-viet\": map(chars(\"ꪖ᥇ᥴᦔꫀᠻᧁꫝ꠸꠹ᛕꪶꪑꪀꪮρꪇ᥅𝘴𝓽ꪊꪜ᭙᥊ꪗɀ\")),\n    guillemets: wrap(\"« \", \" »\"), \"dots-below\": mark(0x0324), sparkle: wrap(\"✧･ﾟ: *✧･ﾟ:* \", \" *:･ﾟ✧*:･ﾟ✧\"),\n    \"wave-line\": wrap(\"¸„.-•~¹°”ˆ˜¨ \", \" ¨˜ˆ”°¹~•-.„¸\"), zalgo: zalgo, \"royal-script\": pipe(map(math(0x1D4D0)), royal),\n    bridge: mark(0x0346), shell: each(\"〔\", \"〕\"), brackets: each(\"【\", \"】\")\n  };\n  var conv = function (t, k) { return styles[k] ? styles[k](t) : t; };\n  var input = document.querySelector(\"#landing .widget input\");\n  var rows = Array.from(document.querySelectorAll(\".mt-landing-fancy [data-fancy]\"));\n  var update = function () {\n    var t = (input.value.trim() || \"Cool Text\").slice(0, 20);\n    rows.forEach(function (r) { r.textContent = conv(t, r.dataset.fancy); });\n  };\n  input.addEventListener(\"input\", update);\n  update();\n})();\u003C\u002Fscript\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Cdiv id=\"top\" style=\"transform:translate(0,-80px)\"\u003E\u003C\u002Fdiv\u003E\u003Cbr\u003E\u003Cdiv class=\"text-center\"\u003E\u003Cdiv class=\"big\"\u003EThen, pick an effect you'd like to use\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
if (!isApi) {
pug_html = pug_html + "\u003Cdiv class=\"mt-star-filter-wrap\"\u003E\u003Cdiv class=\"mt-star-filter text-center\"\u003E\u003Cdiv class=\"btn-group btn-group-sm\"\u003E\u003Ca class=\"btn btn-outline-dark active\" href=\"#\" data-star-filter=\"all\"\u003EAll Effects \u003Cspan class=\"mt-count\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003Ca class=\"btn btn-outline-dark\" href=\"#\" data-star-filter=\"starred\"\u003E&#9733; My Favorites \u003Cspan class=\"mt-count\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-star-empty text-center text-muted d-none\"\u003ENo favorites yet. Hover an effect and click its &#9733; to keep it here.\u003C\u002Fdiv\u003E";
}
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Cdiv class=\"gallery\" id=\"gallery\"\u003E\u003C\u002Fdiv\u003E";
pug_mixins["nbr"](2);
if (!isApi) {
pug_html = pug_html + "\u003Cdiv id=\"resources\"\u003E\u003Cdiv class=\"inner\"\u003E";
var mtResources = [
  {url: "/templates/", img: "/assets/img/resources/templates.webp", name: "Text Templates", desc: "thumbnails, posts, stories, headers and stickers, ready in the right size."},
  {url: "/fancy/", img: "/assets/img/resources/fancy.webp", name: "Fancy Text Generator", desc: "100+ 𝔣𝔞𝔫𝔠𝔶 unicode letter styles to copy & paste into Instagram, Discord and chats."},
  {url: "/font/", img: "/assets/img/resources/fonts.webp", name: "Free Fonts", desc: "preview 100 free fonts with your words and download them as PNG."},
  {url: "/font-to-svg/", img: "/assets/img/resources/font-to-svg.webp", name: "Font to SVG", desc: "turn letters into vector paths for Cricut, Figma and the web."},
  {url: "/articles/awesome-text-makers/", img: "/assets/img/articles/awesome-text-makers/cover.webp", name: "Awesome Text Makers", desc: "our hand-picked list of other great text tools."}
];
pug_html = pug_html + "\u003Cdiv class=\"mt-resources\"\u003E\u003Ch2\u003EMore Resources\u003C\u002Fh2\u003E\u003Cdiv class=\"mt-resource-grid\"\u003E";
// iterate mtResources
;(function(){
  var $$obj = mtResources;
  if ('number' == typeof $$obj.length) {
      for (var pug_index20 = 0, $$l = $$obj.length; pug_index20 < $$l; pug_index20++) {
        var r = $$obj[pug_index20];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-resource\""+pug_attr("href", r.url, true, true)) + "\u003E\u003Cimg" + (pug_attr("src", r.img, true, true)+pug_attr("alt", r.name, true, true)+" loading=\"lazy\" width=\"160\" height=\"100\"") + "\u003E\u003Cdiv\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = r.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cdiv class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = r.desc) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index20 in $$obj) {
      $$l++;
      var r = $$obj[pug_index20];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-resource\""+pug_attr("href", r.url, true, true)) + "\u003E\u003Cimg" + (pug_attr("src", r.img, true, true)+pug_attr("alt", r.name, true, true)+" loading=\"lazy\" width=\"160\" height=\"100\"") + "\u003E\u003Cdiv\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = r.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cdiv class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = r.desc) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

var mtEffectList = [{"key":"font-to-svg","label":"Font to SVG","desc":"Simply convert your text into SVG of the chosen font.","tags":["svg","vector","plain"],"page":"/font-to-svg/"},{"key":"juicy","no":117,"label":"Juicy Cartoon","desc":"Fat juicy cartoon letters with a glossy gradient, white rim and a chunky dark 3D base.","tags":["cartoon","game","kids","3d","bold","glossy"]},{"key":"cloud","no":116,"label":"Cloud","desc":"Fluffy white cloud letters floating in a bright blue sky.","tags":["sky","cloud","dreamy","kids","weather"]},{"key":"clay","no":115,"label":"Clay 3D","desc":"Soft matte 3D clay letters with gentle shading, like handmade plasticine.","tags":["3d","clay","cute","soft","kids","matte"]},{"key":"highlighter","no":114,"label":"Highlighter","desc":"Handwritten marker letters with a bright highlighter swash behind them on notebook paper.","tags":["school","notebook","handwriting","marker","study"]},{"key":"brick-neon","no":113,"label":"Neon on Brick","desc":"Pink neon script tubes glowing on a dark brick wall.","tags":["neon","bar","night","sign","brick","script"]},{"key":"frosted","no":112,"label":"Frosted Glass","desc":"Translucent frosted glass letters floating over soft colorful blobs.","tags":["glass","glassmorphism","modern","pastel","ui"]},{"key":"pumpkin","no":111,"label":"Pumpkin Night","desc":"Glowing ribbed pumpkin-orange letters under a night sky full of bats.","tags":["halloween","pumpkin","spooky","autumn","orange"]},{"key":"groovy","no":110,"label":"Groovy 70s","desc":"Wavy psychedelic 70s letters with warm stacked outlines.","tags":["70s","retro","groovy","hippie","psychedelic"]},{"key":"echo","no":109,"label":"Echo","desc":"Bold letters trailed by a stack of fading outline echoes.","tags":["retro","echo","outline","repeat","poster"]},{"key":"blood","no":108,"label":"Blood Drip","desc":"Horror letters dripping thin streaks of glossy dark red blood.","tags":["horror","halloween","blood","drip","scary"]},{"key":"iridescent","no":107,"label":"Iridescent","desc":"Holographic pearl-rainbow letters with a glossy sheen and a soft pink glow.","tags":["holographic","rainbow","y2k","pastel","shiny"]},{"key":"liquid-chrome","no":106,"label":"Liquid Chrome","desc":"Puffy Y2K liquid chrome letters with warped mirror reflections.","tags":["y2k","chrome","metal","liquid","silver","3d"]},{"key":"synthwave","no":105,"label":"Synthwave Grid","desc":"Retro 80s chrome letters glowing over a neon perspective grid at the horizon.","tags":["80s","retro","synthwave","neon","grid","outrun"]},{"key":"checker","no":104,"label":"Checkerboard","desc":"Y2K style letters filled with a black and white checkerboard and a bold pink offset shadow.","tags":["y2k","retro","checker","skate","pattern"]},{"key":"leopard","no":103,"label":"Leopard Print","desc":"Chunky letters wrapped in a wild leopard print with a dark outline.","tags":["animal","leopard","fashion","wild","pattern"]},{"key":"camo","no":102,"label":"Camouflage","desc":"Military stencil letters printed with a woodland camouflage pattern.","tags":["military","army","camo","gaming","outdoor"]},{"key":"sprinkles","no":101,"label":"Donut Sprinkles","desc":"Pink frosted donut letters topped with colorful candy sprinkles.","tags":["food","donut","sweet","cute","bakery"]},{"key":"underwater","no":100,"label":"Underwater","desc":"Wobbly aqua letters glowing under the sea with rising air bubbles.","tags":["water","ocean","sea","bubbles","summer"]},{"key":"sakura","no":99,"label":"Sakura","desc":"Elegant brush letters among drifting pink cherry blossom petals.","tags":["spring","flower","japanese","pink","romantic"]},{"key":"confetti","no":98,"label":"Confetti Party","desc":"Bold party letters with a thick white outline over a burst of colorful confetti.","tags":["party","birthday","celebration","confetti","colorful"]},{"key":"galaxy","no":97,"label":"Galaxy","desc":"Letters filled with a swirling purple nebula and tiny stars, glowing in deep space.","tags":["space","galaxy","stars","cosmic","purple"]},{"key":"love","no":96,"label":"Lovely Hearts","desc":"Sweet glossy pink letters with a white outline on a field of floating hearts.","tags":["love","valentine","heart","cute","pink","wedding"]},{"key":"rain","no":95,"label":"Rainy Day","desc":"Cool blue letters beaded with water drops in the falling rain.","tags":["rain","water","weather","drops","blue"]},{"key":"manga","no":94,"label":"Manga Burst","desc":"Comic letters bursting out of radiating manga speed lines.","tags":["comic","manga","anime","action","lines"]},{"key":"leather","no":93,"label":"Leather","desc":"Embossed leather letters with a pebbled grain and stitched edges.","tags":["texture","vintage","craft"]},{"key":"ghost","no":92,"label":"Ghost","desc":"Translucent wavy ghost letters floating in the dark with an eerie glow.","tags":["horror","halloween","glow"]},{"key":"pearl","no":91,"label":"Pearl","desc":"Lustrous pearl letters shimmering with soft pink and blue highlights.","tags":["elegant","glossy","wedding"]},{"key":"inline","no":90,"label":"Inline","desc":"Bold letters with a thin inline gap tracing the outline, like vintage signage.","tags":["retro","vintage","sign"]},{"key":"sunset","no":89,"label":"Sunset","desc":"Retro sunset gradient letters sliced by horizontal stripes toward the bottom.","tags":["retro","80s","gradient"]},{"key":"tape","no":88,"label":"Tape","desc":"Letters written on a strip of masking tape with rough torn edges.","tags":["paper","craft","label"]},{"key":"brushed","no":87,"label":"Brushed","desc":"Brushed aluminum letters with fine horizontal streaks and a polished bevel.","tags":["metal","silver","industrial"]},{"key":"marker","no":86,"label":"Marker","desc":"Thick felt marker letters scrawled on cardboard, with ink pooling at the edges.","tags":["handwritten","graffiti"]},{"key":"chocolate","no":85,"label":"Chocolate","desc":"Rich glossy chocolate letters with a thick molded edge.","tags":["food","sweet","3d"]},{"key":"terminal","no":84,"label":"Terminal","desc":"Glowing phosphor terminal text with scan lines, like an old CRT monitor.","tags":["tech","retro","gaming","glow"]},{"key":"hazard","no":83,"label":"Hazard","desc":"Industrial warning letters filled with yellow and black hazard stripes.","tags":["industrial","warning","sign"]},{"key":"honey","no":82,"label":"Honey","desc":"Golden translucent honey letters slowly dripping down.","tags":["food","sweet","drip","gold"]},{"key":"wood","no":81,"label":"Wood","desc":"Solid carved wood letters with natural grain and a beveled edge.","tags":["texture","nature","3d"]},{"key":"vaporwave","no":80,"label":"Vaporwave","desc":"Pastel pink-to-purple gradient letters with a hard cyan offset shadow, vaporwave style.","tags":["retro","80s","gradient","aesthetic"]},{"key":"ink","no":79,"label":"Ink","desc":"Fountain-pen ink soaking into paper, with feathered edges and a faint bleed.","tags":["handwritten","elegant","paper"]},{"key":"moss","no":78,"label":"Moss","desc":"Fuzzy green moss growing in the shape of the letters.","tags":["nature","green","texture"]},{"key":"denim","no":77,"label":"Denim","desc":"Blue denim letters with a diagonal twill weave and orange jeans stitching.","tags":["texture","fabric"]},{"key":"pencil","no":76,"label":"Pencil","desc":"Hand-colored pencil letters with paper grain showing through and a sketchy outline.","tags":["handwritten","kids","paper"]},{"key":"stone","no":75,"label":"Stone","desc":"Letters chiseled into rough stone, with a grainy texture and carved inner shadows.","tags":["texture","carved","ancient"]},{"key":"balloon","no":74,"label":"Balloon","desc":"Puffy inflated balloon letters with a glossy highlight and a soft shadow.","tags":["cute","party","3d","glossy"]},{"key":"rust","no":73,"label":"Rust","desc":"Weathered steel letters eaten by patches of orange rust.","tags":["metal","grunge","texture"]},{"key":"spray","no":72,"label":"Spray","desc":"Graffiti spray paint letters with soft edges and speckled overspray.","tags":["graffiti","street","grunge"]},{"key":"papercut","no":71,"label":"Papercut","desc":"Layered paper cut-out letters stacked in colored outlines with soft shadows.","tags":["paper","craft","colorful","3d"]},{"key":"electric","no":70,"label":"Electric","desc":"Letters crackling with blue electric arcs around the edges.","tags":["glow","energy","gaming"]},{"key":"glitter","no":69,"label":"Glitter","desc":"Gold script letters sprinkled with sparkling glitter.","tags":["gold","sparkle","party","script"]},{"key":"fuzzy","no":68,"label":"Fuzzy","desc":"Soft plush letters with fuzzy furry edges.","tags":["cute","soft","kids"]},{"key":"mosaic","no":67,"label":"Mosaic","desc":"Letters tiled with colorful ceramic mosaic squares.","tags":["colorful","tile","texture"]},{"key":"smoke","no":66,"label":"Smoke","desc":"Elegant letters dissolving into drifting wisps of smoke.","tags":["elegant","mysterious"]},{"key":"hatch","no":65,"label":"Hatch","desc":"Slab letters casting a long engraved-style hatched shadow.","tags":["shadow","vintage","engraved"]},{"key":"blueprint","no":64,"label":"Blueprint","desc":"White technical outline letters over a grid, like an architect blueprint.","tags":["tech","outline","grid"]},{"key":"led","no":63,"label":"Led","desc":"Glowing dot-matrix LED letters like a scoreboard sign.","tags":["sign","glow","sports","retro"]},{"key":"lava","no":62,"label":"Lava","desc":"Molten lava letters with glowing magma veins and a hot halo.","tags":["fire","hot","glow"]},{"key":"cookie","no":61,"label":"Cookie","desc":"Freshly baked cookie letters with a crumbly texture and chocolate chips.","tags":["food","sweet","cute"]},{"key":"glass","no":60,"label":"Glass","desc":"Clear glass letters with a bright rim and a glossy reflection.","tags":["glossy","transparent","clean"]},{"key":"typewriter","no":59,"label":"Typewriter","desc":"Old typewriter letters with rough inked edges and uneven ink.","tags":["retro","vintage","paper"]},{"key":"slime","no":58,"label":"Slime","desc":"Gooey green slime letters dripping down with a wet shine.","tags":["horror","halloween","drip","kids"]},{"key":"snow","no":57,"label":"Snow","desc":"Bold red letters with fluffy snow piled on top.","tags":["winter","christmas","holiday"]},{"key":"hologram","no":56,"label":"Hologram","desc":"Iridescent holographic letters with scan lines and a cyan glow.","tags":["tech","futuristic","glow","colorful"]},{"key":"embroidery","no":55,"label":"Embroidery","desc":"Satin-stitched thread letters with a dashed stitch border, like an embroidered patch.","tags":["fabric","craft","patch"]},{"key":"gummy","no":54,"label":"Gummy","desc":"Translucent jelly candy letters with a glossy highlight and a tinted shadow.","tags":["cute","candy","glossy"]},{"key":"speed","no":53,"label":"Speed","desc":"Italic racing letters with motion trails streaking behind them.","tags":["sports","racing","gaming"]},{"key":"watercolor","no":52,"label":"Watercolor","desc":"Script letters with soft blue and pink watercolor bleeds.","tags":["handwritten","script","art","soft"]},{"key":"candy-stripe","no":51,"label":"Candy Stripe","desc":"Rounded letters filled with red and white candy stripes and an outline.","tags":["candy","christmas","cute"]},{"key":"letterpress","no":50,"label":"Letterpress","desc":"Elegant serif letters pressed into textured paper.","tags":["elegant","paper","serif"]},{"key":"pixel","no":49,"label":"Pixel","desc":"Blocky 8-bit pixel letters with a hard drop shadow, like an arcade screen.","tags":["8-bit","gaming","retro"]},{"key":"chalk","no":48,"label":"Chalk","desc":"Grainy white chalk letters written on a green chalkboard.","tags":["school","handwritten","texture"]},{"key":"ice","no":47,"label":"Ice","desc":"Pale blue letters with a frosty cold glow on dark navy.","tags":["winter","cold","glow"]},{"key":"outline-rings","no":46,"label":"Outline Rings","desc":"Pink letters wrapped in two colored outline rings.","tags":["outline","colorful","retro"]},{"key":"pop-stack","no":45,"label":"Pop Stack","desc":"Retro script letters stacked in three offset color layers.","tags":["retro","colorful","shadow"]},{"key":"stamp","no":44,"label":"Stamp","desc":"Red rubber stamp letters with a worn, uneven ink texture.","tags":["grunge","label","vintage"]},{"key":"flame","no":43,"label":"Flame","desc":"Glowing letters engulfed in flickering orange flames.","tags":["fire","hot","glow"]},{"key":"sketch","no":42,"label":"Sketch","desc":"Hand-drawn pencil outline letters on cream paper.","tags":["handwritten","outline","paper"]},{"key":"long-shadow","no":41,"label":"Long Shadow","desc":"Flat white letters with a long diagonal shadow on teal.","tags":["flat","shadow","minimal"]},{"key":"bubble","no":40,"label":"Bubble","desc":"Soft puffy pink letters that look like inflated balloons.","tags":["cute","party","3d"]},{"key":"glitch","no":39,"label":"Glitch","desc":"Digital glitch letters with RGB splits and sliced scan lines.","tags":["tech","gaming","distorted"]},{"key":"retro-chrome","no":38,"label":"Retro Chrome","desc":"80s style chrome letters with a sunset gradient and a neon edge on deep purple.","tags":["80s","metal","retro","neon"]},{"key":"comic","no":37,"label":"Comic","desc":"Bold comic-book letters in yellow with a thick outline and a red drop shadow.","tags":["comic","cartoon","bold","kids"]},{"key":"extrude-glow","no":1,"label":"Extrude Glow","desc":"Bold letters with a solid 3D extrusion and a soft glowing shadow behind them.","tags":["3d","glow","bold"]},{"key":"hover","no":2,"label":"Hover","desc":"Light letters floating above the background, lifted by a soft drop shadow.","tags":["shadow","minimal","clean"]},{"key":"shiny","no":3,"label":"Shiny","desc":"Glossy candy-like letters with a bright highlight sweeping across the top.","tags":["glossy","candy","cute"]},{"key":"extrusion","no":4,"label":"Extrusion","desc":"Classic 3D block letters with a deep, solid side extrusion.","tags":["3d","bold","block"]},{"key":"vr","no":5,"label":"Vr","desc":"Red and blue channels split apart like anaglyph 3D for a retro VR look.","tags":["3d","anaglyph","retro"]},{"key":"stripes","no":6,"label":"Stripes","desc":"Soft pastel letters filled with fine diagonal stripes.","tags":["pastel","pattern","cute"]},{"key":"hole","no":7,"label":"Hole","desc":"Letters punched into the surface, with an inner shadow that makes them look carved in.","tags":["carved","minimal","emboss"]},{"key":"jagged","no":8,"label":"Jagged","desc":"Dark letters with rough, torn edges as if cut out with a blunt blade.","tags":["grunge","horror","torn"]},{"key":"vintage","no":9,"label":"Vintage","desc":"Retro poster lettering with a thick offset shadow on aged paper.","tags":["retro","vintage","poster"]},{"key":"outline","no":10,"label":"Outline","desc":"Clean double outline letters with a hollow center.","tags":["outline","minimal","hollow"]},{"key":"stripe-bk","no":11,"label":"Stripe Bk","desc":"Warm orange letters with a soft glow, standing on a striped backdrop.","tags":["retro","glow","warm"]},{"key":"sticker","no":12,"label":"Sticker","desc":"Letters with a thick white border, like a die-cut sticker.","tags":["sticker","cute","outline"]},{"key":"reflect","no":13,"label":"Reflect","desc":"Golden letters with a glossy reflection across the face.","tags":["gold","glossy","luxury"]},{"key":"raise","no":14,"label":"Raise","desc":"Light letters raised from the page with subtle embossed edges.","tags":["emboss","minimal","clean"]},{"key":"offset","no":15,"label":"Offset","desc":"Colorful misregistered layers offset from each other, like a slipped print.","tags":["colorful","print","retro"]},{"key":"goldstamp","no":16,"label":"Goldstamp","desc":"Foil-stamped gold letters with a slightly worn metallic texture.","tags":["gold","luxury","foil"]},{"key":"halftone","no":17,"label":"Halftone","desc":"Letters filled with a gradient halftone dot pattern.","tags":["pop art","comic","pattern","retro"]},{"key":"crystal","no":18,"label":"Crystal","desc":"Icy translucent letters with a cool glow on a dark background.","tags":["ice","glow","cold"]},{"key":"golden","no":19,"label":"Golden","desc":"Warm gold letters with a soft bevel and shine.","tags":["gold","luxury","3d"]},{"key":"liquid","no":20,"label":"Liquid","desc":"Wavy blue letters that ripple and smear as if seen through water.","tags":["water","wavy","distorted"]},{"key":"scratch","no":21,"label":"Scratch","desc":"Black and white letters covered with rough scratches and strokes.","tags":["grunge","distressed","black and white"]},{"key":"neon","no":22,"label":"Neon","desc":"Bright green neon tube letters with a soft glow.","tags":["neon","glow","sign"]},{"key":"metal-beveled","no":23,"label":"Metal Beveled","desc":"Brushed metal letters with a sharp beveled edge.","tags":["metal","3d","silver"]},{"key":"stain","no":24,"label":"Stain","desc":"Letters smudged with a purple ink stain texture.","tags":["ink","grunge","texture"]},{"key":"metal","no":25,"label":"Metal","desc":"Gray metallic letters pressed into a matching metal plate.","tags":["metal","industrial","silver"]},{"key":"marble","no":26,"label":"Marble","desc":"Letters filled with a warm orange marble texture.","tags":["texture","stone","elegant"]},{"key":"incredible","no":27,"label":"Incredible","desc":"Comic-book headline letters in yellow with a heavy black outline on red.","tags":["comic","superhero","bold"]},{"key":"rainbow","no":28,"label":"Rainbow","desc":"Letters filled with a vivid rainbow gradient and a soft shadow.","tags":["rainbow","colorful","pride"]},{"key":"lego","no":29,"label":"Lego","desc":"Chunky toy-brick letters with a bold outline on a red base.","tags":["toy","kids","block"]},{"key":"shadow","no":30,"label":"Shadow","desc":"Yellow letters casting a long flat shadow on a teal background.","tags":["flat","shadow","retro"]},{"key":"gradow","no":31,"label":"Gradow","desc":"Letters with a magenta to cyan gradient and a matching colored shadow.","tags":["gradient","colorful","shadow"]},{"key":"gradient","no":32,"label":"Gradient","desc":"Letters filled with a smooth magenta to cyan gradient.","tags":["gradient","colorful","modern"]},{"key":"glowing","no":33,"label":"Glowing","desc":"Mint letters glowing brightly against a dark background.","tags":["glow","neon"]},{"key":"crack","no":34,"label":"Crack","desc":"Letters with a cracked surface texture and a dark brown outline.","tags":["grunge","cracked","texture"]},{"key":"christmas","no":35,"label":"Christmas","desc":"Red and white candy cane stripes for a festive holiday look.","tags":["christmas","holiday","candy"]},{"key":"cake","no":36,"label":"Cake","desc":"Yellow letters with a frosting-like edge on a caramel background.","tags":["food","birthday","sweet"]}]
pug_html = pug_html + "\u003Ca class=\"mt-resource mt-resource-effects\" href=\"#all-effects\"\u003E\u003Cimg src=\"\u002Fassets\u002Fimg\u002Fresources\u002Feffects.webp\" alt=\"all text effects\" loading=\"lazy\" width=\"160\" height=\"100\"\u003E\u003Cdiv\u003E\u003Cb\u003EAll " + (pug_escape(null == (pug_interp = mtEffectList.filter(function(d) { return !d.page; }).length) ? "" : pug_interp)) + " Text Effects\u003C\u002Fb\u003E\u003Cdiv class=\"text-muted\"\u003Esearch every effect by name or style, like neon, 3d, retro or food.\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E";
var mtEffectList = [{"key":"font-to-svg","label":"Font to SVG","desc":"Simply convert your text into SVG of the chosen font.","tags":["svg","vector","plain"],"page":"/font-to-svg/"},{"key":"juicy","no":117,"label":"Juicy Cartoon","desc":"Fat juicy cartoon letters with a glossy gradient, white rim and a chunky dark 3D base.","tags":["cartoon","game","kids","3d","bold","glossy"]},{"key":"cloud","no":116,"label":"Cloud","desc":"Fluffy white cloud letters floating in a bright blue sky.","tags":["sky","cloud","dreamy","kids","weather"]},{"key":"clay","no":115,"label":"Clay 3D","desc":"Soft matte 3D clay letters with gentle shading, like handmade plasticine.","tags":["3d","clay","cute","soft","kids","matte"]},{"key":"highlighter","no":114,"label":"Highlighter","desc":"Handwritten marker letters with a bright highlighter swash behind them on notebook paper.","tags":["school","notebook","handwriting","marker","study"]},{"key":"brick-neon","no":113,"label":"Neon on Brick","desc":"Pink neon script tubes glowing on a dark brick wall.","tags":["neon","bar","night","sign","brick","script"]},{"key":"frosted","no":112,"label":"Frosted Glass","desc":"Translucent frosted glass letters floating over soft colorful blobs.","tags":["glass","glassmorphism","modern","pastel","ui"]},{"key":"pumpkin","no":111,"label":"Pumpkin Night","desc":"Glowing ribbed pumpkin-orange letters under a night sky full of bats.","tags":["halloween","pumpkin","spooky","autumn","orange"]},{"key":"groovy","no":110,"label":"Groovy 70s","desc":"Wavy psychedelic 70s letters with warm stacked outlines.","tags":["70s","retro","groovy","hippie","psychedelic"]},{"key":"echo","no":109,"label":"Echo","desc":"Bold letters trailed by a stack of fading outline echoes.","tags":["retro","echo","outline","repeat","poster"]},{"key":"blood","no":108,"label":"Blood Drip","desc":"Horror letters dripping thin streaks of glossy dark red blood.","tags":["horror","halloween","blood","drip","scary"]},{"key":"iridescent","no":107,"label":"Iridescent","desc":"Holographic pearl-rainbow letters with a glossy sheen and a soft pink glow.","tags":["holographic","rainbow","y2k","pastel","shiny"]},{"key":"liquid-chrome","no":106,"label":"Liquid Chrome","desc":"Puffy Y2K liquid chrome letters with warped mirror reflections.","tags":["y2k","chrome","metal","liquid","silver","3d"]},{"key":"synthwave","no":105,"label":"Synthwave Grid","desc":"Retro 80s chrome letters glowing over a neon perspective grid at the horizon.","tags":["80s","retro","synthwave","neon","grid","outrun"]},{"key":"checker","no":104,"label":"Checkerboard","desc":"Y2K style letters filled with a black and white checkerboard and a bold pink offset shadow.","tags":["y2k","retro","checker","skate","pattern"]},{"key":"leopard","no":103,"label":"Leopard Print","desc":"Chunky letters wrapped in a wild leopard print with a dark outline.","tags":["animal","leopard","fashion","wild","pattern"]},{"key":"camo","no":102,"label":"Camouflage","desc":"Military stencil letters printed with a woodland camouflage pattern.","tags":["military","army","camo","gaming","outdoor"]},{"key":"sprinkles","no":101,"label":"Donut Sprinkles","desc":"Pink frosted donut letters topped with colorful candy sprinkles.","tags":["food","donut","sweet","cute","bakery"]},{"key":"underwater","no":100,"label":"Underwater","desc":"Wobbly aqua letters glowing under the sea with rising air bubbles.","tags":["water","ocean","sea","bubbles","summer"]},{"key":"sakura","no":99,"label":"Sakura","desc":"Elegant brush letters among drifting pink cherry blossom petals.","tags":["spring","flower","japanese","pink","romantic"]},{"key":"confetti","no":98,"label":"Confetti Party","desc":"Bold party letters with a thick white outline over a burst of colorful confetti.","tags":["party","birthday","celebration","confetti","colorful"]},{"key":"galaxy","no":97,"label":"Galaxy","desc":"Letters filled with a swirling purple nebula and tiny stars, glowing in deep space.","tags":["space","galaxy","stars","cosmic","purple"]},{"key":"love","no":96,"label":"Lovely Hearts","desc":"Sweet glossy pink letters with a white outline on a field of floating hearts.","tags":["love","valentine","heart","cute","pink","wedding"]},{"key":"rain","no":95,"label":"Rainy Day","desc":"Cool blue letters beaded with water drops in the falling rain.","tags":["rain","water","weather","drops","blue"]},{"key":"manga","no":94,"label":"Manga Burst","desc":"Comic letters bursting out of radiating manga speed lines.","tags":["comic","manga","anime","action","lines"]},{"key":"leather","no":93,"label":"Leather","desc":"Embossed leather letters with a pebbled grain and stitched edges.","tags":["texture","vintage","craft"]},{"key":"ghost","no":92,"label":"Ghost","desc":"Translucent wavy ghost letters floating in the dark with an eerie glow.","tags":["horror","halloween","glow"]},{"key":"pearl","no":91,"label":"Pearl","desc":"Lustrous pearl letters shimmering with soft pink and blue highlights.","tags":["elegant","glossy","wedding"]},{"key":"inline","no":90,"label":"Inline","desc":"Bold letters with a thin inline gap tracing the outline, like vintage signage.","tags":["retro","vintage","sign"]},{"key":"sunset","no":89,"label":"Sunset","desc":"Retro sunset gradient letters sliced by horizontal stripes toward the bottom.","tags":["retro","80s","gradient"]},{"key":"tape","no":88,"label":"Tape","desc":"Letters written on a strip of masking tape with rough torn edges.","tags":["paper","craft","label"]},{"key":"brushed","no":87,"label":"Brushed","desc":"Brushed aluminum letters with fine horizontal streaks and a polished bevel.","tags":["metal","silver","industrial"]},{"key":"marker","no":86,"label":"Marker","desc":"Thick felt marker letters scrawled on cardboard, with ink pooling at the edges.","tags":["handwritten","graffiti"]},{"key":"chocolate","no":85,"label":"Chocolate","desc":"Rich glossy chocolate letters with a thick molded edge.","tags":["food","sweet","3d"]},{"key":"terminal","no":84,"label":"Terminal","desc":"Glowing phosphor terminal text with scan lines, like an old CRT monitor.","tags":["tech","retro","gaming","glow"]},{"key":"hazard","no":83,"label":"Hazard","desc":"Industrial warning letters filled with yellow and black hazard stripes.","tags":["industrial","warning","sign"]},{"key":"honey","no":82,"label":"Honey","desc":"Golden translucent honey letters slowly dripping down.","tags":["food","sweet","drip","gold"]},{"key":"wood","no":81,"label":"Wood","desc":"Solid carved wood letters with natural grain and a beveled edge.","tags":["texture","nature","3d"]},{"key":"vaporwave","no":80,"label":"Vaporwave","desc":"Pastel pink-to-purple gradient letters with a hard cyan offset shadow, vaporwave style.","tags":["retro","80s","gradient","aesthetic"]},{"key":"ink","no":79,"label":"Ink","desc":"Fountain-pen ink soaking into paper, with feathered edges and a faint bleed.","tags":["handwritten","elegant","paper"]},{"key":"moss","no":78,"label":"Moss","desc":"Fuzzy green moss growing in the shape of the letters.","tags":["nature","green","texture"]},{"key":"denim","no":77,"label":"Denim","desc":"Blue denim letters with a diagonal twill weave and orange jeans stitching.","tags":["texture","fabric"]},{"key":"pencil","no":76,"label":"Pencil","desc":"Hand-colored pencil letters with paper grain showing through and a sketchy outline.","tags":["handwritten","kids","paper"]},{"key":"stone","no":75,"label":"Stone","desc":"Letters chiseled into rough stone, with a grainy texture and carved inner shadows.","tags":["texture","carved","ancient"]},{"key":"balloon","no":74,"label":"Balloon","desc":"Puffy inflated balloon letters with a glossy highlight and a soft shadow.","tags":["cute","party","3d","glossy"]},{"key":"rust","no":73,"label":"Rust","desc":"Weathered steel letters eaten by patches of orange rust.","tags":["metal","grunge","texture"]},{"key":"spray","no":72,"label":"Spray","desc":"Graffiti spray paint letters with soft edges and speckled overspray.","tags":["graffiti","street","grunge"]},{"key":"papercut","no":71,"label":"Papercut","desc":"Layered paper cut-out letters stacked in colored outlines with soft shadows.","tags":["paper","craft","colorful","3d"]},{"key":"electric","no":70,"label":"Electric","desc":"Letters crackling with blue electric arcs around the edges.","tags":["glow","energy","gaming"]},{"key":"glitter","no":69,"label":"Glitter","desc":"Gold script letters sprinkled with sparkling glitter.","tags":["gold","sparkle","party","script"]},{"key":"fuzzy","no":68,"label":"Fuzzy","desc":"Soft plush letters with fuzzy furry edges.","tags":["cute","soft","kids"]},{"key":"mosaic","no":67,"label":"Mosaic","desc":"Letters tiled with colorful ceramic mosaic squares.","tags":["colorful","tile","texture"]},{"key":"smoke","no":66,"label":"Smoke","desc":"Elegant letters dissolving into drifting wisps of smoke.","tags":["elegant","mysterious"]},{"key":"hatch","no":65,"label":"Hatch","desc":"Slab letters casting a long engraved-style hatched shadow.","tags":["shadow","vintage","engraved"]},{"key":"blueprint","no":64,"label":"Blueprint","desc":"White technical outline letters over a grid, like an architect blueprint.","tags":["tech","outline","grid"]},{"key":"led","no":63,"label":"Led","desc":"Glowing dot-matrix LED letters like a scoreboard sign.","tags":["sign","glow","sports","retro"]},{"key":"lava","no":62,"label":"Lava","desc":"Molten lava letters with glowing magma veins and a hot halo.","tags":["fire","hot","glow"]},{"key":"cookie","no":61,"label":"Cookie","desc":"Freshly baked cookie letters with a crumbly texture and chocolate chips.","tags":["food","sweet","cute"]},{"key":"glass","no":60,"label":"Glass","desc":"Clear glass letters with a bright rim and a glossy reflection.","tags":["glossy","transparent","clean"]},{"key":"typewriter","no":59,"label":"Typewriter","desc":"Old typewriter letters with rough inked edges and uneven ink.","tags":["retro","vintage","paper"]},{"key":"slime","no":58,"label":"Slime","desc":"Gooey green slime letters dripping down with a wet shine.","tags":["horror","halloween","drip","kids"]},{"key":"snow","no":57,"label":"Snow","desc":"Bold red letters with fluffy snow piled on top.","tags":["winter","christmas","holiday"]},{"key":"hologram","no":56,"label":"Hologram","desc":"Iridescent holographic letters with scan lines and a cyan glow.","tags":["tech","futuristic","glow","colorful"]},{"key":"embroidery","no":55,"label":"Embroidery","desc":"Satin-stitched thread letters with a dashed stitch border, like an embroidered patch.","tags":["fabric","craft","patch"]},{"key":"gummy","no":54,"label":"Gummy","desc":"Translucent jelly candy letters with a glossy highlight and a tinted shadow.","tags":["cute","candy","glossy"]},{"key":"speed","no":53,"label":"Speed","desc":"Italic racing letters with motion trails streaking behind them.","tags":["sports","racing","gaming"]},{"key":"watercolor","no":52,"label":"Watercolor","desc":"Script letters with soft blue and pink watercolor bleeds.","tags":["handwritten","script","art","soft"]},{"key":"candy-stripe","no":51,"label":"Candy Stripe","desc":"Rounded letters filled with red and white candy stripes and an outline.","tags":["candy","christmas","cute"]},{"key":"letterpress","no":50,"label":"Letterpress","desc":"Elegant serif letters pressed into textured paper.","tags":["elegant","paper","serif"]},{"key":"pixel","no":49,"label":"Pixel","desc":"Blocky 8-bit pixel letters with a hard drop shadow, like an arcade screen.","tags":["8-bit","gaming","retro"]},{"key":"chalk","no":48,"label":"Chalk","desc":"Grainy white chalk letters written on a green chalkboard.","tags":["school","handwritten","texture"]},{"key":"ice","no":47,"label":"Ice","desc":"Pale blue letters with a frosty cold glow on dark navy.","tags":["winter","cold","glow"]},{"key":"outline-rings","no":46,"label":"Outline Rings","desc":"Pink letters wrapped in two colored outline rings.","tags":["outline","colorful","retro"]},{"key":"pop-stack","no":45,"label":"Pop Stack","desc":"Retro script letters stacked in three offset color layers.","tags":["retro","colorful","shadow"]},{"key":"stamp","no":44,"label":"Stamp","desc":"Red rubber stamp letters with a worn, uneven ink texture.","tags":["grunge","label","vintage"]},{"key":"flame","no":43,"label":"Flame","desc":"Glowing letters engulfed in flickering orange flames.","tags":["fire","hot","glow"]},{"key":"sketch","no":42,"label":"Sketch","desc":"Hand-drawn pencil outline letters on cream paper.","tags":["handwritten","outline","paper"]},{"key":"long-shadow","no":41,"label":"Long Shadow","desc":"Flat white letters with a long diagonal shadow on teal.","tags":["flat","shadow","minimal"]},{"key":"bubble","no":40,"label":"Bubble","desc":"Soft puffy pink letters that look like inflated balloons.","tags":["cute","party","3d"]},{"key":"glitch","no":39,"label":"Glitch","desc":"Digital glitch letters with RGB splits and sliced scan lines.","tags":["tech","gaming","distorted"]},{"key":"retro-chrome","no":38,"label":"Retro Chrome","desc":"80s style chrome letters with a sunset gradient and a neon edge on deep purple.","tags":["80s","metal","retro","neon"]},{"key":"comic","no":37,"label":"Comic","desc":"Bold comic-book letters in yellow with a thick outline and a red drop shadow.","tags":["comic","cartoon","bold","kids"]},{"key":"extrude-glow","no":1,"label":"Extrude Glow","desc":"Bold letters with a solid 3D extrusion and a soft glowing shadow behind them.","tags":["3d","glow","bold"]},{"key":"hover","no":2,"label":"Hover","desc":"Light letters floating above the background, lifted by a soft drop shadow.","tags":["shadow","minimal","clean"]},{"key":"shiny","no":3,"label":"Shiny","desc":"Glossy candy-like letters with a bright highlight sweeping across the top.","tags":["glossy","candy","cute"]},{"key":"extrusion","no":4,"label":"Extrusion","desc":"Classic 3D block letters with a deep, solid side extrusion.","tags":["3d","bold","block"]},{"key":"vr","no":5,"label":"Vr","desc":"Red and blue channels split apart like anaglyph 3D for a retro VR look.","tags":["3d","anaglyph","retro"]},{"key":"stripes","no":6,"label":"Stripes","desc":"Soft pastel letters filled with fine diagonal stripes.","tags":["pastel","pattern","cute"]},{"key":"hole","no":7,"label":"Hole","desc":"Letters punched into the surface, with an inner shadow that makes them look carved in.","tags":["carved","minimal","emboss"]},{"key":"jagged","no":8,"label":"Jagged","desc":"Dark letters with rough, torn edges as if cut out with a blunt blade.","tags":["grunge","horror","torn"]},{"key":"vintage","no":9,"label":"Vintage","desc":"Retro poster lettering with a thick offset shadow on aged paper.","tags":["retro","vintage","poster"]},{"key":"outline","no":10,"label":"Outline","desc":"Clean double outline letters with a hollow center.","tags":["outline","minimal","hollow"]},{"key":"stripe-bk","no":11,"label":"Stripe Bk","desc":"Warm orange letters with a soft glow, standing on a striped backdrop.","tags":["retro","glow","warm"]},{"key":"sticker","no":12,"label":"Sticker","desc":"Letters with a thick white border, like a die-cut sticker.","tags":["sticker","cute","outline"]},{"key":"reflect","no":13,"label":"Reflect","desc":"Golden letters with a glossy reflection across the face.","tags":["gold","glossy","luxury"]},{"key":"raise","no":14,"label":"Raise","desc":"Light letters raised from the page with subtle embossed edges.","tags":["emboss","minimal","clean"]},{"key":"offset","no":15,"label":"Offset","desc":"Colorful misregistered layers offset from each other, like a slipped print.","tags":["colorful","print","retro"]},{"key":"goldstamp","no":16,"label":"Goldstamp","desc":"Foil-stamped gold letters with a slightly worn metallic texture.","tags":["gold","luxury","foil"]},{"key":"halftone","no":17,"label":"Halftone","desc":"Letters filled with a gradient halftone dot pattern.","tags":["pop art","comic","pattern","retro"]},{"key":"crystal","no":18,"label":"Crystal","desc":"Icy translucent letters with a cool glow on a dark background.","tags":["ice","glow","cold"]},{"key":"golden","no":19,"label":"Golden","desc":"Warm gold letters with a soft bevel and shine.","tags":["gold","luxury","3d"]},{"key":"liquid","no":20,"label":"Liquid","desc":"Wavy blue letters that ripple and smear as if seen through water.","tags":["water","wavy","distorted"]},{"key":"scratch","no":21,"label":"Scratch","desc":"Black and white letters covered with rough scratches and strokes.","tags":["grunge","distressed","black and white"]},{"key":"neon","no":22,"label":"Neon","desc":"Bright green neon tube letters with a soft glow.","tags":["neon","glow","sign"]},{"key":"metal-beveled","no":23,"label":"Metal Beveled","desc":"Brushed metal letters with a sharp beveled edge.","tags":["metal","3d","silver"]},{"key":"stain","no":24,"label":"Stain","desc":"Letters smudged with a purple ink stain texture.","tags":["ink","grunge","texture"]},{"key":"metal","no":25,"label":"Metal","desc":"Gray metallic letters pressed into a matching metal plate.","tags":["metal","industrial","silver"]},{"key":"marble","no":26,"label":"Marble","desc":"Letters filled with a warm orange marble texture.","tags":["texture","stone","elegant"]},{"key":"incredible","no":27,"label":"Incredible","desc":"Comic-book headline letters in yellow with a heavy black outline on red.","tags":["comic","superhero","bold"]},{"key":"rainbow","no":28,"label":"Rainbow","desc":"Letters filled with a vivid rainbow gradient and a soft shadow.","tags":["rainbow","colorful","pride"]},{"key":"lego","no":29,"label":"Lego","desc":"Chunky toy-brick letters with a bold outline on a red base.","tags":["toy","kids","block"]},{"key":"shadow","no":30,"label":"Shadow","desc":"Yellow letters casting a long flat shadow on a teal background.","tags":["flat","shadow","retro"]},{"key":"gradow","no":31,"label":"Gradow","desc":"Letters with a magenta to cyan gradient and a matching colored shadow.","tags":["gradient","colorful","shadow"]},{"key":"gradient","no":32,"label":"Gradient","desc":"Letters filled with a smooth magenta to cyan gradient.","tags":["gradient","colorful","modern"]},{"key":"glowing","no":33,"label":"Glowing","desc":"Mint letters glowing brightly against a dark background.","tags":["glow","neon"]},{"key":"crack","no":34,"label":"Crack","desc":"Letters with a cracked surface texture and a dark brown outline.","tags":["grunge","cracked","texture"]},{"key":"christmas","no":35,"label":"Christmas","desc":"Red and white candy cane stripes for a festive holiday look.","tags":["christmas","holiday","candy"]},{"key":"cake","no":36,"label":"Cake","desc":"Yellow letters with a frosting-like edge on a caramel background.","tags":["food","birthday","sweet"]}]
pug_html = pug_html + "\u003Cdiv class=\"mt-effect-index d-none\" id=\"all-effects\"\u003E\u003Cinput class=\"form-control mt-effect-search\" type=\"search\" placeholder=\"search effects, e.g. neon, gold, horror, food ...\"\u003E\u003Cul class=\"mt-effect-list\"\u003E";
// iterate mtEffectList
;(function(){
  var $$obj = mtEffectList;
  if ('number' == typeof $$obj.length) {
      for (var pug_index21 = 0, $$l = $$obj.length; pug_index21 < $$l; pug_index21++) {
        var d = $$obj[pug_index21];
pug_html = pug_html + "\u003Cli" + (pug_attr("data-search", (d.label + " " + (d.tags || []).join(" ") + " " + (d.desc || "")).toLowerCase(), true, true)) + "\u003E";
if (effect && d.key == effect.key) {
pug_html = pug_html + "\u003Cb\u003E" + (pug_escape(null == (pug_interp = d.label) ? "" : pug_interp)) + "\u003C\u002Fb\u003E";
}
else {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", d.page || "/effect/" + d.key + "/", true, true)+pug_attr("title", d.desc, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = d.label) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
if (d.tags && d.tags.length) {
pug_html = pug_html + "\u003Cspan class=\"mt-effect-tags\"\u003E";
// iterate d.tags
;(function(){
  var $$obj = d.tags;
  if ('number' == typeof $$obj.length) {
      for (var pug_index22 = 0, $$l = $$obj.length; pug_index22 < $$l; pug_index22++) {
        var t = $$obj[pug_index22];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index22 in $$obj) {
      $$l++;
      var t = $$obj[pug_index22];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003C\u002Fli\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index21 in $$obj) {
      $$l++;
      var d = $$obj[pug_index21];
pug_html = pug_html + "\u003Cli" + (pug_attr("data-search", (d.label + " " + (d.tags || []).join(" ") + " " + (d.desc || "")).toLowerCase(), true, true)) + "\u003E";
if (effect && d.key == effect.key) {
pug_html = pug_html + "\u003Cb\u003E" + (pug_escape(null == (pug_interp = d.label) ? "" : pug_interp)) + "\u003C\u002Fb\u003E";
}
else {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", d.page || "/effect/" + d.key + "/", true, true)+pug_attr("title", d.desc, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = d.label) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
if (d.tags && d.tags.length) {
pug_html = pug_html + "\u003Cspan class=\"mt-effect-tags\"\u003E";
// iterate d.tags
;(function(){
  var $$obj = d.tags;
  if ('number' == typeof $$obj.length) {
      for (var pug_index23 = 0, $$l = $$obj.length; pug_index23 < $$l; pug_index23++) {
        var t = $$obj[pug_index23];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index23 in $$obj) {
      $$l++;
      var t = $$obj[pug_index23];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003C\u002Fli\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ful\u003E\u003Cdiv class=\"mt-effect-empty text-muted d-none\"\u003Eno effect matches your search.\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003E(function(){\n  var card = document.querySelector(\".mt-resource-effects\"), root = document.getElementById(\"all-effects\");\n  if (!card || !root) { return; }\n  var input = root.querySelector(\".mt-effect-search\"), items = Array.from(root.querySelectorAll(\"li\"));\n  var empty = root.querySelector(\".mt-effect-empty\");\n  card.addEventListener(\"click\", function(e){\n    e.preventDefault();\n    var open = root.classList.toggle(\"d-none\") == false;\n    card.classList.toggle(\"active\", open);\n    if (open) { input.focus({preventScroll: true}); root.scrollIntoView({behavior: \"smooth\", block: \"nearest\"}); }\n  });\n  input.addEventListener(\"input\", function(){\n    var q = input.value.trim().toLowerCase().split(\u002F\\s+\u002F).filter(Boolean), n = 0;\n    items.forEach(function(li){\n      var hit = q.every(function(w){ return li.getAttribute(\"data-search\").indexOf(w) \u003E= 0; });\n      li.classList.toggle(\"d-none\", !hit);\n      if (hit) { n++; }\n    });\n    empty.classList.toggle(\"d-none\", n \u003E 0);\n  });\n})();\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003Cbr\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner\"\u003E";
if (effect && effect.key == "font-to-svg") {
pug_html = pug_html + "\u003Cdiv class=\"text-center\"\u003E\u003Cspan class=\"green\"\u003Efont to svg\u003C\u002Fspan\u003E\u003Ch1\u003EConvert Fonts to SVG Online\u003C\u002Fh1\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"sep huge-gap\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EThis font to SVG converter turns your text into \u003Cspan class=\"green\"\u003ESVG paths\u003C\u002Fspan\u003E: every letter becomes a vector shape, so the result looks the same everywhere without installing or embedding the font. Choose from 800+ open-font-licensed fonts, type your text and download the SVG.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003EWhat can I use it for?\u003C\u002Fh3\u003E\u003Cul\u003E\u003Cli\u003ELogos and headings in Figma, Illustrator, Inkscape or any vector editor\u003C\u002Fli\u003E\u003Cli\u003ECutting machines and laser engravers ( Cricut, Silhouette, Glowforge ) - set fill opacity to 0 to keep only the outline\u003C\u002Fli\u003E\u003Cli\u003EIcons and titles on websites, as inline SVG ( use the SVG Code button to copy it ) or an image\u003C\u002Fli\u003E\u003Cli\u003EA transparent PNG of your text, at any size\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003Cbr\u003E\u003Ch3\u003EHow to convert a font to SVG\u003C\u002Fh3\u003E\u003Col\u003E\u003Cli\u003EType your text in the box at the top and click \u003Cb\u003EConvert\u003C\u002Fb\u003E.\u003C\u002Fli\u003E\u003Cli\u003EClick \u003Cb\u003EChoose ...\u003C\u002Fb\u003E next to Font and pick one of the 800+ fonts; the preview updates right away.\u003C\u002Fli\u003E\u003Cli\u003EAdjust the size, line height, letter spacing, fill and outline.\u003C\u002Fli\u003E\u003Cli\u003EDownload as \u003Cb\u003ESVG\u003C\u002Fb\u003E, copy the markup with \u003Cb\u003ESVG Code\u003C\u002Fb\u003E, or download a transparent \u003Cb\u003EPNG\u003C\u002Fb\u003E.\u003C\u002Fli\u003E\u003C\u002Fol\u003E\u003Cbr\u003E\u003Ch3\u003EPaths, not text\u003C\u002Fh3\u003E\u003Cp\u003EThe downloaded SVG contains outlines instead of a \u003Ccode\u003E&lt;text&gt;\u003C\u002Fcode\u003E element, so the words can't be edited or searched after export. Keep the original text if you need to change it later, and add an \u003Ccode\u003Ealt\u003C\u002Fcode\u003E text when you use it as an image.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003ECan I use the result commercially?\u003C\u002Fh3\u003E\u003Cp\u003EThe fonts here are open source ( mostly under the SIL Open Font License ), which generally allows using the shapes in logos, prints and products, including commercial ones. Licenses differ by font, so check the license of the font you choose for important projects.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003ESVG for Cricut, Silhouette and laser cutters\u003C\u002Fh3\u003E\u003Cp\u003ESet the fill opacity to 0 and give the text an outline to get a clean cut line, then upload the SVG to Cricut Design Space, Silhouette Studio, LightBurn or Inkscape. Script fonts whose letters overlap may need to be welded in your cutting software so they cut as one piece.\u003C\u002Fp\u003E";
pug_mixins["nbr"](4);
}
pug_html = pug_html + "\u003Cdiv class=\"text-center\"\u003E\u003Cspan class=\"green\"\u003Eabout this tool\u003C\u002Fspan\u003E\u003Ch1\u003EQuick-Browse Cool Text Generator\u003C\u002Fh1\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"sep huge-gap\"\u003E\u003C\u002Fdiv\u003E";
if (isApi) {
pug_html = pug_html + "\u003Cp\u003ESometimes we just need a decent stylish text in 10 minutes. We don't have Photoshop, we don't have good design in mind. What if there is a web service for us to browse-and-pick a nice effect, then we just customize → download → use it? And yes, maketext.io is born for this purpose.\u003C\u002Fp\u003E";
}
else {
pug_html = pug_html + "\u003Cp\u003ESometimes we just need a decent stylish text in 10 minutes, Maybe a the next project's logo. We don't have Photoshop, we don't have good design in mind. What if there is a web service for us to browse-and-pick a nice effect, then we just customize → download → use it? And yes, maketext.io is born for this purpose.\u003C\u002Fp\u003E";
}
pug_html = pug_html + "\u003Cp\u003E\u003Cspan class=\"green\"\u003EMaketext.io\u003C\u002Fspan\u003E is the modern cool text generator that empowers SVG filters and 800+ open-font-licensed web fonts. While there are already numerous similar websites around, we handcrafted maketext.io with following guideline in mind:\u003C\u002Fp\u003E\u003Cul\u003E\u003Cli\u003EMake It Quick, Make It Simple\u003C\u002Fli\u003E\u003Cli\u003EOn the Web, on the Fly\u003C\u002Fli\u003E\u003Cli\u003EEasily Customizable\u003C\u002Fli\u003E\u003Cli\u003EVector Based with Raster Support\u003C\u002Fli\u003E\u003C\u002Ful\u003E\u003Cp\u003ENeed your text as an image? maketext.io works as a \u003Cspan class=\"green\"\u003Etext PNG maker\u003C\u002Fspan\u003E too: type your words, pick an effect and a font, and download a PNG ( background can be transparent ), SVG, JPG, WEBP or even an animated GIF. If you only need plain letters in a font as vector shapes, try our \u003Ca href=\"\u002Ffont-to-svg\u002F\"\u003Efont to SVG converter\u003C\u002Fa\u003E.\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003ETechnical Consideration\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EFor every fancy text effect, we provide both SVG and PNG format for you to download. Since SVG is well-prepared for everyone to use in HTML5 era, you will still want to know about its limitation so you can choose which one to use between SVG and PNG more wisely.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003EBrowser Compatibility\u003C\u002Fh3\u003E\u003Cp\u003EJust like there are some CSS attributes that are not well-supported by all modern browsers, there might be difference between implementations of browsers to the SVG filter we use, specially of the old browsers like Internet Explorer.\u003C\u002Fp\u003E\u003Cp\u003EGenerally speaking modern browsers like latest versions Chrome, Firefox and Safari should be able to render them correctly, but you should check if you need to support browsers like IE9. For a detail list of browser support for SVG filter, check \u003Ca href=\"https:\u002F\u002Fcaniuse.com\u002F#feat=svg-filters\" target=\"_blank\"\u003ECan I Use \"SVG filter\"\u003C\u002Fa\u003E for more information.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003ERendering Performance\u003C\u002Fh3\u003E\u003Cp\u003ERendering SVG can be more CPU-intensive than rendering raster images like PNG or JPG. This is especially true when using complicated SVG filters, and almost all filters here are complicated. Consider using CSS property \"\u003Ca href=\"https:\u002F\u002Fcaniuse.com\u002F#feat=will-change\" target=\"_blank\"\u003Ewill-change\u003C\u002Fa\u003E\" to prevent redundant re-rendering when you use those downloaded SVG files, just like we've done in our stylish text gallery.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003EImage Quality\u003C\u002Fh3\u003E\u003Cp\u003EWhile SVG is scalable-vector-based and should be responsive-ready, sometimes there are still unwanted aliasing\u002Fjagged edges or not-aligned shapes, due to number rounding \u002F precision issues when rendering. If you use those SVG files with dynamic sizing, remember to check it's visual appearence in different resolution before shipping your works.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003EEmbedded Font\u003C\u002Fh3\u003E\u003Cp\u003ETo make custom web font works in SVG files, we actually convert every letter from text into SVG path instead of embedding the whole font file inside it. This can make the file smaller ( if the text is short ), but then it won't be able to change the text after generation of the SVG file, and the SVG file can't be indexed by search engine through its content. You can still use the \u003Ccode\u003Ealt\u003C\u002Fcode\u003E attribute in \u003Ccode\u003Eimg\u003C\u002Fcode\u003E tag for SEO though.\u003C\u002Fp\u003E\u003Cbr\u003E\u003Ch3\u003ECopyable Cool Text\u003C\u002Fh3\u003E\u003Cp\u003EWhile cool text in images are great, sometimes we need to use them in text posts or even messengers. Check out our \u003Ca href=\"\u002Ffancy\u002F\"\u003EFancy Text Generator\u003C\u002Fa\u003E, which is dedicated for this purpose: generate stylish text that are copyable!\u003C\u002Fp\u003E";
pug_mixins["nbr"].call({
block: function(){
pug_html = pug_html + " ";
}
}, 2);
pug_html = pug_html + "\u003Ch2\u003EResources\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EWhile making stylish text with maketext.io, you may also want to build your own cool text filter. This article \"\u003Ca href=\"https:\u002F\u002Fwww.smashingmagazine.com\u002F2015\u002F05\u002Fwhy-the-svg-filter-is-awesome\u002F\"\u003EThe Art Of SVG Filters And Why It Is Awesome\u003C\u002Fa\u003E\" provides a comprehensive guide with a lot of example for anyone who want to build a cool text SVG filter from scratch, a definitely must-read. \u003C\u002Fp\u003E\u003Cp\u003EAdditionally, these filters can actually be used in any shapes, not only for text. For an inspiring example of SVG beyong merely shapes, this talk and slide about \"\u003Ca href=\"https:\u002F\u002Fwww.visualcinnamon.com\u002F2016\u002F05\u002Fslides-openvis\"\u003ESVGs beyond mere shapes\u003C\u002Fa\u003E\" is the thing you will never want to miss.\u003C\u002Fp\u003E\u003Cp\u003EThe fact that these cool text effects are built with SVG filters makes it possible to couple with other css or javascript libraries. For example, you can use \u003Ca href=\"https:\u002F\u002Floading.io\u002Fanimation\u002F\" target=\"_blank\"\u003Eloading.css\u003C\u002Fa\u003E or \u003Ca href=\"https:\u002F\u002Floading.io\u002Ftransition\u002F\" target=\"_blank\"\u003Etransition.css\u003C\u002Fa\u003E to animate your stylish text. Check \u003Ca href=\"https:\u002F\u002Floading.io\u002Fanimation\u002Ftext\" target=\"_blank\"\u003Eloading.io animated text generator\u003C\u002Fa\u003E for inspiration of how loading.css can be used in text animation.\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EContact\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EWe want to build this service to its best, but there are always bugs or glitches. Feel free to contact us via \u003Cb\u003Econtact@maketext.io\u003C\u002Fb\u003E by mail. We always appreciate your feedback and support, by which we could make this service better together.\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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
      for (var pug_index24 = 0, $$l = $$obj.length; pug_index24 < $$l; pug_index24++) {
        var c = $$obj[pug_index24];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index25 = 0, $$l = $$obj.length; pug_index25 < $$l; pug_index25++) {
        var i = $$obj[pug_index25];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index25 in $$obj) {
      $$l++;
      var i = $$obj[pug_index25];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index24 in $$obj) {
      $$l++;
      var c = $$obj[pug_index24];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index26 = 0, $$l = $$obj.length; pug_index26 < $$l; pug_index26++) {
        var i = $$obj[pug_index26];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index26 in $$obj) {
      $$l++;
      var i = $$obj[pug_index26];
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
      for (var pug_index27 = 0, $$l = $$obj.length; pug_index27 < $$l; pug_index27++) {
        var p = $$obj[pug_index27];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index27 in $$obj) {
      $$l++;
      var p = $$obj[pug_index27];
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
pug_mixins["script"]([
    "/js/editor/util.js",
    "/js/editor/index.js",
    "/js/editor/palette.js",
    "/js/editor/font.js",
    "/js/editor/layout.js",
    "/js/editor/pattern.js",
    "/js/editor/share.js",
    "/js/editor/download.js",
    "/js/editor/frames.js",
    "/js/editor/star.js"
  ], {pack: true});
pug_html = pug_html + "\u003C\u002Fbody\u003E\u003C\u002Fhtml\u003E";
    }.call(this, "Array" in locals_for_with ?
        locals_for_with.Array :
        typeof Array !== 'undefined' ? Array : undefined, "JSON" in locals_for_with ?
        locals_for_with.JSON :
        typeof JSON !== 'undefined' ? JSON : undefined, "Object" in locals_for_with ?
        locals_for_with.Object :
        typeof Object !== 'undefined' ? Object : undefined, "alternates" in locals_for_with ?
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
        typeof c !== 'undefined' ? c : undefined, "cssLoader" in locals_for_with ?
        locals_for_with.cssLoader :
        typeof cssLoader !== 'undefined' ? cssLoader : undefined, "debug" in locals_for_with ?
        locals_for_with.debug :
        typeof debug !== 'undefined' ? debug : undefined, "decache" in locals_for_with ?
        locals_for_with.decache :
        typeof decache !== 'undefined' ? decache : undefined, "defer" in locals_for_with ?
        locals_for_with.defer :
        typeof defer !== 'undefined' ? defer : undefined, "description" in locals_for_with ?
        locals_for_with.description :
        typeof description !== 'undefined' ? description : undefined, "effect" in locals_for_with ?
        locals_for_with.effect :
        typeof effect !== 'undefined' ? effect : undefined, "escape" in locals_for_with ?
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
        typeof hashfile !== 'undefined' ? hashfile : undefined, "images" in locals_for_with ?
        locals_for_with.images :
        typeof images !== 'undefined' ? images : undefined, "isApi" in locals_for_with ?
        locals_for_with.isApi :
        typeof isApi !== 'undefined' ? isApi : undefined, "libLoader" in locals_for_with ?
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
        typeof md5 !== 'undefined' ? md5 : undefined, "mtEffectList" in locals_for_with ?
        locals_for_with.mtEffectList :
        typeof mtEffectList !== 'undefined' ? mtEffectList : undefined, "mtNav" in locals_for_with ?
        locals_for_with.mtNav :
        typeof mtNav !== 'undefined' ? mtNav : undefined, "mtResources" in locals_for_with ?
        locals_for_with.mtResources :
        typeof mtResources !== 'undefined' ? mtResources : undefined, "mtSizes" in locals_for_with ?
        locals_for_with.mtSizes :
        typeof mtSizes !== 'undefined' ? mtSizes : undefined, "nav" in locals_for_with ?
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