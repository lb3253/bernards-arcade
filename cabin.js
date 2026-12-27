/* =====================================================================
   BERNARD IN THE CABIN: listen for Tita
   ---------------------------------------------------------------------
   You are Bernard. Your spot is the rug by the front door of the cabin.
   Tita is somewhere in the house, and every so often she calls out:

     "Do you...?"            that means OUTSIDE. Race to the back door!
     "Where's the ballies?"  sniff out the hidden ballies and bring them, one
                             at a time, to Nick or Giulia.
     "Who wants a bone?"     run to Tita for a bone, then you get ZOOMIES.
     "Bernard, catch!"       Nick and Giulia toss ballies. Be there to catch.
     DING DONG!              bark three times at the front door.

   Running around makes Bernard thirsty: drink from his bowl in the kitchen
   or he slows down. Look out for the robot vacuum (a bark scares it).
   Then trot back to your rug. Miss a call and you lose a heart; five good
   calls in a row win one back.

   Pad: d-pad moves · B barks · START pauses · SELECT back to the arcade
   Keys: arrows move · Space barks · P pause · M sound
   Touch: hold a finger on the screen and Bernard runs to it

   QUICK EDIT GUIDE
     • The floor plan ........ WALLS, FURN (solid things), SPOTS (hiding places)
     • What Tita says ........ CALLS
     • How long you get ...... outTime(), ballTime(), ballCount()
     • How thirsty he gets ... THIRST
     • The order of calls .... FIRST_CALLS, pickCall()
   ===================================================================== */
(() => {
'use strict';
const W = 960, H = 540, TAU = Math.PI * 2;
const RS = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------------- canvas: the same small pixel page as the other pixel games ---------------- */
const canvas = document.getElementById('cb-canvas');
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
  const stage = document.getElementById('cb-stage'); if (!stage) return;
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
for (const [k, f] of [['nick', 'nic'], ['nickHop', 'nic-hop'], ['giulia', 'giulia'], ['giuliaHop', 'giulia-hop']]) { const i = new Image(); i.src = '/art/spr-hop-' + f + '.png?v=2'; IMG[k] = i; }
const ready = k => IMG[k] && IMG[k].complete && IMG[k].naturalWidth > 0;
function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function ell(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); }
function fs(g, f, s, lw) { if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw || 2; g.stroke(); } }
function font(sz, w) { return (w || 700) + ' ' + sz + 'px Fredoka, "Segoe UI", system-ui, sans-serif'; }
function text(g, s, x, y, sz, fill, stroke, align, lw, mw) {
  g.font = font(sz); g.textAlign = align || 'center'; g.textBaseline = 'middle';
  if (mw) { const tw = g.measureText(s).width; if (tw > mw) g.font = font(Math.max(8, sz * mw / tw)); }
  if (stroke) { g.lineJoin = 'round'; g.lineWidth = lw || 4; g.strokeStyle = stroke; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y);
}
// Bernard's sheet: 0-3 standing · 4-11 walk · 12-19 run · 20-21 nose down · 22-24 jump · 25 bark. He faces left in the art.
const BSHEET = { fw: 690, fh: 504, cols: 5, feet: 80 / 84, tall: 468 };
function bern(g, frame, x, y, h, flip) {
  if (!ready('bernard')) return false; const S = BSHEET, k = h / S.tall, w = S.fw * k, fh = S.fh * k;
  g.save(); g.translate(snapX(x), snapY(y)); if (flip) g.scale(-1, 1); g.imageSmoothingEnabled = false;
  g.drawImage(IMG.bernard, (frame % S.cols) * S.fw, Math.floor(frame / S.cols) * S.fh, S.fw, S.fh, -w / 2, -fh * S.feet, w, fh); g.restore(); return true;
}

/* ---------------- the cabin: walls, furniture, hiding places ---------------- */
const IN_ = { x: 30, y: 56, w: 900, h: 464 };            // the inside of the cabin (the floor)
const RUG = { x: 200, y: 466, rx: 64, ry: 30 };          // Bernard's spot, just inside the front door
const FRONT = { x: 165, w: 70 };                         // front door, in the bottom wall
const BACK = { x: 742, w: 66 };                          // back door, in the top wall
const BACKZONE = { x: BACK.x - 10, y: IN_.y, w: BACK.w + 20, h: 54 };
// inside walls, with gaps left for the doorways
const WALLS = [
  [30, 264, 140, 12], [250, 264, 135, 12],               // bedroom wall (door gap 170..250)
  [374, 56, 12, 220],                                    // bedroom / den wall
  [594, 56, 12, 56], [594, 190, 12, 178], [594, 450, 12, 70]   // kitchen wall (door gaps 112..190 and 368..450)
];
// solid furniture: [x, y, w, h, kind]
const FURN = [
  [46, 70, 150, 120, 'bed'], [204, 70, 40, 36, 'nightstand'], [286, 66, 82, 34, 'dresser'], [328, 214, 36, 36, 'basket'],
  [396, 58, 188, 28, 'books'], [400, 130, 56, 56, 'chair'], [544, 220, 36, 36, 'plant'],
  [30, 300, 26, 100, 'fire'], [290, 318, 170, 52, 'couch'], [325, 404, 100, 40, 'table'], [470, 486, 110, 28, 'tv'], [60, 410, 54, 50, 'chair'],
  [612, 58, 56, 56, 'fridge'], [886, 130, 44, 210, 'counter'], [690, 250, 120, 76, 'dining'], [612, 472, 34, 40, 'trash'], [842, 60, 70, 34, 'wood']
];
// where a ballie can hide: [x, y, what it is hiding by]
const SPOTS = [
  [120, 208, 'under the bed'], [224, 126, 'by the nightstand'], [328, 118, 'by the dresser'], [308, 234, 'by the toy basket'],
  [490, 104, 'by the bookshelf'], [474, 160, 'behind the armchair'], [528, 240, 'by the plant'],
  [74, 350, 'by the fireplace'], [272, 344, 'beside the couch'], [375, 387, 'behind the coffee table'], [525, 468, 'by the TV'], [132, 430, 'by the armchair'],
  [640, 132, 'by the fridge'], [750, 344, 'under the kitchen table'], [868, 236, 'by the counter'], [872, 112, 'by the firewood'], [664, 492, 'by the trash can'], [800, 470, 'by the dog bowls']
];
const TITA_AT = [[262, 176], [500, 206], [500, 420], [662, 224], [836, 410], [150, 336], [690, 420], [440, 292], [846, 160]];   // Tita, Nick and Giulia each stand at one of these
const BOWL = { x: 748, y: 492 };                         // his water, in the kitchen
const THIRST = { run: .032, give: .1, slow: .3 };
const SOLID = WALLS.map(w => ({ x: w[0], y: w[1], w: w[2], h: w[3] })).concat(FURN.map(f => ({ x: f[0], y: f[1], w: f[2], h: f[3] })));
const DOG_R = 12;
function blocked(x, y) {
  if (x < IN_.x + DOG_R || x > IN_.x + IN_.w - DOG_R || y < IN_.y + DOG_R || y > IN_.y + IN_.h - DOG_R) return true;
  for (const s of SOLID) if (x > s.x - DOG_R && x < s.x + s.w + DOG_R && y > s.y - DOG_R && y < s.y + s.h + DOG_R) return true;
  return false;
}
const onRug = (x, y) => { const dx = (x - RUG.x) / (RUG.rx - 6), dy = (y - RUG.y) / (RUG.ry + 4); return dx * dx + dy * dy <= 1; };
const inZone = (z, x, y) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h;

/* ---------------- sound ---------------- */
let ac = null, soundOn = true;
function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
function tone(f, d, type, vol, slide) { if (!soundOn || !audio()) return; try { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d); g.gain.setValueAtTime(vol || .05, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) { } }
const sfx = {
  menu: () => tone(660, .06, 'square', .04),
  go: () => { tone(523, .08, 'triangle', .06); setTimeout(() => tone(784, .14, 'triangle', .06), 90); },
  call: () => { tone(880, .1, 'triangle', .07); setTimeout(() => tone(1175, .16, 'triangle', .07), 110); },
  bark: () => { tone(190, .09, 'sawtooth', .09, 120); setTimeout(() => tone(170, .12, 'sawtooth', .09, 100), 110); },
  sniff: () => tone(1500, .03, 'triangle', .02),
  found: () => [784, 988, 1319].forEach((f, i) => setTimeout(() => tone(f, .09, 'square', .05), i * 60)),
  door: () => { tone(220, .12, 'square', .05, 330); setTimeout(() => tone(330, .18, 'square', .05, 520), 110); },
  yay: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, i === 3 ? .3 : .1, 'square', .05), i * 90)),
  tick: () => tone(1100, .04, 'square', .03),
  aww: () => [392, 330, 262].forEach((f, i) => setTimeout(() => tone(f, i === 2 ? .4 : .16, 'triangle', .06), i * 170)),
  lap: () => tone(rnd(500, 640), .05, 'sine', .05, 300),
  toss: () => tone(420, .3, 'triangle', .05, 900),
  bonk: () => tone(240, .2, 'square', .05, 90),
  ding: () => { tone(988, .35, 'sine', .09); setTimeout(() => tone(784, .55, 'sine', .09), 330); },
  zoom: () => { tone(300, .25, 'sawtooth', .04, 900); },
  snore: () => tone(110, .35, 'sine', .03, 80),
  over: () => [392, 349, 330, 262].forEach((f, i) => setTimeout(() => tone(f, i === 3 ? .6 : .2, 'triangle', .06), i * 220))
};
// Tita really says it, when the browser has a voice
function say(words) { if (!soundOn) return; try { const S = window.speechSynthesis; if (!S || !window.SpeechSynthesisUtterance) return; S.cancel(); const u = new SpeechSynthesisUtterance(words); u.rate = 1; u.pitch = 1.3; u.volume = 1; S.speak(u); } catch (e) { } }
function hush() { try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { } }

