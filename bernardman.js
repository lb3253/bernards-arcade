/* =====================================================================
   BERNARDMAN: a maze chase in Bernard's yard
   ---------------------------------------------------------------------
   Bernard runs around a hedge maze gobbling up ballies (tennis balls).
   Rabbits and squirrels pop out of the burrow in the middle and pester
   him. Grab a bone and the tables turn: for a few seconds the critters
   are scared and Bernard gets to chase them. Clear every ballie to move
   on to the next yard. Every level is a new maze.

   Pad: d-pad moves · B picks · START pauses · SELECT back to the arcade
   Keys: arrows move · Space picks · P pause · M sound
   Touch: swipe to steer, or tap the arrows on the screen
   ===================================================================== */
(() => {
'use strict';
const W = 960, H = 540, TAU = Math.PI * 2;
const RS = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------------- canvas: the same small pixel page as the other pixel games ---------------- */
const canvas = document.getElementById('bm-canvas');
if (!canvas) return;
const PW = 900, PH = 422, SX = PW / W, SY = PH / H, PXS = RS >= 1.5 ? 3 : 2;
canvas.width = PW * PXS; canvas.height = PH * PXS;
const out = canvas.getContext('2d');
const page = document.createElement('canvas'); page.width = PW; page.height = PH;
const ctx = page.getContext('2d');
ctx.setTransform(SX, 0, 0, SY, 0, 0);
function present() { out.imageSmoothingEnabled = false; out.drawImage(page, 0, 0, canvas.width, canvas.height); }
const snapX = x => Math.round(x * SX) / SX, snapY = y => Math.round(y * SY) / SY;
function fitStage() {
  const stage = document.getElementById('bm-stage'); if (!stage) return;
  const vw = document.documentElement.clientWidth || innerWidth, vh = document.documentElement.clientHeight || innerHeight;
  let w = Math.max(280, vw - 8), h = w * 9 / 16; if (h > vh - 8) { h = Math.max(160, vh - 8); w = h * 16 / 9; }
  stage.style.width = Math.floor(w) + 'px'; stage.style.height = Math.floor(h) + 'px';
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function crunch(c, step) { // smooth picture -> pixel art: hard edges and fewer colours with a checker dither
  const g = c.getContext('2d'), w = c.width, h = c.height; let im; try { im = g.getImageData(0, 0, w, h); } catch (e) { return c; }
  const d = im.data;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
    if (d[i + 3] < 120) { d[i + 3] = 0; continue; } d[i + 3] = 255;
    const t = (BAYER[(y & 3) * 4 + (x & 3)] / 16 - .47) * step * .8;
    for (let k = 0; k < 3; k++) d[i + k] = clamp(Math.round((d[i + k] + t) / step) * step, 0, 255);
  }
  g.putImageData(im, 0, 0); return c;
}


/* ---------------- art helpers ---------------- */
const INK = '#2B1A10';
const IMG = {}; { const i = new Image(); i.src = '/art/spr-ka-bernard.png?v=2'; IMG.bernard = i; }
const ready = k => IMG[k] && IMG[k].complete && IMG[k].naturalWidth > 0;
function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function ell(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); }
function fs(g, f, s, lw) { if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw || 2; g.stroke(); } }
function font(sz, w) { return (w || 700) + ' ' + sz + 'px Fredoka, "Segoe UI", system-ui, sans-serif'; }
function text(g, s, x, y, sz, fill, stroke, align, lw) {
  g.font = font(sz); g.textAlign = align || 'center'; g.textBaseline = 'middle';
  if (stroke) { g.lineJoin = 'round'; g.lineWidth = lw || 4; g.strokeStyle = stroke; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y);
}
function panel(x, y, w, h, col, fill) { rr(ctx, x, y, w, h, 12); fs(ctx, fill || 'rgba(10,14,26,.82)', col || 'rgba(255,255,255,.18)', col ? 2.5 : 1.5); }
// Bernard's sheet: 0-3 standing · 4-11 walk · 12-19 run · 20-21 nose down · 22-24 jump · 25 bark. He faces left in the art.
const BSHEET = { fw: 690, fh: 504, cols: 5, feet: 80 / 84, tall: 468 }, BU = 468 / 5 / SX;
function bern(frame, x, y, h, flip, rot) {
  if (!ready('bernard')) return false; const S = BSHEET, k = h / S.tall, w = S.fw * k, fh = S.fh * k;
  ctx.save(); ctx.translate(snapX(x), snapY(y)); if (flip) ctx.scale(-1, 1); if (rot) ctx.rotate(rot); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(IMG.bernard, (frame % S.cols) * S.fw, Math.floor(frame / S.cols) * S.fh, S.fw, S.fh, -w / 2, -fh * S.feet, w, fh); ctx.restore(); return true;
}
function head(x, y, r) { ell(ctx, x, y, r, r); fs(ctx, '#F4E9D8', INK, 2.5); if (!ready('bernard')) return; ctx.save(); ell(ctx, x, y, r - 1, r - 1); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.drawImage(IMG.bernard, 36, 0, 212, 212, x - r, y - r, r * 2, r * 2); ctx.restore(); ell(ctx, x, y, r, r); fs(ctx, null, INK, 2.5); }

