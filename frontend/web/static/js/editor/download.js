var loadFont, safeName, crcTable, crc32, zipBlob, busy, toFile, canCopy, canShare, RASTER, backgroundColor, backgroundOf, blobToDataurl, gifenc, gifencLoad, gifBlob, loadImage, dataurlCache, inlineImages, patternFrames, decodeFrames, ANIMATED, mediabunny, mediabunnyLoad, videoSink, webpAnimate;
loadFont = function(){
  return mtFont.of(editor.effects.type).then(function(f){
    return f.getotf();
  }).then(function(otf){
    return {
      getD: function(lines, arg$){
        var fontSize, spacing, ref$;
        fontSize = arg$.fontSize, spacing = (ref$ = arg$.spacing) != null ? ref$ : 0;
        return lines.map(function(line, i){
          var y, x, scale, glyphs, pos, i$, len$, j, g;
          y = i * fontSize * mtTextStyle.lineHeight;
          if (!spacing) {
            x = -otf.getAdvanceWidth(line, fontSize) / 2;
            return otf.getPath(line, x, y, fontSize).toPathData();
          }
          scale = fontSize / otf.unitsPerEm;
          glyphs = otf.stringToGlyphs(line);
          pos = [];
          x = 0;
          for (i$ = 0, len$ = glyphs.length; i$ < len$; ++i$) {
            j = i$;
            g = glyphs[i$];
            if (j > 0) {
              x += spacing + otf.getKerningValue(glyphs[j - 1], g) * scale;
            }
            pos.push(x);
            x += (g.advanceWidth || 0) * scale;
          }
          return glyphs.map(function(g, j){
            return g.getPath(pos[j] - x / 2, y, fontSize).toPathData();
          }).join(' ');
        }).join(' ');
      }
    };
  });
};
window.convert = {
  prepare: function(fit){
    return new Promise(function(res, rej){
      var live, box, ref$, scale, svg, n, svgWidth, feImages, style, node;
      live = document.querySelector('#cooltext svg');
      box = mtFrame.box(live) || {
        x: 0,
        y: 0,
        width: 500,
        height: 150
      };
      if (fit && !mtFrame.size()) {
        box = (ref$ = {
          x: box.x + (box.width - fit.width) / 2,
          y: box.y + (box.height - fit.height) / 2
        }, ref$.width = fit.width, ref$.height = fit.height, ref$);
      }
      scale = +mtFrame.opt.scale || 1;
      svg = live.cloneNode(true);
      svg.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns:xlink', 'http://www.w3.org/1999/xlink');
      if (n = svg.querySelector('.mt-crop')) {
        n.remove();
      }
      if (mtPattern.cur && (n = svg.querySelector('pattern image'))) {
        n.setAttribute('href', mtPattern.cur.url);
      }
      svgWidth = document.querySelector('#cooltext').getBoundingClientRect().width;
      svg.setAttribute('width', svgWidth + "px");
      svg.setAttribute('height', '170px');
      feImages = Array.from(svg.querySelectorAll('feImage')).map(function(d, i){
        var href, ret;
        href = d.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || d.getAttribute('href');
        ret = /^(data:image\/svg\+xml[^,]*?),([^]+)$/gm.exec(href);
        if (ret && !/base64/.exec(ret[1])) {
          href = ret[1] + ";base64," + btoa(ret[2]);
          return d.setAttributeNS('http://www.w3.org/1999/xlink', 'href', href);
        }
      });
      style = document.createElement("style");
      style.textContent = "text {\n  font-size: 64px;\n  font-family: Arial Black;\n  dominant-baseline: central;\n  text-anchor: middle;\n}";
      svg.appendChild(style);
      node = document.querySelector('#svg-work-area');
      if (!node) {
        node = document.createElement("div");
        node.setAttribute('id', 'svg-work-area');
        document.body.appendChild(node);
      }
      node.appendChild(svg);
      return Promise.all([loadFont(), inlineImages(svg)]).then(function(arg$){
        var tts;
        tts = arg$[0];
        return Array.from(svg.querySelectorAll('text')).map(function(text, i){
          var textbox, fontSize, lines, textValue, spacing, d, g1, g2, path, parent, i$, ref$, len$, name, that, pbox, x, y, width, height;
          textbox = text.getBBox();
          fontSize = getComputedStyle(text).fontSize;
          fontSize = +(/(\d+)/.exec(fontSize) || [0, 64])[1];
          lines = mtTextLines(text);
          textValue = lines.join(' ').trim() || 'Hello World';
          spacing = parseFloat(getComputedStyle(text).letterSpacing) || 0;
          d = tts.getD(lines, {
            fontSize: fontSize,
            spacing: spacing
          });
          g1 = document.createElementNS("http://www.w3.org/2000/svg", "g");
          g2 = document.createElementNS("http://www.w3.org/2000/svg", "g");
          path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          parent = text.parentNode;
          path.setAttribute('d', d);
          for (i$ = 0, len$ = (ref$ = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linejoin', 'paint-order', 'mask']).length; i$ < len$; ++i$) {
            name = ref$[i$];
            if (that = text.getAttribute(name)) {
              path.setAttribute(name, that);
            }
          }
          parent.insertBefore(g1, text);
          g1.appendChild(g2);
          g2.appendChild(path);
          if (that = text.getAttribute('filter')) {
            g1.setAttribute('filter', that);
          }
          if (that = text.getAttribute('transform')) {
            g1.setAttribute('transform', that);
          }
          parent.removeChild(text);
          pbox = path.getBBox();
          x = -path.getBBox().width * 0.5 - path.getBBox().x + textbox.width * 0.5 + textbox.x;
          y = -path.getBBox().height * 0.5 - path.getBBox().y + textbox.height * 0.5 + textbox.y;
          g2.setAttribute("transform", "translate(" + x + ", " + y + ")");
          ref$ = (that = mtFrame.size())
            ? [that.w, that.h]
            : [box.width, box.height].map(function(it){
              return Math.round(it * scale);
            }), width = ref$[0], height = ref$[1];
          svg.setAttribute('viewBox', [box.x, box.y, box.width, box.height].join(' '));
          svg.setAttribute('preserveAspectRatio', 'xMidYMid');
          svg.setAttribute('width', width + "px");
          svg.setAttribute('height', height + "px");
          return res({
            svg: svg,
            text: textValue,
            width: width,
            height: height
          });
        });
      });
    });
  },
  download: function(option){
    var that, blob, url, img, video, filename, x$, root, ref$;
    option == null && (option = {});
    busy(null);
    $('#download').modal('show');
    if (that = option.blob) {
      blob = that;
    } else if (option.content) {
      blob = new Blob([option.content], {
        type: option.type
      });
    } else {
      null;
    }
    url = URL.createObjectURL(blob);
    img = document.querySelector('#download img');
    video = document.querySelector('#download video');
    img.classList.toggle('d-none', !!option.video);
    video.classList.toggle('d-none', !option.video);
    if (option.video) {
      video.src = url;
    } else {
      video.removeAttribute('src');
      img.setAttribute('src', option.preview || url);
    }
    filename = (option.name || 'output') + "." + (option.postfix || 'png');
    x$ = document.querySelector('#download .mt-download-save');
    x$.setAttribute('href', url);
    x$.setAttribute('download', filename);
    this._file = {
      blob: blob,
      type: blob.type || option.type,
      name: filename.replace(/[\\\/:*?"<>|\r\n]+/g, ' ').trim() || "output.png"
    };
    root = document.querySelector('#download');
    root.querySelector('.mt-download-copy').classList.toggle('d-none', !canCopy(this._file.type));
    root.querySelector('.mt-download-share').classList.toggle('d-none', !canShare(this._file));
    return maketext.editor.fire('image.ready', (ref$ = {
      url: url
    }, ref$.name = option.name, ref$.type = option.type, ref$.dataurl = option.dataurl, ref$));
  },
  copy: function(){
    var f, btn, ref$;
    if (!(f = this._file)) {
      return;
    }
    mtTrack('copy_image', {
      effect: editor.effects.type,
      type: f.type
    });
    btn = document.querySelector('#download .mt-download-copy');
    return navigator.clipboard.write([new ClipboardItem((ref$ = {}, ref$[f.type + ""] = f.blob, ref$))]).then(function(){
      btn.classList.add('tip-on');
      return setTimeout(function(){
        return btn.classList.remove('tip-on');
      }, 1200);
    })['catch'](function(e){
      return console.warn("[maketext] copy:", e);
    });
  },
  share: function(){
    var f;
    if (!(f = this._file)) {
      return;
    }
    mtTrack('share_image', {
      effect: editor.effects.type,
      type: f.type
    });
    return navigator.share({
      files: [toFile(f)]
    })['catch'](function(e){
      if (e && e.name !== 'AbortError') {
        return console.warn("[maketext] share:", e);
      }
    });
  },
  svg: function(){
    var local, this$ = this;
    mtTrack('download', {
      format: 'svg',
      effect: editor.effects.type
    });
    local = {};
    return this.prepare().then(function(ret){
      ret == null && (ret = {});
      local.svg = ret.svg;
      local.text = ret.text;
      local.width = ret.width;
      local.height = ret.height;
      return smiltool.svgToDataurl("<?xml version=\"1.0\" encoding=\"utf-8\"?>" + local.svg.outerHTML);
    }).then(function(it){
      var ref$;
      return this$.download((ref$ = {
        dataurl: it,
        name: local.text,
        content: local.svg.outerHTML,
        type: 'image/svg+xml',
        postfix: 'svg'
      }, ref$.width = local.width, ref$.height = local.height, ref$));
    });
  },
  code: function(){
    var root, textarea;
    mtTrack('download', {
      format: 'code',
      effect: editor.effects.type
    });
    root = document.querySelector('#svg-code-panel');
    this._codeLdcv = this._codeLdcv || new ldcover({
      root: root
    });
    textarea = root.querySelector('textarea');
    textarea.value = '';
    this._codeLdcv.toggle(true);
    return this.prepare().then(function(arg$){
      var svg;
      svg = arg$.svg;
      Array.from(svg.querySelectorAll('style')).map(function(it){
        return it.remove();
      });
      textarea.value = svg.outerHTML;
      return svg.remove();
    });
  },
  codeCopy: function(){
    var root, textarea, p;
    root = document.querySelector('#svg-code-panel');
    textarea = root.querySelector('textarea');
    p = navigator.clipboard
      ? navigator.clipboard.writeText(textarea.value)
      : (textarea.select(), Promise.resolve(document.execCommand('copy')));
    return p.then(function(){
      var btn;
      btn = root.querySelector('.mt-svg-code-copy');
      btn.classList.add('tip-on');
      return setTimeout(function(){
        return btn.classList.remove('tip-on');
      }, 1200);
    });
  },
  png: function(){
    return this.raster('png');
  },
  raster: function(format){
    var fmt, local, this$ = this;
    format == null && (format = 'png');
    if (!(fmt = RASTER[format])) {
      return;
    }
    if ((format === 'gif' || format === 'webp') && mtPattern.cur && window.ImageDecoder) {
      return this.animated(format);
    }
    mtTrack('download', {
      format: format,
      effect: editor.effects.type
    });
    local = {};
    return this.prepare().then(function(arg$){
      var svg, text, width, height;
      svg = arg$.svg, text = arg$.text, width = arg$.width, height = arg$.height;
      local.text = text;
      local.width = width;
      local.height = height;
      return smiltool.svgToDataurl(svg.outerHTML);
    }).then(function(url){
      return new Promise(function(res, rej){
        var img;
        img = new Image();
        img.onload = function(){
          return res(img);
        };
        img.onerror = rej;
        return img.src = url;
      }).then(function(img){
        var canvas, ctx;
        canvas = document.createElement('canvas');
        canvas.width = local.width;
        canvas.height = local.height;
        ctx = canvas.getContext('2d');
        if (fmt.opaque) {
          ctx.fillStyle = backgroundColor();
          ctx.fillRect(0, 0, local.width, local.height);
        }
        ctx.drawImage(img, 0, 0, local.width, local.height);
        if (format === 'gif') {
          return gifBlob(ctx, local.width, local.height);
        }
        return new Promise(function(res){
          return canvas.toBlob(res, fmt.type, 0.92);
        });
      }).then(function(blob){
        return blobToDataurl(blob).then(function(dataurl){
          return {
            blob: blob,
            dataurl: dataurl
          };
        });
      });
    }).then(function(arg$){
      var blob, dataurl, ref$;
      blob = arg$.blob, dataurl = arg$.dataurl;
      return this$.download((ref$ = {
        dataurl: dataurl,
        blob: blob,
        name: local.text,
        postfix: fmt.ext,
        type: fmt.type
      }, ref$.width = local.width, ref$.height = local.height, ref$));
    });
  },
  video: function(format){
    if (mtPattern.cur) {
      return this.animated(format);
    }
  },
  animated: function(format){
    var fmt, progress, local, this$ = this;
    mtTrack('download', {
      format: format,
      effect: editor.effects.type,
      animated: true
    });
    fmt = ANIMATED[format];
    progress = busy;
    $('#download').modal('show');
    document.querySelector('#download img').removeAttribute('src');
    progress("rendering ...", 0);
    local = {};
    return Promise.all([this.prepare(), decodeFrames(mtPattern.cur.url)]).then(function(arg$){
      var ref$, svg, text, width, height, frames, total, canvas, ctx, bk, image;
      ref$ = arg$[0], svg = ref$.svg, text = ref$.text, width = ref$.width, height = ref$.height, frames = arg$[1];
      if (fmt.video) {
        ref$ = [width, height].map(function(it){
          return Math.ceil(it / 2) * 2;
        }), width = ref$[0], height = ref$[1];
      }
      local.text = text;
      local.width = width;
      local.height = height;
      if (fmt.video) {
        total = frames.reduce(function(a, f){
          return a + f.delay;
        }, 0);
        frames = (function(){
          var i$, to$, results$ = [];
          for (i$ = 0, to$ = Math.max(1, Math.ceil(3000 / total)); i$ < to$; ++i$) {
            results$.push(i$);
          }
          return results$;
        }()).reduce(function(a){
          return a.concat(frames);
        }, []);
      }
      canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      ctx = canvas.getContext('2d');
      bk = backgroundColor();
      image = svg.querySelector("pattern image");
      return fmt.sink(width, height).then(function(sink){
        var render;
        render = function(i){
          if (i >= frames.length) {
            return;
          }
          progress("rendering frame " + (i + 1) + " / " + frames.length + " ...", i / frames.length * 0.9);
          image.setAttribute('href', frames[i].url);
          return smiltool.svgToDataurl(svg.outerHTML).then(function(url){
            return loadImage(url);
          }).then(function(img){
            ctx.clearRect(0, 0, width, height);
            if (fmt.opaque) {
              ctx.fillStyle = bk;
              ctx.fillRect(0, 0, width, height);
            }
            ctx.drawImage(img, 0, 0, width, height);
            return sink.add(canvas, frames[i].delay);
          }).then(function(){
            return render(i + 1);
          });
        };
        return render(0).then(function(){
          progress("encoding ...", 0.95);
          return sink.finish();
        });
      });
    }).then(function(blob){
      if (!blob) {
        return Promise.reject(new Error(format + " is not supported by this browser"));
      }
      if (fmt.video) {
        return {
          blob: blob,
          dataurl: null
        };
      }
      return blobToDataurl(blob).then(function(dataurl){
        return {
          blob: blob,
          dataurl: dataurl
        };
      });
    }).then(function(arg$){
      var blob, dataurl, ref$;
      blob = arg$.blob, dataurl = arg$.dataurl;
      busy(null);
      return this$.download((ref$ = {
        dataurl: dataurl,
        blob: blob,
        name: local.text,
        postfix: fmt.ext,
        type: fmt.type,
        video: fmt.video
      }, ref$.width = local.width, ref$.height = local.height, ref$));
    })['catch'](function(e){
      console.warn("[maketext] " + format + ":", e);
      return busy("failed to render the animated " + format.toUpperCase() + ": " + (e.message || e), 1, true);
    });
  },
  frames: function(format){
    var fmt, list, back, delay, progress, shots, fit, measure, step, name, this$ = this;
    fmt = format === 'zip'
      ? {
        type: 'application/zip',
        ext: 'zip'
      }
      : ANIMATED[format];
    if (!fmt) {
      return;
    }
    list = mtFrames.all();
    back = mtFrames.idx;
    mtFrames.busy = true;
    delay = +mtFrame.opt.interval || 1000;
    mtTrack('download', {
      format: format,
      effect: editor.effects.type,
      frames: list.length
    });
    progress = busy;
    $('#download').modal('show');
    document.querySelector('#download img').removeAttribute('src');
    shots = [];
    fit = null;
    measure = function(i, acc){
      if (mtFrame.size()) {
        return null;
      }
      if (i >= list.length) {
        return acc;
      }
      progress("measuring frame " + (i + 1) + " / " + list.length + " ...", i / list.length * 0.1);
      return mtFrames.show(i).then(function(){
        var b;
        b = mtFrame.box() || {
          width: 0,
          height: 0
        };
        return measure(i + 1, {
          width: Math.max(acc.width, b.width),
          height: Math.max(acc.height, b.height)
        });
      });
    };
    step = function(i){
      if (i >= list.length) {
        return;
      }
      progress("rendering frame " + (i + 1) + " / " + list.length + " ...", 0.1 + i / list.length * 0.5);
      return mtFrames.show(i).then(function(){
        return this$.prepare(fit);
      }).then(function(arg$){
        var svg, text, width, height, bk, image, pat;
        svg = arg$.svg, text = arg$.text, width = arg$.width, height = arg$.height;
        bk = backgroundOf();
        image = svg.querySelector('pattern image');
        pat = format !== 'zip' && image && mtPattern.cur && window.ImageDecoder ? mtPattern.cur.url : null;
        return (pat
          ? patternFrames[pat] || (patternFrames[pat] = decodeFrames(pat))
          : Promise.resolve(null))['catch'](function(){
          return null;
        }).then(function(pf){
          var subs, t, f, render;
          subs = [];
          if (pf && pf.length > 1) {
            t = 0;
            while (t < delay && subs.length < 50) {
              f = pf[subs.length % pf.length];
              subs.push([f.url, Math.min(f.delay, delay - t)]);
              t += f.delay;
            }
          } else {
            subs.push([null, delay]);
          }
          render = function(k){
            if (k >= subs.length) {
              return;
            }
            if (subs[k][0]) {
              image.setAttribute('href', subs[k][0]);
            }
            return smiltool.svgToDataurl(svg.outerHTML).then(function(url){
              return loadImage(url);
            }).then(function(img){
              var canvas;
              canvas = document.createElement('canvas');
              canvas.width = width;
              canvas.height = height;
              canvas.getContext('2d').drawImage(img, 0, 0, width, height);
              shots.push({
                canvas: canvas,
                text: text,
                width: width,
                height: height,
                bk: bk,
                delay: subs[k][1],
                frame: i
              });
              return render(k + 1);
            });
          };
          return render(0);
        }).then(function(){
          return svg.remove();
        });
      }).then(function(){
        return step(i + 1);
      });
    };
    name = '';
    return Promise.resolve().then(function(){
      return measure(0, {
        width: 0,
        height: 0
      });
    }).then(function(f){
      fit = f && f.width && f.height ? f : null;
      return step(0);
    }).then(function(){
      return mtFrames.show(back);
    }, function(e){
      return mtFrames.show(back).then(function(){
        return Promise.reject(e);
      });
    })['finally'](function(){
      return mtFrames.busy = false;
    }).then(function(){
      var ref$, w, h, seq, total, canvas, ctx;
      name = safeName(shots[0].text);
      if (format === 'zip') {
        return Promise.all(shots.map(function(s, i){
          return new Promise(function(res){
            return s.canvas.toBlob(res, 'image/png');
          }).then(function(b){
            return b.arrayBuffer();
          }).then(function(buf){
            return {
              name: name + "-" + (i + 1) + ".png",
              data: new Uint8Array(buf),
              blob: new Blob([buf], {
                type: 'image/png'
              })
            };
          });
        })).then(function(files){
          return {
            blob: zipBlob(files),
            preview: URL.createObjectURL(files[0].blob),
            width: shots[0].width,
            height: shots[0].height
          };
        });
      }
      ref$ = [
        Math.max.apply(Math, shots.map(function(it){
          return it.width;
        })), Math.max.apply(Math, shots.map(function(it){
          return it.height;
        }))
      ], w = ref$[0], h = ref$[1];
      if (fmt.video) {
        ref$ = [w, h].map(function(it){
          return Math.ceil(it / 2) * 2;
        }), w = ref$[0], h = ref$[1];
      }
      seq = shots;
      if (fmt.video) {
        total = shots.reduce(function(a, s){
          return a + s.delay;
        }, 0);
        seq = (function(){
          var i$, to$, results$ = [];
          for (i$ = 0, to$ = Math.max(1, Math.ceil(3000 / total)); i$ < to$; ++i$) {
            results$.push(i$);
          }
          return results$;
        }()).reduce(function(a){
          return a.concat(shots);
        }, []);
      }
      canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      ctx = canvas.getContext('2d');
      return fmt.sink(w, h).then(function(sink){
        var add;
        add = function(i){
          var s;
          if (i >= seq.length) {
            return;
          }
          s = seq[i];
          ctx.clearRect(0, 0, w, h);
          if (s.bk || fmt.opaque) {
            ctx.fillStyle = s.bk || '#fff';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(s.canvas, Math.round((w - s.width) / 2), Math.round((h - s.height) / 2));
          progress("encoding frame " + (i + 1) + " / " + seq.length + " ...", 0.6 + i / seq.length * 0.35);
          return Promise.resolve(sink.add(canvas, s.delay)).then(function(){
            return add(i + 1);
          });
        };
        return add(0).then(function(){
          progress("encoding ...", 0.97);
          return sink.finish();
        }).then(function(blob){
          if (!blob) {
            return Promise.reject(new Error(format + " is not supported by this browser"));
          }
          return {
            blob: blob,
            width: w,
            height: h
          };
        });
      });
    }).then(function(ret){
      if (fmt.video || format === 'zip') {
        return ret;
      }
      return blobToDataurl(ret.blob).then(function(dataurl){
        return ret.dataurl = dataurl, ret;
      });
    }).then(function(ret){
      var ref$;
      busy(null);
      return this$.download((ref$ = {
        name: name,
        postfix: fmt.ext,
        type: fmt.type,
        video: fmt.video
      }, ref$.blob = ret.blob, ref$.dataurl = ret.dataurl, ref$.preview = ret.preview, ref$.width = ret.width, ref$.height = ret.height, ref$));
    })['catch'](function(e){
      console.warn("[maketext] frames " + format + ":", e);
      return busy("failed to render the frames: " + (e.message || e), 1, true);
    });
  }
};
safeName = function(s){
  return (s + "").replace(/[\\\/:*?"<>|\r\n]+/g, ' ').trim().substring(0, 40).trim() || 'output';
};
crcTable = null;
crc32 = function(d){
  var c, i$, to$, i;
  if (!crcTable) {
    crcTable = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255].map(function(n){
      var c, i$, k;
      c = n;
      for (i$ = 0; i$ < 8; ++i$) {
        k = i$;
        c = c & 1
          ? 0xEDB88320 ^ c >>> 1
          : c >>> 1;
      }
      return c;
    });
  }
  c = -1;
  for (i$ = 0, to$ = d.length; i$ < to$; ++i$) {
    i = i$;
    c = crcTable[(c ^ d[i]) & 255] ^ c >>> 8;
  }
  return (c ^ -1) >>> 0;
};
zipBlob = function(files){
  var u16, u32, ref$, parts, central, offset, cdSize, i$, len$, f, name, crc, size, common, head, cd, n, end;
  u16 = function(v){
    return [v & 255, v >>> 8 & 255];
  };
  u32 = function(v){
    return [v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24 & 255];
  };
  ref$ = [[], [], 0, 0], parts = ref$[0], central = ref$[1], offset = ref$[2], cdSize = ref$[3];
  for (i$ = 0, len$ = files.length; i$ < len$; ++i$) {
    f = files[i$];
    name = new TextEncoder().encode(f.name);
    ref$ = [crc32(f.data), f.data.length], crc = ref$[0], size = ref$[1];
    common = u16(0x0800).concat(u16(0), u16(0), u16(0x21), u32(crc), u32(size), u32(size), u16(name.length), u16(0));
    head = new Uint8Array([0x50, 0x4b, 0x03, 0x04].concat(u16(20), common));
    cd = new Uint8Array([0x50, 0x4b, 0x01, 0x02].concat(u16(20), u16(20), common, u16(0), u16(0), u16(0), u32(0), u32(offset)));
    parts.push(head, name, f.data);
    central.push(cd, name);
    offset += head.length + name.length + size;
    cdSize += cd.length + name.length;
  }
  n = files.length;
  end = new Uint8Array([0x50, 0x4b, 0x05, 0x06].concat(u16(0), u16(0), u16(n), u16(n), u32(cdSize), u32(offset), u16(0)));
  return new Blob(parts.concat(central, [end]), {
    type: 'application/zip'
  });
};
busy = function(text, ratio, failed){
  var root, bar;
  ratio == null && (ratio = 0);
  root = document.querySelector('#download .card');
  root.classList.toggle('busy', text != null);
  if (text == null) {
    return;
  }
  bar = root.querySelector('.progress-bar');
  bar.style.width = Math.round(ratio * 100) + "%";
  bar.classList.toggle('bg-danger', !!failed);
  bar.classList.toggle('progress-bar-animated', !failed);
  return root.querySelector('.mt-download-progress-text').textContent = text;
};
toFile = function(f){
  return new File([f.blob], f.name, {
    type: f.type
  });
};
canCopy = function(type){
  return !!(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) && type === 'image/png';
};
canShare = function(f){
  var e;
  if (!(navigator.share && navigator.canShare)) {
    return false;
  }
  try {
    return navigator.canShare({
      files: [toFile(f)]
    });
  } catch (e$) {
    e = e$;
    return false;
  }
};
RASTER = {
  png: {
    type: 'image/png',
    ext: 'png'
  },
  jpg: {
    type: 'image/jpeg',
    ext: 'jpg',
    opaque: true
  },
  webp: {
    type: 'image/webp',
    ext: 'webp'
  },
  gif: {
    type: 'image/gif',
    ext: 'gif',
    opaque: true
  }
};
backgroundColor = function(){
  return backgroundOf() || '#fff';
};
backgroundOf = function(){
  var c;
  c = getComputedStyle(document.querySelector('#cooltext svg')).backgroundColor;
  if (!c || c === 'transparent' || /rgba\(.*,\s*0\)$/.exec(c)) {
    return null;
  } else {
    return c;
  }
};
blobToDataurl = function(blob){
  return new Promise(function(res, rej){
    var fr;
    fr = new FileReader();
    fr.onload = function(){
      return res(fr.result);
    };
    fr.onerror = rej;
    return fr.readAsDataURL(blob);
  });
};
gifenc = null;
gifencLoad = function(){
  return gifenc = gifenc || new Function('u', 'return import(u)')('/assets/lib/gifenc/main/gifenc.esm.js');
};
gifBlob = function(ctx, w, h){
  return gifencLoad().then(function(arg$){
    var GIFEncoder, quantize, applyPalette, data, palette, enc;
    GIFEncoder = arg$.GIFEncoder, quantize = arg$.quantize, applyPalette = arg$.applyPalette;
    data = ctx.getImageData(0, 0, w, h).data;
    palette = quantize(data, 256);
    enc = GIFEncoder();
    enc.writeFrame(applyPalette(data, palette), w, h, {
      palette: palette
    });
    enc.finish();
    return new Blob([enc.bytes()], {
      type: 'image/gif'
    });
  });
};
if (!/^data:image\/webp/.exec(document.createElement('canvas').toDataURL('image/webp'))) {
  document.addEventListener('DOMContentLoaded', function(){
    return Array.from(document.querySelectorAll('#editor-download-btn [data-type=webp]')).map(function(it){
      return it.remove();
    });
  });
}
loadImage = function(url){
  return new Promise(function(res, rej){
    var img;
    img = new Image();
    img.onload = function(){
      return res(img);
    };
    img.onerror = rej;
    return img.src = url;
  });
};
dataurlCache = {};
inlineImages = function(svg){
  return Promise.all(Array.from(svg.querySelectorAll('image')).map(function(img){
    var href;
    href = img.getAttributeNS('http://www.w3.org/1999/xlink', 'href') || img.getAttribute('href');
    if (!href || /^data:/.exec(href)) {
      return;
    }
    return (dataurlCache[href] || (dataurlCache[href] = fetch(href).then(function(it){
      return it.blob();
    }).then(blobToDataurl))).then(function(url){
      if (img.hasAttribute('href')) {
        return img.setAttribute('href', url);
      } else {
        return img.setAttributeNS('http://www.w3.org/1999/xlink', 'href', url);
      }
    });
  }));
};
patternFrames = {};
decodeFrames = function(url){
  return fetch(url).then(function(r){
    return r.blob();
  }).then(function(blob){
    return blob.arrayBuffer().then(function(data){
      return {
        data: data,
        type: blob.type || 'image/gif'
      };
    });
  }).then(function(arg$){
    var data, type, dec;
    data = arg$.data, type = arg$.type;
    dec = new ImageDecoder({
      data: data,
      type: type
    });
    return Promise.all([dec.tracks.ready, dec.completed]).then(function(){
      var count, canvas, frames, step;
      count = Math.min(60, dec.tracks.selectedTrack.frameCount || 1);
      canvas = document.createElement('canvas');
      frames = [];
      step = function(i){
        if (i >= count) {
          return frames;
        }
        return dec.decode({
          frameIndex: i
        }).then(function(arg$){
          var image;
          image = arg$.image;
          canvas.width = image.displayWidth;
          canvas.height = image.displayHeight;
          canvas.getContext('2d').drawImage(image, 0, 0);
          frames.push({
            url: canvas.toDataURL(),
            delay: Math.max(20, Math.round((image.duration || 100000) / 1000))
          });
          image.close();
          return step(i + 1);
        });
      };
      return step(0);
    });
  });
};
ANIMATED = {
  gif: {
    type: 'image/gif',
    ext: 'gif',
    opaque: true,
    sink: function(w, h){
      return gifencLoad().then(function(arg$){
        var GIFEncoder, quantize, applyPalette, enc;
        GIFEncoder = arg$.GIFEncoder, quantize = arg$.quantize, applyPalette = arg$.applyPalette;
        enc = GIFEncoder();
        return {
          add: function(canvas, delay){
            var data, palette;
            data = canvas.getContext('2d').getImageData(0, 0, w, h).data;
            palette = quantize(data, 256);
            return enc.writeFrame(applyPalette(data, palette), w, h, {
              palette: palette,
              delay: delay
            });
          },
          finish: function(){
            enc.finish();
            return new Blob([enc.bytes()], {
              type: 'image/gif'
            });
          }
        };
      });
    }
  },
  webp: {
    type: 'image/webp',
    ext: 'webp',
    sink: function(w, h){
      return Promise.resolve({
        frames: [],
        add: function(canvas, delay){
          var this$ = this;
          return new Promise(function(res){
            return canvas.toBlob(res, 'image/webp', 0.9);
          }).then(function(b){
            return b.arrayBuffer();
          }).then(function(buf){
            return this$.frames.push({
              data: new Uint8Array(buf),
              delay: delay
            });
          });
        },
        finish: function(){
          return webpAnimate(this.frames, w, h);
        }
      });
    }
  },
  mp4: {
    type: 'video/mp4',
    ext: 'mp4',
    video: true,
    opaque: true,
    sink: function(w, h){
      return videoSink('mp4', w, h);
    }
  },
  webm: {
    type: 'video/webm',
    ext: 'webm',
    video: true,
    sink: function(w, h){
      return videoSink('webm', w, h);
    }
  }
};
mediabunny = null;
mediabunnyLoad = function(){
  return mediabunny = mediabunny || fetch('/assets/lib/mediabunny/main/mediabunny.min.mjs').then(function(r){
    if (r.ok) {
      return r.text();
    } else {
      return Promise.reject(new Error("cannot load mediabunny ( " + r.status + " )"));
    }
  }).then(function(code){
    return new Function('u', 'return import(u)')(URL.createObjectURL(new Blob([code], {
      type: 'text/javascript'
    })));
  })['catch'](function(e){
    mediabunny = null;
    return Promise.reject(e);
  });
};
videoSink = function(format, w, h){
  var codec;
  if (!window.VideoEncoder) {
    return Promise.resolve({
      add: function(){},
      finish: function(){
        return null;
      }
    });
  }
  codec = format === 'mp4' ? 'avc' : 'vp9';
  return mediabunnyLoad().then(function(M){
    return M.canEncodeVideo(codec, {
      width: w,
      height: h
    }).then(function(ok){
      var canvas, ctx, output, source, t, started;
      if (!ok) {
        return {
          add: function(){},
          finish: function(){
            return null;
          }
        };
      }
      canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      ctx = canvas.getContext('2d');
      output = new M.Output({
        format: format === 'mp4'
          ? new M.Mp4OutputFormat({
            fastStart: 'in-memory'
          })
          : new M.WebMOutputFormat(),
        target: new M.BufferTarget()
      });
      source = new M.CanvasSource(canvas, {
        codec: codec,
        quality: M.QUALITY_HIGH,
        alpha: format === 'mp4' ? 'discard' : 'keep'
      });
      output.addVideoTrack(source);
      t = 0;
      started = output.start();
      return {
        add: function(src, delay){
          return started.then(function(){
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(src, 0, 0);
            return source.add(t / 1000, delay / 1000).then(function(){
              return t = t + delay;
            });
          });
        },
        finish: function(){
          return started.then(function(){
            return output.finalize();
          }).then(function(){
            return new Blob([output.target.buffer], {
              type: format === 'mp4' ? 'video/mp4' : 'video/webm'
            });
          });
        }
      };
    });
  });
};
webpAnimate = function(frames, w, h){
  var u24, u32, str, chunk, imageChunks, body, i$, len$, f;
  u24 = function(v){
    return [v & 255, v >> 8 & 255, v >> 16 & 255];
  };
  u32 = function(v){
    return [v & 255, v >> 8 & 255, v >> 16 & 255, v >> 24 & 255];
  };
  str = function(s){
    var i$, i, results$ = [];
    for (i$ = 0; i$ < 4; ++i$) {
      i = i$;
      results$.push(s.charCodeAt(i));
    }
    return results$;
  };
  chunk = function(id, data){
    var out;
    out = str(id).concat(u32(data.length), Array.from(data));
    if (data.length % 2) {
      out.push(0);
    }
    return out;
  };
  imageChunks = function(bytes){
    var out, o, id, size, end;
    out = [];
    o = 12;
    while (o + 8 <= bytes.length) {
      id = String.fromCharCode(bytes[o], bytes[o + 1], bytes[o + 2], bytes[o + 3]);
      size = bytes[o + 4] | bytes[o + 5] << 8 | bytes[o + 6] << 16 | bytes[o + 7] << 24;
      end = o + 8 + size + size % 2;
      if (id === 'ALPH' || id === 'VP8 ' || id === 'VP8L') {
        out = out.concat(Array.from(bytes.subarray(o, end)));
      }
      o = end;
    }
    return out;
  };
  body = str('WEBP');
  body = body.concat(chunk('VP8X', [0x12, 0, 0, 0].concat(u24(w - 1), u24(h - 1))));
  body = body.concat(chunk('ANIM', [0, 0, 0, 0, 0, 0]));
  for (i$ = 0, len$ = frames.length; i$ < len$; ++i$) {
    f = frames[i$];
    body = body.concat(chunk('ANMF', u24(0).concat(u24(0), u24(w - 1), u24(h - 1), u24(f.delay), [0x02], imageChunks(f.data))));
  }
  return new Blob([new Uint8Array(str('RIFF').concat(u32(body.length), body))], {
    type: 'image/webp'
  });
};