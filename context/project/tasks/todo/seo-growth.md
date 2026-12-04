# SEO 與成長: 後續追蹤與待辦 ( 2026-12-04 )

2026-12-04 依 GSC 分析做了一輪改版並上線 ( 4698596e ~ 59d38747 ), 內容見下方「已上線」. 以下為之後要追蹤與處理的項目.


## 1. GSC 追蹤 ( 約 2026-12-18 之後 )

基準: 2026-11-04 ~ 2026-12-01 ( 28 天 ) 對比前 28 天

 - 點擊 5,910 ( 前期 6,130 ), 曝光 6.13 萬 ( 5.4 萬 ), CTR 9.6% ( 11.4% ), 平均排名 13.8 ( 10.6 )
 - 主力字排名幾乎沒變, CTR 明顯下降: `text png generator` 49.4% -> 35.8%, `text png maker` 54.1% -> 43.4%
 - 「cool text」相關查詢合計 67 次點擊 / 28 天 ( 約 1% ), `cool text generator` 排名 11.3
 - 近 90 天「svg」查詢 160 次點擊, `svg text generator` 排名 3.2; 「png」查詢 1.11 萬次
 - 桌面點擊 -16% ( CTR 8.3% -> 6.3% ), 行動 +6%
 - 網站使用體驗核心指標: 行動版 9 個網址「需要改善」( LCP > 2.5s, INP > 200ms ), 桌面全部良好

要看的:

 - [ ] 首頁 title 改為 `Text PNG/SVG Generator - ...` 後, 主力字 CTR 是否回升; 「cool text」查詢是否下降 ( 若明顯下降, 舊 title 為 `Cool Text Generator & Text PNG Maker - 90+ Effects x 800+ Fonts` )
 - [ ] `/fancy/` 有自己的 title 後 ( 原本與首頁重複 ) 排名是否從 20.7 改善
 - [ ] 新頁面的收錄: `/font/*` ( 101 頁 ), `/templates/*` ( 7 頁 ), 各效果頁 ( 首頁加了所有效果的一般連結 )
 - [ ] 行動版 LCP / INP 是否改善 ( 核心指標要累積 28 天的資料 )


## 2. 字型頁

 - [ ] 收錄狀況穩定後擴充清單 ( `frontend/web/src/fonts.yaml`, 目前 100 個 ), 執行 `lsc tool/maketext/build-fonts.ls`
 - [ ] 依 GSC 中含字型名稱的查詢挑選要加的字型
 - [ ] 每個字型的分享圖 ( og:image ), 目前用全站預設圖


## 3. 樣版與尺寸

 - [ ] 增加樣版與尺寸入口頁 ( `frontend/web/src/templates.yaml`, `src/pug/modules/mt/sizes.pug` ), 執行 `lsc tool/maketext/build-templates.ls`
 - [ ] 透明背景: editor 的 Background 能否由使用者設成透明尚未確認. 貼圖 ( sticker ) 很需要透明底, 確認後可在 sticker 頁的提示加上


## 4. loading.io 導流

下載對話框有「want it animated? → loading.io animated text」的連結 ( 動態歸 loading.io, 本站以靜態為主 ).

 - [ ] loading.io 的動態文字頁 ( `~/workspace/loading/server`, `src/ls/animation/text/` ) 支援以網址參數帶入文字, 讓連結把使用者的文字帶過去


## 5. 手機版

 - [ ] INP: 點效果打開 editor ( `open-effect` ) 在手機上可能超過 200ms, 依現場資料再看是否要先顯示 editor 再分段建立
 - [ ] 手機 editor 中預覽區與上方選項有重疊 ( 改版前就有 )


## 6. 其它

 - [ ] 正式機 nginx 有暫時規則把 `/assets/fonts/` 等導到 v1 的目錄 ( 預計 2026-12 移除, 見 nginx 設定的註解 ). 站內新的檔案不要放在這些路徑下 ( 字型預覽圖因此放 `/assets/img/fonts/` )
 - [x] servebase 上游 `@plotdb/srcbuild` ^0.1.12 -> ^0.1.13 ( view engine 重新編譯後第一次 render 缺 md5 / i18n, 部署後第一個請求 490 ). servebase 0674f41 ( 2026-12-04 ); maketext 已更新 lockfile 並部署 ( 59d38747 )
 - [ ] 其它有 lockfile 的 servebase 專案 ( makechart、makecolor 等 ) 需 `npm update @plotdb/srcbuild` 才會拿到修正
 - [ ] GitHub Dependabot 回報 plotdb/maketext 有 50 個依賴漏洞 ( critical 3 / high 26 )


## 已上線 ( 2026-12-04 )

 - SEO: 首頁 title / description 以 text png / svg 為主; fancy 有自己的 title; 工具頁加 WebApplication 結構化資料; fancy / font-to-svg 補說明與 FAQ
 - 所有效果的一般連結 ( 收合在「More Resources」最後一張卡, 可搜尋名稱 / 標籤 ), 每個效果有 tags ( `effect.yaml` )
 - 手機: 套件 js 移到內容之後, 字型 font-display: swap, hero 拿掉進場動畫, scroll handler 節流, 收合編輯列 84px, cookie 列縮成一行
 - 下載對話框: Copy Image / Share Image ( 系統分享選單 ), loading.io 連結
 - editor 的 Size ( 社群尺寸 ), `/templates/` 與 6 個尺寸入口頁
 - 字型頁 `/font/` 與 `/font/<slug>/` ( backend render ), 首頁 `?font=` 讓所有效果改用該字型
 - 「More Resources」卡片 ( 截圖由 `tool/maketext/build-resource-shots.ls` 產生, 相關頁面改版後要重截 )