/* ---------------- the yard: a maze of hedges, made fresh for every level ---------------- */
const COLS = 27, ROWS = 19, T = 26, OX = 14, OY = 23;
const GATE = { x: 13, y: 7 }, START = { x: 13, y: 13 }, BONES = [[1, 3], [25, 3], [1, 15], [25, 15]];
const DIRS = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
const THEMES = [
  { name: 'THE BACK YARD', path: '#E6CF95', dark: '#1F5A2A', light: '#43A34F', speck: '#7BD46A' },
  { name: 'THE DOG PARK', path: '#DCC9A2', dark: '#7A3A14', light: '#D9772E', speck: '#F2B04A' },
  { name: 'THE BEACH', path: '#F3E3B5', dark: '#16607A', light: '#35A9C9', speck: '#9EE3F2' },
  { name: 'SNOW DAY', path: '#8D9DB8', dark: '#5F7FA2', light: '#EAF4FF', speck: '#FFFFFF' }
];
function rngOf(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// 1 = hedge, 0 = path, 2 = the burrow. The left half is dug at random and mirrored, then every dead end is opened up, so nobody gets cornered.
function makeMaze(level) {
  const R = rngOf(4000 + level * 131), g = []; for (let y = 0; y < ROWS; y++) g.push(new Array(COLS).fill(1));
  const cellOk = (x, y) => x >= 1 && x <= COLS - 2 && y >= 1 && y <= ROWS - 2 && !(y === 9 && x >= 11 && x <= 15);
  const dig = (x, y) => { g[y][x] = 0; g[y][COLS - 1 - x] = 0; };
  const seen = { '1,1': 1 }, stack = [[1, 1]]; dig(1, 1);
  while (stack.length) {
    const [x, y] = stack[stack.length - 1], opts = DIRS.filter(d => x + d.x * 2 <= 13 && cellOk(x + d.x * 2, y + d.y * 2) && !seen[(x + d.x * 2) + ',' + (y + d.y * 2)]);
    if (!opts.length) { stack.pop(); continue; }
    const d = opts[Math.floor(R() * opts.length)]; dig(x + d.x, y + d.y); dig(x + d.x * 2, y + d.y * 2); seen[(x + d.x * 2) + ',' + (y + d.y * 2)] = 1; stack.push([x + d.x * 2, y + d.y * 2]);
  }
  const knock = (x, y) => { const c = DIRS.filter(d => cellOk(x + d.x * 2, y + d.y * 2) && g[y + d.y][x + d.x] === 1); if (c.length) { const d = c[Math.floor(R() * c.length)]; dig(x + d.x, y + d.y); } };
  for (let pass = 0; pass < 3; pass++) for (let y = 1; y < ROWS; y += 2) for (let x = 1; x <= 13; x += 2) { if (!cellOk(x, y)) continue; const exits = DIRS.filter(d => g[y + d.y][x + d.x] === 0).length; if (exits <= 1 || (pass === 0 && R() < .1)) knock(x, y); }
  dig(12, 7); g[9][12] = g[9][13] = g[9][14] = 2;
  return g;
}

/* ---------------- sound ---------------- */
let ac = null, soundOn = true;
function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
function tone(f, d, type, vol, slide) { if (!soundOn || !audio()) return; try { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d); g.gain.setValueAtTime(vol || .05, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) { } }
let munchFlip = false;
const sfx = {
  menu: () => tone(660, .06, 'square', .04),
  go: () => { tone(523, .08, 'triangle', .06); setTimeout(() => tone(784, .14, 'triangle', .06), 90); },
  munch: () => { munchFlip = !munchFlip; tone(munchFlip ? 540 : 700, .04, 'triangle', .05); },
  bark: () => { tone(190, .09, 'sawtooth', .09, 120); setTimeout(() => tone(170, .12, 'sawtooth', .09, 100), 110); },
  bone: () => { sfx.bark(); [392, 494, 587, 784].forEach((f, i) => setTimeout(() => tone(f, .09, 'square', .05), 220 + i * 70)); },
  catch: () => tone(300, .22, 'square', .06, 1200),
  treat: () => [784, 988, 1175].forEach((f, i) => setTimeout(() => tone(f, .1, 'triangle', .06), i * 80)),
  heart: () => [659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .12, 'square', .05), i * 100)),
  spook: () => { tone(700, .5, 'sawtooth', .06, 140); setTimeout(() => tone(160, .3, 'sawtooth', .06, 90), 520); },
  clear: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => setTimeout(() => tone(f, i === 6 ? .45 : .11, 'square', .05), i * 110)),
  over: () => [392, 349, 330, 262].forEach((f, i) => setTimeout(() => tone(f, i === 3 ? .6 : .2, 'triangle', .06), i * 220))
};

