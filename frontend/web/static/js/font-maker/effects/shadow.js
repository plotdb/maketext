(function(){
  var L, bool, clean, dilate, translate;
  L = fontMaker.lib;
  bool = L.bool, clean = L.clean, dilate = L.dilate, translate = L.translate;
  return fontMaker.register({
    key: 'shadow',
    version: 1,
    needs: ['paper'],
    slug: 'offset-shadow',
    name: 'Offset Shadow',
    zh: '錯位陰影',
    font: {
      name: 'Lobster',
      weight: '400'
    },
    desc: 'Adds a solid shadow behind every letter, offset to the side with a thin gap, a bold retro sign look.',
    features: ['A solid copy of each letter sits behind it, shifted to one side, like a hand-painted sign or a retro sticker.', 'Offset sets how far the shadow moves away from the letter.', 'Angle sets the direction of the shadow.', 'Gap keeps a clean line between the letter and its shadow, so they read as two layers in a single color.'],
    how: 'The letter is moved by the offset to make the shadow. The original letter, expanded by the gap, is subtracted from the shadow with a path boolean ( paper.js ), and the letter is added back on top, so the shadow only shows around the edges.',
    samples: [
      {
        font: 'Lobster',
        weight: '400',
        text: 'Shadow',
        caption: 'Lobster, default settings'
      }, {
        font: 'Anton',
        weight: '400',
        text: 'RETRO',
        params: {
          offset: 90,
          angle: -30,
          gap: 20
        },
        caption: 'Anton, longer shadow'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '陰影字',
        params: {
          offset: 50,
          angle: -135
        },
        caption: 'jf Open Huninn, shadow to the left'
      }
    ],
    params: {
      offset: {
        name: 'Offset',
        min: 10,
        max: 160,
        step: 5,
        value: 60,
        unit: '‰'
      },
      angle: {
        name: 'Angle',
        min: -180,
        max: 180,
        step: 15,
        value: -45,
        unit: '°'
      },
      gap: {
        name: 'Gap',
        min: 0,
        max: 40,
        step: 1,
        value: 16,
        unit: '‰',
        adapt: 1
      }
    },
    run: function(cmds, arg$){
      var upm, p, c, d, a, sh;
      upm = arg$.upm, p = arg$.p;
      c = clean(cmds);
      if (!c.length) {
        return c;
      }
      d = upm * p.offset / 1000;
      a = p.angle * Math.PI / 180;
      sh = bool('subtract', translate(c, Math.cos(a) * d, Math.sin(a) * d), dilate(c, upm * p.gap / 1000));
      return c.concat(sh);
    }
  });
})();