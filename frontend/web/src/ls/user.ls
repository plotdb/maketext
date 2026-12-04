# 登入: 頁首主選單右上角 ( src/pug/modules/mt/nav.pug ) 與 servebase core 的載入.
#
# - core ( 登入面板等, src/pug/modules/mt/core.pug, 放在 nav.pug ) 只在需要時才載入: 按登入 / 收藏 ( src/ls/editor/star.ls ),
#   游標移到登入按鈕上 ( 預載登入面板 ), 或上次是登入狀態 ( 閒置時載入, 確認是否仍登入 ).
# - 上次登入的名稱記在 localStorage ( mt-user ), 載入 core 之前先顯示, 不必等.
# - 登入 / 登出後在 document 發出 mt-user 事件 ( detail: user ), 例: 收藏重新取得清單
tpl = document.querySelector \#mt-core-scripts
HINT = \mt-user
hint = -> try localStorage.getItem(HINT) catch e => null
set-hint = (v) -> try (if v => localStorage.setItem(HINT, v) else localStorage.removeItem(HINT)) catch e => null

root = document.querySelector \.mt-nav-user
render = (name) ->
  if !root => return
  root.querySelector(\.mt-nav-login).classList.toggle \d-none, !!name
  root.querySelector(\.mt-nav-me).classList.toggle \d-none, !name
  root.querySelector(\.mt-nav-name).textContent = name or ''
# core 取得的使用者資訊 ( global )
update = (g = {}) ->
  user = g.user or {}
  name = if user.key => user.displayname or user.username or \me else null
  if name != hint! => set-hint name
  render name
  if root and user.key => root.querySelector(\.mt-nav-email).textContent = user.username or ''
  document.dispatchEvent new CustomEvent(\mt-user, {detail: (if user.key => user else null)})

window.mt-core = mt-core = do
  _p: null
  # servebase core, 第一次用到時才載入
  load: ->
    if @_p => return that
    if !tpl => return Promise.reject new Error "servebase core is not available on this page"
    @_p = new Promise (res, rej) ->
      s = document.createElement \script
      s.src = tpl.content.querySelector(\script).getAttribute \src
      s.onload = res
      s.onerror = rej
      document.body.appendChild s
    .then -> new Promise (res, rej) ->
      ldc.register <[core]>, ({core}) -> core.init!then -> res core
      # ldc 平常在 DOMContentLoaded 時初始化, 這裡是之後才載入的, 要自己呼叫
      ldc.init!
    .then (core) ->
      core.auth.on \update, update
      core.auth.get!then(update).then -> core
    .catch (e) ~>
      @_p = null
      Promise.reject e
  # 登入面板要串連載入多層 html / js / css; 事先建好 ( 不顯示, 已登入略過 ), 按的時候就能馬上跳出
  preload: -> @load!then((core) -> core.auth.preload!).catch (e) -> console.warn "[maketext] authpanel preload:", e
  login: ->
    @load!
      .then (core) -> core.auth.ensure!
      .catch (e) -> if !(e and e.id == 1000) => console.warn "[maketext] login:", e
  logout: ->
    @load!
      .then (core) -> core.auth.logout!
      .catch (e) -> console.warn "[maketext] logout:", e

if root and tpl =>
  render hint!
  root.querySelector(\.mt-nav-login).addEventListener \click, (e) ->
    e.preventDefault!
    if typeof(gtag) == \function => gtag \event, \login_open, {from: \nav}
    mt-core.login!
  root.querySelector(\.mt-nav-login).addEventListener \pointerover, -> mt-core.preload!
  root.querySelector(\.mt-nav-logout).addEventListener \click, (e) ->
    e.preventDefault!
    mt-core.logout!
  # 上次是登入狀態: 閒置時載入 core 確認 ( 登入逾時則改回登入按鈕 )
  if hint! =>
    run = -> if window.request-idle-callback => request-idle-callback (-> mt-core.load!catch(->)), {timeout: 4000} else set-timeout (-> mt-core.load!catch(->)), 2000
    if document.ready-state == \complete => run! else window.add-event-listener \load, run
else if root => root.classList.add \d-none
