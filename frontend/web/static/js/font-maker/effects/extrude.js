(function(){
  var L, bool, clean, dilate, translate;
  L = fontMaker.lib;
  bool = L.bool, clean = L.clean, dilate = L.dilate, translate = L.translate;
  return fontMaker.register({
    key: 'extrude',
    version: 2,
    needs: ['paper'],
    slug: '3d-extrude',
    name: '3D Extrude',
    zh: '立體厚度',
    font: {
      name: 'Bungee',
      weight: '400'
    },
    desc: 'Gives every letter a solid 3D side, as if it were cut from a thick block, with a thin gap between the face and the side.',
    features: ['Each letter gets a solid side that extends in one direction, like block letters cut from wood or a retro game title.', 'Depth sets how thick the letters look.', 'Angle sets the direction of the side, for example down and to the right.', 'Gap keeps a thin line between the front face and the side, so the letters stay readable in a single color.'],
    how: 'Copies of the letter are placed in small steps along the chosen direction and merged into one shape with a path boolean ( paper.js ). The front letter, slightly expanded, is subtracted from that shape to make the gap, and the face is added back on top. Because a font has only one color, the gap is what separates the face from the side.',
    samples: [
      {
        font: 'Bungee',
        weight: '400',
        text: '3D',
        caption: 'Bungee, default settings'
      }, {
        font: 'Poppins',
        weight: '800',
        text: 'Block',
        params: {
          depth: 140,
          angle: -30
        },
        caption: 'Poppins ExtraBold, deeper side'
      }, {
        font: 'jf-openhuninn-1-1',
        weight: '400',
        text: '立體字',
        params: {
          depth: 70,
          angle: -60
        },
        caption: 'jf Open Huninn, side going down'
      }
    ],
    params: {
      depth: {
        name: 'Depth',
        min: 20,
        max: 200,
        step: 5,
        value: 90,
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
        value: 14,
        unit: '‰',
        adapt: 1
      }
    },
    run: function(cmds, arg$){
      var upm, p, c, d, a, n, copies, i$, k, side;
      upm = arg$.upm, p = arg$.p;
      c = clean(cmds);
      if (!c.length) {
        return c;
      }
      d = upm * p.depth / 1000;
      a = p.angle * Math.PI / 180;
      n = Math.max(2, Math.ceil(d / (upm * 0.015)));
      copies = [];
      for (i$ = 1; i$ <= n; ++i$) {
        k = i$;
        copies.push.apply(copies, translate(c, Math.cos(a) * d * k / n, Math.sin(a) * d * k / n));
      }
      side = bool('subtract', clean(copies), dilate(c, upm * p.gap / 1000));
      return c.concat(side);
    }
  });
})();