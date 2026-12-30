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
    
    (function (Array, JSON, Object, alternates, asseturl, b64img, blockLoader, bundleurl, c, category, categoryTitle, cssLoader, debug, decache, defStyle, defer, description, effects, encodeURI, encodeURIComponent, escape, favicon, font, fontLinks, fontParam, footCols, footPartners, gaIds, glyphs, hashfile, images, isDef, isSc, label, langs, libLoader, lic, licenses, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, noindex, ogLng, ogLocale, page, pageUrl, scriptLoader, secPath, section, similar, sizeText, styleName, styleUrl, sub, thumb, thumbnail, title, url, version, webapp, xlDir, year, zhSample) {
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























pug_mixins["x-icon"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Csvg class=\"mt-x-icon\" viewBox=\"0 0 24 24\" width=\"0.9em\" height=\"0.9em\"\u003E\u003Cpath fill=\"currentColor\" d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fsvg\u003E";
};
var fontLinks = "https://xlfont.maketext.io/links/";
var isDef = function(s) { return s.style == "normal" && s.weight == "400"; };
var defStyle = font.styles.find(isDef) || font.styles.find(function(s) { return s.style == "normal"; }) || font.styles[0];
var styleUrl = function(s) { return fontLinks + encodeURI(font.name + "/" + s.style + "/" + s.weight + ".ttf"); };
//- 分割的字型 ( xl, 多半是中文字型 ): 是目錄, 以 xfl 依文字載入需要的部份 ( 見下方 script ), 不用 @font-face
var xlDir = defStyle.xl ? fontLinks + encodeURI(font.name + "/" + defStyle.style + "/" + defStyle.weight) : null;
var label = font.local || font.name;
//- 中文字型的範例文字 ( 有簡體字集的用簡體 )
var isSc = font.subsets.indexOf("chinese-simplified") >= 0;
var zhSample = font.zh ? (isSc ? "我能吞下玻璃而不伤身体" : "我能吞下玻璃而不傷身體") : "";
var glyphs = (font.zh ? (isSc ? "永东国酬爱郁灵鹰袋" : "永東國酬愛鬱靈鷹袋") : "") + "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!?&@#$%.,;:'\"()";
var sizeText = (zhSample ? zhSample + " " : "") + "The quick brown fox jumps over the lazy dog";
//- editor 的字型參數 ( src/ls/editor/font.ls 的 font-path ): 名稱, 或 名稱/style/weight.ttf
var fontParam = isDef(defStyle) ? font.name : font.name + "/" + defStyle.style + "/" + defStyle.weight + ".ttf";
var styleName = function(s) { return s.weight + (s.style == "italic" ? " italic" : ""); };
var category = {"sans serif": "sans serif", "serif": "serif", "display": "display", "handwriting": "handwriting / script", "monospace": "monospace"}[font.category] || font.category;
var licenses = {
  OFL: {name: "SIL Open Font License 1.1", text: "You can use it for free in personal and commercial projects, including logos, products, printed matter and websites. The only things you can't do are selling the font file by itself or reusing its reserved name for a modified version."},
  APACHE2: {name: "Apache License 2.0", text: "You can use it for free in personal and commercial projects, including logos, products, printed matter and websites, and even modify and redistribute it as long as you keep the license notice."},
  UFL: {name: "Ubuntu Font Licence 1.0", text: "You can use it for free in personal and commercial projects. Modified versions must be renamed and distributed under the same licence."}
};
//- 標題用 ( 每個字首大寫 )
var categoryTitle = category.replace(/\b[a-z]/g, function(c) { return c.toUpperCase(); });
var lic = licenses[font.license];
var year = font.added ? font.added.substring(0, 4) : "";
var langs = font.subsets.filter(function(s) { return !/-ext$/.test(s); });
title = font.name + " Font Generator - Type & Download " + font.name + " Text as PNG or SVG · maketext.io";
description = "Type in " + font.name + ", a free " + category + " font" + (font.designer ? " by " + font.designer : "") + ", and download your text as a transparent PNG or SVG. Try it with 90+ text effects. Free, no sign-up, no install.";
url = "https://maketext.io/font/" + font.slug + "/";
webapp = "maketext.io " + font.name + " Font Generator";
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
pug_html = pug_html + "\u003Cstyle type=\"text\u002Fcss\"\u003E@font-face {\n  font-family: 'ldi';\n  src: url('\u002Fassets\u002Flib\u002Fldiconfont\u002Fmain\u002Fldif.ttf') format('truetype');\n}\u003C\u002Fstyle\u003E";
if (!xlDir) {
pug_html = pug_html + "\u003Cstyle type=\"text\u002Fcss\"\u003E@font-face { font-family: \"mt-font-preview\"; src: url(\"" + (pug_escape(null == (pug_interp = styleUrl(defStyle)) ? "" : pug_interp)) + "\") format(\"truetype\"); font-display: swap; }\u003C\u002Fstyle\u003E";
}
pug_html = pug_html + "\u003C\u002Fhead\u003E\u003Cbody\u003E";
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
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-font-hero mt-cbad-mini mt-cbad-left mt-font-wait\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E" + (pug_escape(null == (pug_interp = font.zh ? "free chinese font · " + font.local : "free " + category + " font") ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Ch1 class=\"mt-font-title\"\u003E" + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " Font Generator\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-effect-desc\"\u003Etype your text to preview it in " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + ", then download it as a transparent PNG or SVG.\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-font-stage\"\u003E\u003Cdiv class=\"mt-font-box\"\u003E\u003Cdiv class=\"mt-font-loader\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"mt-font-sample\""+pug_attr("data-default", label, true, true)+pug_attr("data-font", styleUrl(defStyle), true, true)+pug_attr("data-name", font.name, true, true)+pug_attr("data-xl", xlDir, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = label) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-font-actions\"\u003E\u003Cdiv class=\"btn btn-dark mt-font-dl\" data-type=\"png\"\u003E\u003Ci class=\"fa fa-download\"\u003E\u003C\u002Fi\u003E PNG\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark mt-font-dl\" data-type=\"svg\"\u003E\u003Ci class=\"fa fa-download\"\u003E\u003C\u002Fi\u003E SVG\u003C\u002Fdiv\u003E\u003Clabel class=\"mt-font-color\" title=\"text color\"\u003E\u003Cinput id=\"mt-font-color\" type=\"color\" value=\"#222222\"\u003E\u003Cspan\u003Ecolor\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Ca" + (" class=\"small\""+" id=\"mt-font-edit\""+pug_attr("href", "/font-to-svg/?edit=1&t=" + encodeURIComponent(font.name) + "&font=" + encodeURIComponent(fontParam), true, true)) + "\u003Emore options in the editor\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"widget\"\u003E\u003Cinput class=\"form-control input-lg\" id=\"mt-font-input\" type=\"text\" placeholder=\"type your text here\" maxlength=\"80\"\u003E\u003Ca" + (" class=\"d-inline-block mt-3\""+" id=\"mt-font-effects\""+pug_attr("href", "/?font=" + encodeURIComponent(fontParam), true, true)) + "\u003Eor, see your text in " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " with 110+ cool text effects\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-font-wait\" id=\"info\"\u003E\u003Cdiv class=\"inner mt-font-info\"\u003E\u003Ch2\u003EAbout " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E is a free " + (pug_escape(null == (pug_interp = category) ? "" : pug_interp)) + " font";
if (font.designer) {
pug_html = pug_html + (" designed by " + (pug_escape(null == (pug_interp = font.designer) ? "" : pug_interp)));
}
if (year) {
pug_html = pug_html + (", published on Google Fonts in " + (pug_escape(null == (pug_interp = year) ? "" : pug_interp)));
}
pug_html = pug_html + ". It comes in " + (pug_escape(null == (pug_interp = font.styles.length) ? "" : pug_interp)) + " style" + (pug_escape(null == (pug_interp = font.styles.length > 1 ? "s" : "") ? "" : pug_interp)) + " and supports " + (pug_escape(null == (pug_interp = langs.length) ? "" : pug_interp)) + " writing system" + (pug_escape(null == (pug_interp = langs.length > 1 ? "s" : "") ? "" : pug_interp)) + ".\u003C\u002Fp\u003E\u003Ctable class=\"table table-sm mt-font-facts\"\u003E\u003Ctr\u003E\u003Cth\u003ECategory\u003C\u002Fth\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = category) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
if (font.designer) {
pug_html = pug_html + "\u003Ctr\u003E\u003Cth\u003EDesigner\u003C\u002Fth\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = font.designer) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
}
if (lic) {
pug_html = pug_html + "\u003Ctr\u003E\u003Cth\u003ELicense\u003C\u002Fth\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = lic.name) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
}
pug_html = pug_html + "\u003Ctr\u003E\u003Cth\u003EStyles\u003C\u002Fth\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = font.styles.map(styleName).join(", ")) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E\u003Ctr\u003E\u003Cth\u003ELanguages\u003C\u002Fth\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = font.subsets.join(", ")) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
if (year) {
pug_html = pug_html + "\u003Ctr\u003E\u003Cth\u003EAdded to Google Fonts\u003C\u002Fth\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = year) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
}
pug_html = pug_html + "\u003C\u002Ftable\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003ECharacters\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-font-glyphs\"\u003E";
// iterate glyphs.split("")
;(function(){
  var $$obj = glyphs.split("");
  if ('number' == typeof $$obj.length) {
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var c = $$obj[pug_index8];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var c = $$obj[pug_index8];
pug_html = pug_html + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003ESizes\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate [16, 24, 36, 56]
;(function(){
  var $$obj = [16, 24, 36, 56];
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var sz = $$obj[pug_index9];
pug_html = pug_html + "\u003Cdiv class=\"mt-font-size-sample\"\u003E\u003Csmall class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = sz) ? "" : pug_interp)) + "px\u003C\u002Fsmall\u003E\u003Cdiv" + (pug_attr("style", pug_style("font-size:" + sz + "px"), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = sizeText) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var sz = $$obj[pug_index9];
pug_html = pug_html + "\u003Cdiv class=\"mt-font-size-sample\"\u003E\u003Csmall class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = sz) ? "" : pug_interp)) + "px\u003C\u002Fsmall\u003E\u003Cdiv" + (pug_attr("style", pug_style("font-size:" + sz + "px"), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = sizeText) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

if (effects.length) {
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EText Effects Using " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003Ethese effects use " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " by default:\u003C\u002Fp\u003E\u003Cdiv class=\"mt-effect-more\"\u003E";
// iterate effects
;(function(){
  var $$obj = effects;
  if ('number' == typeof $$obj.length) {
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var e = $$obj[pug_index10];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", "/effect/" + e.key + "/", true, true)) + "\u003E\u003Cimg" + (pug_attr("src", "/assets/thumb/" + e.key + ".webp", true, true)+pug_attr("alt", e.label + " text effect in " + font.name, true, true)+" loading=\"lazy\" width=\"250\" height=\"75\"") + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = e.label) ? "" : pug_interp)) + " \u003Csmall class=\"text-muted\"\u003E#" + (pug_escape(null == (pug_interp = e.no) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index10 in $$obj) {
      $$l++;
      var e = $$obj[pug_index10];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", "/effect/" + e.key + "/", true, true)) + "\u003E\u003Cimg" + (pug_attr("src", "/assets/thumb/" + e.key + ".webp", true, true)+pug_attr("alt", e.label + " text effect in " + font.name, true, true)+" loading=\"lazy\" width=\"250\" height=\"75\"") + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = e.label) ? "" : pug_interp)) + " \u003Csmall class=\"text-muted\"\u003E#" + (pug_escape(null == (pug_interp = e.no) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
}
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EHow to Make " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " Text as a PNG\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003EType your text in the box at the top of this page.\u003C\u002Fli\u003E\u003Cli\u003EClick \u003Cb\u003EPNG \u002F SVG\u003C\u002Fb\u003E. The text opens in the editor, already set in " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + ".\u003C\u002Fli\u003E\u003Cli\u003EAdjust the size, color, outline and padding, then download a transparent PNG or an SVG, or copy and share the image.\u003C\u002Fli\u003E\u003C\u002Fol\u003E\u003Cp\u003EWant something fancier? \u003Ca" + (pug_attr("href", "/?font=" + encodeURIComponent(fontParam), true, true)) + "\u003ETry " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " with 90+ text effects\u003C\u002Fa\u003E such as neon, 3D, metal and glitch, or \u003Ca href=\"\u002Ftemplates\u002F\"\u003Estart from a template\u003C\u002Fa\u003E for thumbnails, stories and stickers.\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EIs " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " Free for Commercial Use?\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
if (lic) {
pug_html = pug_html + "\u003Cp\u003EYes. " + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " is released under the " + (pug_escape(null == (pug_interp = lic.name) ? "" : pug_interp)) + ". " + (pug_escape(null == (pug_interp = lic.text) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
}
else {
pug_html = pug_html + "\u003Cp\u003E" + (pug_escape(null == (pug_interp = font.name) ? "" : pug_interp)) + " is an open font, but check its license before using it in commercial projects.\u003C\u002Fp\u003E";
}
pug_html = pug_html + "\u003Cp\u003EImages you make here are yours to use. They contain the letter shapes as an image ( PNG ) or as paths ( SVG ), so you don't need to install or embed the font file.\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003ESimilar " + (pug_escape(null == (pug_interp = categoryTitle) ? "" : pug_interp)) + " Fonts\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-font-grid\"\u003E";
// iterate similar
;(function(){
  var $$obj = similar;
  if ('number' == typeof $$obj.length) {
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var f = $$obj[pug_index11];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["mt-font-name",f.sprite ? "s" + f.sprite : null], [false,true]), false, true)+pug_attr("href", "/font/" + f.slug + "/", true, true)+pug_attr("title", f.name + " font", true, true)+pug_attr("style", pug_style("--y:-" + (f.row * 60) + "px"), true, true)) + "\u003E\u003Cspan class=\"sr-only\"\u003E" + (pug_escape(null == (pug_interp = f.name) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var f = $$obj[pug_index11];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["mt-font-name",f.sprite ? "s" + f.sprite : null], [false,true]), false, true)+pug_attr("href", "/font/" + f.slug + "/", true, true)+pug_attr("title", f.name + " font", true, true)+pug_attr("style", pug_style("--y:-" + (f.row * 60) + "px"), true, true)) + "\u003E\u003Cspan class=\"sr-only\"\u003E" + (pug_escape(null == (pug_interp = f.name) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cp class=\"mt-font-more\"\u003E\u003Ca" + (" class=\"btn btn-outline-dark\""+pug_attr("href", font.zh ? "/font/#chinese" : "/font/", true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E Browse all free fonts\u003C\u002Fa\u003E\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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
      for (var pug_index12 = 0, $$l = $$obj.length; pug_index12 < $$l; pug_index12++) {
        var c = $$obj[pug_index12];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index13 = 0, $$l = $$obj.length; pug_index13 < $$l; pug_index13++) {
        var i = $$obj[pug_index13];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index13 in $$obj) {
      $$l++;
      var i = $$obj[pug_index13];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index12 in $$obj) {
      $$l++;
      var c = $$obj[pug_index12];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index14 = 0, $$l = $$obj.length; pug_index14 < $$l; pug_index14++) {
        var i = $$obj[pug_index14];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index14 in $$obj) {
      $$l++;
      var i = $$obj[pug_index14];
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
      for (var pug_index15 = 0, $$l = $$obj.length; pug_index15 < $$l; pug_index15++) {
        var p = $$obj[pug_index15];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index15 in $$obj) {
      $$l++;
      var p = $$obj[pug_index15];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-bottom\"\u003E\u003Cspan\u003E&copy; 2018 ~ \u003Cspan class=\"mt-year\"\u003E2026\u003C\u002Fspan\u003E Maketext.io\u003C\u002Fspan\u003E\u003Cspan class=\"mt-foot-links\"\u003E\u003Ca href=\"\u002Ftos\"\u003ETerms of Use\u003C\u002Fa\u003E\u003Ca href=\"\u002Fprivacy\"\u003EPrivacy Policy\u003C\u002Fa\u003E\u003Ca href=\"\u002Farticles\u002Fawesome-text-makers\u002F\"\u003EAwesome Text Makers\u003C\u002Fa\u003E\u003Ca href=\"mailto:contact@maketext.io\"\u003EContact\u003C\u002Fa\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003EArray.from(document.querySelectorAll('.mt-year')).map(function(n) { n.textContent = new Date().getFullYear(); });\u003C\u002Fscript\u003E\u003Cscript\u003E(function(){\n  var input = document.getElementById(\"mt-font-input\"), sample = document.querySelector(\".mt-font-sample\");\n  var edit = document.getElementById(\"mt-font-edit\"), fx = document.getElementById(\"mt-font-effects\");\n  var color = document.getElementById(\"mt-font-color\");\n  var name = sample.getAttribute(\"data-default\");\n  var nodes = Array.from(document.querySelectorAll(\".mt-font-size-sample div\"));\n  var text = function(){ return input.value.trim() ? input.value : name; };\n  \u002F\u002F 長的文字縮小, 盡量一行放得下\n  var fit = function(){\n    var big = window.innerWidth \u003E 576 ? 110 : 56, n = text().length;\n    sample.style.fontSize = Math.max(big * 0.4, Math.min(big, big * 14 \u002F Math.max(n, 1))) + \"px\";\n  };\n  input.addEventListener(\"input\", function(){\n    var t = text();\n    sample.textContent = t;\n    fit();\n    nodes.forEach(function(n){ n.textContent = input.value || " + (null == (pug_interp = JSON.stringify(sizeText)) ? "" : pug_interp) + "; });\n    if (xl) { xl.sync(t).then(xlUse); }\n    edit.href = edit.href.replace(\u002F([?&]t=)[^&]*\u002F, \"$1\" + encodeURIComponent(t));\n    fx.href = fx.href.replace(\u002F&t=[^&]*\u002F, \"\") + (input.value ? \"&t=\" + encodeURIComponent(input.value) : \"\");\n  });\n  input.addEventListener(\"keydown\", function(e){ if (e.keyCode == 13 && !e.isComposing) { download(\"png\"); } });\n  color.addEventListener(\"input\", function(){ sample.style.color = color.value; });\n  fit();\n  \u002F\u002F 字型載入後才顯示 ( 失敗或太久就直接顯示 )\n  var shown = false, show = function(){\n    if (shown) { return; }\n    shown = true;\n    Array.from(document.querySelectorAll(\".mt-font-wait\")).forEach(function(n){ n.classList.remove(\"mt-font-wait\"); });\n  };\n  \u002F\u002F 分割的字型: 以 xfl 載入頁面上用到的字, 輸入時再補\n  var xlDir = sample.getAttribute(\"data-xl\"), xl = null;\n  var xlUse = function(){\n    [sample].concat(nodes, Array.from(document.querySelectorAll(\".mt-font-glyphs span\"))).forEach(function(n){\n      n.style.fontFamily = '\"' + xl.name + '\", Helvetica, Arial';\n    });\n  };\n  \u002F\u002F xfl 在之後的 bundle 才載入, 等 DOMContentLoaded\n  if (xlDir) {\n    setTimeout(show, 8000);\n    document.addEventListener(\"DOMContentLoaded\", function(){\n      xfl.load({path: xlDir, name: sample.getAttribute(\"data-name\")}).then(function(f){\n        xl = f;\n        return f.sync(name + nodes[0].textContent + document.querySelector(\".mt-font-glyphs\").textContent);\n      }).then(function(){ xlUse(); return document.fonts.ready; }).then(show, show);\n    });\n  } else if (document.fonts && document.fonts.load) {\n    document.fonts.load('40px \"mt-font-preview\"', name).then(show, show);\n    setTimeout(show, 8000);\n  } else { show(); }\n  \u002F\u002F 下載: 字形外框 ( opentype, 由 xlfont 載入 ) 轉成 path. svg 直接輸出, png 以 canvas 畫 2 倍大, 都是透明底\n  var otf = null;\n  var getOtf = function(){\n    return otf || (otf = xfl.load({path: sample.getAttribute(\"data-font\"), name: sample.getAttribute(\"data-name\")})\n      .then(function(f){ return f.getotf(); })\n      .catch(function(e){ otf = null; return Promise.reject(e); }));\n  };\n  var build = function(){\n    return getOtf().then(function(o){\n      var p = o.getPath(text(), 0, 0, 120), b = p.getBoundingBox(), pad = 12;\n      if (!(b.x2 \u003E b.x1)) { p = o.getPath(name, 0, 0, 120); b = p.getBoundingBox(); }\n      var x = Math.floor(b.x1 - pad), y = Math.floor(b.y1 - pad), w = Math.ceil(b.x2 + pad) - x, h = Math.ceil(b.y2 + pad) - y;\n      return {d: p.toPathData(2), x: x, y: y, w: w, h: h};\n    });\n  };\n  var save = function(blob, ext){\n    var a = document.createElement(\"a\"), url = URL.createObjectURL(blob);\n    a.href = url;\n    a.download = (text().replace(\u002F[\\\\\\\u002F:*?\"\u003C\u003E|\\r\\n]+\u002Fg, \" \").trim().substring(0, 40) || name) + \".\" + ext;\n    document.body.appendChild(a);\n    a.click();\n    a.remove();\n    setTimeout(function(){ URL.revokeObjectURL(url); }, 10000);\n  };\n  var download = function(type){\n    if (window.gtag) { gtag(\"event\", \"download\", {format: type, from: \"font_page\", font: name}); }\n    \u002F\u002F 分割的字型要下載整個字型檔才能轉成外框, 交給 editor\n    if (xlDir) { location.href = edit.href; return; }\n    build().then(function(r){\n      if (type == \"svg\") {\n        var svg = '\u003Csvg xmlns=\"http:\u002F\u002Fwww.w3.org\u002F2000\u002Fsvg\" width=\"' + r.w + '\" height=\"' + r.h + '\" viewBox=\"' + [r.x, r.y, r.w, r.h].join(\" \") + '\"\u003E\u003Cpath d=\"' + r.d + '\" fill=\"' + color.value + '\"\u002F\u003E\u003C\u002Fsvg\u003E';\n        return save(new Blob([svg], {type: \"image\u002Fsvg+xml\"}), \"svg\");\n      }\n      var c = document.createElement(\"canvas\"), ctx = c.getContext(\"2d\");\n      c.width = r.w * 2; c.height = r.h * 2;\n      ctx.scale(2, 2);\n      ctx.translate(-r.x, -r.y);\n      ctx.fillStyle = color.value;\n      ctx.fill(new Path2D(r.d));\n      c.toBlob(function(b){ save(b, \"png\"); }, \"image\u002Fpng\");\n    }).catch(function(e){ console.warn(\"[maketext] font download:\", e); location.href = edit.href; });\n  };\n  Array.from(document.querySelectorAll(\".mt-font-dl\")).forEach(function(n){\n    n.addEventListener(\"click\", function(){ download(n.getAttribute(\"data-type\")); });\n  });\n})();\u003C\u002Fscript\u003E";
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
        typeof c !== 'undefined' ? c : undefined, "category" in locals_for_with ?
        locals_for_with.category :
        typeof category !== 'undefined' ? category : undefined, "categoryTitle" in locals_for_with ?
        locals_for_with.categoryTitle :
        typeof categoryTitle !== 'undefined' ? categoryTitle : undefined, "cssLoader" in locals_for_with ?
        locals_for_with.cssLoader :
        typeof cssLoader !== 'undefined' ? cssLoader : undefined, "debug" in locals_for_with ?
        locals_for_with.debug :
        typeof debug !== 'undefined' ? debug : undefined, "decache" in locals_for_with ?
        locals_for_with.decache :
        typeof decache !== 'undefined' ? decache : undefined, "defStyle" in locals_for_with ?
        locals_for_with.defStyle :
        typeof defStyle !== 'undefined' ? defStyle : undefined, "defer" in locals_for_with ?
        locals_for_with.defer :
        typeof defer !== 'undefined' ? defer : undefined, "description" in locals_for_with ?
        locals_for_with.description :
        typeof description !== 'undefined' ? description : undefined, "effects" in locals_for_with ?
        locals_for_with.effects :
        typeof effects !== 'undefined' ? effects : undefined, "encodeURI" in locals_for_with ?
        locals_for_with.encodeURI :
        typeof encodeURI !== 'undefined' ? encodeURI : undefined, "encodeURIComponent" in locals_for_with ?
        locals_for_with.encodeURIComponent :
        typeof encodeURIComponent !== 'undefined' ? encodeURIComponent : undefined, "escape" in locals_for_with ?
        locals_for_with.escape :
        typeof escape !== 'undefined' ? escape : undefined, "favicon" in locals_for_with ?
        locals_for_with.favicon :
        typeof favicon !== 'undefined' ? favicon : undefined, "font" in locals_for_with ?
        locals_for_with.font :
        typeof font !== 'undefined' ? font : undefined, "fontLinks" in locals_for_with ?
        locals_for_with.fontLinks :
        typeof fontLinks !== 'undefined' ? fontLinks : undefined, "fontParam" in locals_for_with ?
        locals_for_with.fontParam :
        typeof fontParam !== 'undefined' ? fontParam : undefined, "footCols" in locals_for_with ?
        locals_for_with.footCols :
        typeof footCols !== 'undefined' ? footCols : undefined, "footPartners" in locals_for_with ?
        locals_for_with.footPartners :
        typeof footPartners !== 'undefined' ? footPartners : undefined, "gaIds" in locals_for_with ?
        locals_for_with.gaIds :
        typeof gaIds !== 'undefined' ? gaIds : undefined, "glyphs" in locals_for_with ?
        locals_for_with.glyphs :
        typeof glyphs !== 'undefined' ? glyphs : undefined, "hashfile" in locals_for_with ?
        locals_for_with.hashfile :
        typeof hashfile !== 'undefined' ? hashfile : undefined, "images" in locals_for_with ?
        locals_for_with.images :
        typeof images !== 'undefined' ? images : undefined, "isDef" in locals_for_with ?
        locals_for_with.isDef :
        typeof isDef !== 'undefined' ? isDef : undefined, "isSc" in locals_for_with ?
        locals_for_with.isSc :
        typeof isSc !== 'undefined' ? isSc : undefined, "label" in locals_for_with ?
        locals_for_with.label :
        typeof label !== 'undefined' ? label : undefined, "langs" in locals_for_with ?
        locals_for_with.langs :
        typeof langs !== 'undefined' ? langs : undefined, "libLoader" in locals_for_with ?
        locals_for_with.libLoader :
        typeof libLoader !== 'undefined' ? libLoader : undefined, "lic" in locals_for_with ?
        locals_for_with.lic :
        typeof lic !== 'undefined' ? lic : undefined, "licenses" in locals_for_with ?
        locals_for_with.licenses :
        typeof licenses !== 'undefined' ? licenses : undefined, "lng" in locals_for_with ?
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
        typeof section !== 'undefined' ? section : undefined, "similar" in locals_for_with ?
        locals_for_with.similar :
        typeof similar !== 'undefined' ? similar : undefined, "sizeText" in locals_for_with ?
        locals_for_with.sizeText :
        typeof sizeText !== 'undefined' ? sizeText : undefined, "styleName" in locals_for_with ?
        locals_for_with.styleName :
        typeof styleName !== 'undefined' ? styleName : undefined, "styleUrl" in locals_for_with ?
        locals_for_with.styleUrl :
        typeof styleUrl !== 'undefined' ? styleUrl : undefined, "sub" in locals_for_with ?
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
        typeof webapp !== 'undefined' ? webapp : undefined, "xlDir" in locals_for_with ?
        locals_for_with.xlDir :
        typeof xlDir !== 'undefined' ? xlDir : undefined, "year" in locals_for_with ?
        locals_for_with.year :
        typeof year !== 'undefined' ? year : undefined, "zhSample" in locals_for_with ?
        locals_for_with.zhSample :
        typeof zhSample !== 'undefined' ? zhSample : undefined));
    ;;return pug_html;}; module.exports = template; })() 