/* ---------------- game state ---------------- */
// title -> ready -> play -> (spooked -> ready) or (clear -> ready, next yard) -> over
let state = 'title', back = 'title', time = 0, stateT = 0, menuIdx = 0, pauseIdx = 0;
let easy = true, level = 1, score = 0, best = 0, hearts = 3, nextHeart = 10000;
let maze = null, balls = null, left = 0, total = 0, yard = null, theme = THEMES[0];
let dog = null, want = { x: 0, y: 0 }, crit = [], power = 0, combo = 0, playT = 0, treat = { on: 0, done: 0 }, pops = [], puffs = [];
try { best = +localStorage.getItem('bman_best') || 0; easy = localStorage.getItem('bman_easy') !== '0'; } catch (e) { }
function save() { try { localStorage.setItem('bman_best', String(best)); localStorage.setItem('bman_easy', easy ? '1' : '0'); } catch (e) { } }
function go(s) { state = s; stateT = 0; }
const open = (x, y) => y >= 0 && y < ROWS && x >= 0 && x < COLS && maze[y][x] === 0;
const px = e => OX + (e.tx + e.dx * e.p + .5) * T, py = e => OY + (e.ty + e.dy * e.p + .5) * T;
function critSpeed() { return (easy ? 3.5 : 4.4) + Math.min(level - 1, 7) * .28; }
function powerTime() { return Math.max(4, (easy ? 9 : 7.5) - (level - 1) * .5); }
function resetActors() {
  dog = { tx: START.x, ty: START.y, dx: 0, dy: 0, p: 0, face: 1 }; want = { x: 0, y: 0 }; power = 0; combo = 0; playT = 0; treat.on = 0; pops = []; puffs = [];
  crit = [
    { kind: 'squirrel', col: '#B5651D', tail: '#D98A3A', ai: 'chase' }, { kind: 'rabbit', col: '#F4EFE6', tail: '#FFFFFF', ai: 'wander' },
    { kind: 'squirrel', col: '#8C8F99', tail: '#B9BCC6', ai: 'ahead' }, { kind: 'rabbit', col: '#C9A27A', tail: '#FFFFFF', ai: 'shy' }
  ].map((c, i) => Object.assign(c, { slot: i, out: false, wait: [.6, 3, 6, 9][i], tx: GATE.x, ty: GATE.y, dx: 0, dy: 0, p: 0, face: 1, scared: false, corner: [[1, 1], [25, 1], [1, 17], [25, 17]][i] }));
}
function loadLevel() {
  maze = makeMaze(level); theme = THEMES[(level - 1) % THEMES.length]; balls = []; left = 0;
  for (let y = 0; y < ROWS; y++) { balls.push(new Array(COLS).fill(0)); for (let x = 0; x < COLS; x++) if (maze[y][x] === 0 && !(x === START.x && y === START.y) && !(x === GATE.x && y === GATE.y)) { balls[y][x] = 1; left++; } }
  for (const [x, y] of BONES) balls[y][x] = 2;
  total = left; treat.done = 0; yard = bakeYard(); resetActors(); go('ready');
}
function newGame() { save(); level = 1; score = 0; hearts = easy ? 5 : 3; nextHeart = 10000; loadLevel(); sfx.go(); }
function toTitle() { menuIdx = 0; go('title'); }
function addScore(n, x, y) { score += n; if (score > best) best = score; if (x != null) pops.push({ x, y, s: '+' + n, t: 0 }); if (score >= nextHeart) { nextHeart += 10000; hearts++; sfx.heart(); } }
function turnBack(e) { if (e.dx || e.dy) { e.tx += e.dx; e.ty += e.dy; e.dx = -e.dx; e.dy = -e.dy; e.p = 1 - e.p; } }
function eat() {
  const v = balls[dog.ty][dog.tx]; if (!v) return; balls[dog.ty][dog.tx] = 0; left--;
  if (v === 1) { addScore(10); sfx.munch(); }
  else { addScore(50, px(dog), py(dog) - 16); power = powerTime(); combo = 0; sfx.bone(); for (const c of crit) if (c.out) { c.scared = true; turnBack(c); } }
  const got = total - left; if (treat.done < 2 && got >= Math.floor(total * (treat.done + 1) / 3)) { treat.done++; treat.on = 9; }
  if (left <= 0) { go('clear'); sfx.clear(); }
}
function moveDog(dt) {
  const b = dog, w = want.x || want.y;
  if (w && (b.dx || b.dy) && want.x === -b.dx && want.y === -b.dy) turnBack(b);
  let mv = (power > 0 ? 7.6 : 7) * dt;
  while (mv > 1e-6 && state === 'play') {
    if (!b.dx && !b.dy) { if (w && open(b.tx + want.x, b.ty + want.y)) { b.dx = want.x; b.dy = want.y; } else break; }
    const rest = 1 - b.p; if (mv < rest) { b.p += mv; mv = 0; }
    else { mv -= rest; b.tx += b.dx; b.ty += b.dy; b.p = 0; eat();
      if (w && open(b.tx + want.x, b.ty + want.y)) { b.dx = want.x; b.dy = want.y; } else if (!open(b.tx + b.dx, b.ty + b.dy)) { b.dx = 0; b.dy = 0; } }
  }
  if (b.dx) b.face = b.dx;
}
function critChoose(c) {
  const opts = DIRS.filter(d => open(c.tx + d.x, c.ty + d.y) && !(d.x === -c.dx && d.y === -c.dy));
  if (!opts.length) { c.dx = -c.dx; c.dy = -c.dy; if (!open(c.tx + c.dx, c.ty + c.dy)) c.dx = c.dy = 0; return; }
  const flee = c.scared && power > 0; let tg = null;
  if (flee || c.ai === 'chase') tg = { x: dog.tx, y: dog.ty };
  else if (c.ai === 'ahead') tg = { x: dog.tx + dog.dx * 4, y: dog.ty + dog.dy * 4 };
  else if (c.ai === 'shy') tg = Math.abs(c.tx - dog.tx) + Math.abs(c.ty - dog.ty) > 7 ? { x: dog.tx, y: dog.ty } : { x: c.corner[0], y: c.corner[1] };
  let d;
  if (!tg || Math.random() < (flee ? .15 : c.ai === 'chase' ? .15 : .3)) d = pick(opts);
  else { const far = o => (c.tx + o.x - tg.x) ** 2 + (c.ty + o.y - tg.y) ** 2; d = opts.reduce((a, o) => (flee ? far(o) > far(a) : far(o) < far(a)) ? o : a); }
  c.dx = d.x; c.dy = d.y;
}
function moveCrit(c, dt) {
  if (!c.out) { c.wait -= dt; if (c.wait <= 0 && Math.abs(dog.tx - GATE.x) + Math.abs(dog.ty - GATE.y) > 3 && !crit.some(o => o.out && o.tx === GATE.x && o.ty === GATE.y)) { c.out = true; c.scared = false; c.tx = GATE.x; c.ty = GATE.y; c.p = 0; c.dx = c.slot % 2 ? 1 : -1; c.dy = 0; puffs.push({ x: px(c), y: py(c), t: 0 }); } return; }
  let mv = critSpeed() * (c.scared && power > 0 ? .58 : 1) * dt;
  while (mv > 1e-6) {
    if (!c.dx && !c.dy) { critChoose(c); if (!c.dx && !c.dy) break; }
    const rest = 1 - c.p; if (mv < rest) { c.p += mv; mv = 0; } else { mv -= rest; c.tx += c.dx; c.ty += c.dy; c.p = 0; critChoose(c); }
  }
  if (c.dx) c.face = c.dx;
}
function meet() {
  for (const c of crit) { if (!c.out) continue; const dx = px(c) - px(dog), dy = py(c) - py(dog); if (dx * dx + dy * dy > (T * .66) ** 2) continue;
    if (c.scared && power > 0) { const n = 200 * Math.pow(2, Math.min(combo, 3)); combo++; puffs.push({ x: px(c), y: py(c), t: 0 }); addScore(n, px(c), py(c) - 14); c.out = false; c.scared = false; c.wait = 5; sfx.catch(); }
    else { go('spooked'); sfx.spook(); return; } }
}

