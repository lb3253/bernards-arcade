/* =====================================================================
   BERNARD'S BINGO: the caller
   ---------------------------------------------------------------------
   The players hold printed cards (bingo-print.html). The TV is the
   caller: Bernard barks, a picture or number comes up, and it is said
   out loud. When someone shouts BINGO, type their card number in and
   the game checks the card. The pictures and the cards themselves live
   in bingo-data.js, shared with the print page.

   Pad: B next call / choose · A check a card · Y auto-call on or off
        d-pad moves through menus and changes the card number
   Keys: Space next · C check a card · T auto · arrows · P pause · M sound
   Mouse or touch: every button on screen can be clicked
   ===================================================================== */
(() => {
'use strict';
const B = window.BINGO; if (!B) return;
const W = 960, H = 540, TAU = Math.PI * 2;
const RS = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const AUTO_SECS = 8;

/* ---------------- canvas: the same small pixel page as the other pixel games ---------------- */
const canvas = document.getElementById('bg-canvas');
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
  const stage = document.getElementById('bg-stage'); if (!stage) return;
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
// a bingo picture as pixel art, `size` game units square, centred on (x, y)
const picCache = {};
function pic(k, x, y, size, alpha) {
  const id = k + '|' + Math.round(size); let c = picCache[id];
  if (!c) { c = document.createElement('canvas'); c.width = Math.max(4, Math.round(size * SX)); c.height = Math.max(4, Math.round(size * SY)); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(B.icon(k, 300), 0, 0, c.width, c.height); picCache[id] = crunch(c, 24); }
  ctx.save(); if (alpha != null) ctx.globalAlpha = alpha; ctx.imageSmoothingEnabled = false; ctx.drawImage(c, snapX(x - size / 2), snapY(y - size / 2), c.width / SX, c.height / SY); ctx.restore();
}
// Bernard's sheet: 0-3 standing · 4-11 walk · 12-19 run · 20-21 nose down · 22-24 jump · 25 bark. He faces left in the art.
const BSHEET = { fw: 690, fh: 504, cols: 5, feet: 80 / 84, tall: 468 }, BU = 468 / 5 / SX;
function bern(frame, x, y, h, flip, rot) {
  if (!ready('bernard')) return false; const S = BSHEET, k = h / S.tall, w = S.fw * k, fh = S.fh * k;
  ctx.save(); ctx.translate(snapX(x), snapY(y)); if (flip) ctx.scale(-1, 1); if (rot) ctx.rotate(rot); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(IMG.bernard, (frame % S.cols) * S.fw, Math.floor(frame / S.cols) * S.fh, S.fw, S.fh, -w / 2, -fh * S.feet, w, fh); ctx.restore(); return true;
}
function head(x, y, r) { ell(ctx, x, y, r, r); fs(ctx, '#F4E9D8', INK, 2.5); if (!ready('bernard')) return; ctx.save(); ell(ctx, x, y, r - 1, r - 1); ctx.clip(); ctx.imageSmoothingEnabled = false; ctx.drawImage(IMG.bernard, 36, 0, 212, 212, x - r, y - r, r * 2, r * 2); ctx.restore(); ell(ctx, x, y, r, r); fs(ctx, null, INK, 2.5); }
// the hall: drawn once
let hall = null;
function bakeHall() {
  const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d'); g.scale(SX, SY);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2A3E8A'); gr.addColorStop(.62, '#4A6AC8'); gr.addColorStop(.62, '#5DB548'); gr.addColorStop(1, '#3F8E38'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(255,255,255,' + rnd(.2, .7) + ')'; g.fillRect(rnd(0, W), rnd(0, 320), 2.2, 2.2); }
  for (let i = 0; i < 9; i++) { ell(g, 60 + i * 110, 340, 80, 26); fs(g, '#4CA844'); }
  for (let i = 0; i < 160; i++) { const x = rnd(0, W), y = rnd(350, H); g.strokeStyle = Math.random() < .5 ? '#3F8E38' : '#86D060'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y - 6); g.moveTo(x + 3, y); g.lineTo(x + 4, y - 7); g.stroke(); }
  // party flags along the top
  g.strokeStyle = '#F4E9D8'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(W / 2, 46, W, 8); g.stroke();
  for (let i = 0; i < 22; i++) { const u = (i + .5) / 22, x = u * W, y = 8 + 38 * (1 - Math.pow(2 * u - 1, 2)) * .98; g.beginPath(); g.moveTo(x - 13, y); g.lineTo(x + 13, y); g.lineTo(x, y + 24); g.closePath(); fs(g, ['#FF4D6D', '#FFD23F', '#3AB8FF', '#C6FF3D', '#FF9A3A', '#A66BFF'][i % 6], INK, 1.5); }
  g.setTransform(1, 0, 0, 1, 0, 0); return crunch(c, 20);
}

/* ---------------- sound ---------------- */
let ac = null, soundOn = true;
function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
function tone(f, d, type, vol, slide) { if (!soundOn || !audio()) return; try { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d); g.gain.setValueAtTime(vol || .05, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .02); } catch (e) { } }
const sfx = {
  bark: () => { tone(190, .09, 'sawtooth', .09, 120); setTimeout(() => tone(170, .12, 'sawtooth', .09, 100), 110); },
  call: () => { tone(660, .08, 'triangle', .06); setTimeout(() => tone(990, .16, 'triangle', .06), 90); },
  menu: () => tone(660, .06, 'square', .04), nope: () => tone(200, .25, 'square', .05, 140),
  fanfare: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, i === 6 ? .5 : .14, 'square', .05), i * 120))
};
function speak(s) { if (!soundOn) return; try { const y = window.speechSynthesis; if (!y) return; y.cancel(); const u = new SpeechSynthesisUtterance(s); u.rate = .9; u.pitch = 1.1; y.speak(u); } catch (e) { } }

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
  a = a || !!K.Space || !!K.Enter; b = b || !!K.KeyC; c = c || !!K.KeyT; start = start || !!K.Escape || !!K.KeyP; select = select || !!K.Backspace;
  const n = { ok: a, check: b, auto: c, start, select, left: x < 0, right: x > 0, up: y < 0, down: y > 0 };
  for (const k in n) IN.hit[k] = n[k] && !IN.prev[k]; IN.prev = n;
  // holding a direction repeats, so a big card number is quick to reach
  for (const d of ['left', 'right', 'up', 'down']) { if (n[d]) { IN[d + 'T'] = (IN[d + 'T'] || 0) + 1; if (IN[d + 'T'] > 24 && IN[d + 'T'] % 5 === 0) IN.hit[d] = true; } else IN[d + 'T'] = 0; }
  for (const k in latch) latch[k] = false;
}
const KEYNAME = { ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown', ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', Enter: 'Enter', ' ': 'Space', Escape: 'Escape', c: 'KeyC', t: 'KeyT', p: 'KeyP', m: 'KeyM' };
const codeOf = e => (e.code && e.code !== 'Unidentified') ? e.code : (KEYNAME[e.key] || KEYNAME[(e.key || '').toLowerCase()] || e.key);
const onKeyDown = ev => { const code = codeOf(ev); if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(code)) ev.preventDefault(); keys[code] = true; if (!ev.repeat) latch[code] = true; audio(); if (code === 'KeyM' && !ev.repeat) { soundOn = !soundOn; if (!soundOn) try { window.speechSynthesis.cancel(); } catch (e) { } } };
const onKeyUp = e => { keys[codeOf(e)] = false; };
const onBlur = () => { for (const k in keys) keys[k] = false; };
let clicked = null;
canvas.addEventListener('pointerdown', e => { audio(); const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; for (let i = zones.length - 1; i >= 0; i--) { const z = zones[i]; if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) { clicked = z.fn; break; } } e.preventDefault(); });
function button(x, y, w, h, label, fn, o) { // draws a button and makes it clickable
  o = o || {}; rr(ctx, x, y, w, h, Math.min(12, h / 2)); fs(ctx, o.on ? '#C6FF3D' : o.fill || 'rgba(10,14,26,.85)', o.on ? INK : o.edge || 'rgba(255,255,255,.55)', 2.5);
  text(ctx, label, x + w / 2, y + h / 2 + 1, o.size || 16, o.on ? '#16210A' : o.col || '#FFFFFF'); zones.push({ x, y, w, h, fn });
}

