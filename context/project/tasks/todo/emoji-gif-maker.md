# Emoji GIF Maker ( /emoji/ ) 規劃

參考: makeemoji.com ( 上傳圖 -> 所有效果同時即時預覽 -> 選一個下載; Discord / Slack / Twitch 尺寸與大小限制 )

## 定位: 跟 makeemoji 的差別

- makeemoji 以「上傳圖片」為主, **沒有打字做 emoji**. maketext 本來就是文字效果, 主打「文字 emoji」:
  LGTM / +1 / 收到 / 讚 / 已讀 / 下班 這類 Slack / Discord 很常用的字卡 emoji, 再加上動態效果.
- 也支援上傳圖片 ( 跟 makeemoji 一樣 ), 兩種來源共用同一組動態效果.
- 中文字型 ( @xlfont ) 是優勢, 英文市場之外, 台灣 LINE / Slack / Discord 社群也能用.
- 不用他們的範例圖 ( kekw / poggers 等是 Twitch 的 emote, 有版權 ), 範例自己做.

## 頁面與流程

/emoji/ ( static pug, 跟 /poster/ 一樣的做法; 先 beta, 不放 header / footer, noindex, 穩定後再開 )

1. 來源: [文字] [圖片] 兩個分頁
   - 文字: 輸入框 ( 可換行 ), 字型選擇器 ( 沿用 poster 的 ), 文字顏色 / 外框 / 背景 ( 透明或圓角底 ), 自動縮放填滿 128
     - 也可套用現有的文字效果 ( effect ) 當底圖: 先 render 成圖, 再加動態
   - 圖片: 上傳 / 拖放 / 貼上 ( png / jpg / webp / gif ), 裁切成正方形; gif 以 ImageDecoder 逐格解碼 ( download.ls 已有 decode-frames )
2. 效果格: 所有動態效果同時用小 canvas 即時預覽 ( 一個 rAF loop 畫全部 ), 點一個放到大預覽
3. 設定: 速度 / 方向 / 尺寸 / 顏色濾鏡 / 平台預設
4. 下載: 依平台預設輸出, 超過大小限制時自動降 ( 減色 -> 減格 -> 縮小 )

## 動態效果 ( 第一批, 每個都是 frame(t, ctx, src, opt) 的純函式 )

- 晃動 shake, 跳舞 jam, 傾斜 tilt, 彈跳 bounce, 放大衝臉 zoom, 旋轉 spin, 翻轉 flip,
  彩虹派對 party ( 色相循環 ), 心跳 heartbeat, 果凍 wobble, 閃爍 blink, 漂浮 float
- 文字專屬: 跑馬燈 marquee ( 長字串橫向捲動, 很適合 emoji ), 打字機 typing ( 逐字出現 ), 逐字跳動 wave, 彩虹字 rainbow
- 之後: 摸頭 pet ( 需要手的素材, 用 gen-poster-art.py 的方式自己生 ), 噴火 / 愛心 / 流汗 等貼紙疊加

## 輸出與平台預設

| 平台 | 尺寸 | 格式 | 限制 |
|---|---|---|---|
| Slack | 128 | GIF / PNG | 128 KB |
| Discord | 128 | GIF / WebP / PNG | 256 KB |
| Twitch | 112 / 56 / 28 一組 | GIF / PNG | 打包 zip |
| LINE 表情貼 | 180 | APNG / PNG | 300 KB ( 之後 ) |
| 自訂 | 任意 | GIF / WebP / APNG / MP4 | - |

- GIF: 沿用 gifenc ( /assets/lib/gifenc, download.ls 的 gifenc-load )
- 動態 WebP / MP4: 沿用 download.ls 的 sink
- zip: 沿用 download.ls 的無壓縮 zip
- GIF 只有全透明 / 不透明: 透明背景時邊緣做 matte ( 預設白, 可選深色給 Discord 深色模式 )

## 可沿用的程式

- download.ls: gifenc 載入, 動態 webp / mp4 sink, decode-frames, zip
- poster: 字型選擇器, 把文字效果 render 成圖 ( 文字轉路徑 ), 拖放上傳
- 盡量把共用部分抽到 src/ls/lib ( 或 module ), 不要複製一份

