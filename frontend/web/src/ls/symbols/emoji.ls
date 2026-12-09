# emoji 頁 ( /symbols/emoji/, src/pug/symbols/emoji.pug ) 的膚色與複製框. 點 emoji 複製 / 最近複製 / 搜尋由 symbols/index.ls 處理
#  - 膚色: 有 data-sk ( 五種膚色變體, 空白分隔 ) 的 emoji 換成選的膚色 ( 改 data-c 與文字 ), 選擇存在 localStorage ( mt-emo-tone )
#  - 複製框: 點 emoji 時加到游標位置 ( 沒點過框就加在最後 ), 可直接編輯, 全部複製 / 刪除最後一個 / 清除
(->
  if !(dock = document.querySelector \.mt-emo-dock) => return
  KEY = \mt-emo-tone
  box = dock.querySelector \textarea
  # 頁面下方的提示 ( symbols/index.ls ) 避開複製框
  document.body.classList.add \mt-emo-on

  # 膚色
  sks = Array.from document.querySelectorAll '.mt-emo[data-sk]'
  tones = Array.from dock.querySelectorAll \.mt-emo-tone
  set-tone = (i) ->
    for n in sks
      if !n.dataset.c0 => n.dataset.c0 = n.dataset.c
      c = if i > 0 => (n.dataset.sk.split(' ')[i - 1] or n.dataset.c0) else n.dataset.c0
      if n.dataset.c != c => n.dataset.c = c; n.textContent = c
    for b in tones
      act = +b.dataset.tone == i
      b.classList.toggle \on, act
      b.setAttribute \aria-checked, if act => \true else \false
  dock.querySelector(\.mt-emo-tones).addEventListener \click, (e) ->
    if !(b = e.target.closest \.mt-emo-tone) => return
    i = +b.dataset.tone
    set-tone i
    try localStorage.setItem KEY, "#i" catch e
  saved = try +(localStorage.getItem(KEY) or 0) catch e => 0
  if saved > 0 and saved < 6 => set-tone saved

  # 複製框: 記住游標位置 ( 點 emoji 時框已失去焦點 )
  pos = null
  keep = -> pos := box.selectionEnd
  for ev in <[keyup click input select]> => box.addEventListener ev, keep
  fit = ->
    box.style.height = \auto
    box.style.height = "#{Math.min(box.scrollHeight + 2, 120)}px"
  box.addEventListener \input, fit
  document.addEventListener \click, (e) ->
    if !(n = e.target.closest '.mt-emo[data-c]') => return
    v = box.value
    p = if pos? and pos <= v.length => pos else v.length
    box.value = v.slice(0, p) + n.dataset.c + v.slice(p)
    pos := p + n.dataset.c.length
    fit!
    box.scrollTop = box.scrollHeight

  # 複製整個框 ( 不支援 clipboard API 時選取框內文字以 execCommand 複製 )
  copy-btn = dock.querySelector \.mt-emo-copy
  label = copy-btn.innerHTML
  flash = (txt) ->
    copy-btn.textContent = txt
    set-timeout (-> copy-btn.innerHTML = label), 1200
  copy-btn.addEventListener \click, ->
    if !box.value => return box.focus!
    done = -> flash dock.dataset.copied
    fail = -> box.select!; flash dock.dataset.failed
    if navigator.clipboard and window.isSecureContext =>
      navigator.clipboard.writeText(box.value).then(done).catch(fail)
    else
      box.select!
      if (try document.execCommand \copy catch e => false) => done! else fail!
    if typeof(gtag) == \function => gtag \event, \emoji_box_copy, {count: Array.from(box.value).length}

  # 刪除最後一個 ( 以字素為單位, 組合的 emoji 不會被拆開 )
  dock.querySelector(\.mt-emo-back).addEventListener \click, ->
    v = box.value
    parts = if window.Intl and Intl.Segmenter => Array.from(new Intl.Segmenter!segment(v)).map(-> it.segment) else Array.from(v)
    parts.pop!
    box.value = parts.join ''
    pos := box.value.length
    fit!
  dock.querySelector(\.mt-emo-clear).addEventListener \click, ->
    box.value = ''
    pos := null
    fit!
)!
