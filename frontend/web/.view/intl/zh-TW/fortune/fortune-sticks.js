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
    
    (function (Array, CN, JSON, Math, Object, P, PY_G, PY_Z, R, S, String, T, alternates, asseturl, b64img, blockLoader, bundleurl, c, cn, cssLoader, cut, data, debug, decache, defer, description, escape, expl, faq, favicon, footCols, footPartners, fullName, fun, gaIds, hashfile, images, libLoader, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, noName, noindex, ogLng, ogLocale, page, pageUrl, pinyin, poems, scriptLoader, sd, secPath, section, srcNote, sub, subUrl, thumb, thumbnail, title, toneName, url, version, webapp) {
      pug_mixins["poemList"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv class=\"fw-list\"\u003E";
// iterate poems
;(function(){
  var $$obj = poems;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var p = $$obj[pug_index0];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", subUrl(p.n), true, true)+pug_attr("aria-current", (P && P.n == p.n ? "page" : null), true, true)) + "\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = noName(p)) ? "" : pug_interp)) + "\u003C\u002Fb\u003E" + (pug_escape(null == (pug_interp = p.gz) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = toneName(p)) ? "" : pug_interp)) + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = p.poem[0]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var p = $$obj[pug_index0];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", subUrl(p.n), true, true)+pug_attr("aria-current", (P && P.n == p.n ? "page" : null), true, true)) + "\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = noName(p)) ? "" : pug_interp)) + "\u003C\u002Fb\u003E" + (pug_escape(null == (pug_interp = p.gz) ? "" : pug_interp)) + " · " + (pug_escape(null == (pug_interp = toneName(p)) ? "" : pug_interp)) + "\u003Cspan\u003E" + (pug_escape(null == (pug_interp = p.poem[0]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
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
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var o = $$obj[pug_index1];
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
    for (var pug_index1 in $$obj) {
      $$l++;
      var o = $$obj[pug_index1];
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
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var o = $$obj[pug_index2];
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
    for (var pug_index2 in $$obj) {
      $$l++;
      var o = $$obj[pug_index2];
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
var T = function(en, zh, ja) { return lng == "zh-tw" ? zh : lng == "ja" ? ja : en; };
var poems = page.poems || [];
var CN = "一二三四五六七八九十";
// 中文數字 ( 1 ~ 60 )
var cn = function(n) { var a = Math.floor(n / 10), b = n % 10; return n <= 10 ? CN[n - 1] : (a > 1 ? CN[a - 1] : "") + "十" + (b ? CN[b - 1] : ""); };
var PY_G = ["Jia", "Yi", "Bing", "Ding", "Wu", "Ji", "Geng", "Xin", "Ren", "Gui"];
var PY_Z = {"子": "zi", "丑": "chou", "寅": "yin", "卯": "mao", "辰": "chen", "巳": "si", "午": "wu", "未": "wei", "申": "shen", "酉": "you", "戌": "xu", "亥": "hai"};
var pinyin = function(p) { return PY_G[Math.floor((p.n - 1) / 6)] + PY_Z[p.gz[1]]; };
// 籤名: 第一籤 甲子 / Stick No. 1 (Jiazi) / 第1籤 甲子
var noName = function(p) { return T("Stick No. " + p.n, "第" + cn(p.n) + "籤", "第" + p.n + "籤"); };
var fullName = function(p) { return T("Fortune Stick No. " + p.n + " (" + pinyin(p) + " " + p.gz + ")", "第" + cn(p.n) + "籤 " + p.gz, "第" + p.n + "籤 " + p.gz); };
var toneName = function(p) { return t(page.tones[String(p.tone)]); };
var expl = function(p) { return lng == "zh-tw" ? p.zh : lng == "ja" ? p.ja : p.en.text; };
var subUrl = function(n) { return lurl("/fortune/fortune-sticks/" + n + "/"); };
var cut = function(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
var P = sub ? poems[+sub - 1] : null;
var R = {
  sheng: T("Holy Answer", "聖筊", "聖筊"),
  xiao: T("Laughing Answer", "笑筊", "笑筊"),
  yin: T("Yin Answer", "陰筊", "陰筊"),
  li: T("Standing Block", "立筊", "立筊")
};
var srcNote = T("The poems are the traditional Sixty Jiazi fortune poems (六十甲子籤) used in many Taiwanese temples. They were passed down anonymously from the Qing dynasty or earlier and are in the public domain; wording differs slightly from temple to temple. The text here was collated by comparing several transcriptions. The translations, explanations and the favorable / mixed / hold-steady labels were written by maketext.io.", "籤詩原文為台灣許多廟宇（如媽祖廟）使用的「六十甲子籤」，為清代以前流傳的民間籤詩，作者不詳，屬於公共領域；各廟用字略有出入，本站比對多個轉錄版本後校定。白話解釋與吉、平、宜守的分類為本站撰寫的解讀。", "籤詩の原文は、台湾の多くの寺廟（媽祖廟など）で使われている「六十甲子籤」です。清代以前から伝わる作者不詳の民間の籤詩で、パブリックドメインにあたります。寺廟によって字句が少しずつ異なるため、複数の写本を比べて校訂しました。日本語の解説と「吉・平・守」の分類は本站（maketext.io）によるものです。");
var fun = T("For entertainment and reflection only. Please make important decisions with your own judgment.", "僅供娛樂與參考，重要的決定請自己判斷。", "エンターテインメント・参考用です。大切な判断はご自身で。");
if (P) {
  title = T(
    "Fortune Stick No. " + P.n + " (" + pinyin(P) + " " + P.gz + ") - 60 Jiazi Poem Meaning · maketext.io",
    "六十甲子籤 第" + cn(P.n) + "籤 " + P.gz + "：" + P.poem[0] + " - 籤詩白話解說 · maketext.io",
    "六十甲子籤 第" + P.n + "籤 " + P.gz + "「" + P.poem[0] + "」の意味と解説 · maketext.io"
  );
  description = cut(T(
    "Chinese fortune stick no. " + P.n + " (" + P.gz + ") of the 60 Jiazi temple poems, translated: \"" + P.en.lines[0].replace(/[;,]$/, "") + "...\" " + P.en.text,
    "六十甲子籤第" + cn(P.n) + "籤 " + P.gz + "（" + toneName(P) + "）：" + P.poem.join("，") + "。" + P.zh,
    "六十甲子籤の第" + P.n + "籤（" + P.gz + "・" + toneName(P) + "）「" + P.poem.join("、") + "」。" + P.ja
  ), lng == "en" ? 200 : 150);
} else {
  webapp = T("Chinese Fortune Sticks Online", "線上求籤", "オンライン求籤");
  var S = {
    lng: lng, url: url, R: R,
    tones: {"0": t(page.tones["0"]), "1": t(page.tones["1"]), "2": t(page.tones["2"])},
    poems: poems.map(function(p) { return {n: p.n, gz: p.gz, poem: p.poem, tone: p.tone, no: noName(p), name: fullName(p), text: expl(p), en: lng == "en" ? p.en.lines : null, href: "https://maketext.io" + subUrl(p.n), path: subUrl(p.n)}; }),
    shake: T("Shake the cup", "搖籤筒", "籤筒を振る"),
    shakeAgain: T("Put it back & shake again", "放回重新搖籤", "戻してもう一度振る"),
    shaking: T("Shaking…", "搖籤中…", "振っています…"),
    toss: T("Toss to confirm", "擲筊確認", "ポエで確かめる"),
    tossing: T("Tossing…", "擲筊中…", "投げています…"),
    again: T("Draw another stick", "再求一支籤", "もう一度引く"),
    drawn: T("You drew stick no. {n} ({gz}). Toss the moon blocks to ask if this is the right one.", "抽到{no}（{gz}）。擲筊請示：是不是這一支籤？", "{no}（{gz}）が出ました。ポエを投げて、この籤でよいか神様に確かめましょう。"),
    okOne: T("Holy answer: this is your stick.", "聖筊！就是這一支籤。", "聖筊！この籤で決まりです。"),
    okThree: T("Three holy answers in a row: this is your stick.", "連續三個聖筊！就是這一支籤。", "聖筊が3回続きました！この籤で決まりです。"),
    progress: T("Holy answer {k} of {need}. Toss again.", "聖筊 {k} / {need}，請再擲。", "聖筊 {k} / {need}。もう一度投げましょう。"),
    notThis: T("{r}: not this stick. Put it back and shake again.", "{r}：不是這一支，把籤放回籤筒，重新搖籤。", "{r}：この籤ではありません。籤を戻して、もう一度振りましょう。"),
    standing: T("A block landed standing. Toss again.", "立筊，請再擲一次。", "ポエが立ちました。もう一度投げましょう。"),
    asked: T("Question", "所問", "質問"),
    meaning: T("Meaning", "白話", "解説"),
    more: T("Full explanation", "看完整解說", "詳しい解説を読む"),
    cardTitle: T("60 Jiazi Fortune Poem", "六十甲子籤", "六十甲子籤"),
    shareTitle: T("My fortune stick", "我求到的籤", "私の籤"),
    copied: T("Copied", "已複製", "コピーしました"),
    linkCopied: T("Text & link copied", "已複製文字與連結", "テキストとリンクをコピーしました"),
    foot: T("For fun and reflection only", "僅供娛樂與參考", "エンターテインメントとしてお楽しみください"),
    file: T("fortune-stick", "籤詩", "籤詩")
  };
  var data = JSON.stringify(S).replace(/</g, "\\u003c");
  var faq = [
    [T("How does drawing a fortune stick work?", "求籤的步驟是什麼？", "求籤はどうやるのですか？"),
     T("You tell the deity who you are and what you want to ask, shake the bamboo cup until one stick falls or rises out, then toss the moon blocks to ask whether it's really your stick. Only a holy answer confirms it; otherwise you put the stick back and draw again. Then you look up the poem that matches the number.", "先向神明報上姓名、說明想問的事，搖動籤筒直到一支籤掉出或冒出來，再擲筊請示是不是這一支。擲出聖筊才算數，否則把籤放回重抽。確認後再依籤號拿對應的籤詩。", "神様に名前と聞きたいことを伝え、籤筒を振って1本の籤を出します。次にポエを投げて、その籤でよいかを確かめます。聖筊が出たら決まり、出なければ籤を戻して引き直します。最後に番号に対応する籤詩を受け取ります。")],
    [T("Why do I have to toss the moon blocks after drawing?", "為什麼抽到籤之後還要擲筊？", "籤を引いたあと、なぜポエを投げるのですか？"),
     T("The stick that comes out of the cup might be chance; the holy answer is the deity's confirmation that this poem is meant for your question. Many temples ask for one holy answer, some for three in a row.", "搖出來的籤可能只是偶然，擲出聖筊代表神明確認這首籤詩就是給你這個問題的答案。多數廟宇擲到一個聖筊即可，有些要連續三個。", "籤筒から出た籤は偶然かもしれないので、聖筊によって「この籤があなたの問いへの答え」だと神様に確認してもらいます。聖筊1回でよい寺廟が多いですが、3回連続を求めるところもあります。")],
    [T("What are the 60 Jiazi fortune poems?", "六十甲子籤是什麼？", "六十甲子籤とは？"),
     T("A set of sixty seven-character quatrains, one for each pair in the 60-year cycle of Heavenly Stems and Earthly Branches (甲子, 甲寅 ...). It's one of the most widely used sets in Taiwan, especially at Mazu temples. The poems were passed down anonymously and are in the public domain.", "以天干地支（甲子、甲寅……）編號的六十首七言籤詩，是台灣最常見的籤詩之一，媽祖廟尤其常用。籤詩作者不詳，代代流傳，屬於公共領域。", "天干と地支の組み合わせ（甲子、甲寅…）で番号をつけた60首の七言の詩で、台湾、とくに媽祖廟でもっともよく使われる籤のひとつです。作者不詳で代々伝わってきたもので、パブリックドメインにあたります。")],
    [T("I drew an unlucky stick. What now?", "抽到不好的籤怎麼辦？", "良くない籤が出たら？"),
     T("Read it as advice rather than a verdict. Most \"bad\" poems really say: wait, be careful, don't force it. Many people simply take it as a reminder to slow down, and some ask again on another day.", "把籤詩當成提醒，而不是判決。大多數看起來不好的籤，其實是在說「時機未到、謹慎行事、不要強求」。照著調整腳步就好，也可以改天再來問。", "判決ではなく助言として読みましょう。悪く見える籤の多くは「まだ時期ではない」「慎重に」「無理をしない」と言っています。歩みを整えるきっかけにして、日を改めて聞くのもよいでしょう。")],
    [T("Can I ask the same question again?", "同一件事可以一直問嗎？", "同じことを何度も聞いてもいい？"),
     T("Traditionally, no: ask once, read the answer, and act on it. Drawing again and again until you get a poem you like defeats the purpose.", "傳統上同一件事問一次就好，依籤詩的提醒去做。一直重抽到滿意為止，就失去求籤的意義了。", "伝統的には、同じことは一度だけ聞き、その答えに従います。気に入る籤が出るまで引き直すのは本来の意味を失ってしまいます。")]
  ];
}
var pageUrl = url
pug_html = pug_html + "\u003Chead prefix=\"og: http:\u002F\u002Fogp.me\u002Fns#\"\u003E";
if (!debug) {
var gaIds = ["G-9220DQ9M90"]
pug_html = pug_html + "\u003Cscript" + (pug_attr("async", true, true, true)+pug_attr("src", "https://www.googletagmanager.com/gtag/js?id=" + gaIds[0], true, true)) + "\u003E\u003C\u002Fscript\u003E\u003Cscript\u003Ewindow.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\u003C\u002Fscript\u003E";
// iterate gaIds
;(function(){
  var $$obj = gaIds;
  if ('number' == typeof $$obj.length) {
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var id = $$obj[pug_index3];
pug_html = pug_html + "\u003Cscript\u003Egtag('config', '" + (pug_escape(null == (pug_interp = id) ? "" : pug_interp)) + "');\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index3 in $$obj) {
      $$l++;
      var id = $$obj[pug_index3];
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
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var a = $$obj[pug_index4];
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug_attr("hreflang", lngTag[a.lng], true, true)+pug_attr("href", a.href, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index4 in $$obj) {
      $$l++;
      var a = $$obj[pug_index4];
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
if (!P) {
pug_html = pug_html + "\u003Cscript type=\"application\u002Fld+json\"\u003E" + (null == (pug_interp = JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(function(q) { return {"@type": "Question", name: q[0], acceptedAnswer: {"@type": "Answer", text: q[1]}}; })}).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E";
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
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var n = $$obj[pug_index5];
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
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var n = $$obj[pug_index5];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index7 = 0, $$l = $$obj.length; pug_index7 < $$l; pug_index7++) {
        var i = $$obj[pug_index7];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index7 in $$obj) {
      $$l++;
      var i = $$obj[pug_index7];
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
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var l = $$obj[pug_index8];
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
    for (var pug_index8 in $$obj) {
      $$l++;
      var l = $$obj[pug_index8];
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
if (P) {
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini fw-hero fw-sub\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/fortune-sticks/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("60 Jiazi Fortune Sticks", "六十甲子籤", "六十甲子籤")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = T("Fortune Stick No. " + P.n + " (" + pinyin(P) + " " + P.gz + ")", "六十甲子籤 第" + cn(P.n) + "籤 " + P.gz, "六十甲子籤 第" + P.n + "籤 " + P.gz)) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"fw-poem-page\"\u003E\u003Cdiv class=\"fw-paper\"\u003E\u003Cdiv class=\"fw-paper-no\"\u003E" + (pug_escape(null == (pug_interp = "第" + cn(P.n) + "籤") ? "" : pug_interp)) + " " + (pug_escape(null == (pug_interp = P.gz) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-vert\" lang=\"zh-Hant\"\u003E";
// iterate P.poem
;(function(){
  var $$obj = P.poem;
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var l = $$obj[pug_index9];
pug_html = pug_html + "\u003Cdiv\u003E" + (pug_escape(null == (pug_interp = l) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var l = $$obj[pug_index9];
pug_html = pug_html + "\u003Cdiv\u003E" + (pug_escape(null == (pug_interp = l) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-poem-body\"\u003E\u003Cp\u003E\u003Cspan" + (pug_attr("class", pug_classes(["fw-tone-tag","fw-tone-" + P.tone], [false,true]), false, true)) + "\u003E" + (pug_escape(null == (pug_interp = toneName(P)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan class=\"text-muted small\"\u003E" + (pug_escape(null == (pug_interp = T(" (maketext.io's reading)", "（本站解讀）", "（本サイトの解釈）")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fp\u003E";
if (lng == "en") {
pug_html = pug_html + "\u003Ch2\u003ETranslation\u003C\u002Fh2\u003E\u003Cp class=\"fw-en-lines\"\u003E";
// iterate P.en.lines
;(function(){
  var $$obj = P.en.lines;
  if ('number' == typeof $$obj.length) {
      for (var i = 0, $$l = $$obj.length; i < $$l; i++) {
        var l = $$obj[i];
pug_html = pug_html + (pug_escape(null == (pug_interp = l) ? "" : pug_interp));
if (i < 3) {
pug_html = pug_html + "\u003Cbr\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var i in $$obj) {
      $$l++;
      var l = $$obj[i];
pug_html = pug_html + (pug_escape(null == (pug_interp = l) ? "" : pug_interp));
if (i < 3) {
pug_html = pug_html + "\u003Cbr\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fp\u003E\u003Ch2\u003EMeaning\u003C\u002Fh2\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = P.en.text) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
}
else
if (lng == "ja") {
pug_html = pug_html + "\u003Ch2\u003E原文\u003C\u002Fh2\u003E\u003Cp lang=\"zh-Hant\"\u003E" + (pug_escape(null == (pug_interp = P.poem.join("，") + "。") ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Ch2\u003E解説\u003C\u002Fh2\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = P.ja) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
}
else {
pug_html = pug_html + "\u003Ch2\u003E籤詩\u003C\u002Fh2\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = P.poem.join("，") + "。") ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Ch2\u003E白話解釋\u003C\u002Fh2\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = P.zh) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
}
pug_html = pug_html + "\u003Cdiv class=\"fw-actions\" id=\"fw-actions\"\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-copy\" type=\"button\"\u003E\u003Ci class=\"fa fa-copy\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Copy", "複製", "コピー")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-share\" type=\"button\"\u003E\u003Ci class=\"fa fa-share-alt\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Share", "分享", "シェア")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-img\" type=\"button\"\u003E\u003Ci class=\"fa fa-image\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Image", "存成圖片", "画像で保存")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-pager\"\u003E";
if (P.n > 1) {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", subUrl(P.n - 1), true, true)+" rel=\"prev\"") + "\u003E&larr; " + (pug_escape(null == (pug_interp = noName(poems[P.n - 2])) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + "\u003Cspan\u003E\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003Ca" + (" class=\"btn fw-go-sm\""+pug_attr("href", lurl("/fortune/fortune-sticks/"), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = T("Draw a stick online", "線上求籤", "オンラインで引く")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
if (P.n < 60) {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", subUrl(P.n + 1), true, true)+" rel=\"next\"") + "\u003E" + (pug_escape(null == (pug_interp = noName(poems[P.n])) ? "" : pug_interp)) + " &rarr;\u003C\u002Fa\u003E";
}
else {
pug_html = pug_html + "\u003Cspan\u003E\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-note\"\u003E" + (pug_escape(null == (pug_interp = fun) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info fw-info\"\u003E\u003Ch2\u003E" + (pug_escape(null == (pug_interp = T("All 60 Jiazi Fortune Poems", "六十甲子籤 全部籤詩", "六十甲子籤 一覧")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
pug_mixins["poemList"]();
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = T("About the Poems", "籤詩來源", "籤詩について")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp class=\"fw-src\"\u003E" + (pug_escape(null == (pug_interp = srcNote) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cp class=\"fw-src\"\u003E" + (pug_escape(null == (pug_interp = fun) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cp\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E&larr; " + (pug_escape(null == (pug_interp = T("All fortune telling", "所有占卜", "占い一覧")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var c = $$obj[pug_index11];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index12 = 0, $$l = $$obj.length; pug_index12 < $$l; pug_index12++) {
        var i = $$obj[pug_index12];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index12 in $$obj) {
      $$l++;
      var i = $$obj[pug_index12];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var c = $$obj[pug_index11];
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
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fnav\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-partners\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003EPartner Sites\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-plist\"\u003E";
// iterate footPartners
;(function(){
  var $$obj = footPartners;
  if ('number' == typeof $$obj.length) {
      for (var pug_index14 = 0, $$l = $$obj.length; pug_index14 < $$l; pug_index14++) {
        var p = $$obj[pug_index14];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index14 in $$obj) {
      $$l++;
      var p = $$obj[pug_index14];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-bottom\"\u003E\u003Cspan\u003E&copy; 2018 ~ \u003Cspan class=\"mt-year\"\u003E2026\u003C\u002Fspan\u003E Maketext.io\u003C\u002Fspan\u003E\u003Cspan class=\"mt-foot-links\"\u003E\u003Ca href=\"\u002Ftos\"\u003ETerms of Use\u003C\u002Fa\u003E\u003Ca href=\"\u002Fprivacy\"\u003EPrivacy Policy\u003C\u002Fa\u003E\u003Ca href=\"\u002Farticles\u002Fawesome-text-makers\u002F\"\u003EAwesome Text Makers\u003C\u002Fa\u003E\u003Ca href=\"mailto:contact@maketext.io\"\u003EContact\u003C\u002Fa\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003EArray.from(document.querySelectorAll('.mt-year')).map(function(n) { n.textContent = new Date().getFullYear(); });\u003C\u002Fscript\u003E";
var sd = {lng: lng, url: "https://maketext.io" + subUrl(P.n), name: fullName(P), no: noName(P), gz: P.gz, tone: toneName(P), poem: P.poem, text: expl(P), en: lng == "en" ? P.en.lines : null,
  meaning: T("Meaning", "白話", "解説"), cardTitle: T("60 Jiazi Fortune Poem", "六十甲子籤", "六十甲子籤"), shareTitle: fullName(P),
  copied: T("Copied", "已複製", "コピーしました"), linkCopied: T("Text & link copied", "已複製文字與連結", "テキストとリンクをコピーしました"),
  foot: T("For fun and reflection only", "僅供娛樂與參考", "エンターテインメントとしてお楽しみください"), file: T("fortune-stick-" + P.n, "六十甲子籤-第" + cn(P.n) + "籤", "六十甲子籤-第" + P.n + "籤")};
pug_html = pug_html + "\u003Cscript id=\"fw-data\" type=\"application\u002Fjson\"\u003E" + (null == (pug_interp = JSON.stringify(sd).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E\u003Cscript type=\"module\" src=\"\u002Fjs\u002Ffortune\u002Ftw\u002Ffortune-sticks.js\"\u003E\u003C\u002Fscript\u003E";
}
else {
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini fw-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Fortune", "占卜", "占い")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = T("Chinese Fortune Sticks Online", "線上求籤", "オンライン求籤（台湾のおみくじ）")) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = T("Think of your question, shake the cup of bamboo sticks, then toss the moon blocks to confirm your stick — the way it's done in Taiwanese temples.", "心中默念想問的事，搖動籤筒抽出一支籤，再擲筊請示神明，確認後得到六十甲子籤的籤詩與白話解釋。", "聞きたいことを心に思い浮かべて籤筒を振り、出た籤をポエで確かめてから、六十甲子籤の籤詩を受け取りましょう。台湾の寺廟と同じ手順です。")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-tool\"\u003E\u003Cdiv" + (" class=\"fw-stage\""+" id=\"fw-stage\" role=\"button\" tabindex=\"0\""+pug_attr("aria-label", S.shake, true, true)) + "\u003E\u003Cdiv class=\"fw-stage-hint\"\u003E" + (pug_escape(null == (pug_interp = T("Tap to shake the cup", "點一下開始搖籤", "タップで籤筒を振る")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cbutton" + (" class=\"fw-sound\""+" id=\"fw-sound\" type=\"button\""+pug_attr("title", T("Sound", "音效", "効果音"), true, true)+pug_attr("aria-label", T("Sound", "音效", "効果音"), true, true)) + "\u003E\u003Ci class=\"fa fa-volume-up\"\u003E\u003C\u002Fi\u003E\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-panel text-left\"\u003E\u003Col class=\"fw-steps\" id=\"fw-steps\"\u003E\u003Cli class=\"on\"\u003E" + (pug_escape(null == (pug_interp = T("Ask", "請示", "お願い")) ? "" : pug_interp)) + "\u003C\u002Fli\u003E\u003Cli\u003E" + (pug_escape(null == (pug_interp = T("Shake", "搖籤", "籤を振る")) ? "" : pug_interp)) + "\u003C\u002Fli\u003E\u003Cli\u003E" + (pug_escape(null == (pug_interp = T("Confirm", "擲筊", "ポエ")) ? "" : pug_interp)) + "\u003C\u002Fli\u003E\u003Cli\u003E" + (pug_escape(null == (pug_interp = T("Poem", "籤詩", "籤詩")) ? "" : pug_interp)) + "\u003C\u002Fli\u003E\u003C\u002Fol\u003E\u003Clabel class=\"fw-label\" for=\"fw-q\"\u003E" + (pug_escape(null == (pug_interp = T("Your question (optional — you can just think it)", "想問的事（可留白，心中默念即可）", "質問（空欄のまま心の中で唱えてもOK）")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003Cinput" + (" class=\"form-control\""+" id=\"fw-q\" type=\"text\" maxlength=\"60\""+pug_attr("placeholder", T("e.g. How will my new job go?", "例：新工作順不順利？", "例：新しい仕事はうまくいく？"), true, true)) + "\u003E\u003Cdiv class=\"fw-mode\"\u003E\u003Clabel\u003E\u003Cinput" + (" type=\"radio\" name=\"fw-need\" value=\"1\""+pug_attr("checked", true, true, true)) + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = T("1 holy answer", "一個聖筊", "聖筊1回")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Clabel\u003E\u003Cinput type=\"radio\" name=\"fw-need\" value=\"3\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = T("3 in a row", "連續三聖筊", "聖筊3回連続")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-msg\" id=\"fw-msg\"\u003E" + (pug_escape(null == (pug_interp = T("Tell the deity who you are and what you want to ask, then shake the cup.", "先在心中向神明報上姓名與想問的事，再搖籤筒。", "心の中で神様に名前と聞きたいことを伝えてから、籤筒を振りましょう。")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cbutton class=\"btn btn-block fw-go\" id=\"fw-go\" type=\"button\"\u003E" + (pug_escape(null == (pug_interp = S.shake) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cdiv class=\"fw-hist\" id=\"fw-hist\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-result\" id=\"fw-result\" aria-live=\"polite\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"fw-actions\""+" id=\"fw-actions\""+pug_attr("hidden", true, true, true)) + "\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-copy\" type=\"button\"\u003E\u003Ci class=\"fa fa-copy\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Copy", "複製", "コピー")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-share\" type=\"button\"\u003E\u003Ci class=\"fa fa-share-alt\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Share", "分享", "シェア")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-img\" type=\"button\"\u003E\u003Ci class=\"fa fa-image\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Image", "存成圖片", "画像で保存")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-note\"\u003E" + (pug_escape(null == (pug_interp = fun) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info fw-info\"\u003E";
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Ch2\u003E怎麼求籤\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E先在心裡（或上方輸入框）向神明報上姓名、出生日期與住址，再說清楚想問的事，一次問一件。\u003C\u002Fli\u003E\u003Cli\u003E按「搖籤筒」，籤筒搖動後會有一支籤冒出來，畫面會顯示籤號。\u003C\u002Fli\u003E\u003Cli\u003E按「擲筊確認」，向神明請示是不是這一支籤。擲出聖筊才算數；笑筊或陰筊表示不是，要把籤放回去重新搖。重要的事可以選「連續三聖筊」。\u003C\u002Fli\u003E\u003Cli\u003E確認後就會看到籤詩原文與白話解釋，每首籤也有自己的解說頁。\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E六十甲子籤是什麼\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E六十甲子籤以天干地支編號，從第一籤「甲子」到第六十籤「癸亥」，共六十首七言四句的籤詩。它是台灣最常見的籤詩，許多媽祖廟、土地公廟都用這一套，也有些廟在六十首之外另加「籤頭」。\u003C\u002Fp\u003E\u003Cp\u003E籤詩用字淺白，多半借自然景物（雲開月出、風平浪靜、枯木逢春）和歷史典故（姜太公八十遇文王）來比喻處境。解籤時要對照自己問的事情來讀，同一首籤問感情和問工作，重點可能不同。\u003C\u002Fp\u003E\u003Cp\u003E本站的吉、平、宜守只是本站的解讀，方便快速理解；廟裡的籤詩通常不寫吉凶等級，也有些廟會另附自己的分類。\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E求籤的規矩\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cul\u003E\u003Cli\u003E一次只問一件事，問題要具體，例如「這份工作做下去會順利嗎」，比「我的未來」容易解。\u003C\u002Fli\u003E\u003Cli\u003E同一件事不要一直重抽，抽到想要的籤為止就失去意義了。\u003C\u002Fli\u003E\u003Cli\u003E籤詩是提醒，不是命令。好籤別得意忘形，不好的籤多半是在說「先等等、謹慎點」。\u003C\u002Fli\u003E\u003Cli\u003E擲筊的意思可以參考\u003Ca" + (pug_attr("href", lurl("/fortune/moon-blocks/"), true, true)) + "\u003E線上擲筊\u003C\u002Fa\u003E。\u003C\u002Fli\u003E\u003C\u002Ful\u003E";
}
else
if (lng == "ja") {
pug_html = pug_html + "\u003Ch2\u003E求籤のやり方\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E心の中で（または上の欄に）神様へ名前・生年月日・住所を伝え、聞きたいことをひとつだけはっきり唱えます。\u003C\u002Fli\u003E\u003Cli\u003E「籤筒を振る」を押すと、籤筒が揺れて1本の籤が出てきます。番号が表示されます。\u003C\u002Fli\u003E\u003Cli\u003E「ポエで確かめる」を押し、この籤でよいかを神様に尋ねます。聖筊が出れば決まり。笑筊・陰筊なら籤を戻して振り直します。大事なことは「聖筊3回連続」を選びましょう。\u003C\u002Fli\u003E\u003Cli\u003E決まると籤詩の原文と解説が表示されます。60首それぞれに解説ページもあります。\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E六十甲子籤とは\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E六十甲子籤は、天干と地支の組み合わせで番号をつけた60首の七言四句の詩で、第一籤「甲子」から第六十籤「癸亥」まであります。台湾でもっとも広く使われている籤で、媽祖廟や土地公廟の多くがこの籤を置いています。\u003C\u002Fp\u003E\u003Cp\u003E日本のおみくじと違い、籤の紙には吉凶よりも詩が中心に書かれています。雲が晴れて月が出る、枯れ木に春が来る、太公望が八十歳で文王に出会う、といった自然や故事のたとえで状況を表すので、自分の問いに当てはめて読むのがコツです。\u003C\u002Fp\u003E\u003Cp\u003Eこのサイトの「吉・平・守」は、わかりやすさのための本サイト独自の解釈です。寺廟の籤には吉凶の等級が書かれていないことも多く、寺廟ごとに独自の分類があることもあります。\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E求籤のマナー\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cul\u003E\u003Cli\u003E聞くことは一度にひとつ、具体的に。「この仕事は順調にいくか」のほうが「私の将来」より読み解きやすくなります。\u003C\u002Fli\u003E\u003Cli\u003E同じことで何度も引き直さないこと。\u003C\u002Fli\u003E\u003Cli\u003E籤詩は命令ではなく助言です。良い籤でも油断せず、悪く見える籤は「少し待って、慎重に」と読みましょう。\u003C\u002Fli\u003E\u003Cli\u003Eポエ（擲筊）の意味は\u003Ca" + (pug_attr("href", lurl("/fortune/moon-blocks/"), true, true)) + "\u003Eオンライン・ポエ占い\u003C\u002Fa\u003Eで詳しく紹介しています。\u003C\u002Fli\u003E\u003C\u002Ful\u003E";
}
else {
pug_html = pug_html + "\u003Ch2\u003EHow to Draw a Fortune Stick\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003ESilently (or in the box above) tell the deity your name, date of birth and address, then ask one clear question.\u003C\u002Fli\u003E\u003Cli\u003EPress \u003Cb\u003EShake the cup\u003C\u002Fb\u003E. The cup of bamboo sticks rattles until one stick rises out, and its number is shown.\u003C\u002Fli\u003E\u003Cli\u003EPress \u003Cb\u003EToss to confirm\u003C\u002Fb\u003E to ask whether this is the right stick. Only a holy answer counts; a laughing or yin answer means it isn't, so put it back and shake again. For something important, choose \u003Cb\u003E3 in a row\u003C\u002Fb\u003E.\u003C\u002Fli\u003E\u003Cli\u003EOnce confirmed, you'll see the poem with an English translation and its meaning. Each of the 60 poems also has its own page.\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EWhat Are the 60 Jiazi Fortune Poems?\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EKau cim (求籤, \u003Ci\u003Eqiú qiān\u003C\u002Fi\u003E) is the practice of drawing a numbered bamboo stick from a cup at a Chinese temple and reading the poem that goes with it. In Taiwan the most common set is the \u003Cb\u003ESixty Jiazi poems\u003C\u002Fb\u003E (六十甲子籤): sixty seven-character quatrains numbered by the 60 pairs of Heavenly Stems and Earthly Branches, from no. 1 \u003Ci\u003EJiazi\u003C\u002Fi\u003E (甲子) to no. 60 \u003Ci\u003EGuihai\u003C\u002Fi\u003E (癸亥). Many Mazu and Earth God temples use this set.\u003C\u002Fp\u003E\u003Cp\u003EThe poems speak in images, such as clouds parting to reveal the moon, a calm sea, a withered tree waiting for spring, or old Jiang Taigong meeting King Wen at eighty, so the trick is to read them against your own question. The same poem may say different things about love and about work.\u003C\u002Fp\u003E\u003Cp\u003EThe Favorable \u002F Mixed \u002F Hold steady labels are maketext.io's own reading, added for quick orientation. Temple slips often don't carry a grade at all.\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003ETemple Etiquette\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cul\u003E\u003Cli\u003EAsk about one thing at a time, and be specific: \"Will this job go well?\" is easier to read than \"my future\".\u003C\u002Fli\u003E\u003Cli\u003EDon't keep redrawing for the same question until you like the answer.\u003C\u002Fli\u003E\u003Cli\u003ETreat the poem as advice, not a command. A good poem isn't a reason to be careless, and a \"bad\" one usually means wait and be careful.\u003C\u002Fli\u003E\u003Cli\u003ELearn more about the confirming toss in \u003Ca" + (pug_attr("href", lurl("/fortune/moon-blocks/"), true, true)) + "\u003EMoon Blocks Online\u003C\u002Fa\u003E.\u003C\u002Fli\u003E\u003C\u002Ful\u003E";
}
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = T("All 60 Fortune Poems", "六十甲子籤 籤詩一覽", "六十甲子籤 一覧")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
pug_mixins["poemList"]();
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = T("FAQ", "常見問題", "よくある質問")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate faq
;(function(){
  var $$obj = faq;
  if ('number' == typeof $$obj.length) {
      for (var pug_index15 = 0, $$l = $$obj.length; pug_index15 < $$l; pug_index15++) {
        var q = $$obj[pug_index15];
pug_html = pug_html + "\u003Ch3 class=\"fw-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index15 in $$obj) {
      $$l++;
      var q = $$obj[pug_index15];
pug_html = pug_html + "\u003Ch3 class=\"fw-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
    }
  }
}).call(this);

pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = T("Source & License", "籤詩來源與授權", "出典とライセンス")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp class=\"fw-src\"\u003E" + (pug_escape(null == (pug_interp = srcNote) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cp class=\"fw-src\"\u003E" + (pug_escape(null == (pug_interp = T("The 3D scene is simulated in your browser with WebGL. ", "擲筊與籤筒畫面以 WebGL 在瀏覽器中即時模擬。", "籤筒とポエの3D画面はWebGLでブラウザ上でシミュレーションしています。") + fun) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cp\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E&larr; " + (pug_escape(null == (pug_interp = T("All fortune telling", "所有占卜", "占い一覧")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-bottom\"\u003E\u003Cspan\u003E&copy; 2018 ~ \u003Cspan class=\"mt-year\"\u003E2026\u003C\u002Fspan\u003E Maketext.io\u003C\u002Fspan\u003E\u003Cspan class=\"mt-foot-links\"\u003E\u003Ca href=\"\u002Ftos\"\u003ETerms of Use\u003C\u002Fa\u003E\u003Ca href=\"\u002Fprivacy\"\u003EPrivacy Policy\u003C\u002Fa\u003E\u003Ca href=\"\u002Farticles\u002Fawesome-text-makers\u002F\"\u003EAwesome Text Makers\u003C\u002Fa\u003E\u003Ca href=\"mailto:contact@maketext.io\"\u003EContact\u003C\u002Fa\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003EArray.from(document.querySelectorAll('.mt-year')).map(function(n) { n.textContent = new Date().getFullYear(); });\u003C\u002Fscript\u003E\u003Cscript id=\"fw-data\" type=\"application\u002Fjson\"\u003E" + (null == (pug_interp = data) ? "" : pug_interp) + "\u003C\u002Fscript\u003E\u003Cscript type=\"module\" src=\"\u002Fjs\u002Ffortune\u002Ftw\u002Ffortune-sticks.js\"\u003E\u003C\u002Fscript\u003E";
}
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
        typeof Array !== 'undefined' ? Array : undefined, "CN" in locals_for_with ?
        locals_for_with.CN :
        typeof CN !== 'undefined' ? CN : undefined, "JSON" in locals_for_with ?
        locals_for_with.JSON :
        typeof JSON !== 'undefined' ? JSON : undefined, "Math" in locals_for_with ?
        locals_for_with.Math :
        typeof Math !== 'undefined' ? Math : undefined, "Object" in locals_for_with ?
        locals_for_with.Object :
        typeof Object !== 'undefined' ? Object : undefined, "P" in locals_for_with ?
        locals_for_with.P :
        typeof P !== 'undefined' ? P : undefined, "PY_G" in locals_for_with ?
        locals_for_with.PY_G :
        typeof PY_G !== 'undefined' ? PY_G : undefined, "PY_Z" in locals_for_with ?
        locals_for_with.PY_Z :
        typeof PY_Z !== 'undefined' ? PY_Z : undefined, "R" in locals_for_with ?
        locals_for_with.R :
        typeof R !== 'undefined' ? R : undefined, "S" in locals_for_with ?
        locals_for_with.S :
        typeof S !== 'undefined' ? S : undefined, "String" in locals_for_with ?
        locals_for_with.String :
        typeof String !== 'undefined' ? String : undefined, "T" in locals_for_with ?
        locals_for_with.T :
        typeof T !== 'undefined' ? T : undefined, "alternates" in locals_for_with ?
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
        typeof c !== 'undefined' ? c : undefined, "cn" in locals_for_with ?
        locals_for_with.cn :
        typeof cn !== 'undefined' ? cn : undefined, "cssLoader" in locals_for_with ?
        locals_for_with.cssLoader :
        typeof cssLoader !== 'undefined' ? cssLoader : undefined, "cut" in locals_for_with ?
        locals_for_with.cut :
        typeof cut !== 'undefined' ? cut : undefined, "data" in locals_for_with ?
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
        typeof escape !== 'undefined' ? escape : undefined, "expl" in locals_for_with ?
        locals_for_with.expl :
        typeof expl !== 'undefined' ? expl : undefined, "faq" in locals_for_with ?
        locals_for_with.faq :
        typeof faq !== 'undefined' ? faq : undefined, "favicon" in locals_for_with ?
        locals_for_with.favicon :
        typeof favicon !== 'undefined' ? favicon : undefined, "footCols" in locals_for_with ?
        locals_for_with.footCols :
        typeof footCols !== 'undefined' ? footCols : undefined, "footPartners" in locals_for_with ?
        locals_for_with.footPartners :
        typeof footPartners !== 'undefined' ? footPartners : undefined, "fullName" in locals_for_with ?
        locals_for_with.fullName :
        typeof fullName !== 'undefined' ? fullName : undefined, "fun" in locals_for_with ?
        locals_for_with.fun :
        typeof fun !== 'undefined' ? fun : undefined, "gaIds" in locals_for_with ?
        locals_for_with.gaIds :
        typeof gaIds !== 'undefined' ? gaIds : undefined, "hashfile" in locals_for_with ?
        locals_for_with.hashfile :
        typeof hashfile !== 'undefined' ? hashfile : undefined, "images" in locals_for_with ?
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
        typeof navActive !== 'undefined' ? navActive : undefined, "noName" in locals_for_with ?
        locals_for_with.noName :
        typeof noName !== 'undefined' ? noName : undefined, "noindex" in locals_for_with ?
        locals_for_with.noindex :
        typeof noindex !== 'undefined' ? noindex : undefined, "ogLng" in locals_for_with ?
        locals_for_with.ogLng :
        typeof ogLng !== 'undefined' ? ogLng : undefined, "ogLocale" in locals_for_with ?
        locals_for_with.ogLocale :
        typeof ogLocale !== 'undefined' ? ogLocale : undefined, "page" in locals_for_with ?
        locals_for_with.page :
        typeof page !== 'undefined' ? page : undefined, "pageUrl" in locals_for_with ?
        locals_for_with.pageUrl :
        typeof pageUrl !== 'undefined' ? pageUrl : undefined, "pinyin" in locals_for_with ?
        locals_for_with.pinyin :
        typeof pinyin !== 'undefined' ? pinyin : undefined, "poems" in locals_for_with ?
        locals_for_with.poems :
        typeof poems !== 'undefined' ? poems : undefined, "scriptLoader" in locals_for_with ?
        locals_for_with.scriptLoader :
        typeof scriptLoader !== 'undefined' ? scriptLoader : undefined, "sd" in locals_for_with ?
        locals_for_with.sd :
        typeof sd !== 'undefined' ? sd : undefined, "secPath" in locals_for_with ?
        locals_for_with.secPath :
        typeof secPath !== 'undefined' ? secPath : undefined, "section" in locals_for_with ?
        locals_for_with.section :
        typeof section !== 'undefined' ? section : undefined, "srcNote" in locals_for_with ?
        locals_for_with.srcNote :
        typeof srcNote !== 'undefined' ? srcNote : undefined, "sub" in locals_for_with ?
        locals_for_with.sub :
        typeof sub !== 'undefined' ? sub : undefined, "subUrl" in locals_for_with ?
        locals_for_with.subUrl :
        typeof subUrl !== 'undefined' ? subUrl : undefined, "thumb" in locals_for_with ?
        locals_for_with.thumb :
        typeof thumb !== 'undefined' ? thumb : undefined, "thumbnail" in locals_for_with ?
        locals_for_with.thumbnail :
        typeof thumbnail !== 'undefined' ? thumbnail : undefined, "title" in locals_for_with ?
        locals_for_with.title :
        typeof title !== 'undefined' ? title : undefined, "toneName" in locals_for_with ?
        locals_for_with.toneName :
        typeof toneName !== 'undefined' ? toneName : undefined, "url" in locals_for_with ?
        locals_for_with.url :
        typeof url !== 'undefined' ? url : undefined, "version" in locals_for_with ?
        locals_for_with.version :
        typeof version !== 'undefined' ? version : undefined, "webapp" in locals_for_with ?
        locals_for_with.webapp :
        typeof webapp !== 'undefined' ? webapp : undefined));
    ;;return pug_html;}; module.exports = template; })() 