/* ---------------- game state ---------------- */
// What Tita calls. 'out' = run to the back door, 'ball' = find the ballies.
const CALLS = {
  out: { bubble: 'Do you...?', voice: 'Do you?', todo: 'OUTSIDE! Run to the BACK DOOR!' },
  ball: { bubble: "Where's the ballies?", voice: "Where's the ballies?", todo: 'Bring the ballies to Nick or Giulia!' },
  bone: { bubble: 'Who wants a bone?', voice: 'Who wants a bone?', todo: 'BONE! Run to TITA!' },
  catch: { bubble: 'Bernard, catch!', voice: 'Bernard, catch!', todo: 'Get under the ballie!' },
  door: { bubble: 'Who is it?', voice: 'Ding dong!', todo: 'DING DONG! Bark 3 times at the front door!' }
};
const FIRST_CALLS = ['out', 'ball', 'bone', 'catch', 'ball', 'door'];
const VISITORS = ['The pizza is here!', "It's a package!", 'It is the neighbors!', "It's the mail!", 'Just a squirrel...'];
// title -> play (phase: rug -> call -> yay or aww -> rug ...) -> over
let state = 'title', back = 'title', time = 0, stateT = 0, menuIdx = 0, pauseIdx = 0;
let easy = true, round = 0, score = 0, best = 0, hearts = 3, found = 0, outs = 0;
let dog = null, tita = null, phase = 'rug', phaseT = 0, wait = 0, call = null, limit = 0, left = 0, balls = [], lastKinds = [];
let kids = [], want = 0, given = 0, water = 1, zoom = 0, dizzy = 0, fullT = 0, bone = null, vac = null, toss = null, tosses = 0, caught = 0, barks = 0, streak = 0, bonesN = 0, drinking = false;
let pops = [], puffs = [], bubble = null, doorOpen = 0, outside = 0, barkT = 0, sniffT = 0, touchAt = null;
try { best = +localStorage.getItem('cabin_best') || 0; easy = localStorage.getItem('cabin_easy') !== '0'; } catch (e) { }
function save() { try { localStorage.setItem('cabin_best', String(best)); localStorage.setItem('cabin_easy', easy ? '1' : '0'); } catch (e) { } }
function go(s) { state = s; stateT = 0; }
const outTime = () => Math.max(easy ? 5 : 4, (easy ? 8 : 6.2) - round * .14);
const ballCount = () => Math.min(easy ? 4 : 5, 2 + Math.floor(round / 4));
const ballTime = () => 5 + ballCount() * Math.max(easy ? 9.5 : 6.6, (easy ? 13 : 9) - round * .15);
const TOSSES = 5, tossTime = () => Math.max(easy ? 1.5 : 1.15, (easy ? 2 : 1.6) - round * .02);
const carrying = () => balls.find(b => b.got && !b.given);
function newGame() {
  save(); round = 0; score = 0; found = 0; outs = 0; hearts = easy ? 5 : 3; lastKinds = []; pops = []; puffs = []; balls = []; bubble = null; doorOpen = 0; outside = 0; call = null;
  water = 1; zoom = 0; dizzy = 0; bone = null; vac = null; toss = null; streak = 0; bonesN = 0;
  dog = { x: RUG.x, y: RUG.y, face: 1, moving: false, nose: false };
  tita = { x: TITA_AT[2][0], y: TITA_AT[2][1], tx: TITA_AT[2][0], ty: TITA_AT[2][1], at: 2 };
  kids = [{ k: 'nick', name: 'NICK', x: 440, y: 292, tx: 440, ty: 292, at: 7, joy: 0, line: '', lineT: 0 }, { k: 'giulia', name: 'GIULIA', x: 690, y: 420, tx: 690, ty: 420, at: 6, joy: 0, line: '', lineT: 0 }];
  setPhase('rug'); wait = 2.2; go('play'); sfx.go();
}
function toTitle() { menuIdx = 0; hush(); go('title'); }
function setPhase(p) { phase = p; phaseT = 0; }
function addScore(n, x, y) { score += n; if (score > best) best = score; pops.push({ x, y, s: '+' + n, t: 0 }); }
function titaMoves() { // everybody finds a new spot, never two in the same one
  const free = TITA_AT.map((p, i) => i).sort(() => Math.random() - .5);
  for (const w of [tita].concat(kids)) { const k = free.findIndex(i => i !== w.at); const i = free.splice(k, 1)[0]; w.at = i; w.tx = TITA_AT[i][0]; w.ty = TITA_AT[i][1]; }
}
function kidSays(kid, line) { kid.line = line; kid.lineT = 1.8; }
function pickCall() {
  if (round <= FIRST_CALLS.length) return FIRST_CALLS[round - 1];
  let k; do { k = pick(['out', 'out', 'ball', 'ball', 'ball', 'bone', 'catch', 'door']); } while (k === lastKinds[0]);   // never the same call twice running
  return k;
}
function startCall(force) {
  round++;
  const kind = force || pickCall(); lastKinds = [kind, lastKinds[0]];
  call = kind; setPhase('call'); given = 0; bone = null; toss = null; barks = 0; balls = []; vac = null;
  if (kind === 'door') { sfx.ding(); setTimeout(() => { if (state === 'play') say('Ding dong!'); }, 500); bubble = { s: CALLS.door.bubble, t: 0 }; limit = left = easy ? 7 : 5; return; }
  if (kind === 'catch') { tosses = TOSSES; caught = 0; toss = null; wait = 1.1; bubble = null; kidSays(kids[want = Math.random() < .5 ? 0 : 1], CALLS.catch.bubble); sfx.call(); say(CALLS.catch.voice); limit = left = 1; return; }
  bubble = { s: CALLS[kind].bubble, t: 0 }; sfx.call(); say(CALLS[kind].voice);
  if (kind === 'out' || kind === 'bone') { limit = left = outTime(); return; }
  const n = ballCount(), who = [tita].concat(kids), free = SPOTS.map((q, i) => i).filter(i => Math.hypot(SPOTS[i][0] - dog.x, SPOTS[i][1] - dog.y) > 110 && who.every(w => Math.hypot(SPOTS[i][0] - w.x, SPOTS[i][1] - w.y) > 50));
  const take = () => SPOTS[free.splice(Math.floor(Math.random() * free.length), 1)[0]], gold = round > 4 && Math.random() < .5 ? 0 : -1;
  for (let k = 0; k < n && free.length; k++) { const q = take(); balls.push({ x: q[0], y: q[1], where: q[2], got: false, given: false, gold: k === gold, pop: 0, tw: rnd(0, 3) }); }
  if (free.length && (round === 2 || Math.random() < .7)) { const q = take(); bone = { x: q[0], y: q[1] }; }
  if (round >= 5) vac = { x: 775, y: 390, a: rnd(0, TAU), stun: 0, cool: 0 };
  want = Math.random() < .5 ? 0 : 1; limit = left = ballTime();
}
function getBone(x, y) { zoom = 6; bonesN++; addScore(40, x, y - 16); pops.push({ x, y: y - 40, s: 'ZOOMIES!', t: 0, col: '#FFB84D' }); sfx.zoom(); }
function give(kid, b) { // hand a ballie over
  b.given = true; b.kid = kid; b.pop = 0; given++; water = Math.max(0, water - THIRST.give); kid.joy = 1.4; found++;
  const right = kids[want] === kid; addScore((b.gold ? 150 : 60) + (right ? 40 : 0), kid.x, kid.y - 52);
  kidSays(kid, pick(right ? ['Yay! Thank you!', 'Good boy Bernard!', 'Best dog ever!'] : ['Thanks Bernard!', 'Good boy!'])); sfx.found(); want = 1 - want;
}
function nextToss() {
  const kid = kids[want]; want = 1 - want; let x, y, n = 0;
  do { x = rnd(IN_.x + 30, IN_.x + IN_.w - 30); y = rnd(IN_.y + 40, IN_.y + IN_.h - 30); n++; } while (n < 400 && (blocked(x, y) || blocked(x - 16, y) || blocked(x + 16, y) || kids.some(k => Math.hypot(x - k.x, y - k.y) < 56) || Math.hypot(x - dog.x, y - dog.y) < 70 || Math.hypot(x - dog.x, y - dog.y) > (easy ? 190 : 260) || !straight(dog.x, dog.y, x, y)));
  if (n >= 400) { x = dog.x; y = dog.y; }
  toss = { fx: kid.x, fy: kid.y - 30, x, y, t: 0, dur: tossTime() }; tosses--; kid.joy = .5; sfx.toss();
}
function straight(x0, y0, x1, y1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 10); for (let i = 1; i <= n; i++) if (blocked(lerp(x0, x1, i / n), lerp(y0, y1, i / n))) return false; return true; }
function win() {
  const bonus = Math.round(left * 30);
  if (call === 'out') { outs++; addScore(150 + bonus, dog.x, dog.y - 30); doorOpen = 1; outside = 1.5; sfx.door(); bubble = { s: 'Good boy! Go potty!', t: 0 }; }
  else if (call === 'ball') { addScore(100 + Math.round(left * 10), dog.x, dog.y - 62); bubble = { s: 'All the ballies! Good boy!', t: 0 }; for (const k of kids) k.joy = 1.8; }
  else if (call === 'bone') { getBone(dog.x, dog.y - 20); addScore(Math.round(left * 15), dog.x, dog.y - 62); bubble = { s: 'Here you go, handsome!', t: 0 }; }
  else if (call === 'door') { addScore(100 + bonus, dog.x, dog.y - 62); bubble = { s: pick(VISITORS), t: 0 }; }
  else { addScore(caught === TOSSES ? 150 : 25, dog.x, dog.y - 62); for (const k of kids) { k.joy = 1.8; kidSays(k, caught === TOSSES ? 'EVERY ONE!' : 'Good boy!'); } }
  streak++; if (streak % 5 === 0) { const max = easy ? 5 : 3; if (hearts < max) { hearts++; pops.push({ x: dog.x, y: dog.y - 90, s: '+1 HEART', t: 0, col: '#FF8AA0' }); } else addScore(200, dog.x, dog.y - 90); }
  vac = null; sfx.yay(); setPhase('yay');
}
function lose() {
  hearts--; streak = 0; vac = null; bone = null; sfx.aww(); hush(); bubble = { s: { out: 'Never mind...', ball: 'We will find them later...', bone: 'No bone? OK...', door: 'They left...' }[call] || 'Oh well...', t: 0 }; setPhase('aww');
  if (hearts <= 0) { save(); setTimeout(() => { if (state === 'play' && hearts <= 0) { sfx.over(); go('over'); menuIdx = 0; } }, 1500); }
}
function moveDog(dt, ix, iy) {
  const sp = 255 * (zoom > 0 ? 1.45 : water <= 0 ? .55 : water < THIRST.slow ? .75 : 1), m = Math.hypot(ix, iy); dog.moving = m > 0;
  if (!m) return; if (phase === 'call') water = Math.max(0, water - THIRST.run * dt); ix /= m; iy /= m; if (ix) dog.face = ix > 0 ? 1 : -1;
  const nx = dog.x + ix * sp * dt, ny = dog.y + iy * sp * dt;
  const step = sp * dt, ox = dog.x, oy = dog.y;
  if (!blocked(nx, dog.y)) dog.x = nx; if (!blocked(dog.x, ny)) dog.y = ny;
  // caught on a corner? slide around it so little hands don't get stuck
  if (dog.x === ox && dog.y === oy) {
    if (ix && !iy) { for (let k = 2; k <= 16; k += 2) { if (!blocked(nx, oy - k) && !blocked(ox, oy - step)) { dog.y = oy - step; break; } if (!blocked(nx, oy + k) && !blocked(ox, oy + step)) { dog.y = oy + step; break; } } }
    else if (iy && !ix) { for (let k = 2; k <= 16; k += 2) { if (!blocked(ox - k, ny) && !blocked(ox - step, oy)) { dog.x = ox - step; break; } if (!blocked(ox + k, ny) && !blocked(ox + step, oy)) { dog.x = ox + step; break; } } }
  }
  if (Math.floor(time * 9) !== Math.floor((time - dt) * 9)) puffs.push({ x: dog.x - dog.face * 10, y: dog.y + 6, t: 0 });
}