/* ---------------- game state ---------------- */
const MODE_KEYS = ['p3', 'p4', 'p5', 'n5'];
let state = 'title', time = 0, stateT = 0, menuIdx = 3, pauseIdx = 0;
let mode = 'p4', rule = 'line', auto = false, autoT = 0;
let bag = [], called = [], calledSet = new Set(), current = null, callT = 9, cardNo = 1, checked = null, winT = 0, winners = [], games = 0;
let confetti = [], dogX = 0;
try { const m = localStorage.getItem('bingo_mode'); if (B.MODES[m]) mode = m; rule = localStorage.getItem('bingo_rule') === 'full' ? 'full' : 'line'; games = +localStorage.getItem('bingo_best') || 0; } catch (e) { }
const M = () => B.MODES[mode];
function newGame() {
  bag = B.shuffled(B.pool(mode), Math.random); called = []; calledSet = new Set(); current = null; callT = 9; autoT = 3; winners = []; checked = null; confetti = [];
  try { localStorage.setItem('bingo_mode', mode); localStorage.setItem('bingo_rule', rule); } catch (e) { }
  state = 'play'; stateT = 0; speak('Eyes down! Here we go.');
}
function callNext() {
  if (!bag.length) { sfx.nope(); return; }
  current = bag.pop(); called.push(current); calledSet.add(current); callT = 0; autoT = AUTO_SECS; sfx.bark(); setTimeout(sfx.call, 240);
  const lab = B.label(mode, current); setTimeout(() => speak(M().numbers ? lab.replace(' ', ', ') : lab.toLowerCase()), 420);
}
function openCheck() { state = 'check'; stateT = 0; checked = null; }
function judge() { // the BINGO button on the check screen
  const c = B.card(mode, cardNo), w = B.wins(c, calledSet, rule);
  if (!w.length) { checked = 'no'; sfx.nope(); speak('Not yet. Keep playing!'); return; }
  if (!winners.includes(cardNo)) { winners.push(cardNo); games++; try { localStorage.setItem('bingo_best', String(games)); } catch (e) { } }
  state = 'win'; stateT = 0; winT = 0; dogX = -120; sfx.fanfare(); speak('Bingo! Card ' + cardNo + ' wins!');
  for (let i = 0; i < 140; i++) confetti.push({ x: rnd(0, W), y: rnd(-300, -10), vx: rnd(-30, 30), vy: rnd(90, 220), r: rnd(4, 8), rot: rnd(0, TAU), col: pick(['#FF4D6D', '#FFD23F', '#3AB8FF', '#C6FF3D', '#FF9A3A', '#A66BFF', '#FFFFFF']) });
}
function openPrint() { const u = 'bingo-print.html?game=' + mode; try { const w = window.open(u, '_blank'); if (!w) location.href = u; } catch (e) { location.href = u; } }

