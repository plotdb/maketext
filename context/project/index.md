# maketext.io

酷字產生器 ( cool text generator ) 與 fancy text 產生器，基於 servebase。

 - 站台：`frontend/web`
 - 頁面：`/` ( 首頁兼 editor )、`/fancy/`、`/api/editor/0.1/` ( 嵌入用 editor，仍有外部用戶，網址需維持 )、`/effect/<name>/` ( 各效果獨立頁，`backend/maketext/index.ls` 以 `src/pug/effect/index.pug` render )
 - 其它頁面：`/templates/` 與 `/templates/<size>/` ( 樣版，靜態 )、`/font/` 與 `/font/<slug>/` ( 字型頁，backend 以 `src/pug/font/` render )、`/articles/<name>/`、`/sitemap.xml` ( `backend/maketext/index.ls` 產生 )
 - maketext 自己的 pug 模組在 `frontend/web/src/pug/modules/mt/`，有獨立 layout，不用 `/base.pug` ( 原因見其檔頭 )
 - 字型：`@xlfont/load` + `@xlfont/choose`，來源 `https://xlfont.maketext.io`。每個效果可在 `effect.yaml` 指定預設字型，使用者選的字型套用到全部、可還原 ( `src/ls/editor/font.ls` )
 - 效果：`frontend/web/src/effects/<name>/`，以 `lsc tool/maketext/build-effects.ls [-w]` 打包成 `static/js/effects/` ( 清單 `index.js` + 各效果本體 `<name>.js`，需要時才載入 )；格式見該檔開頭的說明
 - gallery 縮圖：`lsc tool/maketext/build-thumbs.ls [name ...]` 以 headless Chrome 預先 render 到 `static/assets/thumb/<name>.webp`，改了效果後要重產。依賴在 `tool/maketext/package.json`，先在該目錄 `npm install`
 - 其它產生器 ( 皆在 `tool/maketext/`，用法見各檔開頭 )：
   - `build-templates.ls`：樣版縮圖與清單 ( 來源 `frontend/web/src/templates.yaml` )
   - `build-fonts.ls`：字型頁資料與名稱預覽圖 ( 來源 `frontend/web/src/fonts.yaml` )
   - `build-resource-shots.ls`：「More Resources」卡片的站內截圖 ( 需要本機 dev server )
   - `build-article-shots.ls`：文章 awesome-text-makers 的網站截圖

servebase 本身的說明見 `context/servebase/`。

工作項目見 `tasks/`。
