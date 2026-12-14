# emoji 頁 ( /symbols/emoji/, src/pug/symbols/emoji.pug ) 的膚色. 點 emoji 複製 / 最近複製 / 找符號 / 排序 / 分組由 symbols/index.ls 處理
#  - 膚色 ( 在上方控制列 ): 有 data-sk ( 五種膚色變體, 空白分隔 ) 的 emoji 換成選的膚色 ( 改 data-c 與文字 ), 選擇存在 localStorage ( mt-emo-tone )
(->
  if !(box = document.querySelector \.mt-emo-tones) => return
  KEY = \mt-emo-tone
  sks = Array.from document.querySelectorAll '.mt-emo[data-sk]'
  tones = Array.from box.querySelectorAll \.mt-emo-tone
  set-tone = (i) ->
    for n in sks
      if !n.dataset.c0 => n.dataset.c0 = n.dataset.c
      c = if i > 0 => (n.dataset.sk.split(' ')[i - 1] or n.dataset.c0) else n.dataset.c0
      if n.dataset.c != c => n.dataset.c = c; n.textContent = c
    for b in tones
      act = +b.dataset.tone == i
      b.classList.toggle \on, act
      b.setAttribute \aria-checked, if act => \true else \false
  box.addEventListener \click, (e) ->
    if !(b = e.target.closest \.mt-emo-tone) => return
    i = +b.dataset.tone
    set-tone i
    try localStorage.setItem KEY, "#i" catch e
  saved = try +(localStorage.getItem(KEY) or 0) catch e => 0
  if saved > 0 and saved < 6 => set-tone saved
)!
