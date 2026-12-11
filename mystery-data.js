/* =====================================================================
   BERNARD'S MYSTERY: the cases
   ---------------------------------------------------------------------
   Shared by the host game (mystery.js) and the printable cards
   (mystery-print.html), so a printed case and the TV always agree.

   Every case has a number. Case 7 is always the same secret item, the
   same hint for the imposter, and the same card hiding the imposter.
   The innocents' cards show the item. The imposter's card shows only
   the hint.

   To add an item, add a line to ITEMS: [the item, the imposter's hint].
   Add new lines at the END, so cards that are already printed still
   match the TV.
   ===================================================================== */
(() => {
'use strict';
const ITEMS = [
  ['CORN', 'a vegetable'], ['PIZZA', 'a food you share'], ['BANANA', 'a fruit'], ['ICE CREAM', 'a cold treat'], ['POPCORN', 'a snack'],
  ['TACO', 'a food you hold'], ['PANCAKES', 'a breakfast food'], ['WATERMELON', 'a fruit'], ['CARROT', 'a vegetable'], ['HOT DOG', 'a food at a cookout'],
  ['COOKIE', 'something sweet'], ['SPAGHETTI', 'a dinner food'], ['APPLE', 'a fruit'], ['DONUT', 'something sweet'], ['CHEESE', 'a food'],
  ['ELEPHANT', 'a big animal'], ['PENGUIN', 'a bird'], ['GIRAFFE', 'a tall animal'], ['SHARK', 'a sea animal'], ['MONKEY', 'a jungle animal'],
  ['COW', 'a farm animal'], ['FROG', 'a small animal'], ['BUTTERFLY', 'a bug'], ['DOLPHIN', 'a sea animal'], ['FLAMINGO', 'a bird'],
  ['CAT', 'a pet'], ['HORSE', 'a farm animal'], ['OWL', 'a bird'], ['TURTLE', 'a slow animal'], ['LION', 'a wild animal'],
  ['BEACH', 'a place outside'], ['SCHOOL', 'a place in town'], ['AIRPORT', 'a place for a trip'], ['ZOO', 'a place to visit'], ['DOG PARK', 'a place outside'],
  ['LIBRARY', 'a quiet place'], ['SWIMMING POOL', 'a place to get wet'], ['PLAYGROUND', 'a place to play'], ['MOVIE THEATER', 'a place in town'], ['KITCHEN', 'a room'],
  ['BICYCLE', 'something you ride'], ['AIRPLANE', 'something that flies'], ['SCHOOL BUS', 'something with wheels'], ['BOAT', 'something on the water'], ['FIRE TRUCK', 'something with wheels'],
  ['TRAIN', 'something you ride'], ['SKATEBOARD', 'something with wheels'], ['ROCKET', 'something that flies'],
  ['TENNIS BALL', 'a toy'], ['UMBRELLA', 'something for bad weather'], ['TOOTHBRUSH', 'something in the bathroom'], ['BACKPACK', 'something for school'], ['PILLOW', 'something in the bedroom'],
  ['SUNGLASSES', 'something you wear'], ['BALLOON', 'something at a party'], ['GUITAR', 'something that makes music'], ['SNOWMAN', 'something in winter'], ['RAINBOW', 'something in the sky'],
  ['BIRTHDAY CAKE', 'something at a party'], ['TREEHOUSE', 'something in the yard'], ['MOON', 'something in the sky'], ['CAMPFIRE', 'something on a camping trip'], ['SOCCER BALL', 'something for a sport'],
  ['DRUMS', 'something that makes music'], ['FLASHLIGHT', 'something for the dark'], ['SANDCASTLE', 'something at the beach'], ['KITE', 'something that flies'], ['BUBBLES', 'something you blow'],
  ['SLUSHIE', 'a cold treat'], ['PUP CUP', 'a treat for a dog'], ['BONE', 'something a dog loves'], ['JEEP', 'something you drive']
];
function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// a fixed, mixed-up order of the first 72 items, so foods, animals and places take turns. Later items follow in the order they were added.
const ORDER = (() => { const a = Array.from({ length: 72 }, (_, i) => i), R = rng(20261211); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } a.splice(a.indexOf(0), 1); a.unshift(0); return a; })(); // Case 1 is always CORN
const MAX_CASE = 999;
// case number -> the secret item and the imposter's hint
function caseOf(no) {
  no = Math.max(1, Math.min(MAX_CASE, no | 0)); const k = (no - 1) % ITEMS.length, it = ITEMS[k < 72 ? ORDER[k] : k];
  return { no, item: it[0], hint: it[1] };
}
// which of the cards in this case is the imposter's (0 = the first card printed)
function imposterSlot(no, players) { return Math.floor(rng(no * 7919 + players * 104729 + 17)() * players); }
window.MYSTERY = { ITEMS, MAX_CASE, caseOf, imposterSlot, rng };
})();