/* ---------------- update ---------------- */
function update(dt) {
  time += dt; stateT += dt; callT += dt; readInput();
  if (clicked) { const f = clicked; clicked = null; f(); return; }
  if (state === 'title') {
    if (IN.hit.up) { menuIdx = (menuIdx + 4) % 5; sfx.menu(); } if (IN.hit.down) { menuIdx = (menuIdx + 1) % 5; sfx.menu(); }
    const turn = IN.hit.right ? 1 : IN.hit.left ? -1 : IN.hit.ok && menuIdx < 3 ? 1 : 0;
    if (turn) { sfx.menu(); if (menuIdx === 0) mode = MODE_KEYS[(MODE_KEYS.indexOf(mode) + turn + 4) % 4]; else if (menuIdx === 1) rule = rule === 'line' ? 'full' : 'line'; else if (menuIdx === 2) auto = !auto; }
    else if (IN.hit.ok) { if (menuIdx === 3) newGame(); else openPrint(); }
    else if (IN.hit.start) newGame(); else if (IN.hit.select) quit();
    return;
  }
  if (state === 'pause') {
    if (IN.hit.up) { pauseIdx = (pauseIdx + 2) % 3; sfx.menu(); } if (IN.hit.down) { pauseIdx = (pauseIdx + 1) % 3; sfx.menu(); }
    if (IN.hit.start) state = 'play'; else if (IN.hit.select) quit();
    else if (IN.hit.ok) { if (pauseIdx === 0) state = 'play'; else if (pauseIdx === 1) { state = 'title'; stateT = 0; menuIdx = 3; } else quit(); }
    return;
  }
  if (state === 'check') {
    const step = IN.hit.right ? 1 : IN.hit.left ? -1 : IN.hit.up ? 10 : IN.hit.down ? -10 : 0;
    if (step) { cardNo = clamp(cardNo + step, 1, 999); checked = null; sfx.menu(); }
    if (IN.hit.ok) judge(); else if (IN.hit.check || IN.hit.select || IN.hit.start) { state = 'play'; stateT = 0; }
    return;
  }
  if (state === 'win') {
    winT += dt; dogX += 520 * dt; if (dogX > W + 160) dogX = -160;
    for (const p of confetti) { p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 5; if (p.y > H + 20) { p.y = -20; p.x = rnd(0, W); } }
    if (winT > 1 && (IN.hit.ok || IN.hit.check || IN.hit.start)) { state = 'play'; stateT = 0; confetti = []; }
    else if (IN.hit.select) { state = 'title'; stateT = 0; menuIdx = 3; confetti = []; }
    return;
  }
  // play
  if (IN.hit.start || IN.hit.select) { state = 'pause'; pauseIdx = 0; sfx.menu(); return; }
  if (IN.hit.ok) callNext(); if (IN.hit.check) openCheck(); if (IN.hit.auto) { auto = !auto; autoT = AUTO_SECS; sfx.menu(); }
  if (auto && bag.length) { autoT -= dt; if (autoT <= 0) callNext(); }
}

