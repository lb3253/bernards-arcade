/* =====================================================================
   BERNARD'S MYSTERY: the host
   ---------------------------------------------------------------------
   A party game for about six players. The secret cards are shown on
   a phone that is passed around (cards.html). Every case has one secret item. The innocents'
   cards show the item. One card says IMPOSTER and shows only a hint.
   Everyone gives clues about the item, then the table votes on who the
   imposter is. The TV is the host: Bernard runs the clock, calls the
   vote, and only shows the item at the very end. The cases themselves
   are made in mystery-data.js, shared with the phone page.

   Pad: B go on / yes · A the other answer · d-pad moves through menus
   Keys: Space go on · X or C the other answer · arrows · P pause · M sound
   Mouse or touch: every button on screen can be clicked
   ===================================================================== */
(() => {
'use strict';
const M = window.MYSTERY; if (!M) return;
const W = 960, H = 540, TAU = Math.PI * 2;
const RS = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------------- canvas: the same small pixel page as the other pixel games ---------------- */
const canvas = document.getElementById('my-canvas');
if (!canvas) return;
const PW = 900, PH = 422, SX = PW / W, SY = PH / H, PXS = RS >= 1.5 ? 3 : 2;
canvas.width = PW * PXS; canvas.height = PH * PXS;
const out = canvas.getContext('2d');
const page = document.createElement('canvas'); page.width = PW; page.height = PH;
const ctx = page.getContext('2d');
ctx.setTransform(SX, 0, 0, SY, 0, 0);
// QR codes are stamped on afterwards at full size, in whole pixels, so they stay sharp and square enough to scan.
// The page is shown stretched a little taller than it is drawn, so each square is drawn a little wider than tall.
let stamps = [];
const QMW = PXS === 3 ? 9 : 6, QMH = PXS === 3 ? 8 : 5;
function present() { out.imageSmoothingEnabled = false; out.drawImage(page, 0, 0, canvas.width, canvas.height);
  for (const q of stamps) { const w = q.c.width * QMW, h = q.c.height * QMH; out.drawImage(q.c, Math.round(q.cx * SX * PXS - w / 2), Math.round(q.top * SY * PXS), w, h); } stamps = []; }
const snapX = x => Math.round(x * SX) / SX, snapY = y => Math.round(y * SY) / SY;
function fitStage() {
  const stage = document.getElementById('my-stage'); if (!stage) return;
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
// the detective's office at night: drawn once
let office = null;
function bakeOffice() {
  const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d'); g.scale(SX, SY);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1B1440'); gr.addColorStop(.7, '#3A2A6E'); gr.addColorStop(.7, '#5A3A2A'); gr.addColorStop(1, '#3A2418'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // wallpaper of faint question marks
  for (let y = 40; y < 370; y += 62) for (let x = 30 + (y % 124 ? 40 : 0); x < W; x += 82) text(g, '?', x, y, 30, 'rgba(255,255,255,.06)');
  // a window with the moon and blinds
  rr(g, 690, 60, 210, 190, 8); fs(g, '#0E1030', '#2B1A10', 6); ell(g, 830, 120, 30, 30); fs(g, '#FFF3C4'); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(700 + rnd(0, 190), 70 + rnd(0, 170), 2, 2); }
  for (let y = 78; y < 246; y += 21) { g.fillStyle = 'rgba(20,14,40,.75)'; g.fillRect(694, y, 202, 7); }
  // the spotlight
  const sp = g.createRadialGradient(W / 2, 250, 20, W / 2, 250, 430); sp.addColorStop(0, 'rgba(255,230,150,.30)'); sp.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = sp; g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 60) { g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x, 378, 3, H - 378); }
  g.setTransform(1, 0, 0, 1, 0, 0); return crunch(c, 18);
}
function backdrop(dim) { if (!office) office = bakeOffice(); ctx.imageSmoothingEnabled = false; ctx.drawImage(office, 0, 0, W, H); if (dim) { ctx.fillStyle = 'rgba(8,6,22,' + dim + ')'; ctx.fillRect(0, 0, W, H); } }
// Bernard the detective: his face in a circle, with a deerstalker hat
function detective(x, y, r) {
  head(x, y, r);
  ctx.save(); ctx.translate(x, y - r * .78);
  ctx.beginPath(); ctx.ellipse(0, 0, r * .86, r * .5, 0, Math.PI, TAU); ctx.closePath(); fs(ctx, '#8A5A2B', INK, 2.5);
  rr(ctx, -r * 1.02, -r * .06, r * 2.04, r * .2, r * .1); fs(ctx, '#6E4520', INK, 2.5);
  for (let i = -2; i <= 2; i++) { ctx.fillStyle = i % 2 ? '#6E4520' : '#A8733A'; ctx.fillRect(i * r * .3 - r * .06, -r * .44, r * .12, r * .38); }
  ell(ctx, 0, -r * .5, r * .12, r * .1); fs(ctx, '#6E4520', INK, 2); ctx.restore();
}
function magnifier(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.beginPath(); ctx.moveTo(r * .7, r * .7); ctx.lineTo(r * 1.7, r * 1.7); ctx.strokeStyle = INK; ctx.lineWidth = r * .42; ctx.lineCap = 'round'; ctx.stroke(); ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = r * .24; ctx.stroke(); ell(ctx, 0, 0, r, r); fs(ctx, 'rgba(180,225,255,.35)', INK, r * .3); ell(ctx, 0, 0, r, r); fs(ctx, null, '#FFD23F', r * .14); ctx.restore(); }

