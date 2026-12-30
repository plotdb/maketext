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
    
    (function (Array, JSON, Object, alternates, asseturl, b64img, blockLoader, bundleurl, c, cssLoader, debug, decache, defer, description, escape, favicon, footCols, footPartners, gaIds, hashfile, images, libLoader, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, noindex, ogLng, ogLocale, page, pageUrl, pages, scriptLoader, secPath, section, sub, tcCommon, tcPages, tcTypes, thumb, thumbnail, title, url, version, webapp) {
      pug_mixins["field"] = pug_interp = function(name, key, type, attrs){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Clabel class=\"tc-field\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT(key)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
if (type == "textarea") {
pug_html = pug_html + "\u003Ctextarea" + (pug_attrs(pug_merge([{"class": "form-control","name": pug_escape(name),"rows": "4"},attrs || {}]), true)) + "\u003E\u003C\u002Ftextarea\u003E";
}
else {
pug_html = pug_html + "\u003Cinput" + (pug_attrs(pug_merge([{"class": "form-control","name": pug_escape(name),"type": pug_escape(type || "text")},attrs || {}]), true)) + "\u003E";
}
pug_html = pug_html + "\u003C\u002Flabel\u003E";
};
pug_mixins["pick"] = pug_interp = function(name, opts, value){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cselect" + (" class=\"form-control\""+pug_attr("name", name, true, true)) + "\u003E";
// iterate opts
;(function(){
  var $$obj = opts;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var o = $$obj[pug_index0];
pug_html = pug_html + "\u003Coption" + (pug_attr("value", o[0], true, true)+pug_attr("selected", o[0] == value, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = tcT(o[1])) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var o = $$obj[pug_index0];
pug_html = pug_html + "\u003Coption" + (pug_attr("value", o[0], true, true)+pug_attr("selected", o[0] == value, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = tcT(o[1])) ? "" : pug_interp)) + "\u003C\u002Foption\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fselect\u003E";
};
pug_mixins["color"] = pug_interp = function(name, value){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cinput" + (" class=\"tc-color\""+" type=\"color\""+pug_attr("name", name, true, true)+pug_attr("value", value, true, true)) + "\u003E";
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
var tcPages = {qrgen: "qr-code-generator", qrscan: "qr-code-scanner", bargen: "barcode-generator", barscan: "barcode-scanner"};
function tcLinks(s) {
  return (s || "").replace(/\{(qrgen|qrscan|bargen|barscan|scanner)\}/g, function(m, k) {
    return lurl("/tools/" + tcPages[k == "scanner" ? "qrscan" : k] + "/");
  });
}
//- 共用的介面文字 ( 頁面 yaml 的 ui 可覆蓋 )
var tcCommon = {
  "privacy": {en: "Runs in your browser · nothing is uploaded", "zh-tw": "在瀏覽器執行 · 不上傳任何資料", ja: "ブラウザ内で処理 · データは送信されません"},
  "copy": {en: "Copy", "zh-tw": "複製", ja: "コピー"},
  "copied": {en: "Copied", "zh-tw": "已複製", ja: "コピーしました"},
  "faq": {en: "FAQ", "zh-tw": "常見問題", ja: "よくある質問"},
  "related": {en: "More code tools", "zh-tw": "其它條碼工具", ja: "そのほかのコードツール"},
  "all-tools": {en: "Tools", "zh-tw": "工具", ja: "ツール"},
  //- 掃描頁 ( +tcScanner, src/ls/tools-code/scan.ls )
  "cam-start": {en: "Scan with camera", "zh-tw": "用相機掃描", ja: "カメラで読み取る"},
  "cam-stop": {en: "Stop", "zh-tw": "停止", ja: "停止"},
  "camera": {en: "Camera", "zh-tw": "相機", ja: "カメラ"},
  "drop": {en: "Drop an image here or click to choose one. You can also paste a screenshot (Ctrl+V / ⌘V).", "zh-tw": "把圖片拖到這裡，或點一下選擇圖片。也可以直接貼上截圖 (Ctrl+V / ⌘V)。", ja: "ここに画像をドロップするか、クリックして選択。スクリーンショットの貼り付け (Ctrl+V / ⌘V) もできます。"},
  "results": {en: "Results", "zh-tw": "掃描結果", ja: "読み取り結果"},
  "clear": {en: "Clear", "zh-tw": "清除", ja: "クリア"},
  "open-link": {en: "Open link", "zh-tw": "開啟連結", ja: "リンクを開く"},
  "link-check": {en: "Links are never opened automatically. Check the address first:", "zh-tw": "連結不會自動開啟，請先確認網址：", ja: "リンクは自動では開きません。アドレスを確認してください:"},
  "wifi-ssid": {en: "Network", "zh-tw": "網路名稱", ja: "ネットワーク"},
  "wifi-pass": {en: "Password", "zh-tw": "密碼", ja: "パスワード"},
  "wifi-sec": {en: "Security", "zh-tw": "加密方式", ja: "セキュリティ"},
  "wifi-hidden": {en: "Hidden", "zh-tw": "隱藏網路", ja: "ステルス"},
  "k-url": {en: "Link", "zh-tw": "網址", ja: "URL"},
  "k-wifi": {en: "Wi-Fi", "zh-tw": "Wi-Fi", ja: "Wi-Fi"},
  "k-vcard": {en: "Contact", "zh-tw": "聯絡人", ja: "連絡先"},
  "k-email": {en: "Email", "zh-tw": "Email", ja: "メール"},
  "k-phone": {en: "Phone", "zh-tw": "電話", ja: "電話"},
  "k-sms": {en: "SMS", "zh-tw": "簡訊", ja: "SMS"},
  "k-geo": {en: "Location", "zh-tw": "地圖位置", ja: "位置情報"},
  "k-text": {en: "Text", "zh-tw": "文字", ja: "テキスト"},
  "none-found-qr": {en: "No QR code found in this image. Try a sharper picture, or crop it closer to the code.", "zh-tw": "這張圖片裡找不到 QR Code。請換一張更清楚的圖，或裁切到 QR Code 附近再試。", ja: "この画像から QR コードが見つかりませんでした。鮮明な画像を使うか、コードの周りでトリミングしてお試しください。"},
  "none-found-barcode": {en: "No barcode found in this image. Try a sharper picture taken straight on, or crop it closer to the barcode.", "zh-tw": "這張圖片裡找不到條碼。請換一張正面拍攝、更清楚的圖，或裁切到條碼附近再試。", ja: "この画像からバーコードが見つかりませんでした。正面から撮った鮮明な画像を使うか、バーコードの周りでトリミングしてお試しください。"},
  "err-notimg": {en: "That file isn't an image we can read. Try a PNG, JPG, WebP or GIF.", "zh-tw": "無法讀取這個檔案，請改用 PNG、JPG、WebP 或 GIF 圖片。", ja: "このファイルは読み込めません。PNG、JPG、WebP、GIF の画像を使ってください。"},
  "err-insecure": {en: "The camera only works on a secure (https) page.", "zh-tw": "相機只能在安全連線 (https) 的頁面使用。", ja: "カメラは安全な (https) ページでのみ使えます。"},
  "err-noapi": {en: "This browser can't access the camera. Upload or paste a photo of the code instead.", "zh-tw": "這個瀏覽器無法使用相機，請改用上傳或貼上照片。", ja: "このブラウザではカメラを使えません。写真をアップロードまたは貼り付けてください。"},
  "err-denied": {en: "Camera access was blocked. Allow the camera for this site in your browser's address bar or settings and try again, or upload a photo instead.", "zh-tw": "相機權限被拒絕了。請在瀏覽器網址列或設定中允許本站使用相機後再試一次，或改用上傳照片。", ja: "カメラへのアクセスがブロックされました。ブラウザのアドレスバーまたは設定でこのサイトのカメラを許可してから再試行するか、写真をアップロードしてください。"},
  "err-nocam": {en: "No camera was found on this device. Upload or paste a photo of the code instead.", "zh-tw": "這台裝置找不到相機，請改用上傳或貼上照片。", ja: "この端末にカメラが見つかりません。写真をアップロードまたは貼り付けてください。"},
  "err-busy": {en: "The camera is being used by another app or tab. Close it and try again.", "zh-tw": "相機正被其它 App 或分頁使用中，請關閉後再試一次。", ja: "カメラが他のアプリやタブで使用中です。閉じてからもう一度お試しください。"},
  "err-other": {en: "The camera couldn't be started. Try again, or upload a photo instead.", "zh-tw": "無法啟動相機。請再試一次，或改用上傳照片。", ja: "カメラを起動できませんでした。もう一度試すか、写真をアップロードしてください。"}
};
function tcT(k) { return t((page.ui || {})[k] || tcCommon[k] || k); }

pug_mixins["tcHero"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini tc-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/tools/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = tcT("all-tools")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = t(page.h1 || page.name)) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = t(page.lead || page.desc)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-privacy\"\u003E\u003Ci class=\"fa fa-lock\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = tcT("privacy")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
block && block();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["tcSeo"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv class=\"tc-seo\"\u003E";
// iterate (page.seo || [])
;(function(){
  var $$obj = (page.seo || []);
  if ('number' == typeof $$obj.length) {
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var s = $$obj[pug_index3];
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t(s.h)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv\u003E" + (null == (pug_interp = tcLinks(t(s.html))) ? "" : pug_interp) + "\u003C\u002Fdiv\u003E";
pug_mixins["nbr"](2);
      }
  } else {
    var $$l = 0;
    for (var pug_index3 in $$obj) {
      $$l++;
      var s = $$obj[pug_index3];
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t(s.h)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv\u003E" + (null == (pug_interp = tcLinks(t(s.html))) ? "" : pug_interp) + "\u003C\u002Fdiv\u003E";
pug_mixins["nbr"](2);
    }
  }
}).call(this);

if (page.faq && page.faq.length) {
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = tcT("faq")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-faq\"\u003E";
// iterate page.faq
;(function(){
  var $$obj = page.faq;
  if ('number' == typeof $$obj.length) {
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var f = $$obj[pug_index4];
pug_html = pug_html + "\u003Cdetails\u003E\u003Csummary\u003E" + (pug_escape(null == (pug_interp = t(f.q)) ? "" : pug_interp)) + "\u003C\u002Fsummary\u003E\u003Cdiv\u003E" + (null == (pug_interp = tcLinks(t(f.a))) ? "" : pug_interp) + "\u003C\u002Fdiv\u003E\u003C\u002Fdetails\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index4 in $$obj) {
      $$l++;
      var f = $$obj[pug_index4];
pug_html = pug_html + "\u003Cdetails\u003E\u003Csummary\u003E" + (pug_escape(null == (pug_interp = t(f.q)) ? "" : pug_interp)) + "\u003C\u002Fsummary\u003E\u003Cdiv\u003E" + (null == (pug_interp = tcLinks(t(f.a))) ? "" : pug_interp) + "\u003C\u002Fdiv\u003E\u003C\u002Fdetails\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cscript type=\"application\u002Fld+json\"\u003E" + (null == (pug_interp = JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", mainEntity: page.faq.map(function(f) { return {"@type": "Question", name: t(f.q), acceptedAnswer: {"@type": "Answer", text: tcLinks(t(f.a)).replace(/<[^>]+>/g, "")}}; })}).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E";
pug_mixins["nbr"](2);
}
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = tcT("related")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-section-list\"\u003E\u003Cdiv class=\"mt-section-grid tc-related\"\u003E";
// iterate pages.filter(function(p) { return p.key != page.key && /^(qr-code|barcode)-/.test(p.key); })
;(function(){
  var $$obj = pages.filter(function(p) { return p.key != page.key && /^(qr-code|barcode)-/.test(p.key); });
  if ('number' == typeof $$obj.length) {
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var p = $$obj[pug_index5];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-section-card\""+pug_attr("href", lurl("/tools/" + p.key + "/"), true, true)) + "\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = t(p.name)) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cspan class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = t(p.desc)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var p = $$obj[pug_index5];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-section-card\""+pug_attr("href", lurl("/tools/" + p.key + "/"), true, true)) + "\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = t(p.name)) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cspan class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = t(p.desc)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
if (page.credits) {
pug_html = pug_html + "\u003Cp class=\"tc-credits text-muted\"\u003E" + (null == (pug_interp = t(page.credits)) ? "" : pug_interp) + "\u003C\u002Fp\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
};
pug_mixins["tcI18n"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
var tcUi = {};
Object.keys(tcCommon).forEach(function(k) { tcUi[k] = t(tcCommon[k]); });
Object.keys(page.ui || {}).forEach(function(k) { tcUi[k] = t(page.ui[k]); });
pug_html = pug_html + "\u003Cscript id=\"tc-i18n\" type=\"application\u002Fjson\"\u003E" + (null == (pug_interp = JSON.stringify(tcUi).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E";
};




webapp = t(page.name)
var tcTypes = ["url", "text", "wifi", "vcard", "email", "phone", "sms", "geo"];
var pageUrl = url
pug_html = pug_html + "\u003Chead prefix=\"og: http:\u002F\u002Fogp.me\u002Fns#\"\u003E";
if (!debug) {
var gaIds = ["G-9220DQ9M90"]
pug_html = pug_html + "\u003Cscript" + (pug_attr("async", true, true, true)+pug_attr("src", "https://www.googletagmanager.com/gtag/js?id=" + gaIds[0], true, true)) + "\u003E\u003C\u002Fscript\u003E\u003Cscript\u003Ewindow.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\u003C\u002Fscript\u003E";
// iterate gaIds
;(function(){
  var $$obj = gaIds;
  if ('number' == typeof $$obj.length) {
      for (var pug_index6 = 0, $$l = $$obj.length; pug_index6 < $$l; pug_index6++) {
        var id = $$obj[pug_index6];
pug_html = pug_html + "\u003Cscript\u003Egtag('config', '" + (pug_escape(null == (pug_interp = id) ? "" : pug_interp)) + "');\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index6 in $$obj) {
      $$l++;
      var id = $$obj[pug_index6];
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
      for (var pug_index7 = 0, $$l = $$obj.length; pug_index7 < $$l; pug_index7++) {
        var a = $$obj[pug_index7];
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug_attr("hreflang", lngTag[a.lng], true, true)+pug_attr("href", a.href, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index7 in $$obj) {
      $$l++;
      var a = $$obj[pug_index7];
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
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var n = $$obj[pug_index8];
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
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var n = $$obj[pug_index8];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var i = $$obj[pug_index10];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index10 in $$obj) {
      $$l++;
      var i = $$obj[pug_index10];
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
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var l = $$obj[pug_index11];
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
    for (var pug_index11 in $$obj) {
      $$l++;
      var l = $$obj[pug_index11];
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
pug_mixins["tcHero"]();
pug_html = pug_html + "\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner tc-page\"\u003E\u003Cdiv class=\"tc-tool\" id=\"tc-qr\"\u003E\u003Cdiv class=\"tc-form\"\u003E\u003Cdiv class=\"tc-types\"\u003E";
// iterate tcTypes
;(function(){
  var $$obj = tcTypes;
  if ('number' == typeof $$obj.length) {
      for (var i = 0, $$l = $$obj.length; i < $$l; i++) {
        var k = $$obj[i];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["btn","btn-sm",i == 0 ? "btn-dark" : "btn-outline-dark"], [false,false,true]), false, true)+pug_attr("data-type", k, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = tcT("t-" + k)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var i in $$obj) {
      $$l++;
      var k = $$obj[i];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["btn","btn-sm",i == 0 ? "btn-dark" : "btn-outline-dark"], [false,false,true]), false, true)+pug_attr("data-type", k, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = tcT("t-" + k)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-box\"\u003E\u003Cdiv class=\"tc-fields\" data-for=\"url\"\u003E";
pug_mixins["field"]("url", "url", "url", {placeholder: "https://example.com/", value: "https://maketext.io/", autocomplete: "url"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-fields\" data-for=\"text\"\u003E";
pug_mixins["field"]("text", "text", "textarea", {placeholder: "Hello!"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-fields\" data-for=\"wifi\"\u003E";
pug_mixins["field"]("ssid", "ssid", "text", {autocomplete: "off"});
pug_html = pug_html + "\u003Cdiv class=\"tc-row\"\u003E";
pug_mixins["field"]("pass", "pass", "text", {autocomplete: "off", spellcheck: "false"});
pug_html = pug_html + "\u003Clabel class=\"tc-field\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("enc")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
pug_mixins["pick"]("enc", [["WPA", "WPA/WPA2/WPA3"], ["WEP", "WEP"], ["nopass", "enc-none"]], "WPA");
pug_html = pug_html + "\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003Clabel class=\"tc-check\"\u003E\u003Cinput type=\"checkbox\" name=\"hidden\"\u003E " + (pug_escape(null == (pug_interp = tcT("hidden")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-fields\" data-for=\"vcard\"\u003E\u003Cdiv class=\"tc-row\"\u003E";
pug_mixins["field"]("first", "first", "text", {autocomplete: "given-name"});
pug_mixins["field"]("last", "last", "text", {autocomplete: "family-name"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-row\"\u003E";
pug_mixins["field"]("org", "org", "text", {autocomplete: "organization"});
pug_mixins["field"]("job", "job", "text", {autocomplete: "organization-title"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-row\"\u003E";
pug_mixins["field"]("tel", "tel", "tel", {autocomplete: "tel"});
pug_mixins["field"]("mail", "mail", "email", {autocomplete: "email"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
pug_mixins["field"]("site", "site", "url", {placeholder: "https://"});
pug_mixins["field"]("addr", "addr", "text", {autocomplete: "street-address"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-fields\" data-for=\"email\"\u003E";
pug_mixins["field"]("to", "to", "email", {placeholder: "name@example.com"});
pug_mixins["field"]("subject", "subject");
pug_mixins["field"]("body", "body", "textarea", {rows: 3});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-fields\" data-for=\"phone\"\u003E";
pug_mixins["field"]("phone", "number", "tel", {placeholder: "+1 555 123 4567"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-fields\" data-for=\"sms\"\u003E";
pug_mixins["field"]("smsto", "number", "tel", {placeholder: "+1 555 123 4567"});
pug_mixins["field"]("smsbody", "body", "textarea", {rows: 3});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-fields\" data-for=\"geo\"\u003E\u003Cdiv class=\"tc-row\"\u003E";
pug_mixins["field"]("lat", "lat", "text", {inputmode: "decimal", placeholder: "25.0339", value: "25.0339"});
pug_mixins["field"]("lng", "lng", "text", {inputmode: "decimal", placeholder: "121.5645", value: "121.5645"});
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Clabel class=\"tc-field\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("geo-fmt")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
pug_mixins["pick"]("geofmt", [["maps", "geo-maps"], ["geo", "geo-uri"]], "maps");
pug_html = pug_html + "\u003C\u002Flabel\u003E\u003Cdiv class=\"tc-hint\"\u003E" + (pug_escape(null == (pug_interp = tcT("geo-tip")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-box\"\u003E\u003Ch3\u003E" + (pug_escape(null == (pug_interp = tcT("design")) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cdiv class=\"tc-colors\"\u003E\u003Clabel\u003E";
pug_mixins["color"]("fg", "#000000");
pug_html = pug_html + " \u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("fg")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Clabel\u003E";
pug_mixins["color"]("bg", "#ffffff");
pug_html = pug_html + " \u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("bg")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Clabel\u003E";
pug_mixins["color"]("eye", "#000000");
pug_html = pug_html + " \u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("eye-color")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-row tc-checks\"\u003E\u003Clabel class=\"tc-check\"\u003E\u003Cinput type=\"checkbox\" name=\"transparent\"\u003E " + (pug_escape(null == (pug_interp = tcT("transparent")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003Clabel class=\"tc-check\"\u003E\u003Cinput" + (" type=\"checkbox\" name=\"eyesame\""+pug_attr("checked", true, true, true)) + "\u003E " + (pug_escape(null == (pug_interp = tcT("eye-color")) ? "" : pug_interp)) + ": " + (pug_escape(null == (pug_interp = tcT("same")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-shapes\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("dots")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cdiv class=\"tc-opts\" data-name=\"dots\"\u003E";
// iterate ["square", "rounded", "dots", "smooth", "diamond"]
;(function(){
  var $$obj = ["square", "rounded", "dots", "smooth", "diamond"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index13 = 0, $$l = $$obj.length; pug_index13 < $$l; pug_index13++) {
        var k = $$obj[pug_index13];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["tc-opt",k == "square" ? "on" : ""], [false,true]), false, true)+pug_attr("data-v", k, true, true)+pug_attr("title", tcT("d-" + k), true, true)) + "\u003E\u003Csvg viewBox=\"0 0 30 30\"\u003E\u003Cuse" + (pug_attr("href", "#tc-ico-d-" + k, true, true)) + "\u003E\u003C\u002Fuse\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index13 in $$obj) {
      $$l++;
      var k = $$obj[pug_index13];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["tc-opt",k == "square" ? "on" : ""], [false,true]), false, true)+pug_attr("data-v", k, true, true)+pug_attr("title", tcT("d-" + k), true, true)) + "\u003E\u003Csvg viewBox=\"0 0 30 30\"\u003E\u003Cuse" + (pug_attr("href", "#tc-ico-d-" + k, true, true)) + "\u003E\u003C\u002Fuse\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-shapes\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("eye-outer")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cdiv class=\"tc-opts\" data-name=\"eyeOuter\"\u003E";
// iterate ["square", "rounded", "circle", "leaf"]
;(function(){
  var $$obj = ["square", "rounded", "circle", "leaf"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index14 = 0, $$l = $$obj.length; pug_index14 < $$l; pug_index14++) {
        var k = $$obj[pug_index14];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["tc-opt",k == "square" ? "on" : ""], [false,true]), false, true)+pug_attr("data-v", k, true, true)+pug_attr("title", tcT("e-" + k), true, true)) + "\u003E\u003Csvg viewBox=\"0 0 30 30\"\u003E\u003Cuse" + (pug_attr("href", "#tc-ico-eo-" + k, true, true)) + "\u003E\u003C\u002Fuse\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index14 in $$obj) {
      $$l++;
      var k = $$obj[pug_index14];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["tc-opt",k == "square" ? "on" : ""], [false,true]), false, true)+pug_attr("data-v", k, true, true)+pug_attr("title", tcT("e-" + k), true, true)) + "\u003E\u003Csvg viewBox=\"0 0 30 30\"\u003E\u003Cuse" + (pug_attr("href", "#tc-ico-eo-" + k, true, true)) + "\u003E\u003C\u002Fuse\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-shapes\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("eye-inner")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cdiv class=\"tc-opts\" data-name=\"eyeInner\"\u003E";
// iterate ["square", "rounded", "circle", "leaf"]
;(function(){
  var $$obj = ["square", "rounded", "circle", "leaf"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index15 = 0, $$l = $$obj.length; pug_index15 < $$l; pug_index15++) {
        var k = $$obj[pug_index15];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["tc-opt",k == "square" ? "on" : ""], [false,true]), false, true)+pug_attr("data-v", k, true, true)+pug_attr("title", tcT("e-" + k), true, true)) + "\u003E\u003Csvg viewBox=\"0 0 30 30\"\u003E\u003Cuse" + (pug_attr("href", "#tc-ico-ei-" + k, true, true)) + "\u003E\u003C\u002Fuse\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index15 in $$obj) {
      $$l++;
      var k = $$obj[pug_index15];
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["tc-opt",k == "square" ? "on" : ""], [false,true]), false, true)+pug_attr("data-v", k, true, true)+pug_attr("title", tcT("e-" + k), true, true)) + "\u003E\u003Csvg viewBox=\"0 0 30 30\"\u003E\u003Cuse" + (pug_attr("href", "#tc-ico-ei-" + k, true, true)) + "\u003E\u003C\u002Fuse\u003E\u003C\u002Fsvg\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-box\"\u003E\u003Ch3\u003E" + (pug_escape(null == (pug_interp = tcT("logo")) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cdiv class=\"tc-logo\"\u003E\u003Clabel class=\"btn btn-sm btn-outline-dark mb-0\"\u003E\u003Ci class=\"fa fa-image\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = tcT("logo-pick")) ? "" : pug_interp)) + "\u003Cinput class=\"d-none\" type=\"file\" name=\"logo\" accept=\"image\u002F*\"\u003E\u003C\u002Flabel\u003E\u003Cimg class=\"tc-logo-thumb d-none\" alt=\"\"\u003E\u003Cdiv class=\"btn btn-sm btn-link tc-logo-remove d-none\"\u003E" + (pug_escape(null == (pug_interp = tcT("logo-remove")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-logo-opts d-none\"\u003E\u003Clabel class=\"tc-field\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("logo-size")) ? "" : pug_interp)) + " \u003Cb class=\"tc-logo-pct\"\u003E22%\u003C\u002Fb\u003E\u003C\u002Fspan\u003E\u003Cinput class=\"custom-range\" type=\"range\" name=\"logoSize\" min=\"10\" max=\"35\" value=\"22\"\u003E\u003C\u002Flabel\u003E\u003Clabel class=\"tc-check\"\u003E\u003Cinput" + (" type=\"checkbox\" name=\"logoClear\""+pug_attr("checked", true, true, true)) + "\u003E " + (pug_escape(null == (pug_interp = tcT("logo-clear")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-hint\"\u003E" + (pug_escape(null == (pug_interp = tcT("logo-note")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-box\"\u003E\u003Ch3\u003E" + (pug_escape(null == (pug_interp = tcT("frame")) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Clabel class=\"tc-field\"\u003E";
pug_mixins["pick"]("frame", [["none", "f-none"], ["below", "f-below"], ["bottom", "f-bottom"], ["top", "f-top"]], "none");
pug_html = pug_html + "\u003C\u002Flabel\u003E\u003Cdiv class=\"tc-frame-opts d-none\"\u003E";
pug_mixins["field"]("frameText", "frame-text", "text", {value: tcT("frame-default"), maxlength: 30});
pug_html = pug_html + "\u003Cdiv class=\"tc-colors\"\u003E\u003Clabel\u003E";
pug_mixins["color"]("frameColor", "#000000");
pug_html = pug_html + " \u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("frame-color")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Clabel\u003E";
pug_mixins["color"]("frameTextColor", "#ffffff");
pug_html = pug_html + " \u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("frame-text-color")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-box\"\u003E\u003Ch3\u003E" + (pug_escape(null == (pug_interp = tcT("advanced")) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cdiv class=\"tc-row\"\u003E\u003Clabel class=\"tc-field\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("ec")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
pug_mixins["pick"]("ec", [["L", "ec-L"], ["M", "ec-M"], ["Q", "ec-Q"], ["H", "ec-H"]], "M");
pug_html = pug_html + "\u003C\u002Flabel\u003E\u003Clabel class=\"tc-field\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = tcT("margin")) ? "" : pug_interp)) + " \u003Cb class=\"tc-margin-v\"\u003E4\u003C\u002Fb\u003E\u003C\u002Fspan\u003E\u003Cinput class=\"custom-range\" type=\"range\" name=\"margin\" min=\"0\" max=\"8\" value=\"4\"\u003E\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-side\"\u003E\u003Cdiv class=\"tc-preview\"\u003E\u003Cdiv class=\"tc-canvas\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-empty d-none\"\u003E" + (pug_escape(null == (pug_interp = tcT("empty")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-status\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"tc-dl\"\u003E\u003Cdiv class=\"btn-group tc-dl-main\"\u003E\u003Cdiv class=\"btn btn-dark tc-dl-png\"\u003E\u003Ci class=\"fa fa-download\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = tcT("dl-png")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cselect" + (" class=\"form-control tc-png-size\""+" name=\"pngSize\""+pug_attr("aria-label", tcT("png-size"), true, true)) + "\u003E";
// iterate [512, 1024, 2048]
;(function(){
  var $$obj = [512, 1024, 2048];
  if ('number' == typeof $$obj.length) {
      for (var pug_index16 = 0, $$l = $$obj.length; pug_index16 < $$l; pug_index16++) {
        var s = $$obj[pug_index16];
pug_html = pug_html + "\u003Coption" + (pug_attr("value", s, true, true)+pug_attr("selected", s == 1024, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = s) ? "" : pug_interp)) + "px\u003C\u002Foption\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index16 in $$obj) {
      $$l++;
      var s = $$obj[pug_index16];
pug_html = pug_html + "\u003Coption" + (pug_attr("value", s, true, true)+pug_attr("selected", s == 1024, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = s) ? "" : pug_interp)) + "px\u003C\u002Foption\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fselect\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark tc-dl-svg\"\u003E\u003Ci class=\"fa fa-download\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = tcT("dl-svg")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"btn btn-outline-dark tc-copy-img\""+pug_attr("title", tcT("copy-img"), true, true)) + "\u003E\u003Ci class=\"fa fa-copy\"\u003E\u003C\u002Fi\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdetails class=\"tc-content\"\u003E\u003Csummary\u003E" + (pug_escape(null == (pug_interp = tcT("content")) ? "" : pug_interp)) + " · \u003Cspan class=\"tc-info\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fsummary\u003E\u003Cpre class=\"tc-raw\"\u003E\u003C\u002Fpre\u003E\u003C\u002Fdetails\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Csvg width=\"0\" height=\"0\" style=\"position:absolute\"\u003E\u003Cdefs\u003E\u003Cg id=\"tc-ico-d-square\"\u003E\u003Cpath d=\"M3 3h10v10H3zM17 3h10v10H17zM3 17h10v10H3z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-d-rounded\"\u003E\u003Cpath d=\"M6 3h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM20 3h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM6 17h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-d-dots\"\u003E\u003Cpath d=\"M8 3a5 5 0 1 1 0 10A5 5 0 1 1 8 3zM22 3a5 5 0 1 1 0 10a5 5 0 1 1 0-10zM8 17a5 5 0 1 1 0 10a5 5 0 1 1 0-10z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-d-smooth\"\u003E\u003Cpath d=\"M8 3h19v5a5 5 0 0 1-5 5H13v9a5 5 0 0 1-10 0V8a5 5 0 0 1 5-5z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-d-diamond\"\u003E\u003Cpath d=\"M8 3l5 5-5 5-5-5zM22 3l5 5-5 5-5-5zM8 17l5 5-5 5-5-5z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-eo-square\"\u003E\u003Cpath fill-rule=\"evenodd\" d=\"M3 3h24v24H3zM7 7v16h16V7z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-eo-rounded\"\u003E\u003Cpath fill-rule=\"evenodd\" d=\"M10 3h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H10a7 7 0 0 1-7-7V10a7 7 0 0 1 7-7zM10 7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V10a3 3 0 0 0-3-3z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-eo-circle\"\u003E\u003Cpath fill-rule=\"evenodd\" d=\"M15 3a12 12 0 1 1 0 24a12 12 0 1 1 0-24zM15 7a8 8 0 1 0 0 16a8 8 0 1 0 0-16z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-eo-leaf\"\u003E\u003Cpath fill-rule=\"evenodd\" d=\"M12 3h15v15a9 9 0 0 1-9 9H3V12a9 9 0 0 1 9-9zM12 7a5 5 0 0 0-5 5v11h11a5 5 0 0 0 5-5V7z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-ei-square\"\u003E\u003Cpath d=\"M8 8h14v14H8z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-ei-rounded\"\u003E\u003Cpath d=\"M12 8h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-ei-circle\"\u003E\u003Cpath d=\"M15 8a7 7 0 1 1 0 14a7 7 0 1 1 0-14z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003Cg id=\"tc-ico-ei-leaf\"\u003E\u003Cpath d=\"M14 8h8v8a6 6 0 0 1-6 6H8v-8a6 6 0 0 1 6-6z\"\u003E\u003C\u002Fpath\u003E\u003C\u002Fg\u003E\u003C\u002Fdefs\u003E\u003C\u002Fsvg\u003E";
pug_mixins["nbr"](3);
pug_mixins["tcSeo"]();
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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
      for (var pug_index17 = 0, $$l = $$obj.length; pug_index17 < $$l; pug_index17++) {
        var c = $$obj[pug_index17];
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
  } else {
    var $$l = 0;
    for (var pug_index17 in $$obj) {
      $$l++;
      var c = $$obj[pug_index17];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index19 = 0, $$l = $$obj.length; pug_index19 < $$l; pug_index19++) {
        var i = $$obj[pug_index19];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index19 in $$obj) {
      $$l++;
      var i = $$obj[pug_index19];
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
      for (var pug_index20 = 0, $$l = $$obj.length; pug_index20 < $$l; pug_index20++) {
        var p = $$obj[pug_index20];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index20 in $$obj) {
      $$l++;
      var p = $$obj[pug_index20];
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
pug_mixins["tcI18n"]();
pug_mixins["script"]("/assets/lib/qrcode-generator/main/qrcode.js");
pug_mixins["script"]("/js/tools-code/qr.js");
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
        typeof pageUrl !== 'undefined' ? pageUrl : undefined, "pages" in locals_for_with ?
        locals_for_with.pages :
        typeof pages !== 'undefined' ? pages : undefined, "scriptLoader" in locals_for_with ?
        locals_for_with.scriptLoader :
        typeof scriptLoader !== 'undefined' ? scriptLoader : undefined, "secPath" in locals_for_with ?
        locals_for_with.secPath :
        typeof secPath !== 'undefined' ? secPath : undefined, "section" in locals_for_with ?
        locals_for_with.section :
        typeof section !== 'undefined' ? section : undefined, "sub" in locals_for_with ?
        locals_for_with.sub :
        typeof sub !== 'undefined' ? sub : undefined, "tcCommon" in locals_for_with ?
        locals_for_with.tcCommon :
        typeof tcCommon !== 'undefined' ? tcCommon : undefined, "tcPages" in locals_for_with ?
        locals_for_with.tcPages :
        typeof tcPages !== 'undefined' ? tcPages : undefined, "tcTypes" in locals_for_with ?
        locals_for_with.tcTypes :
        typeof tcTypes !== 'undefined' ? tcTypes : undefined, "thumb" in locals_for_with ?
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