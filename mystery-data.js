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
   Adding items re-mixes which case number has which item, so bump the
   ?v= number wherever mystery-data.js is loaded (the TV and the phone
   must load the same list).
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
  ['SLUSHIE', 'a cold treat'], ['PUP CUP', 'a treat for a dog'], ['BONE', 'something a dog loves'], ['JEEP', 'something you drive'],
  // make-believe
  ['DRAGON', 'a make-believe creature'], ['UNICORN', 'a make-believe creature'], ['MERMAID', 'someone from a fairy tale'], ['PIRATE', 'someone on a ship'], ['WIZARD', 'someone with magic'],
  ['SUPERHERO', 'someone who saves the day'], ['ROBOT', 'something from the future'], ['GHOST', 'something spooky'], ['ALIEN', 'someone from far away'], ['TREASURE CHEST', 'something pirates want'],
  ['MAGIC WAND', 'something with magic'], ['CASTLE', 'a place in a fairy tale'], ['ZOMBIE', 'something spooky'], ['NINJA', 'someone sneaky'], ['FAIRY', 'someone with wings'],
  // dinosaurs and wild things
  ['T-REX', 'a dinosaur'], ['VOLCANO', 'something in nature'], ['CROCODILE', 'an animal with big teeth'], ['OCTOPUS', 'a sea animal'], ['KANGAROO', 'an animal that jumps'],
  ['PANDA', 'a bear'], ['SLOTH', 'a slow animal'], ['PARROT', 'a bird'], ['JELLYFISH', 'a sea animal'], ['SPIDER', 'a bug'],
  ['BAT', 'an animal of the night'], ['SKUNK', 'a smelly animal'], ['HAMSTER', 'a pet'], ['SQUIRREL', 'an animal in the yard'], ['MANATEE', 'a Florida animal'],
  // space
  ['ASTRONAUT', 'a job'], ['SATURN', 'something in space'], ['SHOOTING STAR', 'something in the sky'], ['SPACESHIP', 'something that flies'], ['THE SUN', 'something in the sky'],
  // fun and games
  ['ROLLER COASTER', 'a ride'], ['FERRIS WHEEL', 'a ride'], ['WATER SLIDE', 'something at a water park'], ['TRAMPOLINE', 'something you jump on'], ['BOUNCE HOUSE', 'something at a party'],
  ['PINATA', 'something at a party'], ['FIREWORKS', 'something loud'], ['VIDEO GAME', 'something you play'], ['HIDE AND SEEK', 'a game'], ['PILLOW FIGHT', 'something at a sleepover'],
  ['TREASURE HUNT', 'a game'], ['SLIME', 'something squishy'], ['WATER BALLOON', 'something for a hot day'], ['BUMPER CARS', 'a ride'], ['MAGIC TRICK', 'a kind of show'],
  // sports
  ['BASKETBALL', 'a sport'], ['SURFBOARD', 'something at the beach'], ['BOWLING', 'a game'], ['KARATE', 'a sport'], ['ICE SKATES', 'something you wear'],
  ['TROPHY', 'something you win'], ['GOLF CART', 'something you drive'], ['SWIM GOGGLES', 'something you wear'],
  // jobs
  ['FIREFIGHTER', 'a job'], ['CHEF', 'a job'], ['DENTIST', 'a job'], ['CLOWN', 'someone funny'], ['LIFEGUARD', 'someone at the beach'],
  ['TEACHER', 'a job'], ['MAIL CARRIER', 'someone a dog barks at'], ['VET', 'someone a dog visits'],
  // yummy
  ['COTTON CANDY', 'something sweet'], ['LOLLIPOP', 'a candy'], ['BUBBLE GUM', 'a candy'], ['MILKSHAKE', 'a cold treat'], ['FRENCH FRIES', 'a side dish'],
  ['NUGGETS', 'a kid favorite'], ['MAC AND CHEESE', 'a dinner food'], ['CUPCAKE', 'something sweet'], ['PICKLE', 'something sour'], ['COCONUT', 'something from a palm tree'],
  ['MARSHMALLOW', 'something for a campfire'], ['WAFFLE', 'a breakfast food'], ['SUSHI', 'a dinner food'], ['POPSICLE', 'a cold treat'], ['BURRITO', 'a food you hold'],
  // holidays and seasons
  ['PUMPKIN', 'something in the fall'], ['CHRISTMAS TREE', 'something in December'], ['EASTER EGG', 'something you hunt for'], ['SNOWBALL', 'something in winter'], ['PRESENT', 'something you unwrap'],
  ['COSTUME', 'something you wear'], ['TOOTH FAIRY', 'someone who visits at night'],
  // Miami and trips
  ['CRUISE SHIP', 'something on the water'], ['PALM TREE', 'something at the beach'], ['ALLIGATOR', 'a Florida animal'], ['JET SKI', 'something on the water'], ['SUITCASE', 'something for a trip'],
  ['HOTEL', 'a place for a trip'], ['LIMOUSINE', 'something you ride in'], ['HELICOPTER', 'something that flies'], ['SUBMARINE', 'something under the water'], ['HOT AIR BALLOON', 'something that flies'],
  ['MONSTER TRUCK', 'something with big wheels'], ['ATV', 'something you ride'], ['TUNNEL', 'something you drive through'],
  // Bernard's world
  ['SQUEAKY TOY', 'something a dog loves'], ['LEASH', 'something for a walk'], ['DOG BED', 'something for a nap'], ['BELLY RUB', 'something a dog loves'], ['BATH TIME', 'something a dog hates'],
  ['FETCH', 'a game'], ['VACUUM CLEANER', 'something a dog hates'], ['DOORBELL', 'something that makes a dog bark']
];
function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// a fixed, mixed-up order of all the items, so the topics take turns. It is the same on the TV and on the phone.
const ORDER = (() => { const a = Array.from({ length: ITEMS.length }, (_, i) => i), R = rng(20261211); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } a.splice(a.indexOf(0), 1); a.unshift(0); return a; })(); // Case 1 is always CORN
const MAX_CASE = 999;
// case number -> the secret item and the imposter's hint
function caseOf(no) {
  no = Math.max(1, Math.min(MAX_CASE, no | 0)); const k = (no - 1) % ITEMS.length, it = ITEMS[ORDER[k]];
  return { no, item: it[0], hint: it[1] };
}
// which of the cards in this case is the imposter's (0 = the first card printed)
function imposterSlot(no, players) { return Math.floor(rng(no * 7919 + players * 104729 + 17)() * players); }
window.MYSTERY = { ITEMS, MAX_CASE, caseOf, imposterSlot, rng };
})();
