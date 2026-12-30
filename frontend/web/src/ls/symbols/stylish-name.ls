# 名字裝飾產生器 ( /symbols/stylish-name/, src/pug/symbols/stylish-name.pug )
#  - 輸入名字 → 套用選的字型 ( 英數字換成 unicode 的相似字元 ) → 放進每個裝飾 ( .mt-nm-tool 的 data-decos, %s 是名字 )
#  - 卡片是 .mt-sym[data-c], 複製與最近複製由 symbols/index.ls 處理
#  - 字型對照表複製自 src/ls/fancy/index.ls ( 只取適合名字的幾種, 不 import 以免載入整個 fancy 頁的程式 )
(->
  if !(tool = document.querySelector \.mt-nm-tool) => return
  input = tool.querySelector \input
  list = document.querySelector \.mt-nm-list
  decos = try JSON.parse(tool.dataset.decos) catch e => []
  sample = tool.dataset.sample or \Name

  abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  cp = -> String.fromCodePoint it
  # unicode 數學字母: 大寫起點 ( 小寫接在後面 ), 數字起點; holes 為 Letterlike Symbols 裡已有的字母
  math = (up, digit, holes = {}) ->
    m = {}
    for i from 0 til 52 => m[abc[i]] = cp(up + i)
    if digit => for i from 0 til 10 => m[abc[52 + i]] = cp(digit + i)
    m <<< holes
  # 以字串指定的對照表. 只給大寫則小寫用同一組
  chars = (upper, lower, digits) ->
    [u, l, d] = [upper, lower or upper, digits].map -> if it => Array.from(it) else null
    m = {}
    for i from 0 til 26 => m[abc[i]] = u[i]; m[abc[26 + i]] = l[i]
    if d => for i from 0 til 10 => m[abc[52 + i]] = d[i]
    m
  # 依碼位連續排列的字母: 大寫起點, 小寫起點 ( 沒有則用大寫 ), 數字 ( 字串 )
  range = (up, low, digits) ->
    m = {}
    for i from 0 til 26 => m[abc[i]] = cp(up + i); m[abc[26 + i]] = cp((low or up) + i)
    if digits => Array.from(digits).map (d, i) -> m[abc[52 + i]] = d
    m
  FONTS =
    plain: {}
    "bold-script": math 0x1D4D0
    bold: math 0x1D400, 0x1D7CE
    "bold-italic": math 0x1D468
    fraktur: math 0x1D504, null, {C: \ℭ, H: \ℌ, I: \ℑ, R: \ℜ, Z: \ℨ}
    double: math 0x1D538, 0x1D7D8, {C: \ℂ, H: \ℍ, N: \ℕ, P: \ℙ, Q: \ℚ, R: \ℝ, Z: \ℤ}
    "sans-bold": math 0x1D5D4, 0x1D7EC
    "small-caps": chars "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ"
    mono: math 0x1D670, 0x1D7F6
    wide: range 0xFF21, 0xFF41, "０１２３４５６７８９"
    circled: range 0x24B6, 0x24D0, "⓪①②③④⑤⑥⑦⑧⑨"
    "squared-dark": range 0x1F170
    asian: chars "卂乃匚刀乇下厶卄工丁长乚从𠘨口尸㔿尺丂丅凵リ山乂丫乙"
    "greek-lower": chars "αв¢∂єƒgнιנкℓмησρqяѕтυνωχуz"
    canadian: chars "ᗩᗷᑕᗪEᖴGᕼIᒍKᒪᗰᑎOᑭᑫᖇᔕTᑌᐯᗯ᙭Yᘔ"
  conv = (f, t) -> m = FONTS[f] or {}; Array.from(t).map(-> m[it] or it).join('')

  font = \plain
  cards = Array.from list.querySelectorAll \.mt-nm-card
  render = ->
    name = input.value.trim! or sample
    for b in tool.querySelectorAll \.mt-nm-font => b.querySelector(\.mt-nm-fs).textContent = conv(b.dataset.f, name)
    s = conv font, name
    if (pv = tool.querySelector \.mt-nm-preview) => pv.textContent = s
    # 卡片數量固定 ( 伺服器端已依 decos 產生 ), 只換內容
    for d, i in decos
      if !(b = cards[i]) => continue
      c = d.replace '%s', -> s
      b.dataset.c = c
      b.querySelector(\.mt-s2-c).textContent = c
  # 從名字產生器帶過來的名字 ( ?name= )
  if (q = new URLSearchParams(location.search).get(\name)) => input.value = q.slice(0, 40)
  input.addEventListener \input, render
  tool.querySelector(\.mt-nm-fonts).addEventListener \click, (e) ->
    if !(b = e.target.closest \.mt-nm-font) => return
    font := b.dataset.f
    for x in tool.querySelectorAll \.mt-nm-font
      x.classList.toggle \on, x == b
      x.setAttribute \aria-pressed, if x == b => \true else \false
    render!
  render!
)!
