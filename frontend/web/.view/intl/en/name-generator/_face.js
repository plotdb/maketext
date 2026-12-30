 (function() { function pug_attr(t,e,n,r){if(!1===e||null==e||!e&&("class"===t||"style"===t))return"";if(!0===e)return" "+(r?t:t+'="'+t+'"');var f=typeof e;return"object"!==f&&"function"!==f||"function"!=typeof e.toJSON||(e=e.toJSON()),"string"==typeof e||(e=JSON.stringify(e),n||-1===e.indexOf('"'))?(n&&(e=pug_escape(e))," "+t+'="'+e+'"'):" "+t+"='"+e.replace(/'/g,"&#39;")+"'"}
function pug_escape(e){var a=""+e,t=pug_match_html.exec(a);if(!t)return e;var r,c,n,s="";for(r=t.index,c=0;r<a.length;r++){switch(a.charCodeAt(r)){case 34:n="&quot;";break;case 38:n="&amp;";break;case 60:n="&lt;";break;case 62:n="&gt;";break;default:continue}c!==r&&(s+=a.substring(c,r)),c=r+1,s+=n}return c!==r?s+a.substring(c,r):s}
var pug_match_html=/["&<>]/;function template(locals) {var pug_html = "", pug_mixins = {}, pug_interp;var NGF = {
  copyAll: {en: "Copy all", "zh-tw": "全部複製", ja: "すべてコピー"},
  fmt: {en: "Copy format", "zh-tw": "複製格式", ja: "コピー形式"},
  fmts: [
    ["space", {en: "Separated by spaces", "zh-tw": "空白分隔", ja: "スペース区切り"}],
    ["comma", {en: "Separated by commas", "zh-tw": "逗號分隔", ja: "カンマ区切り"}],
    ["line", {en: "One per line", "zh-tw": "一行一個", ja: "1行に1つ"}],
    ["tsv", {en: "TSV (for spreadsheets, one name per row)", "zh-tw": "TSV ( 貼到試算表, 一個名字一列 )", ja: "TSV（表計算用、1行に1つ）"}],
    ["csv", {en: "CSV (one name per row)", "zh-tw": "CSV ( 一個名字一列 )", ja: "CSV（1行に1つ）"}],
    ["json", {en: "JSON", "zh-tw": "JSON", ja: "JSON"}],
    ["idk", {en: "Not sure? Use spaces", "zh-tw": "不知道選哪個? 用空白分隔", ja: "わからない（スペース区切り）"}]
  ],
  view: {en: "View", "zh-tw": "顯示", ja: "表示"},
  list: {en: "List", "zh-tw": "清單", ja: "リスト"},
  wall: {en: "Gallery", "zh-tw": "圖牆", ja: "ギャラリー"},
  ui: {
    copy: {en: "Copy", "zh-tw": "複製", ja: "コピー"},
    info: {en: "About this name", "zh-tw": "名字說明", ja: "名前の説明"},
    zoom: {en: "View larger", "zh-tw": "看大圖", ja: "大きく表示"},
    close: {en: "Close", "zh-tw": "關閉", ja: "閉じる"},
    ai: {en: "Portraits are imagined by AI from the name. They are not real people.", "zh-tw": "人像是 AI 依名字想像的模樣, 不是真實人物.", ja: "似顔絵は AI が名前から想像したもので、実在の人物ではありません。"},
    alt: {en: "AI-imagined portrait for %s", "zh-tw": "AI 想像的 %s", ja: "AI が想像した %s"}
  }
};























;return pug_html;}; module.exports = template; })() 