/* ---------------- sound ---------------- */
let ac = null, soundOn = true;
function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
function tone(f, d, type, vol, slide) { if (!soundOn || !audio()) return; try { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d); g.gain.setValueAtTime(vol || .05, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) { } }
const sfx = {
  bark: () => { tone(190, .09, 'sawtooth', .09, 120); setTimeout(() => tone(170, .12, 'sawtooth', .09, 100), 110); },
  menu: () => tone(660, .06, 'square', .04), go: () => { tone(523, .08, 'triangle', .06); setTimeout(() => tone(784, .14, 'triangle', .06), 90); },
  tick: () => tone(880, .05, 'square', .04), count: () => tone(440, .16, 'square', .06), point: () => tone(880, .5, 'square', .07),
  alarm: () => [0, 180, 360].forEach(t => setTimeout(() => tone(988, .14, 'square', .06), t)),
  drum: () => { for (let i = 0; i < 14; i++) setTimeout(() => tone(120, .05, 'triangle', .07), i * 70); },
  fanfare: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, i === 6 ? .5 : .14, 'square', .05), i * 120)),
  sneaky: () => [392, 370, 349, 330, 262].forEach((f, i) => setTimeout(() => tone(f, i === 4 ? .5 : .16, 'sawtooth', .05), i * 150))
};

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

/* ---------------- game state ---------------- */
// title -> deal -> clues -> vote -> caught? -> (guess) -> result
const TALKS = [120, 180, 300, 0];   // seconds of clue time; 0 = no clock
let state = 'title', time = 0, stateT = 0, menuIdx = 3, pauseIdx = 0, back = 'title';
let players = 6, talkIdx = 1, caseNo = 1, clock = 0, lastTick = 99, caught = false, winner = null, shown = false, unmasked = 0;
let score = { innocents: 0, imposter: 0 }, solved = 0, confetti = [], dogX = 0;
try { players = clamp(+localStorage.getItem('mystery_players') || 6, 3, 10); talkIdx = clamp(+localStorage.getItem('mystery_talk') || 1, 0, 3); caseNo = clamp(+localStorage.getItem('mystery_case') || 1, 1, M.MAX_CASE); solved = +localStorage.getItem('mystery_best') || 0; } catch (e) { }
function save() { try { localStorage.setItem('mystery_players', String(players)); localStorage.setItem('mystery_talk', String(talkIdx)); localStorage.setItem('mystery_case', String(caseNo)); localStorage.setItem('mystery_best', String(solved)); } catch (e) { } }
function go(s) { state = s; stateT = 0; }
function impNo() { return M.imposterSlot(caseNo, players) + 1; }   // the phone gives the imposter card to this player
function unmask() { if (unmasked) return; unmasked = stateT; sfx.drum(); }
function startCase() { save(); caught = false; winner = null; shown = false; unmasked = 0; confetti = []; go('deal'); sfx.bark(); }
function startClues() { clock = TALKS[talkIdx]; lastTick = 99; go('clues'); sfx.go(); }
function startVote() { lastTick = 99; unmasked = 0; go('vote'); sfx.alarm(); }
function answerCaught(yes) { caught = yes; if (yes) { go('guess'); sfx.go(); } else finish('imposter'); }
function reveal() { if (shown) return; shown = true; stateT = 0; sfx.drum(); }
function finish(who) {
  winner = who; score[who]++; solved++; go('result'); dogX = -120; save();
  if (who === 'innocents') sfx.fanfare(); else sfx.sneaky();
  for (let i = 0; i < 120; i++) confetti.push({ x: rnd(0, W), y: rnd(-300, -10), vx: rnd(-30, 30), vy: rnd(90, 220), r: rnd(4, 8), rot: rnd(0, TAU), col: who === 'innocents' ? pick(['#C6FF3D', '#FFD23F', '#3AB8FF', '#FFFFFF']) : pick(['#FF4D6D', '#A66BFF', '#FF9A3A', '#FFFFFF']) });
}
function nextCase() { caseNo = caseNo >= M.MAX_CASE ? 1 : caseNo + 1; startCase(); }
function toTitle() { confetti = []; menuIdx = 3; go('title'); }
function openPrint() { const u = 'cards.html?players=' + players + '&case=' + caseNo; try { const w = window.open(u, '_blank'); if (!w) location.href = u; } catch (e) { location.href = u; } }
function turnRow(i, d) { sfx.menu(); if (i === 0) players = clamp(players + d, 3, 10); else if (i === 1) talkIdx = (talkIdx + d + TALKS.length) % TALKS.length; else caseNo = clamp(caseNo + d, 1, M.MAX_CASE); }
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const talkName = () => TALKS[talkIdx] ? TALKS[talkIdx] / 60 + ' minutes' : 'no clock';