/* ---------------- input: pad, keyboard, and click or touch on any on-screen button ---------------- */
const keys = {}, latch = {};
const IN = { prev: {}, hit: {} };
let zones = [];   // the clickable buttons, rebuilt every frame as they are drawn
function readInput() {
  const K = {}; for (const c in keys) if (keys[c]) K[c] = true; for (const c in latch) if (latch[c]) K[c] = true;
  let x = 0, y = 0, a = false, b = false, c = false, start = false, select = false;
  let gp = null; try { gp = Array.from(navigator.getGamepads ? navigator.getGamepads() : []).filter(g => g && g.connected !== false && g.buttons && g.buttons.length).sort((p, q) => p.index - q.index)[0]; } catch (e) { }
  if (gp) { const P = i => !!(gp.buttons[i] && (gp.buttons[i].pressed || gp.buttons[i].value > .5)), ax = gp.axes || [];
    if (P(14) || ax[0] < -.5) x -= 1; if (P(15) || ax[0] > .5) x += 1; if (P(12) || ax[1] < -.5) y -= 1; if (P(13) || ax[1] > .5) y += 1;
    const h = ax[9]; if (typeof h === 'number' && h >= -1.01 && h <= 1.01 && Math.abs(h) > .05 && ax.length >= 10) { const q = Math.round((h + 1) / .2857); if (q === 7 || q === 0 || q === 1) y = -1; if (q >= 1 && q <= 3) x = 1; if (q >= 3 && q <= 5) y = 1; if (q >= 5 && q <= 7) x = -1; }
    a = P(0); b = P(1); c = P(2) || P(3); start = P(9); select = P(8); }
  if (K.ArrowLeft) x -= 1; if (K.ArrowRight) x += 1; if (K.ArrowUp) y -= 1; if (K.ArrowDown) y += 1;
  a = a || !!K.Space || !!K.Enter; b = b || !!K.KeyC || !!K.KeyX; c = c || !!K.KeyT; start = start || !!K.Escape || !!K.KeyP; select = select || !!K.Backspace;
  const n = { ok: a, alt: b, auto: c, start, select, left: x < 0, right: x > 0, up: y < 0, down: y > 0 };
  for (const k in n) IN.hit[k] = n[k] && !IN.prev[k]; IN.prev = n;
  // holding a direction repeats, so a big card number is quick to reach
  for (const d of ['left', 'right', 'up', 'down']) { if (n[d]) { IN[d + 'T'] = (IN[d + 'T'] || 0) + 1; if (IN[d + 'T'] > 24 && IN[d + 'T'] % 5 === 0) IN.hit[d] = true; } else IN[d + 'T'] = 0; }
  for (const k in latch) latch[k] = false;
}
const KEYNAME = { ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown', ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', Enter: 'Enter', ' ': 'Space', Escape: 'Escape', c: 'KeyC', x: 'KeyX', t: 'KeyT', p: 'KeyP', m: 'KeyM' };
const codeOf = e => (e.code && e.code !== 'Unidentified') ? e.code : (KEYNAME[e.key] || KEYNAME[(e.key || '').toLowerCase()] || e.key);
const onKeyDown = ev => { const code = codeOf(ev); if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(code)) ev.preventDefault(); keys[code] = true; if (!ev.repeat) latch[code] = true; audio(); if (code === 'KeyM' && !ev.repeat) soundOn = !soundOn; };
const onKeyUp = e => { keys[codeOf(e)] = false; };
const onBlur = () => { for (const k in keys) keys[k] = false; };
let clicked = null;
canvas.addEventListener('pointerdown', e => { audio(); const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; for (let i = zones.length - 1; i >= 0; i--) { const z = zones[i]; if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) { clicked = z.fn; break; } } e.preventDefault(); });
function button(x, y, w, h, label, fn, o) { // draws a button and makes it clickable
  o = o || {}; rr(ctx, x, y, w, h, Math.min(12, h / 2)); fs(ctx, o.on ? '#C6FF3D' : o.fill || 'rgba(10,14,26,.85)', o.on ? INK : o.edge || 'rgba(255,255,255,.55)', 2.5);
  text(ctx, label, x + w / 2, y + h / 2 + 1, o.size || 16, o.on ? '#16210A' : o.col || '#FFFFFF'); zones.push({ x, y, w, h, fn });
}