/* ---------------- drawing ---------------- */
function backdrop(dim) { if (!hall) hall = bakeHall(); ctx.imageSmoothingEnabled = false; ctx.drawImage(hall, 0, 0, W, H); if (dim) { ctx.fillStyle = 'rgba(8,12,26,' + dim + ')'; ctx.fillRect(0, 0, W, H); } }
function token(v, x, y, size, alpha) { // one thing that can be called: a picture, or a numbered ball
  if (!M().numbers) return pic(v, x, y, size, alpha);
  ctx.save(); if (alpha != null) ctx.globalAlpha = alpha; const col = ['#3AB8FF', '#FF4D6D', '#FFD23F', '#4CC060', '#A66BFF'][Math.floor((v - 1) / 15)];
  ell(ctx, x, y, size / 2, size / 2); fs(ctx, col, INK, Math.max(2, size * .03)); ell(ctx, x, y, size * .34, size * .34); fs(ctx, '#FFFFFF', INK, Math.max(1.5, size * .02));
  text(ctx, String(v), x, y + size * .04, size * .36, INK); if (size > 60) text(ctx, B.LETTERS[Math.floor((v - 1) / 15)], x, y - size * .24, size * .15, INK); ctx.restore();
}
function drawBoard() {
  const x0 = 462, y0 = 62, bw = 486, bh = 416, pool = B.pool(mode); panel(x0 - 8, y0 - 8, bw + 16, bh + 16, '#FFD23F', 'rgba(16,22,44,.9)');
  if (M().numbers) { const ch = bh / 5, cw = (bw - 34) / 15;
    for (let r = 0; r < 5; r++) { text(ctx, B.LETTERS[r], x0 + 15, y0 + r * ch + ch / 2, 34, ['#3AB8FF', '#FF4D6D', '#FFD23F', '#4CC060', '#A66BFF'][r], INK, 'center', 5);
      for (let c = 0; c < 15; c++) { const v = r * 15 + c + 1, x = x0 + 34 + c * cw + cw / 2, y = y0 + r * ch + ch / 2, on = calledSet.has(v), now = v === current;
        if (on) { ell(ctx, x, y, cw * .47 + (now ? Math.abs(Math.sin(time * 6)) * 2 : 0), cw * .47 + (now ? Math.abs(Math.sin(time * 6)) * 2 : 0)); fs(ctx, now ? '#C6FF3D' : '#FFD23F', INK, 2); }
        text(ctx, String(v), x, y + 1, 15, on ? INK : 'rgba(255,255,255,.34)'); } }
    return; }
  const cols = 6, rows = Math.ceil(pool.length / cols), cw = bw / cols, ch = bh / rows, size = Math.min(cw, ch) - (rows > 4 ? 20 : 28);
  pool.forEach((k, i) => { const x = x0 + (i % cols) * cw + cw / 2, y = y0 + Math.floor(i / cols) * ch + ch / 2, on = calledSet.has(k), now = k === current;
    const hh = Math.min(ch - 6, size + 36); if (on) { rr(ctx, x - cw / 2 + 3, y - hh / 2, cw - 6, hh, 9); fs(ctx, now ? 'rgba(198,255,61,' + (.55 + Math.abs(Math.sin(time * 6)) * .35) + ')' : 'rgba(255,244,214,.95)', now ? '#C6FF3D' : '#FFD23F', 2.5); }
    pic(k, x, y - 6, size, on ? 1 : .26); text(ctx, B.BY[k].name, x, y + hh / 2 - 9, rows > 4 ? 9 : 10, on ? INK : 'rgba(255,255,255,.4)'); });
}
function drawPlay() {
  backdrop(.18);
  head(40, 66, 20); text(ctx, "BERNARD'S BINGO", 68, 58, 22, '#FFFFFF', INK, 'left', 5); text(ctx, M().title + '  ·  ' + (rule === 'full' ? 'cover the whole card' : 'one line wins'), 68, 80, 12, '#FFE680', INK, 'left', 3);
  // the call
  const pop = clamp(callT / .35, 0, 1), s = current == null ? 1 : .6 + .4 * (1 - Math.pow(1 - pop, 3)) + (pop < 1 ? Math.sin(pop * Math.PI) * .12 : 0), cx = 170, cy = 208;
  ell(ctx, cx, cy, 112, 112); fs(ctx, '#FFD23F', INK, 4); ell(ctx, cx, cy, 100, 100); fs(ctx, '#FFF8E8', INK, 3);
  if (current == null) { text(ctx, 'Press B', cx, cy - 14, 30, INK); text(ctx, 'for the first call', cx, cy + 20, 17, '#6A5A4C'); }
  else { token(current, cx, cy, (M().numbers ? 170 : 150) * s); rr(ctx, cx - 150, 330, 300, 46, 14); fs(ctx, '#16203C', '#FFD23F', 3); const lab = B.label(mode, current); ctx.font = font(30); const tw = ctx.measureText(lab).width; text(ctx, lab, cx, 354, tw > 280 ? 30 * 280 / tw : 30, '#FFFFFF'); }
  // Bernard, the caller
  const barking = callT < .4, bx = 388, by = 322; ell(ctx, bx, by, 44, 13); fs(ctx, 'rgba(20,40,10,.3)');
  bern(barking ? 25 : Math.floor(time * (callT < 2.5 ? 14 : 6)) % 4, bx, by - (barking ? Math.sin(callT / .4 * Math.PI) * 9 : callT < 2.5 ? Math.abs(Math.sin(time * 10)) * 2 : 0), BU, false);
  if (barking) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(bx - 54, by - 78, 16 + i * 14 + callT / .4 * 24, Math.PI - .7, Math.PI + .7); ctx.strokeStyle = 'rgba(255,255,255,' + (1 - callT / .4) + ')'; ctx.lineWidth = 4; ctx.stroke(); }
  // what came before
  text(ctx, called.length ? 'Call ' + called.length + ' of ' + (called.length + bag.length) : 'Ready when you are', 24, 398, 15, '#FFFFFF', INK, 'left', 4);
  const prev = called.slice(-6, -1).reverse(); if (prev.length) text(ctx, 'before:', 24, 440, 12, '#FFE680', INK, 'left', 3); prev.forEach((v, i) => token(v, 104 + i * 54, 440, 44, 1 - i * .13));
  if (!bag.length) text(ctx, 'Everything has been called!', 230, 468, 16, '#C6FF3D', INK, 'center', 4);
  drawBoard();
  // buttons (the pad letters are on them; they can also be clicked)
  button(20, 492, 196, 38, bag.length ? 'B  ·  NEXT CALL' : 'NOTHING LEFT', callNext, { on: bag.length > 0 && !auto });
  button(226, 492, 206, 38, auto ? 'Y  ·  AUTO: ' + Math.max(0, Math.ceil(autoT)) + 's' : 'Y  ·  AUTO-CALL: OFF', () => { auto = !auto; autoT = AUTO_SECS; }, { on: auto });
  button(462, 492, 250, 38, 'A  ·  BINGO! CHECK A CARD', openCheck, { fill: '#D03A2C', edge: INK });
  button(722, 492, 116, 38, 'START · MENU', () => { state = 'pause'; pauseIdx = 0; }, { size: 12 });
  if (winners.length) text(ctx, 'Winners: card ' + winners.join(', card '), 950, 44, 13, '#C6FF3D', INK, 'right', 3);
}
function drawCard(c, x0, y0, sizePx, lines) {
  const n = c.size, cw = sizePx / n, win = new Set(); for (const l of lines) for (const i of l) win.add(i);
  rr(ctx, x0 - 6, y0 - 6, sizePx + 12, sizePx + 12, 10); fs(ctx, '#FFFFFF', INK, 3);
  c.cells.forEach((v, i) => { const x = x0 + (i % n) * cw, y = y0 + Math.floor(i / n) * cw, hit = v === 'FREE' || calledSet.has(v);
    ctx.fillStyle = win.has(i) ? '#FFE680' : hit ? '#D8F8C8' : '#FFFFFF'; ctx.fillRect(x, y, cw, cw); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, cw, cw);
    if (v === 'FREE') { head(x + cw / 2, y + cw / 2 - 4, cw * .3); text(ctx, 'FREE', x + cw / 2, y + cw - 9, Math.max(9, cw * .16), '#D03A2C'); }
    else if (M().numbers) text(ctx, String(v), x + cw / 2, y + cw / 2 + 2, cw * .46, INK);
    else { pic(v, x + cw / 2, y + cw / 2 - cw * .07, cw * .66); text(ctx, B.BY[v].name, x + cw / 2, y + cw - 8, Math.max(7, cw * .115), INK); }
    if (hit && v !== 'FREE') { ell(ctx, x + cw - 13, y + 13, 9, 9); fs(ctx, '#2E9A3A', '#FFFFFF', 2); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + cw - 17, y + 13); ctx.lineTo(x + cw - 14, y + 16.5); ctx.lineTo(x + cw - 8.5, y + 9.5); ctx.stroke(); } });
}
function drawCheck() {
  drawPlay(); zones = []; ctx.fillStyle = 'rgba(8,10,20,.78)'; ctx.fillRect(0, 0, W, H);
  rr(ctx, 60, 36, 840, 468, 22); fs(ctx, 'rgba(14,20,40,.97)', '#FFD23F', 4);
  const c = B.card(mode, cardNo), w = B.wins(c, calledSet, rule);
  text(ctx, 'CHECK A CARD', 280, 78, 30, '#FFD23F', INK, 'center', 6); text(ctx, 'Which card? The number is printed on it.', 280, 110, 14, '#B4C2E2');
  button(104, 138, 64, 64, '◀', () => { cardNo = clamp(cardNo - 1, 1, 999); checked = null; }, { size: 30 }); button(392, 138, 64, 64, '▶', () => { cardNo = clamp(cardNo + 1, 1, 999); checked = null; }, { size: 30 });
  rr(ctx, 180, 132, 200, 76, 16); fs(ctx, '#FFFFFF', INK, 3); text(ctx, 'Card ' + cardNo, 280, 172, 40, INK);
  button(104, 214, 170, 30, '▼  ten less', () => { cardNo = clamp(cardNo - 10, 1, 999); checked = null; }, { size: 13 }); button(286, 214, 170, 30, 'ten more  ▲', () => { cardNo = clamp(cardNo + 10, 1, 999); checked = null; }, { size: 13 });
  // the verdict, shown as soon as the number is right
  if (w.length) { text(ctx, 'BINGO!', 280, 300, 62 + Math.sin(time * 8) * 3, '#C6FF3D', INK, 'center', 10); text(ctx, rule === 'full' ? 'the whole card is covered' : w.length > 1 ? w.length + ' lines' : 'a full line', 280, 346, 16, '#FFFFFF'); }
  else { const need = rule === 'full' ? c.cells.filter(v => v !== 'FREE' && !calledSet.has(v)).length : Math.min(...linesOf(c).map(l => l.filter(i => c.cells[i] !== 'FREE' && !calledSet.has(c.cells[i])).length));
    text(ctx, checked === 'no' ? 'NOT YET!' : 'no bingo yet', 280, 296, checked === 'no' ? 44 : 34, checked === 'no' ? '#FF9A6A' : '#FFFFFF', INK, 'center', 8); text(ctx, need + ' more to go' + (rule === 'full' ? '' : ' on the best line'), 280, 340, 16, '#B4C2E2'); }
  button(104, 388, 352, 46, w.length ? 'B  ·  HOORAY! WE HAVE A WINNER' : 'B  ·  CHECK THIS CARD', judge, { on: w.length > 0, size: 17 });
  button(104, 444, 352, 36, 'A  ·  back to the game', () => { state = 'play'; }, { size: 14 });
  drawCard(c, 500, 78, 370, w);
  text(ctx, 'green squares have been called', 685, 474, 13, '#B4C2E2');
}
function linesOf(c) { const n = c.size, L = []; for (let r = 0; r < n; r++) L.push(Array.from({ length: n }, (_, k) => r * n + k)); for (let k = 0; k < n; k++) L.push(Array.from({ length: n }, (_, r) => r * n + k)); L.push(Array.from({ length: n }, (_, k) => k * n + k), Array.from({ length: n }, (_, k) => k * n + (n - 1 - k))); return L; }
function drawWin() {
  backdrop(.35);
  for (const p of confetti) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col; ctx.fillRect(-p.r, -p.r * .5, p.r * 2, p.r); ctx.restore(); }
  text(ctx, 'BINGO!', W / 2, 150 + Math.sin(time * 5) * 6, 120, '#FFD23F', INK, 'center', 16); text(ctx, 'CARD ' + cardNo + ' WINS!', W / 2, 250, 46, '#FFFFFF', INK, 'center', 9);
  ell(ctx, dogX, 420, 70, 20); fs(ctx, 'rgba(20,40,10,.3)'); bern(12 + Math.floor(time * 26) % 8, dogX, 420 - 4 - Math.sin(time * 26) * 4, BU * 1.6, true, Math.sin(time * 13) * .05);
  if (winT > 1) { button(W / 2 - 250, 462, 240, 44, 'B  ·  KEEP PLAYING', () => { state = 'play'; confetti = []; }, { on: true }); button(W / 2 + 10, 462, 240, 44, 'SELECT  ·  NEW GAME', () => { state = 'title'; menuIdx = 3; confetti = []; }); }
}
function drawTitle() {
  backdrop(.3);
  text(ctx, "BERNARD'S", W / 2, 84, 44, '#FFFFFF', INK, 'center', 9); text(ctx, 'BINGO', W / 2, 150, 96, '#FFD23F', INK, 'center', 14);
  const bx = 150 + Math.sin(time * .9) * 60; ell(ctx, bx, 196, 40, 11); fs(ctx, 'rgba(20,40,10,.3)'); bern(Math.floor(time * 12) % 4, bx, 196 - Math.abs(Math.sin(time * 9)) * 3, BU, true);
  [0, 1, 2].forEach(i => token(M().numbers ? [7, 22, 68][i] : B.pool(mode)[(Math.floor(time / 1.6) + i * 5) % M().pool], 760 + i * 62, 150 + Math.sin(time * 2 + i) * 6, 54));
  const rows = [['Game', M().title + '  (' + M().blurb + ')'], ['To win', rule === 'full' ? 'cover the whole card' : 'one line: across, down or corner to corner'], ['Calling', auto ? 'by itself, every ' + AUTO_SECS + ' seconds' : 'press B for each call']];
  panel(170, 214, 620, 150);
  rows.forEach(([k, v], i) => { const y = 240 + i * 46, on = menuIdx === i; if (on) { rr(ctx, 178, y - 20, 604, 40, 10); fs(ctx, 'rgba(198,255,61,.16)', '#C6FF3D', 2.5); }
    text(ctx, k, 200, y, 15, '#B4C2E2', null, 'left'); text(ctx, v, 480 + 36, y, 18, on ? '#C6FF3D' : '#FFFFFF');
    button(296, y - 15, 30, 30, '◀', () => { menuIdx = i; turnRow(i, -1); }, { size: 14 }); button(742, y - 15, 30, 30, '▶', () => { menuIdx = i; turnRow(i, 1); }, { size: 14 }); });
  button(170, 378, 300, 52, 'START THE GAME', newGame, { on: menuIdx === 3, size: 22 });
  button(490, 378, 300, 52, 'PRINT THE CARDS', openPrint, { on: menuIdx === 4, size: 22, fill: '#D03A2C', edge: INK });
  text(ctx, 'Print a card for every player first: choose PRINT THE CARDS, or open  ' + location.host + '/bingo-print.html  on a phone or computer.', W / 2, 456, 13, '#FFFFFF', INK, 'center', 3);
  text(ctx, 'Up and down choose  ·  left and right change  ·  B picks', W / 2, 482, 14, '#FFE680', INK, 'center', 3);
  text(ctx, 'SELECT: back to the arcade', 24, H - 16, 13, 'rgba(255,255,255,.85)', 'rgba(0,0,0,.5)', 'left', 3);
}
function turnRow(i, d) { sfx.menu(); if (i === 0) mode = MODE_KEYS[(MODE_KEYS.indexOf(mode) + d + 4) % 4]; else if (i === 1) rule = rule === 'line' ? 'full' : 'line'; else auto = !auto; }
function drawPause() {
  ctx.fillStyle = 'rgba(8,10,20,.78)'; ctx.fillRect(0, 0, W, H); zones = []; text(ctx, 'PAUSED', W / 2, 150, 48, '#FFD23F', INK, 'center', 9);
  ['Back to the game', 'New game (other cards or rules)', 'Quit to Arcade'].forEach((s, i) => button(W / 2 - 210, 212 + i * 62, 420, 48, s, () => { pauseIdx = i; if (i === 0) state = 'play'; else if (i === 1) { state = 'title'; menuIdx = 3; } else quit(); }, { on: i === pauseIdx, size: 20 }));
}
function render() {
  zones = [];
  if (state === 'title') drawTitle(); else if (state === 'check') drawCheck(); else if (state === 'win') drawWin(); else { drawPlay(); if (state === 'pause') drawPause(); }
  present();
}

