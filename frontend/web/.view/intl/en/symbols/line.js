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
    
    (function (Array, BGS, JSON, Math, Object, String, TXT, X, alternates, asseturl, b64img, blockLoader, bsecs, bundleurl, c, cssLoader, debug, decache, defer, description, esc, escape, favicon, footCols, footPartners, fsecs, gaIds, hashfile, images, libLoader, lng, lngName, lngShort, lngTag, md5, mtNav, nav, navActive, noindex, ogLng, ogLocale, page, pageUrl, pages, picks, pit, pk, replies, rnames, scriptLoader, secPath, section, ssecs, sub, thumb, thumbnail, title, url, version, webapp) {
      pug_mixins["symInit"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
if (!locals.__sym) locals.__sym = (function() {
  var ui = {
    section: {en: "Symbols", "zh-tw": "符號", ja: "記号", ko: "기호", th: "สัญลักษณ์"},
    groups: {en: "Categories", "zh-tw": "分類", ja: "カテゴリ", ko: "분류", th: "หมวดหมู่"},
    empty: {en: "Click a symbol to copy it. Copied symbols show up here.", "zh-tw": "點一下符號就會複製, 複製過的會列在這裡.", ja: "記号をクリックするとコピーされ、ここに表示されます.", ko: "기호를 클릭하면 복사되고 여기에 표시됩니다.", th: "คลิกที่สัญลักษณ์เพื่อคัดลอก แล้วจะแสดงที่นี่"},
    recent: {en: "Recently copied", "zh-tw": "最近複製", ja: "最近コピーした記号", ko: "최근 복사", th: "คัดลอกล่าสุด"},
    all: {en: "Copy all", "zh-tw": "全部複製", ja: "すべてコピー", ko: "모두 복사", th: "คัดลอกทั้งหมด"},
    clear: {en: "Clear", "zh-tw": "清除", ja: "消去", ko: "지우기", th: "ล้าง"},
    copied: {en: "Copied", "zh-tw": "已複製", ja: "コピーしました", ko: "복사됨", th: "คัดลอกแล้ว"},
    failed: {en: "Copy failed, please select and copy it manually", "zh-tw": "無法複製, 請手動選取複製", ja: "コピーできませんでした. 手動で選択してコピーしてください", ko: "복사하지 못했습니다. 직접 선택해 복사하세요", th: "คัดลอกไม่สำเร็จ กรุณาเลือกและคัดลอกเอง"},
    more: {en: "More", "zh-tw": "更多", ja: "もっと見る", ko: "더 보기", th: "ดูเพิ่ม"},
    howto: {en: "How to Type %s", "zh-tw": "%s怎麼打", ja: "%sの入力方法", ko: "%s 입력 방법", th: "วิธีพิมพ์%s"},
    compat: {en: "Compatibility", "zh-tw": "相容性", ja: "対応環境", ko: "호환성", th: "ความเข้ากันได้"},
    faq: {en: "FAQ", "zh-tw": "常見問題", ja: "よくある質問", ko: "자주 묻는 질문", th: "คำถามที่พบบ่อย"},
    related: {en: "Related Symbols", "zh-tw": "相關符號", ja: "関連する記号", ko: "관련 기호", th: "สัญลักษณ์ที่เกี่ยวข้อง"},
    sort: {en: "Sort", "zh-tw": "排序", ja: "並べ替え", ko: "정렬", th: "เรียง"},
    byStyle: {en: "By style", "zh-tw": "依樣式", ja: "種類順", ko: "스타일순", th: "ตามรูปแบบ"},
    byCode: {en: "By Unicode", "zh-tw": "依 Unicode", ja: "Unicode 順", ko: "유니코드순", th: "ตาม Unicode"},
    byName: {en: "By name", "zh-tw": "依名稱", ja: "名前順", ko: "이름순", th: "ตามชื่อ"},
    find: {en: "Find a symbol (name, code or symbol)", "zh-tw": "找符號 ( 名稱、碼位或符號 )", ja: "記号を探す ( 名前・コード・記号 )", ko: "기호 찾기 ( 이름, 코드, 기호 )", th: "ค้นหาสัญลักษณ์ ( ชื่อ รหัส หรือสัญลักษณ์ )"},
    noFind: {en: "No matching symbol.", "zh-tw": "沒有符合的符號.", ja: "該当する記号がありません.", ko: "일치하는 기호가 없습니다.", th: "ไม่พบสัญลักษณ์"},
    top: {en: "Back to top", "zh-tw": "回到上面", ja: "ページの先頭へ", ko: "맨 위로", th: "กลับขึ้นบน"},
    list: {en: "All categories", "zh-tw": "回到分類列表", ja: "カテゴリ一覧へ", ko: "분류 목록", th: "หมวดหมู่ทั้งหมด"},
    about: {en: "About these symbols", "zh-tw": "說明", ja: "説明", ko: "설명", th: "คำอธิบาย"},
    group: {en: "Group", "zh-tw": "分組", ja: "グループ", ko: "그룹", th: "จัดกลุ่ม"},
    remove: {en: "Remove", "zh-tw": "移除", ja: "削除", ko: "삭제", th: "ลบ"}
  };
  // 看不見 ( 或只是空白 ) 的字元: 顯示時加底色與標籤, 才看得出寬度
  var inv = /^[\s\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u2800\u3000\u3164\uFEFF\uFFA0]+$/;
  var hex = function(c) { return Array.from(c).map(function(x) { var h = x.codePointAt(0).toString(16).toUpperCase(); return "U+" + ("0000" + h).slice(-Math.max(4, h.length)); }).join(" "); };
  // items 正規化為 [{c, n, tags, label, inv, cp}]
  var items = function(g) {
    var src = g.items == null ? [] : Array.isArray(g.items) ? g.items : [g.items], ret = [];
    src.forEach(function(it) {
      if (typeof it == "string" || typeof it == "number") {
        String(it).split(/\s+/).filter(function(c) { return c; }).forEach(function(c) { ret.push({c: c}); });
      } else if (it && it.c != null) { ret.push(Object.assign({}, it, {c: String(it.c)})); }
    });
    return ret.map(function(it) {
      it.inv = inv.test(it.c);
      it.cp = hex(it.c);
      return it;
    });
  };
  // 頁面要畫的區塊: 一般頁面是一個沒有標題的區塊, 總表 ( from ) 是每頁一個
  var blocks = function() {
    if (!page.from) return [{key: "", groups: page.groups || []}];
    return page.from.map(function(k) {
      var p = (locals.pages || []).filter(function(x) { return x.key == k; })[0];
      // 總表只列各頁自己整理的 groups, 不含 Unicode 補充資料 ( key 以 u- 開頭 ), 頁面才不會太大
      return p && {key: p.key, name: p.name, desc: p.desc, href: lurl("/" + section + "/" + p.key + "/"), groups: (p.groups || []).filter(function(g) { return !/^u-/.test(g.key || ""); })};
    }).filter(function(b) { return b; });
  };
  // 文字段落: 空行分段
  var paras = function(o) { return t(o).split(/\n\s*\n/).map(function(s) { return s.trim(); }).filter(function(s) { return s; }); };
  var strip = function(s) { return String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); };
  // 短的才列碼位 ( 多行 / 很長的內容, 例: 顏文字、整串字元, 碼位一長串沒有用, 也會撐爆 tooltip ). 同 symbols/index.ls 的 brief
  var brief = function(it) { return /\n/.test(it.c) || Array.from(it.c).length > 8 ? "" : it.cp; };
  // tooltip: 名稱 · 碼位 ( 長內容只有名稱 )
  var tip = function(it, n) { var u = brief(it); return [n, u].filter(function(x) { return x; }).join(" · ") || null; };
  return {ui: function(k) { return t(ui[k]); }, items: items, blocks: blocks, paras: paras, strip: strip, hex: hex, brief: brief, tip: tip};
})();

};
pug_mixins["symHero"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["symInit"]();
var S = locals.__sym
var promo = page.promo && (pages || []).filter(function(p) { return p.key == page.promo; })[0];
var split = page.hero_img || promo;
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["text-center","mt-effect-hero","mt-prompt-hero","mt-sym-hero","mt-cbad-mini",[split ? "is-split" : null, promo ? "has-promo" : null]], [false,false,false,false,false,true]), false, true)+" id=\"landing\"") + "\u003E";
if (!split) {
pug_html = pug_html + "\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E";
}
if (page.hero_img) {
pug_html = pug_html + "\u003Cdiv class=\"mt-sym-hero-img\" aria-hidden=\"true\"\u003E\u003Cimg" + (pug_attr("src", "/assets/" + section + "/" + page.key + "-hero-" + lng + ".webp", true, true)+" alt=\"\" width=\"960\" height=\"720\" fetchpriority=\"high\"") + "\u003E\u003C\u002Fdiv\u003E";
}
if (promo) {
var ph = t(promo.h1 || promo.name), pi = ph.indexOf(": ")
pug_html = pug_html + "\u003Ca" + (" class=\"mt-sym-promo\""+pug_attr("href", lurl("/symbols/" + promo.key + "/"), true, true)) + "\u003E\u003Cspan class=\"mt-sym-promo-img\"\u003E\u003Cimg" + (pug_attr("src", "/assets/symbols/" + promo.key + "-hero-" + lng + ".webp", true, true)+" alt=\"\" width=\"960\" height=\"720\" loading=\"lazy\"") + "\u003E\u003Cspan class=\"mt-sym-promo-new\"\u003ENEW\u003C\u002Fspan\u003E\u003C\u002Fspan\u003E\u003Cspan class=\"mt-sym-promo-t\"\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = pi > 0 ? ph.slice(0, pi) : ph) ? "" : pug_interp)) + "\u003C\u002Fb\u003E";
if (pi > 0) {
pug_html = pug_html + "\u003Csmall\u003E" + (pug_escape(null == (pug_interp = ph.slice(pi + 2)) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E";
}
pug_html = pug_html + "\u003C\u002Fspan\u003E\u003Cspan class=\"mt-sym-promo-go\"\u003E\u003Ci class=\"fa fa-arrow-right\"\u003E\u003C\u002Fi\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\u003Cdiv class=\"inner\"\u003E";
if (locals.symUp) {
pug_html = pug_html + "\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", locals.symUp.href, true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = locals.symUp.name) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E";
}
else
if (page.key != "index") {
pug_html = pug_html + "\u003Cdiv class=\"subtitle\"\u003E\u003Ca" + (pug_attr("href", lurl("/" + section + "/"), true, true)) + "\u003E\u003Ci class=\"fa fa-th-large\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = S.ui("section")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fdiv\u003E";
}
var h1t = t(page.h1 || page.name), h1i = h1t.indexOf(": ")
if (h1i > 0) {
pug_html = pug_html + "\u003Ch1\u003E" + (pug_escape(null == (pug_interp = h1t.slice(0, h1i)) ? "" : pug_interp)) + "\u003Cspan class=\"mt-h1-colon\"\u003E:\u003C\u002Fspan\u003E \u003Cspan class=\"mt-h1-sub\"\u003E" + (pug_escape(null == (pug_interp = h1t.slice(h1i + 2)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fh1\u003E";
}
else {
pug_html = pug_html + "\u003Ch1\u003E" + (pug_escape(null == (pug_interp = h1t) ? "" : pug_interp)) + "\u003C\u002Fh1\u003E";
}
pug_html = pug_html + "\u003Cdiv class=\"mt-effect-desc\"\u003E" + (pug_escape(null == (pug_interp = t(page.desc)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
if (block) {
block && block();
}
if (split) {
pug_html = pug_html + "\u003Cdiv class=\"cbad\"\u003E\u003Cscript" + (" id=\"_carbonads_js\""+pug_attr("async", true, true, true)+" type=\"text\u002Fjavascript\" src=\"\u002F\u002Fcdn.carbonads.com\u002Fcarbon.js?serve=CK7I453J&amp;placement=maketextio\"") + "\u003E\u003C\u002Fscript\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["symBar"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["symInit"]();
var S = locals.__sym, bs = S.blocks()
var links = page.from ? bs.map(function(b) { return {id: "p-" + b.key, name: t(b.name)}; }) : (bs[0].groups || []).filter(function(g) { return g.key && g.name; }).map(function(g) { return {id: "g-" + g.key, name: t(g.name), icon: g.icon, sec: g.sec}; })
if (page.secs) {
  var secName = {}, last = null;
  page.secs.forEach(function(s) { secName[s.key] = t(s.name); });
  links = links.reduce(function(a, l) { if (l.sec && l.sec != last && secName[l.sec]) a.push({head: secName[l.sec]}); last = l.sec; a.push(l); return a; }, []);
}
pug_html = pug_html + "\u003Cdiv class=\"mt-sym-bar\"\u003E\u003Cdiv" + (" class=\"mt-sym-ctrl\""+pug_attr("hidden", true, true, true)+pug_attr("data-none", S.ui("noFind"), true, true)) + "\u003E\u003Cinput" + (" class=\"form-control form-control-sm mt-sym-find\""+" type=\"search\""+pug_attr("placeholder", S.ui("find"), true, true)+pug_attr("aria-label", S.ui("find"), true, true)+" autocomplete=\"off\"") + "\u003E\u003Cdiv" + (" class=\"btn-group btn-group-sm\""+" role=\"group\""+pug_attr("aria-label", S.ui("sort"), true, true)) + "\u003E\u003Cbutton class=\"btn btn-outline-dark active\" type=\"button\" data-sort=\"style\" aria-pressed=\"true\"\u003E" + (pug_escape(null == (pug_interp = S.ui("byStyle")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-outline-dark\" type=\"button\" data-sort=\"code\" aria-pressed=\"false\"\u003E" + (pug_escape(null == (pug_interp = S.ui("byCode")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-outline-dark\" type=\"button\" data-sort=\"name\" aria-pressed=\"false\"\u003E" + (pug_escape(null == (pug_interp = S.ui("byName")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cbutton class=\"mt-sym-ctrl-g\" type=\"button\" role=\"switch\" aria-checked=\"true\"\u003E\u003Cspan class=\"switch on\"\u003E\u003C\u002Fspan\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = S.ui("group")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
if (block) {
block && block();
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
if (links.length >= 3) {
pug_html = pug_html + "\u003Cnav" + (" class=\"mt-sym-spy\""+pug_attr("aria-label", S.ui("groups"), true, true)) + "\u003E\u003Ca" + (" class=\"mt-sym-spy-x\""+pug_attr("href", lurl("/" + section + "/"), true, true)) + "\u003E&larr; " + (pug_escape(null == (pug_interp = S.ui("list")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Ca class=\"mt-sym-spy-x\" href=\"#landing\"\u003E&uarr; " + (pug_escape(null == (pug_interp = S.ui("top")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
// iterate links
;(function(){
  var $$obj = links;
  if ('number' == typeof $$obj.length) {
      for (var pug_index0 = 0, $$l = $$obj.length; pug_index0 < $$l; pug_index0++) {
        var l = $$obj[pug_index0];
if (l.head) {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-spy-h\"\u003E" + (pug_escape(null == (pug_interp = l.head) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
else {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", "#" + l.id, true, true)) + "\u003E";
if (l.icon) {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-spy-i\" aria-hidden=\"true\"\u003E" + (pug_escape(null == (pug_interp = l.icon) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + (pug_escape(null == (pug_interp = l.name) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
      }
  } else {
    var $$l = 0;
    for (var pug_index0 in $$obj) {
      $$l++;
      var l = $$obj[pug_index0];
if (l.head) {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-spy-h\"\u003E" + (pug_escape(null == (pug_interp = l.head) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
else {
pug_html = pug_html + "\u003Ca" + (pug_attr("href", "#" + l.id, true, true)) + "\u003E";
if (l.icon) {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-spy-i\" aria-hidden=\"true\"\u003E" + (pug_escape(null == (pug_interp = l.icon) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + (pug_escape(null == (pug_interp = l.name) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
}
    }
  }
}).call(this);

pug_html = pug_html + "\u003Ca class=\"mt-sym-spy-x\" href=\"#sym-about\"\u003E&darr; " + (pug_escape(null == (pug_interp = S.ui("about")) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003C\u002Fnav\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
pug_mixins["symRecent"]();
};
pug_mixins["symRecent"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["symInit"]();
var S = locals.__sym
pug_html = pug_html + "\u003Cdiv" + (" class=\"mt-sym-recent is-empty\""+pug_attr("data-copied", S.ui("copied"), true, true)+pug_attr("data-failed", S.ui("failed"), true, true)+pug_attr("data-remove", S.ui("remove"), true, true)) + "\u003E\u003Cb class=\"mt-sym-recent-t\"\u003E" + (pug_escape(null == (pug_interp = S.ui("recent")) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cdiv class=\"mt-sym-recent-list\"\u003E\u003C\u002Fdiv\u003E\u003Cspan class=\"mt-sym-recent-empty\"\u003E" + (pug_escape(null == (pug_interp = S.ui("empty")) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cbutton class=\"btn btn-sm btn-link mt-sym-clear mt-sym-all\" type=\"button\"\u003E" + (pug_escape(null == (pug_interp = S.ui("all")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"btn btn-sm btn-link mt-sym-clear mt-sym-reset\" type=\"button\"\u003E" + (pug_escape(null == (pug_interp = S.ui("clear")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E";
};
pug_mixins["symGroup"] = pug_interp = function(g, level, prefix){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["symInit"]();
var S = locals.__sym, list = S.items(g), lv = level || 2
pug_html = pug_html + "\u003Csection" + (" class=\"mt-sym-group\""+pug_attr("id", g.key ? "g-" + (prefix || "") + g.key : null, true, true)) + "\u003E";
if (g.name) {
pug_html = pug_html + "\u003C" + ("h" + lv) + " class=\"mt-sym-gname\"\u003E" + (pug_escape(null == (pug_interp = t(g.name)) ? "" : pug_interp)) + "\u003C\u002F" + ("h" + lv) + "\u003E";
}
if (g.desc) {
pug_html = pug_html + "\u003Cp class=\"mt-sym-gdesc\"\u003E" + (null == (pug_interp = t(g.desc)) ? "" : pug_interp) + "\u003C\u002Fp\u003E";
}
pug_html = pug_html + "\u003Cdiv class=\"mt-sym-grid mt-sym-list\"\u003E";
// iterate list
;(function(){
  var $$obj = list;
  if ('number' == typeof $$obj.length) {
      for (var pug_index1 = 0, $$l = $$obj.length; pug_index1 < $$l; pug_index1++) {
        var it = $$obj[pug_index1];
var n = t(it.n), len = Array.from(it.c).length
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes(["mt-sym",[it.inv ? "is-inv" : null, !it.inv && len >= 5 ? "is-w2" : null, !it.inv && len >= 10 ? "is-sm" : null]], [false,true]), false, true)+" type=\"button\""+pug_attr("data-c", it.c, true, true)+pug_attr("data-n", n, true, true)+pug_attr("data-u", it.c.codePointAt(0), true, true)+pug_attr("title", S.tip(it, n), true, true)) + "\u003E";
if (it.inv) {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-c\"\u003E\u003Cspan class=\"mt-sym-w\"\u003E" + (pug_escape(null == (pug_interp = it.c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fspan\u003E";
}
else {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-c\"\u003E" + (pug_escape(null == (pug_interp = it.label || it.c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003Cspan class=\"mt-sym-n\"\u003E" + (pug_escape(null == (pug_interp = n || (it.inv && it.label) || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan class=\"mt-sym-u\"\u003E" + (pug_escape(null == (pug_interp = S.brief(it)) ? "" : pug_interp)) + (pug_escape(null == (pug_interp = it.inv && it.label && n ? " · " + it.label : "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index1 in $$obj) {
      $$l++;
      var it = $$obj[pug_index1];
var n = t(it.n), len = Array.from(it.c).length
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes(["mt-sym",[it.inv ? "is-inv" : null, !it.inv && len >= 5 ? "is-w2" : null, !it.inv && len >= 10 ? "is-sm" : null]], [false,true]), false, true)+" type=\"button\""+pug_attr("data-c", it.c, true, true)+pug_attr("data-n", n, true, true)+pug_attr("data-u", it.c.codePointAt(0), true, true)+pug_attr("title", S.tip(it, n), true, true)) + "\u003E";
if (it.inv) {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-c\"\u003E\u003Cspan class=\"mt-sym-w\"\u003E" + (pug_escape(null == (pug_interp = it.c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fspan\u003E";
}
else {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-c\"\u003E" + (pug_escape(null == (pug_interp = it.label || it.c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003Cspan class=\"mt-sym-n\"\u003E" + (pug_escape(null == (pug_interp = n || (it.inv && it.label) || "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan class=\"mt-sym-u\"\u003E" + (pug_escape(null == (pug_interp = S.brief(it)) ? "" : pug_interp)) + (pug_escape(null == (pug_interp = it.inv && it.label && n ? " · " + it.label : "") ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fsection\u003E";
};
pug_mixins["symGroups"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["symInit"]();
var S = locals.__sym
pug_html = pug_html + "\u003Cdiv class=\"mt-sym-groups\"\u003E";
// iterate S.blocks()
;(function(){
  var $$obj = S.blocks();
  if ('number' == typeof $$obj.length) {
      for (var pug_index2 = 0, $$l = $$obj.length; pug_index2 < $$l; pug_index2++) {
        var b = $$obj[pug_index2];
if (b.key) {
pug_html = pug_html + "\u003Cdiv" + (" class=\"mt-sym-block\""+pug_attr("id", "p-" + b.key, true, true)) + "\u003E\u003Ch2 class=\"mt-sym-bname\"\u003E\u003Ca" + (pug_attr("href", b.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(b.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Ca" + (" class=\"mt-sym-more\""+pug_attr("href", b.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = S.ui("more")) ? "" : pug_interp)) + " &rarr;\u003C\u002Fa\u003E\u003C\u002Fh2\u003E";
// iterate b.groups
;(function(){
  var $$obj = b.groups;
  if ('number' == typeof $$obj.length) {
      for (var pug_index3 = 0, $$l = $$obj.length; pug_index3 < $$l; pug_index3++) {
        var g = $$obj[pug_index3];
pug_mixins["symGroup"](g, 3, b.key + "-");
      }
  } else {
    var $$l = 0;
    for (var pug_index3 in $$obj) {
      $$l++;
      var g = $$obj[pug_index3];
pug_mixins["symGroup"](g, 3, b.key + "-");
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
}
else {
// iterate b.groups
;(function(){
  var $$obj = b.groups;
  if ('number' == typeof $$obj.length) {
      for (var pug_index4 = 0, $$l = $$obj.length; pug_index4 < $$l; pug_index4++) {
        var g = $$obj[pug_index4];
pug_mixins["symGroup"](g, 2);
      }
  } else {
    var $$l = 0;
    for (var pug_index4 in $$obj) {
      $$l++;
      var g = $$obj[pug_index4];
pug_mixins["symGroup"](g, 2);
    }
  }
}).call(this);

}
      }
  } else {
    var $$l = 0;
    for (var pug_index2 in $$obj) {
      $$l++;
      var b = $$obj[pug_index2];
if (b.key) {
pug_html = pug_html + "\u003Cdiv" + (" class=\"mt-sym-block\""+pug_attr("id", "p-" + b.key, true, true)) + "\u003E\u003Ch2 class=\"mt-sym-bname\"\u003E\u003Ca" + (pug_attr("href", b.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(b.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Ca" + (" class=\"mt-sym-more\""+pug_attr("href", b.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = S.ui("more")) ? "" : pug_interp)) + " &rarr;\u003C\u002Fa\u003E\u003C\u002Fh2\u003E";
// iterate b.groups
;(function(){
  var $$obj = b.groups;
  if ('number' == typeof $$obj.length) {
      for (var pug_index5 = 0, $$l = $$obj.length; pug_index5 < $$l; pug_index5++) {
        var g = $$obj[pug_index5];
pug_mixins["symGroup"](g, 3, b.key + "-");
      }
  } else {
    var $$l = 0;
    for (var pug_index5 in $$obj) {
      $$l++;
      var g = $$obj[pug_index5];
pug_mixins["symGroup"](g, 3, b.key + "-");
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
}
else {
// iterate b.groups
;(function(){
  var $$obj = b.groups;
  if ('number' == typeof $$obj.length) {
      for (var pug_index6 = 0, $$l = $$obj.length; pug_index6 < $$l; pug_index6++) {
        var g = $$obj[pug_index6];
pug_mixins["symGroup"](g, 2);
      }
  } else {
    var $$l = 0;
    for (var pug_index6 in $$obj) {
      $$l++;
      var g = $$obj[pug_index6];
pug_mixins["symGroup"](g, 2);
    }
  }
}).call(this);

}
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
};
pug_mixins["symPara"] = pug_interp = function(x){
var block = (this && this.block), attributes = (this && this.attributes) || {};
if (/^<(pre|ul|ol|table|div)[\s>]/.test(x)) {
pug_html = pug_html + (null == (pug_interp = x) ? "" : pug_interp);
}
else {
pug_html = pug_html + "\u003Cp\u003E" + (null == (pug_interp = x) ? "" : pug_interp) + "\u003C\u002Fp\u003E";
}
};
pug_mixins["symSeo"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["symInit"]();
var S = locals.__sym
pug_html = pug_html + "\u003Cdiv class=\"mt-sym-seo\" id=\"sym-about\"\u003E";
// iterate (page.about || [])
;(function(){
  var $$obj = (page.about || []);
  if ('number' == typeof $$obj.length) {
      for (var pug_index7 = 0, $$l = $$obj.length; pug_index7 < $$l; pug_index7++) {
        var s = $$obj[pug_index7];
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t(s.h)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate S.paras(s.p)
;(function(){
  var $$obj = S.paras(s.p);
  if ('number' == typeof $$obj.length) {
      for (var pug_index8 = 0, $$l = $$obj.length; pug_index8 < $$l; pug_index8++) {
        var x = $$obj[pug_index8];
pug_mixins["symPara"](x);
      }
  } else {
    var $$l = 0;
    for (var pug_index8 in $$obj) {
      $$l++;
      var x = $$obj[pug_index8];
pug_mixins["symPara"](x);
    }
  }
}).call(this);

      }
  } else {
    var $$l = 0;
    for (var pug_index7 in $$obj) {
      $$l++;
      var s = $$obj[pug_index7];
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = t(s.h)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate S.paras(s.p)
;(function(){
  var $$obj = S.paras(s.p);
  if ('number' == typeof $$obj.length) {
      for (var pug_index9 = 0, $$l = $$obj.length; pug_index9 < $$l; pug_index9++) {
        var x = $$obj[pug_index9];
pug_mixins["symPara"](x);
      }
  } else {
    var $$l = 0;
    for (var pug_index9 in $$obj) {
      $$l++;
      var x = $$obj[pug_index9];
pug_mixins["symPara"](x);
    }
  }
}).call(this);

    }
  }
}).call(this);

if (page.howto) {
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = S.ui("howto").replace("%s", t(page.name))) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate page.howto
;(function(){
  var $$obj = page.howto;
  if ('number' == typeof $$obj.length) {
      for (var pug_index10 = 0, $$l = $$obj.length; pug_index10 < $$l; pug_index10++) {
        var s = $$obj[pug_index10];
if (s.h) {
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = t(s.h)) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E";
}
// iterate S.paras(s.p)
;(function(){
  var $$obj = S.paras(s.p);
  if ('number' == typeof $$obj.length) {
      for (var pug_index11 = 0, $$l = $$obj.length; pug_index11 < $$l; pug_index11++) {
        var x = $$obj[pug_index11];
pug_mixins["symPara"](x);
      }
  } else {
    var $$l = 0;
    for (var pug_index11 in $$obj) {
      $$l++;
      var x = $$obj[pug_index11];
pug_mixins["symPara"](x);
    }
  }
}).call(this);

      }
  } else {
    var $$l = 0;
    for (var pug_index10 in $$obj) {
      $$l++;
      var s = $$obj[pug_index10];
if (s.h) {
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = t(s.h)) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E";
}
// iterate S.paras(s.p)
;(function(){
  var $$obj = S.paras(s.p);
  if ('number' == typeof $$obj.length) {
      for (var pug_index12 = 0, $$l = $$obj.length; pug_index12 < $$l; pug_index12++) {
        var x = $$obj[pug_index12];
pug_mixins["symPara"](x);
      }
  } else {
    var $$l = 0;
    for (var pug_index12 in $$obj) {
      $$l++;
      var x = $$obj[pug_index12];
pug_mixins["symPara"](x);
    }
  }
}).call(this);

    }
  }
}).call(this);

}
if (page.compat) {
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = S.ui("compat")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate S.paras(page.compat)
;(function(){
  var $$obj = S.paras(page.compat);
  if ('number' == typeof $$obj.length) {
      for (var pug_index13 = 0, $$l = $$obj.length; pug_index13 < $$l; pug_index13++) {
        var x = $$obj[pug_index13];
pug_mixins["symPara"](x);
      }
  } else {
    var $$l = 0;
    for (var pug_index13 in $$obj) {
      $$l++;
      var x = $$obj[pug_index13];
pug_mixins["symPara"](x);
    }
  }
}).call(this);

}
if (page.faq) {
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = S.ui("faq")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E";
// iterate page.faq
;(function(){
  var $$obj = page.faq;
  if ('number' == typeof $$obj.length) {
      for (var pug_index14 = 0, $$l = $$obj.length; pug_index14 < $$l; pug_index14++) {
        var f = $$obj[pug_index14];
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = t(f.q)) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E";
// iterate S.paras(f.a)
;(function(){
  var $$obj = S.paras(f.a);
  if ('number' == typeof $$obj.length) {
      for (var pug_index15 = 0, $$l = $$obj.length; pug_index15 < $$l; pug_index15++) {
        var x = $$obj[pug_index15];
pug_mixins["symPara"](x);
      }
  } else {
    var $$l = 0;
    for (var pug_index15 in $$obj) {
      $$l++;
      var x = $$obj[pug_index15];
pug_mixins["symPara"](x);
    }
  }
}).call(this);

      }
  } else {
    var $$l = 0;
    for (var pug_index14 in $$obj) {
      $$l++;
      var f = $$obj[pug_index14];
pug_html = pug_html + "\u003Ch3\u003E" + (pug_escape(null == (pug_interp = t(f.q)) ? "" : pug_interp)) + "\u003C\u002Fh3\u003E";
// iterate S.paras(f.a)
;(function(){
  var $$obj = S.paras(f.a);
  if ('number' == typeof $$obj.length) {
      for (var pug_index16 = 0, $$l = $$obj.length; pug_index16 < $$l; pug_index16++) {
        var x = $$obj[pug_index16];
pug_mixins["symPara"](x);
      }
  } else {
    var $$l = 0;
    for (var pug_index16 in $$obj) {
      $$l++;
      var x = $$obj[pug_index16];
pug_mixins["symPara"](x);
    }
  }
}).call(this);

    }
  }
}).call(this);

pug_html = pug_html + "\u003Cscript type=\"application\u002Fld+json\"\u003E" + (null == (pug_interp = JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", mainEntity: page.faq.map(function(f) { return {"@type": "Question", name: S.strip(t(f.q)), acceptedAnswer: {"@type": "Answer", text: S.strip(t(f.a))}}; })}).replace(/</g, "\\u003c")) ? "" : pug_interp) + "\u003C\u002Fscript\u003E";
}
if (page.related) {
var rel = page.related.map(function(k) { return (locals.pages || []).filter(function(p) { return p.key == k; })[0]; }).filter(function(p) { return p && (lng == "en" || (p.langs || []).indexOf(lng) >= 0); })
if (rel.length) {
pug_html = pug_html + "\u003Ch2\u003E" + (pug_escape(null == (pug_interp = S.ui("related")) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"sep\"\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-sym-cards mt-sym-related\"\u003E";
// iterate rel
;(function(){
  var $$obj = rel;
  if ('number' == typeof $$obj.length) {
      for (var pug_index17 = 0, $$l = $$obj.length; pug_index17 < $$l; pug_index17++) {
        var p = $$obj[pug_index17];
pug_mixins["symCard"](p);
      }
  } else {
    var $$l = 0;
    for (var pug_index17 in $$obj) {
      $$l++;
      var p = $$obj[pug_index17];
pug_mixins["symCard"](p);
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
}
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E";
};
pug_mixins["symCard"] = pug_interp = function(p, attrs){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Ca" + (pug_attrs(pug_merge([{"class": pug_classes(["mt-sym-card",p.cat ? "is-" + p.cat : null], [false,true]),"href": pug_escape(lurl("/" + section + "/" + p.key + "/"))},attrs || {}]), true)) + "\u003E\u003Cspan" + (" class=\"mt-sym-card-img\""+pug_attr("data-nosnippet", true, true, true)) + "\u003E\u003Cimg" + (pug_attr("src", "/assets/symbols/thumb/" + p.key + ".webp", true, true)+" width=\"360\" height=\"200\" alt=\"\" loading=\"lazy\" decoding=\"async\"") + "\u003E\u003Cb class=\"mt-sym-card-w\"\u003E" + (pug_escape(null == (pug_interp = t(p.word || p.name)) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003C\u002Fspan\u003E\u003Cspan" + (" class=\"mt-sym-card-n\""+pug_attr("data-nosnippet", true, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(p.name)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003Cspan" + (" class=\"mt-sym-card-d\""+pug_attr("data-nosnippet", true, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(p.desc)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
};






















































pug_mixins["symScript"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["script"]("/js/symbols/index.js");
};
pug_mixins["s2Init"] = pug_interp = function(){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["symInit"]();
if (!locals.__s2) locals.__s2 = (function() {
  var items = function(g) {
    var src = g.items == null ? [] : Array.isArray(g.items) ? g.items : [g.items], ret = [];
    src.forEach(function(it) {
      if (typeof it == "string" || typeof it == "number") {
        var s = String(it);
        // 多行模板 ( tpl ) 的字串元素是一整段; 其它情況一行一個
        if (g.layout == "tpl" && Array.isArray(g.items)) ret.push({c: s.replace(/\s+$/, "")});
        // 有換行: 一行一個 ( 可含空白 ); 沒有換行: 同 S1, 以空白分隔
        else s.split(/\n/.test(s) ? /\n/ : /\s+/).map(function(x) { return x.trim(); }).filter(function(x) { return x; }).forEach(function(c) { ret.push({c: c}); });
      } else if (it && it.c != null) {
        // c 也可以是多語物件 ( 模板裡的範例文字 )
        var c = typeof it.c == "object" ? t(it.c) : String(it.c);
        ret.push(Object.assign({}, it, {c: g.layout == "tpl" ? c.replace(/\s+$/, "") : c.trim()}));
      }
    });
    return ret;
  };
  return {items: items};
})();

};
pug_mixins["s2Group"] = pug_interp = function(g, level){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["s2Init"]();
var X = locals.__s2, lv = level || 2
if (["km", "lines", "tpl"].indexOf(g.layout) < 0) {
pug_mixins["symGroup"](g, lv);
}
else {
pug_html = pug_html + "\u003Csection" + (" class=\"mt-sym-group\""+pug_attr("id", g.key ? "g-" + g.key : null, true, true)) + "\u003E";
if (g.name) {
pug_html = pug_html + "\u003C" + ("h" + lv) + " class=\"mt-sym-gname\"\u003E" + (pug_escape(null == (pug_interp = t(g.name)) ? "" : pug_interp)) + "\u003C\u002F" + ("h" + lv) + "\u003E";
}
if (g.desc) {
pug_html = pug_html + "\u003Cp class=\"mt-sym-gdesc\"\u003E" + (null == (pug_interp = t(g.desc)) ? "" : pug_interp) + "\u003C\u002Fp\u003E";
}
pug_html = pug_html + "\u003Cdiv" + (pug_attr("class", pug_classes(["mt-s2-grid","mt-s2-" + g.layout], [false,true]), false, true)) + "\u003E";
// iterate X.items(g)
;(function(){
  var $$obj = X.items(g);
  if ('number' == typeof $$obj.length) {
      for (var pug_index22 = 0, $$l = $$obj.length; pug_index22 < $$l; pug_index22++) {
        var it = $$obj[pug_index22];
var n = t(it.n) || ""
pug_html = pug_html + "\u003Cbutton" + (" class=\"mt-sym\""+" type=\"button\""+pug_attr("data-c", it.c, true, true)+pug_attr("data-n", n, true, true)+pug_attr("title", g.layout == "km" ? null : n || null, true, true)) + "\u003E\u003Cspan class=\"mt-s2-c\"\u003E" + (pug_escape(null == (pug_interp = it.c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
if (n && g.layout != "km") {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-n\"\u003E" + (pug_escape(null == (pug_interp = n) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003C\u002Fbutton\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index22 in $$obj) {
      $$l++;
      var it = $$obj[pug_index22];
var n = t(it.n) || ""
pug_html = pug_html + "\u003Cbutton" + (" class=\"mt-sym\""+" type=\"button\""+pug_attr("data-c", it.c, true, true)+pug_attr("data-n", n, true, true)+pug_attr("title", g.layout == "km" ? null : n || null, true, true)) + "\u003E\u003Cspan class=\"mt-s2-c\"\u003E" + (pug_escape(null == (pug_interp = it.c) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
if (n && g.layout != "km") {
pug_html = pug_html + "\u003Cspan class=\"mt-sym-n\"\u003E" + (pug_escape(null == (pug_interp = n) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
}
pug_html = pug_html + "\u003C\u002Fbutton\u003E";
    }
  }
}).call(this);

if (g.more) {
pug_html = pug_html + "\u003Ca" + (" class=\"mt-s2-more\""+pug_attr("href", g.more.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = g.more.text) ? "" : pug_interp)) + " \u003Ci class=\"fa fa-angle-right\"\u003E\u003C\u002Fi\u003E\u003C\u002Fa\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fsection\u003E";
}
};
pug_mixins["s2Groups"] = pug_interp = function(list){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_mixins["s2Init"]();
pug_html = pug_html + "\u003Cdiv class=\"mt-sym-groups\"\u003E";
// iterate (list || page.groups || [])
;(function(){
  var $$obj = (list || page.groups || []);
  if ('number' == typeof $$obj.length) {
      for (var pug_index23 = 0, $$l = $$obj.length; pug_index23 < $$l; pug_index23++) {
        var g = $$obj[pug_index23];
pug_mixins["s2Group"](g, 2);
      }
  } else {
    var $$l = 0;
    for (var pug_index23 in $$obj) {
      $$l++;
      var g = $$obj[pug_index23];
pug_mixins["s2Group"](g, 2);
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
      for (var pug_index28 = 0, $$l = $$obj.length; pug_index28 < $$l; pug_index28++) {
        var o = $$obj[pug_index28];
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
    for (var pug_index28 in $$obj) {
      $$l++;
      var o = $$obj[pug_index28];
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
      for (var pug_index29 = 0, $$l = $$obj.length; pug_index29 < $$l; pug_index29++) {
        var o = $$obj[pug_index29];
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
    for (var pug_index29 in $$obj) {
      $$l++;
      var o = $$obj[pug_index29];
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
var pageUrl = url
pug_html = pug_html + "\u003Chead prefix=\"og: http:\u002F\u002Fogp.me\u002Fns#\"\u003E";
if (!debug) {
var gaIds = ["G-9220DQ9M90"]
pug_html = pug_html + "\u003Cscript" + (pug_attr("async", true, true, true)+pug_attr("src", "https://www.googletagmanager.com/gtag/js?id=" + gaIds[0], true, true)) + "\u003E\u003C\u002Fscript\u003E\u003Cscript\u003Ewindow.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\u003C\u002Fscript\u003E";
// iterate gaIds
;(function(){
  var $$obj = gaIds;
  if ('number' == typeof $$obj.length) {
      for (var pug_index30 = 0, $$l = $$obj.length; pug_index30 < $$l; pug_index30++) {
        var id = $$obj[pug_index30];
pug_html = pug_html + "\u003Cscript\u003Egtag('config', '" + (pug_escape(null == (pug_interp = id) ? "" : pug_interp)) + "');\u003C\u002Fscript\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index30 in $$obj) {
      $$l++;
      var id = $$obj[pug_index30];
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
      for (var pug_index31 = 0, $$l = $$obj.length; pug_index31 < $$l; pug_index31++) {
        var a = $$obj[pug_index31];
pug_html = pug_html + "\u003Clink" + (" rel=\"alternate\""+pug_attr("hreflang", lngTag[a.lng], true, true)+pug_attr("href", a.href, true, true)) + "\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index31 in $$obj) {
      $$l++;
      var a = $$obj[pug_index31];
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
      for (var pug_index32 = 0, $$l = $$obj.length; pug_index32 < $$l; pug_index32++) {
        var n = $$obj[pug_index32];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index33 = 0, $$l = $$obj.length; pug_index33 < $$l; pug_index33++) {
        var i = $$obj[pug_index33];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index33 in $$obj) {
      $$l++;
      var i = $$obj[pug_index33];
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
    for (var pug_index32 in $$obj) {
      $$l++;
      var n = $$obj[pug_index32];
if (n.items) {
var navHref = function(i) { return i.lang ? lurl(i.href) : i.href; };
var navHit = function(i) { return [i.href].concat(i.also || []).map(function(u) { return i.lang ? lurl(u) : u; }).filter(navActive).sort(function(a, b) { return b.length - a.length; })[0]; };
var navOn = n.items.filter(navHit).sort(function(a, b) { return navHit(b).length - navHit(a).length; })[0];
pug_html = pug_html + "\u003Cdiv class=\"dropdown mt-nav-group\"\u003E\u003Ca" + (pug_attr("class", pug_classes(["dropdown-toggle",navOn ? "active" : ""], [false,true]), false, true)+" href=\"#\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\"") + "\u003E" + (pug_escape(null == (pug_interp = t(n.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E\u003Cdiv class=\"dropdown-menu\"\u003E";
// iterate n.items
;(function(){
  var $$obj = n.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index34 = 0, $$l = $$obj.length; pug_index34 < $$l; pug_index34++) {
        var i = $$obj[pug_index34];
pug_html = pug_html + "\u003Ca" + (pug_attr("class", pug_classes(["dropdown-item",i == navOn ? "active" : ""], [false,true]), false, true)+pug_attr("href", navHref(i), true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index34 in $$obj) {
      $$l++;
      var i = $$obj[pug_index34];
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
      for (var pug_index35 = 0, $$l = $$obj.length; pug_index35 < $$l; pug_index35++) {
        var l = $$obj[pug_index35];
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
    for (var pug_index35 in $$obj) {
      $$l++;
      var l = $$obj[pug_index35];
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
var TXT = {
  gen: {en: "LINE Name and Chat Preview", "zh-tw": "LINE 名字與聊天室預覽", ja: "LINE 名前・トーク画面プレビュー"},
  me: {en: "My name", "zh-tw": "我的名字", ja: "自分の名前"},
  meDef: {en: "Mia", "zh-tw": "小米", ja: "みお"},
  frame: {en: "Frame", "zh-tw": "外框", ja: "囲み"},
  none: {en: "None", "zh-tw": "不加", ja: "なし"},
  status: {en: "Status message", "zh-tw": "狀態消息", ja: "ステータスメッセージ"},
  statusDef: {en: "⋆｡˚ ☁︎ sleepy all day ˚｡⋆", "zh-tw": "⋆｡˚ ☁︎ 今天也想睡覺 ˚｡⋆", ja: "⋆｡˚ ☁︎ 今日もねむい ˚｡⋆"},
  other: {en: "Friend's name", "zh-tw": "對方的名字", ja: "相手の名前"},
  otherDef: {en: "Ken", "zh-tw": "阿凱", ja: "けんた"},
  group: {en: "Group name (optional)", "zh-tw": "群組名稱 ( 選填 )", ja: "グループ名 (任意)"},
  groupPh: {en: "Leave empty for a one-on-one chat", "zh-tw": "空白就是一對一聊天", ja: "空欄なら 1 対 1 のトーク"},
  bg: {en: "Background", "zh-tw": "背景", ja: "背景"},
  view: {en: "Screen", "zh-tw": "畫面", ja: "画面"},
  mine: {en: "Mine", "zh-tw": "我的畫面", ja: "自分の画面"},
  theirs: {en: "Friend's", "zh-tw": "對方的畫面", ja: "相手の画面"},
  chat: {en: "Chat", "zh-tw": "聊天", ja: "トーク"},
  friends: {en: "Friends", "zh-tw": "好友", ja: "友だち"},
  type: {en: "Type a message", "zh-tw": "輸入訊息", ja: "メッセージを入力"},
  send: {en: "Send", "zh-tw": "傳送", ja: "送信"},
  read: {en: "Read", "zh-tw": "已讀", ja: "既読"},
  copyName: {en: "Copy name", "zh-tw": "複製名字", ja: "名前をコピー"},
  copyStatus: {en: "Copy status", "zh-tw": "複製狀態消息", ja: "ステメをコピー"},
  blank: {en: "Blank name ㅤ", "zh-tw": "空白名字 ㅤ", ja: "空白の名前 ㅤ"},
  over: {en: "Over 20 characters: LINE will not save this name", "zh-tw": "超過 20 字, LINE 存不了這個名字", ja: "20 文字を超えると LINE で保存できません"},
  profile: {en: "My profile", "zh-tw": "我的個人檔案", ja: "マイプロフィール"},
  list: {en: "Friends", "zh-tw": "好友", ja: "友だち"},
  dummy: {en: ["Sam ⋆", "Lily ✿", "Mom"], "zh-tw": ["小芸 ✿", "Andy", "媽媽"], ja: ["さき ✿", "ゆうと", "母"]},
  dummyStatus: {en: ["", "gym ✓", ""], "zh-tw": ["", "考試加油 ✎", ""], ja: ["", "部活がんばる ✎", ""]},
  preview: {en: "How it looks", "zh-tw": "顯示效果", ja: "表示イメージ"},
  copy: {en: "Copy", "zh-tw": "複製", ja: "コピー"},
  insert: {en: "Symbols", "zh-tw": "插入符號", ja: "記号を入れる"},
  rand: {en: "Random", "zh-tw": "隨機", ja: "ランダム"},
  randT: {en: "Random name and frame", "zh-tw": "隨機產生名字與外框", ja: "名前と囲みをランダムに"},
  insertT: {en: "Insert a Symbol", "zh-tw": "插入符號", ja: "記号を入れる"},
  moreFrames: {en: "More frames", "zh-tw": "更多外框", ja: "ほかの囲み"},
  framesT: {en: "Name Frames", "zh-tw": "名字外框", ja: "名前の囲み"},
  more: {en: "More", "zh-tw": "更多", ja: "ほか"},
  bgT: {en: "Background", "zh-tw": "聊天室背景", ja: "トーク背景"},
  adv: {en: "More settings", "zh-tw": "進階設定", ja: "詳細設定"},
  find: {en: "Search", "zh-tw": "搜尋", ja: "検索"},
  close: {en: "Close", "zh-tw": "關閉", ja: "閉じる"},
  none2: {en: "Nothing found", "zh-tw": "找不到符合的項目", ja: "見つかりません"},
  tapIns: {en: "Tap to insert at the cursor", "zh-tw": "點一下插入到游標位置", ja: "タップでカーソル位置に入ります"},
  emo: {en: "Symbols marked with a colored dot turn into color emoji in LINE (tested on iOS; Android not tested yet). The preview and the symbol list show them the way LINE does.", "zh-tw": "有彩色圓點標記的符號, 在 LINE 會變成彩色圖示 ( iOS 實測, Android 還沒測 ). 預覽和下面的符號都照 LINE 的樣子顯示.", ja: "カラーの点がついた記号は、LINE ではカラー絵文字に変わります（iOS で確認、Android は未確認）。プレビューと記号一覧は LINE での見え方で表示しています。"},
  hint: {en: "Names and messages use your device's fonts, as LINE does on this phone.", "zh-tw": "名字和訊息用的是你這台裝置的字型, 跟這支手機上的 LINE 一樣.", ja: "名前とメッセージはこの端末のフォントで表示されます ( この端末の LINE と同じ )."}
};
// 前兩個顯示在設定裡, 其它在「更多」對話框 ( 樣式: symbols-extra.styl 的 .is-<key> )
var BGS = [
  ["blue", {en: "Classic", "zh-tw": "經典藍", ja: "定番ブルー"}],
  ["grid", {en: "Grid", "zh-tw": "格子", ja: "チェック"}],
  ["white", {en: "White", "zh-tw": "白色", ja: "ホワイト"}],
  ["pink", {en: "Pink", "zh-tw": "粉紅", ja: "ピンク"}],
  ["mint", {en: "Mint", "zh-tw": "薄荷", ja: "ミント"}],
  ["lavender", {en: "Lavender", "zh-tw": "薰衣草", ja: "ラベンダー"}],
  ["cream", {en: "Cream", "zh-tw": "奶油", ja: "クリーム"}],
  ["milktea", {en: "Milk tea", "zh-tw": "奶茶", ja: "ミルクティー"}],
  ["dots", {en: "Pink dots", "zh-tw": "粉紅點點", ja: "ピンクドット"}],
  ["bluedots", {en: "Blue dots", "zh-tw": "藍點點", ja: "ブルードット"}],
  ["stripe", {en: "Stripes", "zh-tw": "條紋", ja: "ストライプ"}],
  ["gingham", {en: "Gingham", "zh-tw": "格紋", ja: "ギンガム"}],
  ["sky", {en: "Sky", "zh-tw": "天空", ja: "そら"}],
  ["sunset", {en: "Sunset", "zh-tw": "夕陽", ja: "夕焼け"}],
  ["night", {en: "Night", "zh-tw": "夜空", ja: "夜空"}],
  ["dark", {en: "Dark", "zh-tw": "深色", ja: "ダーク"}]
];
var replies = (page.replies || {})[lng] || (page.replies || {}).en || [];
var rnames = (page.names || {})[lng] || (page.names || {}).en || [];
pug_mixins["symHero"]();
pug_html = pug_html + "\u003Cdiv id=\"info\"\u003E\u003Cdiv class=\"inner mt-sym-info\"\u003E";
pug_mixins["symBar"]();
pug_mixins["s2Init"]();
var X = locals.__s2
pug_html = pug_html + "\u003Csection" + (" class=\"mt-ln-tool\""+pug_attr("data-decos", JSON.stringify(page.decos || []), true, true)+pug_attr("data-replies", JSON.stringify(replies), true, true)+pug_attr("data-names", JSON.stringify(rnames), true, true)+pug_attr("data-read", t(TXT.read), true, true)) + "\u003E\u003Ch2 class=\"mt-ln-h\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.gen)) ? "" : pug_interp)) + "\u003C\u002Fh2\u003E\u003Cdiv class=\"mt-ln-wrap\"\u003E\u003Cdiv class=\"mt-ln-ctrl\"\u003E\u003Clabel class=\"mt-ln-label\" for=\"mt-ln-me\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.me)) ? "" : pug_interp)) + "\u003Cspan class=\"mt-ln-count\" data-for=\"me\"\u003E0\u002F20\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Cdiv class=\"mt-ln-inrow\"\u003E\u003Cinput" + (" class=\"form-control\""+" id=\"mt-ln-me\" type=\"text\" maxlength=\"40\""+pug_attr("value", t(TXT.meDef), true, true)+" autocomplete=\"off\"") + "\u003E\u003Cbutton" + (" class=\"mt-ln-ins mt-ln-rand\""+" type=\"button\""+pug_attr("title", t(TXT.randT), true, true)) + "\u003E🎲 " + (pug_escape(null == (pug_interp = t(TXT.rand)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"mt-ln-ins\" type=\"button\" data-target=\"mt-ln-me\"\u003E\u003Ci class=\"fa fa-plus\" aria-hidden=\"true\"\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = " " + t(TXT.insert)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-pv\"\u003E\u003Csmall class=\"mt-ln-pvl\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.preview)) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003Cdiv class=\"mt-ln-pvn\"\u003E\u003C\u002Fdiv\u003E\u003Cbutton class=\"mt-sym mt-ln-cbtn\" type=\"button\" data-c=\"\" data-n=\"\" data-k=\"name\"\u003E\u003Ci class=\"fa fa-copy\" aria-hidden=\"true\"\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(TXT.copy)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"mt-ln-over\""+pug_attr("hidden", true, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(TXT.over)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-label\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.frame)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-frames\"\u003E\u003Cbutton class=\"mt-ln-frame on\" type=\"button\" data-d=\"%s\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.none)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
// iterate (page.decos || [])
;(function(){
  var $$obj = (page.decos || []);
  if ('number' == typeof $$obj.length) {
      for (var pug_index36 = 0, $$l = $$obj.length; pug_index36 < $$l; pug_index36++) {
        var d = $$obj[pug_index36];
pug_html = pug_html + "\u003Cbutton" + (" class=\"mt-ln-frame\""+" type=\"button\""+pug_attr("data-d", d, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = d.replace("%s", "·")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index36 in $$obj) {
      $$l++;
      var d = $$obj[pug_index36];
pug_html = pug_html + "\u003Cbutton" + (" class=\"mt-ln-frame\""+" type=\"button\""+pug_attr("data-d", d, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = d.replace("%s", "·")) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cbutton class=\"mt-ln-frame mt-ln-blank\" type=\"button\" data-blank=\"1\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.blank)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"mt-ln-more\" type=\"button\" data-dlg=\"frames\"\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(TXT.moreFrames)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E ›\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Clabel class=\"mt-ln-label\" for=\"mt-ln-status\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.status)) ? "" : pug_interp)) + "\u003Cspan class=\"mt-ln-lr\"\u003E\u003Cbutton class=\"mt-ln-ins is-sm\" type=\"button\" data-target=\"mt-ln-status\"\u003E\u003Ci class=\"fa fa-plus\" aria-hidden=\"true\"\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = " " + t(TXT.insert)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003Cspan class=\"mt-ln-count\" data-for=\"status\"\u003E0\u002F500\u003C\u002Fspan\u003E\u003C\u002Fspan\u003E\u003C\u002Flabel\u003E\u003Cdiv class=\"mt-ln-ta\"\u003E\u003Ctextarea class=\"form-control\" id=\"mt-ln-status\" rows=\"3\" maxlength=\"500\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.statusDef)) ? "" : pug_interp)) + "\u003C\u002Ftextarea\u003E\u003Cbutton class=\"mt-sym mt-ln-cbtn\" type=\"button\" data-c=\"\" data-n=\"\" data-k=\"status\"\u003E\u003Ci class=\"fa fa-copy\" aria-hidden=\"true\"\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(TXT.copy)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-row3\"\u003E\u003Cdiv class=\"mt-ln-bgs\"\u003E\u003Cspan class=\"mt-ln-label is-in\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.bg)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E";
// iterate BGS.slice(0, 2)
;(function(){
  var $$obj = BGS.slice(0, 2);
  if ('number' == typeof $$obj.length) {
      for (var pug_index37 = 0, $$l = $$obj.length; pug_index37 < $$l; pug_index37++) {
        var b = $$obj[pug_index37];
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes(["mt-ln-bg",b[0] == "blue" ? "on" : null], [false,true]), false, true)+" type=\"button\""+pug_attr("data-bg", b[0], true, true)) + "\u003E\u003Ci" + (pug_attr("class", pug_classes(["mt-ln-sw is-" + b[0]], [true]), false, true)) + "\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(b[1])) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index37 in $$obj) {
      $$l++;
      var b = $$obj[pug_index37];
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes(["mt-ln-bg",b[0] == "blue" ? "on" : null], [false,true]), false, true)+" type=\"button\""+pug_attr("data-bg", b[0], true, true)) + "\u003E\u003Ci" + (pug_attr("class", pug_classes(["mt-ln-sw is-" + b[0]], [true]), false, true)) + "\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(b[1])) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cbutton class=\"mt-ln-bg mt-ln-bgmore\" type=\"button\" data-dlg=\"bgs\"\u003E\u003Ci class=\"mt-ln-sw is-more\"\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = t(TXT.more)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cbutton class=\"mt-ln-advb\" type=\"button\" aria-expanded=\"false\" aria-controls=\"mt-ln-adv\"\u003E\u003Ci class=\"fa fa-sliders\" aria-hidden=\"true\"\u003E\u003C\u002Fi\u003E\u003Cspan\u003E" + (pug_escape(null == (pug_interp = " " + t(TXT.adv)) ? "" : pug_interp)) + "\u003C\u002Fspan\u003E ▾\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"mt-ln-adv\""+" id=\"mt-ln-adv\""+pug_attr("hidden", true, true, true)) + "\u003E\u003Cdiv class=\"mt-ln-row2\"\u003E\u003Cdiv\u003E\u003Clabel class=\"mt-ln-label\" for=\"mt-ln-other\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.other)) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003Cinput" + (" class=\"form-control\""+" id=\"mt-ln-other\" type=\"text\" maxlength=\"40\""+pug_attr("value", t(TXT.otherDef), true, true)+" autocomplete=\"off\"") + "\u003E\u003C\u002Fdiv\u003E\u003Cdiv\u003E\u003Clabel class=\"mt-ln-label\" for=\"mt-ln-group\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.group)) ? "" : pug_interp)) + "\u003C\u002Flabel\u003E\u003Cinput" + (" class=\"form-control\""+" id=\"mt-ln-group\" type=\"text\" maxlength=\"50\""+pug_attr("placeholder", t(TXT.groupPh), true, true)+" autocomplete=\"off\"") + "\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cp class=\"mt-ln-hint\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.hint)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003Cp" + (" class=\"mt-ln-hint mt-ln-emo-note\""+pug_attr("hidden", true, true, true)) + "\u003E\u003Ci class=\"mt-ln-emo-dot\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(TXT.emo)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-side\"\u003E\u003Cdiv class=\"mt-ln-views\"\u003E\u003Cdiv class=\"mt-ln-seg\" role=\"group\"\u003E\u003Cbutton class=\"mt-ln-tab on\" type=\"button\" data-tab=\"chat\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.chat)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"mt-ln-tab\" type=\"button\" data-tab=\"friends\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.friends)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-seg\" role=\"group\"\u003E\u003Cbutton class=\"mt-ln-who\" type=\"button\" data-who=\"me\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.mine)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003Cbutton class=\"mt-ln-who on\" type=\"button\" data-who=\"other\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.theirs)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-phone is-blue\"\u003E\u003Cdiv class=\"mt-ln-chat\"\u003E\u003Cdiv class=\"mt-ln-top\"\u003E\u003Cspan class=\"mt-ln-back\"\u003E‹\u003C\u002Fspan\u003E\u003Cspan class=\"mt-ln-title\"\u003E\u003C\u002Fspan\u003E\u003Cspan class=\"mt-ln-icons\"\u003E⌕ ☰\u003C\u002Fspan\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-msgs\" aria-live=\"polite\"\u003E\u003C\u002Fdiv\u003E\u003Cform class=\"mt-ln-input\"\u003E\u003Cinput" + (" type=\"text\""+pug_attr("placeholder", t(TXT.type), true, true)+" maxlength=\"300\" autocomplete=\"off\""+pug_attr("aria-label", t(TXT.type), true, true)) + "\u003E\u003Cbutton type=\"submit\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.send)) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E\u003C\u002Fform\u003E\u003C\u002Fdiv\u003E\u003Cdiv" + (" class=\"mt-ln-friends\""+pug_attr("hidden", true, true, true)) + "\u003E\u003Cdiv class=\"mt-ln-fh\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.profile)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-fr is-me\"\u003E\u003Ci class=\"mt-ln-av\"\u003E\u003C\u002Fi\u003E\u003Cdiv class=\"mt-ln-ft\"\u003E\u003Cb class=\"mt-ln-fn\"\u003E\u003C\u002Fb\u003E\u003Csmall class=\"mt-ln-fs\"\u003E\u003C\u002Fsmall\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-fh\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.list)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E\u003Cdiv class=\"mt-ln-fr is-other\"\u003E\u003Ci class=\"mt-ln-av\"\u003E\u003C\u002Fi\u003E\u003Cdiv class=\"mt-ln-ft\"\u003E\u003Cb class=\"mt-ln-fn\"\u003E\u003C\u002Fb\u003E\u003Csmall class=\"mt-ln-fs\"\u003E\u003C\u002Fsmall\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
// iterate t(TXT.dummy)
;(function(){
  var $$obj = t(TXT.dummy);
  if ('number' == typeof $$obj.length) {
      for (var i = 0, $$l = $$obj.length; i < $$l; i++) {
        var n = $$obj[i];
pug_html = pug_html + "\u003Cdiv class=\"mt-ln-fr is-dummy\"\u003E\u003Ci" + (" class=\"mt-ln-av\""+pug_attr("data-i", i, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = Array.from(n)[0]) ? "" : pug_interp)) + "\u003C\u002Fi\u003E\u003Cdiv class=\"mt-ln-ft\"\u003E\u003Cb class=\"mt-ln-fn\"\u003E" + (pug_escape(null == (pug_interp = n) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall class=\"mt-ln-fs\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.dummyStatus)[i]) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var i in $$obj) {
      $$l++;
      var n = $$obj[i];
pug_html = pug_html + "\u003Cdiv class=\"mt-ln-fr is-dummy\"\u003E\u003Ci" + (" class=\"mt-ln-av\""+pug_attr("data-i", i, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = Array.from(n)[0]) ? "" : pug_interp)) + "\u003C\u002Fi\u003E\u003Cdiv class=\"mt-ln-ft\"\u003E\u003Cb class=\"mt-ln-fn\"\u003E" + (pug_escape(null == (pug_interp = n) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall class=\"mt-ln-fs\"\u003E" + (pug_escape(null == (pug_interp = t(TXT.dummyStatus)[i]) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
pug_mixins["lnDlg"] = pug_interp = function(key, title, secs, opt){
var block = (this && this.block), attributes = (this && this.attributes) || {};
pug_html = pug_html + "\u003Cdiv" + (" class=\"mt-ln-dlg\""+pug_attr("hidden", true, true, true)+pug_attr("data-key", key, true, true)+" role=\"dialog\" aria-modal=\"true\""+pug_attr("aria-label", title, true, true)) + "\u003E\u003Cdiv class=\"mt-ln-dlg-box\"\u003E\u003Cdiv class=\"mt-ln-dlg-hd\"\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = title) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Cbutton" + (" class=\"mt-ln-dlg-x\""+" type=\"button\""+pug_attr("aria-label", t(TXT.close), true, true)) + "\u003E&times;\u003C\u002Fbutton\u003E\u003C\u002Fdiv\u003E";
if (opt.find) {
pug_html = pug_html + "\u003Cdiv class=\"mt-ln-dlg-tools\"\u003E\u003Cinput" + (" class=\"form-control form-control-sm mt-ln-dlg-find\""+" type=\"search\""+pug_attr("placeholder", t(TXT.find), true, true)+" autocomplete=\"off\"") + "\u003E";
if (opt.target) {
pug_html = pug_html + "\u003Cdiv class=\"mt-ln-dlg-cur\" aria-live=\"polite\"\u003E\u003C\u002Fdiv\u003E";
}
pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003Cnav class=\"mt-ln-dlg-nav\"\u003E";
// iterate secs
;(function(){
  var $$obj = secs;
  if ('number' == typeof $$obj.length) {
      for (var pug_index39 = 0, $$l = $$obj.length; pug_index39 < $$l; pug_index39++) {
        var sec = $$obj[pug_index39];
pug_html = pug_html + "\u003Cbutton" + (" type=\"button\""+pug_attr("data-sec", key + "-" + sec.key, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = sec.name) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index39 in $$obj) {
      $$l++;
      var sec = $$obj[pug_index39];
pug_html = pug_html + "\u003Cbutton" + (" type=\"button\""+pug_attr("data-sec", key + "-" + sec.key, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = sec.name) ? "" : pug_interp)) + "\u003C\u002Fbutton\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fnav\u003E";
}
pug_html = pug_html + "\u003Cdiv class=\"mt-ln-dlg-body\"\u003E";
if (opt.hint) {
pug_html = pug_html + "\u003Cp class=\"mt-ln-dlg-hint\"\u003E" + (pug_escape(null == (pug_interp = opt.hint) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
}
// iterate secs
;(function(){
  var $$obj = secs;
  if ('number' == typeof $$obj.length) {
      for (var pug_index40 = 0, $$l = $$obj.length; pug_index40 < $$l; pug_index40++) {
        var sec = $$obj[pug_index40];
pug_html = pug_html + "\u003Csection" + (" class=\"mt-ln-dlg-sec\""+pug_attr("id", "dlg-" + key + "-" + sec.key, true, true)) + "\u003E\u003Ch4\u003E" + (pug_escape(null == (pug_interp = sec.name) ? "" : pug_interp)) + "\u003C\u002Fh4\u003E\u003Cdiv" + (pug_attr("class", pug_classes(["mt-ln-dlg-grid",opt.cls], [false,true]), false, true)) + "\u003E";
// iterate sec.items
;(function(){
  var $$obj = sec.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index41 = 0, $$l = $$obj.length; pug_index41 < $$l; pug_index41++) {
        var it = $$obj[pug_index41];
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes([it.cls], [true]), false, true)+" type=\"button\""+pug_attr("data-v", it.v, true, true)+pug_attr("data-s", (it.v + " " + sec.name + " " + (it.s || "")).toLowerCase(), true, true)) + "\u003E" + (null == (pug_interp = it.html) ? "" : pug_interp) + "\u003C\u002Fbutton\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index41 in $$obj) {
      $$l++;
      var it = $$obj[pug_index41];
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes([it.cls], [true]), false, true)+" type=\"button\""+pug_attr("data-v", it.v, true, true)+pug_attr("data-s", (it.v + " " + sec.name + " " + (it.s || "")).toLowerCase(), true, true)) + "\u003E" + (null == (pug_interp = it.html) ? "" : pug_interp) + "\u003C\u002Fbutton\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fsection\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index40 in $$obj) {
      $$l++;
      var sec = $$obj[pug_index40];
pug_html = pug_html + "\u003Csection" + (" class=\"mt-ln-dlg-sec\""+pug_attr("id", "dlg-" + key + "-" + sec.key, true, true)) + "\u003E\u003Ch4\u003E" + (pug_escape(null == (pug_interp = sec.name) ? "" : pug_interp)) + "\u003C\u002Fh4\u003E\u003Cdiv" + (pug_attr("class", pug_classes(["mt-ln-dlg-grid",opt.cls], [false,true]), false, true)) + "\u003E";
// iterate sec.items
;(function(){
  var $$obj = sec.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index42 = 0, $$l = $$obj.length; pug_index42 < $$l; pug_index42++) {
        var it = $$obj[pug_index42];
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes([it.cls], [true]), false, true)+" type=\"button\""+pug_attr("data-v", it.v, true, true)+pug_attr("data-s", (it.v + " " + sec.name + " " + (it.s || "")).toLowerCase(), true, true)) + "\u003E" + (null == (pug_interp = it.html) ? "" : pug_interp) + "\u003C\u002Fbutton\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index42 in $$obj) {
      $$l++;
      var it = $$obj[pug_index42];
pug_html = pug_html + "\u003Cbutton" + (pug_attr("class", pug_classes([it.cls], [true]), false, true)+" type=\"button\""+pug_attr("data-v", it.v, true, true)+pug_attr("data-s", (it.v + " " + sec.name + " " + (it.s || "")).toLowerCase(), true, true)) + "\u003E" + (null == (pug_interp = it.html) ? "" : pug_interp) + "\u003C\u002Fbutton\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E\u003C\u002Fsection\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003Cp" + (" class=\"mt-ln-dlg-none\""+pug_attr("hidden", true, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(TXT.none2)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E\u003C\u002Fdiv\u003E";
};
var esc = function(x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
var fsecs = (page.frames || []).map(function(f) { return {key: f.key, name: t(f.name), items: f.items.map(function(d) { return {v: d, html: esc(d.replace("%s", t(TXT.meDef)))}; })}; });
// 插入符號: 頁面上的分組, 加上 picks ( 同 key 的併進去, 其它接在後面; picks 的 items 是一個一個的字串, 不再切開 )
var picks = page.picks || [], pk = {};
picks.forEach(function(p) { pk[p.key] = p; });
var pit = function(p) { return (p ? p.items : []).map(function(c) { return {v: c, html: esc(c)}; }); };
var ssecs = (page.groups || []).filter(function(g) { return g.key != "blank"; }).map(function(g) { return {key: g.key, name: t(g.name), items: X.items(g).map(function(it) { return {v: it.c, s: t(it.n) || "", html: esc(it.c)}; }).concat(pit(pk[g.key]))}; });
picks.forEach(function(p) { if (p.name) ssecs.push({key: p.key, name: t(p.name), items: pit(p)}); });
var bsecs = [{key: "all", name: t(TXT.bgT), items: BGS.map(function(b) { return {v: b[0], cls: "mt-ln-bgo", html: '<i class="mt-ln-sw is-' + b[0] + '"></i><span>' + esc(t(b[1])) + '</span>'}; })}];
pug_mixins["lnDlg"]("frames", t(TXT.framesT), fsecs, {find: true, cls: "is-wide"});
pug_mixins["lnDlg"]("symbols", t(TXT.insertT), ssecs, {find: true, target: true, hint: t(TXT.tapIns)});
pug_mixins["lnDlg"]("bgs", t(TXT.bgT), bsecs, {cls: "is-bg"});
pug_html = pug_html + "\u003C\u002Fsection\u003E\u003Cp" + (" class=\"mt-ln-hint mt-ln-emo-note\""+pug_attr("hidden", true, true, true)) + "\u003E\u003Ci class=\"mt-ln-emo-dot\"\u003E\u003C\u002Fi\u003E " + (pug_escape(null == (pug_interp = t(TXT.emo)) ? "" : pug_interp)) + "\u003C\u002Fp\u003E";
pug_mixins["s2Groups"]();
pug_mixins["symSeo"]();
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
      for (var pug_index43 = 0, $$l = $$obj.length; pug_index43 < $$l; pug_index43++) {
        var c = $$obj[pug_index43];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index44 = 0, $$l = $$obj.length; pug_index44 < $$l; pug_index44++) {
        var i = $$obj[pug_index44];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index44 in $$obj) {
      $$l++;
      var i = $$obj[pug_index44];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
    }
  }
}).call(this);

pug_html = pug_html + "\u003C\u002Fdiv\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index43 in $$obj) {
      $$l++;
      var c = $$obj[pug_index43];
pug_html = pug_html + "\u003Cdiv class=\"mt-foot-col\"\u003E\u003Cdiv class=\"mt-foot-h\"\u003E" + (pug_escape(null == (pug_interp = t(c.name)) ? "" : pug_interp)) + "\u003C\u002Fdiv\u003E";
// iterate c.items
;(function(){
  var $$obj = c.items;
  if ('number' == typeof $$obj.length) {
      for (var pug_index45 = 0, $$l = $$obj.length; pug_index45 < $$l; pug_index45++) {
        var i = $$obj[pug_index45];
pug_html = pug_html + "\u003Ca" + (pug_attr("href", i.lang ? lurl(i.href) : i.href, true, true)) + "\u003E" + (pug_escape(null == (pug_interp = t(i.name)) ? "" : pug_interp)) + "\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index45 in $$obj) {
      $$l++;
      var i = $$obj[pug_index45];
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
      for (var pug_index46 = 0, $$l = $$obj.length; pug_index46 < $$l; pug_index46++) {
        var p = $$obj[pug_index46];
pug_html = pug_html + "\u003Ca" + (" class=\"mt-foot-p\""+pug_attr("href", p.href, true, true)+" target=\"_blank\" rel=\"noopener\"") + "\u003E\u003Cimg" + (pug_attr("class", pug_classes([p.round ? "is-round" : ""], [true]), false, true)+pug_attr("src", "/assets/img/landing/" + p.img, true, true)+" width=\"28\" height=\"28\" alt=\"\"") + "\u003E\u003Cspan\u003E\u003Cb\u003E" + (pug_escape(null == (pug_interp = p.name) ? "" : pug_interp)) + "\u003C\u002Fb\u003E\u003Csmall\u003E" + (pug_escape(null == (pug_interp = p.desc) ? "" : pug_interp)) + "\u003C\u002Fsmall\u003E\u003C\u002Fspan\u003E\u003C\u002Fa\u003E";
      }
  } else {
    var $$l = 0;
    for (var pug_index46 in $$obj) {
      $$l++;
      var p = $$obj[pug_index46];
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
pug_mixins["symScript"]();
pug_mixins["script"]("/js/symbols/line.js");
pug_html = pug_html + "\u003C\u002Fbody\u003E\u003C\u002Fhtml\u003E";
    }.call(this, "Array" in locals_for_with ?
        locals_for_with.Array :
        typeof Array !== 'undefined' ? Array : undefined, "BGS" in locals_for_with ?
        locals_for_with.BGS :
        typeof BGS !== 'undefined' ? BGS : undefined, "JSON" in locals_for_with ?
        locals_for_with.JSON :
        typeof JSON !== 'undefined' ? JSON : undefined, "Math" in locals_for_with ?
        locals_for_with.Math :
        typeof Math !== 'undefined' ? Math : undefined, "Object" in locals_for_with ?
        locals_for_with.Object :
        typeof Object !== 'undefined' ? Object : undefined, "String" in locals_for_with ?
        locals_for_with.String :
        typeof String !== 'undefined' ? String : undefined, "TXT" in locals_for_with ?
        locals_for_with.TXT :
        typeof TXT !== 'undefined' ? TXT : undefined, "X" in locals_for_with ?
        locals_for_with.X :
        typeof X !== 'undefined' ? X : undefined, "alternates" in locals_for_with ?
        locals_for_with.alternates :
        typeof alternates !== 'undefined' ? alternates : undefined, "asseturl" in locals_for_with ?
        locals_for_with.asseturl :
        typeof asseturl !== 'undefined' ? asseturl : undefined, "b64img" in locals_for_with ?
        locals_for_with.b64img :
        typeof b64img !== 'undefined' ? b64img : undefined, "blockLoader" in locals_for_with ?
        locals_for_with.blockLoader :
        typeof blockLoader !== 'undefined' ? blockLoader : undefined, "bsecs" in locals_for_with ?
        locals_for_with.bsecs :
        typeof bsecs !== 'undefined' ? bsecs : undefined, "bundleurl" in locals_for_with ?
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
        typeof description !== 'undefined' ? description : undefined, "esc" in locals_for_with ?
        locals_for_with.esc :
        typeof esc !== 'undefined' ? esc : undefined, "escape" in locals_for_with ?
        locals_for_with.escape :
        typeof escape !== 'undefined' ? escape : undefined, "favicon" in locals_for_with ?
        locals_for_with.favicon :
        typeof favicon !== 'undefined' ? favicon : undefined, "footCols" in locals_for_with ?
        locals_for_with.footCols :
        typeof footCols !== 'undefined' ? footCols : undefined, "footPartners" in locals_for_with ?
        locals_for_with.footPartners :
        typeof footPartners !== 'undefined' ? footPartners : undefined, "fsecs" in locals_for_with ?
        locals_for_with.fsecs :
        typeof fsecs !== 'undefined' ? fsecs : undefined, "gaIds" in locals_for_with ?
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
        typeof pages !== 'undefined' ? pages : undefined, "picks" in locals_for_with ?
        locals_for_with.picks :
        typeof picks !== 'undefined' ? picks : undefined, "pit" in locals_for_with ?
        locals_for_with.pit :
        typeof pit !== 'undefined' ? pit : undefined, "pk" in locals_for_with ?
        locals_for_with.pk :
        typeof pk !== 'undefined' ? pk : undefined, "replies" in locals_for_with ?
        locals_for_with.replies :
        typeof replies !== 'undefined' ? replies : undefined, "rnames" in locals_for_with ?
        locals_for_with.rnames :
        typeof rnames !== 'undefined' ? rnames : undefined, "scriptLoader" in locals_for_with ?
        locals_for_with.scriptLoader :
        typeof scriptLoader !== 'undefined' ? scriptLoader : undefined, "secPath" in locals_for_with ?
        locals_for_with.secPath :
        typeof secPath !== 'undefined' ? secPath : undefined, "section" in locals_for_with ?
        locals_for_with.section :
        typeof section !== 'undefined' ? section : undefined, "ssecs" in locals_for_with ?
        locals_for_with.ssecs :
        typeof ssecs !== 'undefined' ? ssecs : undefined, "sub" in locals_for_with ?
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