function quitGame() { save(); if (typeof window.BM.onQuit === 'function') { stop(); window.BM.onQuit(); } else toTitle(); }
function pauseNow() { if (state === 'pause' || state === 'title' || state === 'over') return; back = state; state = 'pause'; pauseIdx = 0; sfx.menu(); }
function update(dt) {
  time += dt; readInput();
  if (clicked) { const f = clicked; clicked = null; f(); return; }
  if (state === 'pause') {
    if (IN.hit.up || IN.hit.down) { pauseIdx = 1 - pauseIdx; sfx.menu(); }
    if (IN.hit.start) state = back; else if (IN.hit.select) quitGame(); else if (IN.hit.ok) { if (pauseIdx === 0) state = back; else quitGame(); }
    return;
  }
  stateT += dt;
  if (state === 'title') {
    if (IN.hit.up || IN.hit.down) { menuIdx = 1 - menuIdx; sfx.menu(); }
    if (menuIdx === 1 && (IN.hit.left || IN.hit.right || IN.hit.ok)) { easy = !easy; sfx.menu(); save(); }
    else if (IN.hit.ok || IN.hit.start) newGame(); else if (IN.hit.select) quitGame();
    return;
  }
  if (state === 'over') { if (stateT > 1.2) { if (IN.hit.ok || IN.hit.start) newGame(); else if (IN.hit.alt || IN.hit.select) toTitle(); } return; }
  if (IN.hit.start || IN.hit.select) { pauseNow(); return; }
  const P = IN.prev; if (P.left) want = { x: -1, y: 0 }; else if (P.right) want = { x: 1, y: 0 }; else if (P.up) want = { x: 0, y: -1 }; else if (P.down) want = { x: 0, y: 1 };
  for (const p of pops) { p.t += dt; p.y -= 22 * dt; } pops = pops.filter(p => p.t < 1); for (const p of puffs) p.t += dt; puffs = puffs.filter(p => p.t < .5);
  if (state === 'ready') { if (stateT > 1.8) go('play'); }
  else if (state === 'play') {
    playT += dt;
    if (power > 0) { power -= dt; if (power <= 0) { power = 0; combo = 0; for (const c of crit) c.scared = false; } }
    if (treat.on > 0) { treat.on -= dt; if (dog.tx === START.x && dog.ty === START.y) { treat.on = 0; addScore(500, px(dog), py(dog) - 16); sfx.treat(); } }
    moveDog(dt); if (state !== 'play') return;
    for (const c of crit) moveCrit(c, dt); meet();
  }
  else if (state === 'spooked') { if (stateT > 1.7) { hearts--; if (hearts <= 0) { save(); go('over'); sfx.over(); } else { resetActors(); go('ready'); } } }
  else if (state === 'clear') { if (stateT > 2.6) { level++; loadLevel(); } }
}

