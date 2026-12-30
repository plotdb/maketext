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
    
    (function (Array, JSON, Object, R, S, T, alternates, asseturl, b64img, blockLoader, bundleurl, c, cssLoader, data, debug, decache, defer, description, escape, faq, favicon, footCols, footPartners, gaIds, hashfile, images, libLoader, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, noindex, ogLng, ogLocale, page, pageUrl, scriptLoader, secPath, section, sub, thumb, thumbnail, title, url, version, webapp) {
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
var T = function(en, zh, ja) { return lng == "zh-tw" ? zh : lng == "ja" ? ja : en; };
webapp = T("Moon Blocks Online", "線上擲筊", "オンライン擲筊");
var R = {
  sheng: {
    name: T("Holy Answer", "聖筊", "聖筊（イエス）"),
    face: T("One flat side up, one round side up", "一平一凸", "平らな面と丸い面がひとつずつ"),
    short: T("Yes. The gods agree.", "神明同意。", "神様は「はい」と答えています。"),
    desc: T("One flat and one round side mean yin and yang are in balance: the gods agree, and what you asked about can go ahead.", "一平一凸，陰陽相合，表示神明同意、事情可以進行。求籤時，也是用聖筊確認籤號。", "平らな面（陽）と丸い面（陰）がそろい、陰陽が調和した形です。神様が同意し、物事を進めてよいというしるし。おみくじの番号を確かめるときも聖筊が必要です。")
  },
  xiao: {
    name: T("Laughing Answer", "笑筊", "笑筊（保留）"),
    face: T("Both flat sides up", "兩面平面朝上", "平らな面が両方とも上"),
    short: T("The gods smile and give no answer.", "神明笑而不答。", "神様は笑って答えません。"),
    desc: T("Maybe the question isn't clear, you already know the answer, or it's not yet time to ask. Say it more clearly and toss again.", "可能是問題不夠清楚、答案其實你心裡已經有了，或還不到問的時候。把問題說清楚再擲一次。", "質問があいまい、答えはもう自分の中にある、あるいはまだ聞くタイミングではない、などと解釈されます。質問をはっきりさせてもう一度投げましょう。")
  },
  yin: {
    name: T("Yin Answer", "陰筊", "陰筊（ノー）"),
    face: T("Both round sides up", "兩面凸面朝上", "丸い面が両方とも上"),
    short: T("No, or not now.", "神明不同意，或時機未到。", "神様は「いいえ」、または今ではないと答えています。"),
    desc: T("Both blocks face down: the gods don't agree, or the timing or the approach isn't right. It isn't a curse — think it over, change the plan or the question, and ask again later.", "兩面都蓋著，表示神明不同意，或時機、做法不對。不一定是壞事，可以重新想想，換個方法或問法，過一陣子再問。", "両方とも伏せた形で、神様が同意していない、あるいは時期ややり方が合っていないという意味。悪いことが起きるという意味ではないので、考え直して聞き方を変え、時間をおいてまた尋ねましょう。")
  },
  li: {
    name: T("Standing Block", "立筊", "立筊"),
    face: T("A block landed standing on its edge", "筊杯立起來", "ポエが立った"),
    short: T("Very rare. Toss again.", "極為罕見，請再擲一次。", "とても珍しい形。もう一度投げましょう。"),
    desc: T("One block landed on its edge. It's extremely rare and readings differ; most people take it as a sign to calm down and toss again.", "筊杯立起來極為罕見，各地說法不一，一般視為神明另有指示，靜下心來再擲一次。", "ポエが立つのはごくまれで、解釈は地域によって違います。一般には神様から別のお告げがあるとして、心を落ち着けてもう一度投げます。")
  }
};
var S = {
  lng: lng, url: url, R: R,
  toss: T("Toss the blocks", "擲筊", "ポエを投げる"),
  again: T("Toss again", "再擲一次", "もう一度投げる"),
  tossing: T("Tossing…", "擲筊中…", "投げています…"),
  restart: T("Start over", "重新開始", "最初から"),
  asked: T("Question", "所問", "質問"),
  three: T("Three in a row", "連續三聖筊", "3回連続の聖筊"),
  threeOk: T("Three holy answers in a row: a clear yes.", "連續三個聖筊，神明明確應允。", "聖筊が3回続きました。はっきりとした「はい」です。"),
  threeProgress: T("Holy answer {n} of 3. Toss again.", "聖筊 {n} / 3，請再擲。", "聖筊 {n} / 3。もう一度どうぞ。"),
  threeBreak: T("The streak is broken. In three-in-a-row mode this counts as not yet confirmed.", "沒有連續，這次不算確定。", "連続が途切れました。今回は確定しなかったことになります。"),
  cardTitle: T("Moon Blocks Reading", "擲筊結果", "ポエ占いの結果"),
  shareTitle: T("My moon blocks answer", "我的擲筊結果", "ポエ占いの結果"),
  textTitle: T("Moon blocks (jiaobei)", "擲筊結果", "ポエ占い（擲筊）"),
  textFoot: T("Toss yours at", "線上擲筊", "オンラインで投げる"),
  copied: T("Copied", "已複製", "コピーしました"),
  linkCopied: T("Text & link copied", "已複製文字與連結", "テキストとリンクをコピーしました"),
  foot: T("For fun and reflection only", "僅供娛樂與參考", "エンターテインメントとしてお楽しみください"),
  file: T("moon-blocks", "擲筊結果", "ポエ占い")
};
var data = JSON.stringify(S).replace(/</g, "\\u003c");
var faq = [
  [T("Is online moon block tossing accurate?", "線上擲筊準嗎？", "オンラインのポエ占いは当たりますか？"),
   T("The blocks on this page are physically simulated: they really tumble and bounce, so each toss is as unpredictable as a real one. Whether there is a divine message in it is up to your own belief. This page is for fun and reflection; make important decisions with your own judgment.", "這裡的筊杯是物理模擬的，真的在畫面裡翻滾、彈跳後落地，每一次都跟實際擲筊一樣無法預測。結果有沒有神意，取決於你的信仰；本頁僅供娛樂與參考，重要的決定請自己判斷。", "このページのポエは物理シミュレーションで、実際に転がって跳ねてから止まるため、本物と同じく結果は予測できません。そこに神意があるかどうかは信じる人しだい。このページは娯楽・参考用です。大切な判断はご自身で。")],
  [T("What are the odds of a holy answer?", "聖筊的機率是多少？", "聖筊が出る確率は？"),
   T("In theory, if each block landed flat side up exactly half the time, you'd get a holy answer half the time and the other two a quarter each. Real blocks aren't symmetric, and on this page they're simulated with their real shape: the flat side tends to end up on top a little more often, so a holy answer comes up a bit less than half the time, laughing answers are fairly common, and yin answers are the rarest of the three. Each toss is still random.", "理論上，如果每片筊杯正反面機會各半，聖筊占一半，笑筊、陰筊各占四分之一。但真的筊杯形狀不對稱，本頁也是照筊杯形狀做物理模擬：平面朝上的機會稍微多一些，所以聖筊略少於一半、笑筊相當常見，陰筊是三種裡最少的。每一次結果仍然是隨機的。", "1枚のポエが表裏ちょうど半々で出るなら、聖筊が半分、笑筊と陰筊が4分の1ずつになります。ただ実際のポエは形が非対称で、このページもその形のまま物理シミュレーションしているため、平らな面が上になりやすい傾向があります。そのため聖筊は半分よりやや少なめ、笑筊はわりと多く、陰筊がいちばん出にくくなります。毎回の結果はランダムです。")],
  [T("What does three holy answers in a row mean?", "連續三個聖筊代表什麼？", "聖筊が3回続くとどういう意味？"),
   T("Many temples ask for three holy answers in a row before treating an answer — or a fortune stick — as confirmed. The chance is less than one in eight (roughly one in ten), so it's read as a very clear yes.", "很多廟宇在求籤或重要的請示時，要連續三個聖筊才算確定。機率不到八分之一（約十分之一），所以被視為神明很明確的應允。", "多くの寺廟では、大事な問いやおみくじの確認に聖筊3回連続を求めます。確率は8分の1以下（およそ10回に1回）なので、とてもはっきりした「はい」とされます。")],
  [T("I keep getting laughing answers. What should I do?", "一直擲出笑筊怎麼辦？", "笑筊ばかり出るときは？"),
   T("Rephrase the question so it can be answered yes or no, and ask about one thing at a time. Repeated laughing answers are often read as: you already know the answer, or there's no need to ask.", "把問題改成可以用「是／不是」回答，一次只問一件事。一直笑筊，常被解讀成答案你心裡早就有了，或這件事不必問。", "「はい／いいえ」で答えられる形に言い直し、一度にひとつだけ聞きましょう。笑筊が続くのは「答えはもう分かっている」「聞くまでもない」というサインとも言われます。")],
  [T("Is a yin answer bad luck?", "陰筊是不好的意思嗎？", "陰筊は悪い意味ですか？"),
   T("Not necessarily. It usually means \"not now\" or \"not this way\". Change the plan or the question and try again another time.", "不一定。多半是「現在不行」或「這個做法不對」，換個方法或問法，改天再問。", "必ずしもそうではありません。たいていは「今ではない」「そのやり方ではない」という意味。方法や聞き方を変えて、日を改めて聞いてみましょう。")]
];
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
pug_html = pug_html + "\u003Cstyle type=\"text\u002Fcss\"\u003E@font-face {\n  font-family: 'ldi';\n  src: url('\u002Fassets\u002Flib\u002Fldiconfont\u002Fmain\u002Fldif.ttf') format('truetype');\n}\u003C\u002Fstyle\u003E\u003Cscript type=\"application\u002Fld+json\"\u003E" + (null == (pug_interp = JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(function(q) { return {"@type": "Question", name: q[0], acceptedAnswer: {"@type": "Answer", text: q[1]}}; })}).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E\u003C\u002Fhead\u003E\u003Cbody\u003E";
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
pug_html = pug_html + "\u003Cdiv class=\"text-center mt-effect-hero mt-prompt-hero mt-cbad-mini fw-hero\" id=\"landing\"\u003E\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"inner\"\u003E\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Fortune", "占卜", "占い")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E\u003Ch1\u003E" + (pug_escape(null == (pug_interp = T("Moon Blocks Online", "線上擲筊", "オンライン・ポエ占い（擲筊）")) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = T("Hold a yes-or-no question in mind and toss the two crescent blocks, the way people ask the gods in Taiwanese temples.", "心中默念一個可以用「是／不是」回答的問題，擲出兩片筊杯，看神明怎麼回答。", "「はい／いいえ」で答えられる質問を心に思い浮かべ、台湾の寺廟のように三日月形の2枚のポエを投げてみましょう。")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-tool\"\u003E\u003Cdiv" + (" class=\"fw-stage\""+" id=\"fw-stage\" role=\"button\" tabindex=\"0\""+pug_attr("aria-label", S.toss, true, true)) + "\u003E\u003Cdiv class=\"fw-stage-hint\"\u003E" + (pug_escape(null == (pug_interp = T("Tap to toss", "點一下擲筊", "タップで投げる")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cbutton" + (" class=\"fw-sound\""+" id=\"fw-sound\" type=\"button\""+pug_attr("title", T("Sound", "音效", "効果音"), true, true)+pug_attr("aria-label", T("Sound", "音效", "効果音"), true, true)) + "\u003E\u003Ci class=\"fa fa-volume-up\"\u003E\u003C\u002Fi\u003E\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-panel text-left\"\u003E\u003Clabel class=\"fw-label\" for=\"fw-q\"\u003E" + (pug_escape(null == (pug_interp = T("Your question (optional — you can just think it)", "想問的事（可留白，心中默念即可）", "質問（空欄のまま心の中で唱えてもOK）")) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003Cinput" + (" class=\"form-control\""+" id=\"fw-q\" type=\"text\" maxlength=\"60\""+pug_attr("placeholder", T("e.g. Should I take this job?", "例：這份工作可以接嗎？", "例：この仕事を引き受けてもいい？"), true, true)) + "\u003E\u003Cdiv class=\"fw-mode\"\u003E\u003Clabel\u003E\u003Cinput" + (" type=\"radio\" name=\"fw-mode\" value=\"1\""+pug_attr("checked", true, true, true)) + "\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = T("Single toss", "單次擲筊", "1回")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Clabel\u003E\u003Cinput type=\"radio\" name=\"fw-mode\" value=\"3\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = S.three) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003C\u002Fdiv\u003E\u003Cbutton class=\"btn btn-block fw-go\" id=\"fw-go\" type=\"button\"\u003E" + (pug_escape(null == (pug_interp = S.toss) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cdiv class=\"fw-result\" id=\"fw-result\" aria-live=\"polite\"\u003E\u003Cdiv class=\"fw-empty\"\u003E" + (pug_escape(null == (pug_interp = T("Your answer will appear here.", "結果會顯示在這裡。", "ここに結果が表示されます。")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-hist\" id=\"fw-hist\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"fw-actions\""+" id=\"fw-actions\""+pug_attr("hidden", true, true, true)) + "\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-copy\" type=\"button\"\u003E\u003Ci class=\"fa fa-copy\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Copy", "複製", "コピー")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-share\" type=\"button\"\u003E\u003Ci class=\"fa fa-share-alt\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Share", "分享", "シェア")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-sm btn-outline-dark\" id=\"fw-img\" type=\"button\"\u003E\u003Ci class=\"fa fa-image\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = T("Image", "存成圖片", "画像で保存")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"fw-note\"\u003E" + (pug_escape(null == (pug_interp = T("For fun and reflection only.", "僅供娛樂與參考。", "エンターテインメント・参考用です。")) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-prompt-info fw-info\"\u003E";
if (lng == "zh-tw") {
pug_html = pug_html + "\u003Ch2\u003E怎麼擲筊\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E先在心裡（或在上方輸入框）說清楚自己是誰、想問什麼。一次只問一件事，並問成可以用「是／不是」回答的問題。\u003C\u002Fli\u003E\u003Cli\u003E按「擲筊」或直接點畫面，兩片筊杯落地後看正反面。\u003C\u002Fli\u003E\u003Cli\u003E聖筊表示可以；笑筊就把問題說得更清楚再擲；陰筊表示不宜，可以換個方向再問。\u003C\u002Fli\u003E\u003Cli\u003E重要的事選「連續三聖筊」，三次都是聖筊才算確定，中途斷了就表示還沒有定論。\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E聖筊、笑筊、陰筊的意思\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Ctable class=\"table fw-table\"\u003E\u003Cthead\u003E\u003Ctr\u003E\u003Cth\u003E結果\u003C\u002Fth\u003E\u003Cth\u003E筊面\u003C\u002Fth\u003E\u003Cth\u003E意思\u003C\u002Fth\u003E\u003C\u002Ftr\u003E\u003C\u002Fthead\u003E\u003Ctbody\u003E";
// iterate ["sheng", "xiao", "yin", "li"]
;(function(){
  var $$obj = ["sheng", "xiao", "yin", "li"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var k = $$obj[pug_index8];
pug_html = pug_html + "\u003Ctr\u003E\u003Ctd\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = R[k].name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].face) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].desc) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var k = $$obj[pug_index8];
pug_html = pug_html + "\u003Ctr\u003E\u003Ctd\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = R[k].name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].face) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].desc) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ftbody\u003E\u003C\u002Ftable\u003E\u003Cp\u003E筊杯的平面為「陽」、凸面為「陰」。聖筊也叫允筊；陰筊也有人叫怒筊、蓋筊，各地叫法略有不同。\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E擲筊的由來\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E擲筊又叫「跋桮」（台語 pua̍h-pue）、「博杯」、「卜杯」，是華人民間信仰向神明請示的方法，在台灣、福建、廣東與東南亞華人的廟宇都很常見。筊杯多用竹根或木頭削成，兩片一組，形狀像彎月，所以英文叫 moon blocks。\u003C\u002Fp\u003E\u003Cp\u003E一般認為擲筊源自古代以蚌殼、竹片占卜的習俗：兩片合起來是一個整體，擲出後一陰一陽，正好對應「陰陽相合才能成事」的想法。到了今天，求籤、問事、決定神明遶境的日期，很多事都還是靠擲筊請示。\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E擲筊的規矩\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cul\u003E\u003Cli\u003E先雙手合十，向神明報上姓名、出生日期與住址，再說出想問的事。\u003C\u002Fli\u003E\u003Cli\u003E雙手捧著筊杯，平面相對合起，舉到胸前稍作禮敬後，輕輕往前拋落地面。\u003C\u002Fli\u003E\u003Cli\u003E同一件事不要一直重擲，擲到想要的答案為止就失去了請示的意義。\u003C\u002Fli\u003E\u003Cli\u003E筊杯落地後撿起來，放回原處，給下一個人用。\u003C\u002Fli\u003E\u003Cli\u003E求籤時，抽到的籤號要擲出聖筊（有些廟要連續三個）才算數，可以試試\u003Ca" + (pug_attr("href", lurl("/fortune/fortune-sticks/"), true, true)) + "\u003E線上求籤\u003C\u002Fa\u003E。\u003C\u002Fli\u003E\u003C\u002Ful\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E常見問題\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
}
else
if (lng == "ja") {
pug_html = pug_html + "\u003Ch2\u003Eポエの投げ方\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003E心の中で（または上の入力欄に）名前と聞きたいことを伝えます。質問は一度にひとつ、「はい／いいえ」で答えられる形にします。\u003C\u002Fli\u003E\u003Cli\u003E「ポエを投げる」を押すか画面をタップ。2枚が止まったら表裏を見ます。\u003C\u002Fli\u003E\u003Cli\u003E聖筊なら「はい」。笑筊なら質問をはっきりさせてもう一度。陰筊なら「いいえ」なので、方向を変えて聞き直します。\u003C\u002Fli\u003E\u003Cli\u003E大事なことは「3回連続の聖筊」モードで。3回続けて聖筊が出たときだけ確定です。\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E聖筊・笑筊・陰筊の意味\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Ctable class=\"table fw-table\"\u003E\u003Cthead\u003E\u003Ctr\u003E\u003Cth\u003E結果\u003C\u002Fth\u003E\u003Cth\u003E出方\u003C\u002Fth\u003E\u003Cth\u003E意味\u003C\u002Fth\u003E\u003C\u002Ftr\u003E\u003C\u002Fthead\u003E\u003Ctbody\u003E";
// iterate ["sheng", "xiao", "yin", "li"]
;(function(){
  var $$obj = ["sheng", "xiao", "yin", "li"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var k = $$obj[pug_index9];
pug_html = pug_html + "\u003Ctr\u003E\u003Ctd\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = R[k].name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].face) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].desc) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var k = $$obj[pug_index9];
pug_html = pug_html + "\u003Ctr\u003E\u003Ctd\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = R[k].name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].face) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].desc) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ftbody\u003E\u003C\u002Ftable\u003E\u003Cp\u003Eポエの平らな面は「陽」、丸くふくらんだ面は「陰」とされます。呼び名は地域によって少しずつ違います。\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003E擲筊（ポエ）とは\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003E擲筊（台湾語で「跋桮 pua̍h-pue」）は、中華圏の民間信仰で神様にお伺いを立てる方法です。台湾や福建、広東、東南アジアの華人寺院で広く行われていて、日本では「ポエ」の名で知られています。竹の根や木を削った三日月形の2枚1組の道具で、英語では moon blocks と呼ばれます。\u003C\u002Fp\u003E\u003Cp\u003E古くは貝殻や竹片を使った占いが起源とされ、2枚を合わせたものが投げると陰と陽に分かれる、という陰陽の考え方につながっています。今でも台湾ではおみくじを引くとき、何かを決めるとき、祭りの日取りを決めるときまで、ポエで神様の意向を確かめます。\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003Eポエのマナー\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cul\u003E\u003Cli\u003E手を合わせ、神様に名前・生年月日・住所を伝えてから質問します。\u003C\u002Fli\u003E\u003Cli\u003E2枚の平らな面を合わせて両手で持ち、胸の前で軽く拝んでから、前の床へそっと落とします。\u003C\u002Fli\u003E\u003Cli\u003E望む答えが出るまで同じ質問を繰り返すのはやめましょう。\u003C\u002Fli\u003E\u003Cli\u003E投げたポエは拾って元の場所に戻します。\u003C\u002Fli\u003E\u003Cli\u003E台湾のおみくじは、引いた番号を聖筊で確かめてから受け取ります。\u003Ca" + (pug_attr("href", lurl("/fortune/fortune-sticks/"), true, true)) + "\u003Eオンラインおみくじ（六十甲子籤）\u003C\u002Fa\u003Eもどうぞ。\u003C\u002Fli\u003E\u003C\u002Ful\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003Eよくある質問\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
}
else {
pug_html = pug_html + "\u003Ch2\u003EHow to Toss Moon Blocks\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Col\u003E\u003Cli\u003ESay who you are and what you want to ask, silently or in the box above. Ask one thing at a time, phrased so it can be answered yes or no.\u003C\u002Fli\u003E\u003Cli\u003EPress \u003Cb\u003EToss the blocks\u003C\u002Fb\u003E or tap the scene, and wait for the two blocks to settle.\u003C\u002Fli\u003E\u003Cli\u003EA holy answer means yes. A laughing answer means ask more clearly. A yin answer means no, or not now.\u003C\u002Fli\u003E\u003Cli\u003EFor something important, switch to \u003Cb\u003EThree in a row\u003C\u002Fb\u003E: only three holy answers in a row count as a firm yes.\u003C\u002Fli\u003E\u003C\u002Fol\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EWhat the Three Answers Mean\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Ctable class=\"table fw-table\"\u003E\u003Cthead\u003E\u003Ctr\u003E\u003Cth\u003EAnswer\u003C\u002Fth\u003E\u003Cth\u003EHow the blocks land\u003C\u002Fth\u003E\u003Cth\u003EMeaning\u003C\u002Fth\u003E\u003C\u002Ftr\u003E\u003C\u002Fthead\u003E\u003Ctbody\u003E";
// iterate ["sheng", "xiao", "yin", "li"]
;(function(){
  var $$obj = ["sheng", "xiao", "yin", "li"];
  if ('number' == typeof $$obj.length) {
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var k = $$obj[pug_index10];
pug_html = pug_html + "\u003Ctr\u003E\u003Ctd\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = R[k].name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cbr\u003E\u003Cspan class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = {sheng: "聖筊 shèng jiǎo", xiao: "笑筊 xiào jiǎo", yin: "陰筊 yīn jiǎo", li: "立筊 lì jiǎo"}[k]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].face) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].desc) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index10 in $$obj) {
      $$l++;
      var k = $$obj[pug_index10];
pug_html = pug_html + "\u003Ctr\u003E\u003Ctd\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = R[k].name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cbr\u003E\u003Cspan class=\"text-muted\"\u003E" + (pug_escape(null == (pug_interp = {sheng: "聖筊 shèng jiǎo", xiao: "笑筊 xiào jiǎo", yin: "陰筊 yīn jiǎo", li: "立筊 lì jiǎo"}[k]) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].face) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003Ctd\u003E" + (pug_escape(null == (pug_interp = R[k].desc) ? "" : pug_interp)) + "\u003C\u002Ftd\u003E\u003C\u002Ftr\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Ftbody\u003E\u003C\u002Ftable\u003E\u003Cp\u003EThe flat side of a block stands for yang and the round side for yin. Names vary from place to place: the holy answer is also called the \"yes\" or \"permitted\" answer, and the yin answer the \"angry\" or \"covered\" answer.\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EWhere Moon Blocks Come From\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cp\u003ETossing moon blocks — 擲筊 \u003Ci\u003Ezhì jiǎo\u003C\u002Fi\u003E, or \u003Ci\u003Epua̍h-pue\u003C\u002Fi\u003E in Taiwanese — is how people ask the gods a question in Chinese folk religion. You'll see it in almost every temple in Taiwan, Fujian, Guangdong and Chinese communities across Southeast Asia. The blocks are a pair of crescent-shaped pieces of bamboo root or wood, flat on one side and rounded on the other; the crescent shape gives them their English name.\u003C\u002Fp\u003E\u003Cp\u003EThe practice is usually traced back to divination with shells or split bamboo: two halves of one whole that fall as yin and yang. Today people still use the blocks to confirm a fortune stick, to decide on a plan, or even to pick the dates of a temple procession.\u003C\u002Fp\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003ETemple Etiquette\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cul\u003E\u003Cli\u003EPut your palms together and tell the deity your name, date of birth and address, then ask your question.\u003C\u002Fli\u003E\u003Cli\u003EHold the two blocks with their flat sides together, raise them briefly in respect, and let them drop gently onto the floor in front of you.\u003C\u002Fli\u003E\u003Cli\u003EDon't keep tossing the same question until you get the answer you want.\u003C\u002Fli\u003E\u003Cli\u003EPick the blocks up and put them back for the next person.\u003C\u002Fli\u003E\u003Cli\u003EWhen you draw a fortune stick, its number has to be confirmed with a holy answer (some temples ask for three). Try \u003Ca" + (pug_attr("href", lurl("/fortune/fortune-sticks/"), true, true)) + "\u003EChinese fortune sticks online\u003C\u002Fa\u003E.\u003C\u002Fli\u003E\u003C\u002Ful\u003E";
pug_mixins["nbr"](2);
pug_html = pug_html + "\u003Ch2\u003EFAQ\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
}
// iterate faq
;(function(){
  var $$obj = faq;
  if ('number' == typeof $$obj.length) {
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var q = $$obj[pug_index11];
pug_html = pug_html + "\u003Ch3 class=\"fw-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var q = $$obj[pug_index11];
pug_html = pug_html + "\u003Ch3 class=\"fw-q\"\u003E" + (pug_escape(null == (pug_interp = q[0]) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E\u003Cp\u003E" + (pug_escape(null == (pug_interp = q[1]) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cp class=\"text-muted mt-4\"\u003E" + (pug_escape(null == (pug_interp = T("For entertainment and reflection only. The 3D moon block scene is simulated in your browser with WebGL.", "本頁僅供娛樂與參考。擲筊畫面以 WebGL 在瀏覽器中即時模擬。", "このページは娯楽・参考用です。ポエの3D画面はWebGLでブラウザ上でシミュレーションしています。")) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cp\u003E\u003Ca" + (pug_attr("href", lurl("/fortune/"), true, true)) + "\u003E&larr; " + (pug_escape(null == (pug_interp = T("All fortune telling", "所有占卜", "占い一覧")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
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

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-foot-bottom\"\u003E\u003Cspan\u003E&copy; 2018 ~ \u003Cspan class=\"mt-year\"\u003E2026\u003C\u002Fspan\u003E Maketext.io\u003C\u002Fspan\u003E\u003Cspan class=\"mt-foot-links\"\u003E\u003Ca href=\"\u002Ftos\"\u003ETerms of Use\u003C\u002Fa\u003E\u003Ca href=\"\u002Fprivacy\"\u003EPrivacy Policy\u003C\u002Fa\u003E\u003Ca href=\"\u002Farticles\u002Fawesome-text-makers\u002F\"\u003EAwesome Text Makers\u003C\u002Fa\u003E\u003Ca href=\"mailto:contact@maketext.io\"\u003EContact\u003C\u002Fa\u003E\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cscript\u003EArray.from(document.querySelectorAll('.mt-year')).map(function(n) { n.textContent = new Date().getFullYear(); });\u003C\u002Fscript\u003E\u003Cscript id=\"fw-data\" type=\"application\u002Fjson\"\u003E" + (null == (pug_interp = data) ? "" : pug_interp) + "\u003C\u002Fscript\u003E\u003Cscript type=\"module\" src=\"\u002Fjs\u002Ffortune\u002Ftw\u002Fmoon-blocks.js\"\u003E\u003C\u002Fscript\u003E";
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
        typeof Object !== 'undefined' ? Object : undefined, "R" in locals_for_with ?
        locals_for_with.R :
        typeof R !== 'undefined' ? R : undefined, "S" in locals_for_with ?
        locals_for_with.S :
        typeof S !== 'undefined' ? S : undefined, "T" in locals_for_with ?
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
        typeof c !== 'undefined' ? c : undefined, "cssLoader" in locals_for_with ?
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