(function(){
  var PHASE, L, clean, free, fromPk, toPkSimple;
  PHASE = fontMaker.PHASE, L = fontMaker.lib;
  clean = L.clean, free = L.free, fromPk = L.fromPk, toPkSimple = L.toPkSimple;
  return fontMaker.register({
    key: 'hollow',
    version: 2,
    needs: ['paper'],
    slug: 'hollow-outline',
    name: 'Hollow Outline',
    zh: '空心描邊',
    font: {
      name: 'Bangers',
      weight: '400'
    },
    desc: 'Traces the outline of each letter with a clean line and leaves the inside empty. Can be dashed too.',
    features: ['Keeps only the outline of every letter, for an outline font that looks good on top of photos or as a layered title.', 'Line width goes from a hairline to a heavy outline.', 'Dash turns the outline into a dashed line, like stitching or a cut-out guide.', 'Works with any font, including script and Chinese fonts, because it follows the original shape exactly.'],
    how: 'The program strokes the original outline with a line of the chosen width ( using Skia\'s path engine, compiled to WebAssembly as PathKit ) and keeps only the stroke. For dashes, the outline is first turned into a dashed path, then stroked the same way.',
    samples: [
      {
        font: 'Abril Fatface',
        weight: '400',
        text: 'Outline',
        caption: 'Abril Fatface, default settings'
      }, {
        font: 'Pacifico',
        weight: '400',
        text: 'Stitch',
        params: {
          width: 20,
          dash: 60
        },
        caption: 'Pacifico, line width 20‰, dash 60‰'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '空心字',
        params: {
          width: 45
        },
        caption: 'jf Open Huninn, line width 45‰'
      }
    ],
    params: {
      width: {
        name: 'Line width',
        min: 5,
        max: 80,
        step: 1,
        value: 30,
        unit: '‰',
        adapt: 1
      },
      dash: {
        name: 'Dash',
        min: 0,
        max: 200,
        step: 1,
        value: 0,
        unit: '‰',
        play: 60
      },
      phase: PHASE
    },
    run: function(cmds, arg$){
      var upm, p, a, len, ret;
      upm = arg$.upm, p = arg$.p;
      a = toPkSimple(clean(cmds));
      if (p.dash) {
        len = upm * p.dash / 1000;
        a.dash(len, len, 2 * len * p.phase / 100);
      }
      a.stroke({
        width: upm * p.width / 1000,
        join: L.PK.StrokeJoin.ROUND,
        cap: L.PK.StrokeCap.ROUND
      });
      a.simplify();
      ret = fromPk(a);
      free(a);
      return ret;
    }
  });
})();