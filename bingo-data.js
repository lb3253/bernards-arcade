/* =====================================================================
   BERNARD'S BINGO: the pictures and the cards
   ---------------------------------------------------------------------
   Shared by the caller game (bingo.js) and the printable cards
   (bingo-print.html), so a printed card and the game always agree.

   Four kinds of game:
     p3  pictures, 3 x 3 card, 18 pictures in the bag   (little kids)
     p4  pictures, 4 x 4 card, 28 pictures in the bag
     p5  pictures, 5 x 5 card with a free Bernard square, 36 pictures
     n5  numbers,  5 x 5 card with a free square, B-I-N-G-O 1 to 75

   A card is made from its number alone ("Card 7" is always the same
   card for a given kind of game), which is how the game can check a
   printed card: type the card number in and it knows every square.
   ===================================================================== */
(() => {
'use strict';
const TAU = Math.PI * 2, INK = '#2B1A10';

// ---- drawing helpers: every picture is drawn in a 100 x 100 box with a dark outline so it prints well in black and white
function tools(g) {
  const st = (fill, lw) => { if (fill) { g.fillStyle = fill; g.fill(); } if (lw !== 0) { g.strokeStyle = INK; g.lineWidth = lw || 3.2; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } };
  return {
    E: (x, y, rx, ry, fill, lw) => { g.beginPath(); g.ellipse(x, y, rx, ry == null ? rx : ry, 0, 0, TAU); st(fill, lw); },
    R: (x, y, w, h, r, fill, lw) => { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); st(fill, lw); },
    P: (pts, fill, lw, open) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (!open) g.closePath(); st(fill, lw); },
    L: (pts, col, w) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = col || INK; g.lineWidth = w || 3.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); },
    C: (fn, fill, lw) => { g.beginPath(); fn(g); st(fill, lw); },
    star: (x, y, r, fill, lw) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); st(fill, lw); }
  };
}
const ITEMS = [
  // the first 18: the easiest to name
  ['ball', 'BALLIE', (g, T) => { T.E(50, 52, 34, 34, '#C8E83A'); T.E(40, 42, 11, 9, '#E6F880', 0); g.beginPath(); g.arc(88, 52, 36, 2.25, 4.03); g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.stroke(); g.beginPath(); g.arc(12, 52, 36, -.9, .9); g.stroke(); T.E(50, 52, 34, 34, null); }],
  ['bone', 'BONE', (g, T) => { g.save(); g.translate(50, 50); g.rotate(-.5); T.R(-30, -9, 60, 18, 8, '#F4E9D8'); for (const [x, y] of [[-32, -10], [-32, 10], [32, -10], [32, 10]]) T.E(x, y, 12, 12, '#F4E9D8'); T.R(-28, -7.5, 56, 15, 6, '#F4E9D8', 0); g.restore(); }],
  ['stick', 'STICK', (g, T) => { T.L([[12, 70], [88, 34]], INK, 17); T.L([[56, 49], [72, 22]], INK, 13); T.L([[12, 70], [88, 34]], '#8A5E36', 11); T.L([[56, 49], [72, 22]], '#8A5E36', 7); T.L([[20, 63], [76, 37]], '#B88A58', 3); }],
  ['squirrel', 'SQUIRREL', (g, T) => { T.C(g => { g.moveTo(34, 82); g.quadraticCurveTo(-6, 44, 26, 12); g.quadraticCurveTo(56, 22, 40, 78); g.closePath(); }, '#B07A48'); T.C(g => { g.moveTo(31, 68); g.quadraticCurveTo(12, 44, 28, 24); g.quadraticCurveTo(40, 34, 36, 66); g.closePath(); }, '#D8A070', 0);
    T.E(56, 68, 20, 18, '#A8734A'); T.E(60, 74, 10, 9, '#E8C8A0', 0); T.E(70, 40, 15, 14, '#A8734A'); T.P([[62, 30], [62, 16], [72, 27]], '#8A5A34'); T.E(75, 38, 2.6, 3, '#111', 0); T.E(85, 44, 2.6, 2.2, '#111', 0); T.E(72, 62, 6, 5, '#E8C8A0'); }],
  ['duck', 'DUCK', (g, T) => { T.E(44, 62, 32, 20, '#FFFFFF'); T.E(34, 58, 16, 10, '#DDD8C8', 0); T.E(70, 34, 17, 16, '#FFFFFF'); T.P([[84, 32], [97, 38], [84, 44]], '#F2A020'); T.E(74, 30, 2.8, 3.2, '#111', 0); T.L([[38, 82], [38, 92], [30, 92]], '#F2A020', 4); T.L([[52, 82], [52, 92], [44, 92]], '#F2A020', 4); }],
  ['butterfly', 'BUTTERFLY', (g, T) => { for (const s of [-1, 1]) { T.E(50 + s * 22, 36, 20, 22, '#FF7AB8'); T.E(50 + s * 18, 70, 15, 15, '#FFD23F'); T.E(50 + s * 24, 36, 7, 8, '#FFFFFF', 0); } T.R(46, 22, 8, 60, 4, '#5A3A22'); T.L([[48, 22], [40, 8]], INK, 3); T.L([[52, 22], [60, 8]], INK, 3); }],
  ['flower', 'FLOWER', (g, T) => { T.L([[50, 96], [50, 52]], INK, 9); T.L([[50, 96], [50, 52]], '#3C8A34', 5); T.E(66, 80, 14, 7, '#4CA844'); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; T.E(50 + Math.cos(a) * 20, 36 + Math.sin(a) * 20, 14, 14, '#FF7AB8'); } T.E(50, 36, 13, 13, '#FFD23F'); }],
  ['apple', 'APPLE', (g, T) => { T.C(g => { g.moveTo(50, 32); g.bezierCurveTo(20, 14, 6, 50, 22, 76); g.bezierCurveTo(32, 94, 44, 90, 50, 86); g.bezierCurveTo(56, 90, 68, 94, 78, 76); g.bezierCurveTo(94, 50, 80, 14, 50, 32); }, '#E2382C'); T.E(32, 48, 8, 11, '#FF7A6A', 0); T.L([[50, 34], [54, 14]], INK, 6); T.C(g => { g.moveTo(56, 20); g.quadraticCurveTo(72, 2, 86, 14); g.quadraticCurveTo(72, 28, 56, 20); }, '#4CA844'); }],
  ['tree', 'TREE', (g, T) => { T.R(42, 56, 16, 40, 3, '#7A5230'); for (const [x, y, r] of [[50, 30, 26], [28, 46, 20], [72, 46, 20]]) T.E(x, y, r, r * .92, '#3F9A3A'); T.E(50, 40, 24, 18, '#3F9A3A', 0); for (const [x, y, r] of [[42, 24, 10], [66, 40, 7], [30, 44, 6]]) T.E(x, y, r, r * .8, '#6CC050', 0); }],
  ['doghouse', 'DOGHOUSE', (g, T) => { T.R(20, 44, 60, 48, 3, '#E8D0A0'); T.C(g => { g.moveTo(38, 92); g.lineTo(38, 70); g.quadraticCurveTo(50, 52, 62, 70); g.lineTo(62, 92); g.closePath(); }, '#4A2E1C'); T.P([[10, 48], [50, 10], [90, 48]], '#E8402F'); T.R(8, 90, 84, 6, 2, '#B8783C'); }],
  ['bowl', 'WATER BOWL', (g, T) => { T.P([[10, 44], [90, 44], [78, 82], [22, 82]], '#E2493F'); T.E(50, 44, 40, 13, '#F06A5E'); T.E(50, 45, 32, 9, '#63BCE8'); T.E(40, 43, 10, 3, '#BDE8FF', 0); }],
  ['paw', 'PAW', (g, T) => { T.C(g => { g.moveTo(50, 46); g.bezierCurveTo(24, 46, 18, 84, 36, 86); g.bezierCurveTo(44, 87, 46, 82, 50, 82); g.bezierCurveTo(54, 82, 56, 87, 64, 86); g.bezierCurveTo(82, 84, 76, 46, 50, 46); }, '#7A4E28'); for (const [x, y, r] of [[20, 44, 10], [38, 24, 11], [62, 24, 11], [80, 44, 10]]) T.E(x, y, r, r * 1.25, '#7A4E28'); }],
  ['sun', 'SUN', (g, T) => { for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; T.L([[50 + Math.cos(a) * 34, 50 + Math.sin(a) * 34], [50 + Math.cos(a) * 46, 50 + Math.sin(a) * 46]], INK, 9); T.L([[50 + Math.cos(a) * 34, 50 + Math.sin(a) * 34], [50 + Math.cos(a) * 46, 50 + Math.sin(a) * 46]], '#FFB020', 4.5); } T.E(50, 50, 28, 28, '#FFD23F'); T.E(41, 46, 3, 3.6, '#111', 0); T.E(59, 46, 3, 3.6, '#111', 0); g.beginPath(); g.arc(50, 52, 12, .3, Math.PI - .3); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }],
  ['star', 'STAR', (g, T) => { T.star(50, 54, 44, '#FFD23F'); T.star(46, 50, 16, '#FFF0A0', 0); }],
  ['heart', 'HEART', (g, T) => { T.C(g => { g.moveTo(50, 88); g.bezierCurveTo(-8, 52, 14, 2, 50, 30); g.bezierCurveTo(86, 2, 108, 52, 50, 88); }, '#FF4D6D'); T.E(32, 34, 8, 6, '#FF9AB0', 0); }],
  ['fish', 'FISH', (g, T) => { T.P([[68, 50], [94, 28], [94, 72]], '#F28A20'); T.E(44, 50, 34, 22, '#FF9A3A'); T.C(g => { g.moveTo(34, 30); g.quadraticCurveTo(48, 12, 60, 32); }, '#F28A20'); T.E(24, 44, 4, 4.5, '#111', 0); T.L([[40, 36], [44, 50], [40, 64]], INK, 2.5); T.L([[52, 36], [56, 50], [52, 64]], INK, 2.5); }],
  ['bee', 'BEE', (g, T) => { T.E(40, 28, 16, 12, '#DDEFFF'); T.E(62, 28, 16, 12, '#DDEFFF'); T.E(50, 56, 30, 22, '#FFD23F'); g.save(); g.beginPath(); g.ellipse(50, 56, 30, 22, 0, 0, TAU); g.clip(); g.fillStyle = INK; g.fillRect(38, 30, 9, 52); g.fillRect(56, 30, 9, 52); g.restore(); T.E(50, 56, 30, 22, null); T.E(28, 52, 3, 3.5, '#111', 0); T.P([[80, 56], [92, 56], [80, 62]], INK); }],
  ['bird', 'BIRD', (g, T) => { T.E(48, 56, 28, 24, '#3AB8FF'); T.E(40, 62, 16, 12, '#1E8AD0', 0); T.E(70, 36, 15, 15, '#3AB8FF'); T.P([[82, 32], [96, 38], [82, 42]], '#F2A020'); T.E(73, 33, 2.6, 3, '#111', 0); T.P([[22, 50], [4, 44], [10, 62]], '#1E8AD0'); T.L([[42, 80], [42, 92]], '#F2A020', 4); T.L([[54, 80], [54, 92]], '#F2A020', 4); }],
  // up to 28
  ['feather', 'FEATHER', (g, T) => { T.C(g => { g.moveTo(12, 86); g.quadraticCurveTo(28, 14, 86, 12); g.quadraticCurveTo(80, 72, 12, 86); }, '#F4F8FF'); T.C(g => { g.moveTo(40, 70); g.quadraticCurveTo(68, 56, 82, 18); g.quadraticCurveTo(70, 68, 24, 82); }, '#B8D8F4', 0); T.L([[8, 92], [78, 20]], '#6A8AAA', 3); }],
  ['shell', 'SHELL', (g, T) => { T.C(g => { g.moveTo(50, 90); g.lineTo(8, 46); g.quadraticCurveTo(50, -14, 92, 46); g.closePath(); }, '#FFC8A8'); for (const x of [20, 35, 50, 65, 80]) T.L([[50, 86], [x, 26 + Math.abs(x - 50) * .5]], '#E0805A', 3); T.E(50, 88, 12, 7, '#FFE0CC'); }],
  ['acorn', 'ACORN', (g, T) => { T.E(50, 60, 26, 32, '#C88A48'); T.E(42, 58, 7, 14, '#E8B070', 0); T.C(g => { g.ellipse(50, 40, 32, 20, 0, Math.PI, 0); g.closePath(); }, '#7A4E28'); T.R(46, 8, 8, 14, 3, '#7A4E28'); }],
  ['cloud', 'CLOUD', (g, T) => { T.C(g => { g.moveTo(20, 74); g.bezierCurveTo(-2, 74, 2, 44, 24, 48); g.bezierCurveTo(24, 22, 58, 18, 62, 40); g.bezierCurveTo(84, 30, 104, 58, 84, 74); g.closePath(); }, '#FFFFFF'); T.L([[26, 66], [70, 66]], '#C8DCEC', 4); }],
  ['kite', 'KITE', (g, T) => { T.P([[52, 6], [86, 40], [52, 74], [22, 40]], '#FF4D6D'); T.P([[52, 6], [52, 74], [22, 40]], '#FFD23F'); T.L([[22, 40], [86, 40]], INK, 2.5); T.C(g => { g.moveTo(52, 74); g.bezierCurveTo(40, 82, 64, 88, 48, 96); }, null, 3); for (const [x, y] of [[46, 82], [56, 89]]) T.P([[x - 6, y - 4], [x + 6, y + 4], [x + 6, y - 4], [x - 6, y + 4]], '#3AB8FF', 2); }],
  ['mushroom', 'MUSHROOM', (g, T) => { T.R(38, 50, 24, 42, 9, '#F4E9D8'); T.C(g => { g.moveTo(8, 56); g.quadraticCurveTo(50, -18, 92, 56); g.closePath(); }, '#E2382C'); for (const [x, y, r] of [[34, 36, 7], [58, 26, 8], [72, 44, 5]]) T.E(x, y, r, r, '#FFFFFF', 0); }],
  ['basket', 'BASKET', (g, T) => { g.beginPath(); g.arc(50, 48, 30, Math.PI, 0); g.strokeStyle = INK; g.lineWidth = 11; g.stroke(); g.strokeStyle = '#8A5A2A'; g.lineWidth = 5; g.stroke(); T.P([[12, 46], [88, 46], [78, 92], [22, 92]], '#C8904C'); for (const x of [30, 44, 58, 72]) T.L([[x, 50], [x + (x - 50) * -.12, 90]], '#8A5A2A', 3); T.R(8, 40, 84, 13, 4, '#E8544A'); }],
  ['bench', 'BENCH', (g, T) => { for (const x of [20, 76]) T.R(x, 50, 6, 42, 2, '#3A3A44'); T.R(8, 20, 84, 11, 3, '#B8783C'); T.R(8, 36, 84, 11, 3, '#B8783C'); T.R(4, 56, 92, 13, 4, '#C88848'); }],
  ['moon', 'MOON', (g, T) => { T.C(g => { g.arc(50, 50, 40, .9, TAU - .9); g.quadraticCurveTo(36, 50, 74.9, 81.3); g.closePath(); }, '#FFE680'); T.E(36, 40, 5, 5, '#F2C840', 0); T.E(30, 62, 3.5, 3.5, '#F2C840', 0); T.star(80, 26, 9, '#FFD23F', 2); }],
  ['frisbee', 'FRISBEE', (g, T) => { T.E(50, 56, 44, 20, '#1E8AD0'); T.E(50, 50, 44, 20, '#3AB8FF'); T.E(50, 50, 26, 11, '#8AD8FF', 2.5); T.L([[14, 26], [26, 30]], INK, 3); T.L([[10, 38], [20, 40]], INK, 3); }],
  // up to 36
  ['fountain', 'FOUNTAIN', (g, T) => { T.E(50, 78, 44, 15, '#9A9086'); T.E(50, 72, 44, 15, '#CFC6B8'); T.E(50, 72, 35, 10, '#63BCE8'); T.R(44, 34, 12, 40, 3, '#B0A698'); T.E(50, 36, 20, 7, '#CFC6B8'); T.C(g => { g.moveTo(50, 30); g.quadraticCurveTo(30, 6, 26, 30); }, null, 3); T.C(g => { g.moveTo(50, 30); g.quadraticCurveTo(70, 6, 74, 30); }, null, 3); T.L([[50, 30], [50, 12]], '#63BCE8', 4); }],
  ['castle', 'SANDCASTLE', (g, T) => { T.R(22, 50, 56, 42, 2, '#E0C478'); T.R(8, 34, 24, 58, 2, '#EBD79A'); T.R(68, 34, 24, 58, 2, '#EBD79A'); for (const x of [8, 20, 68, 80]) T.R(x, 26, 12, 10, 1, '#EBD79A', 2.5); T.C(g => { g.moveTo(40, 92); g.lineTo(40, 74); g.quadraticCurveTo(50, 60, 60, 74); g.lineTo(60, 92); g.closePath(); }, '#8A6A34'); T.L([[50, 50], [50, 12]], INK, 4); T.P([[52, 12], [72, 20], [52, 28]], '#3AB8FF'); }],
  ['nest', 'NEST', (g, T) => { for (const x of [34, 50, 66]) T.E(x, 44, 12, 15, x === 50 ? '#BDE8FF' : '#FFF4E4'); T.C(g => { g.moveTo(6, 54); g.quadraticCurveTo(50, 110, 94, 54); g.quadraticCurveTo(50, 72, 6, 54); }, '#A87848'); for (const x of [22, 36, 50, 64, 78]) T.L([[x - 5, 74 - Math.abs(x - 50) * .25], [x + 5, 62 - Math.abs(x - 50) * .2]], '#6A4424', 2.5); }],
  ['rainbow', 'RAINBOW', (g, T) => { ['#E2382C', '#FF9A3A', '#FFD23F', '#4CA844', '#3AB8FF', '#A66BFF'].forEach((c, i) => { g.beginPath(); g.arc(50, 78, 44 - i * 6, Math.PI, 0); g.strokeStyle = c; g.lineWidth = 6.4; g.lineCap = 'butt'; g.stroke(); }); g.beginPath(); g.arc(50, 78, 47, Math.PI, 0); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.beginPath(); g.arc(50, 78, 11, Math.PI, 0); g.stroke(); for (const x of [14, 86]) { T.E(x - 6, 80, 10, 8, '#FFFFFF'); T.E(x + 6, 80, 10, 8, '#FFFFFF'); T.E(x, 76, 9, 8, '#FFFFFF'); T.E(x, 80, 12, 6, '#FFFFFF', 0); } }],
  ['log', 'LOG', (g, T) => { T.R(14, 30, 78, 42, 20, '#8A5E36'); T.L([[30, 38], [80, 38]], '#A87848', 5); T.E(22, 51, 14, 21, '#D8B078'); T.E(22, 51, 7, 11, null, 2.5); for (const x of [46, 62, 76]) T.L([[x, 52], [x + 9, 55]], '#5E3E22', 3); }],
  ['pine', 'PINE TREE', (g, T) => { T.R(43, 78, 14, 18, 2, '#6E4A2A'); for (let i = 0; i < 3; i++) T.P([[50, 4 + i * 20], [84 - (2 - i) * 9, 44 + i * 19], [16 + (2 - i) * 9, 44 + i * 19]], i % 2 ? '#3F9A4A' : '#2F7A3C'); }],
  ['collar', 'COLLAR', (g, T) => { T.E(50, 44, 40, 30, '#E2382C'); T.E(50, 44, 28, 19, '#FFFFFF'); T.E(50, 44, 28, 19, null); for (const a of [.6, 1.6, 2.5, 3.8, 4.7, 5.6]) T.E(50 + Math.cos(a) * 34, 44 + Math.sin(a) * 24.5, 3, 3, '#FFD23F', 1.5); T.E(50, 84, 11, 11, '#C8D0DC'); T.L([[50, 74], [50, 70]], INK, 4); }],
  ['slide', 'SLIDE', (g, T) => { T.L([[74, 18], [74, 92]], INK, 9); T.L([[90, 18], [90, 92]], INK, 9); T.L([[74, 18], [74, 92]], '#4A5568', 4); T.L([[90, 18], [90, 92]], '#4A5568', 4); for (const y of [36, 54, 72]) T.L([[74, 30 + (y - 36)], [90, 30 + (y - 36)]], '#4A5568', 4); T.C(g => { g.moveTo(80, 16); g.quadraticCurveTo(40, 40, 6, 86); g.lineTo(24, 92); g.quadraticCurveTo(52, 54, 88, 30); g.closePath(); }, '#F2B01E'); T.R(68, 10, 26, 10, 3, '#E8402F'); }]
].map(([k, name, draw]) => ({ k, name, draw }));
const BY = {}; ITEMS.forEach(it => { BY[it.k] = it; });

