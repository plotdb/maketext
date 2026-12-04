var tpl, HINT, hint, setHint, root, render, update, mtCore, run;
tpl = document.querySelector('#mt-core-scripts');
HINT = 'mt-user';
hint = function(){
  var e;
  try {
    return localStorage.getItem(HINT);
  } catch (e$) {
    e = e$;
    return null;
  }
};
setHint = function(v){
  var e;
  try {
    if (v) {
      return localStorage.setItem(HINT, v);
    } else {
      return localStorage.removeItem(HINT);
    }
  } catch (e$) {
    e = e$;
    return null;
  }
};
root = document.querySelector('.mt-nav-user');
render = function(name){
  if (!root) {
    return;
  }
  root.querySelector('.mt-nav-login').classList.toggle('d-none', !!name);
  root.querySelector('.mt-nav-me').classList.toggle('d-none', !name);
  return root.querySelector('.mt-nav-name').textContent = name || '';
};
update = function(g){
  var user, name;
  g == null && (g = {});
  user = g.user || {};
  name = user.key ? user.displayname || user.username || 'me' : null;
  if (name !== hint()) {
    setHint(name);
  }
  render(name);
  if (root && user.key) {
    root.querySelector('.mt-nav-email').textContent = user.username || '';
  }
  return document.dispatchEvent(new CustomEvent('mt-user', {
    detail: user.key ? user : null
  }));
};
window.mtCore = mtCore = {
  _p: null,
  load: function(){
    var that;
    if (that = this._p) {
      return that;
    }
    if (!tpl) {
      return Promise.reject(new Error("servebase core is not available on this page"));
    }
    return this._p = new Promise(function(res, rej){
      var s;
      s = document.createElement('script');
      s.src = tpl.content.querySelector('script').getAttribute('src');
      s.onload = res;
      s.onerror = rej;
      return document.body.appendChild(s);
    }).then(function(){
      var this$ = this;
      return new Promise(function(res, rej){
        ldc.register(['core'], function(arg$){
          var core;
          core = arg$.core;
          return core.init().then(function(){
            return res(core);
          });
        });
        return ldc.init();
      }).then(function(core){
        core.auth.on('update', update);
        return core.auth.get().then(update).then(function(){
          return core;
        });
      })['catch'](function(e){
        this$._p = null;
        return Promise.reject(e);
      });
    });
  },
  preload: function(){
    return this.load().then(function(core){
      return core.auth.preload();
    })['catch'](function(e){
      return console.warn("[maketext] authpanel preload:", e);
    });
  },
  login: function(){
    return this.load().then(function(core){
      return core.auth.ensure();
    })['catch'](function(e){
      if (!(e && e.id === 1000)) {
        return console.warn("[maketext] login:", e);
      }
    });
  },
  logout: function(){
    return this.load().then(function(core){
      return core.auth.logout();
    })['catch'](function(e){
      return console.warn("[maketext] logout:", e);
    });
  }
};
if (root && tpl) {
  render(hint());
  root.querySelector('.mt-nav-login').addEventListener('click', function(e){
    e.preventDefault();
    if (typeof gtag === 'function') {
      gtag('event', 'login_open', {
        from: 'nav'
      });
    }
    return mtCore.login();
  });
  root.querySelector('.mt-nav-login').addEventListener('pointerover', function(){
    return mtCore.preload();
  });
  root.querySelector('.mt-nav-logout').addEventListener('click', function(e){
    e.preventDefault();
    return mtCore.logout();
  });
  if (hint()) {
    run = function(){
      if (window.requestIdleCallback) {
        return requestIdleCallback(function(){
          return mtCore.load()['catch'](function(){});
        }, {
          timeout: 4000
        });
      } else {
        return setTimeout(function(){
          return mtCore.load()['catch'](function(){});
        }, 2000);
      }
    };
    if (document.readyState === 'complete') {
      run();
    } else {
      window.addEventListener('load', run);
    }
  }
} else if (root) {
  root.classList.add('d-none');
}