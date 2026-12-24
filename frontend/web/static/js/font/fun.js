(function(){
  var input, boxes, near, fonts, load, sync, io, root, size, cards, btns, filter;
  input = document.getElementById('ff-input');
  boxes = Array.from(document.querySelectorAll('.ff-sample'));
  near = new Set();
  fonts = {};
  load = function(box){
    var k, p;
    k = box.dataset.key;
    p = fonts[k] || (fonts[k] = xfl.load({
      path: box.dataset.path,
      name: "ff-" + k
    }).then(function(font){
      box.parentNode.style.setProperty('--ff-font', "\"" + font.cssName + "\"");
      return font;
    }));
    box.classList.add('loading');
    return p.then(function(font){
      return font.sync(input.value + box.dataset.ex);
    })['catch'](function(){}).then(function(){
      box.classList.remove('loading');
      return box.classList.add('loaded');
    });
  };
  sync = function(){
    var v;
    v = input.value;
    boxes.map(function(it){
      it.querySelector('.ff-text').textContent = v;
      return it.querySelector('.ff-src').textContent = v;
    });
    return near.forEach(load);
  };
  input.addEventListener('input', sync);
  if (window.IntersectionObserver) {
    io = new IntersectionObserver(function(list){
      var i$, len$, e, results$ = [];
      for (i$ = 0, len$ = list.length; i$ < len$; ++i$) {
        e = list[i$];
        if (e.isIntersecting) {
          near.add(e.target);
          results$.push(load(e.target));
        } else {
          results$.push(near['delete'](e.target));
        }
      }
      return results$;
    }, {
      rootMargin: '300px 0px'
    });
    boxes.map(function(it){
      return io.observe(it);
    });
  } else {
    boxes.map(function(it){
      near.add(it);
      return load(it);
    });
  }
  root = document.querySelector('.ff');
  document.querySelector('.ff-orig input').addEventListener('change', function(){
    return root.classList.toggle('show-src', this.checked);
  });
  size = document.querySelector('.ff-size input');
  size.addEventListener('input', function(){
    return root.style.setProperty('--ff-size', size.value + "px");
  });
  cards = Array.from(document.querySelectorAll('.ff-card'));
  btns = Array.from(document.querySelectorAll('.ff-filter button'));
  filter = function(g){
    if (!btns.find(function(it){
      return it.dataset.fam === g;
    })) {
      g = '';
    }
    btns.map(function(it){
      return it.classList.toggle('active', it.dataset.fam === g);
    });
    cards.map(function(it){
      return it.classList.toggle('d-none', !!g && it.dataset.fam !== g);
    });
    return history.replaceState(null, '', g
      ? fam + "-" + g
      : location.pathname + location.search);
  };
  btns.map(function(b){
    return b.addEventListener('click', function(){
      return filter(b.dataset.fam);
    });
  });
  if (/^#fam-/.test(location.hash)) {
    return filter(location.hash.slice(5));
  }
})();