/* ---------------- drawing ---------------- */
function bakeYard() {
  const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d'); g.scale(SX, SY);
  g.fillStyle = '#0E1424'; g.fillRect(0, 0, W, H);
  const R = rngOf(level * 9 + 5), wall = (x, y) => x < 0 || y < 0 || x >= COLS || y >= ROWS ? false : maze[y][x] === 1;
  g.fillStyle = theme.path; g.fillRect(OX, OY, COLS * T, ROWS * T);
  for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(OX + R() * COLS * T, OY + R() * ROWS * T, 3, 2); }
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    if (maze[y][x] !== 1) continue; const X = OX + x * T, Y = OY + y * T;
    g.fillStyle = theme.dark; g.fillRect(X, Y, T, T);
    const l = wall(x - 1, y) ? 0 : 3, r = wall(x + 1, y) ? 0 : 3, u = wall(x, y - 1) ? 0 : 3, d = wall(x, y + 1) ? 0 : 6;
    g.fillStyle = theme.light; g.fillRect(X + l, Y + u, T - l - r, T - u - d);
    for (let k = 0; k < 3; k++) { g.fillStyle = theme.speck; g.fillRect(X + 4 + R() * (T - 11), Y + 4 + R() * (T - 14), 3, 2); }
  }
  // the burrow in the middle, where the rabbits and squirrels live, and its doorway
  const bx = OX + 12 * T, by = OY + 9 * T; rr(g, bx - 4, by - 3, T * 3 + 8, T + 6, 10); fs(g, '#7A5230', INK, 3);
  ell(g, bx + T * 1.5, by + T * .62, T * 1.25, T * .34); fs(g, '#3A2412');
  g.fillStyle = '#3A2412'; g.fillRect(OX + 13 * T + 6, OY + 8 * T - 1, T - 12, T); g.fillStyle = '#7A5230'; g.fillRect(OX + 13 * T + 3, OY + 8 * T - 1, 3, T); g.fillRect(OX + 14 * T - 6, OY + 8 * T - 1, 3, T);
  g.setTransform(1, 0, 0, 1, 0, 0); return crunch(c, 14);
}
let lawn = null;
function bakeLawn() {
  const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d'); g.scale(SX, SY);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3C9A48'); gr.addColorStop(1, '#1D5A2A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 120) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x, 0, 60, H); }
  const R = rngOf(77); for (let i = 0; i < 260; i++) { g.fillStyle = R() < .5 ? 'rgba(0,0,0,.12)' : 'rgba(190,255,140,.18)'; g.fillRect(R() * W, R() * H, 3, 5); }
  const sp = g.createRadialGradient(W / 2, 220, 30, W / 2, 220, 520); sp.addColorStop(0, 'rgba(255,240,170,.22)'); sp.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = sp; g.fillRect(0, 0, W, H);
  g.setTransform(1, 0, 0, 1, 0, 0); return crunch(c, 16);
}
function backdrop(dim) { if (!lawn) lawn = bakeLawn(); ctx.imageSmoothingEnabled = false; ctx.drawImage(lawn, 0, 0, W, H); if (dim) { ctx.fillStyle = 'rgba(6,14,8,' + dim + ')'; ctx.fillRect(0, 0, W, H); } }
function ball(x, y, r) { ell(ctx, x, y, r, r); fs(ctx, '#D7F23C', INK, r > 4 ? 2 : 1); if (r > 4) { ctx.beginPath(); ctx.arc(x - r * .9, y, r * .9, -.9, .9); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = r * .16; ctx.stroke(); } }
function bone(x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  const shape = () => { ctx.beginPath(); ctx.rect(-s, -s * .24, s * 2, s * .48); for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { ctx.moveTo(a * s + s * .36, b * s * .3); ctx.arc(a * s, b * s * .3, s * .36, 0, TAU); } };
  shape(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, s * .3); ctx.lineJoin = 'round'; ctx.stroke(); shape(); ctx.fillStyle = '#FFF8E8'; ctx.fill(); ctx.restore();
}
function pupcup(x, y, s) { ctx.beginPath(); ctx.moveTo(x - s, y - s * .3); ctx.lineTo(x + s, y - s * .3); ctx.lineTo(x + s * .7, y + s); ctx.lineTo(x - s * .7, y + s); ctx.closePath(); fs(ctx, '#FFFFFF', INK, 2); ell(ctx, x, y - s * .45, s * 1.05, s * .5); fs(ctx, '#FFF3D6', INK, 2); ell(ctx, x, y - s * .95, s * .6, s * .4); fs(ctx, '#FFF3D6', INK, 2); ell(ctx, x, y - s * 1.35, s * .25, s * .22); fs(ctx, '#FF4D6D', INK, 1.5); }
// look: 'calm' draws the animal in its own colours whatever the game is doing
function critter(c, x, y, s, look) {
  const sc = look !== 'calm' && c.scared && power > 0, flash = sc && power < 2 && Math.floor(time * 8) % 2 === 0;
  const body = sc ? (flash ? '#FFFFFF' : '#7FB2FF') : c.col, tail = sc ? (flash ? '#FFFFFF' : '#B4D2FF') : c.tail;
  const hop = c.kind === 'rabbit' ? Math.abs(Math.sin(time * 9 + c.slot)) * s * .45 : Math.abs(Math.sin(time * 14 + c.slot)) * s * .14;
  ell(ctx, x, y + s * .9, s * .8, s * .24); fs(ctx, 'rgba(0,0,0,.22)');
  ctx.save(); ctx.translate(snapX(x + (sc ? Math.sin(time * 40) * 1.2 : 0)), snapY(y - hop)); if (c.face < 0) ctx.scale(-1, 1);
  const lw = Math.max(1.5, s * .13);
  if (c.kind === 'rabbit') {
    ell(ctx, -s * .85, s * .2, s * .27, s * .27); fs(ctx, tail, INK, lw);
    ell(ctx, 0, s * .22, s * .85, s * .66); fs(ctx, body, INK, lw);
    for (const [ex, rot] of [[.42, -.28], [.78, .18]]) { ctx.save(); ctx.translate(s * ex, -s * .62); ctx.rotate(rot); ell(ctx, 0, -s * .42, s * .17, s * .55); fs(ctx, body, INK, lw); ell(ctx, 0, -s * .42, s * .07, s * .36); fs(ctx, sc ? '#DCEBFF' : '#F7A8B8'); ctx.restore(); }
    ell(ctx, s * .6, -s * .25, s * .5, s * .45); fs(ctx, body, INK, lw); ell(ctx, s * 1.06, -s * .2, s * .1, s * .08); fs(ctx, '#F06A8A');
  } else {
    ctx.save(); ctx.translate(-s * .78, -s * .3); ctx.rotate(-.35); ell(ctx, 0, 0, s * .42, s * .92); fs(ctx, tail, INK, lw); ctx.restore();
    ell(ctx, 0, s * .26, s * .7, s * .62); fs(ctx, body, INK, lw);
    ell(ctx, s * .42, -s * .7, s * .15, s * .2); fs(ctx, body, INK, lw);
    ell(ctx, s * .6, -s * .3, s * .46, s * .4); fs(ctx, body, INK, lw); ell(ctx, s * 1.03, -s * .25, s * .09, s * .08); fs(ctx, INK);
  }
  if (sc) { ell(ctx, s * .72, -s * .38, s * .17, s * .17); fs(ctx, '#FFFFFF', INK, 1); ell(ctx, s * .77, -s * .38, s * .07, s * .07); fs(ctx, INK); }
  else { ell(ctx, s * .74, -s * .38, s * .09, s * .1); fs(ctx, INK); }
  ctx.restore();
}
function drawDog(x, y, spin) {
  const mv = state === 'play' && (dog.dx || dog.dy), f = mv ? 12 + Math.floor(time * 22) % 8 : Math.floor(time * 4) % 4;
  ell(ctx, x, y + 11, 17, 5); fs(ctx, 'rgba(0,0,0,.25)');
  if (power > 0 && (power > 2 || Math.floor(time * 8) % 2)) { ell(ctx, x, y + 1, 22, 17); fs(ctx, 'rgba(255,210,63,.32)', '#FFD23F', 2); }
  if (spin) { ctx.save(); ctx.translate(x, y); ctx.rotate(spin); const ok = bern(f, 0, 13, 34, dog.face > 0); ctx.restore(); if (ok) return; }
  else if (bern(f, x, y + 13, 34, dog.face > 0)) return;
  ell(ctx, x, y, 11, 11); fs(ctx, '#B5651D', INK, 2);
}
function hud() {
  const cx = 836; panel(726, 23, 220, 494);
  text(ctx, 'BERNARDMAN', cx, 48, 24, '#FFD23F', INK, 'center', 5);
  text(ctx, 'SCORE', cx, 78, 12, '#B4C2E2'); text(ctx, String(score), cx, 102, 28, '#FFFFFF', INK, 'center', 5);
  text(ctx, 'BEST  ' + best, cx, 130, 13, '#FFE680');
  text(ctx, 'LEVEL ' + level, cx, 158, 17, '#C6FF3D', INK, 'center', 4); text(ctx, theme.name, cx, 178, 12, '#B4C2E2');
  const n = Math.min(hearts, 6); for (let i = 0; i < n; i++) head(cx - (n - 1) * 15 + i * 30, 210, 12);
  if (power > 0) { text(ctx, 'BONE POWER!  CHASE THEM!', cx, 242, 13, '#FFD23F', INK, 'center', 3); rr(ctx, 746, 254, 180, 10, 5); fs(ctx, 'rgba(255,255,255,.15)'); rr(ctx, 746, 254, 180 * clamp(power / powerTime(), 0, 1), 10, 5); fs(ctx, '#FFD23F'); }
  else { bone(760, 250, 7, -.3); text(ctx, 'Grab a bone, then chase!', cx + 12, 250, 12, '#B4C2E2'); }
  ball(770, 284, 5); text(ctx, left + ' ballies left', cx + 10, 284, 13, '#FFFFFF');
  const set = (x, y) => () => { want = { x, y }; };
  button(cx - 28, 310, 56, 46, '▲', set(0, -1), { size: 20 }); button(cx - 88, 360, 56, 46, '◀', set(-1, 0), { size: 20 }); button(cx + 32, 360, 56, 46, '▶', set(1, 0), { size: 20 }); button(cx - 28, 410, 56, 46, '▼', set(0, 1), { size: 20 });
  button(746, 470, 180, 36, 'START · PAUSE', pauseNow, { size: 13 });
}
function banner(a, b, col) { const cx = OX + COLS * T / 2; rr(ctx, cx - 230, 224, 460, b ? 96 : 70, 16); fs(ctx, 'rgba(10,14,26,.88)', '#FFFFFF', 3); text(ctx, a, cx, b ? 254 : 260, 40, col || '#FFD23F', INK, 'center', 8); if (b) text(ctx, b, cx, 296, 17, '#FFFFFF', INK, 'center', 4); }
function drawPlay() {
  ctx.imageSmoothingEnabled = false; ctx.drawImage(yard, 0, 0, W, H);
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const v = balls[y][x]; if (!v) continue; const cx = OX + (x + .5) * T, cy = OY + (y + .5) * T; if (v === 1) ball(cx, cy, 3.4); else bone(cx, cy, 7.5 + Math.sin(time * 6), Math.sin(time * 3) * .3); }
  if (treat.on > 0 && (treat.on > 2.5 || Math.floor(time * 8) % 2)) pupcup(OX + (START.x + .5) * T, OY + (START.y + .5) * T + 2, 8);
  for (const c of crit) if (!c.out) critter(c, OX + (12.36 + c.slot * .76) * T, OY + 9.42 * T, 7.5, 'calm');
  for (const p of puffs) { ctx.globalAlpha = 1 - p.t / .5; ell(ctx, p.x, p.y, 8 + p.t * 40, 8 + p.t * 40); fs(ctx, '#FFFFFF'); ctx.globalAlpha = 1; }
  const happy = state === 'spooked';
  for (const c of crit) if (c.out) critter(c, px(c), py(c) + 2 - (happy ? Math.abs(Math.sin(time * 12)) * 6 : 0), 11);
  drawDog(px(dog), py(dog), happy ? stateT * 9 : 0);
  for (const p of pops) text(ctx, p.s, p.x, p.y, 16, '#FFFFFF', INK, 'center', 4);
  hud();
  if (state === 'ready') banner('GET READY!', 'LEVEL ' + level + '  ·  ' + theme.name);
  else if (state === 'clear') banner('YARD CLEAR!', 'Good boy, Bernard!', '#C6FF3D');
  else if (state === 'spooked') banner('WHOOPS!', hearts > 1 ? 'They got Bernard. Try again!' : 'They got Bernard!', '#FF4D6D');
  else if (state === 'over') {
    ctx.fillStyle = 'rgba(6,10,20,.6)'; ctx.fillRect(0, 0, W, H); const cx = W / 2; rr(ctx, cx - 260, 130, 520, 290, 18); fs(ctx, 'rgba(10,14,26,.94)', '#FFFFFF', 3);
    text(ctx, 'GAME OVER', cx, 182, 58, '#FF4D6D', INK, 'center', 10); text(ctx, 'Score  ' + score, cx, 244, 30, '#FFFFFF', INK, 'center', 5);
    text(ctx, score >= best && score > 0 ? 'NEW BEST SCORE!' : 'Best  ' + best, cx, 284, 18, '#FFE680', INK, 'center', 4);
    if (stateT > 1.2) { button(cx - 230, 330, 260, 56, 'B  ·  PLAY AGAIN', newGame, { on: true, size: 20 }); button(cx + 50, 330, 180, 56, 'A  ·  MENU', toTitle, { size: 18 }); }
  }
}
const SHOW = [{ kind: 'rabbit', col: '#F4EFE6', tail: '#FFFFFF', slot: 1, face: 1 }, { kind: 'squirrel', col: '#B5651D', tail: '#D98A3A', slot: 0, face: 1 }, { kind: 'rabbit', col: '#C9A27A', tail: '#FFFFFF', slot: 3, face: 1 }];
function logo(y, size) { ctx.font = font(size); const a = ctx.measureText('BERNARD').width, b = ctx.measureText('MAN').width, x = W / 2 - (a + b) / 2; text(ctx, 'BERNARD', x, y, size, '#FFFFFF', INK, 'left', size * .15); text(ctx, 'MAN', x + a, y, size, '#FFD23F', INK, 'left', size * .15); }
function drawTitle() {
  backdrop(.1); logo(104, 100);
  text(ctx, 'Gobble up the ballies. Grab a bone, then chase the rabbits and squirrels!', W / 2, 180, 18, '#FFE680', INK, 'center', 4);
  const y = 268, bx = (time * 170) % (W + 520) - 160;
  for (let i = 0, x = 50; x < W - 30; i++, x += 36) if (x > bx + 20) { if (i % 8 === 6) bone(x, y, 11, .3); else ball(x, y, 6); }
  SHOW.forEach((c, i) => critter(c, bx + 150 + i * 70, y + 4, 19, 'calm'));
  ell(ctx, bx, y + 26, 40, 8); fs(ctx, 'rgba(0,0,0,.25)'); bern(12 + Math.floor(time * 22) % 8, bx, y + 30, 78, true);
  button(W / 2 - 190, 330, 380, 58, 'START', newGame, { on: menuIdx === 0, size: 28 });
  button(W / 2 - 190, 400, 380, 46, easy ? '◀   PUPPY  ·  easy   ▶' : '◀   BIG DOG  ·  harder   ▶', () => { menuIdx = 1; easy = !easy; save(); }, { on: menuIdx === 1, size: 18 });
  text(ctx, 'BEST  ' + best, W / 2, 472, 18, '#FFFFFF', INK, 'center', 4);
  text(ctx, 'Arrows or d-pad move  ·  B picks  ·  START pauses  ·  SELECT: back to the arcade', W / 2, 508, 13, '#FFE680', INK, 'center', 3);
}
function drawPause() {
  ctx.fillStyle = 'rgba(6,10,20,.66)'; ctx.fillRect(0, 0, W, H); const cx = W / 2; rr(ctx, cx - 200, 150, 400, 240, 18); fs(ctx, 'rgba(10,14,26,.95)', '#FFFFFF', 3);
  text(ctx, 'PAUSED', cx, 196, 44, '#FFD23F', INK, 'center', 8);
  button(cx - 150, 240, 300, 52, 'KEEP PLAYING', () => { state = back; }, { on: pauseIdx === 0, size: 20 });
  button(cx - 150, 304, 300, 52, 'BACK TO THE ARCADE', quitGame, { on: pauseIdx === 1, size: 18 });
}
function render() { zones = []; const s = state === 'pause' ? back : state; if (s === 'title') drawTitle(); else drawPlay(); if (state === 'pause') drawPause(); present(); }

