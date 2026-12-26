# 名字產生器入口頁 ( src/pug/name-generator/index.pug ) 的目錄: 標示目前捲到的段落 / 小分組, 點了捲到該處 ( 扣掉固定的那列 )
# 樣式沿用符號頁的分類選單 ( .mt-sym-spy, styl/mt/site/symbols.styl ). 段落包著小分組, 同時看得到時取後面的 ( 較深的那層 )
(->
  bar = document.querySelector \.mt-sym-bar
  spy = bar and bar.querySelector \.mt-ng2-toc
  if !spy => return
  go = (t) ->
    top = if t.id == \landing => 0 else t.getBoundingClientRect!top + window.pageYOffset - bar.offsetHeight - 12
    window.scrollTo {top, behavior: \smooth}
  links = Array.from(spy.querySelectorAll 'a[href^="#"]')
  targets = links.map -> document.getElementById it.getAttribute(\href).slice(1)
  # 回到上面 / 說明 ( .mt-sym-spy-x ) 不標示
  marks = links.map (a, i) -> !a.classList.contains(\mt-sym-spy-x) and targets[i]
  cur = null
  set-active = (i) ->
    if cur == i => return
    if cur? => links[cur].classList.remove \on; links[cur].removeAttribute \aria-current
    cur := i
    a = links[i]
    a.classList.add \on
    a.setAttribute \aria-current, \true
    if spy.scrollWidth > spy.clientWidth + 1 => spy.scrollTo {left: a.offsetLeft - (spy.clientWidth - a.offsetWidth) / 2, behavior: \smooth}
  seen = new Set!
  # 點目錄捲動時, 途中經過的不標示 ( 捲完或 1.5 秒後恢復 )
  lock = null
  unlock = -> clearTimeout lock; lock := null
  if window.IntersectionObserver
    io = new IntersectionObserver (es) ->
      for e in es => if e.isIntersecting => seen.add e.target else seen.delete e.target
      if lock => return
      for i from links.length - 1 to 0 by -1 => if marks[i] and seen.has(marks[i]) => return set-active i
    , {rootMargin: '-120px 0px -60% 0px'}
    for t in marks => if t => io.observe t
    # 捲到頁尾說明時, 桌機左側的目錄淡出
    if (secs = document.querySelectorAll \.mt-ng2-sec).length
      last = secs[secs.length - 1]
      new IntersectionObserver((es) ->
        e = es[* - 1]
        spy.classList.toggle \is-off, (!e.isIntersecting and e.boundingClientRect.top < 0)
      ).observe last
  window.addEventListener \scrollend, unlock
  spy.addEventListener \click, (e) ->
    if !(a = e.target.closest \a) or (i = links.indexOf a) < 0 or !targets[i] => return
    e.preventDefault!
    clearTimeout lock
    lock := set-timeout unlock, 1500
    go targets[i]
    if marks[i] => set-active i
    if history.replaceState and targets[i].id != \landing => history.replaceState null, '', a.getAttribute(\href)
)!
