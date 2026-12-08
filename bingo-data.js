/* =====================================================================
   BERNARD'S BINGO: the cards
   ---------------------------------------------------------------------
   Shared by the caller game (bingo.js) and the printable cards
   (bingo-print.html), so a printed card and the game always agree.

   Classic number bingo: a 5 x 5 card under the letters B-I-N-G-O, with
   a free square in the middle. B holds 1 to 15, I 16 to 30, N 31 to 45,
   G 46 to 60 and O 61 to 75.

   A card is made from its number alone ("Card 7" is always the same
   card), which is how the game can check a printed card: enter the card
   number and it knows every square.
   ===================================================================== */
(() => {
'use strict';
const LETTERS = 'BINGO', COLORS = ['#3AB8FF', '#FF4D6D', '#FFD23F', '#4CC060', '#A66BFF'];
function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffled(a, R) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
const pool = () => Array.from({ length: 75 }, (_, i) => i + 1);          // everything that can be called
const col = v => Math.floor((v - 1) / 15);                               // 0 to 4: which letter a number sits under
const label = v => LETTERS[col(v)] + ' ' + v;
// the card with this number: 25 cells in reading order, each a number or 'FREE'
function card(id) {
  const R = rng(id * 7919 + 53 * 104729), cols = [], cells = [];
  for (let c = 0; c < 5; c++) cols.push(shuffled(Array.from({ length: 15 }, (_, i) => c * 15 + i + 1), R).slice(0, 5));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) cells.push(cols[c][r]);
  cells[12] = 'FREE';
  return { id, size: 5, cells };
}
// every line on a card: 5 rows, 5 columns, 2 diagonals
const LINES = []; for (let r = 0; r < 5; r++) LINES.push([0, 1, 2, 3, 4].map(k => r * 5 + k)); for (let k = 0; k < 5; k++) LINES.push([0, 1, 2, 3, 4].map(r => r * 5 + k)); LINES.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
// the winning lines on a card, given what has been called. rule: 'line' (any row, column or diagonal) or 'full' (every square)
function wins(c, called, rule) {
  const hit = i => c.cells[i] === 'FREE' || called.has(c.cells[i]);
  if (rule === 'full') { const all = c.cells.map((_, i) => i); return all.every(hit) ? [all] : []; }
  return LINES.filter(l => l.every(hit));
}
window.BINGO = { LETTERS, COLORS, LINES, pool, col, label, card, wins, rng, shuffled };
})();