/* ---------------- input: pad, keyboard, and click or touch on any on-screen button ---------------- */
const keys = {}, latch = {};
const IN = { prev: {}, hit: {}, x: 0, y: 0 };
let zones = [];   // the clickable buttons, rebuilt every frame as they are drawn
function readInput() {
  const K = {}; for (const c in keys) if (keys[c]) K[c] = true; for (const c in latch) if (latch[c]) K[c] = true;
  let x = 0, y = 0, a = false, b = false, start = false, select = false;
  let gp = null; try { gp = Array.from(navigator.getGamepads ? navigator.getGamepads() : []).filter(g => g && g.connected !== false && g.buttons && g.buttons.length).sort((p, q) => p.index - q.index)[0]; } catch (e) { }
  if (gp) { const P = i => !!(gp.buttons[i] && (gp.buttons[i].pressed || gp.buttons[i].value > .5)), ax = gp.axes || [];
    if (P(14) || ax[0] < -.5) x -= 1; if (P(15) || ax[0] > .5) x += 1; if (P(12) || ax[1] < -.5) y -= 1; if (P(13) || ax[1] > .5) y += 1;
    const h = ax[9]; if (typeof h === 'number' && h >= -1.01 && h <= 1.01 && Math.abs(h) > .05 && ax.length >= 10) { const q = Math.round((h + 1) / .2857); if (q === 7 || q === 0 || q === 1) y = -1; if (q >= 1 && q <= 3) x = 1; if (q >= 3 && q <= 5) y = 1; if (q >= 5 && q <= 7) x = -1; }
    a = P(0) || P(1) || P(2) || P(3); start = P(9); select = P(8); }
  if (K.ArrowLeft || K.KeyA) x -= 1; if (K.ArrowRight || K.KeyD) x += 1; if (K.ArrowUp || K.KeyW) y -= 1; if (K.ArrowDown || K.KeyS) y += 1;
  a = a || !!K.Space || !!K.Enter; start = start || !!K.Escape || !!K.KeyP; select = select || !!K.Backspace;
  IN.x = clamp(x, -1, 1); IN.y = clamp(y, -1, 1);
  const n = { ok: a, alt: b, start, select, left: x < 0, right: x > 0, up: y < 0, down: y > 0 };
  for (const k in n) IN.hit[k] = n[k] && !IN.prev[k]; IN.prev = n;
  for (const k in latch) latch[k] = false;
}
const KEYNAME = { ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown', ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', Enter: 'Enter', ' ': 'Space', Escape: 'Escape', p: 'KeyP', m: 'KeyM', w: 'KeyW', a: 'KeyA', s: 'KeyS', d: 'KeyD' };
const codeOf = e => (e.code && e.code !== 'Unidentified') ? e.code : (KEYNAME[e.key] || KEYNAME[(e.key || '').toLowerCase()] || e.key);
const onKeyDown = ev => { const code = codeOf(ev); if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(code)) ev.preventDefault(); keys[code] = true; if (!ev.repeat) latch[code] = true; audio(); if (code === 'KeyM' && !ev.repeat) { soundOn = !soundOn; if (!soundOn) hush(); } };
const onKeyUp = e => { keys[codeOf(e)] = false; };
const onBlur = () => { for (const k in keys) keys[k] = false; touchAt = null; };
let clicked = null;
const toGame = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
canvas.addEventListener('pointerdown', e => { audio(); const p = toGame(e); let hit = false; for (let i = zones.length - 1; i >= 0; i--) { const z = zones[i]; if (p.x >= z.x && p.x <= z.x + z.w && p.y >= z.y && p.y <= z.y + z.h) { clicked = z.fn; hit = true; break; } } if (!hit && state === 'play') touchAt = p; e.preventDefault(); });
canvas.addEventListener('pointermove', e => { if (touchAt) touchAt = toGame(e); });
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) canvas.addEventListener(n, () => { touchAt = null; });
function button(x, y, w, h, label, fn, o) { // draws a button and makes it clickable
  o = o || {}; rr(ctx, x, y, w, h, Math.min(12, h / 2)); fs(ctx, o.on ? '#C6FF3D' : o.fill || 'rgba(10,14,26,.85)', o.on ? INK : o.edge || 'rgba(255,255,255,.55)', 2.5);
  text(ctx, label, x + w / 2, y + h / 2 + 1, o.size || 16, o.on ? '#16210A' : o.col || '#FFFFFF', null, 'center', 0, w - 16); zones.push({ x, y, w, h, fn });
}
function quitGame() { save(); hush(); if (typeof window.CB.onQuit === 'function') { stop(); window.CB.onQuit(); } else toTitle(); }
function pauseNow() { if (state !== 'play') return; back = state; state = 'pause'; pauseIdx = 0; hush(); sfx.menu(); }