/* ---------------- update ---------------- */
function update(dt) {
  time += dt; stateT += dt; readInput();
  if (clicked) { const f = clicked; clicked = null; f(); return; }
  for (const p of confetti) { p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 5; if (p.y > H + 20) { p.y = -20; p.x = rnd(0, W); } }
  if (state === 'title') {
    if (IN.hit.up) { menuIdx = (menuIdx + 4) % 5; sfx.menu(); } if (IN.hit.down) { menuIdx = (menuIdx + 1) % 5; sfx.menu(); }
    if (menuIdx < 3) { if (IN.hit.right || IN.hit.ok) turnRow(menuIdx, 1); else if (IN.hit.left) turnRow(menuIdx, -1); }
    else if (IN.hit.left || IN.hit.right) { menuIdx = menuIdx === 3 ? 4 : 3; sfx.menu(); }
    else if (IN.hit.ok) { if (menuIdx === 3) startCase(); else openPrint(); }
    if (IN.hit.start) startCase(); else if (IN.hit.select) quit();
    return;
  }
  if (state === 'pause') {
    if (IN.hit.up) { pauseIdx = (pauseIdx + 2) % 3; sfx.menu(); } if (IN.hit.down) { pauseIdx = (pauseIdx + 1) % 3; sfx.menu(); }
    if (IN.hit.start) state = back; else if (IN.hit.select) quit();
    else if (IN.hit.ok) { if (pauseIdx === 0) state = back; else if (pauseIdx === 1) toTitle(); else quit(); }
    return;
  }
  if (IN.hit.start || IN.hit.select) { back = state; state = 'pause'; pauseIdx = 0; sfx.menu(); return; }
  if (state === 'deal') { if (stateT > .5 && IN.hit.ok) startClues(); }
  else if (state === 'clues') {
    if (TALKS[talkIdx]) { clock = Math.max(0, clock - dt); const s = Math.ceil(clock); if (s <= 10 && s < lastTick && s > 0) { lastTick = s; sfx.tick(); } if (clock <= 0) { startVote(); return; } }
    if (stateT > .5 && IN.hit.ok) startVote();
  }
  else if (state === 'vote') {
    const n = 3 - Math.floor(stateT - 1.2); if (stateT > 1.2 && n < lastTick && n > 0) { lastTick = n; sfx.count(); } if (stateT > 4.2 && lastTick > 0) { lastTick = 0; sfx.point(); sfx.bark(); }
    if (!unmasked) { if (stateT > 5.4 && IN.hit.ok) unmask(); }
    else if (stateT > unmasked + 1.6) { if (IN.hit.ok) answerCaught(true); else if (IN.hit.alt) answerCaught(false); }
  }
  else if (state === 'guess') {
    if (!shown) { if (stateT > .6 && IN.hit.ok) reveal(); }
    else if (stateT > 1.4) { if (IN.hit.ok) finish('innocents'); else if (IN.hit.alt) finish('imposter'); }
  }
  else if (state === 'result') {
    dogX += 520 * dt; if (dogX > W + 160) dogX = -160;
    if (stateT > 1.2 && IN.hit.ok) nextCase(); else if (stateT > 1.2 && IN.hit.alt) toTitle();
  }
}