const MODES = {
  p3: { title: 'Pictures 3 × 3', blurb: 'little kids', size: 3, pool: 18, free: false },
  p4: { title: 'Pictures 4 × 4', blurb: 'the middle game', size: 4, pool: 28, free: false },
  p5: { title: 'Pictures 5 × 5', blurb: 'the big picture game', size: 5, pool: 36, free: true },
  n5: { title: 'Numbers 1 to 75', blurb: 'classic B-I-N-G-O', size: 5, pool: 75, free: true, numbers: true }
};
function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffled(a, R) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
// everything that can be called in a game: picture keys, or the numbers 1 to 75
function pool(mode) { const M = MODES[mode]; if (M.numbers) return Array.from({ length: 75 }, (_, i) => i + 1); return ITEMS.slice(0, M.pool).map(it => it.k); }
const LETTERS = 'BINGO';
function label(mode, v) { return MODES[mode].numbers ? LETTERS[Math.floor((v - 1) / 15)] + ' ' + v : BY[v].name; }
// the card with this number: cells in reading order, each a picture key, a number, or 'FREE'
function card(mode, id) {
  const M = MODES[mode], n = M.size, R = rng(id * 7919 + { p3: 11, p4: 23, p5: 37, n5: 53 }[mode] * 104729), cells = [];
  if (M.numbers) { const cols = []; for (let c = 0; c < 5; c++) cols.push(shuffled(Array.from({ length: 15 }, (_, i) => c * 15 + i + 1), R).slice(0, 5)); for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) cells.push(cols[c][r]); }
  else { const pick = shuffled(pool(mode), R); for (let i = 0; i < n * n; i++) cells.push(pick[i]); }
  if (M.free) cells[Math.floor(n * n / 2)] = 'FREE';
  return { mode, id, size: n, cells };
}
// the winning lines on a card, given what has been called. rule: 'line' (any row, column or diagonal) or 'full' (every square)
function wins(c, called, rule) {
  const n = c.size, hit = i => c.cells[i] === 'FREE' || called.has(c.cells[i]), lines = [];
  if (rule === 'full') { const all = c.cells.map((_, i) => i); return all.every(hit) ? [all] : []; }
  for (let r = 0; r < n; r++) lines.push(Array.from({ length: n }, (_, k) => r * n + k));
  for (let k = 0; k < n; k++) lines.push(Array.from({ length: n }, (_, r) => r * n + k));
  lines.push(Array.from({ length: n }, (_, k) => k * n + k), Array.from({ length: n }, (_, k) => k * n + (n - 1 - k)));
  return lines.filter(l => l.every(hit));
}
// a picture drawn on a little canvas of its own, px wide (kept, so each is drawn once per size)
const cache = {};
function icon(k, px) {
  const id = k + '|' + px; if (cache[id]) return cache[id];
  const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'); g.scale(px / 100, px / 100); BY[k].draw(g, tools(g)); return cache[id] = c;
}
window.BINGO = { ITEMS, BY, MODES, LETTERS, pool, label, card, wins, icon, rng, shuffled };
})();
