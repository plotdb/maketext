(function(){
  var L, bool, clean, ring;
  L = fontMaker.lib;
  bool = L.bool, clean = L.clean, ring = L.ring;
  return fontMaker.register({
    key: 'halo',
    version: 1,
    needs: ['paper'],
    slug: 'halo-outline',
    name: 'Halo Outline',
    zh: '光暈外框',
    font: {
      name: 'Lobster',
      weight: '400'
    },
    desc: 'Keeps every letter solid and adds an outline ring around it with a small gap, like a die-cut sticker or a neon halo.',
    features: ['The solid letter is surrounded by a thin ring that follows its shape, the classic sticker and neon sign look.', 'Gap sets the space between the letter and the ring.', 'Line sets how wide the ring is.', 'Rings of neighboring letters can run into each other, so words read as one connected sign.'],
    how: 'The outline is stroked twice with round joins ( PathKit ) and the narrower stroke is subtracted from the wider one, leaving a band at the chosen distance from the edge. The band is merged with the original letter using a path boolean ( paper.js ); the part of the band inside the letter disappears into it, the part outside becomes the halo.',
    samples: [
      {
        font: 'Lobster',
        weight: '400',
        text: 'Halo',
        caption: 'Lobster, default settings'
      }, {
        font: 'Anton',
        weight: '400',
        text: 'STICKER',
        params: {
          gap: 30,
          line: 25
        },
        caption: 'Anton, wider gap and ring'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '光暈字',
        params: {
          gap: 18,
          line: 14
        },
        caption: 'jf Open Huninn, a closer ring'
      }
    ],
    params: {
      gap: {
        name: 'Gap',
        min: 4,
        max: 80,
        step: 1,
        value: 22,
        unit: '‰',
        adapt: 0.5
      },
      line: {
        name: 'Line',
        min: 4,
        max: 60,
        step: 1,
        value: 18,
        unit: '‰',
        adapt: 0.5
      }
    },
    run: function(cmds, arg$){
      var upm, p, c, g, r;
      upm = arg$.upm, p = arg$.p;
      c = clean(cmds);
      if (!c.length) {
        return c;
      }
      g = upm * p.gap / 1000;
      r = ring(c, g, g + upm * p.line / 1000);
      if (r.length) {
        return bool('unite', c, r);
      } else {
        return c;
      }
    }
  });
})();