/* ---------------- drawing ---------------- */
function caseTag(dim) { detective(46, 60, 22); text(ctx, "BERNARD'S MYSTERY", 78, 48, 20, '#FFFFFF', INK, 'left', 5); text(ctx, 'Case ' + caseNo + '  ·  ' + players + ' players', 78, 72, 13, '#FFE680', INK, 'left', 3);
  text(ctx, 'Innocents ' + score.innocents + '   ·   Imposter ' + score.imposter, W - 24, 48, 15, '#FFFFFF', INK, 'right', 4); if (!dim) button(W - 140, 492, 120, 36, 'START · MENU', () => { back = state; state = 'pause'; pauseIdx = 0; }, { size: 12 }); }
// A QR code that opens the phone cards page already set to this case and this many players.
const qrMemo = { key: '', c: null };
function cardsUrl() { const local = location.protocol === 'file:' || /^(localhost$|127\.|10\.|192\.168\.)/.test(location.hostname); return location.origin + (local ? '/cards.html' : '/cards') + '?case=' + caseNo + '&players=' + players; }
function qrCanvas() {
  const url = cardsUrl(); if (qrMemo.key === url) return qrMemo.c; qrMemo.key = url; qrMemo.c = null;
  try { const q = window.qrcode(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(), px = 1, pad = 4, c = document.createElement('canvas'); c.width = c.height = (n + pad * 2) * px;
    const g = c.getContext('2d'); g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000000';
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect((k + pad) * px, (r + pad) * px, px, px); qrMemo.c = c; } catch (e) { }
  return qrMemo.c;
}
function drawQR(cx, top) { const c = qrCanvas(); if (!c || state === 'pause') return !!c; stamps.push({ c, cx, top }); return true; }
function steps(lines, y0, size) { lines.forEach((s, i) => text(ctx, s, W / 2, y0 + i * (size * 1.7), size, '#FFFFFF', INK, 'center', 4)); }
function secretBox(y, label, value, col) { rr(ctx, W / 2 - 300, y, 600, 96, 18); fs(ctx, '#FFF8E8', INK, 4); text(ctx, label, W / 2, y + 22, 15, '#6A5A4C'); ctx.font = font(46); const tw = ctx.measureText(value).width; text(ctx, value, W / 2, y + 62, tw > 560 ? 46 * 560 / tw : 46, col || INK); }
function drawDeal() {
  backdrop(.2); caseTag();
  text(ctx, 'CASE ' + caseNo, W / 2, 128, 76, '#FFD23F', INK, 'center', 12);
  panel(84, 186, 792, 236);
  const qr = drawQR(778, 194);
  ['1.  ' + (qr ? 'Point a phone camera at the square code.' : 'On a phone open  ' + location.host + '/cards'), '2.  Pass the phone around:  SHOW MY CARD,  then NEXT.', '3.  Remember your player number!', '4.  ' + (players - 1) + ' of you are INNOCENT and know the item.', '     One of you is the IMPOSTER and only has a hint.']
    .forEach((t, i) => text(ctx, t, 108, 216 + i * 32, 19, '#FFFFFF', INK, 'left', 4));
  text(ctx, (qr ? 'No camera?  Open  ' + location.host + '/cards  and choose' : 'Choose') + '  Case ' + caseNo + '  and  ' + players + ' players.', 108, 392, 14, '#FFE680', INK, 'left', 3);
  if (qr) text(ctx, 'SCAN ME', 778, 398, 15, '#C6FF3D', INK, 'center', 4);
  button(W / 2 - 220, 436, 440, 52, 'B  ·  EVERYBODY HAS LOOKED', startClues, { on: true, size: 21 });
}
function drawClues() {
  backdrop(.2); caseTag();
  text(ctx, 'CLUE TIME', W / 2, 118, 64, '#FFD23F', INK, 'center', 11);
  const on = TALKS[talkIdx] > 0, low = on && clock <= 10;
  if (on) { rr(ctx, W / 2 - 130, 160, 260, 96, 20); fs(ctx, low && Math.floor(time * 4) % 2 ? '#D03A2C' : '#16203C', '#FFD23F', 4); text(ctx, mmss(Math.ceil(clock)), W / 2, 210, 70, '#FFFFFF'); }
  else magnifier(W / 2 - 14, 200, 30, Math.sin(time * 2) * .2);
  panel(130, 276, 700, 150);
  steps(['Go around the table. Each player says ONE word about the item.', 'Never say the item itself!', 'Imposter: listen to the others and blend in.', 'Then talk it over: who sounds like they are guessing?'], 300, 18);
  button(W / 2 - 220, 440, 440, 52, 'B  ·  WE ARE READY TO VOTE', startVote, { on: true, size: 21 });
}
function drawVote() {
  backdrop(.3); caseTag();
  const t = stateT - 1.2;
  if (stateT < 1.2) { text(ctx, 'TIME TO VOTE!', W / 2, 200, 84, '#FFD23F', INK, 'center', 13); text(ctx, 'On three, everybody points at the imposter.', W / 2, 290, 24, '#FFFFFF', INK, 'center', 5); }
  else if (t < 3) { const n = 3 - Math.floor(t), f = t % 1; ctx.globalAlpha = clamp(1.4 - f, 0, 1); text(ctx, String(n), W / 2, 230, 200 + f * 60, '#FFD23F', INK, 'center', 18); ctx.globalAlpha = 1; text(ctx, 'Get your pointing finger ready…', W / 2, 400, 22, '#FFFFFF', INK, 'center', 5); }
  else if (!unmasked) { text(ctx, 'POINT!', W / 2, 150 + Math.sin(time * 9) * 5, 120, '#FF4D6D', INK, 'center', 16);
    text(ctx, 'Who has the most fingers pointing at them? Remember who!', W / 2, 256, 20, '#FFFFFF', INK, 'center', 5);
    if (stateT > 5.4) { text(ctx, 'Now Bernard will tell you who it really was…', W / 2, 316, 26, '#FFE680', INK, 'center', 5);
      button(W / 2 - 240, 356, 480, 70, 'B  ·  REVEAL THE IMPOSTER', unmask, { on: true, size: 24 }); } }
  else { const t2 = stateT - unmasked;
    text(ctx, 'THE IMPOSTER WAS…', W / 2, 120, 44, '#FFFFFF', INK, 'center', 8);
    if (t2 > 1) { text(ctx, 'PLAYER ' + impNo(), W / 2, 214 + Math.sin(time * 6) * 4, 110, '#FF4D6D', INK, 'center', 16);
      if (t2 > 1.6) { text(ctx, 'Did most of you point at Player ' + impNo() + '?', W / 2, 316, 26, '#FFE680', INK, 'center', 5);
        button(W / 2 - 400, 356, 390, 70, 'B  ·  YES!  We caught them', () => answerCaught(true), { on: true, size: 20 });
        button(W / 2 + 10, 356, 390, 70, 'A  ·  NO!  They got away', () => answerCaught(false), { fill: '#D03A2C', edge: INK, size: 20 }); } } }
}
function drawGuess() {
  backdrop(.3); caseTag(); const c = M.caseOf(caseNo);
  text(ctx, 'CAUGHT!', W / 2, 112, 70, '#C6FF3D', INK, 'center', 12);
  if (!shown) { text(ctx, 'But the imposter gets ONE guess.', W / 2, 190, 28, '#FFFFFF', INK, 'center', 6); text(ctx, 'Imposter: say out loud what you think the item is.', W / 2, 232, 22, '#FFE680', INK, 'center', 5);
    secretBox(270, 'the imposter\'s hint was', c.hint.toUpperCase(), '#D03A2C'); button(W / 2 - 220, 400, 440, 56, 'B  ·  SHOW THE ITEM', reveal, { on: true, size: 22 }); }
  else { const pop = clamp(stateT / 1, 0, 1); if (pop < 1) { text(ctx, 'The item was…', W / 2, 240, 34, '#FFFFFF', INK, 'center', 6); return; }
    secretBox(166, 'the secret item was', c.item); text(ctx, 'Did the imposter guess it?', W / 2, 306, 26, '#FFE680', INK, 'center', 5);
    if (stateT > 1.4) { button(W / 2 - 400, 340, 390, 70, 'B  ·  NO, wrong guess', () => finish('innocents'), { on: true, size: 20 }); button(W / 2 + 10, 340, 390, 70, 'A  ·  YES, they got it!', () => finish('imposter'), { fill: '#D03A2C', edge: INK, size: 20 }); } }
}
function drawResult() {
  backdrop(.35); const c = M.caseOf(caseNo), inn = winner === 'innocents';
  for (const p of confetti) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col; ctx.fillRect(-p.r, -p.r * .5, p.r * 2, p.r); ctx.restore(); }
  caseTag(true);
  text(ctx, inn ? 'INNOCENTS WIN!' : 'THE IMPOSTER WINS!', W / 2, 124 + Math.sin(time * 5) * 5, inn ? 78 : 68, inn ? '#C6FF3D' : '#FF4D6D', INK, 'center', 13);
  text(ctx, inn ? 'Case closed. Player ' + impNo() + ' was the imposter!' : caught ? 'Player ' + impNo() + ' was caught, but what a guess!' : 'Player ' + impNo() + ' was the imposter and fooled the whole table!', W / 2, 184, 22, '#FFFFFF', INK, 'center', 5);
  secretBox(212, 'the secret item was', c.item); text(ctx, 'The imposter\'s hint was:  ' + c.hint, W / 2, 330, 20, '#FFE680', INK, 'center', 5);
  ell(ctx, dogX, 424, 60, 16); fs(ctx, 'rgba(0,0,0,.3)'); bern(12 + Math.floor(time * 26) % 8, dogX, 420 - Math.sin(time * 26) * 4, BU * 1.3, true, Math.sin(time * 13) * .05);
  if (stateT > 1.2) { button(W / 2 - 330, 452, 400, 52, 'B  ·  NEXT: CASE ' + (caseNo >= M.MAX_CASE ? 1 : caseNo + 1), nextCase, { on: true, size: 21 }); button(W / 2 + 90, 452, 240, 52, 'A  ·  MENU', toTitle, { size: 18 }); }
}
function drawTitle() {
  backdrop(.25);
  text(ctx, "BERNARD'S", W / 2, 66, 40, '#FFFFFF', INK, 'center', 9); text(ctx, 'MYSTERY', W / 2, 128, 88, '#FFD23F', INK, 'center', 14);
  detective(150, 112 + Math.sin(time * 2) * 4, 44); if (!drawQR(806, 12)) magnifier(800, 96 + Math.sin(time * 2 + 1) * 5, 34, Math.sin(time * 1.4) * .25);
  text(ctx, 'One of you is the IMPOSTER. Everyone else knows the secret item. Can you find them?', W / 2, 186, 16, '#FFE680', INK, 'center', 4);
  const rows = [['Players', String(players)], ['Clue time', talkName()], ['Case number', 'Case ' + caseNo + '  (pick the same on the phone)']];
  panel(170, 206, 620, 150);
  rows.forEach(([k, v], i) => { const y = 232 + i * 46, on = menuIdx === i; if (on) { rr(ctx, 178, y - 20, 604, 40, 10); fs(ctx, 'rgba(198,255,61,.16)', '#C6FF3D', 2.5); }
    text(ctx, k, 200, y, 15, '#B4C2E2', null, 'left'); text(ctx, v, 534, y, 18, on ? '#C6FF3D' : '#FFFFFF');
    button(320, y - 15, 30, 30, '◀', () => { menuIdx = i; turnRow(i, -1); }, { size: 14 }); button(742, y - 15, 30, 30, '▶', () => { menuIdx = i; turnRow(i, 1); }, { size: 14 }); });
  button(170, 372, 300, 52, 'START THE CASE', startCase, { on: menuIdx === 3, size: 22 });
  button(490, 372, 300, 52, 'CARDS ON THIS SCREEN', openPrint, { on: menuIdx === 4, size: 22, fill: '#D03A2C', edge: INK });
  text(ctx, 'Scan the square code with a phone camera to get the secret cards, or open  ' + location.host + '/cards', W / 2, 450, 13, '#FFFFFF', INK, 'center', 3);
  text(ctx, 'Up and down choose  ·  left and right change  ·  B picks', W / 2, 476, 14, '#FFE680', INK, 'center', 3);
  text(ctx, 'SELECT: back to the arcade', 24, H - 16, 13, 'rgba(255,255,255,.85)', 'rgba(0,0,0,.5)', 'left', 3);
  if (score.innocents + score.imposter) text(ctx, 'Tonight:  Innocents ' + score.innocents + '  ·  Imposter ' + score.imposter, W - 24, H - 16, 13, '#FFFFFF', 'rgba(0,0,0,.5)', 'right', 3);
}
function drawPause() {
  ctx.fillStyle = 'rgba(8,10,20,.78)'; ctx.fillRect(0, 0, W, H); zones = []; text(ctx, 'PAUSED', W / 2, 150, 48, '#FFD23F', INK, 'center', 9);
  ['Back to the case', 'Menu (change players or case)', 'Quit to Arcade'].forEach((s, i) => button(W / 2 - 210, 212 + i * 62, 420, 48, s, () => { pauseIdx = i; if (i === 0) state = back; else if (i === 1) toTitle(); else quit(); }, { on: i === pauseIdx, size: 20 }));
}
const SCREENS = { title: drawTitle, deal: drawDeal, clues: drawClues, vote: drawVote, guess: drawGuess, result: drawResult };
function render() { zones = []; const s = state === 'pause' ? back : state; SCREENS[s](); if (state === 'pause') drawPause(); present(); }

