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
    
    (function (Array, JSON, Object, UI, alternates, asseturl, b64img, base, blockLoader, bundleurl, c, cl, crackPts, cssLoader, data, debug, decache, defer, description, escape, faq, favicon, footCols, footPartners, gaIds, hashfile, images, libLoader, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, noindex, ogLng, ogLocale, page, pageUrl, scriptLoader, secPath, section, sub, thumb, thumbnail, title, url, version, webapp) {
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
function T(en, zh, ja) { return t({en: en, "zh-tw": zh, ja: ja}); }
var base = "/fortune/fortune-cookie/";
var UI = {
  crack: T("Crack it open", "掰開餅乾", "クッキーを割る"),
  again: T("Another cookie", "再拿一顆", "もう1つ割る"),
  copy: T("Copy text", "複製文字", "テキストをコピー"),
  copied: T("Copied", "已複製", "コピーしました"),
  share: T("Share", "分享", "シェア"),
  png: T("Save image", "存成圖片", "画像を保存"),
  nums: T("Lucky numbers", "幸運數字", "ラッキーナンバー"),
  color: T("Lucky color", "幸運色", "ラッキーカラー"),
  char: T("Learn a Chinese character", "今日一字", "今日の漢字"),
  title: T("Fortune Cookie", "幸運餅乾", "フォーチュンクッキー"),
  fun: T("For fun only. Lucky numbers are random and are not a lottery tip.", "僅供娛樂。幸運數字為隨機產生，不是樂透明牌。", "娯楽用です。ラッキーナンバーはランダムで、宝くじの予想ではありません。")
};
var cl = lng == "en" ? ": " : "：";
//- 給程式的資料 ( 目前語言 )
var data = JSON.stringify({
  lng: lng, base: lurl(base), cl: cl,
  f: page.fortunes.map(function(x) { return x[lng] || x.en; }),
  q: page.quotes.map(function(x) { return [x[lng] || x.en, x.by[lng] || x.by.en]; }),
  c: page.chars.map(function(x) { return [x.c, x.pinyin, x[lng] || x.en]; }),
  k: page.colors.map(function(x) { return [x.hex, x[lng] || x.en]; }),
  L: UI
}).replace(/</g, "\\u003c");
var faq = {
  en: [
    ["Are these fortunes from real fortune cookies?", "No. The fortunes were written by maketext.io for this page. The quotes come from public-domain classics such as the Analects, the Daodejing, Seneca, Benjamin Franklin and Emerson, and each one shows its source."],
    ["How are the lucky numbers picked?", "Six different numbers from 1 to 49 are drawn at random in your browser. They are just for fun and do not make any lottery number more likely to win."],
    ["Can I send the same cookie to a friend?", "Yes. Press Share: the link opens exactly the same fortune, numbers, color and character. You can also copy the text or save the cookie as an image."],
    ["Why is there a Chinese character in my cookie?", "Many fortune cookies in the US carry a small “Learn Chinese” section on the back of the slip. We keep the tradition with one character, its pinyin and its meaning."],
    ["Is it free?", "Yes. You can crack as many cookies as you like with no sign-up."]
  ],
  "zh-tw": [
    ["籤語是從真的幸運餅乾來的嗎？", "不是。籤語由本站為這個頁面撰寫；名言則來自《論語》、《道德經》、塞內卡、富蘭克林、愛默生等已進入公有領域的經典，每一句都附上出處。"],
    ["幸運數字怎麼來的？", "在你的瀏覽器裡從 1 到 49 隨機抽出六個不重複的數字，只是好玩，不會讓任何樂透號碼比較容易中。"],
    ["可以把同一顆餅乾傳給朋友嗎？", "可以。按「分享」，朋友打開連結會看到同樣的籤語、數字、顏色和字；也可以複製文字或存成圖片。"],
    ["為什麼餅乾裡有一個中文字？", "美國的幸運餅乾紙條背面常有一小段「Learn Chinese」教一個中文詞。我們保留這個傳統，每次附上一個字的拼音和常用詞。"],
    ["要錢嗎？", "完全免費，不用註冊，想掰幾顆都可以。"]
  ],
  ja: [
    ["メッセージは本物のフォーチュンクッキーのものですか？", "いいえ。メッセージは当サイトがこのページのために書き下ろしたものです。名言は『論語』『老子』、セネカ、フランクリン、エマソンなどパブリックドメインの古典から選び、出典を添えています。"],
    ["ラッキーナンバーはどう決まりますか？", "ブラウザの中で1〜49から重ならない6つの数字をランダムに選んでいます。遊びのためのもので、宝くじが当たりやすくなるわけではありません。"],
    ["同じクッキーを友だちに送れますか？", "はい。「シェア」のリンクを開くと、同じメッセージ・数字・色・漢字が表示されます。テキストのコピーや画像の保存もできます。"],
    ["なぜ漢字が入っているのですか？", "アメリカのフォーチュンクッキーの紙には、裏に「Learn Chinese」として中国語の単語が書かれていることがよくあります。その習慣にならって、漢字1字とピンイン、意味を載せています。"],
    ["無料ですか？", "はい。登録不要で、何度でも割れます。"]
  ]
}[lng];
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
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini fc-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Fortune", "占卜", "占い")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = T("Fortune Cookie Online", "線上幸運餅乾", "フォーチュンクッキー占い")) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = T("Tap the cookie to crack it open: a fortune or a classic quote, six lucky numbers, a lucky color and one Chinese character to learn.", "點一下餅乾把它掰開：裡面有一張籤語或經典名言、六個幸運數字、幸運色，還有今日一字。", "クッキーをタップして割ってみましょう。メッセージか古典の名言、ラッキーナンバー6つ、ラッキーカラー、今日の漢字が入っています。")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"fc-stage\""+" id=\"fc-stage\" role=\"button\" tabindex=\"0\""+pug_attr("aria-label", UI.crack, true, true)) + "\u003E";
var crackPts = "150,30 144,50 155,70 146,92 154,113 147,135 152,158 150,210"
pug_html = pug_html + "\u003Csvg class=\"fc-defs\" width=\"0\" height=\"0\" aria-hidden=\"true\" focusable=\"false\"\u003E\u003Cdefs\u003E\u003CradialGradient id=\"fc-g-dough\" cx=\"42%\" cy=\"28%\" r=\"78%\"\u003E\u003Cstop offset=\"0\" stop-color=\"#fbd58f\"\u003E\u003C\u002Fstop\u003E\u003Cstop offset=\".45\" stop-color=\"#eaa950\"\u003E\u003C\u002Fstop\u003E\u003Cstop offset=\".8\" stop-color=\"#cf8636\"\u003E\u003C\u002Fstop\u003E\u003Cstop offset=\"1\" stop-color=\"#a9621f\"\u003E\u003C\u002Fstop\u003E\u003C\u002FradialGradient\u003E\u003ClinearGradient id=\"fc-g-under\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"\u003E\u003Cstop offset=\".45\" stop-color=\"#7a3f0c\" stop-opacity=\"0\"\u003E\u003C\u002Fstop\u003E\u003Cstop offset=\"1\" stop-color=\"#7a3f0c\" stop-opacity=\".45\"\u003E\u003C\u002Fstop\u003E\u003C\u002FlinearGradient\u003E\u003CradialGradient id=\"fc-g-hi\" cx=\".5\" cy=\".5\" r=\".5\"\u003E\u003Cstop offset=\"0\" stop-color=\"#fff8e6\" stop-opacity=\".85\"\u003E\u003C\u002Fstop\u003E\u003Cstop offset=\"1\" stop-color=\"#fff8e6\" stop-opacity=\"0\"\u003E\u003C\u002Fstop\u003E\u003C\u002FradialGradient\u003E\u003ClinearGradient id=\"fc-g-pocket\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"\u003E\u003Cstop offset=\"0\" stop-color=\"#6b360c\"\u003E\u003C\u002Fstop\u003E\u003Cstop offset=\"1\" stop-color=\"#b06a26\"\u003E\u003C\u002Fstop\u003E\u003C\u002FlinearGradient\u003E\u003Cpath id=\"fc-o\" d=\"M12,152 C12,88 74,30 150,30 C226,30 288,88 288,152 C288,162 278,166 268,160 C238,144 198,146 174,166 C164,174 157,178 150,178 C143,178 136,174 126,166 C102,146 62,144 32,160 C22,166 12,162 12,152 Z\"\u003E\u003C\u002Fpath\u003E\u003CclipPath id=\"fc-shape\"\u003E\u003Cuse href=\"#fc-o\"\u003E\u003C\u002Fuse\u003E\u003C\u002FclipPath\u003E\u003CclipPath id=\"fc-cl\"\u003E\u003Cpolygon" + (pug_attr("points", "0,0 150,0 " + crackPts + " 0,210", true, true)) + "\u003E\u003C\u002Fpolygon\u003E\u003C\u002FclipPath\u003E\u003CclipPath id=\"fc-cr\"\u003E\u003Cpolygon" + (pug_attr("points", "300,0 150,0 " + crackPts + " 300,210", true, true)) + "\u003E\u003C\u002Fpolygon\u003E\u003C\u002FclipPath\u003E\u003Cg id=\"fc-ck\"\u003E\u003Cuse href=\"#fc-o\" fill=\"url(#fc-g-dough)\"\u003E\u003C\u002Fuse\u003E\u003Cuse href=\"#fc-o\" fill=\"url(#fc-g-under)\"\u003E\u003C\u002Fuse\u003E\u003Cpath d=\"M32,160 C62,144 102,146 126,166 C104,140 64,132 30,148 C24,151 24,157 32,160 Z M268,160 C238,144 198,146 174,166 C196,140 236,132 270,148 C276,151 276,157 268,160 Z\" fill=\"#f6d699\" opacity=\".9\"\u003E\u003C\u002Fpath\u003E\u003Cpath d=\"M30,148 C64,132 104,140 126,166 M270,148 C236,132 196,140 174,166\" fill=\"none\" stroke=\"#8a4c16\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".55\"\u003E\u003C\u002Fpath\u003E\u003Cpath d=\"M150,174 C145,138 145,86 150,42\" fill=\"none\" stroke=\"#7a3f0c\" stroke-width=\"14\" stroke-linecap=\"round\" opacity=\".14\"\u003E\u003C\u002Fpath\u003E\u003Cpath d=\"M150,172 C146,138 146,88 150,46\" fill=\"none\" stroke=\"#7a3f0c\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".3\"\u003E\u003C\u002Fpath\u003E\u003Cpath d=\"M141,166 C137,134 138,92 143,52 M159,166 C155,134 155,92 158,52\" fill=\"none\" stroke=\"#ffe6b3\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".35\"\u003E\u003C\u002Fpath\u003E\u003Cellipse cx=\"96\" cy=\"74\" rx=\"46\" ry=\"15\" transform=\"rotate(-32 96 74)\" fill=\"url(#fc-g-hi)\"\u003E\u003C\u002Fellipse\u003E\u003Cellipse cx=\"206\" cy=\"70\" rx=\"34\" ry=\"10\" transform=\"rotate(28 206 70)\" fill=\"url(#fc-g-hi)\" opacity=\".55\"\u003E\u003C\u002Fellipse\u003E\u003Cg fill=\"#8a4a14\" opacity=\".22\"\u003E\u003Ccircle cx=\"64\" cy=\"112\" r=\"1.6\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle cx=\"98\" cy=\"100\" r=\"1.2\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle cx=\"190\" cy=\"92\" r=\"1.4\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle cx=\"236\" cy=\"114\" r=\"1.6\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle cx=\"122\" cy=\"64\" r=\"1\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle cx=\"214\" cy=\"132\" r=\"1.3\"\u003E\u003C\u002Fcircle\u003E\u003Ccircle cx=\"80\" cy=\"134\" r=\"1.2\"\u003E\u003C\u002Fcircle\u003E\u003C\u002Fg\u003E\u003Cuse href=\"#fc-o\" fill=\"none\" stroke=\"#9b5a1b\" stroke-width=\"1.6\" stroke-opacity=\".8\"\u003E\u003C\u002Fuse\u003E\u003C\u002Fg\u003E\u003C\u002Fdefs\u003E\u003C\u002Fsvg\u003E\u003Cdiv class=\"fc-shadow\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-slip-mini\"\u003E\u003Cspan\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Csvg class=\"fc-whole\" viewBox=\"0 0 300 210\" aria-hidden=\"true\"\u003E\u003Cuse href=\"#fc-ck\"\u003E\u003C\u002Fuse\u003E\u003Cpolyline" + (" class=\"fc-crack\""+pug_attr("points", crackPts, true, true)+" pathLength=\"1\" clip-path=\"url(#fc-shape)\"") + "\u003E\u003C\u002Fpolyline\u003E\u003C\u002Fsvg\u003E";
// iterate ["l", "r"]
;(function(){
  var $$obj = ["l", "r"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var side = $$obj[pug_index8];
pug_html = pug_html + "\u003Csvg" + (pug_attr("class", pug_classes(["fc-half","fc-" + side], [false,true]), false, true)+" viewBox=\"0 0 300 210\" aria-hidden=\"true\"") + "\u003E\u003Cg" + (pug_attr("clip-path", "url(#fc-c" + side + ")", true, true)) + "\u003E\u003Cuse href=\"#fc-ck\"\u003E\u003C\u002Fuse\u003E\u003Cpolyline" + (" class=\"fc-edge\""+pug_attr("points", crackPts, true, true)+" clip-path=\"url(#fc-shape)\"") + "\u003E\u003C\u002Fpolyline\u003E\u003C\u002Fg\u003E\u003C\u002Fsvg\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var side = $$obj[pug_index8];
pug_html = pug_html + "\u003Csvg" + (pug_attr("class", pug_classes(["fc-half","fc-" + side], [false,true]), false, true)+" viewBox=\"0 0 300 210\" aria-hidden=\"true\"") + "\u003E\u003Cg" + (pug_attr("clip-path", "url(#fc-c" + side + ")", true, true)) + "\u003E\u003Cuse href=\"#fc-ck\"\u003E\u003C\u002Fuse\u003E\u003Cpolyline" + (" class=\"fc-edge\""+pug_attr("points", crackPts, true, true)+" clip-path=\"url(#fc-shape)\"") + "\u003E\u003C\u002Fpolyline\u003E\u003C\u002Fg\u003E\u003C\u002Fsvg\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cdiv class=\"fc-crumbs\" aria-hidden=\"true\"\u003E";
// iterate [[-58,-46,40,-200,5],[-34,-70,62,140,4],[-14,-58,80,-90,3],[12,-74,70,160,4],[36,-60,52,-150,5],[60,-40,46,220,3],[-76,-20,64,120,3],[80,-18,72,-110,4],[-24,-36,96,80,3],[28,-30,92,-60,3],[-46,-80,30,180,2],[50,-84,34,-170,2]]
;(function(){
  var $$obj = [[-58,-46,40,-200,5],[-34,-70,62,140,4],[-14,-58,80,-90,3],[12,-74,70,160,4],[36,-60,52,-150,5],[60,-40,46,220,3],[-76,-20,64,120,3],[80,-18,72,-110,4],[-24,-36,96,80,3],[28,-30,92,-60,3],[-46,-80,30,180,2],[50,-84,34,-170,2]];
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var c = $$obj[pug_index9];
pug_html = pug_html + "\u003Ci" + (pug_attr("style", pug_style("--x:" + c[0] + "px;--y:" + c[1] + "px;--f:" + c[2] + "px;--r:" + c[3] + "deg;--s:" + c[4] + "px"), true, true)) + "\u003E\u003C\u002Fi\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var c = $$obj[pug_index9];
pug_html = pug_html + "\u003Ci" + (pug_attr("style", pug_style("--x:" + c[0] + "px;--y:" + c[1] + "px;--f:" + c[2] + "px;--r:" + c[3] + "deg;--s:" + c[4] + "px"), true, true)) + "\u003E\u003C\u002Fi\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-btns\"\u003E\u003Cdiv class=\"btn btn-dark btn-lg\" id=\"fc-go\"\u003E\u003Ci class=\"fa fa-hand-pointer-o\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = UI.crack) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"fc-result\""+" id=\"fc-result\""+pug_attr("hidden", true, true, true)) + "\u003E\u003Cdiv class=\"fc-paper\"\u003E\u003Cdiv class=\"fc-msg\" id=\"fc-msg\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-by\" id=\"fc-by\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-row\"\u003E\u003Cdiv class=\"fc-lab\"\u003E" + (pug_escape(null == (pug_interp = UI.nums) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-nums\" id=\"fc-nums\"\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-row\"\u003E\u003Cdiv class=\"fc-lab\"\u003E" + (pug_escape(null == (pug_interp = UI.color) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-color\"\u003E\u003Cspan class=\"fc-sw\" id=\"fc-sw\"\u003E\u003C\u002Fspan\u003E \u003Cspan id=\"fc-cname\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-row fc-learn\"\u003E\u003Cdiv class=\"fc-lab\"\u003E" + (pug_escape(null == (pug_interp = UI.char) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-char\"\u003E\u003Cspan class=\"fc-c\" id=\"fc-c\"\u003E\u003C\u002Fspan\u003E \u003Cspan class=\"fc-py\" id=\"fc-py\"\u003E\u003C\u002Fspan\u003E \u003Cspan class=\"fc-mean\" id=\"fc-mean\"\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fc-acts\"\u003E\u003Cdiv class=\"btn btn-dark\" data-act=\"copy\"\u003E\u003Ci class=\"fa fa-copy\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = UI.copy) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-act=\"share\"\u003E\u003Ci class=\"fa fa-share-alt\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = UI.share) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-act=\"png\"\u003E\u003Ci class=\"fa fa-image\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = UI.png) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"btn btn-outline-dark\" data-act=\"again\"\u003E\u003Ci class=\"fa fa-refresh\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = UI.again) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cp class=\"text-muted small mt-3\"\u003E" + (pug_escape(null == (pug_interp = UI.fun) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info fc-info\"\u003E";
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Ch2\u003E幸運餅乾是什麼？\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E幸運餅乾（fortune cookie）是用麵粉、糖、香草和芝麻油烤成的薄脆餅，趁熱對折成彎月形，裡面夾著一張印有籤語的小紙條。在美國的中式餐廳，結帳時常會附上一顆；紙條上除了一句祝福或格言，通常還有幾個「幸運數字」，背面有時會教一個中文詞。\u003C\u002Fp\u003E\u003Ch2\u003E由來：其實不是來自中國\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E雖然在美國和中餐連在一起，幸運餅乾在中國幾乎看不到。一般認為它源自日本京都一帶的「辻占煎餅」（つじうらせんべい）：一種夾著籤紙、帶味噌與芝麻味的煎餅。研究者中町泰子找到 1878 年的日本書籍插圖，畫的就是烤這種煎餅的店家。\u003C\u002Fp\u003E\u003Cp\u003E二十世紀初，日本移民把它帶到美國加州，舊金山金門公園日本茶園的萩原真（Makoto Hagiwara）常被認為是最早在美國供應的人之一，洛杉磯也有華人與日本人宣稱是自己發明的。二戰期間日裔美國人被強制收容，製作改由華人經營的工廠接手，幸運餅乾從此和中餐館綁在一起。1983 年舊金山還辦過一場半開玩笑的「歷史法庭」，判定發源地是舊金山而不是洛杉磯。\u003C\u002Fp\u003E\u003Ch2\u003E怎麼玩\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E想一件今天在意的事，或什麼都不想。\u003C\u002Fli\u003E\u003Cli\u003E點一下餅乾（或按「掰開餅乾」），餅乾裂成兩半，拉出紙條。\u003C\u002Fli\u003E\u003Cli\u003E讀籤語，看看幸運數字、幸運色，順便學一個字。\u003C\u002Fli\u003E\u003Cli\u003E喜歡就複製、分享給朋友，或存成圖片；想再試就「再拿一顆」。\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
}
else
if (lng == "ja") {
pug_html = pug_html + "\u003Ch2\u003Eフォーチュンクッキーとは\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003Eフォーチュンクッキーは、小麦粉・砂糖・バニラなどで作る薄い焼き菓子を、焼きたてのうちに半月形に折り、中に短いメッセージの紙を挟んだものです。アメリカの中華料理店では食後によく添えられ、紙には一言のメッセージや格言のほか、「ラッキーナンバー」や中国語の単語が書かれていることもあります。\u003C\u002Fp\u003E\u003Ch2\u003Eルーツは日本の「辻占煎餅」\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003Eアメリカでは中華料理のイメージが強いものの、中国ではほとんど見かけません。起源として有力なのは、京都などで作られてきた、おみくじ入りの「辻占煎餅」です。研究者の中町泰子さんは、この煎餅を焼く店を描いた1878年（明治11年）の本の挿絵を見つけています。\u003C\u002Fp\u003E\u003Cp\u003E20世紀初めに日本からの移民がカリフォルニアに伝え、サンフランシスコ・ゴールデンゲートパークの日本庭園で萩原真（Makoto Hagiwara）が出したのが早い例の一つとされます。第二次世界大戦中に日系アメリカ人が強制収容されると、製造は中国系の工場が引き継ぎ、中華料理店の定番になりました。1983年にはサンフランシスコで、発祥地をめぐる半ば冗談の「歴史法廷」も開かれています。\u003C\u002Fp\u003E\u003Ch2\u003E遊び方\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E気になっていることを思い浮かべます（何も考えなくてもかまいません）。\u003C\u002Fli\u003E\u003Cli\u003Eクッキーをタップするか「クッキーを割る」を押すと、クッキーが割れて紙が出てきます。\u003C\u002Fli\u003E\u003Cli\u003Eメッセージを読み、ラッキーナンバーとラッキーカラーを確かめ、漢字を一つ覚えましょう。\u003C\u002Fli\u003E\u003Cli\u003E気に入ったらコピー・シェア・画像保存を。もう一度なら「もう1つ割る」。\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
}
else {
pug_html = pug_html + "\u003Ch2\u003EWhat Is a Fortune Cookie?\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EA fortune cookie is a thin, crisp wafer made from flour, sugar and vanilla, folded while still warm around a small slip of paper. In the United States it usually arrives with the bill at Chinese restaurants. The slip carries a short fortune or saying, often a set of “lucky numbers”, and sometimes a Chinese word to learn on the back.\u003C\u002Fp\u003E\u003Ch2\u003EWhere Fortune Cookies Come From\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003EDespite their link to Chinese food, fortune cookies are almost unknown in China. Their most likely ancestor is the Japanese \u003Ci\u003Etsujiura senbei\u003C\u002Fi\u003E, a cracker with a fortune slip tucked in its fold, made in and around Kyoto. Researcher Yasuko Nakamachi found an illustration of a shop baking them in a Japanese book from 1878.\u003C\u002Fp\u003E\u003Cp\u003EJapanese immigrants brought the idea to California in the early 1900s. Makoto Hagiwara of the Japanese Tea Garden in San Francisco's Golden Gate Park is often credited with serving some of the first ones, while bakers in Los Angeles made rival claims. When Japanese Americans were forced into internment camps during World War II, Chinese-American manufacturers took over production, and the cookie became a fixture of Chinese restaurants. In 1983 a mock “Court of Historical Review” in San Francisco even ruled the city, not Los Angeles, its birthplace.\u003C\u002Fp\u003E\u003Ch2\u003EHow to Use This Page\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003EThink of something on your mind today, or nothing at all.\u003C\u002Fli\u003E\u003Cli\u003ETap the cookie or press “Crack it open”. It breaks in two and the slip slides out.\u003C\u002Fli\u003E\u003Cli\u003ERead your fortune, note your lucky numbers and color, and learn one Chinese character.\u003C\u002Fli\u003E\u003Cli\u003ECopy, share or save it as an image if you like it. Press “Another cookie” for a new one.\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
}
pug_html = pug_html + "\u003Ch2\u003EFAQ\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate faq
;(function(){
  var $$obj = faq;
  if ('number' == typeof $$obj.length) {
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var q = $$obj[pug_index10];
pug_html = pug_html + "\u003Ch3 class=\"fc-faq-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index10 in $$obj) {
      $$l++;
      var q = $$obj[pug_index10];
pug_html = pug_html + "\u003Ch3 class=\"fc-faq-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = T("Sources", "內容來源", "出典")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = T("Fortunes, translations of the quotes (except where noted below) and the character meanings are written by maketext.io. Quotes are from public-domain works: Chinese classics (Analects, Daodejing, Mencius, Zhuangzi, Sunzi, Xunzi), Seneca, Epictetus, Aesop, Benjamin Franklin's Poor Richard's Almanack, Emerson and Thoreau. Some Analects lines follow James Legge's 1861 translation and the Marcus Aurelius lines are George Long's 1862 translation, both in the public domain.", "籤語、名言的翻譯與每日一字的解說由本站撰寫。名言取自已進入公有領域的作品：《論語》、《道德經》、《孟子》、《莊子》、《孫子兵法》、《荀子》、塞內卡、愛比克泰德、伊索寓言、富蘭克林《窮理查年鑑》、愛默生與梭羅；英文版部分《論語》句子採 James Legge 1861 年譯文，奧理略的句子採 George Long 1862 年譯文，皆屬公有領域。", "メッセージ、名言の日本語訳、漢字の説明は当サイトによるものです。名言はパブリックドメインの作品（『論語』『老子』『孟子』『荘子』『孫子』『荀子』、セネカ、エピクテトス、イソップ寓話、フランクリン『貧しいリチャードの暦』、エマソン、ソロー）から選びました。")) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cp class=\"text-muted small mt-4\"\u003E" + (pug_escape(null == (pug_interp = UI.fun) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cscript type=\"application\u002Fld+json\"\u003E" + (null == (pug_interp = JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(function(q) { return {"@type": "Question", name: q[0], acceptedAnswer: {"@type": "Answer", text: q[1]}}; })}).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-bottom\"\u003E\u003Cspan\u003E&copy; 2018 ~ \u003Cspan class=\"mt-year\"\u003E2026\u003C\u002Fspan\u003E Maketext.io\u003C\u002Fspan\u003E\u003Cspan class=\"mt-foot-links\"\u003E\u003Ca href=\"\u002Ftos\"\u003ETerms of Use\u003C\u002Fa\u003E\u003Ca href=\"\u002Fprivacy\"\u003EPrivacy Policy\u003C\u002Fa\u003E\u003Ca href=\"\u002Farticles\u002Fawesome-text-makers\u002F\"\u003EAwesome Text Makers\u003C\u002Fa\u003E\u003Ca href=\"mailto:contact@maketext.io\"\u003EContact\u003C\u002Fa\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003EArray.from(document.querySelectorAll('.mt-year')).map(function(n) { n.textContent = new Date().getFullYear(); });\u003C\u002Fscript\u003E\u003Cscript id=\"fc-data\" type=\"application\u002Fjson\"\u003E" + (null == (pug_interp = data) ? "" : pug_interp) + "\u003C\u002Fscript\u003E\u003Cscript type=\"module\"\u003E\u002F\u002F 幸運餅乾: 由種子 ( ?s= ) 產生結果, 掰開動畫, 複製 \u002F 分享 \u002F 存圖\nimport {copyText, shareResult, flash, downloadCanvas} from '\u002Fjs\u002Ffortune\u002Ftw\u002Fshare.js';\nvar D = JSON.parse(document.getElementById('fc-data').textContent), L = D.L;\nvar $ = function(id) { return document.getElementById(id); };\nvar stage = $('fc-stage'), res = $('fc-result'), go = $('fc-go'), cur = null;\n\u002F\u002F mulberry32: 同一個種子得到同一組結果\nfunction rng(s) {\n  return function() {\n    s = (s + 0x6D2B79F5) | 0;\n    var t = Math.imul(s ^ (s \u003E\u003E\u003E 15), 1 | s);\n    t = (t + Math.imul(t ^ (t \u003E\u003E\u003E 7), 61 | t)) ^ t;\n    return ((t ^ (t \u003E\u003E\u003E 14)) \u003E\u003E\u003E 0) \u002F 4294967296;\n  };\n}\nfunction pick(seed) {\n  var r = rng(seed), n = function(m) { return Math.floor(r() * m); };\n  \u002F\u002F 約五分之一是名言\n  var q = r() \u003C 0.2, o = {seed: seed};\n  if(q) { var x = D.q[n(D.q.length)]; o.msg = x[0]; o.by = x[1]; } else { o.msg = D.f[n(D.f.length)]; o.by = ''; }\n  var pool = [], i;\n  for(i = 1; i \u003C= 49; i++) { pool.push(i); }\n  o.nums = [];\n  for(i = 0; i \u003C 6; i++) { o.nums.push(pool.splice(n(pool.length), 1)[0]); }\n  o.nums.sort(function(a, b) { return a - b; });\n  o.color = D.k[n(D.k.length)];\n  o.char = D.c[n(D.c.length)];\n  return o;\n}\nfunction newSeed() { return crypto.getRandomValues(new Uint32Array(1))[0]; }\nfunction url(o) { return location.origin + D.base + '?s=' + o.seed.toString(36); }\nfunction show(o) {\n  cur = o;\n  $('fc-msg').textContent = o.msg;\n  $('fc-by').textContent = o.by ? '— ' + o.by : '';\n  $('fc-by').hidden = !o.by;\n  $('fc-nums').innerHTML = o.nums.map(function(v) { return '\u003Cspan\u003E' + v + '\u003C\u002Fspan\u003E'; }).join('');\n  $('fc-sw').style.background = o.color[0];\n  $('fc-cname').textContent = o.color[1];\n  $('fc-c').textContent = o.char[0];\n  $('fc-py').textContent = o.char[1];\n  $('fc-mean').textContent = o.char[2];\n  res.hidden = false;\n}\n\u002F\u002F 動畫時序: .cracking ( 晃動, 裂痕畫出 ) -\u003E .open ( 兩半分開, 碎屑, 紙條 ) -\u003E 顯示結果; 減少動態效果時跳過晃動\nvar RM = matchMedia('(prefers-reduced-motion: reduce)');\nfunction crack(seed, instant) {\n  if(stage.classList.contains('open') || stage.classList.contains('cracking')) { return; }\n  var o = pick(seed), rm = RM.matches;\n  history.replaceState(null, '', D.base + '?s=' + seed.toString(36));\n  stage.classList.remove('fresh');\n  if(instant) { stage.classList.add('open', 'instant'); show(o); return; }\n  stage.classList.add('cracking');\n  setTimeout(function() { stage.classList.add('open'); }, rm ? 0 : 420);\n  setTimeout(function() { show(o); res.classList.add('fc-in'); }, rm ? 200 : 1150);\n}\nfunction reset() {\n  stage.classList.remove('open', 'instant', 'cracking');\n  stage.classList.add('fresh');\n  res.hidden = true;\n  res.classList.remove('fc-in');\n  history.replaceState(null, '', D.base);\n}\nfunction text(o) {\n  return [L.title, o.msg + (o.by ? '\\n— ' + o.by : ''), L.nums + D.cl + o.nums.join(', '), L.color + D.cl + o.color[1],\n    L.char + D.cl + o.char[0] + (D.lng == 'en' ? ' (' + o.char[1] + ') ' : '（' + o.char[1] + '）') + o.char[2]].join('\\n');\n}\n\u002F\u002F 文字圖 ( 1080 x 1080 ): 米色底, 中間一張紙條\nvar SANS = '\"Noto Sans TC\", \"Noto Sans JP\", \"PingFang TC\", \"Hiragino Sans\", \"Microsoft JhengHei\", \"Meiryo\", sans-serif';\nvar SERIF = '\"Noto Serif TC\", \"Noto Serif JP\", \"Songti TC\", \"Hiragino Mincho ProN\", \"Yu Mincho\", Georgia, serif';\nfunction wrap(c, s, w) {\n  var out = [], line = '', tk = \u002F[　-鿿＀-￯]\u002F.test(s) ? Array.from(s) : s.split(\u002F(\\s+)\u002F);\n  tk.forEach(function(x) {\n    var t = line + x;\n    if(c.measureText(t).width \u003E w && line.trim()) { out.push(line.trim()); line = x.trim() ? x : ''; } else { line = t; }\n  });\n  if(line.trim()) { out.push(line.trim()); }\n  return out;\n}\nfunction card(o) {\n  var W = 1080, H = 1080, cv = document.createElement('canvas'), c = cv.getContext('2d');\n  cv.width = W; cv.height = H;\n  var g = c.createLinearGradient(0, 0, 0, H);\n  g.addColorStop(0, '#f3c77a'); g.addColorStop(1, '#d48b3a');\n  c.fillStyle = g; c.fillRect(0, 0, W, H);\n  c.save(); c.shadowColor = 'rgba(90,50,10,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 10;\n  c.fillStyle = '#fdf6e3'; c.fillRect(70, 150, W - 140, 760); c.restore();\n  c.textAlign = 'center'; c.fillStyle = '#7a4a1e';\n  c.font = '600 44px ' + SANS; c.fillText(L.title, W \u002F 2, 110);\n  var fs = o.msg.length \u003E 110 ? 40 : (o.msg.length \u003E 60 ? 46 : 54), lh = Math.round(fs * 1.45);\n  c.font = '600 ' + fs + 'px ' + SERIF; c.fillStyle = '#2a1c12';\n  var ls = wrap(c, o.msg, W - 260).slice(0, 6), y = 250 + (6 - ls.length) * lh \u002F 3;\n  ls.forEach(function(l) { y += lh; c.fillText(l, W \u002F 2, y); });\n  if(o.by) { c.font = '32px ' + SANS; c.fillStyle = '#7a6250'; wrap(c, '— ' + o.by, W - 300).forEach(function(l) { y += 50; c.fillText(l, W \u002F 2, y); }); }\n  c.strokeStyle = '#e2cfa8'; c.lineWidth = 2; c.beginPath(); c.moveTo(130, 660); c.lineTo(W - 130, 660); c.stroke();\n  c.textAlign = 'left'; c.font = '30px ' + SANS; c.fillStyle = '#7a6250';\n  c.fillText(L.nums, 130, 720); c.fillText(L.color, 130, 790); c.fillText(L.char, 130, 860);\n  c.textAlign = 'right'; c.fillStyle = '#b5452b'; c.font = '600 38px ' + SANS;\n  c.fillText(o.nums.join('  '), W - 130, 722);\n  c.fillStyle = '#2a1c12'; c.font = '34px ' + SANS;\n  c.fillText(o.color[1], W - 130, 792);\n  var tw = c.measureText(o.color[1]).width;\n  c.fillStyle = o.color[0]; c.fillRect(W - 130 - tw - 56, 762, 40, 40);\n  c.font = '34px ' + SANS; c.fillStyle = '#2a1c12';\n  var cs = o.char[1] + '  ' + o.char[2], cw = c.measureText(cs).width; c.fillText(cs, W - 130, 862);\n  c.font = '700 56px ' + SERIF; c.fillStyle = '#b5452b';\n  c.fillText(o.char[0], W - 130 - cw - 16, 866);\n  c.textAlign = 'center'; c.fillStyle = '#7a4a1e'; c.font = '600 30px ' + SANS;\n  c.fillText('maketext.io\u002Ffortune', W \u002F 2, H - 70);\n  return cv;\n}\nstage.addEventListener('click', function() { crack(newSeed()); });\nstage.addEventListener('keydown', function(e) { if(e.key == 'Enter' || e.key == ' ') { e.preventDefault(); crack(newSeed()); } });\ngo.addEventListener('click', function() { crack(newSeed()); });\nres.addEventListener('click', function(e) {\n  var b = e.target.closest('[data-act]');\n  if(!b || !cur) { return; }\n  var a = b.dataset.act;\n  if(a == 'copy') { copyText(text(cur) + '\\n' + url(cur)).then(function() { flash(b, '\u003Ci class=\"fa fa-check\"\u003E\u003C\u002Fi\u003E ' + L.copied); }); }\n  else if(a == 'share') { shareResult({title: L.title, text: text(cur), url: url(cur)}).then(function(r) { if(r == 'copied') { flash(b, '\u003Ci class=\"fa fa-check\"\u003E\u003C\u002Fi\u003E ' + L.copied); } }); }\n  else if(a == 'png') { downloadCanvas(card(cur), 'fortune-cookie.png'); }\n  else if(a == 'again') { reset(); stage.scrollIntoView({block: 'center', behavior: 'smooth'}); setTimeout(function() { crack(newSeed()); }, 500); }\n});\nvar s = parseInt(new URLSearchParams(location.search).get('s') || '', 36);\nif(s \u003E= 0 && s \u003C 4294967296) { crack(s, true); }\u003C\u002Fscript\u003E";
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
        typeof Object !== 'undefined' ? Object : undefined, "UI" in locals_for_with ?
        locals_for_with.UI :
        typeof UI !== 'undefined' ? UI : undefined, "alternates" in locals_for_with ?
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
        typeof c !== 'undefined' ? c : undefined, "cl" in locals_for_with ?
        locals_for_with.cl :
        typeof cl !== 'undefined' ? cl : undefined, "crackPts" in locals_for_with ?
        locals_for_with.crackPts :
        typeof crackPts !== 'undefined' ? crackPts : undefined, "cssLoader" in locals_for_with ?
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
        typeof escape !== 'undefined' ? escape : undefined, "faq" in locals_for_with ?
        locals_for_with.faq :
        typeof faq !== 'undefined' ? faq : undefined, "favicon" in locals_for_with ?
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