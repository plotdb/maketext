var TEMPLATES;
TEMPLATES = [
  {
    key: 'xmas-night',
    name: 'Merry Christmas',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#14213d',
      c2: '#1d3557',
      img: 'snowy-village'
    },
    layers: [
      {
        type: 'text',
        effect: 'golden',
        text: "Merry\nChristmas",
        x: 540,
        y: 400,
        size: 170
      }, {
        type: 'text',
        effect: 'snow',
        text: '& Happy New Year',
        x: 540,
        y: 640,
        size: 72
      }
    ]
  }, {
    key: 'xmas-party',
    name: 'Christmas Party',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#f6ead7',
      c2: '#f6ead7',
      img: 'fireplace'
    },
    layers: [
      {
        type: 'text',
        effect: 'christmas',
        text: "Christmas\nParty",
        x: 540,
        y: 250,
        size: 150
      }, {
        type: 'text',
        effect: 'marker',
        text: 'Dec 24 · 7 PM',
        x: 540,
        y: 470,
        size: 64
      }
    ]
  }, {
    key: 'xmas-snow',
    name: 'Let it Snow',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#8fb3c9',
      c2: '#8fb3c9',
      img: 'winter-forest'
    },
    layers: [
      {
        type: 'text',
        effect: 'christmas',
        text: "Let it\nSnow",
        x: 540,
        y: 380,
        size: 180
      }, {
        type: 'text',
        effect: 'marker',
        text: 'Winter Market · Dec 20 - 22',
        x: 540,
        y: 620,
        size: 54
      }
    ]
  }, {
    key: 'xmas-sale',
    name: 'Christmas Sale',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#b5121b',
      c2: '#7a0c12'
    },
    layers: [
      {
        type: 'img',
        key: 'ornaments',
        x: 820,
        y: 170,
        w: 300
      }, {
        type: 'img',
        key: 'holly',
        x: 190,
        y: 150,
        w: 220,
        r: -12
      }, {
        type: 'text',
        effect: 'golden',
        text: 'CHRISTMAS',
        x: 540,
        y: 400,
        size: 140
      }, {
        type: 'text',
        effect: 'christmas',
        text: 'SALE',
        x: 540,
        y: 600,
        size: 250
      }, {
        type: 'text',
        effect: 'snow',
        text: 'up to 50% off',
        x: 540,
        y: 790,
        size: 80
      }, {
        type: 'img',
        key: 'christmas-tree',
        x: 230,
        y: 1080,
        w: 380
      }, {
        type: 'img',
        key: 'gift-pile',
        x: 600,
        y: 1130,
        w: 300
      }, {
        type: 'img',
        key: 'candy-canes',
        x: 880,
        y: 1130,
        w: 260,
        r: 10
      }
    ]
  }, {
    key: 'xmas-joy',
    name: 'Joy',
    w: 1080,
    h: 1080,
    bg: {
      c1: '#fff6e5',
      c2: '#fbe3c4'
    },
    layers: [
      {
        type: 'img',
        key: 'wreath',
        x: 540,
        y: 400,
        w: 620
      }, {
        type: 'text',
        effect: 'golden',
        text: 'Joy',
        x: 540,
        y: 840,
        size: 220
      }, {
        type: 'text',
        effect: 'marker',
        text: 'to the world',
        x: 540,
        y: 990,
        size: 64
      }
    ]
  }, {
    key: 'xmas-friends',
    name: 'Merry Xmas',
    w: 1080,
    h: 1080,
    bg: {
      c1: '#cfe8f5',
      c2: '#ffffff'
    },
    layers: [
      {
        type: 'img',
        key: 'bells',
        x: 900,
        y: 150,
        w: 220,
        r: 12
      }, {
        type: 'text',
        effect: 'christmas',
        text: "Merry\nXmas",
        x: 500,
        y: 300,
        size: 170
      }, {
        type: 'img',
        key: 'reindeer',
        x: 220,
        y: 800,
        w: 300
      }, {
        type: 'img',
        key: 'santa',
        x: 540,
        y: 780,
        w: 340
      }, {
        type: 'img',
        key: 'snowman',
        x: 860,
        y: 810,
        w: 290
      }
    ]
  }, {
    key: 'birthday',
    name: 'Happy Birthday',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#ffe5ec',
      c2: '#fff4cc'
    },
    layers: [
      {
        type: 'art',
        key: 'confetti',
        x: 540,
        y: 330,
        w: 1040
      }, {
        type: 'art',
        key: 'balloons',
        x: 190,
        y: 380,
        w: 380,
        r: -8
      }, {
        type: 'art',
        key: 'balloons',
        x: 900,
        y: 360,
        w: 340,
        r: 8,
        colors: ['#118ab2', '#ffd166', '#ef476f']
      }, {
        type: 'text',
        effect: 'balloon',
        text: "Happy\nBirthday",
        x: 540,
        y: 650,
        size: 170
      }, {
        type: 'text',
        effect: 'gummy',
        text: 'Lily is 7!',
        x: 540,
        y: 880,
        size: 90
      }, {
        type: 'art',
        key: 'cake',
        x: 540,
        y: 1120,
        w: 360
      }
    ]
  }, {
    key: 'sale',
    name: 'Holiday Sale',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#0b3d2e',
      c2: '#155e45'
    },
    layers: [
      {
        type: 'art',
        key: 'snowflake',
        x: 140,
        y: 150,
        w: 150,
        r: 10
      }, {
        type: 'art',
        key: 'snowflake',
        x: 930,
        y: 210,
        w: 110
      }, {
        type: 'art',
        key: 'snowflake',
        x: 820,
        y: 90,
        w: 60
      }, {
        type: 'art',
        key: 'snowflake',
        x: 120,
        y: 780,
        w: 80
      }, {
        type: 'text',
        effect: 'christmas',
        text: 'HOLIDAY',
        x: 540,
        y: 330,
        size: 170
      }, {
        type: 'text',
        effect: 'golden',
        text: 'SALE',
        x: 540,
        y: 560,
        size: 240
      }, {
        type: 'art',
        key: 'tree',
        x: 800,
        y: 1040,
        w: 470
      }, {
        type: 'art',
        key: 'badge',
        x: 290,
        y: 1030,
        w: 400,
        r: -12
      }, {
        type: 'text',
        effect: 'comic',
        text: "50%\nOFF",
        x: 290,
        y: 1030,
        size: 90
      }
    ]
  }, {
    key: 'coffee',
    name: 'Coffee Break',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#2b1d16',
      c2: '#4a3326'
    },
    layers: [
      {
        type: 'art',
        key: 'leaves',
        x: 150,
        y: 1150,
        w: 360,
        r: -20,
        colors: ['#52796f', '#354f52']
      }, {
        type: 'art',
        key: 'leaves',
        x: 950,
        y: 200,
        w: 300,
        r: 160,
        colors: ['#52796f', '#354f52']
      }, {
        type: 'text',
        effect: 'chalk',
        text: "Coffee\nBreak",
        x: 540,
        y: 330,
        size: 160
      }, {
        type: 'art',
        key: 'coffee',
        x: 540,
        y: 800,
        w: 520
      }, {
        type: 'text',
        effect: 'chalk',
        text: 'open daily · 8am - 6pm',
        x: 540,
        y: 1190,
        size: 60
      }
    ]
  }, {
    key: 'summer',
    name: 'Summer Vibes',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#8ecae6',
      c2: '#ffe8a3'
    },
    layers: [
      {
        type: 'art',
        key: 'sun',
        x: 850,
        y: 230,
        w: 380
      }, {
        type: 'art',
        key: 'cloud',
        x: 230,
        y: 230,
        w: 320
      }, {
        type: 'art',
        key: 'palm',
        x: 190,
        y: 1040,
        w: 560
      }, {
        type: 'art',
        key: 'palm',
        x: 950,
        y: 1130,
        w: 380,
        r: 12
      }, {
        type: 'text',
        effect: 'retro-chrome',
        text: 'SUMMER',
        x: 540,
        y: 600,
        size: 200
      }, {
        type: 'text',
        effect: 'pop-stack',
        text: 'VIBES',
        x: 540,
        y: 810,
        size: 170
      }
    ]
  }, {
    key: 'opening',
    name: 'Grand Opening',
    w: 1080,
    h: 1350,
    bg: {
      c1: '#10002b',
      c2: '#3c096c'
    },
    layers: [
      {
        type: 'art',
        key: 'sparkles',
        x: 180,
        y: 220,
        w: 260
      }, {
        type: 'art',
        key: 'sparkles',
        x: 900,
        y: 1100,
        w: 300,
        r: 30
      }, {
        type: 'art',
        key: 'confetti',
        x: 540,
        y: 1150,
        w: 900,
        colors: ['#ff6d00', '#ffd166', '#c77dff']
      }, {
        type: 'text',
        effect: 'neon',
        text: "GRAND\nOPENING",
        x: 540,
        y: 470,
        size: 170
      }, {
        type: 'art',
        key: 'ribbon',
        x: 540,
        y: 820,
        w: 900
      }, {
        type: 'text',
        effect: 'glowing',
        text: 'DEC 24 · SAT',
        x: 540,
        y: 805,
        size: 80
      }
    ]
  }, {
    key: 'thanks',
    name: 'Thank You',
    w: 1080,
    h: 1080,
    bg: {
      c1: '#fff0f3',
      c2: '#ffe5ec'
    },
    layers: [
      {
        type: 'art',
        key: 'blob',
        x: 540,
        y: 540,
        w: 900,
        colors: ['#ffccd5']
      }, {
        type: 'art',
        key: 'flower',
        x: 170,
        y: 170,
        w: 240,
        r: -15
      }, {
        type: 'art',
        key: 'flower',
        x: 920,
        y: 900,
        w: 260,
        colors: ['#ffd166', '#ef476f']
      }, {
        type: 'art',
        key: 'heart',
        x: 880,
        y: 190,
        w: 160,
        r: 15
      }, {
        type: 'art',
        key: 'heart',
        x: 200,
        y: 880,
        w: 120,
        r: -12
      }, {
        type: 'text',
        effect: 'clay',
        text: "Thank\nYou",
        x: 540,
        y: 500,
        size: 190
      }, {
        type: 'text',
        effect: 'marker',
        text: 'for being here',
        x: 540,
        y: 760,
        size: 70
      }
    ]
  }
];
window.posterTemplates = TEMPLATES;