/* ---------------- loop + arcade hookup ---------------- */
let raf = 0, last = 0, acc = 0, running = false;
function loop(ts) {
  if (!running) return; raf = requestAnimationFrame(loop);
  if (!last) last = ts; let dt = (ts - last) / 1000; last = ts; if (dt > .1) dt = .1; acc += dt;
  try { let n = 0; while (acc >= 1 / 60 && n < 4) { update(1 / 60); acc -= 1 / 60; n++; } render(); } catch (err) { if (window.console) console.error('mystery frame', err); }
}
function quit() { save(); if (typeof window.MY.onQuit === 'function') { stop(); window.MY.onQuit(); } else toTitle(); }
function start() {
  if (running) return; running = true; fitStage(); state = 'title'; stateT = 0; time = 0; menuIdx = 3; confetti = [];
  IN.prev = { ok: true, alt: true, auto: true, start: true, select: true, left: true, right: true, up: true, down: true };   // ignore the press that opened the game
  window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlur); window.addEventListener('resize', fitStage);
  last = 0; raf = requestAnimationFrame(loop);
}
function stop() { running = false; cancelAnimationFrame(raf); window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur); window.removeEventListener('resize', fitStage); for (const k in keys) keys[k] = false; }
window.MY = {
  start, stop, onQuit: null, get state() { return state; },
  // test hooks
  dbg() { return { state, players, caseNo, talk: TALKS[talkIdx], clock, caught, winner, shown, score: Object.assign({}, score), solved, stateT }; },
  set(o) { if (o.players) players = o.players; if (o.caseNo) caseNo = o.caseNo; if (o.talkIdx != null) talkIdx = o.talkIdx; if (o.clock != null) clock = o.clock; if (o.stateT != null) stateT = o.stateT; },
  poster() { // card art (used to make art/card-mystery.jpg)
    running = false; cancelAnimationFrame(raf); backdrop(.1);
    text(ctx, "BERNARD'S", W / 2, 96, 54, '#FFFFFF', INK, 'center', 10); text(ctx, 'MYSTERY', W / 2, 186, 124, '#FFD23F', INK, 'center', 17);
    detective(W / 2, 372, 104); magnifier(W / 2 + 190, 330, 50, .2);
    for (const [x, r, lab, col] of [[150, -.12, 'INNOCENT', '#2E9A3A'], [810, .1, 'IMPOSTER', '#D03A2C']]) { ctx.save(); ctx.translate(x, 380); ctx.rotate(r); rr(ctx, -100, -70, 200, 140, 14); fs(ctx, '#FFF8E8', INK, 5); rr(ctx, -100, -70, 200, 40, 14); fs(ctx, col, INK, 5); text(ctx, lab, 0, -49, 22, '#FFFFFF'); text(ctx, lab === 'INNOCENT' ? 'CORN' : '?', 0, 22, lab === 'INNOCENT' ? 44 : 70, INK); ctx.restore(); }
    present();
  }
};
})();