function update(dt) {
  time += dt; stateT += dt; readInput();
  if (clicked) { const f = clicked; clicked = null; f(); return; }
  if (state === 'title') {
    if (IN.hit.up) { menuIdx = (menuIdx + 2) % 3; sfx.menu(); } if (IN.hit.down) { menuIdx = (menuIdx + 1) % 3; sfx.menu(); }
    if (menuIdx === 1 && (IN.hit.left || IN.hit.right || IN.hit.ok)) { easy = !easy; save(); sfx.menu(); }
    else if (IN.hit.ok) { if (menuIdx === 0) newGame(); else if (menuIdx === 2) quitGame(); }
    if (IN.hit.select) quitGame();
    return;
  }
  if (state === 'pause') {
    if (IN.hit.up || IN.hit.down) { pauseIdx = 1 - pauseIdx; sfx.menu(); }
    if (IN.hit.ok) { if (pauseIdx === 0) state = back; else quitGame(); } else if (IN.hit.start) state = back; else if (IN.hit.select) quitGame();
    return;
  }
  if (state === 'over') {
    if (IN.hit.left || IN.hit.right || IN.hit.up || IN.hit.down) { menuIdx = 1 - menuIdx; sfx.menu(); }
    if (stateT > .8 && IN.hit.ok) { if (menuIdx === 0) newGame(); else toTitle(); }
    if (IN.hit.select) quitGame();
    return;
  }
  // ---- playing
  if (IN.hit.start) { pauseNow(); return; } if (IN.hit.select) { quitGame(); return; }
  phaseT += dt;
  for (const p of pops) p.t += dt; pops = pops.filter(p => p.t < 1.1); for (const p of puffs) p.t += dt; puffs = puffs.filter(p => p.t < .4);
  zoom = Math.max(0, zoom - dt); dizzy = Math.max(0, dizzy - dt); fullT = Math.max(0, fullT - dt);
  for (const k of kids) { k.x += (k.tx - k.x) * Math.min(1, dt * 2.2); k.y += (k.ty - k.y) * Math.min(1, dt * 2.2); k.joy = Math.max(0, k.joy - dt); k.lineT = Math.max(0, k.lineT - dt); }
  if (bubble) { bubble.t += dt; if (bubble.t > (phase === 'call' ? 2.6 : 2.2)) bubble = null; }
  if (barkT > 0) barkT -= dt; doorOpen = Math.max(0, doorOpen - dt * (outside > 0 ? 0 : 1.2));
  tita.x += (tita.tx - tita.x) * Math.min(1, dt * 2.2); tita.y += (tita.ty - tita.y) * Math.min(1, dt * 2.2);
  if (IN.hit.ok && barkT <= 0) { barkT = .45; sfx.bark(); pops.push({ x: dog.x + dog.face * 26, y: dog.y - 36, s: 'WOOF!', t: 0, col: '#FFFFFF' });
    if (phase === 'call' && call === 'door' && Math.hypot(dog.x - RUG.x, dog.y - RUG.y) < 90) { barks++; if (barks >= 3) { win(); return; } }
    if (vac && Math.hypot(vac.x - dog.x, vac.y - dog.y) < 130) { vac.stun = 2.5; vac.a = Math.atan2(vac.y - dog.y, vac.x - dog.x); addScore(10, vac.x, vac.y - 20); } }
  // Bernard is out in the yard for a moment after a good "Do you...?"
  if (outside > 0) { outside -= dt; if (outside <= 0) { dog.x = BACK.x + BACK.w / 2; dog.y = IN_.y + 30; dog.face = -1; } return; }
  let ix = IN.x, iy = IN.y;
  if (!ix && !iy && touchAt) { const dx = touchAt.x - dog.x, dy = touchAt.y - dog.y; if (Math.hypot(dx, dy) > 10) { ix = dx; iy = dy; } }
  if (dizzy > 0) { dog.moving = false; dog.face = Math.floor(time * 12) % 2 ? 1 : -1; } else if (phase !== 'aww' || hearts > 0) moveDog(dt, ix, iy); else dog.moving = false;
  // the water bowl
  drinking = !dog.moving && water < 1 && Math.hypot(dog.x - BOWL.x, dog.y - BOWL.y) < 52;
  if (drinking) { const was = water; water = Math.min(1, water + dt * .95); if (Math.floor(time * 7) !== Math.floor((time - dt) * 7)) sfx.lap(); if (water >= 1 && was < 1) { pops.push({ x: dog.x, y: dog.y - 40, s: 'Ahhh!', t: 0, col: '#9BE5FF' }); sfx.go(); } }
  dog.nose = false;
  if (phase === 'rug') {
    // wait on the rug until Tita calls. Wander off and the wait starts over.
    if (onRug(dog.x, dog.y) && !dog.moving) { wait -= dt; if (Math.floor(time * .7) !== Math.floor((time - dt) * .7)) sfx.snore(); if (wait <= 0) startCall(); }
    else if (!onRug(dog.x, dog.y)) wait = Math.max(wait, rnd(1.3, 2.8));
  } else if (phase === 'call') {
    if (call === 'catch') { // five tosses, just for fun: you cannot lose a heart here
      left = 1; if (!toss) { wait -= dt; if (wait <= 0) { if (tosses > 0) nextToss(); else { win(); return; } } }
      else { toss.t += dt; if (toss.t >= toss.dur) { const ok = Math.hypot(dog.x - toss.x, dog.y - toss.y) < 48; if (ok) { caught++; found++; addScore(50, toss.x, toss.y - 30); sfx.found(); barkT = .3; } else { pops.push({ x: toss.x, y: toss.y - 16, s: 'boing!', t: 0, col: '#FFFFFF' }); sfx.bonk(); } toss = null; wait = .55; } }
      return;
    }
    const was = left; left -= dt; if (left < 3 && Math.floor(left * 2) !== Math.floor(was * 2)) sfx.tick();
    if (call === 'out') { if (inZone(BACKZONE, dog.x, dog.y)) { win(); return; } }
    else if (call === 'bone') { if (Math.hypot(tita.x - dog.x, tita.y - dog.y) < 46) { win(); return; } }
    else if (call === 'ball') {
      let near = 1e9; const inMouth = carrying();
      for (const b of balls) { if (b.given) { b.pop += dt; continue; } if (b.got) continue; const d = Math.hypot(b.x - dog.x, b.y - dog.y); near = Math.min(near, d);
        if (d < 30) { if (carrying()) { if (fullT <= 0) { fullT = 1.6; pops.push({ x: dog.x, y: dog.y - 40, s: 'Mouth is full!', t: 0, col: '#FFFFFF' }); } } else { b.got = true; addScore(20, b.x, b.y - 16); tone(880, .1, 'square', .05); } } }
      if (inMouth) for (const k of kids) if (Math.hypot(k.x - dog.x, k.y - dog.y) < 46) { give(k, inMouth); break; }
      if (bone && Math.hypot(bone.x - dog.x, bone.y - dog.y) < 32) { getBone(bone.x, bone.y); bone = null; }
      if (vac) { vac.cool = Math.max(0, vac.cool - dt); vac.stun = Math.max(0, vac.stun - dt); const v = vac.stun > 0 ? 170 : 62, nx = vac.x + Math.cos(vac.a) * v * dt, ny = vac.y + Math.sin(vac.a) * v * dt; if (blocked(nx, ny) || onRug(nx, ny)) vac.a = rnd(0, TAU); else { vac.x = nx; vac.y = ny; }
        if (vac.cool <= 0 && dizzy <= 0 && Math.hypot(vac.x - dog.x, vac.y - dog.y) < 27) { vac.cool = 2.5; dizzy = .8; vac.a += Math.PI; sfx.bonk(); pops.push({ x: dog.x, y: dog.y - 40, s: 'BONK!', t: 0, col: '#FF8A8A' }); const b = carrying(); if (b) { b.got = false; b.x = clamp(dog.x - dog.face * 44, 50, 910); b.y = dog.y; if (blocked(b.x, b.y)) b.x = dog.x; } } }
      dog.nose = near < 130 && !inMouth; dog.near = near;
      if (dog.nose && dog.moving) { sniffT -= dt; if (sniffT <= 0) { sniffT = clamp(near / 260, .08, .5); sfx.sniff(); } }
      if (balls.every(b => b.given)) { win(); return; }
    }
    if (left <= 0) lose();
  } else if (phase === 'yay' || phase === 'aww') {
    for (const b of balls) if (b.given) b.pop += dt;
    if (phaseT > 1.9 && hearts > 0) { balls = []; call = null; titaMoves(); setPhase('rug'); wait = rnd(1.4, 3.2); }
  }
}

