# Bernard's Arcade

TV arcade starring **Bernard**, a long-haired German Shepherd.

- **BernardMan** — a maze chase for the kids (`bernardman.js`). Bernard runs a hedge maze gobbling up ballies while rabbits and squirrels pop out of the burrow and pester him. Grab a bone and for a few seconds they are scared and Bernard chases them. Clear every ballie to move to the next yard; every level is a new maze (back yard, dog park, beach, snow day). PUPPY mode is easier: more hearts and slower critters. D-pad or arrows, swipe, or the on-screen arrows
- **Bernard's Mystery** — find the imposter, for about 6 players. The secret cards are shown on a phone: scan the QR code on the TV (it opens `/cards` already set to the right case and players), or open `/cards` by hand and pick them, then pass the phone around. The QR code is drawn by `qr.js` (qrcode-generator, MIT licence). Each player taps SHOW MY CARD, reads it, and taps NEXT. Most cards say INNOCENT and show the secret item; one says IMPOSTER and shows only a hint. On the TV Bernard is the host: give one-word clues while the clock runs, then everyone points on three and the TV reveals which player was the imposter (Player 1 is whoever saw the phone first). If the imposter is caught they get one guess at the item. The TV only shows the item at the end. The items and hints are in `mystery-data.js`; `mystery-print.html` still prints paper cards if you want them
- **Bernard's Bingo** — classic number bingo (B-I-N-G-O, 1 to 75) with printed cards. Open `bingo-print.html` (or choose PRINT THE CARDS in the game) and print a card for each player; every card has a number. On the TV Bernard is the caller and a male voice calls each number out loud and ends every call with "Woof!": B for the next call (or turn on auto-call), and when someone shouts BINGO press A and enter their card number to check it. The voice clips are in `voice/bingo/`. The print page can also print call cards to cut out, for playing without a screen
- **Bernard in the Park** — Bernard explores a big park and does jobs for his friends, farm-game style. Nick, Giulia, Tita and Mama Duck each want something built (a stick fort, a flower crown, a fruit bowl, a nest…). The JOBS list shows what each needs: collect the pieces into his bag, take them to that friend, and it gets put together for big points. Bernard builds things himself too: a doghouse, a flower garden, a duck dock and a toy box, three steps each. Stand on a building site with the pieces and he gets to work. There is no clock: play as long as you like, and pick "Go home" on the pause menu to see the score. Run in any direction, B jump, hold Y to sprint, A bark (barking at an apple tree shakes the apples down). Sprinting makes him thirsty: drink at the pond, the fountain or a dog bowl
- **Bernard's Keep-Away** — monkey in the middle for 1 or 2 players, three rounds, kids against Bernard on the scoreboard. **Team Kids**: controller 1 = Nick, controller 2 = Giulia (with one pad the computer plays Giulia); B pass, A lob, Y fake, X dash. **Be Bernard**: controller 1 is the dog; B pounce, A bark, X zoomies. Power-ups, a star ring to throw through, a sprinkler and a squirrel keep it lively
- **Flappy Bernard** — flap through the brick gaps
- **Lane Hoppers with Bernard** — Nick or Giulia hop the streets, yards and creeks; Bernard ferries the water. Grab the bike for double hops.
- **Flying with Bernard** — biplane or firefighter jet
- **Bernard Says** — Simon on an SNES pad: he lights up buttons, you press them back

Every game has its own chiptune soundtrack (mute with the Sound button).

Same link on a phone, a laptop, or the TV. On a phone: tap a cabinet, tap to flap, and use the on-screen stick to fly. On the Onn 4K Pro, plug in a USB SNES pad.

## Play locally

Serve the folder (the art paths start with `/`, so opening `index.html` straight from disk shows no pictures):

```
npx serve .
```

## Cloudflare: use Pages, not Workers

This is a static site (HTML + CSS + JS + images). **Connect the repo to Cloudflare Pages.**

| | Pages | Workers |
| --- | --- | --- |
| This game | **Yes — use this** | Overkill |
| Build command | *(leave empty)* | not needed |
| Output directory | `/` | — |
| Root | repository root | — |

Cloudflare’s newer “start with Workers” path is for apps with a server. Bernard’s Arcade has no backend, so Pages is the right box.

### Pages setup

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Select `lb3253/bernards-arcade`
3. Framework preset: **None**
4. Build command: empty
5. Output directory: `/`  (or leave default)
6. Deploy

Your SNES pad on the Onn 4K Pro talks to the browser’s Gamepad API — no extra Cloudflare setting.

## Controls

| SNES | Menu | Game | Pause menu |
| --- | --- | --- | --- |
| D-pad | Choose | Move / hop / flap | Choose |
| B or A | Play | Flap / shoot / throw / ride | Confirm |
| Start | — | Pause | Resume |
| Select | Back | Pause | Quit to arcade |

In Bernard Says the d-pad and A, B, X, Y are the game. On a keyboard use the arrows and the A, B, X, Y keys.

## Road Trip routes

- **Little Elm, Texas**: backroads, the lake bridge, then Dallas at sunset, with a tunnel under downtown.
- **Miami, Florida**: out of the airport into downtown Miami, down through the port tunnel, over the MacArthur Causeway, and onto Ocean Drive in South Beach at night. Keep right at the ATV rentals there and the family rides a four-wheeler down the sand, then swaps back into the truck.
- **Story: The School Run**: pick up Nick and Giulia, then Slush Rush or Hoops at Tinman Social. Keep right at the airport exit and the family flies to Miami; the plane lands there and the trip carries on down the Miami road.

## Road Trip radio

The songs in `public/music/` are the radio stations in Bernard's Road Trip, plus the built-in chiptune and "Radio Off". The radio is off each time the game opens: L / R on the SNES pad (or Q / E on a keyboard, or "Radio" on the title menu) turns it on at the last station, and L / R then change station. To add a song, drop the `.mp3` in `public/music/` with a lowercase, no-spaces name and add a line to `STATIONS` in `index.html` and `arcade.html`.