/* ---------------- swipe to steer, for tablets and phones ---------------- */
let swipe = null;
canvas.addEventListener('pointerdown', e => { swipe = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointermove', e => { if (!swipe) return; const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y; if (Math.hypot(dx, dy) < 22) return; want = Math.abs(dx) > Math.abs(dy) ? { x: Math.sign(dx), y: 0 } : { x: 0, y: Math.sign(dy) }; swipe = { x: e.clientX, y: e.clientY }; });
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) canvas.addEventListener(n, () => { swipe = null; });

/* ---------------- loop + arcade hookup ---------------- */
let raf = 0, last = 0, acc = 0, running = false;
function loop(ts) {
  if (!running) return; raf = requestAnimationFrame(loop);
  if (!last) last = ts; let dt = (ts - last) / 1000; last = ts; if (dt > .1) dt = .1; acc += dt;
  try { let n = 0; while (acc >= 1 / 60 && n < 4) { update(1 / 60); acc -= 1 / 60; n++; } render(); } catch (err) { if (window.console) console.error('bernardman frame', err); }
}
function start() {
  if (running) return; running = true; fitStage(); state = 'title'; stateT = 0; time = 0; menuIdx = 0;
  IN.prev = { ok: true, alt: true, auto: true, start: true, select: true, left: true, right: true, up: true, down: true };   // ignore the press that opened the game
  window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlur); window.addEventListener('resize', fitStage);
  last = 0; raf = requestAnimationFrame(loop);
}
function stop() { running = false; cancelAnimationFrame(raf); window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur); window.removeEventListener('resize', fitStage); for (const k in keys) keys[k] = false; }
window.BM = {
  start, stop, onQuit: null, get state() { return state; },
  // test hooks
  mazeOf: makeMaze,
  dbg() { return { state, level, score, best, hearts, left, total, power, easy, dog: dog && { tx: dog.tx, ty: dog.ty, dx: dog.dx, dy: dog.dy }, crit: crit.map(c => ({ out: c.out, tx: c.tx, ty: c.ty, scared: c.scared })), maze, balls }; },
  steer(x, y) { want = { x, y }; },
  set(o) { if (o.left != null) left = o.left; if (o.hearts != null) hearts = o.hearts; if (o.power != null) { power = o.power; for (const c of crit) if (c.out) c.scared = true; } if (o.level != null) { level = o.level; loadLevel(); } },
  poster() { // card art (used to make art/card-bernardman.jpg)
    running = false; cancelAnimationFrame(raf); backdrop(.05);
    text(ctx, 'BERNARD', W / 2, 84, 80, '#FFFFFF', INK, 'center', 13); text(ctx, 'MAN', W / 2, 184, 124, '#FFD23F', INK, 'center', 17);
    for (let x = 40; x < 300; x += 52) ball(x, 420, 11); bone(700, 300, 24, -.3);
    ell(ctx, 440, 492, 130, 18); fs(ctx, 'rgba(0,0,0,.25)'); bern(14, 440, 500, 210, true);
    critter(SHOW[0], 640, 440, 34, 'calm'); critter(SHOW[1], 800, 450, 40, 'calm');
    present();
  }
};
})();
