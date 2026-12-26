(function(){
  var bar, spy, go, links, targets, marks, cur, setActive, seen, lock, unlock, io, i$, len$, t, secs, last;
  bar = document.querySelector('.mt-sym-bar');
  spy = bar && bar.querySelector('.mt-ng2-toc');
  if (!spy) {
    return;
  }
  go = function(t){
    var top;
    top = t.id === 'landing'
      ? 0
      : t.getBoundingClientRect().top + window.pageYOffset - bar.offsetHeight - 12;
    return window.scrollTo({
      top: top,
      behavior: 'smooth'
    });
  };
  links = Array.from(spy.querySelectorAll('a[href^="#"]'));
  targets = links.map(function(it){
    return document.getElementById(it.getAttribute('href').slice(1));
  });
  marks = links.map(function(a, i){
    return !a.classList.contains('mt-sym-spy-x') && targets[i];
  });
  cur = null;
  setActive = function(i){
    var a;
    if (cur === i) {
      return;
    }
    if (cur != null) {
      links[cur].classList.remove('on');
      links[cur].removeAttribute('aria-current');
    }
    cur = i;
    a = links[i];
    a.classList.add('on');
    a.setAttribute('aria-current', 'true');
    if (spy.scrollWidth > spy.clientWidth + 1) {
      return spy.scrollTo({
        left: a.offsetLeft - (spy.clientWidth - a.offsetWidth) / 2,
        behavior: 'smooth'
      });
    }
  };
  seen = new Set();
  lock = null;
  unlock = function(){
    clearTimeout(lock);
    return lock = null;
  };
  if (window.IntersectionObserver) {
    io = new IntersectionObserver(function(es){
      var i$, len$, e, i;
      for (i$ = 0, len$ = es.length; i$ < len$; ++i$) {
        e = es[i$];
        if (e.isIntersecting) {
          seen.add(e.target);
        } else {
          seen['delete'](e.target);
        }
      }
      if (lock) {
        return;
      }
      for (i$ = links.length - 1; i$ >= 0; --i$) {
        i = i$;
        if (marks[i] && seen.has(marks[i])) {
          return setActive(i);
        }
      }
    }, {
      rootMargin: '-120px 0px -60% 0px'
    });
    for (i$ = 0, len$ = marks.length; i$ < len$; ++i$) {
      t = marks[i$];
      if (t) {
        io.observe(t);
      }
    }
    if ((secs = document.querySelectorAll('.mt-ng2-sec')).length) {
      last = secs[secs.length - 1];
      new IntersectionObserver(function(es){
        var e;
        e = es[es.length - 1];
        return spy.classList.toggle('is-off', !e.isIntersecting && e.boundingClientRect.top < 0);
      }).observe(last);
    }
  }
  window.addEventListener('scrollend', unlock);
  return spy.addEventListener('click', function(e){
    var a, i;
    if (!(a = e.target.closest('a')) || (i = links.indexOf(a)) < 0 || !targets[i]) {
      return;
    }
    e.preventDefault();
    clearTimeout(lock);
    lock = setTimeout(unlock, 1500);
    go(targets[i]);
    if (marks[i]) {
      setActive(i);
    }
    if (history.replaceState && targets[i].id !== 'landing') {
      return history.replaceState(null, '', a.getAttribute('href'));
    }
  });
})();