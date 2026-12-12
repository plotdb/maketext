(function(){
  var input, samples, PHRASES, fit, fitAll, sync, load, boxes, io, cards, btns, filter;
  input = document.getElementById('fm-home-input');
  samples = Array.from(document.querySelectorAll('.fm-home-sample span'));
  PHRASES = ['Hello World', 'Game Over', 'Sweet Dreams', 'Coffee Break', 'Big Sale', 'Summer Vibes', 'Pixel Art', 'Happy Birthday', 'Good Vibes Only', 'Retro Wave', 'Night Club', 'Level Up', 'Jelly Bean', 'Candy Shop', 'Neon City', 'Open 24H', 'Lucky Star', 'Popcorn!', 'Cool Kids', 'Bon Voyage', 'Yummy!', 'Moonlight', 'Rock & Roll', 'Magic Hour', 'Party Time', 'Let\'s Go!', 'Fresh Juice', 'Ice Cream', 'Arcade', 'Groovy'];
  fit = function(span){
    var box, size, h, results$ = [];
    box = span.parentNode;
    span.style.fontSize = '';
    size = parseFloat(getComputedStyle(span).fontSize);
    h = box.clientHeight - 16;
    while (size > 14 && (span.offsetHeight > h || span.offsetWidth > box.clientWidth - 24)) {
      results$.push(span.style.fontSize = (size = Math.floor(size * 0.9)) + "px");
    }
    return results$;
  };
  fitAll = function(){
    return samples.filter(function(it){
      return it.parentNode.classList.contains('loaded');
    }).map(fit);
  };
  sync = function(){
    var t;
    t = input.value || 'ANY TEXT ANY PLACE';
    samples.map(function(it){
      return it.textContent = t;
    });
    return fitAll();
  };
  input.addEventListener('input', sync);
  window.addEventListener('resize', fitAll);
  load = function(box){
    var f;
    f = new FontFace("fm-show-" + box.dataset.key, "url(" + box.dataset.src + ")");
    return f.load().then(function(){
      document.fonts.add(f);
      box.style.fontFamily = "fm-show-" + box.dataset.key;
      box.classList.add('loaded');
      return fit(box.firstChild);
    })['catch'](function(){
      return box.classList.add('loaded');
    });
  };
  boxes = Array.from(document.querySelectorAll('.fm-home-sample'));
  if (window.IntersectionObserver) {
    io = new IntersectionObserver(function(list){
      var i$, len$, e, results$ = [];
      for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
        e = list[i$];
        if (e.isIntersecting) {
          io.unobserve(e.target);
          results$.push(load(e.target));
        }
      }
      return results$;
    }, {
      rootMargin: '400px 0px'
    });
    boxes.map(function(it){
      return io.observe(it);
    });
  } else {
    boxes.map(load);
  }
  cards = Array.from(document.querySelectorAll('.fm-home-card'));
  btns = Array.from(document.querySelectorAll('.fm-home-filter button'));
  filter = function(g){
    if (!btns.find(function(it){
      return it.dataset.group === g;
    })) {
      g = '';
    }
    btns.map(function(it){
      return it.classList.toggle('active', it.dataset.group === g);
    });
    cards.map(function(it){
      return it.classList.toggle('d-none', !!g && it.dataset.group !== g);
    });
    return history.replaceState(null, '', g
      ? "#" + g
      : location.pathname + location.search);
  };
  btns.map(function(b){
    return b.addEventListener('click', function(){
      return filter(b.dataset.group);
    });
  });
  if (location.hash) {
    filter(location.hash.slice(1));
  }
  return document.querySelector('.fm-home-dice').addEventListener('click', function(){
    var t;
    while ((t = PHRASES[Math.floor(Math.random() * PHRASES.length)]) === input.value) {
      0;
    }
    input.value = t;
    return sync();
  });
})();