## 檔案

- src/pug/emoji/index.pug, src/ls/emoji/{index,motions,export}.ls, src/styl/mt/emoji.styl
- 範例素材: static/assets/emoji/ ( 範例文字 emoji 的設定 json, 自做的範例圖 )

## 分期

- **P1 ( MVP )**: 文字 + 圖片 ( 靜態 ) 來源, 12 + 4 個動態效果, 全部即時預覽, GIF 下載, Slack / Discord 預設 + 自動壓到限制內
- **P2**: GIF 輸入, WebP / APNG, Twitch 一組 zip, 貼紙疊加 ( 愛心 / 火 / 汗 ), 簡易去背 ( 以角落顏色 flood fill )
- **P3 ( SEO )**: 開放索引, 進 header / footer; 落地頁 /emoji/discord/, /emoji/slack/, /emoji/text/ ( 各自說明 + 平台表 + FAQ );
  常用字卡 emoji 範例頁 ( LGTM / +1 / 收到 ... 每個一頁, 可直接下載也可改 ), 先 20-30 個看成效, 不要一次大量產生空頁
- **之後**: AI 去背 ( 瀏覽器端模型偏大, 再評估 ), AI 生 emoji ( 跟 poster 一樣離線生素材, 不做線上生成 )

## 已定案 ( 2026-12-21 )

- 頁面一打開: 來源先選 emoji ( 預選一個常用的 ) 或上傳圖片; 文字欄有預設字, emoji + 文字一起做動態 ( emoji with text )
- 字型先給幾個常用的就好, 不接完整字型選擇器; 先不接 editor 的文字效果當底圖
- 網址先用 /emoji/ 單頁
- 基本動態效果與平台預設照上面的清單做
- emoji 圖來源: 用開源 emoji 圖 ( Noto Emoji, Apache 2.0 ), 不用系統字型畫 ( 各平台長不一樣, Apple 的圖不能散佈 )

## P1 進度 ( 2026-12-21 )

- 已做: src/pug/emoji/index.pug, src/ls/emoji/index.ls, src/styl/mt/emoji.styl; emoji 圖 113 個在 static/assets/emoji/noto ( svg, 加了 width / height 給 drawImage 用 )
- 字型: Lilita One / Luckiest Guy / Bangers / Permanent Marker / Fredoka / 粉圓 / 思源黑體 ( 900 ); 中文用 xlfont 分割字型 ( 路徑不帶 .ttf, sync 文字 ), 英文字型遇到中文時接粉圓
- 動態 12 + 文字 4 ( 波浪 / 彩虹 / 打字 / 跑馬燈 ) + 靜止; GIF 透明 ( rgba4444 + oneBitAlpha, 邊緣混亮 / 暗底 ), 超過限制依序減色 / 減格 / 縮小
- 還沒做: 圖片上傳的裁切 ( 目前 contain ), 中文介面, 手機版細修

## 相關: 顏文字 ( text emoji )

- 搜「text emoji」的人大多要的是顏文字, 由 /symbols/kaomoji/ 承接: title / desc 已加上 Text Emoji / Text Faces, 數量改 1500+
- 子分類頁已做 ( 13 頁, 定義在 kaomoji.yaml 的 subs / cats ): 大類收多組 ( 開心歡樂 / 愛心溫馨 / 難過哭哭 ... ), 標題用大家會搜的字. 共 51 組 1560 個, 主頁分 5 大類兩層顯示
- 顏文字小劇場 ( story mode, 獨立頁 /symbols/kaomoji/story/, src/ls/symbols/kaomoji-story.ls; 主頁只放入口與示範圖 ): 劇本在 kaomoji.yaml 的 stories, 左邊編輯每一格的顏文字與台詞, 右邊即時畫成多格漫畫 ( 可拖動 / 旋轉, 下載 PNG )
- 之後可再做: 每個分組內再加量 ( 到 40+ 個 )

## 下一步: 文字貼圖 ( text sticker )

- emoji 做完後做. 概念是文字效果, 但以貼圖風格為主 ( 粗白邊 + 陰影, 可去背下載 ), 參考 texteffectgenerator.com 的 sticker-text
- 多做幾類風格 ( 待規劃 )
