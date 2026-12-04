# 收藏 ( star ): 登入後可收藏效果, 首頁可只看收藏的效果. 後端見 backend/maketext/index.ls 的 /api/star
#
# - 收藏清單以 GET /api/star 取得, 未登入時是空的, 不需要 servebase core
# - 第一次按收藏時才載入 servebase core ( src/pug/modules/mt/core.pug ), 未登入就跳出登入面板.
#   core 也負責在 ld$.fetch 帶上 csrf token, 寫入 ( PUT / DELETE ) 前一定要先初始化
# - gallery 的項目會被 clusterize 依原始 html 重建, 收藏的標示不寫在 DOM 上,
#   而是產生一段 css ( 以 data-star 選擇 ), 重建後仍然有效
# 沒有 core 的頁面 ( /api/editor/0.1/ ) 不提供收藏
tpl = document.querySelector \#mt-core-scripts

style = document.createElement \style
document.head.appendChild style

star = window.mt-star = do
  list: []
  filter: \all
  has: (name) -> name in @list
  set: (list) ->
    @list = list
    style.textContent = list.map(-> "[data-star=\"#it\"]").join(',') + (if list.length => '{color:#f5b301 !important;opacity:1 !important}' else '')
    if (n = document.querySelector '[data-star-filter=starred] .mt-count') => n.textContent = list.length or ''
    # 收藏頁裡取消到一個不剩時顯示空的提示 ( 不跳回全部 )
    if @filter == \starred => @show \starred
  fetch: -> ld$.fetch \/api/star, {method: \GET}, {type: \json} .then (list = []) ~> @set list
  # servebase core ( 與登入面板的預載 ) 由 src/ls/user.ls 載入, 主選單的登入也用它
  core: -> mt-core.load!
  # 登入面板要串連載入多層 html / js / css; 事先建好 ( 不顯示, 已登入略過 ), 按收藏時就能馬上跳出.
  # 由 @servebase/auth 的 preload 處理 ( 從 bundle 一次載入, 見 src/ls/site.ls 的 auth.bundle )
  preload: -> mt-core.preload!
  toggle: (name) ->
    @core!
      .then (core) -> core.auth.ensure!
      # 剛登入時重新取得這個帳號的收藏
      .then ~> @fetch!
      .then ~>
        add = !@has(name)
        mt-track (if add => \star else \unstar), {effect: name}
        ld$.fetch "/api/star/#{encodeURIComponent name}", {method: (if add => \PUT else \DELETE)}, {type: \json}
          .then ~> @set(if add => @list ++ [name] else @list.filter(-> it != name))
      .catch (e) ->
        # 關掉登入面板時是 1000 ( 未登入 ), 不是錯誤
        if e and e.id == 1000 => return
        console.warn "[maketext] star:", e
  show: (filter) ->
    @filter = filter
    Array.from(document.querySelectorAll '[data-star-filter]').map -> it.classList.toggle \active, it.dataset.starFilter == filter
    editor.gallery.show(if filter == \starred => @list else null)
    if (n = document.querySelector \.mt-star-empty) => n.classList.toggle \d-none, !(filter == \starred and !@list.length)

if tpl =>
  if (n = document.querySelector '[data-star-filter=all] .mt-count') => n.textContent = [k for k, v of effects when !v.page].length
  # 篩選列捲過收合的編輯列 ( 84px, 同 gallery.styl ) 時固定在它下方; gallery 捲完後放開, 不蓋住下面的內容
  if (wrap = document.querySelector \.mt-star-filter-wrap) =>
    bar = wrap.querySelector \.mt-star-filter
    gallery = document.querySelector \#gallery
    document.addEventListener \scroll, (->
      bar.classList.toggle \fixed, (
        wrap.getBoundingClientRect!top < 84 and
        (!gallery or gallery.getBoundingClientRect!bottom > 84 + wrap.offsetHeight)
      )
    ), {passive: true}
  document.addEventListener \click, (e) ->
    if (n = e.target.closest '[data-star]') =>
      e.prevent-default!
      return star.toggle n.dataset.star
    if (n = e.target.closest '[data-star-filter]') =>
      e.prevent-default!
      star.show n.dataset.star-filter

  # 主選單的「Starred Effects」( /?starred=1 ): 取得清單後只顯示收藏, 捲到效果列表
  idle (->
    star.fetch!
      .then ->
        if !/[?&]starred=1/.test(location.search) => return
        star.show \starred
        document.querySelector(\.mt-star-filter-wrap)?scrollIntoView!
      .catch (e) -> console.warn "[maketext] star:", e
  ), 1000
  # 由主選單登入 / 登出 ( src/ls/user.ls ) 後重新取得收藏
  document.addEventListener \mt-user, -> star.fetch!catch (e) -> console.warn "[maketext] star:", e
  # 預載登入面板: 閒置時, 或游標移到收藏 / 篩選上時 ( 比閒置早就提前開始 )
  idle (-> star.preload!), 4000
  document.addEventListener \pointerover, (e) ->
    if e.target.closest('[data-star], [data-star-filter]') => star.preload!