/* ---------------- drawing ---------------- */
let room = null;
function plank(g, x, y, w, h, a, b) { // a wooden floor, boards running left to right
  g.fillStyle = a; g.fillRect(x, y, w, h); g.strokeStyle = b; g.lineWidth = 1.5;
  for (let yy = y; yy < y + h; yy += 22) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); const off = (Math.round(yy / 22) % 3) * 70; for (let xx = x + 40 + off; xx < x + w; xx += 210) { g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx, Math.min(yy + 22, y + h)); g.stroke(); } }
}
function logs(g, x, y, w, h) { // a log wall
  rr(g, x, y, w, h, 3); fs(g, '#8A5A33', INK, 2); g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1.5;
  if (w > h) for (let yy = y + 6; yy < y + h - 1; yy += 6) { g.beginPath(); g.moveTo(x + 2, yy); g.lineTo(x + w - 2, yy); g.stroke(); }
  else for (let xx = x + 6; xx < x + w - 1; xx += 6) { g.beginPath(); g.moveTo(xx, y + 2); g.lineTo(xx, y + h - 2); g.stroke(); }
}
function drawFurn(g, f) {
  const [x, y, w, h, kind] = f;
  ell(g, x + w / 2 + 3, y + h + 2, w / 2, 5); fs(g, 'rgba(0,0,0,.18)');
  if (kind === 'bed') { rr(g, x, y, w, h, 8); fs(g, '#7A4A2A', INK, 2.5); rr(g, x + 6, y + 30, w - 12, h - 36, 8); fs(g, '#C8302A', INK, 2); g.fillStyle = '#E8E0D0'; for (let yy = y + 44; yy < y + h - 12; yy += 26) g.fillRect(x + 8, yy, w - 16, 5); for (let xx = x + 30; xx < x + w - 12; xx += 34) g.fillRect(xx, y + 32, 5, h - 40); rr(g, x + 12, y + 8, 56, 24, 8); fs(g, '#FFFFFF', INK, 2); rr(g, x + w - 68, y + 8, 56, 24, 8); fs(g, '#FFFFFF', INK, 2); }
  else if (kind === 'nightstand' || kind === 'dresser') { rr(g, x, y, w, h, 5); fs(g, '#9A6238', INK, 2.5); for (let xx = x + 8; xx < x + w - 10; xx += 38) { rr(g, xx, y + 8, 28, h - 16, 3); fs(g, '#B57A48', INK, 1.5); ell(g, xx + 14, y + h / 2, 2.5, 2.5); fs(g, '#FFD23F'); } if (kind === 'nightstand') { ell(g, x + w / 2, y + 10, 9, 7); fs(g, '#FFE9A8', INK, 1.5); } }
  else if (kind === 'basket') { ell(g, x + w / 2, y + h / 2, w / 2, h / 2); fs(g, '#C99A5B', INK, 2.5); ell(g, x + w / 2, y + h / 2, w / 2 - 6, h / 2 - 6); fs(g, '#7A5228'); ell(g, x + 13, y + 15, 6, 6); fs(g, '#E8324A', INK, 1.5); ell(g, x + 23, y + 21, 6, 6); fs(g, '#3D7FE0', INK, 1.5); }
  else if (kind === 'books') { rr(g, x, y, w, h, 4); fs(g, '#6E4424', INK, 2.5); const cols = ['#C8302A', '#2F6FD8', '#2E9A3A', '#F2C14E', '#8A4FB8', '#E8E0D0']; for (let i = 0, xx = x + 5; xx < x + w - 9; i++, xx += 9) { g.fillStyle = cols[(i * 7) % 6]; g.fillRect(xx, y + 5, 7, h - 10); } }
  else if (kind === 'chair') { rr(g, x, y, w, h, 12); fs(g, '#2E7D5B', INK, 2.5); rr(g, x + 9, y + 12, w - 18, h - 20, 8); fs(g, '#3FA177', INK, 1.5); }
  else if (kind === 'plant') { ell(g, x + w / 2, y + h / 2, w / 2 - 4, h / 2 - 4); fs(g, '#B5651D', INK, 2.5); for (let a = 0; a < 6; a++) { ell(g, x + w / 2 + Math.cos(a * 1.05) * 10, y + h / 2 + Math.sin(a * 1.05) * 10, 9, 6); fs(g, a % 2 ? '#2E9A3A' : '#43B552', INK, 1.5); } }
  else if (kind === 'fire') { rr(g, x, y, w, h, 4); fs(g, '#8D8F96', INK, 2.5); g.fillStyle = '#6E7078'; for (let yy = y + 8; yy < y + h - 6; yy += 16) g.fillRect(x + 3, yy, w - 6, 2); rr(g, x + 8, y + 22, w - 8, h - 44, 4); fs(g, '#20140E', INK, 2); }
  else if (kind === 'couch') { rr(g, x, y, w, h, 12); fs(g, '#5B6FB5', INK, 2.5); rr(g, x + 12, y + 16, w - 24, h - 22, 8); fs(g, '#7386CC', INK, 1.5); g.beginPath(); g.moveTo(x + w / 2, y + 16); g.lineTo(x + w / 2, y + h - 6); fs(g, null, INK, 1.5); rr(g, x + 20, y + 20, 26, 20, 6); fs(g, '#F2C14E', INK, 1.5); }
  else if (kind === 'table') { rr(g, x, y, w, h, 8); fs(g, '#A66A3A', INK, 2.5); rr(g, x + 6, y + 6, w - 12, h - 12, 5); fs(g, '#BE8250'); ell(g, x + 26, y + h / 2, 9, 9); fs(g, '#FFFFFF', INK, 1.5); ell(g, x + 26, y + h / 2, 5, 5); fs(g, '#6B3F1F'); }
  else if (kind === 'tv') { rr(g, x, y, w, h, 4); fs(g, '#6E4424', INK, 2.5); rr(g, x + 14, y + 6, w - 28, 12, 3); fs(g, '#15181F', INK, 1.5); g.fillStyle = 'rgba(120,200,255,.5)'; g.fillRect(x + 18, y + 8, 22, 3); }
  else if (kind === 'fridge') { rr(g, x, y, w, h, 6); fs(g, '#E9EDF2', INK, 2.5); g.beginPath(); g.moveTo(x + 4, y + 20); g.lineTo(x + w - 4, y + 20); fs(g, null, INK, 1.5); rr(g, x + w - 12, y + 6, 4, 10, 2); fs(g, '#8D8F96'); rr(g, x + w - 12, y + 26, 4, 18, 2); fs(g, '#8D8F96'); }
  else if (kind === 'counter') { rr(g, x, y, w, h, 5); fs(g, '#D8CBB2', INK, 2.5); rr(g, x + 6, y + 14, w - 12, 44, 4); fs(g, '#9AA3AD', INK, 1.5); for (const cy of [26, 46]) { ell(g, x + w / 2, y + cy, 7, 7); fs(g, '#3A3D45', INK, 1.5); } rr(g, x + 7, y + 100, w - 14, 50, 6); fs(g, '#BFE3F2', INK, 1.5); ell(g, x + w / 2, y + 180, 10, 10); fs(g, '#F2C14E', INK, 1.5); }
  else if (kind === 'dining') { for (const [cx, cy] of [[x + 28, y - 12], [x + w - 28, y - 12], [x + 28, y + h + 12], [x + w - 28, y + h + 12]]) { rr(g, cx - 13, cy - 11, 26, 22, 6); fs(g, '#9A6238', INK, 2); } rr(g, x, y, w, h, 10); fs(g, '#B57A48', INK, 2.5); rr(g, x + 10, y + 10, w - 20, h - 20, 6); fs(g, '#C8302A'); g.fillStyle = '#FFFFFF'; for (let xx = x + 16; xx < x + w - 14; xx += 14) g.fillRect(xx, y + 10, 4, h - 20); ell(g, x + w / 2, y + h / 2, 12, 12); fs(g, '#F4E9D8', INK, 1.5); }
  else if (kind === 'trash') { rr(g, x, y, w, h, 6); fs(g, '#7B8591', INK, 2.5); rr(g, x - 2, y, w + 4, 9, 4); fs(g, '#98A3B0', INK, 2); }
  else if (kind === 'wood') { rr(g, x, y, w, h, 4); fs(g, '#6E4424', INK, 2.5); for (let i = 0; i < 5; i++) { ell(g, x + 10 + i * 12.5, y + h / 2, 5.5, 9); fs(g, '#C99A5B', INK, 1.5); ell(g, x + 10 + i * 12.5, y + h / 2, 2, 3.5); fs(g, '#8A5A33'); } }
}
function door(g, x, y, w, top, label) { // a door set in an outer wall
  rr(g, x, y, w, 16, 3); fs(g, '#C8302A', INK, 2.5); rr(g, x + 6, y + 3, w - 12, 10, 2); fs(g, '#E15A4A'); ell(g, x + w - 9, y + 8, 3, 3); fs(g, '#FFD23F', INK, 1);
  rr(g, x + 4, top ? y + 18 : y - 16, w - 8, 12, 4); fs(g, '#D8CBB2', INK, 1.5); text(g, label, x + w / 2, top ? y + 24.5 : y - 9.5, 8, INK);
}
function bakeRoom() {
  const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d'); g.setTransform(SX, 0, 0, SY, 0, 0);
  // outside: a snowy night in the pines
  g.fillStyle = '#1C2A44'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) { const x = (i * 97) % W, y = (i * 53) % H; if (x > 22 && x < W - 22 && y > 48 && y < H - 8) continue; g.fillStyle = '#17402A'; g.beginPath(); g.moveTo(x, y - 12); g.lineTo(x + 10, y + 8); g.lineTo(x - 10, y + 8); g.closePath(); g.fill(); g.fillStyle = '#EAF4FF'; g.fillRect(x - 4, y - 2, 8, 2); }
  // outer log walls
  rr(g, IN_.x - 14, IN_.y - 14, IN_.w + 28, IN_.h + 28, 8); fs(g, '#8A5A33', INK, 3);
  g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1.5; for (let k = 4; k < 14; k += 5) { g.strokeRect(IN_.x - 14 + k, IN_.y - 14 + k, IN_.w + 28 - k * 2, IN_.h + 28 - k * 2); }
  // floors: bedroom, den + living room, kitchen
  plank(g, IN_.x, IN_.y, IN_.w, IN_.h, '#C99257', '#A9743F');
  plank(g, 30, 56, 350, 214, '#B9895A', '#9A6E44');
  g.fillStyle = '#E4D6BC'; g.fillRect(600, 56, 330, 464); g.fillStyle = '#CBB994'; for (let y = 56; y < 520; y += 32) for (let x = 600 + ((y / 32) % 2) * 32; x < 930; x += 64) g.fillRect(x, y, 32, Math.min(32, 520 - y));
  g.strokeStyle = INK; g.lineWidth = 2.5; g.strokeRect(IN_.x, IN_.y, IN_.w, IN_.h);
  // windows, with the cold night outside
  for (const [x, y, w, h] of [[80, 44, 70, 12], [450, 44, 80, 12], [18, 150, 12, 70], [930, 380, 12, 70], [420, 520, 90, 12], [700, 520, 90, 12]]) { rr(g, x, y, w, h, 2); fs(g, '#9ED0F0', INK, 2); g.fillStyle = 'rgba(255,255,255,.6)'; if (w > h) g.fillRect(x + w / 2 - 1, y, 2, h); else g.fillRect(x, y + h / 2 - 1, w, 2); }
  // a bedroom rug and the dog bowls
  rr(g, 214, 150, 100, 70, 12); fs(g, '#6FA8DC', INK, 2); rr(g, 224, 160, 80, 50, 8); fs(g, null, '#EAF4FF', 2);
  for (const [x, col] of [[718, '#C8302A'], [748, '#2F6FD8']]) { ell(g, x, 498, 11, 8); fs(g, col, INK, 2); ell(g, x, 497, 7, 4.5); fs(g, x === 718 ? '#8A5A33' : '#9ED0F0'); }
  text(g, 'BERNARD', 733, 513, 7, INK);
  // Bernard's rug by the front door
  ell(g, RUG.x, RUG.y, RUG.rx, RUG.ry); fs(g, '#C8302A', INK, 2.5); ell(g, RUG.x, RUG.y, RUG.rx - 9, RUG.ry - 7); fs(g, '#E8A33A', INK, 1.5); ell(g, RUG.x, RUG.y, RUG.rx - 18, RUG.ry - 13); fs(g, '#C8302A', INK, 1.5);
  for (let a = 0; a < 16; a++) { const ca = Math.cos(a * TAU / 16), sa = Math.sin(a * TAU / 16); g.beginPath(); g.moveTo(RUG.x + ca * RUG.rx, RUG.y + sa * RUG.ry); g.lineTo(RUG.x + ca * (RUG.rx + 5), RUG.y + sa * (RUG.ry + 4)); fs(g, null, '#F4E9D8', 2); }
  // inside walls, furniture, doors
  for (const w of WALLS) logs(g, w[0], w[1], w[2], w[3]);
  for (const f of FURN) drawFurn(g, f);
  door(g, FRONT.x, IN_.y + IN_.h - 2, FRONT.w, false, 'FRONT DOOR'); door(g, BACK.x, IN_.y - 14, BACK.w, true, 'BACK DOOR');
  // room names, faint, on the floor
  for (const [s, x, y] of [['BEDROOM', 250, 240], ['DEN', 520, 130], ['LIVING ROOM', 200, 300], ['KITCHEN', 760, 400]]) text(g, s, x, y, 12, 'rgba(60,34,18,.34)');
  return crunch(c, 20);
}
function backdrop(dim) { if (!room) room = bakeRoom(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(room, 0, 0); ctx.restore(); if (dim) { ctx.fillStyle = 'rgba(6,10,20,' + dim + ')'; ctx.fillRect(0, 0, W, H); } }
function fire() { const x = 44, y = 352; for (let i = 0; i < 4; i++) { const f = Math.sin(time * 9 + i * 1.7) * .5 + .5; ell(ctx, x + (i - 1.5) * 3, y - f * 5 + (i % 2) * 14 - 8, 5 + f * 2, 8 + f * 5); fs(ctx, i % 2 ? '#FFD23F' : '#FF7A1A'); } const gl = ctx.createRadialGradient(60, 350, 4, 60, 350, 110); gl.addColorStop(0, 'rgba(255,170,60,' + (.2 + Math.sin(time * 7) * .04) + ')'); gl.addColorStop(1, 'rgba(255,170,60,0)'); ctx.fillStyle = gl; ctx.fillRect(30, 250, 190, 210); }
function ball(x, y, r, gold) { ell(ctx, x, y, r, r); fs(ctx, gold ? '#FFC21A' : '#D7F23C', INK, 2); ctx.beginPath(); ctx.arc(x - r * .9, y, r * .9, -.7, .7); fs(ctx, null, '#FFFFFF', 1.5); }
function drawTita(x, y, talk) {
  const bob = Math.sin(time * 3) * 1.2; ell(ctx, x, y + 16, 15, 5); fs(ctx, 'rgba(0,0,0,.25)');
  rr(ctx, x - 9, y + 2, 7, 13, 3); fs(ctx, '#3A4A7A', INK, 1.5); rr(ctx, x + 2, y + 2, 7, 13, 3); fs(ctx, '#3A4A7A', INK, 1.5);
  rr(ctx, x - 13, y - 14 + bob, 26, 22, 8); fs(ctx, '#E8527A', INK, 2);
  ell(ctx, x, y - 24 + bob, 13, 15); fs(ctx, '#17110F', INK, 2);                                  // long black hair
  rr(ctx, x - 13, y - 26 + bob, 6, 24, 3); fs(ctx, '#17110F'); rr(ctx, x + 7, y - 26 + bob, 6, 24, 3); fs(ctx, '#17110F');
  ell(ctx, x, y - 22 + bob, 9, 10); fs(ctx, '#E6B892', INK, 1.5);
  ctx.beginPath(); ctx.arc(x, y - 27 + bob, 9.5, Math.PI, 0); fs(ctx, '#17110F');
  ell(ctx, x - 3.5, y - 22 + bob, 1.3, 1.6); fs(ctx, INK); ell(ctx, x + 3.5, y - 22 + bob, 1.3, 1.6); fs(ctx, INK);
  if (talk) { ell(ctx, x, y - 16.5 + bob, 2.6, 2 + Math.abs(Math.sin(time * 14)) * 1.6); fs(ctx, '#7A1E2E'); } else { ctx.beginPath(); ctx.arc(x, y - 18 + bob, 3, .2, Math.PI - .2); fs(ctx, null, INK, 1.2); }
  text(ctx, 'TITA', x, y + 27, 9, '#FFFFFF', INK, 'center', 3);
}
const KID = {};
function kidArt(k, hop) { // the painted Nick and Giulia, shrunk to fit the cabin
  const id = k + (hop ? 'Hop' : ''); if (KID[id]) return KID[id]; if (!ready(id)) return null;
  const im = IMG[id], h = hop ? 58 : 55, w = Math.round(h * im.naturalWidth / im.naturalHeight), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, w, h); return KID[id] = crunch(c, 12);
}
function drawKid(k, S) {
  const walking = Math.hypot(k.tx - k.x, k.ty - k.y) > 6, up = k.joy > 0 ? Math.abs(Math.sin(time * 9)) * 13 : walking ? Math.abs(Math.sin(time * 12)) * 4 : 0, im = kidArt(k.k, k.joy > 0 && up > 5) || kidArt(k.k, false); S = S || 1;
  ell(ctx, k.x, k.y + 16, 15 * S, 5 * S); fs(ctx, 'rgba(0,0,0,.25)');
  if (im) { const w = im.width / SX * S, h = im.height / SY * S, f = (walking ? k.tx < k.x : dog && dog.x < k.x); ctx.save(); ctx.translate(snapX(k.x), snapY(k.y + 18 - up)); if (f) ctx.scale(-1, 1); ctx.imageSmoothingEnabled = false; ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore(); }
  text(ctx, k.name, k.x, k.y + 28, 9, k.k === 'nick' ? '#9BE5FF' : '#FFB3D1', INK, 'center', 3);
}
function boneArt(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.5 + Math.sin(time * 3) * .12); ctx.scale(s, s); ctx.beginPath(); for (const [a, b] of [[-9, -3.5], [-9, 3.5], [9, -3.5], [9, 3.5]]) { ctx.moveTo(a + 4.6, b); ctx.arc(a, b, 4.6, 0, TAU); } ctx.rect(-9, -3.4, 18, 6.8); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#FFF1D0'; ctx.fill(); ctx.restore(); }
function vacArt(v) { ell(ctx, v.x + 2, v.y + 6, 19, 13); fs(ctx, 'rgba(0,0,0,.28)'); ell(ctx, v.x, v.y, 18, 14); fs(ctx, '#4A5162', INK, 2.5); ell(ctx, v.x, v.y - 2, 13, 9.5); fs(ctx, '#6C768C', INK, 1.5); ell(ctx, v.x + Math.cos(v.a) * 8, v.y - 2 + Math.sin(v.a) * 6, 3.5, 3); fs(ctx, v.stun > 0 ? '#FF4D6D' : Math.floor(time * 4) % 2 ? '#7CFF9B' : '#2FBF60', INK, 1); if (v.stun > 0) text(ctx, 'eek!', v.x, v.y - 24, 11, '#FFFFFF', INK, 'center', 3); }
function speech(s, x, y, big) {
  ctx.font = font(big ? 24 : 16); const tw = ctx.measureText(s).width, w = tw + 28, h = big ? 46 : 34; let bx = clamp(x - w / 2, 36, W - 36 - w), by = y - 62 - h; if (by < 60) by = y + 38;
  const pop = big && bubble ? Math.min(1, bubble.t * 7) : 1; ctx.save(); ctx.translate(bx + w / 2, by + h / 2); ctx.scale(.7 + pop * .3, .7 + pop * .3); ctx.translate(-(bx + w / 2), -(by + h / 2));
  ctx.beginPath(); ctx.moveTo(clamp(x - 8, bx + 10, bx + w - 26), by + (by > y ? 0 : h)); ctx.lineTo(x, by > y ? y + 30 : y - 44); ctx.lineTo(clamp(x + 8, bx + 26, bx + w - 10), by + (by > y ? 0 : h)); ctx.closePath(); fs(ctx, '#FFFFFF', INK, 2.5);
  rr(ctx, bx, by, w, h, 14); fs(ctx, '#FFFFFF', INK, 2.5); text(ctx, s, bx + w / 2, by + h / 2 + 1, big ? 24 : 16, INK); ctx.restore();
}
function drawDog() {
  const x = dog.x, y = dog.y, napping = phase === 'rug' && onRug(x, y) && !dog.moving;
  let f = dog.moving ? 12 + Math.floor(time * 22) % 8 : Math.floor(time * 4) % 4; if (dog.nose && !dog.moving) f = 20 + Math.floor(time * 6) % 2; if (barkT > 0) f = 25; if (phase === 'yay' && !dog.moving) f = 22 + Math.floor(time * 10) % 3;
  ell(ctx, x, y + 8, 19, 6); fs(ctx, 'rgba(0,0,0,.25)');
  if (!bern(ctx, f, x, y + 12, 46, dog.face > 0)) { ell(ctx, x, y, 12, 12); fs(ctx, '#B5651D', INK, 2); }
  if (napping) for (let i = 0; i < 3; i++) { const t = (time * .6 + i * .33) % 1; text(ctx, 'z', x + 22 + t * 16, y - 26 - t * 26, 10 + t * 8, 'rgba(255,255,255,' + (1 - t) + ')', 'rgba(0,0,0,' + (.5 - t * .5) + ')', 'center', 3); }
  const b = carrying(); if (b) ball(x + dog.face * 23, y - 14, 6.5, b.gold);
  if (zoom > 0) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - dog.face * (26 + i * 5), y - 18 + i * 9); ctx.lineTo(x - dog.face * (44 + i * 6 + Math.sin(time * 30 + i) * 5), y - 18 + i * 9); fs(ctx, null, 'rgba(255,184,77,.9)', 3); }
  if (dizzy > 0) for (let i = 0; i < 3; i++) { const a = time * 7 + i * 2.1; text(ctx, '★', x + Math.cos(a) * 22, y - 40 + Math.sin(a) * 6, 12, '#FFD23F', INK, 'center', 3); }
  if (drinking) for (let i = 0; i < 3; i++) { const t = (time * 2 + i * .33) % 1; ell(ctx, BOWL.x + Math.sin(i * 9 + time) * 9, BOWL.y - t * 16, 2.4, 3); fs(ctx, 'rgba(125,211,252,' + (1 - t) + ')'); }
  else if (water < THIRST.slow && phase !== 'rug') { const t = (time * 1.2) % 1; ell(ctx, x + dog.face * 20, y - 6 + t * 14, 2.4, 3.4); fs(ctx, 'rgba(125,211,252,' + (1 - t) + ')'); }
  if (dog.nose) for (let i = 0; i < 3; i++) { const t = (time * 2.4 + i * .33) % 1; ctx.beginPath(); ctx.arc(x + dog.face * (22 + t * 10), y - 4 - i * 5, 2 + t * 3, 0, TAU); fs(ctx, null, 'rgba(255,255,255,' + (.8 - t * .8) + ')', 1.5); }
}
function hud() {
  ctx.fillStyle = 'rgba(10,14,26,.9)'; ctx.fillRect(0, 0, W, 40); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(0, 39, W, 1.5);
  for (let i = 0; i < (easy ? 5 : 3); i++) text(ctx, '♥', 22 + i * 22, 21, 20, i < hearts ? '#FF4D6D' : 'rgba(255,255,255,.2)');
  text(ctx, 'ROUND ' + Math.max(1, round), 170, 21, 15, '#FFE680', null, 'left');
  text(ctx, 'SCORE ' + score, W - 150, 21, 16, '#FFFFFF', null, 'right'); text(ctx, 'BEST ' + best, W - 16, 21, 13, '#B4C2E2', null, 'right');
  // what to do right now
  let s = '', col = '#FFFFFF';
  if (phase === 'rug') { s = onRug(dog.x, dog.y) ? 'Good boy. Wait on your rug and listen for Tita...' : 'Go lie on your RUG by the front door'; col = onRug(dog.x, dog.y) ? '#B4C2E2' : '#C6FF3D'; }
  else if (phase === 'call') { s = call === 'ball' ? (carrying() ? 'Take it to NICK or GIULIA!' : water < THIRST.slow ? 'Thirsty! Get a drink in the kitchen' : 'Sniff out the ballies!') + '   ' + given + ' / ' + balls.length : call === 'catch' ? CALLS.catch.todo + '   ' + caught + ' caught' : call === 'door' ? CALLS.door.todo + '   ' + barks + ' / 3' : CALLS[call].todo; col = '#FFD23F'; }
  else if (phase === 'yay') { s = call === 'out' ? 'GOOD BOY! Outside time!' : call === 'bone' ? 'YUM! Zoomies!' : call === 'door' ? 'GOOD BOY! What a guard dog!' : call === 'catch' ? 'You caught ' + caught + ' of ' + TOSSES + '!' : 'GOOD BOY! All the ballies!'; col = '#C6FF3D'; }
  else if (phase === 'aww') { s = hearts > 0 ? 'Too slow... back to your rug' : 'Tita gave up waiting'; col = '#FF8A8A'; }
  text(ctx, s, 500, 14, 15, col, null, 'center', 0, 400);
  if (phase === 'call' && call !== 'catch') { const f = clamp(left / limit, 0, 1), low = left < 3; rr(ctx, 320, 26, 360, 9, 4); fs(ctx, 'rgba(255,255,255,.16)'); if (f > 0) { rr(ctx, 320, 26, 360 * f, 9, 4); fs(ctx, low ? (Math.floor(time * 8) % 2 ? '#FF4D6D' : '#FFD23F') : '#C6FF3D'); } }
  else if (phase === 'rug' && !onRug(dog.x, dog.y)) { const a = Math.atan2(RUG.y - dog.y, RUG.x - dog.x), d = Math.hypot(RUG.y - dog.y, RUG.x - dog.x); if (d > 90) { const px = dog.x + Math.cos(a) * 40, py = dog.y + Math.sin(a) * 40 - 8, bob = Math.sin(time * 8) * 3; ctx.save(); ctx.translate(px + Math.cos(a) * bob, py + Math.sin(a) * bob); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-6, -9); ctx.lineTo(-6, 9); ctx.closePath(); fs(ctx, '#C6FF3D', INK, 2); ctx.restore(); } }
}
function drawPlay() {
  backdrop(0); fire();
  // the rug glows when it is time to go back to it; the back door glows on "Do you...?"
  if (phase === 'rug' && !onRug(dog.x, dog.y)) { ell(ctx, RUG.x, RUG.y, RUG.rx + 6, RUG.ry + 5); fs(ctx, null, 'rgba(198,255,61,' + (.5 + Math.sin(time * 6) * .4) + ')', 4); }
  const bx = BACK.x, glow = phase === 'call' && call === 'out';
  if (glow) { const a = .5 + Math.sin(time * 9) * .4; rr(ctx, BACKZONE.x, BACKZONE.y, BACKZONE.w, BACKZONE.h, 8); fs(ctx, 'rgba(255,210,63,' + a * .35 + ')', 'rgba(255,210,63,' + a + ')', 3); for (let i = 0; i < 3; i++) { const yy = 118 + i * 16 - ((time * 40) % 16); ctx.beginPath(); ctx.moveTo(bx + BACK.w / 2, yy - 9); ctx.lineTo(bx + BACK.w / 2 - 10, yy + 3); ctx.lineTo(bx + BACK.w / 2 + 10, yy + 3); ctx.closePath(); fs(ctx, 'rgba(255,210,63,' + (1 - i * .28) + ')', INK, 1.5); } }
  if (doorOpen > 0) { rr(ctx, bx + 2, IN_.y - 14, BACK.w - 4, 16, 3); fs(ctx, '#BFE3F2', INK, 2.5); const g = ctx.createLinearGradient(0, IN_.y, 0, IN_.y + 90); g.addColorStop(0, 'rgba(200,235,255,' + .7 * Math.min(1, doorOpen) + ')'); g.addColorStop(1, 'rgba(200,235,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx + 4, IN_.y); ctx.lineTo(bx + BACK.w - 4, IN_.y); ctx.lineTo(bx + BACK.w + 26, IN_.y + 90); ctx.lineTo(bx - 26, IN_.y + 90); ctx.closePath(); ctx.fill(); }
  // ballies: a little sparkle gives a hidden one away (more often on Easy); found ones pop out
  if (bone) { const bob = Math.sin(time * 4) * 3; ell(ctx, bone.x, bone.y + 8, 11, 4); fs(ctx, 'rgba(0,0,0,.25)'); ell(ctx, bone.x, bone.y - 2 + bob, 20, 16); fs(ctx, 'rgba(255,225,140,' + (.28 + Math.sin(time * 6) * .12) + ')'); boneArt(bone.x, bone.y - 2 + bob, 1); }
  if (vac) vacArt(vac);
  if (toss) { const u = toss.t / toss.dur, r = 40 - u * 14; ell(ctx, toss.x, toss.y + 4, r, r * .6); fs(ctx, 'rgba(255,210,63,.28)', Math.floor(time * 8) % 2 ? '#FFD23F' : '#FFFFFF', 3); ell(ctx, toss.x, toss.y + 4, 4 + u * 7, 3 + u * 4); fs(ctx, 'rgba(0,0,0,.4)'); }
  if (phase === 'call' && call === 'bone') { ell(ctx, tita.x, tita.y + 16, 30 + Math.sin(time * 8) * 3, 14); fs(ctx, null, '#FFD23F', 3); }
  if (water < THIRST.slow && !drinking) { const a = .6 + Math.sin(time * 7) * .35; ell(ctx, BOWL.x, BOWL.y + 5, 22, 14); fs(ctx, null, 'rgba(125,211,252,' + a + ')', 3); const yy = BOWL.y - 34 + Math.sin(time * 6) * 4; ctx.beginPath(); ctx.moveTo(BOWL.x, yy + 14); ctx.lineTo(BOWL.x - 10, yy); ctx.lineTo(BOWL.x + 10, yy); ctx.closePath(); fs(ctx, '#7DD3FC', INK, 2); text(ctx, 'WATER', BOWL.x, yy - 11, 12, '#9BE5FF', INK, 'center', 4); }
  for (const b of balls) {
    if (b.given) { const t = Math.min(1, b.pop * 2.5); if (b.pop < 1.4) ball(lerp(dog.x, b.kid.x + 12, t), b.kid.y - 24 - Math.sin(t * Math.PI) * 26, 6.5, b.gold); continue; }
    if (b.got) continue;
    { const per = easy ? 2.2 : 4.4, t = ((time + b.tw) % per) / per; if (t < .16) { const k = Math.sin(t / .16 * Math.PI), r = 3 + k * 6; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(time * 3); ctx.beginPath(); for (let i = 0; i < 8; i++) { const rad = i % 2 ? r * .35 : r, a = i * TAU / 8; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); fs(ctx, (b.gold ? 'rgba(255,190,30,' : 'rgba(215,242,60,') + k + ')', 'rgba(255,255,255,' + k + ')', 1); ctx.restore(); } }
  }
  for (const p of puffs) { ell(ctx, p.x, p.y, 3 + p.t * 14, 2 + p.t * 8); fs(ctx, 'rgba(255,255,255,' + (.35 - p.t * .85) + ')'); }
  // Tita and Bernard, whoever is lower on the screen is drawn in front
  const cast = [[tita.y, () => { drawTita(tita.x, tita.y, !!bubble); if (phase === 'call' && call === 'bone') boneArt(tita.x + 20, tita.y - 4, .9); }]].concat(kids.map(k => [k.y, () => drawKid(k)])); if (outside <= 0) cast.push([dog.y, drawDog]);
  cast.sort((a, b) => a[0] - b[0]).forEach(c => c[1]());
  if (toss) { const u = toss.t / toss.dur; ball(lerp(toss.fx, toss.x, u), lerp(toss.fy, toss.y, u) - Math.sin(u * Math.PI) * 120, 8 + Math.sin(u * Math.PI) * 5); }
  if (carrying()) kids.forEach((k, i) => { const yy = k.y - 70 + Math.sin(time * 7 + i) * 4, big = i === want; if (big && k.lineT <= 0) speech('Me! Me!', k.x, k.y - 10, false); else if (k.lineT <= 0) { ctx.beginPath(); ctx.moveTo(k.x, yy + 12); ctx.lineTo(k.x - 9, yy); ctx.lineTo(k.x + 9, yy); ctx.closePath(); fs(ctx, '#C6FF3D', INK, 2); } });
  for (const k of kids) if (k.lineT > 0) speech(k.line, k.x, k.y - 10, false);
  if (outside > 0) { text(ctx, '❄', bx + BACK.w / 2 - 14 + Math.sin(time * 5) * 8, IN_.y + 26, 16, '#FFFFFF', INK, 'center', 3); text(ctx, 'woof!', bx + BACK.w / 2 + 16, IN_.y + 44 + Math.sin(time * 7) * 3, 12, '#FFFFFF', INK, 'center', 3); }
  if (bubble) speech(bubble.s, tita.x, tita.y, phase === 'call');
  // sniff meter: warmer the closer Bernard's nose is to a hidden ballie
  const meter = (x, label, f, col) => { rr(ctx, x, 515, 132, 22, 9); fs(ctx, 'rgba(10,14,26,.9)', 'rgba(255,255,255,.4)', 1.5); text(ctx, label, x + 24, 526.5, 9, '#FFFFFF'); rr(ctx, x + 47, 522, 77, 9, 4); fs(ctx, 'rgba(255,255,255,.16)'); if (f > .04) { rr(ctx, x + 47, 522, 77 * f, 9, 4); fs(ctx, col); } };
  meter(244, 'WATER', water, water < THIRST.slow ? (Math.floor(time * 6) % 2 ? '#FF4D6D' : '#7DD3FC') : '#7DD3FC');
  if (phase === 'call' && call === 'ball') { const heat = carrying() ? 0 : clamp(1 - (dog.near || 999) / 300, 0, 1); meter(26, 'SNIFF', heat, heat > .75 ? '#FF4D6D' : heat > .45 ? '#FFD23F' : '#6FA8DC'); }
  if (zoom > 0) meter(384, 'ZOOM', zoom / 6, '#FFB84D');
  for (const p of pops) { const a = clamp(1.4 - p.t * 1.4, 0, 1); text(ctx, p.s, p.x, p.y - p.t * 34, 16, p.col || '#FFE680', 'rgba(43,26,16,' + a + ')', 'center', 4); }
  hud();
  button(W - 426, H - 31, 104, 26, 'START · PAUSE', pauseNow, { size: 11 });   // kept clear of the arcade's Full screen button
}
function drawTitle() {
  backdrop(.55); fire();
  text(ctx, 'BERNARD IN', W / 2, 92, 46, '#FFFFFF', INK, 'center', 10); text(ctx, 'THE CABIN', W / 2, 160, 86, '#FFD23F', INK, 'center', 14);
  ell(ctx, 150, 246, 70, 12); fs(ctx, 'rgba(0,0,0,.3)'); bern(ctx, Math.floor(time * 4) % 4, 150, 254, 130, true);
  drawKid({ k: 'nick', name: 'NICK', x: 800, y: 440, tx: 800, ty: 440, joy: Math.floor(time) % 4 === 0 ? 1 : 0 }, 1.5); drawKid({ k: 'giulia', name: 'GIULIA', x: 870, y: 440, tx: 870, ty: 440, joy: Math.floor(time) % 4 === 2 ? 1 : 0 }, 1.5);
  drawTita(812, 214, Math.floor(time) % 3 === 0); speech(Math.floor(time / 3) % 2 ? "Where's the ballies?" : 'Do you...?', 812, 214, false);
  rr(ctx, 216, 206, 528, 150, 14); fs(ctx, 'rgba(10,14,26,.9)', 'rgba(255,255,255,.3)', 2);
  text(ctx, 'You are Bernard. Wait on your rug and listen!', W / 2, 225, 14, '#FFFFFF', null, 'center', 0, 500);
  [['"Do you...?"', 'run to the BACK DOOR'], ['"Where\'s the ballies?"', 'bring them to NICK or GIULIA'], ['"Who wants a bone?"', 'run to TITA, then zoomies!'], ['Ding dong!', 'bark 3 times at the front door']].forEach((l, i) => { text(ctx, l[0], 456, 248 + i * 21, 14, '#FFD23F', null, 'right', 0, 228); text(ctx, l[1], 470, 248 + i * 21, 14, '#FFFFFF', null, 'left', 0, 262); });
  text(ctx, 'Thirsty? Drink from your bowl in the kitchen.', W / 2, 338, 13, '#9BE5FF', null, 'center', 0, 500);
  button(330, 362, 300, 46, 'START', newGame, { on: menuIdx === 0, size: 24 });
  button(330, 416, 300, 40, easy ? 'PUPPY MODE: more time, more hearts' : 'BIG DOG MODE: faster, fewer hearts', () => { easy = !easy; save(); sfx.menu(); }, { on: menuIdx === 1, size: 14 });
  button(330, 464, 300, 36, 'BACK TO THE ARCADE', quitGame, { on: menuIdx === 2, size: 14 });
  text(ctx, 'D-pad moves  ·  B barks  ·  START pauses' + (best ? '      Best: ' + best : ''), W / 2, 520, 13, '#FFE680', INK, 'center', 3);
}
function drawOver() {
  ctx.fillStyle = 'rgba(6,10,20,.7)'; ctx.fillRect(0, 0, W, H); const cx = W / 2; rr(ctx, cx - 250, 110, 500, 320, 18); fs(ctx, 'rgba(10,14,26,.95)', '#FFFFFF', 3);
  text(ctx, 'NAP TIME!', cx, 160, 50, '#FFD23F', INK, 'center', 9);
  text(ctx, 'Tita says Bernard is all tuckered out.', cx, 204, 16, '#FFFFFF');
  text(ctx, 'SCORE ' + score, cx, 248, 34, '#C6FF3D', INK, 'center', 6); text(ctx, (score >= best && score > 0 ? 'NEW BEST!   ' : 'Best ' + best + '   ·   ') + 'Rounds ' + Math.max(0, round - 1) + '   ·   Ballies ' + found + '   ·   Bones ' + bonesN + '   ·   Trips outside ' + outs, cx, 290, 14, '#FFE680', null, 'center', 0, 460);
  button(cx - 210, 330, 200, 52, 'PLAY AGAIN', newGame, { on: menuIdx === 0, size: 20 }); button(cx + 10, 330, 200, 52, 'MENU', toTitle, { on: menuIdx === 1, size: 20 });
}
function drawPause() {
  ctx.fillStyle = 'rgba(6,10,20,.66)'; ctx.fillRect(0, 0, W, H); const cx = W / 2; rr(ctx, cx - 200, 150, 400, 240, 18); fs(ctx, 'rgba(10,14,26,.95)', '#FFFFFF', 3);
  text(ctx, 'PAUSED', cx, 196, 44, '#FFD23F', INK, 'center', 8);
  button(cx - 150, 240, 300, 52, 'KEEP PLAYING', () => { state = back; }, { on: pauseIdx === 0, size: 20 });
  button(cx - 150, 304, 300, 52, 'BACK TO THE ARCADE', quitGame, { on: pauseIdx === 1, size: 18 });
}
function render() { zones = []; const s = state === 'pause' ? back : state; if (s === 'title') drawTitle(); else { drawPlay(); if (s === 'over') drawOver(); } if (state === 'pause') drawPause(); present(); }

/* ---------------- loop + arcade hookup ---------------- */
let raf = 0, last = 0, acc = 0, running = false;
function loop(ts) {
  if (!running) return; raf = requestAnimationFrame(loop);
  if (!last) last = ts; let dt = (ts - last) / 1000; last = ts; if (dt > .1) dt = .1; acc += dt;
  try { let n = 0; while (acc >= 1 / 60 && n < 4) { update(1 / 60); acc -= 1 / 60; n++; } render(); } catch (err) { if (window.console) console.error('cabin frame', err); }
}
function start() {
  if (running) return; running = true; fitStage(); state = 'title'; stateT = 0; time = 0; menuIdx = 0; touchAt = null;
  IN.prev = { ok: true, alt: true, start: true, select: true, left: true, right: true, up: true, down: true };   // ignore the press that opened the game
  window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlur); window.addEventListener('resize', fitStage);
  last = 0; raf = requestAnimationFrame(loop);
}
function stop() { running = false; cancelAnimationFrame(raf); hush(); window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur); window.removeEventListener('resize', fitStage); for (const k in keys) keys[k] = false; }
window.CB = {
  start, stop, onQuit: null, get state() { return state; },
  // test hooks
  plan: { IN: IN_, RUG, BACKZONE, SPOTS, TITA_AT, SOLID, blocked },
  dbg() { return { state, phase, call, round, score, best, hearts, left, limit, easy, wait, water, zoom, dizzy, given, caught, barks, streak, vac: !!vac, toss: toss && { x: toss.x, y: toss.y }, bone, tita: tita && { x: tita.x, y: tita.y }, kids: kids.map(k => ({ x: k.x, y: k.y })), dog: dog && { x: dog.x, y: dog.y }, balls: balls.map(b => ({ x: b.x, y: b.y, got: b.got, given: b.given })) }; },
  set(o) { if (o.dog) { dog.x = o.dog[0]; dog.y = o.dog[1]; } if (o.wait != null) wait = o.wait; if (o.hearts != null) hearts = o.hearts; if (o.left != null) left = o.left; if (o.round != null) round = o.round; if (o.call) startCall(o.call); if (o.water != null) water = o.water; if (o.easy != null) easy = o.easy; },
  poster() { // card art (used to make art/card-cabin.jpg)
    running = false; cancelAnimationFrame(raf); backdrop(.25); fire();
    text(ctx, 'BERNARD', W / 2, 70, 62, '#FFFFFF', INK, 'center', 11, 330); text(ctx, 'IN THE', W / 2, 122, 36, '#FFFFFF', INK, 'center', 8); text(ctx, 'CABIN', W / 2, 190, 92, '#FFD23F', INK, 'center', 15, 330);
    ell(ctx, 420, 500, 120, 18); fs(ctx, 'rgba(0,0,0,.3)'); bern(ctx, 1, 420, 512, 190, true); ball(560, 486, 16); ball(604, 500, 11);
    ctx.save(); ctx.translate(610, 400); ctx.scale(1.8, 1.8); drawTita(0, 0, true); ctx.restore(); bubble = null; speech('Do you...?', 596, 372, false);
    present();
  }
};
})();
