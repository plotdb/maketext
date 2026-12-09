// 通用 WebGL2 / SDF 工具 ( 取自 bindo.la 的擲筊展示, 與場景無關, 其他頁面可直接 import ). 整體用法見 ./stage.js 檔頭
// WebGL2 全螢幕三角形 + 場景 shader 快取
import {VS, buildShader} from './glsl-common.js';

export function makeRenderer(canvas, onError) {
  var gl = canvas.getContext('webgl2', {antialias: false});
  if(!gl) { throw new Error('瀏覽器不支援 WebGL2'); }
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var cache = {}, cur = null;

  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      var log = gl.getShaderInfoLog(s);
      // 附上出錯行的原始碼, 方便除錯
      var lines = src.split('\n');
      var m = /ERROR: \d+:(\d+)/.exec(log);
      if(m) { log += '\n> ' + lines[+m[1] - 1]; }
      throw new Error(log);
    }
    return s;
  }

  function use(scene) {
    if(!cache[scene.id]) {
      var p = gl.createProgram();
      try {
        gl.attachShader(p, compile(gl.VERTEX_SHADER, VS));
        gl.attachShader(p, compile(gl.FRAGMENT_SHADER, buildShader(scene.glsl)));
      } catch(e) {
        if(onError) { onError(e); }
        throw e;
      }
      gl.linkProgram(p);
      cache[scene.id] = {prog: p, loc: {}};
    }
    cur = cache[scene.id];
    gl.useProgram(cur.prog);
    var a = gl.getAttribLocation(cur.prog, 'aPos');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  }

  function loc(name) {
    if(!(name in cur.loc)) { cur.loc[name] = gl.getUniformLocation(cur.prog, name); }
    return cur.loc[name];
  }

  /* 設定 uniform. type: 1f, 1i, 2f, 3f, 3fv / 4fv ( vec 陣列 ), m3v ( mat3 陣列, 傳 row-major 會變成轉置 ) */
  function set(name, type, v) {
    var l = loc(name);
    if(l == null) { return; }
    if(type == '1f') { gl.uniform1f(l, v); }
    else if(type == '1i') { gl.uniform1i(l, v); }
    else if(type == '2f') { gl.uniform2f(l, v[0], v[1]); }
    else if(type == '3f') { gl.uniform3f(l, v[0], v[1], v[2]); }
    else if(type == '4f') { gl.uniform4f(l, v[0], v[1], v[2], v[3]); }
    else if(type == '1fv') { gl.uniform1fv(l, v); }
    else if(type == '3fv') { gl.uniform3fv(l, v); }
    else if(type == '4fv') { gl.uniform4fv(l, v); }
    else if(type == 'm3v') { gl.uniformMatrix3fv(l, false, v); }
  }

  // 以 canvas 建立貼圖 ( 同名只上傳一次; source.dirty 為真時重新上傳 ), 綁到指定 texture unit
  var textures = {};
  function texture(name, source, unit) {
    unit = unit || 0;
    if(!textures[name] || source.dirty) {
      source.dirty = false;
      var t = textures[name] || gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      textures[name] = t;
    }
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, textures[name]);
    var l = loc(name);
    if(l != null) { gl.uniform1i(l, unit); }
  }

  function resize(w, h) {
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  }

  function draw() { gl.drawArrays(gl.TRIANGLES, 0, 3); }

  return {gl: gl, use: use, set: set, texture: texture, draw: draw, resize: resize, canvas: canvas};
}