/* ---------------- loop + arcade hookup ---------------- */
let raf = 0, last = 0, acc = 0, running = false;
function loop(ts) {
  if (!running) return; raf = requestAnimationFrame(loop);
  if (!last) last = ts; let dt = (ts - last) / 1000; last = ts; if (dt > .1) dt = .1; acc += dt;
  try { let n = 0; while (acc >= 1 / 60 && n < 4) { update(1 / 60); acc -= 1 / 60; n++; } render(); } catch (err) { if (window.console) console.error('bingo frame', err); }
}
function quit() { try { window.speechSynthesis.cancel(); } catch (e) { } if (typeof window.BG.onQuit === 'function') { stop(); window.BG.onQuit(); } else { state = 'title'; stateT = 0; } }
function start() {
  if (running) return; running = true; fitStage(); state = 'title'; stateT = 0; time = 0; menuIdx = 3;
  IN.prev = { ok: true, check: true, auto: true, start: true, select: true, left: true, right: true, up: true, down: true };   // ignore the press that opened the game
  window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlur); window.addEventListener('resize', fitStage);
  last = 0; raf = requestAnimationFrame(loop);
}
function stop() { running = false; cancelAnimationFrame(raf); window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur); window.removeEventListener('resize', fitStage); for (const k in keys) keys[k] = false; }
window.BG = {
  start, stop, onQuit: null, get state() { return state; },
  // test hooks
  dbg() { return { state, mode, rule, auto, called: called.slice(), left: bag.length, cardNo, checked, winners: winners.slice() }; },
  set(m, r) { if (B.MODES[m]) mode = m; if (r) rule = r; }, begin() { newGame(); }, call(n) { for (let i = 0; i < (n || 1); i++) callNext(); }, check(n) { cardNo = n; openCheck(); }, judge() { judge(); },
  poster() { // card art (used to make art/card-bingo.jpg)
    running = false; cancelAnimationFrame(raf); mode = 'p4'; newGame(); try { window.speechSynthesis.cancel(); } catch (e) { } backdrop(.12);
    text(ctx, "BERNARD'S", 250, 96, 46, '#FFFFFF', INK, 'center', 9); text(ctx, 'BINGO', 250, 172, 104, '#FFD23F', INK, 'center', 15);
    ell(ctx, 250, 470, 110, 26); fs(ctx, 'rgba(20,40,10,.3)'); bern(25, 250, 470, BU * 2.3, true);
    cardNo = 3; for (const k of B.card('p4', 3).cells.slice(0, 4).concat(['sun', 'duck'])) calledSet.add(k); ctx.save(); ctx.translate(690, 270); ctx.rotate(.07); drawCard(B.card('p4', 3), -190, -190, 380, B.wins(B.card('p4', 3), calledSet, 'line')); ctx.restore();
    present();
  }
};
})();
