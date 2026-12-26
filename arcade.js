
(() => {
"use strict";

const PHOTO_BERNARD="var(--ph-bernard)";
["/art/bernard-pilot-portrait.jpg","/art/bernard-jet-portrait.jpg","/art/card-air-jet.jpg"].forEach(s=>{const i=new Image(); i.src=s;});
const PHOTO_TITA="var(--ph-tita)";
const cv = document.getElementById("cv");
const ctx = cv.getContext("2d");
const W = cv.width, H = cv.height;

const SPR={};
function loadSpr(name,src){
  const im=new Image();
  im.src=src;
  SPR[name]=im;
  return im;
}
loadSpr("fly","/art/spr-bernard-fly.png");
loadSpr("biplane","/art/spr-biplane.png");
loadSpr("jet","/art/spr-jet.png");
loadSpr("bird","/art/spr-bird.png");
loadSpr("enemy","/art/spr-enemy.png");
loadSpr("balloon","/art/spr-balloon.png");
loadSpr("storm","/art/spr-storm.png");
loadSpr("skyAir","/art/sky-air.jpg");
loadSpr("saucer","/art/spr-saucer.png");
loadSpr("drone","/art/spr-drone.png");
loadSpr("diver","/art/spr-diver.png");
loadSpr("mothership","/art/spr-mothership.png");
loadSpr("disc","/art/spr-disc.png");
loadSpr("scout","/art/spr-scout.png");
loadSpr("missile","/art/spr-missile.png");
loadSpr("plasma","/art/spr-plasma.png");
loadSpr("boom","/art/spr-boom.png");
loadSpr("shot","/art/spr-shot.png");
loadSpr("muzzle","/art/spr-muzzle.png");
loadSpr("hills","/art/spr-hills.png");
loadSpr("jeep","/art/spr-jeep.png");
loadSpr("traffic","/art/spr-traffic.png");
loadSpr("traffic2","/art/spr-traffic2.png");
loadSpr("jrock","/art/spr-jrock.png");
loadSpr("jfuel","/art/spr-jfuel.png");
loadSpr("mud","/art/spr-mud.png");
loadSpr("jtrail","/art/spr-jtrail.png");
loadSpr("jpalm","/art/spr-jpalm.png");
loadSpr("jramp","/art/spr-jramp.png");
loadSpr("jstop","/art/spr-jstop.png");
loadSpr("jscrub","/art/spr-jscrub.png");
loadSpr("skyJeep","/art/sky-jeep.jpg");
loadSpr("hopNic","/art/spr-hop-nic.png");
loadSpr("hopGiulia","/art/spr-hop-giulia.png");
loadSpr("hopBernard","/art/spr-hop-bernard.png");
loadSpr("hopSwim","/art/spr-hop-swim.png");
loadSpr("hopNicHop","/art/spr-hop-nic-hop.png");
loadSpr("hopGiuliaHop","/art/spr-hop-giulia-hop.png");
loadSpr("hopGrassTop","/art/spr-hop-grass-top.png");
loadSpr("hopGrassTop2","/art/spr-hop-grass-top2.png");
loadSpr("hopRoadTop","/art/spr-hop-road-top.png");
loadSpr("hopWaterTop","/art/spr-hop-water-top.png");
loadSpr("hopCarRed","/art/spr-hop-car-red.png");
loadSpr("hopCarYel","/art/spr-hop-car-yel.png");
loadSpr("hopCarBlu","/art/spr-hop-car-blu.png");
loadSpr("hopCarGrn","/art/spr-hop-car-grn.png");
loadSpr("hopTrain","/art/spr-hop-train.png");
loadSpr("hopTracks","/art/spr-hop-tracks.png");
loadSpr("hopSignal","/art/spr-hop-signal.png");
loadSpr("hopPad","/art/spr-hop-pad.png");
loadSpr("hopRing","/art/spr-hop-ring.png");
loadSpr("hopDuck","/art/spr-hop-duck.png");
loadSpr("hopTube","/art/spr-hop-tube.png");
loadSpr("hopSprinkler","/art/spr-hop-sprinkler.png");
loadSpr("hopTree","/art/spr-hop-tree.png");
loadSpr("hopBall","/art/spr-hop-ball.png");
loadSpr("hopBone","/art/spr-hop-bone.png");
["hopBall","hopBernard","hopNic","hopGiulia","hopTree"].forEach(n=>{ SPR[n].addEventListener("load",()=>{ try{ bakeBallSprites(); if(typeof makeBalliesPoster==="function") makeBalliesPoster(); if(typeof makeMemoPoster==="function") makeMemoPoster(); if(typeof makeCupsPoster==="function") makeCupsPoster(); }catch(e){} }); });
["fly","biplane","jet","balloon","storm","skyAir","saucer","drone","diver","mothership","disc","scout","missile","plasma","boom","shot","muzzle","hills","jeep","skyJeep","jtrail","jpalm","jramp","jstop","jscrub"].forEach(n=>{ SPR[n].addEventListener("load",()=>{ try{ if(typeof bakeAirSky==="function") bakeAirSky(); if(typeof bakeFlapSky==="function") bakeFlapSky(); if(typeof bakeJeepSky==="function") bakeJeepSky(); }catch(e){} }); });
function sprReady(name){
  const im=SPR[name];
  return !!(im && im.complete && im.naturalWidth>0);
}
function drawSprC(name,x,y,w,h,rot,flip){
  if (!sprReady(name)) return false;
  const im=SPR[name];
  ctx.save();
  ctx.translate(x,y);
  if (rot) ctx.rotate(rot);
  if (flip) ctx.scale(-1,1);
  ctx.drawImage(im,-w/2,-h/2,w,h);
  ctx.restore();
  return true;
}
// the tennis-ball painting, re-tinted for the three ball kinds in Ballies
const BALL_SPR={};
function bakeBallSprites(){
  if (!sprReady("hopBall")) return;
  const tint={ red:"#e83a2c", gold:"#ffb300" };
  for (const k in KINDS){
    const c=document.createElement("canvas"); c.width=c.height=64;
    const g=c.getContext("2d");
    g.drawImage(SPR.hopBall,2,2,60,60);
    if (tint[k]){
      g.globalCompositeOperation="color"; g.fillStyle=tint[k]; g.fillRect(0,0,64,64);
      g.globalCompositeOperation="multiply"; g.globalAlpha=.35; g.fillStyle=tint[k]; g.fillRect(0,0,64,64);
      g.globalAlpha=1; g.globalCompositeOperation="destination-in"; g.drawImage(SPR.hopBall,2,2,60,60);
    }
    BALL_SPR[k]=c;
  }
}
function drawBallSpr(c,kind,x,y,r,rot){
  const im=BALL_SPR[kind]; if (!im) return false;
  c.save(); c.translate(x,y); if (rot) c.rotate(rot);
  c.drawImage(im,-r,-r,r*2,r*2); c.restore();
  return true;
}
function drawTree(t){
  if (!sprReady("hopTree")) return;
  const im=SPR.hopTree, h=140*t.s, w=h*(im.naturalWidth/im.naturalHeight);
  softShadow(ctx,t.x+10,t.y-2,w*.28,10,.3);
  ctx.drawImage(im,t.x-w/2,t.y-h,w,h);
}
function drawDrop(x,y,rw,rh){
  ctx.fillStyle="rgba(16,28,18,.3)";
  ctx.beginPath(); ctx.ellipse(x, y, rw, rh, 0, 0, Math.PI*2); ctx.fill();
}
function aHit(px,py,rx,ry){
  if (!A) return false;
  const s=A.ship;
  const R=A_PLANE==="jet"?{rx:86,ry:28}:{rx:80,ry:30};
  rx=rx||R.rx; ry=ry||R.ry;
  const dx=px-s.x, dy=py-s.y;
  const c=Math.cos(-s.tilt), si=Math.sin(-s.tilt);
  const lx=dx*c-dy*si, ly=dx*si+dy*c;
  const nx=lx/rx, ny=ly/ry;
  return nx*nx+ny*ny<1;
}


// ---------------------------------------------------------------- layout
const CAP_TOP = 150, WALL_BOTTOM = 196;
const FENCE_W = 26;
const FIELD = { x0: FENCE_W+8, y0: WALL_BOTTOM+10, x1: W-FENCE_W-8, y1: H-16 };
const ROOF  = { x:0, y:560, w:210, h:H-560 };
const DOOR  = { x:224, y:596 }, DOOR_R = 160;

const PIT = { x:656, y:436, r:34 };
const CHAIRS = [];
for (let i=0;i<6;i++){
  const a = -Math.PI/2 + i*(Math.PI*2/6) + .25;
  CHAIRS.push({ x:PIT.x+Math.cos(a)*176, y:PIT.y+Math.sin(a)*138, r:26, a:a+Math.PI/2 });
}
const TREES = [ {x:250,y:266,s:1.1}, {x:640,y:258,s:1.25} ];
const OBSTACLES = [
  { type:"circle", x:PIT.x, y:PIT.y, r:PIT.r },
  ...TREES.map(t=>({type:"circle",x:t.x,y:t.y-8,r:13})),
  ...CHAIRS.map(c=>({type:"circle",x:c.x,y:c.y,r:c.r})),
  { type:"rect", x:ROOF.x, y:ROOF.y, w:ROOF.w, h:ROOF.h }
];
const POOPS = [
  {x:322,y:330},{x:498,y:566},{x:786,y:552},
  {x:246,y:492},{x:596,y:262},{x:840,y:372}
].map(q=>({...q,r:15,cool:0,seed:q.x*.7+q.y*.3}));

// ---------------------------------------------------------------- tuning
const PLAYER_SPEED = 210, NPC_SPEED = 170, LAURA_SPEED = 150;
const CHARGE_TIME = 1.15, SWEET = .74, SWEET_W = .11, OK_W = .24;
const SAFE_DIST = 118;
const CARRY_MAX = 3;
/* ===== TUNING DIALS =========================================
   Change these numbers if a game feels too easy or too hard.
     ROUND_TIME  seconds per round
     WIN_SCORE   points needed to beat Bernard  (Ballies)
     STEAL_LIMIT balls he can take before the round ends
   Tita Scolder's dials are further down: T_TIME / T_WIN / T_STRIKES
   ============================================================ */
const ROUND_TIME = 90;
const WIN_SCORE = 450;
const STEAL_LIMIT = 8;
const MAX_LOOSE = 6, SPAWN_EVERY = 2.1;
const BONE_EVERY = 20, BONE_LIFE = 12, CHEW_TIME = 4.5;   // a bone keeps Bernard busy
const LONG_THROW = 330, LONG_BONUS = 15;                   // per ball, thrown from far out
const LAST_CALL = 15;                                      // final seconds bank double
const THROW_BTN = { x:W-94, y:H-98, r:56 };

const KINDS = {
  red:   { value:10, light:"#ff8a72", dark:"#c4211a", rim:"#ff5a45", label:"RED" },
  green: { value:30, light:"#e2ff7d", dark:"#79b70d", rim:"#b6f23a", label:"GREEN" },
  gold:  { value:75, light:"#fff3b8", dark:"#d99406", rim:"#ffcf3a", label:"GOLD" }
};
function rollKind(){
  const r = Math.random();
  return r < .07 ? "gold" : r < .45 ? "green" : "red";
}

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const rand=(a,b)=>a+Math.random()*(b-a);

function pushOut(a){
  for (const o of OBSTACLES){
    if (o.type==="circle"){
      const dx=a.x-o.x, dy=a.y-o.y, d=Math.hypot(dx,dy), min=o.r+a.r;
      if (d<min && d>.001){ a.x=o.x+dx/d*min; a.y=o.y+dy/d*min; }
    } else {
      const cx=clamp(a.x,o.x,o.x+o.w), cy=clamp(a.y,o.y,o.y+o.h);
      let dx=a.x-cx, dy=a.y-cy, d=Math.hypot(dx,dy);
      if (d<a.r){ if(d<.001){dx=1;dy=-1;d=Math.SQRT2;} a.x=cx+dx/d*a.r; a.y=cy+dy/d*a.r; }
    }
  }
}
function clearSpot(x,y,pad){
  for (let i=0;i<30;i++){
    let ok=true;
    for (const o of OBSTACLES){
      if (o.type==="circle"){
        const d=Math.hypot(x-o.x,y-o.y);
        if (d<o.r+pad){ const s=(o.r+pad)/Math.max(d,.01); x=o.x+(x-o.x)*s; y=o.y+(y-o.y)*s; ok=false; }
      } else if (x>o.x-pad&&x<o.x+o.w+pad&&y>o.y-pad&&y<o.y+o.h+pad){ x=o.x+o.w+pad; ok=false; }
    }
    x=clamp(x,FIELD.x0+pad,FIELD.x1-pad);
    y=clamp(y,FIELD.y0+pad,FIELD.y1-pad);
    if (ok) break;
  }
  return {x,y};
}

// ---------------------------------------------------------------- art helpers
function orb(c,x,y,r,light,dark,gloss){
  const g=c.createRadialGradient(x-r*.36,y-r*.42,r*.08,x,y,r*1.05);
  g.addColorStop(0,light); g.addColorStop(1,dark);
  c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill();
  if (gloss!==false){
    c.fillStyle="rgba(255,255,255,.6)";
    c.beginPath(); c.ellipse(x-r*.33,y-r*.44,r*.27,r*.17,-.6,0,Math.PI*2); c.fill();
  }
}
function blob(c,x,y,rx,ry,rot,light,dark){
  const g=c.createLinearGradient(x-rx,y-ry,x+rx*.4,y+ry);
  g.addColorStop(0,light); g.addColorStop(1,dark);
  c.fillStyle=g; c.beginPath(); c.ellipse(x,y,rx,ry,rot,0,Math.PI*2); c.fill();
}
function limb(c,x1,y1,x2,y2,w,light,dark){
  const g=c.createLinearGradient(x1,y1,x2,y2);
  g.addColorStop(0,light); g.addColorStop(1,dark);
  c.strokeStyle=g; c.lineWidth=w; c.lineCap="round";
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
}
function softShadow(c,x,y,rx,ry,a){
  const g=c.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));
  g.addColorStop(0,"rgba(18,42,16,"+a+")"); g.addColorStop(1,"rgba(18,42,16,0)");
  c.save(); c.translate(x,y); c.scale(1,ry/Math.max(rx,ry)); c.translate(-x,-y);
  c.fillStyle=g; c.beginPath(); c.arc(x,y,Math.max(rx,ry),0,Math.PI*2); c.fill();
  c.restore();
}
function goldPanel(c,x,y,w,h,r){
  r=r||14;
  const gb=c.createLinearGradient(0,y,0,y+h);
  gb.addColorStop(0,"#ffe294"); gb.addColorStop(.45,"#dfa332"); gb.addColorStop(1,"#8f5510");
  c.fillStyle=gb; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill();
  const gi=c.createLinearGradient(0,y+5,0,y+h-5);
  gi.addColorStop(0,"#3d2a17"); gi.addColorStop(1,"#241609");
  c.fillStyle=gi; c.beginPath(); c.roundRect(x+5,y+5,w-10,h-10,Math.max(r-5,3)); c.fill();
  c.fillStyle="rgba(255,255,255,.10)";
  c.beginPath(); c.roundRect(x+5,y+5,w-10,(h-10)*.42,Math.max(r-5,3)); c.fill();
}
function chunky(c,txt,x,y,size,fill,stroke,weight){
  c.font=(weight||700)+" "+size+"px Fredoka, ui-rounded, system-ui, sans-serif";
  c.lineJoin="round"; c.miterLimit=2;
  c.lineWidth=Math.max(3,size*.22); c.strokeStyle=stroke;
  c.strokeText(txt,x,y);
  c.fillStyle=fill; c.fillText(txt,x,y);
}

// ---------------------------------------------------------------- audio
let audioOn=true, glare=true, ac=null;
const ARCADE_FLASH = {flap:false, hop:false, air:false, ballies:false, memo:false, cups:false, catch:false, bba:false, brt:false, keep:false};
function ensureAC(){ if (!ac){ try{ ac=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if (ac && ac.state==="suspended") ac.resume(); return ac; }
function beep(f,dur,type,vol,when){
  if (!audioOn) return;
  try{
    ensureAC(); if (!ac) return;
    const t0=when||ac.currentTime;
    const o=ac.createOscillator(), g=ac.createGain();
    o.type=type||"sine"; o.frequency.setValueAtTime(f,t0);
    g.gain.setValueAtTime(vol||.06,t0);
    g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
    o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0+dur);
  }catch(e){}
}
const sfx={
  pick:  k=>beep(k==="gold"?880:k==="green"?660:520,.1,"triangle",.05),
  throw: ()=>beep(300,.16,"triangle",.05),
  bank:  n=>{ for(let i=0;i<n;i++) setTimeout(()=>beep(520+i*160,.13,"square",.045),i*95); },
  perfect:()=>{beep(760,.1,"square",.05);setTimeout(()=>beep(1140,.18,"square",.05),95);},
  bark:  ()=>{beep(150,.12,"sawtooth",.06);setTimeout(()=>beep(108,.18,"sawtooth",.055),95);},
  squish:()=>beep(85,.24,"sawtooth",.05),
  broom: ()=>{beep(440,.1,"square",.05);setTimeout(()=>beep(290,.16,"square",.05),90);},
  over:  ()=>{beep(320,.2,"sawtooth",.05);setTimeout(()=>beep(200,.36,"sawtooth",.05),190);},
  flap:  ()=>beep(430,.07,"triangle",.045),
  paddle:()=>beep(240,.09,"sine",.05),
  shot:  ()=>beep(980,.05,"square",.035),
  yelp:  ()=>{beep(880,.08,"sawtooth",.06);setTimeout(()=>beep(1240,.14,"sawtooth",.05),70);},
  yowl:  ()=>{[620,760,540,700].forEach((f,i)=>setTimeout(()=>beep(f,.11,"sawtooth",.05),i*90));},
  thunder:()=>{beep(70,.28,"sawtooth",.07);setTimeout(()=>beep(52,.4,"sawtooth",.06),120);},
  splash:()=>{beep(180,.16,"sawtooth",.05);setTimeout(()=>beep(120,.22,"sine",.045),80);},
  gate:  ()=>{beep(700,.07,"square",.04);setTimeout(()=>beep(940,.09,"square",.04),70);},
  carBlip:()=>{ beep(740,.045,"square",.035); setTimeout(()=>beep(980,.05,"square",.03),40); },
  carGo:()=>{ beep(160,.1,"square",.07); setTimeout(()=>beep(240,.12,"sawtooth",.055),70); setTimeout(()=>beep(420,.16,"square",.045),150); },
  win:   ()=>{ [523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>beep(f,.26,"square",.05),i*120)); }
};

// ---------------------------------------------------------------- soundtrack
// A tiny chiptune sequencer. Each tune is a few 16-step patterns written as
// MIDI note numbers (0 = rest). Nothing is downloaded: the TV plays it from
// the same AudioContext the sound effects use, and the Sound button mutes it.
const MUSIC = { name:null, gain:null, timer:null, nextT:0, step:0, bar:0, vol:.5 };
const MUSIC_VOL = 0.32;
const mNote = n => 440*Math.pow(2,(n-69)/12);
const TUNES = {
  // sunny back-yard bounce: major key, brushed hats, walking bass
  ballies: { bpm:126, swing:.12,
    bass:  [[45,0,45,0,52,0,45,0, 50,0,50,0,57,0,50,0],
            [47,0,47,0,54,0,47,0, 52,0,52,0,59,0,52,0]],
    lead:  [[69,0,72,0,76,0,72,0, 74,0,72,0,69,0,0,0],
            [71,0,74,0,78,0,74,0, 76,0,74,0,71,0,69,0],
            [69,0,72,0,76,0,79,0, 81,0,79,0,76,0,72,0],
            [74,0,76,0,74,0,71,0, 69,0,0,0,0,0,0,0]],
    arp:   [[57,60,64,60,57,60,64,60, 62,65,69,65,62,65,69,65]],
    drums: ["k.h.s.h.k.h.s.hh","k.h.s.h.k.k.s.h."],
    leadType:"square", bassType:"triangle", arpType:"triangle"
  },
  // sky-high flapping: light and quick
  flap: { bpm:140, swing:0,
    bass:  [[48,0,48,48,0,48,0,48, 43,0,43,43,0,43,0,43],
            [53,0,53,53,0,53,0,53, 55,0,55,55,0,55,0,55]],
    lead:  [[72,0,76,0,79,0,76,0, 74,0,0,0,71,0,0,0],
            [72,0,76,0,79,0,84,0, 83,0,79,0,76,0,0,0],
            [77,0,81,0,84,0,81,0, 79,0,76,0,72,0,0,0],
            [74,0,77,0,74,0,71,0, 72,0,0,0,0,0,0,0]],
    arp:   [[60,64,67,64,60,64,67,64, 55,59,62,59,55,59,62,59],
            [53,57,60,57,53,57,60,57, 55,59,62,59,55,59,62,59]],
    drums: ["k.hhs.h.k.hhs.h.","k.hhs.h.k.k.s.ss"],
    leadType:"square", bassType:"square", arpType:"triangle"
  },
  // park lanes: cheeky hop-along groove
  hop: { bpm:118, swing:.2,
    bass:  [[41,0,41,0,48,0,41,0, 46,0,46,0,53,0,46,0],
            [43,0,43,0,50,0,43,0, 48,0,48,0,55,0,48,0]],
    lead:  [[65,0,0,68,0,70,0,0, 72,0,70,0,68,0,65,0],
            [65,0,0,68,0,70,0,0, 75,0,72,0,70,0,0,0],
            [70,0,0,72,0,75,0,0, 77,0,75,0,72,0,70,0],
            [67,0,0,70,0,67,0,0, 65,0,0,0,0,0,0,0]],
    arp:   [[53,56,60,56,53,56,60,56, 58,62,65,62,58,62,65,62]],
    drums: ["k..hs..hk.k.s..h","k..hs..hk.k.s.ss"],
    leadType:"triangle", bassType:"square", arpType:"square"
  },
  // Bernard Says: a patient little music-box loop
  memo: { bpm:96, swing:0,
    bass:  [[45,0,0,0,52,0,0,0, 50,0,0,0,57,0,0,0],[47,0,0,0,54,0,0,0, 43,0,0,0,50,0,0,0]],
    lead:  [[0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0],[76,0,0,0,74,0,0,0, 72,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0],[71,0,0,0,72,0,0,0, 74,0,0,0,0,0,0,0]],
    arp:   [[69,72,76,72,69,72,76,72, 74,77,81,77,74,77,81,77],[71,74,78,74,71,74,78,74, 67,71,74,71,67,71,74,71]],
    drums: ["....h.......h...","....h.......h.h."],
    leadType:"triangle", bassType:"triangle", arpType:"sine"
  },
  catch: { bpm:132, swing:.08,
    bass:  [[48,0,48,0,55,0,48,0, 53,0,53,0,60,0,53,0],
            [50,0,50,0,57,0,50,0, 55,0,55,0,62,0,55,0]],
    lead:  [[72,0,76,0,79,0,76,0, 74,0,72,0,69,0,0,0],
            [74,0,77,0,81,0,77,0, 76,0,74,0,72,0,0,0]],
    arp:   [[60,64,67,64,60,64,67,64, 65,69,72,69,65,69,72,69]],
    drums: ["k.h.s.h.k.h.s.hh","k.h.s.h.k.k.s.h."],
    leadType:"square", bassType:"triangle", arpType:"triangle"
  },
  // dogfight over the mothership: driving minor key
  air: { bpm:150, swing:0,
    bass:  [[45,45,0,45,45,0,45,0, 45,45,0,45,45,0,43,0],
            [41,41,0,41,41,0,41,0, 43,43,0,43,43,0,47,0]],
    lead:  [[69,0,0,72,0,0,76,0, 74,0,72,0,69,0,0,0],
            [69,0,0,72,0,0,76,0, 81,0,79,0,76,0,72,0],
            [77,0,0,76,0,0,74,0, 72,0,71,0,72,0,0,0],
            [74,0,76,0,77,0,76,0, 74,0,72,0,71,0,0,0]],
    arp:   [[57,60,64,60,57,60,64,60, 57,60,64,60,55,59,62,59],
            [53,57,60,57,53,57,60,57, 55,59,62,59,59,62,65,62]],
    drums: ["k.hhs.hhk.hhs.hh","k.hhs.hhk.k.s.ss"],
    leadType:"sawtooth", bassType:"square", arpType:"square"
  }
};
let mNoise=null;
function mNoiseBuf(){
  if (mNoise) return mNoise;
  const len=ac.sampleRate*.25, buf=ac.createBuffer(1,len,ac.sampleRate), d=buf.getChannelData(0);
  for (let i=0;i<len;i++) d[i]=Math.random()*2-1;
  return (mNoise=buf);
}
function mTone(freq,t,dur,type,vol,slide){
  const o=ac.createOscillator(), g=ac.createGain();
  o.type=type; o.frequency.setValueAtTime(freq,t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  g.gain.setValueAtTime(.0001,t);
  g.gain.linearRampToValueAtTime(vol,t+.012);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g); g.connect(MUSIC.gain);
  o.start(t); o.stop(t+dur+.02);
}
function mDrum(ch,t){
  if (ch==="k"){ mTone(150,t,.16,"sine",.9,42); return; }
  const src=ac.createBufferSource(), g=ac.createGain(), f=ac.createBiquadFilter();
  src.buffer=mNoiseBuf();
  f.type= ch==="h" ? "highpass" : "bandpass";
  f.frequency.value= ch==="h" ? 7000 : 1800;
  const dur= ch==="h" ? .04 : .13, vol= ch==="h" ? .18 : .45;
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.connect(f); f.connect(g); g.connect(MUSIC.gain);
  src.start(t); src.stop(t+dur+.01);
}
function mSchedule(){
  const tune=TUNES[MUSIC.name]; if (!tune) return;
  const stepDur=60/tune.bpm/4;
  while (MUSIC.nextT < ac.currentTime+.14){
    const s=MUSIC.step, bar=MUSIC.bar;
    const t=MUSIC.nextT + ((s&1) ? stepDur*tune.swing : 0);
    const bass=tune.bass[bar%tune.bass.length][s];
    const lead=tune.lead[bar%tune.lead.length][s];
    const arp =tune.arp[bar%tune.arp.length][s];
    const dr  =tune.drums[bar%tune.drums.length][s];
    if (bass) mTone(mNote(bass),t,stepDur*1.6,tune.bassType,.30);
    if (lead) mTone(mNote(lead),t,stepDur*2.2,tune.leadType,.16);
    if (arp)  mTone(mNote(arp),t,stepDur*.9,tune.arpType,.07);
    if (dr && dr!==".") for (const ch of dr) mDrum(ch,t);
    MUSIC.nextT+=stepDur;
    MUSIC.step=(s+1)&15;
    if (!MUSIC.step) MUSIC.bar++;
  }
}
function musicPlay(name){
  if (!audioOn || !TUNES[name]) return;
  if (MUSIC.name===name) return;
  musicStop(true);
  try{
    if (!ac) ac=new (window.AudioContext||window.webkitAudioContext)();
    if (ac.state==="suspended") ac.resume();
    MUSIC.gain=ac.createGain();
    MUSIC.gain.gain.setValueAtTime(.0001,ac.currentTime);
    MUSIC.gain.gain.exponentialRampToValueAtTime(MUSIC_VOL,ac.currentTime+.5);
    MUSIC.gain.connect(ac.destination);
    MUSIC.name=name; MUSIC.step=0; MUSIC.bar=0; MUSIC.nextT=ac.currentTime+.05; MUSIC.ducked=false;
    mSchedule();
    MUSIC.timer=setInterval(mSchedule,50);
  }catch(e){ MUSIC.name=null; }
}
function musicStop(quick){
  if (MUSIC.timer){ clearInterval(MUSIC.timer); MUSIC.timer=null; }
  const g=MUSIC.gain; MUSIC.gain=null; MUSIC.name=null;
  if (g && ac){
    try{
      const t=ac.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(Math.max(g.gain.value,.0001),t);
      g.gain.exponentialRampToValueAtTime(.0001,t+(quick?.15:.6));
      setTimeout(()=>{ try{ g.disconnect(); }catch(e){} }, quick?200:700);
    }catch(e){}
  }
}
// pause turns the music down instead of off, so it picks back up where it was
function musicDuck(on){
  if (!MUSIC.gain || !ac || MUSIC.ducked===on) return;
  MUSIC.ducked=on;
  try{
    const t=ac.currentTime;
    MUSIC.gain.gain.cancelScheduledValues(t);
    MUSIC.gain.gain.setValueAtTime(Math.max(MUSIC.gain.gain.value,.0001),t);
    MUSIC.gain.gain.exponentialRampToValueAtTime(on?MUSIC_VOL*.18:MUSIC_VOL,t+.25);
  }catch(e){}
}
// called every frame: whichever game is running picks the tune
function musicTick(){
  const want = (audioOn && gameRunning()) ? MODE : null;
  if (!want || !TUNES[want]){ if (MUSIC.name) musicStop(false); return; }
  if (MUSIC.name!==want) musicPlay(want);
  musicDuck(!!PAUSED);
}

// ---------------------------------------------------------------- state
let G=null;
function newGame(best){
  return {
    combo:{n:0,t:0,mult:1,pop:0},
    running:true, t:0, timeLeft:ROUND_TIME, score:0, best:best||0,
    stolen:0, banked:0, bestVolley:0, won:false, winFx:0,
    shake:0, flash:0, flashCol:"224,58,47", toasts:[], particles:[], sparks:[], confetti:[],
    balls:[], carry:[], spawnT:1.0,
    bone:null, boneT:BONE_EVERY*.6, chewAt:null, longThrows:0,
    player:{x:430,y:604,r:16,face:-Math.PI/2,step:0,slow:0,shooCool:0},
    npc:{x:330,y:250,hx:330,hy:250,r:16,step:0,face:Math.PI/2,wave:0,windup:0},
    dog:{x:250,y:410,r:22,face:0,phase:0,wag:0,delay:1.2,bark:null,carryT:0,hasBall:null,chew:0},
    laura:{x:DOOR.x,y:DOOR.y,r:17,mode:"inside",warn:0,patience:0,step:0,sweep:0,bark:null,nap:6},
    charging:false, power:0, nagCool:0, pulse:0
  };
}
const dogSpeed=()=>Math.min(120+G.banked*4+G.stolen*5,196);
const carryValue=()=>G.carry.reduce((s,k)=>s+KINDS[k].value,0);

// ---------------------------------------------------------------- input
const keys=new Set();
let pointer={down:false,x:0,y:0};

// ---------------------------------------------------------------- gamepad (SNES Bluetooth controller)
// Works with SNES-style Bluetooth pads, 8BitDo, and anything the browser
// exposes through the Gamepad API. Drives the menus as well as gameplay.
const GP = { idx:null, id:"", prev:{}, focus:0, lastScreen:"", navHold:0, lastBtn:"" };

const GP_ITEMS = {
  home:     ["pickCabin","pickBman","pickMystery","pickBingo","pickPark","pickKeep","pickFlap","pickHop","pickAir","pickMemo","pickCups","pickBrt"],
  memomenu: ["memoStartBtn","memoBack"],
  cupsmenu: ["cupsStartBtn","cupsBack"],
  catchmenu: ["catchStartBtn","catchBack"],
  menu:     ["startBtn","menuBack"],
  titamenu: ["titaStartBtn","titaBack"],
  flapmenu: ["flapStartBtn","flapBack"],
  paddlemenu: ["padGiulia","padNic","padStartBtn","padBack"],
  airmenu: ["airBiplane","airJet","airStartBtn","airBack"],
  hopmenu: ["hopGiulia","hopNic","hopStartBtn","hopBack"],
  airstory: ["storyNext"],
  pause: ["pauseResume","pauseSound","pauseQuit"],
  over:     ["againBtn","overHome"]
};
function gpScreen(){
  const on = id => document.getElementById(id).classList.contains("on");
  if (on("home"))     return "home";
  if (on("menu"))     return "menu";
  if (on("titamenu")) return "titamenu";
  if (on("flapmenu")) return "flapmenu";
  if (on("pause")) return "pause";
  if (on("paddlemenu")) return "paddlemenu";
  if (on("airmenu")) return "airmenu";
  if (on("hopmenu")) return "hopmenu";
  if (on("memomenu")) return "memomenu";
  if (on("cupsmenu")) return "cupsmenu";
  if (on("catchmenu")) return "catchmenu";
  if (on("airstory")) return "airstory";
  if (on("gameover")) return "over";
  return "play";
}
function gpClearFocus(){
  for (const e of document.querySelectorAll(".gp-focus")) e.classList.remove("gp-focus");
}
// Menu focus is shared by the gamepad and the keyboard, because plenty of
// TV boxes deliver a d-pad as arrow-key events rather than through the
// Gamepad API. Either input drives the same three calls below.
let UI_FOCUS=false;
function uiList(){ return GP_ITEMS[gpScreen()]||null; }
// whenever the screen changes, selection goes back to the first item —
// this has to happen for keyboard users too, not just when a pad is plugged in
function uiSync(){
  const scr=gpScreen();
  if (scr!==GP.lastScreen){
    GP.lastScreen=scr;
    GP.focus = (scr==="home") ? CAR.index : 0;
  }
}
function gpApplyFocus(){
  uiSync();
  gpClearFocus();
  const list=uiList();
  if (!list || !UI_FOCUS) return;
  GP.focus=clamp(GP.focus,0,list.length-1);
  const el=document.getElementById(list[GP.focus]);
  if (el) el.classList.add("gp-focus");
  updateStar();
  if (el && el.id==="airJet") setPlane("jet");
  else if (el && el.id==="airBiplane") setPlane("biplane");
  else if (el && el.id==="hopGiulia") setHopChar("giulia");
  else if (el && el.id==="hopNic") setHopChar("nic");
}
function uiNav(stepBy){
  if (gpScreen()==="home"){
    UI_FOCUS=true;
    carouselNudge(stepBy>0?1:-1);
    return;
  }
  uiSync();
  const list=uiList(); if (!list) return;
  const first=!UI_FOCUS;
  UI_FOCUS=true;
  if (!first && list.length>1) GP.focus=(GP.focus+stepBy+list.length)%list.length;
  gpApplyFocus();
  try{ beep(660,.05,"square",.03); }catch(e){}
}
function uiActivate(){
  if (gpScreen()==="home"){
    carouselLaunch();
    return;
  }
  uiSync();
  const list=uiList(); if (!list) return;
  UI_FOCUS=true;
  const id=list[GP.focus];
  const sc=gpScreen();
  if (sc==="airmenu"){
    if (id==="airBack"){ goHome(); return; }
    startAir();
    return;
  }
  if (sc==="hopmenu"){
    if (id==="hopBack"){ goHome(); return; }
    if (id==="hopGiulia") setHopChar("giulia");
    if (id==="hopNic") setHopChar("nic");
    startHop();
    return;
  }
  const el=document.getElementById(id);
  if (el) el.click();
  gpApplyFocus();
}
function uiBack(){ const sc=gpScreen(); if (sc==="pause") quitToArcade(); else if (sc!=="home") goHome(); }

// ---------------------------------------------------------------- lobby carousel
const CAR = {
  items:["pickCabin","pickBman","pickMystery","pickBingo","pickPark","pickKeep","pickFlap","pickHop","pickAir","pickMemo","pickCups","pickBrt"],
  flashKey:{pickCabin:"cabin", pickBman:"bman", pickMystery:"mystery", pickBingo:"bingo", pickPark:"park", pickKeep:"keep", pickFlap:"flap", pickHop:"hop", pickAir:"air", pickBallies:"ballies", pickMemo:"memo", pickCups:"cups", pickCatch:"catch", pickBba:"bba", pickBrt:"brt"},
  spill:{pickCabin:"rgba(255,150,60,.36)", pickBman:"rgba(95,211,95,.36)", pickMystery:"rgba(166,107,255,.36)", pickBingo:"rgba(255,210,63,.36)", pickPark:"rgba(95,211,95,.34)", pickKeep:"rgba(198,255,61,.30)", pickFlap:"rgba(58,184,255,.34)", pickHop:"rgba(139,226,74,.30)", pickAir:"rgba(255,77,109,.32)", pickBallies:"rgba(255,207,58,.30)", pickMemo:"rgba(166,107,255,.36)", pickCups:"rgba(255,165,58,.34)", pickCatch:"rgba(255,140,60,.34)", pickBba:"rgba(90,190,255,.34)", pickBrt:"rgba(255,210,63,.32)"},
  index:0, pos:0, vel:0, target:0, bounce:0,
  tiltX:0, tiltY:0, wantTiltX:0, wantTiltY:0,
  drag:null, lastIdx:-1, chaseT:0, ready:false
};
let menuHum=null;

function carouselN(){ return CAR.items.length; }
function carouselWrapD(i, pos){
  const n=carouselN();
  let d=i-pos;
  d -= n*Math.round(d/n);
  return d;
}
function carouselGo(i, silent){
  const n=carouselN();
  if (!n) return;
  let dest=i;
  // pick nearest wrapping target from current pos
  const cur=CAR.pos;
  let best=dest, bd=1e9;
  for (const k of [dest-n, dest, dest+n]){
    const dd=Math.abs(k-cur);
    if (dd<bd){ bd=dd; best=k; }
  }
  CAR.target=best;
  if (!silent) sfx.carBlip();
}
function carouselNudge(dir){
  CAR.target = Math.round(CAR.target) + dir;
  sfx.carBlip();
}
function carouselLaunch(){
  const id=CAR.items[CAR.index];
  if (!id) return;
  const which=CAR.flashKey[id];
  if (which) ARCADE_FLASH[which]=false;
  sfx.carGo();
  menuHumStop();
  if (id==="pickFlap") openFlap();
  else if (id==="pickHop") openHop();
  else if (id==="pickAir") openAir();
  else if (id==="pickBallies") openBallies();
  else if (id==="pickMemo") openMemo();
  else if (id==="pickCups") openCups();
  else if (id==="pickCatch") openCatch();
  else if (id==="pickBba") bbaOpen();
  else if (id==="pickBrt") brtOpen();
  else if (id==="pickKeep") kaOpen();
  else if (id==="pickPark") pkOpen();
  else if (id==="pickBingo") bgOpen();
  else if (id==="pickMystery") myOpen();
  else if (id==="pickBman") bmOpen();
  else if (id==="pickCabin") cbOpen();
}
function brtOpen(){
  if (!window.BRT || typeof window.BRT.start!=="function") return;
  hideAll();
  menuHumStop();
  try{ if (typeof musicStop==="function") musicStop(true); }catch(e){}
  setMark("brt");
  MODE="brt";
  const root=document.getElementById("brt-root");
  if (root) root.classList.add("on");
  let seen=0;
  try{ seen=+localStorage.getItem("brt_best")||0; }catch(e){}
  window.BRT.onQuit=function(){
    const r=document.getElementById("brt-root");
    if (r) r.classList.remove("on");
    try{
      const now=+localStorage.getItem("brt_best")||0;
      if (now>seen) ARCADE_FLASH.brt=true;
    }catch(e){}
    goHome();
  };
  window.BRT.start();
}
window.brtOpen = brtOpen;
function kaOpen(){ // Bernard's Keep-Away runs on its own canvas, like Road Trip
  if (!window.KA || typeof window.KA.start!=="function") return;
  hideAll(); menuHumStop();
  try{ if (typeof musicStop==="function") musicStop(true); }catch(e){}
  setMark("keep"); MODE="keep";
  const root=document.getElementById("ka-root"); if (root) root.classList.add("on");
  let seen=0; try{ seen=+localStorage.getItem("ka_best")||0; }catch(e){}
  window.KA.onQuit=function(){
    const r=document.getElementById("ka-root"); if (r) r.classList.remove("on");
    try{ if ((+localStorage.getItem("ka_best")||0)>seen) ARCADE_FLASH.keep=true; }catch(e){}
    // the button that chose "Quit" is probably still down: don't let the home screen read it as "play this card"
    for (const n of ["face","confirm","back","startBtn","pausePlay","selPlay"]) GP.prev[n]=true;
    goHome();
  };
  window.KA.start();
}
window.kaOpen = kaOpen;
function pkOpen(){ // Bernard in the Park runs on its own canvas, like Keep-Away
  if (!window.PK || typeof window.PK.start!=="function") return;
  hideAll(); menuHumStop();
  try{ if (typeof musicStop==="function") musicStop(true); }catch(e){}
  setMark("park"); MODE="park";
  const root=document.getElementById("bp-root"); if (root) root.classList.add("on");
  let seen=0; try{ seen=+localStorage.getItem("park_best")||0; }catch(e){}
  window.PK.onQuit=function(){
    const r=document.getElementById("bp-root"); if (r) r.classList.remove("on");
    try{ if ((+localStorage.getItem("park_best")||0)>seen) ARCADE_FLASH.park=true; }catch(e){}
    for (const n of ["face","confirm","back","startBtn","pausePlay","selPlay"]) GP.prev[n]=true;
    goHome();
  };
  window.PK.start();
}
window.pkOpen = pkOpen;
function bgOpen(){ // Bernard's Bingo: the caller for printed cards, on its own canvas
  if (!window.BG || typeof window.BG.start!=="function") return;
  hideAll(); menuHumStop();
  try{ if (typeof musicStop==="function") musicStop(true); }catch(e){}
  setMark("bingo"); MODE="bingo";
  const root=document.getElementById("bg-root"); if (root) root.classList.add("on");
  window.BG.onQuit=function(){
    const r=document.getElementById("bg-root"); if (r) r.classList.remove("on");
    for (const n of ["face","confirm","back","startBtn","pausePlay","selPlay"]) GP.prev[n]=true;
    goHome();
  };
  window.BG.start();
}
window.bgOpen = bgOpen;
function myOpen(){ // Bernard's Mystery: the host for the printed imposter cards, on its own canvas
  if (!window.MY || typeof window.MY.start!=="function") return;
  hideAll(); menuHumStop();
  try{ if (typeof musicStop==="function") musicStop(true); }catch(e){}
  setMark("mystery"); MODE="mystery";
  const root=document.getElementById("my-root"); if (root) root.classList.add("on");
  window.MY.onQuit=function(){
    const r=document.getElementById("my-root"); if (r) r.classList.remove("on");
    for (const n of ["face","confirm","back","startBtn","pausePlay","selPlay"]) GP.prev[n]=true;
    goHome();
  };
  window.MY.start();
}
window.myOpen = myOpen;
function bmOpen(){ // BernardMan: the hedge-maze chase, on its own canvas
  if (!window.BM || typeof window.BM.start!=="function") return;
  hideAll(); menuHumStop();
  try{ if (typeof musicStop==="function") musicStop(true); }catch(e){}
  setMark("bman"); MODE="bman";
  const root=document.getElementById("bm-root"); if (root) root.classList.add("on");
  window.BM.onQuit=function(){
    const r=document.getElementById("bm-root"); if (r) r.classList.remove("on");
    for (const n of ["face","confirm","back","startBtn","pausePlay","selPlay"]) GP.prev[n]=true;
    goHome();
  };
  window.BM.start();
}
window.bmOpen = bmOpen;
function cbOpen(){ // Bernard in the Cabin: listen for Tita, on its own canvas
  if (!window.CB || typeof window.CB.start!=="function") return;
  hideAll(); menuHumStop();
  try{ if (typeof musicStop==="function") musicStop(true); }catch(e){}
  setMark("cabin"); MODE="cabin";
  const root=document.getElementById("cb-root"); if (root) root.classList.add("on");
  window.CB.onQuit=function(){
    const r=document.getElementById("cb-root"); if (r) r.classList.remove("on");
    for (const n of ["face","confirm","back","startBtn","pausePlay","selPlay"]) GP.prev[n]=true;
    goHome();
  };
  window.CB.start();
}
window.cbOpen = cbOpen;
function carouselOnClick(id){
  const i=CAR.items.indexOf(id);
  if (i<0) return;
  if (CAR.drag && CAR.drag.moved) return;
  if (i===CAR.index && Math.abs(CAR.pos-CAR.target)<0.12) carouselLaunch();
  else carouselGo(i);
}
function carouselSyncFocus(){
  const n=carouselN();
  CAR.index=((Math.round(CAR.pos)%n)+n)%n;
  GP.focus=CAR.index;
  UI_FOCUS=true;
  if (CAR.index!==CAR.lastIdx){
    CAR.lastIdx=CAR.index;
    CAR.bounce=1;
    gpClearFocus();
    const el=document.getElementById(CAR.items[CAR.index]);
    if (el) el.classList.add("gp-focus");
    updateStar();
    const spill=document.getElementById("homeSpill");
    if (spill) spill.style.background="radial-gradient(ellipse at center, "+(CAR.spill[CAR.items[CAR.index]]||"rgba(255,80,150,.28)")+" 0%, transparent 68%)";
    const dots=document.querySelectorAll("#carDots button");
    dots.forEach((d,k)=>d.classList.toggle("on", k===CAR.index));
  }
}
function carouselLayout(){
  const track=document.getElementById("carTrack");
  if (!track) return;
  const w=track.clientWidth||900;
  const spacing=Math.max(170, w*0.34);
  const n=carouselN();
  for (let i=0;i<n;i++){
    const el=document.getElementById(CAR.items[i]);
    if (!el) continue;
    const d=carouselWrapD(i, CAR.pos);
    const ad=Math.abs(d);
    const x=d*spacing;
    const z=-Math.min(220, ad*110);
    const ry=d*-32;
    const sc=1.18 - Math.min(1.15, ad)*0.32 + (ad<0.45 ? CAR.bounce*0.07 : 0);
    const bright=1 - Math.min(0.45, ad*0.28);
    const sat=1 - Math.min(0.65, ad*0.38);
    const nearest=((Math.round(CAR.pos)%n)+n)%n;
    const center=i===nearest;
    let rx=0, extraY=0;
    if (center){
      extraY=CAR.tiltX*8;
      rx=CAR.tiltY*7;
    }
    el.style.transform="translate(-50%,-50%) translateX("+x+"px) translateZ("+z+"px) rotateY("+ry+"deg) rotateX("+rx+"deg) scale("+sc+")";
    el.style.filter="brightness("+bright+") saturate("+sat+")";
    el.style.zIndex=String(40-Math.round(ad*10));
    el.classList.toggle("is-center", center);
    el.setAttribute("aria-current", center?"true":"false");
    el.style.pointerEvents="auto";
  }
}
function tickCarousel(dt){
  const homeOn=homeEl && homeEl.classList.contains("on");
  tickChase(dt, homeOn);
  if (!homeOn) return;
  // keyboard hold repeat
  if (CAR.keyDir){
    CAR.keyT=(CAR.keyT||0)+dt;
    if (CAR.keyT>0.34){
      carouselNudge(CAR.keyDir);
      CAR.keyT-=0.13;
    }
  }
  const spring=16.5, damp=0.82;
  CAR.vel += (CAR.target-CAR.pos)*dt*spring;
  CAR.vel *= Math.pow(damp, dt*60);
  CAR.pos += CAR.vel*dt;
  if (Math.abs(CAR.target-CAR.pos)<0.002 && Math.abs(CAR.vel)<0.01){
    CAR.pos=CAR.target;
    CAR.vel=0;
    const n=carouselN();
    if (CAR.pos>=n || CAR.pos<0){
      CAR.pos=((CAR.pos%n)+n)%n;
      CAR.target=CAR.pos;
    }
  }
  CAR.bounce=Math.max(0, CAR.bounce-dt*3.2);
  CAR.tiltX=lerp(CAR.tiltX, CAR.wantTiltX, 1-Math.exp(-dt*8));
  CAR.tiltY=lerp(CAR.tiltY, CAR.wantTiltY, 1-Math.exp(-dt*8));
  carouselSyncFocus();
  carouselLayout();
}
function tickChase(dt, homeOn){
  const host=document.getElementById("chase");
  if (!host || !host.children.length) return;
  CAR.chaseT+=dt;
  const n=host.children.length;
  const lit=Math.floor(CAR.chaseT*12)%n;
  for (let i=0;i<n;i++){
    const on = homeOn && ((i+n-lit)%n < 4 || (i+n-lit)%n > n-3);
    host.children[i].classList.toggle("on", on);
  }
}
function buildChase(){
  const host=document.getElementById("chase");
  if (!host || host.childNodes.length) return;
  const n=40;
  for (let i=0;i<n;i++){
    const b=document.createElement("i");
    const t=i/n;
    let x,y;
    if (t<0.28){ x=(t/0.28)*100; y=1.2; }
    else if (t<0.5){ x=98.8; y=((t-0.28)/0.22)*100; }
    else if (t<0.78){ x=100-((t-0.5)/0.28)*100; y=98.6; }
    else { x=1.2; y=100-((t-0.78)/0.22)*100; }
    b.style.left=x+"%"; b.style.top=y+"%";
    host.appendChild(b);
  }
}
function buildMotes(){
  const host=document.getElementById("homeMotes");
  if (!host || host.childNodes.length) return;
  for (let i=0;i<18;i++){
    const m=document.createElement("i");
    m.style.left=(6+Math.random()*88)+"%";
    m.style.top=(20+Math.random()*70)+"%";
    m.style.animationDuration=(8+Math.random()*8)+"s";
    m.style.animationDelay=(-Math.random()*10)+"s";
    m.style.width=m.style.height=(2+Math.random()*2)+"px";
    host.appendChild(m);
  }
}
function buildDots(){
  const host=document.getElementById("carDots");
  if (!host) return;
  host.innerHTML="";
  CAR.items.forEach((id,i)=>{
    const b=document.createElement("button");
    b.type="button";
    b.setAttribute("aria-label","Show game "+(i+1));
    b.addEventListener("click",()=>carouselGo(i));
    host.appendChild(b);
  });
}
function menuHumStart(){
  if (!audioOn) return;
  try{
    if (!ac) ac=new (window.AudioContext||window.webkitAudioContext)();
    if (ac.state==="suspended") ac.resume();
    if (menuHum) return;
    const o1=ac.createOscillator(), o2=ac.createOscillator(), lfo=ac.createOscillator();
    const g=ac.createGain(), fg=ac.createGain(), filt=ac.createBiquadFilter();
    o1.type="sawtooth"; o1.frequency.value=46;
    o2.type="sawtooth"; o2.frequency.value=69.3;
    lfo.frequency.value=0.13;
    fg.gain.value=70;
    filt.type="lowpass"; filt.frequency.value=220; filt.Q.value=0.7;
    g.gain.value=0.0001;
    g.gain.exponentialRampToValueAtTime(0.028, ac.currentTime+0.6);
    lfo.connect(fg); fg.connect(filt.frequency);
    o1.connect(filt); o2.connect(filt); filt.connect(g); g.connect(ac.destination);
    o1.start(); o2.start(); lfo.start();
    menuHum={o1,o2,lfo,g};
  }catch(e){}
}
function menuHumStop(){
  if (!menuHum) return;
  try{
    const t=ac?ac.currentTime:0;
    menuHum.g.gain.cancelScheduledValues(t);
    menuHum.g.gain.exponentialRampToValueAtTime(0.0001, t+0.28);
    menuHum.o1.stop(t+0.32); menuHum.o2.stop(t+0.32); menuHum.lfo.stop(t+0.32);
  }catch(e){}
  menuHum=null;
}
function applyNewHighRibbons(){
  for (const id of CAR.items){
    const el=document.getElementById(id);
    const which=CAR.flashKey[id];
    if (el) el.classList.toggle("new-high", !!(which && ARCADE_FLASH[which]));
  }
}
function initCarousel(){
  if (CAR.ready) return;
  buildChase(); buildMotes(); buildDots();
  const track=document.getElementById("carTrack");
  const home=document.getElementById("home");
  if (!track||!home) return;
  CAR.ready=true;
  for (const id of CAR.items){
    const el=document.getElementById(id);
    if (el) el.tabIndex=-1;
  }
  track.addEventListener("pointerdown", e=>{
    if (e.button && e.button!==0) return;
    track.setPointerCapture(e.pointerId);
    CAR.drag={x:e.clientX, pos:CAR.pos, lastX:e.clientX, lastT:performance.now(), vx:0, moved:false};
  });
  track.addEventListener("pointermove", e=>{
    if (!CAR.drag) return;
    const dx=e.clientX-CAR.drag.x;
    if (Math.abs(dx)>8) CAR.drag.moved=true;
    const w=track.clientWidth||900;
    const spacing=Math.max(170, w*0.34);
    CAR.pos=CAR.drag.pos - dx/spacing;
    CAR.target=CAR.pos;
    const now=performance.now();
    const dt=Math.max(8, now-CAR.drag.lastT);
    CAR.drag.vx=(e.clientX-CAR.drag.lastX)/dt;
    CAR.drag.lastX=e.clientX; CAR.drag.lastT=now;
  });
  const endDrag=e=>{
    if (!CAR.drag) return;
    const dragged=CAR.drag.moved;
    const vx=CAR.drag.vx||0;
    const x0=CAR.drag.x;
    CAR.drag=null;
    if (dragged){
      const n=carouselN();
      let dest=CAR.pos - vx*80;
      dest=Math.round(dest);
      carouselGo(((dest%n)+n)%n, true);
    } else {
      const r=track.getBoundingClientRect();
      const x=(e.clientX!=null?e.clientX:x0) - r.left;
      const mid=r.width/2;
      if (x<mid-70) carouselNudge(-1);
      else if (x>mid+70) carouselNudge(1);
      else carouselLaunch();
    }
  };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  home.addEventListener("wheel", e=>{
    if (!home.classList.contains("on")) return;
    e.preventDefault();
    const s=Math.sign(e.deltaX||e.deltaY)||1;
    carouselNudge(s);
  }, {passive:false});
  home.addEventListener("mousemove", e=>{
    const r=track.getBoundingClientRect();
    CAR.wantTiltX=((e.clientX-(r.left+r.width/2))/(r.width/2))*0.35;
    CAR.wantTiltY=((e.clientY-(r.top+r.height/2))/(r.height/2))*0.25;
  });
  home.addEventListener("mouseleave", ()=>{ CAR.wantTiltX=0; CAR.wantTiltY=0; });
  carouselLayout();
  carouselSyncFocus();
}

let lastKeyCode="";
function keyName(e){
  const c=e.code;
  if (c && c!=="Unidentified") return c;
  const k=e.key||"";
  const named={
    ArrowUp:"ArrowUp", ArrowDown:"ArrowDown", ArrowLeft:"ArrowLeft", ArrowRight:"ArrowRight",
    Enter:"Enter", " ":"Space", Escape:"Escape", Backspace:"Backspace",
    a:"KeyA", A:"KeyA", w:"KeyW", W:"KeyW", s:"KeyS", S:"KeyS", d:"KeyD", D:"KeyD",
    x:"KeyX", X:"KeyX", z:"KeyZ", Z:"KeyZ", b:"KeyB", B:"KeyB", y:"KeyY", Y:"KeyY"
  };
  if (named[k]) return named[k];
  const kc=e.keyCode||e.which||0;
  const byCode={
    37:"ArrowLeft", 38:"ArrowUp", 39:"ArrowRight", 40:"ArrowDown",
    19:"ArrowUp", 20:"ArrowDown", 21:"ArrowLeft", 22:"ArrowRight",
    13:"Enter", 32:"Space", 27:"Escape", 8:"Backspace", 4:"Escape",
    96:"Space", 97:"KeyX", 99:"KeyZ", 100:"KeyX",
    108:"Enter", 109:"Escape"
  };
  return byCode[kc]||"";
}
function gpChip(){
  const c=document.getElementById("padChip");
  if (!c) return;
  if (GP.idx===null){
    c.textContent = lastKeyCode ? ("Key: "+lastKeyCode) : "No controller";
    c.classList.remove("live");
    return;
  }
  c.classList.add("live");
  const nm=(GP.id||"Controller").replace(/\s*\(.*?\)\s*/g,"").trim().slice(0,22)||"Controller";
  c.textContent=nm+(GP.lastBtn?"  \u00b7  "+GP.lastBtn:"");
}
function gpEdge(name,val){
  const was=GP.prev[name]||false;
  GP.prev[name]=val;
  return val && !was;
}
function gpBtn(b,i){
  const x=b && b[i];
  if (!x) return false;
  return !!(x.pressed || (x.value>0.5));
}
function gpAxis(gp,i){
  const v=gp.axes[i];
  if (typeof v!=="number" || !isFinite(v)) return 0;
  if (!GP.rest || GP.restIdx!==gp.index || !GP.rest[i] && GP.rest[i]!==0){
    // rest is filled by gpLearnRest
  }
  const rest=(GP.rest && GP.restIdx===gp.index) ? (GP.rest[i]||0) : 0;
  return v-rest;
}
function gpLearnRest(gp){
  if (GP.restIdx!==gp.index || !GP.rest){
    GP.restIdx=gp.index;
    GP.rest=Array.from(gp.axes||[]);
    GP.restN=1;
    return;
  }
  if (GP.restN>=20) return;
  let busy=false;
  const b=gp.buttons||[];
  for (let i=0;i<b.length;i++) if (gpBtn(b,i)) busy=true;
  if (busy) return;
  for (let i=0;i<gp.axes.length;i++){
    GP.rest[i]=(GP.rest[i]||0)*0.85 + gp.axes[i]*0.15;
  }
  GP.restN++;
}
function gpPick(pads){
  if (GP.idx!=null && pads[GP.idx]){
    const cur=pads[GP.idx];
    let hot=false;
    const b=cur.buttons||[];
    for (let i=0;i<b.length;i++) if (gpBtn(b,i)) hot=true;
    if (hot) return cur;
  }
  let best=null, score=-1;
  for (let i=0;i<pads.length;i++){
    const p=pads[i];
    if (!p) continue;
    let s=p.mapping==="standard"?3:1;
    const b=p.buttons||[];
    for (let j=0;j<b.length;j++) if (gpBtn(b,j)) s+=12;
    if (s>score){ score=s; best=p; }
  }
  return best || (GP.idx!=null ? pads[GP.idx] : null);
}

let gpTick=0;
function pollGamepad(){
  if (pollGamepad._seen===gpTick) return;
  pollGamepad._seen=gpTick;
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  const gp = gpPick(pads);

  if (!gp){
    if (GP.idx!==null){ GP.idx=null; GP.id=""; GP.lastBtn=""; gpChip(); gpClearFocus(); }
    return;
  }
  if (GP.idx!==gp.index){
    GP.idx=gp.index; GP.id=gp.id||"Controller"; GP.focus=0; UI_FOCUS=true;
    GP.rest=null; GP.restIdx=-1; GP.restN=0;
    gpChip(); gpApplyFocus();
  }
  gpLearnRest(gp);

  const b=gp.buttons, DEAD=.42;
  const ax=gpAxis(gp,0), ay=gpAxis(gp,1);
  let up    = gpBtn(b,12) || ay<-DEAD;
  let down  = gpBtn(b,13) || ay> DEAD;
  let left  = gpBtn(b,14) || ax<-DEAD;
  let right = gpBtn(b,15) || ax> DEAD;
  const hat=gp.axes[9];
  if (typeof hat==="number" && hat!==0 && hat>=-1.01 && hat<=1.01){
    const d=Math.round((hat+1)/0.2857);
    if (d===7||d===0||d===1) up=true;
    if (d>=1&&d<=3) right=true;
    if (d>=3&&d<=5) down=true;
    if (d>=5&&d<=7) left=true;
  }
  // right stick only after it has actually moved off its rest
  if (GP.restN>=8){
    const ax2=gpAxis(gp,2), ay2=gpAxis(gp,3);
    if (ax2<-DEAD) left=true;  if (ax2>DEAD) right=true;
    if (ay2<-DEAD) up=true;    if (ay2>DEAD) down=true;
  }

  const face  = gpBtn(b,0)||gpBtn(b,1)||gpBtn(b,2)||gpBtn(b,3);
  const startB= gpBtn(b,9)||gpBtn(b,11)||gpBtn(b,16);
  const selB  = gpBtn(b,8)||gpBtn(b,10)||gpBtn(b,17);

  // ---- live readout, so an unmapped pad can still be diagnosed
  let pressed="";
  for (let i=0;i<b.length;i++) if (b[i]&&b[i].pressed){ pressed="btn "+i; break; }
  if (!pressed){
    if (Math.abs(ax)>DEAD) pressed="axis0 "+ax.toFixed(1);
    else if (Math.abs(ay)>DEAD) pressed="axis1 "+ay.toFixed(1);
  }
  if (pressed!==GP.lastBtn){ GP.lastBtn=pressed; gpChip(); }

  const screen=gpScreen();
  if (screen!==GP.lastScreen){
    GP.lastScreen=screen;
    if (screen==="home") GP.focus=CAR.index;
    else if (screen==="hopmenu") GP.focus = (typeof H_CHAR!=="undefined" && H_CHAR==="nic") ? 1 : 0;
    else GP.focus=0;
    gpApplyFocus();
  }

  // ================================================ menus
  if (screen!=="play"){
    // never let a held direction leak into the next round
    keys.delete("ArrowUp"); keys.delete("ArrowDown");
    keys.delete("ArrowLeft"); keys.delete("ArrowRight");
    GP.prev.dUp=GP.prev.dDown=GP.prev.dLeft=GP.prev.dRight=false;

    // evaluate every edge first: || would short-circuit and desync the rest
    const eR=gpEdge("navRight",right), eD=gpEdge("navDown",down);
    const eL=gpEdge("navLeft",left),   eU=gpEdge("navUp",up);
    const eSR=gpEdge("navShR",!!(b[5]&&b[5].pressed));
    const eSL=gpEdge("navShL",!!(b[4]&&b[4].pressed));
    const eC=gpEdge("confirm",face), eS=gpEdge("startBtn",startB);
    const eB=gpEdge("back",selB);

    if (screen==="home"){
      const now=performance.now();
      if (eR||eD||eSR){ carouselNudge(1); GP.holdDir=1; GP.holdAt=now+340; }
      else if (eL||eU||eSL){ carouselNudge(-1); GP.holdDir=-1; GP.holdAt=now+340; }
      else if ((right||left||up||down) && GP.holdDir && now>GP.holdAt){
        carouselNudge(GP.holdDir);
        GP.holdAt=now+130;
      }
      if (!(right||left||up||down)) GP.holdDir=0;
      if (eC||eS) carouselLaunch();
      if (eB) uiBack();
      gpEdge("face",face);
      gpEdge("pausePlay",startB);
      gpEdge("selPlay",selB);
      return;
    }

    if (screen==="hopmenu"){
      // Left is always Giulia, right is always Nick. A pad that also sends
      // an arrow key used to skip Nick in one press.
      UI_FOCUS=true;
      if (eL||eSL){ setHopChar("giulia"); GP.focus=0; }
      else if (eR||eSR){ setHopChar("nic"); GP.focus=1; }
      else if (eD){ GP.focus=2; }
      else if (eU){ GP.focus=3; }
      if (eL||eR||eU||eD||eSL||eSR) gpApplyFocus();
      const hopId=(uiList()||[])[GP.focus];
      if ((eC||eS) && hopId==="hopBack") goHome();
      else if (eC||eS) startHop();
      if (eB) uiBack();
      gpEdge("face",face);
      gpEdge("pausePlay",startB);
      gpEdge("selPlay",selB);
      return;
    }

    if (eR||eD||eSR) uiNav(1);
    else if (eL||eU||eSL) uiNav(-1);
    if (eC||eS) uiActivate();
    if (eB) uiBack();
    gpEdge("face",face);
    gpEdge("pausePlay",startB);   // so a Start still held on entry doesn't pause the new round
    gpEdge("selPlay",selB);
    return;
  }

  // ================================================ gameplay
  if (MODE==="bba"){
    // Bernard's Big Adventure reads the pad itself (jump, run, bark, L, R).
    gpEdge("pausePlay", startB);
    gpEdge("selPlay", selB);
    gpEdge("face", face);
    return;
  }
  if (MODE==="keep" || MODE==="park" || MODE==="bingo" || MODE==="mystery" || MODE==="bman" || MODE==="cabin"){ gpEdge("selPlay", selB); gpEdge("pausePlay", startB); gpEdge("face", face); return; } // Keep-Away reads both pads itself
  if (MODE==="brt"){
    // Road Trip reads the pad itself. From its title, Select still steps back to the picker.
    const selEdge = gpEdge("selPlay", selB);
    gpEdge("pausePlay", startB);
    gpEdge("face", face);
    if (selEdge && window.BRT && window.BRT.state==="title" && typeof window.BRT.onQuit==="function"){
      try{ window.BRT.stop(); }catch(err){}
      window.BRT.onQuit();
    }
    return;
  }
  gpApplyFocus();   // clears the ring once a round is running
  // only touch an arrow when the pad changes it, so keyboard/remote arrows keep working
  const padDir=(name,on,key)=>{
    if (on && !GP.prev[name]) keys.add(key);
    else if (!on && GP.prev[name]) keys.delete(key);
    GP.prev[name]=on;
  };
  padDir("dUp",up,"ArrowUp");       padDir("dDown",down,"ArrowDown");
  padDir("dLeft",left,"ArrowLeft"); padDir("dRight",right,"ArrowRight");

  // Jeep: B (0/2) is held GAS, A (1/3) is held BRAKE — not edge-fired face buttons
  if (MODE==="jeep"){
    const gasB = !!(b[0]&&b[0].pressed)||!!(b[2]&&b[2].pressed);
    const brkB = !!(b[1]&&b[1].pressed)||!!(b[3]&&b[3].pressed);
    if (gasB) keys.add("KeyX"); else keys.delete("KeyX");
    if (brkB) keys.add("ShiftLeft"); else keys.delete("ShiftLeft");
    GP.prev.face=face;
  } else if (MODE==="memo"){
    memoPadInput(b,up,down,left,right);
    GP.prev.face=face;
  } else {
    if (face && !GP.prev.face) actionDown();
    if (!face && GP.prev.face) actionUp();
    GP.prev.face=face;
  }

  if (gpEdge("pausePlay",startB)) togglePause();
  if (gpEdge("selPlay",selB)) togglePause();      // SELECT again on the pause menu quits to the arcade
  // keep menu edges primed so they don't fire the moment a round ends
  gpEdge("navRight",right); gpEdge("navDown",down);
  gpEdge("navLeft",left);   gpEdge("navUp",up);
  gpEdge("confirm",face);   gpEdge("startBtn",startB);
  gpEdge("back",selB);
}
window.addEventListener("gamepadconnected",e=>{
  GP.idx=e.gamepad.index; GP.id=e.gamepad.id||"Controller"; GP.focus=0; UI_FOCUS=true;
  gpChip(); gpApplyFocus();
});
window.addEventListener("gamepaddisconnected",e=>{
  if (e.gamepad.index===GP.idx){ GP.idx=null; GP.id=""; GP.lastBtn=""; gpChip(); gpClearFocus(); }
});
addEventListener("keydown",e=>{
  // On menus the arrows move the selection instead of a character. TV remotes
  // and many Android pads send exactly these, so this is the path they use.
  // Android TV often leaves e.code as "Unidentified" and only fills key/keyCode.
  const code=keyName(e);
  lastKeyCode=code||e.code||e.key||""; gpChip();
  if (!code) return;
  if ((MODE==="keep" || MODE==="park" || MODE==="bingo" || MODE==="mystery" || MODE==="bman" || MODE==="cabin") && gpScreen()==="play") return; // Keep-Away handles its own keys
  if (gpScreen()!=="play"){
    const c=code;
    const home=gpScreen()==="home";
    if (gpScreen()==="hopmenu" && (c==="ArrowLeft"||c==="KeyA"||c==="ArrowRight"||c==="KeyD")){
      setHopChar((c==="ArrowLeft"||c==="KeyA") ? "giulia" : "nic");
      GP.focus = H_CHAR==="nic" ? 1 : 0;
      UI_FOCUS=true;
      gpApplyFocus();
      e.preventDefault(); return;
    }
    if (c==="ArrowRight"||c==="ArrowDown"||c==="KeyD"||c==="KeyS"){
      if (home){ if (!e.repeat){ carouselNudge(1); CAR.keyDir=1; CAR.keyT=0; } }
      else uiNav(1);
      e.preventDefault(); return;
    }
    if (c==="ArrowLeft" ||c==="ArrowUp"  ||c==="KeyA"||c==="KeyW"){
      if (home){ if (!e.repeat){ carouselNudge(-1); CAR.keyDir=-1; CAR.keyT=0; } }
      else uiNav(-1);
      e.preventDefault(); return;
    }
    if (c==="Enter"||c==="NumpadEnter"||c==="Space"||c==="KeyX"){ uiActivate(); e.preventDefault(); return; }
    if (c==="Escape"||c==="Backspace"){ uiBack(); e.preventDefault(); return; }
    return;
  }
  if (code==="Escape"||code==="KeyP"||code==="Backspace"){
    if (MODE==="bba"){
      if (e.repeat){ e.preventDefault(); return; }
      if (code==="KeyP") bbaTogglePause();
      else bbaSelect();
      e.preventDefault(); return;
    }
    if (MODE==="brt"){
      e.preventDefault();
      if (!e.repeat && window.BRT && window.BRT.state==="title" && typeof window.BRT.onQuit==="function"){
        try{ window.BRT.stop(); }catch(err){}
        window.BRT.onQuit();
      }
      return;
    }
    togglePause(); e.preventDefault(); return;
  }
  if (MODE==="bba" && bba && bba.phase!=="play" && bba.phase!=="win" && bba.phase!=="setup"){
    if (code==="ArrowDown"||code==="ArrowRight"||code==="ArrowUp"||code==="ArrowLeft"){
      if (!e.repeat){
        if (code==="ArrowDown"||code==="ArrowRight") bba.nav = (bba.nav||0)+1;
        else bba.nav = (bba.nav||0)-1;
      }
      e.preventDefault(); return;
    }
  }
  if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyX","KeyZ","KeyA","KeyB","KeyY","ShiftLeft","ShiftRight"].includes(code)) e.preventDefault();
  if (MODE==="memo" && !e.repeat){
    if (code==="KeyM"){ toggleAudio(); e.preventDefault(); return; }
    if (M && M.over){ if (M.overT>.6) startSays(); e.preventDefault(); return; }
    memoKey(code);
  }
  if ((code==="Space"||code==="KeyX") && !keys.has("Space") && !keys.has("KeyX")) actionDown();
  keys.add(code);
  if (code==="KeyX") keys.add("Space");
});
addEventListener("keyup",e=>{
  const code=keyName(e);
  if (!code) return;
  keys.delete(code);
  if (code==="KeyX") keys.delete("Space");
  if (code==="Space"||code==="KeyX") actionUp();
  if (["ArrowRight","ArrowDown","KeyD","KeyS","ArrowLeft","ArrowUp","KeyA","KeyW"].includes(code)) CAR.keyDir=0;
});
function canvasPos(e){
  const r=cv.getBoundingClientRect();
  return { x:(e.clientX-r.left)*(W/r.width), y:(e.clientY-r.top)*(H/r.height) };
}
cv.addEventListener("pointerdown",e=>{
  e.preventDefault(); cv.setPointerCapture(e.pointerId);
  const p=canvasPos(e);
  if (MODE==="flap"||MODE==="paddle"||MODE==="air"||MODE==="jeep"){ actionDown(); return; }
  if (MODE==="hop"){ hCanvasTap(p); return; }
  if (MODE==="memo"){
    if (M && M.over){
      if (Math.hypot(p.x-MUSIC_BTN.x,p.y-MUSIC_BTN.y)<MUSIC_BTN.r+8) toggleAudio();
      else if (M.overT>.6) startSays();
      return;
    }
    memoTap(p); return;
  }
  if (MODE==="cups"){ cupsPointer(p); return; }
  if (MODE==="catch"){ pointer={down:true,x:p.x,y:p.y}; if (p.y<520) catchJump(); return; }
  if (MODE==="tita"){ pointer={down:true,x:p.x,y:p.y}; actionDown(); return; }
  if (G && G.carry.length && Math.hypot(p.x-THROW_BTN.x,p.y-THROW_BTN.y)<THROW_BTN.r){
    pointer={down:false,x:p.x,y:p.y}; startCharge(); return;
  }
  pointer={down:true,x:p.x,y:p.y};
});
cv.addEventListener("pointermove",e=>{ if(!pointer.down) return; const p=canvasPos(e); pointer.x=p.x; pointer.y=p.y; });
cv.addEventListener("pointerup",()=>{ pointer.down=false; actionUp(); });
cv.addEventListener("pointercancel",()=>{ pointer.down=false; actionUp(); });

const IS_TOUCH = matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
document.body.classList.toggle("touch", IS_TOUCH);
const STICK = {x:0, y:0};
function syncHud(){
  const hud=document.getElementById("hudpad");
  if (!hud) return;
  const hopOn = MODE==="hop" && LH && LH.running && !PAUSED;
  const catchOn = MODE==="catch" && C && C.running && !PAUSED;
  const play = IS_TOUCH && ((MODE==="air" && A && A.running && !PAUSED) || hopOn || catchOn);
  hud.classList.toggle("on", !!play);
  hud.setAttribute("aria-hidden", play ? "false" : "true");
  const fire=document.getElementById("hudFire");
  if (fire) fire.textContent = MODE==="hop" ? "RIDE" : MODE==="catch" ? "JUMP" : "FIRE";
}
(function setupTouchHud(){
  const stick=document.getElementById("stick");
  const knob=document.getElementById("knob");
  const fire=document.getElementById("hudFire");
  const brake=document.getElementById("hudBrake");
  if (!stick || !knob || !fire) return;
  let sid=null;
  function at(e){
    const r=stick.getBoundingClientRect();
    const cx=r.left+r.width/2, cy=r.top+r.height/2;
    let dx=e.clientX-cx, dy=e.clientY-cy;
    const max=r.width*0.36, d=Math.hypot(dx,dy)||1, cl=Math.min(d,max);
    dx=dx/d*cl; dy=dy/d*cl;
    knob.style.transform=`translate(${dx}px,${dy}px)`;
    STICK.x=dx/max; STICK.y=dy/max;
  }
  function end(){
    sid=null; STICK.x=0; STICK.y=0; knob.style.transform="";
  }
  stick.addEventListener("pointerdown",e=>{ e.preventDefault(); e.stopPropagation(); sid=e.pointerId; stick.setPointerCapture(e.pointerId); at(e); });
  stick.addEventListener("pointermove",e=>{ if (sid===e.pointerId) at(e); });
  stick.addEventListener("pointerup",end);
  stick.addEventListener("pointercancel",end);
  fire.addEventListener("pointerdown",e=>{ e.preventDefault(); e.stopPropagation(); fire.setPointerCapture(e.pointerId); actionDown(); });
  fire.addEventListener("pointerup",e=>{ e.preventDefault(); actionUp(); });
  fire.addEventListener("pointercancel",()=>actionUp());
  if (brake){
    brake.addEventListener("pointerdown",e=>{
      e.preventDefault(); e.stopPropagation(); brake.setPointerCapture(e.pointerId);
      if (J) J.touchBrake=true;
    });
    brake.addEventListener("pointerup",e=>{ e.preventDefault(); if (J) J.touchBrake=false; });
    brake.addEventListener("pointercancel",()=>{ if (J) J.touchBrake=false; });
  }
})();

let MODE="ballies";
function actionDown(){
  if (MODE==="tita") titaShoo();
  else if (MODE==="flap") flapJump();
  else if (MODE==="paddle") pStroke();
  else if (MODE==="air") airFire();
  else if (MODE==="hop") hFerry();
  else if (MODE==="jeep"){ if (J) J.touchGas=true; }
  else if (MODE==="memo"){ /* Bernard Says reads its buttons itself */ }
  else if (MODE==="cups"){ cupsConfirm(); }
  else if (MODE==="catch") catchJump();
  else if (MODE==="bba") return;
  else if (MODE==="brt") return;
  else if (MODE==="keep" || MODE==="park" || MODE==="bingo" || MODE==="mystery" || MODE==="bman" || MODE==="cabin") return;
  else startCharge();
}
function actionUp(){
  if (MODE==="ballies") releaseCharge();
  else if (MODE==="air" && A) A.firing=false;
  else if (MODE==="jeep" && J) J.touchGas=false;
}

function startCharge(){
  if (!G || !G.running || !G.carry.length) return;
  if (dist(G.dog,G.player) < SAFE_DIST){
    if (G.nagCool<=0){
      toast("TOO CLOSE \u2014 RUN!","#ff6a5e");
      G.nagCool=1.1; G.dog.bark={text:"Nope.",life:.8};
    }
    return;
  }
  G.charging=true; G.power=0;
  G.player.face=Math.atan2(G.npc.y-G.player.y, G.npc.x-G.player.x);
  if (G.dog) G.dog.bark={text:["Throw it!","Yes!","Ooh!"][Math.floor(rand(0,3))],life:1.1};
}
function releaseCharge(){ if (!G||!G.charging) return; G.charging=false; throwVolley(G.power); }

// ---------------------------------------------------------------- fx helpers
function toast(text,color,x,y){
  G.toasts.push({ text,color, x:x!==undefined?x:G.player.x, y:y!==undefined?y:G.player.y-46, life:1.1 });
}
function burst(x,y,color,n){
  n=n||16;
  for(let i=0;i<(n);i++){
    const a=rand(0,Math.PI*2), s=rand(50,220);
    G.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(.3,.7),color,r:rand(2.4,4.4)});
  }
}
function sparkle(x,y,color,n){
  n=n||8;
  for(let i=0;i<n;i++){
    const a=rand(0,Math.PI*2), s=rand(20,90);
    G.sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rand(.4,.8),color,sz:rand(4,9)});
  }
}

// ---------------------------------------------------------------- balls
function newBall(x,y,kind){
  return { x,y,z:0,kind,spin:rand(0,6),arcs:[],mode:"loose",trail:[],val:0,age:0 };
}
function launch(b,tx,ty,dur,height,mode,then){
  b.arcs=[{sx:b.x,sy:b.y,tx,ty,dur,height,t:0}];
  if (mode!=="bank"){
    const bp=clearSpot(tx+(tx-b.x)*.05,ty+(ty-b.y)*.05,14);
    b.arcs.push({sx:tx,sy:ty,tx:bp.x,ty:bp.y,dur:.3,height:height*.15,t:0});
  }
  b.mode=mode; b.onArrive=then||null;
}
// your friend keeps feeding new balls into the yard
function npcServe(){
  const n=G.npc;
  const t=clearSpot(rand(FIELD.x0+70,FIELD.x1-70), rand(H*.42,FIELD.y1-50), 26);
  const b=newBall(n.x,n.y-8,rollKind());
  launch(b,t.x,t.y,1.05,185,"flight",null);
  G.balls.push(b);
  n.throwT=0.5;
  n.face=Math.atan2(t.y-n.y, t.x-n.x);
  n.wave=1;
  sfx.throw();
}
// hurl the whole armful back to bank it
function throwVolley(power){
  const n=G.npc, held=G.carry.slice();
  if (!held.length) return;
  G.carry.length=0;
  sfx.throw();
  G.player.follow=1;
  G.player.face=Math.atan2(n.y-G.player.y, n.x-G.player.x);
  G.dog.bark={text:["I got it!","Mine!","Woof!"][Math.floor(rand(0,3))],life:1.2};
  G.dog.delay=Math.min(G.dog.delay||0, 0.05);
  const d=Math.abs(power-SWEET);
  let mult, label, col;
  if (d<=SWEET_W){ mult=2; label="PERFECT"; col="#ffe07a"; sfx.perfect(); }
  else if (d<=OK_W){ mult=1; label="NICE"; col="#dff7c8"; }
  else { mult=0; label = power<SWEET ? "SHORT!" : "OVERCOOKED!"; col="#ff6a5e"; }

  const far = mult>0 && dist(G.player,n)>=LONG_THROW;
  held.forEach((kind,i)=>{
    const b=newBall(G.player.x,G.player.y-4,kind);
    b.spin=rand(0,6);
    if (mult>0){
      b.val=KINDS[kind].value*mult + (far?LONG_BONUS:0);
      const off=(i-(held.length-1)/2)*26;
      launch(b,n.x+off,n.y-6,.8+i*.06,205,"bank",null);
    } else {
      const t=clearSpot(clamp(G.player.x+rand(-230,230),FIELD.x0+40,FIELD.x1-40),
                        lerp(G.player.y,n.y,rand(.25,.6)),26);
      launch(b,t.x,t.y,.9,130,"flight",null);
    }
    G.balls.push(b);
  });
  toast(label+(mult===2?" x2":""),col);
  if (far){ G.longThrows++; toast("LONG BALL +"+LONG_BONUS+" each","#9be5ff",G.player.x,G.player.y-96); }
  if (mult>0 && held.length===CARRY_MAX){
    G.score+=40; toast("FULL ARMS +40","#ffcf3a",G.player.x,G.player.y-72);
  }
  G.dog.bark={text:"Hey!",life:.9};
}
function bankBall(b){
  const m=comboHit(G,b.x,b.y,(t,c,x,y)=>toast(t,c,x,y));
  let gained=b.val*m;
  if (G.timeLeft<=LAST_CALL){ gained*=2; G.toasts.push({text:"LAST CALL x2",color:"#ffcf3a",x:b.x-30,y:b.y-56,life:.9}); }
  G.score+=gained; G.banked++;
  if (m>1) G.toasts.push({text:"x"+m,color:"#9be5ff",x:b.x+30,y:b.y-40,life:.9});
  G.bestVolley=Math.max(G.bestVolley,b.val);
  G.npc.wave=1;
  burst(b.x,b.y,KINDS[b.kind].rim,12);
  sparkle(b.x,b.y,"#ffe07a",6);
  G.toasts.push({text:"+"+b.val,color:KINDS[b.kind].rim,x:b.x,y:b.y-24,life:1.1});
}

// ---------------------------------------------------------------- hazards
function stepInIt(q){
  q.cool=2.4;
  const p=G.player;
  p.slow=.9;
  toast(["EWWW!","OH COME ON","NOT AGAIN"][Math.floor(rand(0,3))],"#c08a3e");
  sfx.squish();
  burst(p.x,p.y+8,"#7a5a30",9);
  if (G.carry.length){                       // you fumble one
    const kind=G.carry.pop();
    const t=clearSpot(p.x+rand(-60,60),p.y+rand(-40,60),20);
    const b=newBall(p.x,p.y-6,kind);
    launch(b,t.x,t.y,.5,60,"flight",null);
    G.balls.push(b);
  }
}
function lauraShoos(){
  const p=G.player;
  p.shooCool=2.6;
  if (!REDUCED) G.shake=11;
  G.flash=.45; G.flashCol="227,95,160";
  sfx.broom();
  G.laura.bark={text:["Off my flowers!","Shoo! Shoo!","Play out there!"][Math.floor(rand(0,3))],life:1.9};
  G.laura.mode="returning";
  if (G.carry.length){                       // she confiscates the lot
    toast("SHE TOOK THEM ALL","#ff8fc4");
    G.carry.forEach((kind,i)=>{
      const t=clearSpot(rand(FIELD.x0+80,FIELD.x1-80),rand(H*.42,H*.68),24);
      const b=newBall(p.x,p.y-6,kind);
      launch(b,t.x,t.y,.85,150,"flight",null);
      G.balls.push(b);
    });
    G.carry.length=0;
  } else toast("SHOOED!","#ff8fc4");
}
function dogTakes(b){
  G.stolen++; comboBreak(G);
  G.dog.hasBall=b.kind; G.dog.carryT=3.2; G.dog.gloat=2.2;   // he sits and shows it off
  b.dead=true;
  if (!REDUCED) G.shake=13;
  G.flash=.45; G.flashCol="224,58,47";
  sfx.bark();
  burst(b.x,b.y,"#e03a2f",20);
  G.dog.bark={text:["MINE!","Got it!","Woof!"][Math.floor(rand(0,3))],life:1.4};
  if (G.stolen>=STEAL_LIMIT) endGame("Bernard cleaned you out");
}
function dogRobsPlayer(){
  const kind=G.carry.reduce((best,k)=>KINDS[k].value>KINDS[best].value?k:best,G.carry[0]);
  G.carry.splice(G.carry.indexOf(kind),1);
  G.stolen++; comboBreak(G);
  G.dog.hasBall=kind; G.dog.carryT=3.2; G.dog.delay=.6; G.dog.gloat=2.2;
  if (!REDUCED) G.shake=13;
  G.flash=.45; G.flashCol="224,58,47";
  sfx.bark();
  toast("HE GOT THE "+KINDS[kind].label+"!","#ff6a5e");
  burst(G.player.x,G.player.y,"#e03a2f",20);
  G.dog.bark={text:["MINE!","Got it!","Woof!"][Math.floor(rand(0,3))],life:1.4};
  if (G.stolen>=STEAL_LIMIT) endGame("Bernard cleaned you out");
}

// ---------------------------------------------------------------- update
function confettiBurst(){
  const cols=["#ffcf3a","#b6f23a","#ff8fc4","#6fd0ff","#fff6c9","#f0472f"];
  for(let i=0;i<120;i++){
    G.confetti.push({
      x:rand(0,W), y:rand(-260,-10),
      vx:rand(-46,46), vy:rand(70,230),
      sz:rand(6,13), rot:rand(0,6.3), vr:rand(-7,7),
      col:cols[Math.floor(rand(0,cols.length))], life:rand(2.4,4.6)
    });
  }
}
function winRound(){
  if (!G.running) return;
  G.won=true; G.winFx=1.4;
  confettiBurst();
  sfx.win();
  endGame("You out-fetched him");
}
function endGame(reason){
  if (!G.running) return;
  G.running=false; G.charging=false;
  if (!G.won) sfx.over();
  if (G.score>G.best){ G.best=G.score; saveBest(G.best); }

  const over=document.getElementById("gameover");
  over.classList.remove("won","lost");
  over.classList.add(G.won?"won":"lost");
  document.getElementById("overShot").style.backgroundImage = PHOTO_BERNARD;

  let title, line;
  if (G.won){
    title="You beat Bernard!";
    line="You banked "+G.score+" points from "+G.banked+" balls and cleared the "+
         WIN_SCORE+"-point mark with "+Math.ceil(G.timeLeft)+"s to spare. "+
         "He kept "+G.stolen+". Best so far: "+G.best+".";
  } else if (G.stolen>=STEAL_LIMIT){
    title="Bernard wins";
    line=reason+" \u2014 you banked "+G.banked+" balls for "+G.score+" points, "+
         (WIN_SCORE-G.score)+" short of beating him. Best so far: "+G.best+".";
  } else {
    title="Time!";
    const gap=WIN_SCORE-G.score;
    line=reason+" \u2014 you banked "+G.banked+" balls for "+G.score+" points"+
         (gap>0?", "+gap+" short of beating Bernard":"")+". Best so far: "+G.best+".";
  }
  if (G.longThrows) line+=" Long throws: "+G.longThrows+".";
  document.getElementById("overTitle").textContent=title;
  document.getElementById("finalLine").textContent=line;
  over.classList.add("on");
}
function loadBest(){ try{ const v=+localStorage.getItem("ballies_best"); if(v&&G) G.best=v; }catch(e){} }
function saveBest(v){ try{ const o=+localStorage.getItem("ballies_best")||0; if(v>o){ ARCADE_FLASH.ballies=true; localStorage.setItem("ballies_best",String(v)); } }catch(e){} }

function update(dt){
  if (!G) return;
  pollGamepad();
  G.t+=dt; G.pulse+=dt*3.4;
  comboTick(G,dt);
  G.dog.gloat=Math.max(0,(G.dog.gloat||0)-dt);
  G.dog.mood = G.dog.hasBall ? "happy" : undefined;
  G.shake=Math.max(0,G.shake-dt*30);
  G.flash=Math.max(0,G.flash-dt*1.7);
  for (const t of G.toasts){ t.y-=dt*36; t.life-=dt*.85; }
  G.toasts=G.toasts.filter(t=>t.life>0);
  for (const q of G.particles){ q.x+=q.vx*dt; q.y+=q.vy*dt; q.vx*=.94; q.vy*=.94; q.life-=dt; }
  G.particles=G.particles.filter(q=>q.life>0);
  for (const q of G.sparks){ q.x+=q.vx*dt; q.y+=q.vy*dt; q.vy+=110*dt; q.life-=dt; }
  G.sparks=G.sparks.filter(q=>q.life>0);
  for (const c of G.confetti){
    c.x+=c.vx*dt; c.y+=c.vy*dt; c.vy+=52*dt; c.vx*=.995;
    c.rot+=c.vr*dt; c.life-=dt;
  }
  G.confetti=G.confetti.filter(c=>c.life>0 && c.y<H+40);
  G.winFx=Math.max(0,G.winFx-dt);
  if (!G.running) return;

  // ---- you beat him the moment you clear the mark
  if (G.score>=WIN_SCORE){ winRound(); return; }

  G.timeLeft-=dt;
  if (G.timeLeft<=0){ G.timeLeft=0; endGame("The round ran out"); return; }
  G.nagCool=Math.max(0,G.nagCool-dt);

  // ---- charge meter
  if (G.charging){
    G.power+=dt/CHARGE_TIME;
    if (G.power>=1){ G.power=1; G.charging=false; throwVolley(1.4); }
  }
  const p=G.player;
  if (G.charging){
    p.heave=G.power;
    p.face=Math.atan2(G.npc.y-p.y, G.npc.x-p.x);
  } else {
    p.heave=0;
    p.follow=Math.max(0,(p.follow||0)-dt*2.6);
  }
  if (!G.charging){
    let dx=0,dy=0;
    if (keys.has("ArrowLeft")||keys.has("KeyA"))  dx-=1;
    if (keys.has("ArrowRight")||keys.has("KeyD")) dx+=1;
    if (keys.has("ArrowUp")||keys.has("KeyW"))    dy-=1;
    if (keys.has("ArrowDown")||keys.has("KeyS"))  dy+=1;
    if (pointer.down){
      const ax=pointer.x-p.x, ay=pointer.y-p.y;
      if (Math.hypot(ax,ay)>12){ dx=ax; dy=ay; }
    }
    const L=Math.hypot(dx,dy);
    const spd=PLAYER_SPEED*(p.slow>0?.4:1)*(1-G.carry.length*.045);
    if (L>0){
      p.x+=dx/L*spd*dt; p.y+=dy/L*spd*dt;
      p.face=Math.atan2(dy,dx); p.step+=dt*(p.slow>0?5:11);
      p.moving=0.12;
    }
    p.moving=Math.max(0,(p.moving||0)-dt);
    p.x=clamp(p.x,FIELD.x0+p.r,FIELD.x1-p.r);
    p.y=clamp(p.y,FIELD.y0+p.r,FIELD.y1-p.r);
    pushOut(p);
  }
  p.slow=Math.max(0,p.slow-dt);
  p.shooCool=Math.max(0,p.shooCool-dt);
  for (const q of POOPS){
    q.cool=Math.max(0,q.cool-dt);
    if (q.cool<=0 && Math.hypot(p.x-q.x,p.y-q.y)<q.r+p.r-6) stepInIt(q);
  }

  // ---- balls
  G.spawnT-=dt;
  const loose=G.balls.filter(b=>!b.dead && b.mode!=="bank").length;
  if (G.spawnT<=0 && loose<MAX_LOOSE && G.npc.windup<=0 && !(G.npc.throwT>0)){ npcServe(); G.spawnT=SPAWN_EVERY; }

  for (const b of G.balls){
    if (b.dead) continue;
    b.age+=dt;
    if (b.arcs.length){
      const a=b.arcs[0]; a.t+=dt/a.dur;
      const t=clamp(a.t,0,1);
      b.x=lerp(a.sx,a.tx,t); b.y=lerp(a.sy,a.ty,t); b.z=Math.sin(Math.PI*t)*a.height;
      b.spin+=dt*15;
      if (a.t>=1){
        b.arcs.shift();
        if (!b.arcs.length){
          b.z=0;
          if (b.mode==="bank"){ bankBall(b); b.dead=true; }
          else b.mode="loose";
        }
      }
    }
    b.trail.push({x:b.x,y:b.y-b.z,life:1});
    if (b.trail.length>14) b.trail.shift();
    for (const s of b.trail) s.life-=dt*3.4;
    b.trail=b.trail.filter(s=>s.life>0);

    // pick-ups
    if (b.mode!=="bank" && !b.dead){
      if (G.carry.length<CARRY_MAX && b.z<70 && Math.hypot(p.x-b.x,p.y-b.y)<p.r+15){
        G.carry.push(b.kind); b.dead=true;
        sfx.pick(b.kind);
        sparkle(b.x,b.y,KINDS[b.kind].rim,7);
        G.toasts.push({text:KINDS[b.kind].label,color:KINDS[b.kind].rim,x:b.x,y:b.y-22,life:.8});
      }
    }
  }
  G.balls=G.balls.filter(b=>!b.dead);

  // ---- a bone turns up now and then; grab it and Bernard goes chewing
  G.boneT-=dt;
  if (!G.bone && G.boneT<=0){
    const t=clearSpot(rand(FIELD.x0+80,FIELD.x1-80),rand(FIELD.y0+90,FIELD.y1-60),30);
    G.bone={x:t.x,y:t.y,life:BONE_LIFE,bob:0};
    G.boneT=BONE_EVERY;
  }
  if (G.bone){
    G.bone.life-=dt; G.bone.bob+=dt*4;
    if (G.bone.life<=0) G.bone=null;
    else if (Math.hypot(p.x-G.bone.x,p.y-G.bone.y)<p.r+18){
      // toss it to whichever far corner is emptiest, and he's off after it
      const corners=[{x:FIELD.x0+60,y:FIELD.y0+70},{x:FIELD.x1-60,y:FIELD.y0+70},{x:FIELD.x1-60,y:FIELD.y1-50}];
      let best=corners[0],bd=-1;
      for (const c of corners){ const dd=dist(c,G.npc)+dist(c,p)*.5; if (dd>bd){ bd=dd; best=c; } }
      G.chewAt=clearSpot(best.x,best.y,26);
      G.dog.chew=CHEW_TIME+dist(G.dog,G.chewAt)/240;
      G.dog.gloat=0; G.dog.delay=0;
      G.bone=null;
      sfx.perfect();
      sparkle(p.x,p.y-20,"#fff6d8",10);
      toast("BONE! HE'S BUSY","#fff6d8");
      G.dog.bark={text:"Bone!",life:1.2};
    }
  }

  // ---- friend by the wall
  const n=G.npc;
  n.wave=Math.max(0,n.wave-dt*1.6);
  n.windup=Math.max(0,n.windup-dt);
  n.throwT=Math.max(0,(n.throwT||0)-dt);
  {
    const ax=n.hx-n.x, ay=n.hy-n.y, L=Math.hypot(ax,ay);
    if (L>4){ n.x+=ax/L*NPC_SPEED*dt; n.y+=ay/L*NPC_SPEED*dt; n.step+=dt*10; n.face=Math.atan2(ay,ax); n.moving=0.12; }
    n.moving=Math.max(0,(n.moving||0)-dt);
  }

  // ---- Bernard
  const d=G.dog;
  d.chat=Math.max(0,(d.chat||0)-dt);
  const nearP=dist(d,p);
  const excited=nearP<200 || !!d.hasBall || (d.bark&&d.bark.life>0);
  d.wag+=dt*(excited?16:9);
  if (d.bark){ d.bark.life-=dt; if (d.bark.life<=0) d.bark=null; }
  d.delay=Math.max(0,d.delay-dt);
  d.carryT=Math.max(0,d.carryT-dt);
  if (d.carryT<=0) d.hasBall=null;

  d.chew=Math.max(0,d.chew-dt);
  if (d.chew<=0) G.chewAt=null;
  let target=null, speed=dogSpeed();
  if (d.chew>0 && G.chewAt){
    target=G.chewAt; speed=250;                           // beelines for the bone, then gnaws it
    if (dist(d,G.chewAt)<8){ target=null; d.phase+=dt*4; }
  } else if (d.hasBall && d.gloat>0){
    target=null;                                          // sits and gloats
    d.phase+=dt*3;
  } else if (d.hasBall){
    const ang=G.t*2.3;
    target={ x:W/2+Math.cos(ang)*250, y:(FIELD.y0+FIELD.y1)/2+Math.sin(ang)*135 };
    speed=236;
  } else if (G.carry.length && dist(d,p)<300){
    target={x:p.x,y:p.y}; speed*=.86;                    // he comes for your armful
    if (d.chat<=0 && nearP<240){
      d.bark={text:["Mine!","Gimme!","Hey!"][Math.floor(rand(0,3))],life:1.1};
      d.chat=2.6;
    }
  } else {
    let best=null,bd=1e9;
    for (const b of G.balls){
      if (b.mode==="bank") continue;
      const a=b.arcs[0];
      const tx=a?a.tx:b.x, ty=a?a.ty:b.y;
      const dd=Math.hypot(tx-d.x,ty-d.y);
      if (dd<bd){ bd=dd; best={x:tx,y:ty}; }
    }
    if (!G.carry.length && nearP<240 && (!best || bd>170)){
      const ang=G.t*1.8;
      target={ x:p.x+Math.cos(ang)*74, y:p.y+Math.sin(ang*1.25)*50 };
      speed=168;
      if (d.chat<=0){
        d.bark={text:["Play!","Throw one!","C'mon!","Hey!"][Math.floor(rand(0,4))],life:1.25};
        d.chat=3.2;
      }
    } else {
      target = best || {x:p.x,y:p.y};
      if (!best) speed*=.8;
    }
  }
  if (target && d.delay<=0){
    const ax=target.x-d.x, ay=target.y-d.y, L=Math.hypot(ax,ay);
    if (L>2){ d.x+=ax/L*speed*dt; d.y+=ay/L*speed*dt; d.face=Math.atan2(ay,ax); d.phase+=dt*13; d.moving=0.12; }
    d.moving=Math.max(0,(d.moving||0)-dt);
    d.x=clamp(d.x,FIELD.x0+d.r,FIELD.x1-d.r);
    d.y=clamp(d.y,FIELD.y0+d.r,FIELD.y1-d.r);
    pushOut(d);
    if (nearP<140 && !d.hasBall && !G.carry.length) d.face=Math.atan2(p.y-d.y, p.x-d.x);
  }
  if (!d.hasBall && d.delay<=0 && d.chew<=0){
    if (G.carry.length && dist(d,p)<d.r+p.r+4) dogRobsPlayer();
    else {
      for (const b of G.balls){
        if (b.mode==="bank"||b.dead) continue;
        if (b.z<78 && Math.hypot(d.x-b.x,d.y-b.y)<d.r+16){ dogTakes(b); break; }
      }
      G.balls=G.balls.filter(b=>!b.dead);
    }
  }

  // ---- Laura
  const la=G.laura;
  la.sweep+=dt*7;
  if (la.bark){ la.bark.life-=dt; if (la.bark.life<=0) la.bark=null; }
  if (la.nap==null) la.nap=6;
  const nearDoor=Math.hypot(p.x-DOOR.x,p.y-DOOR.y);
  const lauraStep=(tx,ty,spd)=>{
    const ax=tx-la.x, ay=ty-la.y, L=Math.hypot(ax,ay);
    if (L>6){ la.x+=ax/L*spd*dt; la.y+=ay/L*spd*dt; la.step+=dt*9; la.face=Math.atan2(ay,ax); }
    else la.step+=dt*2;
    la.x=clamp(la.x,FIELD.x0+20,FIELD.x1-20);
    la.y=clamp(la.y,FIELD.y0+20,FIELD.y1-20);
    return L;
  };
  if (la.mode==="inside"){
    la.x=DOOR.x; la.y=DOOR.y;
    if (nearDoor<DOOR_R){
      la.warn+=dt;
      if (la.warn>.9){
        la.mode="out"; la.patience=7;
        la.bark={text:"Hey! Not by the house!",life:2.2};
        beep(520,.12,"square",.045);
      }
    } else {
      la.warn=Math.max(0,la.warn-dt*.8);
      la.nap-=dt;
      if (la.nap<=0){
        la.mode="stroll"; la.patience=9; la.dwell=0; la.leg=0;
        la.tx=360+Math.random()*280; la.ty=280+Math.random()*160;
        la.nap=12+Math.random()*8;
        la.bark={text:["I'm coming out!","Bernard!","Kids, careful!"][Math.floor(rand(0,3))],life:1.8};
      }
    }
  } else if (la.mode==="stroll"){
    la.patience-=dt;
    if (nearDoor<DOOR_R*0.85){
      la.mode="out"; la.patience=6;
      la.bark={text:"Hey! Not by the house!",life:1.8};
    } else if (lauraStep(la.tx,la.ty,LAURA_SPEED*0.72)<10){
      la.dwell=(la.dwell||1.3)-dt;
      if (la.dwell<=0){
        if (!la.leg){
          la.leg=1; la.dwell=1.2;
          la.tx=clamp(la.tx+rand(-180,180),120,820);
          la.ty=clamp(la.ty+rand(-80,120),260,520);
        } else la.mode="returning";
      }
    }
    if (la.patience<=0) la.mode="returning";
  } else if (la.mode==="out"){
    la.patience-=dt;
    const L=lauraStep(p.x,p.y,LAURA_SPEED);
    if (L<la.r+p.r+8 && p.shooCool<=0) lauraShoos();
    if (la.patience<=0) la.mode="returning";
  } else {
    if (lauraStep(DOOR.x,DOOR.y,LAURA_SPEED*0.8)<8){ la.step+=dt*1.6; la.mode="inside"; la.warn=0; la.x=DOOR.x; la.y=DOOR.y; }
  }
}

// ---------------------------------------------------------------- backdrop
const bg=document.createElement("canvas"); bg.width=W; bg.height=H;
const bx=bg.getContext("2d");
function seeded(n){ let s=n; return ()=>((s=(s*9301+49297)%233280)/233280); }

function glossyBrick(c,x0,y0,w,h){
  const g=c.createLinearGradient(0,y0,0,y0+h);
  g.addColorStop(0,"#c99873"); g.addColorStop(.5,"#ab7a58"); g.addColorStop(1,"#8a5c3e");
  c.fillStyle=g; c.fillRect(x0,y0,w,h);
  c.strokeStyle="rgba(255,255,255,.13)"; c.lineWidth=1;
  for (let y=y0+5;y<y0+h;y+=6){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+w,y); c.stroke(); }
  c.strokeStyle="rgba(70,38,26,.2)";
  let row=0;
  for (let y=y0+5;y<y0+h;y+=6){
    const off=(row++%2)?0:12;
    for (let x=x0+off;x<x0+w;x+=24){ c.beginPath(); c.moveTo(x,y-6); c.lineTo(x,y); c.stroke(); }
  }
}
function stoneCap(c,x,y,w,h){
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,"#fdf6e2"); g.addColorStop(.45,"#ddd0b2"); g.addColorStop(1,"#b3a488");
  c.fillStyle=g; c.beginPath(); c.roundRect(x,y,w,h,3); c.fill();
}
function tuft(c,x,y,s,col){
  c.strokeStyle=col; c.lineWidth=2.2*s; c.lineCap="round";
  for (const dx of [-4,0,4]){
    c.beginPath(); c.moveTo(x+dx*s,y); c.quadraticCurveTo(x+dx*s*1.5,y-5*s,x+dx*s*2.1,y-9*s); c.stroke();
  }
}
function bush(c,x,y,s){
  softShadow(c,x+5,y+5,20*s,9*s,.3);
  for (const [dx,dy,r,l,dk] of [[-11,0,13,"#63b93c","#2f7a23"],[11,1,12,"#59ad35","#28691e"],[0,-8,15,"#79d24a","#3a8c28"]]){
    const g=c.createRadialGradient(x+dx*s-r*.4*s,y+dy*s-r*.5*s,r*.1*s,x+dx*s,y+dy*s,r*1.05*s);
    g.addColorStop(0,l); g.addColorStop(1,dk);
    c.fillStyle=g; c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,Math.PI*2); c.fill();
  }
}
function chairArt(c,ch){
  c.save(); c.translate(ch.x,ch.y); c.scale(1.75,1.75);
  softShadow(c,10,10,24,13,.34);
  c.rotate(ch.a);
  const back=c.createLinearGradient(0,-24,0,6);
  back.addColorStop(0,"#f4ead2"); back.addColorStop(1,"#c4b493");
  c.fillStyle=back;
  c.beginPath(); c.moveTo(-15,-4); c.quadraticCurveTo(0,-26,15,-4); c.lineTo(11,5); c.lineTo(-11,5); c.closePath(); c.fill();
  c.strokeStyle="rgba(120,100,70,.5)"; c.lineWidth=1.5;
  for (let i=-2;i<=2;i++){ c.beginPath(); c.moveTo(i*5.4,4); c.lineTo(i*6.8,-16+Math.abs(i)*3.6); c.stroke(); }
  const seat=c.createLinearGradient(0,3,0,20);
  seat.addColorStop(0,"#fff6e2"); seat.addColorStop(1,"#cbbb99");
  c.fillStyle=seat; c.beginPath(); c.roundRect(-12,3,24,17,4); c.fill();
  c.strokeStyle="rgba(120,100,70,.4)";
  for (let i=0;i<3;i++){ c.beginPath(); c.moveTo(-11,8+i*4); c.lineTo(11,8+i*4); c.stroke(); }
  c.fillStyle="#d6c7a5";
  c.beginPath(); c.roundRect(-18,2,6,16,3); c.fill();
  c.beginPath(); c.roundRect(12,2,6,16,3); c.fill();
  c.restore();
}

function bakeBackground(){
  const R=seeded(20260808);

  // sky
  const sky=bx.createLinearGradient(0,0,0,120);
  sky.addColorStop(0,"#2f8fd8"); sky.addColorStop(.55,"#77bfe8"); sky.addColorStop(1,"#cfeaf6");
  bx.fillStyle=sky; bx.fillRect(0,0,W,120);

  // neighbourhood roofs
  for (let rank=1;rank>=0;rank--){
    const baseY=rank?60:80, h=rank?16:27;
    let x=-40;
    while(x<W+50){
      const w=44+R()*46;
      const g=bx.createLinearGradient(0,baseY-h,0,baseY);
      if (rank){ g.addColorStop(0,"#b9b6b2"); g.addColorStop(1,"#918e8a"); }
      else { g.addColorStop(0,"#9d9a96"); g.addColorStop(1,"#726f6c"); }
      bx.fillStyle=g;
      bx.beginPath();
      bx.moveTo(x,baseY); bx.lineTo(x+w*.3,baseY-h-R()*7);
      bx.lineTo(x+w*.7,baseY-h-R()*7); bx.lineTo(x+w,baseY); bx.closePath(); bx.fill();
      bx.fillStyle="rgba(255,255,255,.2)"; bx.fillRect(x+w*.3,baseY-h-2,w*.4,2);
      if (!rank&&R()>.78){ bx.fillStyle="#a8735c"; bx.fillRect(x+w*.55,baseY-h-10,6,10); }
      x+=w*.8;
    }
  }
  // far wall + road
  glossyBrick(bx,0,82,W,16);
  stoneCap(bx,0,79,W,4);
  bx.fillStyle="#7fa84e"; bx.fillRect(0,98,W,10);
  const road=bx.createLinearGradient(0,108,0,146);
  road.addColorStop(0,"#e2e2dc"); road.addColorStop(1,"#c2c2bc");
  bx.fillStyle=road; bx.fillRect(0,108,W,38);
  bx.strokeStyle="rgba(120,120,112,.5)"; bx.lineWidth=1;
  for (let x=0;x<W;x+=96){ bx.beginPath(); bx.moveTo(x,108); bx.lineTo(x,146); bx.stroke(); }
  bx.beginPath(); bx.moveTo(0,127); bx.lineTo(W,127); bx.stroke();
  bx.fillStyle="#a35a4e"; bx.fillRect(286,113,206,12);
  bx.fillStyle="rgba(255,255,255,.2)"; bx.fillRect(286,113,206,2);
  bx.fillStyle="#f6f6f0";
  for (let x=16;x<W;x+=78) bx.fillRect(x,143,46,3);
  bx.fillStyle="#84ac52"; bx.fillRect(0,146,W,10);

  // little trees along the verge
  for (const tx of [70,196,330,468,604,742,862]){
    bx.strokeStyle="#7a5f3c"; bx.lineWidth=3; bx.lineCap="round";
    bx.beginPath(); bx.moveTo(tx,152); bx.lineTo(tx,138); bx.stroke();
    for (const [dx,dy,r,l,dk] of [[0,-22,11,"#7fd44e","#39892a"],[-7,-15,8,"#6cc340","#2f7a23"],[7,-16,8.5,"#6cc340","#2f7a23"]]){
      const g=bx.createRadialGradient(tx+dx-r*.4,152+dy-r*.5,r*.1,tx+dx,152+dy,r*1.05);
      g.addColorStop(0,l); g.addColorStop(1,dk);
      bx.fillStyle=g; bx.beginPath(); bx.arc(tx+dx,152+dy,r,0,Math.PI*2); bx.fill();
    }
  }

  // the back yard wall
  glossyBrick(bx,0,CAP_TOP+9,W,WALL_BOTTOM-CAP_TOP-9);
  for (let x=62;x<W+60;x+=142){
    glossyBrick(bx,x-13,CAP_TOP+4,28,WALL_BOTTOM-CAP_TOP-4);
    const sg=bx.createLinearGradient(0,CAP_TOP+20,0,CAP_TOP+44);
    sg.addColorStop(0,"#b4a992"); sg.addColorStop(1,"#847a66");
    bx.fillStyle=sg; bx.beginPath(); bx.roundRect(x-7,CAP_TOP+20,17,24,3); bx.fill();
    bx.fillStyle="rgba(255,255,255,.3)"; bx.fillRect(x-7,CAP_TOP+20,17,4);
    stoneCap(bx,x-17,CAP_TOP-5,38,13);
  }
  stoneCap(bx,0,CAP_TOP,W,10);
  bx.fillStyle="rgba(0,0,0,.2)"; bx.fillRect(0,WALL_BOTTOM-5,W,5);
  const ws=bx.createLinearGradient(0,WALL_BOTTOM,0,WALL_BOTTOM+34);
  ws.addColorStop(0,"rgba(18,52,20,.42)"); ws.addColorStop(1,"rgba(18,52,20,0)");
  bx.fillStyle=ws; bx.fillRect(0,WALL_BOTTOM,W,34);

  // ---- the lawn: layered color, not a flat fill
  const lawn=bx.createLinearGradient(0,WALL_BOTTOM,0,H);
  lawn.addColorStop(0,"#2f6a28"); lawn.addColorStop(.35,"#4c9a38"); lawn.addColorStop(.7,"#3e862c"); lawn.addColorStop(1,"#2c6424");
  bx.fillStyle=lawn; bx.fillRect(0,WALL_BOTTOM,W,H-WALL_BOTTOM);
  const crown=bx.createRadialGradient(420,500,30,480,520,520);
  crown.addColorStop(0,"rgba(168,214,92,.42)"); crown.addColorStop(1,"rgba(168,214,92,0)");
  bx.fillStyle=crown; bx.fillRect(0,WALL_BOTTOM,W,H-WALL_BOTTOM);
  for (let i=0;i<420;i++){
    const x=R()*W, y=WALL_BOTTOM+R()*(H-WALL_BOTTOM);
    const shade=R();
    bx.fillStyle=shade<.33?"rgba(24,70,22,.28)":shade<.66?"rgba(186,220,96,.22)":"rgba(90,150,48,.18)";
    bx.beginPath(); bx.ellipse(x,y,8+R()*28,3+R()*8,R()*Math.PI,0,Math.PI*2); bx.fill();
  }
  for (let i=0;i<700;i++){
    const x=R()*W, y=WALL_BOTTOM+8+R()*(H-WALL_BOTTOM-8);
    const h=5+R()*9, lean=(R()-.5)*3.2;
    bx.strokeStyle=R()>.55?"rgba(214,236,120,.55)":"rgba(28,82,26,.45)";
    bx.lineWidth=R()>.7?1.4:1;
    bx.beginPath(); bx.moveTo(x,y); bx.quadraticCurveTo(x+lean*.4,y-h*.6,x+lean,y-h); bx.stroke();
  }
  const dry=bx.createRadialGradient(PIT.x-10,PIT.y+50,20,PIT.x-10,PIT.y+50,220);
  dry.addColorStop(0,"rgba(196,168,96,.55)"); dry.addColorStop(1,"rgba(196,168,96,0)");
  bx.fillStyle=dry; bx.fillRect(0,WALL_BOTTOM,W,H-WALL_BOTTOM);
  // decorative bushes hugging the wall
  for (const bxp of [72,300,830]) bush(bx,bxp,WALL_BOTTOM+16,.85);

  // ---- late-afternoon sun raking in from the left, like Bernard's photo
  const sun=bx.createLinearGradient(0,WALL_BOTTOM,W*.85,H);
  sun.addColorStop(0,"rgba(255,206,116,.30)");
  sun.addColorStop(.42,"rgba(255,196,104,.13)");
  sun.addColorStop(1,"rgba(255,190,96,0)");
  bx.fillStyle=sun; bx.fillRect(0,WALL_BOTTOM,W,H-WALL_BOTTOM);
  // and warming the top of the brick
  const warm=bx.createLinearGradient(0,CAP_TOP-8,0,WALL_BOTTOM);
  warm.addColorStop(0,"rgba(255,214,132,.34)");
  warm.addColorStop(1,"rgba(255,196,104,.05)");
  bx.fillStyle=warm; bx.fillRect(0,CAP_TOP-8,W,WALL_BOTTOM-CAP_TOP+8);
  // long cool shadows stretching off to the right
  const cool=bx.createLinearGradient(W,WALL_BOTTOM,W*.45,H);
  cool.addColorStop(0,"rgba(24,52,60,.22)");
  cool.addColorStop(1,"rgba(24,52,60,0)");
  bx.fillStyle=cool; bx.fillRect(0,WALL_BOTTOM,W,H-WALL_BOTTOM);

  // poop piles
  for (const q of POOPS){
    softShadow(bx,q.x+4,q.y+6,15,7,.34);
    for (const [dx,dy,rx,ry,l,dk] of [[0,3,12,6.5,"#8a6236","#4c3318"],[1,-1.5,9.5,5.5,"#9a7040","#563a1c"],[2,-5.5,7,4.2,"#a87b48","#5f4120"]]){
      const g=bx.createLinearGradient(q.x+dx-rx,q.y+dy-ry,q.x+dx,q.y+dy+ry);
      g.addColorStop(0,l); g.addColorStop(1,dk);
      bx.fillStyle=g; bx.beginPath(); bx.ellipse(q.x+dx,q.y+dy,rx,ry,0,0,Math.PI*2); bx.fill();
    }
    bx.fillStyle="rgba(255,255,255,.22)";
    bx.beginPath(); bx.ellipse(q.x,q.y-7,3.4,2,0,0,Math.PI*2); bx.fill();
  }

  // side fences
  for (const side of [0,1]){
    const x0=side?W-FENCE_W:0;
    const g=bx.createLinearGradient(x0,0,x0+FENCE_W,0);
    if (side){ g.addColorStop(0,"#7d5c34"); g.addColorStop(1,"#a5824f"); }
    else { g.addColorStop(0,"#a5824f"); g.addColorStop(1,"#7d5c34"); }
    bx.fillStyle=g; bx.fillRect(x0,CAP_TOP-6,FENCE_W,H-CAP_TOP+6);
    bx.strokeStyle="rgba(0,0,0,.26)"; bx.lineWidth=1.6;
    for (let x=x0+5;x<x0+FENCE_W;x+=7){ bx.beginPath(); bx.moveTo(x,CAP_TOP-6); bx.lineTo(x,H); bx.stroke(); }
    bx.fillStyle="#c29a5e"; bx.fillRect(x0,CAP_TOP-6,FENCE_W,6);
    bx.fillStyle="rgba(0,0,0,.18)"; bx.fillRect(x0,320,FENCE_W,7);
    const fs=bx.createLinearGradient(side?x0:x0+FENCE_W,0,side?x0-28:x0+FENCE_W+28,0);
    fs.addColorStop(0,"rgba(18,52,20,.34)"); fs.addColorStop(1,"rgba(18,52,20,0)");
    bx.fillStyle=fs; bx.fillRect(side?x0-28:x0+FENCE_W,WALL_BOTTOM,28,H-WALL_BOTTOM);
  }

  // fire pit ring
  for (const ch of CHAIRS) chairArt(bx,ch);
  softShadow(bx,PIT.x+9,PIT.y+10,PIT.r+6,PIT.r*.7,.36);
  const ring=bx.createLinearGradient(0,PIT.y-PIT.r,0,PIT.y+PIT.r);
  ring.addColorStop(0,"#5a5a56"); ring.addColorStop(1,"#2c2c2a");
  bx.fillStyle=ring; bx.beginPath(); bx.ellipse(PIT.x,PIT.y,PIT.r,PIT.r*.64,0,0,Math.PI*2); bx.fill();
  const top=bx.createRadialGradient(PIT.x-10,PIT.y-8,4,PIT.x,PIT.y,PIT.r);
  top.addColorStop(0,"#f5bd6a"); top.addColorStop(1,"#c2842f");
  bx.fillStyle=top; bx.beginPath(); bx.ellipse(PIT.x,PIT.y,PIT.r-5,PIT.r*.64-4,0,0,Math.PI*2); bx.fill();
  bx.strokeStyle="rgba(255,255,255,.25)"; bx.lineWidth=1.5;
  bx.beginPath(); bx.ellipse(PIT.x,PIT.y,PIT.r-11,PIT.r*.64-8,0,0,Math.PI*2); bx.stroke();

  // house roof corner
  softShadow(bx,ROOF.w-30,ROOF.y+70,120,90,.4);
  const rf=bx.createLinearGradient(0,ROOF.y-30,ROOF.w,H);
  rf.addColorStop(0,"#726d67"); rf.addColorStop(1,"#454240");
  bx.fillStyle=rf;
  bx.beginPath(); bx.moveTo(0,ROOF.y-30); bx.lineTo(ROOF.w,ROOF.y+36); bx.lineTo(ROOF.w,H); bx.lineTo(0,H); bx.closePath(); bx.fill();
  bx.strokeStyle="rgba(0,0,0,.24)"; bx.lineWidth=2.4;
  for (let i=0;i<9;i++){
    const o=i*18;
    bx.beginPath(); bx.moveTo(0,ROOF.y-30+o); bx.lineTo(ROOF.w,ROOF.y+36+o); bx.stroke();
  }
  const gut=bx.createLinearGradient(0,ROOF.y-36,0,ROOF.y+44);
  gut.addColorStop(0,"#f2f4ee"); gut.addColorStop(1,"#b9bdb5");
  bx.fillStyle=gut;
  bx.beginPath(); bx.moveTo(0,ROOF.y-36); bx.lineTo(ROOF.w+8,ROOF.y+32);
  bx.lineTo(ROOF.w+8,ROOF.y+44); bx.lineTo(0,ROOF.y-24); bx.closePath(); bx.fill();
}

// ---------------------------------------------------------------- actors
function drawHuman(h,shirtL,shirtD,skin,capL,capD){
  const bob=Math.sin(h.step)*3.2;
  softShadow(ctx,h.x+9,h.y+19,20,9,.36);
  ctx.save(); ctx.translate(0,bob);
  const sw=Math.sin(h.step)*9;
  limb(ctx,h.x-5,h.y+13,h.x-5+sw,h.y+26,6.5,"#5a6b86","#33405a");
  limb(ctx,h.x+5,h.y+13,h.x+5-sw,h.y+26,6.5,"#5a6b86","#33405a");
  const g=ctx.createLinearGradient(h.x-11,h.y-4,h.x+8,h.y+18);
  g.addColorStop(0,shirtL); g.addColorStop(1,shirtD);
  ctx.save();
  ctx.translate(h.x,h.y+6);
  ctx.scale(1, 1+Math.sin(h.step*0.5)*0.04);
  ctx.translate(-h.x,-(h.y+6));
  ctx.fillStyle=g; ctx.beginPath(); ctx.roundRect(h.x-11,h.y-4,22,21,8); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.22)";
  ctx.beginPath(); ctx.roundRect(h.x-9,h.y-2,8,15,5); ctx.fill();
  ctx.restore();
  const waving=h.wave>.05;
  const a=waving?(-Math.PI/2-Math.sin(G.t*15)*h.wave*.95):h.face;
  if (!waving){
    limb(ctx,h.x-2,h.y+2,h.x-14,h.y+8+sw*.7,5.5,skin,"#a06b47");
  }
  limb(ctx,h.x+2,h.y+2,h.x+Math.cos(a)*16,h.y+Math.sin(a)*16+2-(waving?0:sw*.55),6,skin,"#a06b47");
  ctx.save();
  ctx.translate(Math.sin(h.step)*.8, Math.sin(h.step*0.9)*1.6);
  orb(ctx,h.x,h.y-13,10,skin,"#a06b47");
  const cg=ctx.createLinearGradient(0,h.y-24,0,h.y-12);
  cg.addColorStop(0,capL); cg.addColorStop(1,capD);
  ctx.fillStyle=cg;
  ctx.beginPath(); ctx.arc(h.x,h.y-15,10,Math.PI,0); ctx.fill();
  ctx.beginPath(); ctx.roundRect(h.x-10,h.y-16,20,4,2); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.3)";
  ctx.beginPath(); ctx.ellipse(h.x-4,h.y-20,3.5,2,-.5,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.restore();
}

// Painted characters. Legs are the real painted legs, shifted up from the hip
// only while walking, so standing still stays a clean picture.
function yardAnim(name, x, yCenter, w, h, flip, o){
  const im=SPR[name];
  if (!im) return;
  o=o||{};
  const walking=!!o.walking && o.legs && o.legs.length;
  const tail=o.tail;
  const ball=o.ball;
  const arm=o.arm||0;
  const lean=o.lean||0;
  if (!walking && !(tail && Math.abs(tail.rot)>0.02) && !ball && Math.abs(arm)<0.04 && Math.abs(lean)<0.02){
    drawSprC(name, x, yCenter, w, h, 0, flip);
    return;
  }
  const pad=Math.ceil(Math.max(w,h)*0.62);
  const oc=yardAnim.c||(yardAnim.c=document.createElement("canvas"));
  const ow=Math.ceil(w)+pad*2, oh=Math.ceil(h)+pad*2;
  if (oc.width!==ow || oc.height!==oh){ oc.width=ow; oc.height=oh; }
  const g=oc.getContext("2d");
  g.clearRect(0,0,ow,oh);
  g.drawImage(im, pad, pad, w, h);
  if (walking){
    const s=Math.sin(o.phase||0);
    o.legs.forEach((leg)=>{
      const rot=(leg.swing||0.4)*s;
      if (Math.abs(rot)<0.03) return;
      const ly=leg.y==null?leg.top:leg.y;
      const lh=leg.h==null?(1-ly):leg.h;
      const dx=pad+leg.x*w, dy=pad+ly*h, dw=leg.w*w, dh=lh*h;
      const ax=leg.ax==null?0.5:leg.ax, ay=leg.ay==null?0.08:leg.ay;
      const px=dx+dw*ax, py=dy+dh*ay;
      g.save();
      g.globalCompositeOperation="destination-out";
      g.fillStyle="#000";
      g.beginPath();
      g.rect(dx, dy+dh*0.16, dw, dh*0.84);
      g.arc(px, py, 7, 0, Math.PI*2);
      g.fill("evenodd");
      g.restore();
      g.save();
      g.translate(px, py);
      g.rotate(rot);
      g.drawImage(im, leg.x*im.naturalWidth, ly*im.naturalHeight, leg.w*im.naturalWidth, lh*im.naturalHeight, -dw*ax, -dh*ay, dw, dh);
      g.restore();
    });
  }
  if (o.keepTop){
    g.save();
    g.beginPath();
    g.rect(pad-8, pad-8, w+16, o.keepTop*h+4);
    g.clip();
    g.drawImage(im, pad, pad, w, h);
    g.restore();
  }
  if (o.armPart && Math.abs(arm)>0.04){
    const leg=o.armPart;
    const dx=pad+leg.x*w, dy=pad+leg.y*h, dw=leg.w*w, dh=leg.h*h;
    const ax=leg.ax==null?0.2:leg.ax, ay=leg.ay==null?0.15:leg.ay;
    const px=dx+dw*ax, py=dy+dh*ay;
    g.save();
    g.globalCompositeOperation="destination-out";
    g.fillStyle="#000";
    g.beginPath();
    g.rect(dx, dy+dh*0.18, dw, dh*0.82);
    g.arc(px, py, 6, 0, Math.PI*2);
    g.fill("evenodd");
    g.restore();
    g.save();
    g.translate(px, py);
    g.rotate(arm);
    g.drawImage(im, leg.x*im.naturalWidth, leg.y*im.naturalHeight, leg.w*im.naturalWidth, leg.h*im.naturalHeight, -dw*ax, -dh*ay, dw, dh);
    g.restore();
  }
  if (tail && Math.abs(tail.rot)>0.02){
    const dx=pad+tail.x*w, dy=pad+tail.y*h, dw=tail.w*w, dh=tail.h*h;
    const ax=tail.ax||0, ay=tail.ay==null?0.5:tail.ay;
    const px=dx+dw*ax, py=dy+dh*ay;
    g.save();
    g.globalCompositeOperation="destination-out";
    g.fillRect(dx+dw*0.18, dy, dw, dh);
    g.restore();
    g.save();
    g.translate(px, py);
    g.rotate(tail.rot);
    g.drawImage(im, tail.x*im.naturalWidth, tail.y*im.naturalHeight, tail.w*im.naturalWidth, tail.h*im.naturalHeight, -dw*ax, -dh*ay, dw, dh);
    g.restore();
  }
  if (ball && BALL_SPR[ball.kind]){
    const r=ball.r||8;
    const bx=pad+ball.x*w, by=pad+ball.y*h;
    g.drawImage(BALL_SPR[ball.kind], bx-r*0.2, by-r*0.55, r*1.35, r*1.35);
  }
  ctx.save();
  ctx.translate(x, yCenter);
  if (flip) ctx.scale(-1,1);
  if (lean) ctx.rotate(lean);
  else if (walking) ctx.rotate(Math.sin(o.phase||0)*0.04);
  ctx.drawImage(oc, -w/2-pad, -h/2-pad);
  ctx.restore();
}
function throwPose(h){
  const heave=h.heave||0, follow=h.follow||0, t=h.throwT||0;
  if (heave>0.02) return { arm:-1.25*heave, lean:-0.22*heave };
  if (follow>0.02) return { arm:1.5*follow, lean:0.34*follow };
  if (t>0.02){
    const u=1-t/0.5;
    if (u<0.42){ const k=u/0.42; return { arm:-1.2*k, lean:-0.2*k }; }
    const f=Math.sin(Math.min(1,(u-0.42)/0.58)*Math.PI);
    return { arm:1.55*f, lean:0.36*f };
  }
  return null;
}
function gaitDraw(name, x, yCenter, w, h, flip, o){
  const im=SPR[name];
  if (!im) return;
  o=o||{};
  const parts=(o.parts||[]).filter(p=>Math.abs(p.rot)>0.035);
  if (!parts.length){ drawSprC(name, x, yCenter, w, h, o.lean||0, flip); return; }
  const pad=Math.ceil(Math.max(w,h)*0.5);
  const oc=gaitDraw.oc||(gaitDraw.oc=document.createElement("canvas"));
  const ow=Math.ceil(w)+pad*2, oh=Math.ceil(h)+pad*2;
  if (oc.width!==ow || oc.height!==oh){ oc.width=ow; oc.height=oh; }
  const g=oc.getContext("2d");
  g.clearRect(0,0,ow,oh);
  g.imageSmoothingEnabled=true;
  g.drawImage(im, pad, pad, w, h);
  const sw=im.naturalWidth, sh=im.naturalHeight;
  const tc=gaitDraw.tc||(gaitDraw.tc=document.createElement("canvas"));
  const blit=(p)=>{
    const dw=Math.max(2,p.w*w), dh=Math.max(2,p.h*h);
    const tw=Math.ceil(dw)+8, th=Math.ceil(dh)+8;
    if (tc.width<tw || tc.height<th){ tc.width=Math.max(tc.width,tw,8); tc.height=Math.max(tc.height,th,8); }
    const tg=tc.getContext("2d");
    tg.clearRect(0,0,tw,th);
    tg.drawImage(im, p.x*sw, p.y*sh, p.w*sw, p.h*sh, 4, 4, dw, dh);
    return {dw,dh,tw,th};
  };
  for (const p of parts){
    const b=blit(p);
    g.save();
    g.globalCompositeOperation="destination-out";
    g.drawImage(tc, 0, 0, b.tw, b.th, pad+p.x*w-4, pad+p.y*h-4, b.tw, b.th);
    g.restore();
  }
  if (o.keep!=null){
    g.save();
    g.beginPath();
    g.rect(0, 0, ow, pad+o.keep*h);
    g.clip();
    g.drawImage(im, pad, pad, w, h);
    g.restore();
  }
  for (const p of parts){
    const b=blit(p);
    const ax=p.ax==null?0.5:p.ax, ay=p.ay==null?0:p.ay;
    g.save();
    g.translate(pad+(p.x+p.w*ax)*w, pad+(p.y+p.h*ay)*h);
    g.rotate(p.rot);
    g.drawImage(tc, 0, 0, b.tw, b.th, -b.dw*ax-4, -b.dh*ay-4, b.tw, b.th);
    g.restore();
  }
  ctx.save();
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality="high";
  ctx.translate(x, yCenter);
  if (flip) ctx.scale(-1,1);
  if (o.lean) ctx.rotate(o.lean);
  ctx.drawImage(oc, -w/2-pad, -h/2-pad);
  ctx.restore();
}
function drawYardKid(h,name,shirtL,shirtD,capL,capD){
  if (!sprReady(name)){ drawHuman(h,shirtL,shirtD,"#e0a877",capL,capD); return; }
  const pose=throwPose(h);
  const walk=!pose && (h.moving||0)>0;
  const bob=walk ? Math.abs(Math.sin(h.step))*5 : 0;
  const lean=pose ? Math.max(-0.14, Math.min(0.18, (pose.lean||0)*0.22)) : (walk ? Math.sin(h.step)*0.045 : 0);
  const im=SPR[name];
  const hh=112, ww=hh*(im.naturalWidth/im.naturalHeight);
  const footY=h.y+18;
  const flip=Math.cos(h.face)<-.01;
  const girl=name.indexOf("Giulia")>=0 || name.indexOf("giulia")>=0;
  const s=Math.sin(h.step||0);
  const parts=[];
  if (walk){
    const legs=girl
      ? [{x:0.16,y:0.76,w:0.22,h:0.22,ax:0.5,ay:0},{x:0.50,y:0.76,w:0.18,h:0.22,ax:0.45,ay:0}]
      : [{x:0.06,y:0.76,w:0.26,h:0.22,ax:0.55,ay:0},{x:0.56,y:0.74,w:0.26,h:0.24,ax:0.4,ay:0}];
    parts.push(Object.assign({rot:s*0.6}, legs[0]));
    parts.push(Object.assign({rot:-s*0.6}, legs[1]));
    parts.push(Object.assign({rot:-s*0.45}, girl
      ? {x:0.05,y:0.48,w:0.14,h:0.16,ax:1,ay:0.1}
      : {x:0.00,y:0.40,w:0.15,h:0.16,ax:1,ay:0.12}));
  }
  if (pose){
    parts.push(Object.assign({rot:Math.max(-0.85, Math.min(0.95, pose.arm))}, girl
      ? {x:0.04,y:0.46,w:0.16,h:0.18,ax:1,ay:0.05}
      : {x:0.00,y:0.38,w:0.16,h:0.18,ax:1,ay:0.08}));
  }
  softShadow(ctx, h.x+6, footY+2, ww*0.38, 8, .28);
  gaitDraw(name, h.x, footY-hh/2-bob, ww, hh, flip, {
    parts, lean, keep: girl?0.44:0.34
  });
}

// fringe strokes that read as long fur along an edge
// A soft feathered rim. This used to throw strokes outward, which read as
// spines on screen, so it now hugs the silhouette instead of poking out of it.
function fur(c,x,y,rx,ry,n,len,col,spread,phase){
  c.save();
  c.strokeStyle=col; c.lineWidth=Math.max(2.2,len*.4); c.lineCap="round";
  c.globalAlpha=.5;
  for(let i=0;i<n;i++){
    const a=phase+(i/n)*spread, a2=phase+((i+1)/n)*spread, am=(a+a2)/2;
    c.beginPath();
    c.moveTo(x+Math.cos(a)*rx*.93, y+Math.sin(a)*ry*.93);
    c.quadraticCurveTo(x+Math.cos(am)*rx*1.02, y+Math.sin(am)*ry*1.02,
                       x+Math.cos(a2)*rx*.93,  y+Math.sin(a2)*ry*.93);
    c.stroke();
  }
  c.restore();
}

function drawDog(d,tnow){
  d=d||G.dog; tnow=(tnow===undefined)?G.t:tnow;
  const bob=Math.sin(d.phase)*2.6;
  softShadow(ctx,d.x+11,d.y+20,29,11,.4);
  if (sprReady("hopBernard")){
    const flip=Math.cos(d.face)>.01;          // the painting faces left
    const im=SPR.hopBernard, hh=104, ww=hh*(im.naturalWidth/im.naturalHeight);
    const walking=(d.moving||0)>0;
    const excited=(d.hasBall || (d.bark&&d.bark.life>0) || (G&&G.player&&dist(d,G.player)<200));
    const bob=walking ? Math.sin(d.phase)*2.2 : 0;
    const bounce=excited ? Math.abs(Math.sin(d.wag))*5 : Math.abs(Math.sin(d.wag))*1.2;
    const cy=d.y+18-hh/2+bob-bounce;
    const wag=Math.sin(d.wag)*(excited?0.65:0.4);
    const gs=Math.sin(d.phase);
    const parts=[
      {x:0.76,y:0.50,w:0.22,h:0.22,ax:0,ay:0.55, rot:wag}
    ];
    if (walking){
      parts.push({x:0.12,y:0.76,w:0.26,h:0.20,ax:0.5,ay:0, rot:gs*0.45});
      parts.push({x:0.50,y:0.76,w:0.24,h:0.20,ax:0.4,ay:0, rot:-gs*0.4});
    }
    gaitDraw("hopBernard", d.x, cy, ww, hh, flip, { parts, keep:0.48 });
    if (d.hasBall && BALL_SPR[d.hasBall]){
      ctx.save();
      ctx.translate(d.x, cy);
      if (flip) ctx.scale(-1,1);
      ctx.drawImage(BALL_SPR[d.hasBall], -ww*0.42, -hh*0.02, 14, 14);
      ctx.restore();
    }
    if (d.bark) bubble(d.x,d.y-84,d.bark,"#fff","#1e2a18");
    return;
  }
  ctx.save();
  ctx.translate(d.x,d.y+bob);
  ctx.scale(Math.cos(d.face)<0?-1:1,1);
  ctx.lineCap="round";

  // ---- plumed tail, pale at the tip like the real thing
  const wag=Math.sin(d.wag), wag2=Math.sin(d.wag*2);
  const twx=wag*18, twy=wag2*11;
  limb(ctx,-16,0,-34+twx,-16+twy,13,"#d9a257","#8f6224");
  fur(ctx,-34+twx,-16+twy,10,10,9,10,"rgba(60,50,42,.55)",Math.PI*1.5,2.1);
  limb(ctx,-32+twx*.85,-14+twy*.7,-46+twx*1.15,-26+twy,10,"#cdc4b2","#8b8172");
  fur(ctx,-46+twx*1.15,-26+twy,8,8,7,9,"rgba(215,208,192,.75)",Math.PI*1.6,1.6);

  // ---- legs
  limb(ctx,-10,4,-10+Math.sin(d.phase)*6,18,6.5,"#c4883f","#8a5a24");
  limb(ctx,9,5,9-Math.sin(d.phase)*6,18,6.5,"#c4883f","#8a5a24");
  limb(ctx,-6,4,-6-Math.sin(d.phase)*5,17,5.5,"#dba95e","#a4752f");
  limb(ctx,13,5,13+Math.sin(d.phase)*5,17,5.5,"#dba95e","#a4752f");
  // pale paws
  for (const [px,py] of [[-10+Math.sin(d.phase)*6,18],[9-Math.sin(d.phase)*6,18]]){
    ctx.fillStyle="#ded5c2";
    ctx.beginPath(); ctx.ellipse(px,py+1,4.4,3,0,0,Math.PI*2); ctx.fill();
  }

  // ---- body: rust underneath, black saddle over the top
  blob(ctx,0,1,23,14,0,"#e3ac60","#a0702c");
  fur(ctx,0,1,23,14,13,9,"rgba(180,128,58,.6)",Math.PI,.15);
  blob(ctx,-2,-5,22,10,-.06,"#4b4139","#201c19");
  blob(ctx,-11,0,13.5,11,0,"#3f362f","#1c1916");
  fur(ctx,-2,-6,22,10,12,8,"rgba(38,32,28,.7)",Math.PI,3.25);
  // saddle edge catching the low sun
  ctx.strokeStyle="rgba(255,196,110,.28)"; ctx.lineWidth=2.4;
  ctx.beginPath(); ctx.ellipse(-2,-5,21,9,-.06,Math.PI*1.15,Math.PI*1.9); ctx.stroke();

  // ---- chest ruff and white flash
  blob(ctx,13,3,11,12.5,0,"#eec078","#ac7e36");
  fur(ctx,14,4,10,11,10,9,"rgba(200,148,68,.7)",Math.PI*1.3,-.5);
  orb(ctx,18,7,5,"#fdfaf0","#c9c0ac",false);

  // ---- big shepherd ears, black-tipped
  const ear=Math.sin(tnow*3.6)*3.2;
  ctx.save();
  ctx.translate(Math.sin(tnow*2.2)*1.4, Math.sin(tnow*2.7)*1.6);
  const earG=ctx.createLinearGradient(8,-34,22,-14);
  earG.addColorStop(0,"#4b4139"); earG.addColorStop(1,"#1d1a17");
  ctx.fillStyle=earG;
  ctx.beginPath(); ctx.moveTo(11,-14); ctx.lineTo(8+ear,-36); ctx.lineTo(21,-18); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(19,-15); ctx.lineTo(24+ear*.6,-36); ctx.lineTo(29,-16); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#7d5f45";
  ctx.beginPath(); ctx.moveTo(20,-17); ctx.lineTo(24,-29); ctx.lineTo(27,-17); ctx.closePath(); ctx.fill();
  // wispy ear fringe
  ctx.strokeStyle="rgba(190,150,96,.5)"; ctx.lineWidth=1.6;
  for(let i=0;i<4;i++){ ctx.beginPath(); ctx.moveTo(9+i*1.4,-20-i*3); ctx.lineTo(3+i*1.2,-24-i*3.4); ctx.stroke(); }

  // ---- head: dark mask with warm cheek
  orb(ctx,19,-10,12,"#584c42","#211d1a",false);
  fur(ctx,19,-10,12,12,9,7,"rgba(48,40,34,.75)",Math.PI*1.1,1.5);
  blob(ctx,13,-5,8,8,0,"#c98d3f","#8d5f24");
  blob(ctx,29,-6,10,6.4,.12,"#2c2724","#100e0d");
  orb(ctx,37.5,-6,3.3,"#4a423c","#100e0d",false);
  ctx.fillStyle="rgba(255,255,255,.5)";
  ctx.beginPath(); ctx.ellipse(36.4,-7.4,1.5,.95,-.4,0,Math.PI*2); ctx.fill();

  // ---- tan eyebrow pips, the giveaway shepherd marking
  ctx.fillStyle="rgba(196,140,66,.85)";
  ctx.beginPath(); ctx.ellipse(21,-18.5,2.6,1.7,-.25,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(13.5,-16,2.2,1.5,-.4,0,Math.PI*2); ctx.fill();

  // ---- amber eye, with a mood
  if (d.mood==="happy"){
    // squinted shut with joy
    ctx.strokeStyle="#140e08"; ctx.lineWidth=2.2; ctx.lineCap="round";
    ctx.beginPath(); ctx.arc(23,-12.4,3.6,Math.PI+.35,-.35); ctx.stroke();
  } else if (d.mood==="worried"){
    orb(ctx,23,-13.5,4.1,"#f6e3c2","#9a7b52",false);
    ctx.fillStyle="#140e08";
    ctx.beginPath(); ctx.arc(23.4,-12.6,1.9,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.9)";
    ctx.beginPath(); ctx.arc(22.2,-14.4,1.1,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="rgba(20,14,8,.75)"; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.moveTo(19,-19.5); ctx.lineTo(26,-17.5); ctx.stroke();
  } else {
    orb(ctx,23,-13.5,3.5,"#eab04d","#8a5a25",false);
    ctx.fillStyle="#140e08";
    ctx.beginPath(); ctx.arc(23.7,-13.5,1.7,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.9)";
    ctx.beginPath(); ctx.arc(22,-14.9,1.1,0,Math.PI*2); ctx.fill();
  }

  // ---- tongue
  const tl=6+Math.sin(tnow*9)*2;
  ctx.fillStyle="#e8808f";
  ctx.beginPath(); ctx.roundRect(31,-2,5.5,tl,3); ctx.fill();
  ctx.restore();

  // ---- red collar
  const cg=ctx.createLinearGradient(8,-14,14,2);
  cg.addColorStop(0,"#ff6a5a"); cg.addColorStop(1,"#b52418");
  ctx.strokeStyle=cg; ctx.lineWidth=5.5;
  ctx.beginPath(); ctx.moveTo(9,-14); ctx.lineTo(12,2); ctx.stroke();
  ctx.fillStyle="#f2d98a";
  ctx.beginPath(); ctx.arc(11.4,-2,2.2,0,Math.PI*2); ctx.fill();
  ctx.restore();

  // ball clamped in his jaws when he has one
  if (d.hasBall){
    const k=KINDS[d.hasBall];
    const fx = Math.cos(d.face)<0 ? d.x-35 : d.x+35;
    orb(ctx,fx,d.y-8+bob,8,k.light,k.dark);
  }
  if (d.bark) bubble(d.x,d.y-68,d.bark,"#fff","#1e2a18");
}

function drawLaura(){
  const la=G.laura;
  if (la.mode==="inside" && la.warn<=0) return;
  const emerging=la.mode==="inside";
  ctx.save();
  ctx.globalAlpha=emerging?clamp(la.warn,0,1)*.55:1;
  const s=Math.sin(la.step);
  const bob=Math.abs(s)*2.4;
  softShadow(ctx, la.x+5, la.y+24, 22, 8, .3);
  ctx.translate(la.x, la.y-bob);
  ctx.scale(1.42, 1.42);
  const leg=(side)=>{
    const swing=side*s, lift=Math.max(0, swing);
    const hx=side*4, hy=-2;
    const kx=hx+swing*5, ky=hy+12-lift*3;
    const fx=hx+swing*8, fy=hy+24-lift*8;
    limb(ctx, hx, hy, kx, ky, 6, "#f3c7a8", "#c48966");
    limb(ctx, kx, ky, fx, fy, 4.8, "#f7d2b6", "#b47d58");
    ctx.fillStyle="#5c3a24";
    ctx.beginPath(); ctx.ellipse(fx+1.4, fy+1, 5.6, 2.5, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle="#8a5a38";
    ctx.beginPath(); ctx.ellipse(fx+0.6, fy, 3.2, 1.2, 0, 0, Math.PI*2); ctx.fill();
  };
  leg(-1); leg(1);
  const dress=ctx.createLinearGradient(0,-22,0,16);
  dress.addColorStop(0,"#ffe0ee"); dress.addColorStop(.4,"#f278aa"); dress.addColorStop(1,"#a83a68");
  ctx.fillStyle=dress;
  ctx.beginPath();
  ctx.moveTo(-11,-18); ctx.lineTo(11,-18);
  ctx.quadraticCurveTo(15+s,-2, 13+s*2, 12);
  ctx.quadraticCurveTo(0, 18, -13+s*2, 12);
  ctx.quadraticCurveTo(-15+s,-2, -11, -18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.45)"; ctx.lineWidth=1.2;
  ctx.beginPath(); ctx.moveTo(-8,-4); ctx.quadraticCurveTo(0,2,8,-4); ctx.stroke();
  ctx.fillStyle="#f0c4a4";
  ctx.beginPath(); ctx.roundRect(-3.4,-26,6.8,10,2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0,-18,12,4.2,0,0,Math.PI*2); ctx.fill();
  const arm=Math.sin(la.step+1.1);
  limb(ctx, -8,-17, -13+arm*5, -2, 4.6, "#f6d0b4", "#c48b66");
  ctx.save();
  ctx.translate(8,-17);
  ctx.rotate(-0.55+Math.sin(la.sweep)*0.45);
  limb(ctx, 0, 0, 14, 7, 4.4, "#f6d0b4", "#c48b66");
  limb(ctx, 8, 4, 24, 12, 3, "#e2b15e", "#8a5524");
  const br=ctx.createLinearGradient(18,6,32,16);
  br.addColorStop(0,"#ffe7a4"); br.addColorStop(1,"#c4893a");
  ctx.fillStyle=br;
  ctx.beginPath(); ctx.moveTo(18,6); ctx.lineTo(32,9); ctx.lineTo(29,18); ctx.lineTo(15,13); ctx.closePath(); ctx.fill();
  ctx.restore();
  const skin=ctx.createRadialGradient(-2,-36,2,0,-34,10);
  skin.addColorStop(0,"#ffe0c6"); skin.addColorStop(1,"#e0ad86");
  ctx.fillStyle=skin;
  ctx.beginPath(); ctx.ellipse(0,-36,8.6,9.4,0,0,Math.PI*2); ctx.fill();
  const hair=ctx.createLinearGradient(0,-50,0,-26);
  hair.addColorStop(0,"#f7f4f1"); hair.addColorStop(1,"#8e8a86");
  ctx.fillStyle=hair;
  ctx.beginPath(); ctx.ellipse(0,-38,9.4,8.2,0,Math.PI,0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-8,-32,3.2,6,0.3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(8,-32,3.2,6,-0.3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0,-46,4.6,3.6,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.ellipse(-3.1,-36,1.8,1.3,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(3.1,-36,1.8,1.3,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#3a2a28";
  ctx.beginPath(); ctx.arc(-2.8,-35.8,0.9,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(3.4,-35.8,0.9,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#8a7a76"; ctx.lineWidth=1;
  ctx.beginPath(); ctx.moveTo(-5.4,-39); ctx.quadraticCurveTo(-3,-40.2,-1.2,-38.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1.2,-38.6); ctx.quadraticCurveTo(3.2,-40.2,5.6,-39); ctx.stroke();
  ctx.fillStyle="rgba(226,120,140,.4)";
  ctx.beginPath(); ctx.ellipse(-5.4,-33,1.8,1,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(5.4,-33,1.8,1,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#c45b78"; ctx.lineWidth=1.2;
  ctx.beginPath(); ctx.arc(0,-31.4,2.1,0.2,Math.PI-0.2); ctx.stroke();
  ctx.restore();
  if (la.bark && !emerging) bubble(la.x,la.y-78,la.bark,"#fff2f7","#7d2b52");
}

function bubble(x,y,b,bgc,fgc){
  ctx.save(); ctx.globalAlpha=clamp(b.life,0,1);
  ctx.font="600 13px Fredoka, system-ui, sans-serif";
  const tw=ctx.measureText(b.text).width;
  ctx.fillStyle="rgba(0,0,0,.3)";
  ctx.beginPath(); ctx.roundRect(x-tw/2-10,y+3,tw+20,25,9); ctx.fill();
  ctx.fillStyle=bgc;
  ctx.beginPath(); ctx.roundRect(x-tw/2-10,y,tw+20,25,9); ctx.fill();
  ctx.fillStyle=fgc; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(b.text,x,y+13);
  ctx.restore();
}

function drawBall(b){
  const k=KINDS[b.kind], gy=b.y-b.z, r=10;
  softShadow(ctx,b.x+b.z*.08,b.y+3,10-b.z*.02,5-b.z*.012,clamp(.4-b.z*.0018,.06,.4));
  ctx.save(); ctx.globalCompositeOperation="lighter";
  for (const s of b.trail){
    ctx.globalAlpha=.12*s.life; ctx.fillStyle=k.rim;
    ctx.beginPath(); ctx.arc(s.x,s.y,7*s.life,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();
  if (drawBallSpr(ctx,b.kind,b.x,gy,r+4,b.spin)){
    if (b.kind==="gold" && b.mode==="loose"){
      const k2=(Math.sin(G.pulse*1.6+b.x)+1)/2;
      ctx.strokeStyle="rgba(255,214,90,"+(.6-k2*.4)+")"; ctx.lineWidth=2.5;
      ctx.beginPath(); ctx.arc(b.x,b.y,17+k2*10,0,Math.PI*2); ctx.stroke();
    }
    return;
  }
  ctx.save(); ctx.translate(b.x,gy);
  ctx.fillStyle="rgba(255,255,255,.85)";
  ctx.beginPath(); ctx.arc(0,0,r+2,0,Math.PI*2); ctx.fill();
  orb(ctx,0,0,r,k.light,k.dark);
  ctx.rotate(b.spin);
  // moulded ridges, like the real rubber ball in the yard
  ctx.save();
  ctx.beginPath(); ctx.arc(0,0,r-.5,0,Math.PI*2); ctx.clip();
  ctx.strokeStyle="rgba(0,0,0,.16)"; ctx.lineWidth=1.4;
  for(let i=0;i<7;i++){
    const a=i*Math.PI/7;
    ctx.beginPath();
    ctx.ellipse(0,0,r*.95,r*.95*Math.abs(Math.cos(a)),0,0,Math.PI*2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle="rgba(255,255,255,.42)"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(0,0,r-2.5,-.9,.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,r-2.5,Math.PI-.9,Math.PI+.9); ctx.stroke();
  ctx.restore();
  if (b.kind==="gold" && b.mode==="loose"){
    const k2=(Math.sin(G.pulse*1.6+b.x)+1)/2;
    ctx.strokeStyle="rgba(255,214,90,"+(.6-k2*.4)+")"; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.arc(b.x,b.y,15+k2*10,0,Math.PI*2); ctx.stroke();
  }
}

// ---------------------------------------------------------------- HUD + overlays
function drawBone(){
  const bn=G.bone, at=G.chewAt;
  if (bn){
    const bob=Math.sin(bn.bob)*3, fade=bn.life<2 ? (Math.sin(bn.life*14)+1)/2*.6+.4 : 1;
    ctx.save(); ctx.globalAlpha=fade;
    const k=(Math.sin(G.pulse*1.4)+1)/2;
    ctx.strokeStyle="rgba(255,246,216,"+(.7-k*.4)+")"; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.arc(bn.x,bn.y,20+k*9,0,Math.PI*2); ctx.stroke();
    softShadow(ctx,bn.x,bn.y+8,16,6,.3);
    if (!drawSprC("hopBone",bn.x,bn.y-6-bob,44,33,Math.sin(bn.bob*.5)*.2)){
      ctx.fillStyle="#fff2d0"; ctx.beginPath(); ctx.roundRect(bn.x-16,bn.y-10-bob,32,9,4); ctx.fill();
    }
    ctx.restore();
  }
  if (at && G.dog.chew>0 && dist(G.dog,at)<12){
    const flip=Math.cos(G.dog.face)>.01;
    drawSprC("hopBone",G.dog.x+(flip?26:-26),G.dog.y+8,34,26,.3);
  }
}
function drawSafetyRing(){
  if (!G.running || !G.carry.length) return;
  const p=G.player, clear=dist(G.dog,p)>=SAFE_DIST;
  ctx.save();
  ctx.setLineDash([10,10]); ctx.lineDashOffset=-G.t*(clear?14:36);
  ctx.lineWidth=3;
  ctx.strokeStyle=clear?"rgba(182,242,58,.85)":"rgba(240,71,47,.9)";
  ctx.beginPath(); ctx.arc(p.x,p.y,SAFE_DIST,0,Math.PI*2); ctx.stroke();
  ctx.restore();
  if (!G.charging){
    ctx.textAlign="center"; ctx.textBaseline="middle";
    chunky(ctx, clear?"HOLD TO THROW":"TOO CLOSE \u2014 RUN!", p.x, p.y-48, 17,
           clear?"#d9ff7a":"#ff9c90", "#1c2f12");
  }
  // carried balls floating over your head
  G.carry.forEach((kind,i)=>{
    const k=KINDS[kind];
    const a=G.t*2+i*(Math.PI*2/3);
    orb(ctx, p.x+Math.cos(a)*15, p.y-40+Math.sin(a)*4, 7, k.light, k.dark);
  });
}
function drawPowerMeter(){
  if (!G.charging) return;
  const p=G.player, w=112,h=14,x=p.x-w/2,y=p.y+36;
  ctx.fillStyle="rgba(16,32,14,.85)";
  ctx.beginPath(); ctx.roundRect(x-4,y-4,w+8,h+8,7); ctx.fill();
  ctx.fillStyle="rgba(182,242,58,.3)";
  ctx.fillRect(x+(SWEET-SWEET_W)*w,y,SWEET_W*2*w,h);
  const good=Math.abs(G.power-SWEET)<=SWEET_W;
  const g=ctx.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,good?"#e2ff7d":"#ffe08a"); g.addColorStop(1,good?"#79b70d":"#e09a12");
  ctx.fillStyle=g; ctx.beginPath(); ctx.roundRect(x,y,Math.max(4,w*G.power),h,5); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.6)"; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.roundRect(x,y,w,h,5); ctx.stroke();
  ctx.fillStyle="#fff"; ctx.fillRect(x+SWEET*w-1.5,y-5,3,h+10);
}
function drawThrowButton(){
  if (!G.running || !G.carry.length) return;
  const t=THROW_BTN, clear=dist(G.dog,G.player)>=SAFE_DIST;
  ctx.save();
  softShadow(ctx,t.x,t.y+7,t.r,t.r*.6,.4);
  const g=ctx.createLinearGradient(0,t.y-t.r,0,t.y+t.r);
  if (clear){ g.addColorStop(0,"#c9f24d"); g.addColorStop(1,"#6ba712"); }
  else { g.addColorStop(0,"#ff8a72"); g.addColorStop(1,"#b52418"); }
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(t.x,t.y,t.r,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.arc(t.x,t.y,t.r-4,0,Math.PI*2); ctx.stroke();
  if (G.charging){
    ctx.strokeStyle="#fff8c9"; ctx.lineWidth=8;
    ctx.beginPath(); ctx.arc(t.x,t.y,t.r-4,-Math.PI/2,-Math.PI/2+Math.PI*2*G.power); ctx.stroke();
  }
  ctx.textAlign="center"; ctx.textBaseline="middle";
  chunky(ctx, clear?"HOLD":"RUN", t.x, t.y-6, 21, "#fff", clear?"#2f5a06":"#6d1109");
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.85)";
  ctx.fillText(clear?"TO THROW":"FIRST", t.x, t.y+14);
  ctx.restore();
}
function drawDoorZone(){
  const la=G.laura;
  if (la.warn<=0 && la.mode==="inside") return;
  ctx.save();
  ctx.setLineDash([7,11]); ctx.lineDashOffset=G.t*18;
  ctx.strokeStyle="rgba(240,120,180,"+(la.mode==="inside"?.28+la.warn*.4:.75)+")";
  ctx.lineWidth=2.5;
  ctx.beginPath(); ctx.arc(DOOR.x,DOOR.y,DOOR_R,0,Math.PI*2); ctx.stroke();
  ctx.restore();
}
function drawFlies(){
  ctx.fillStyle="rgba(28,26,22,.85)";
  for (const q of POOPS){
    for (let i=0;i<3;i++){
      const a=G.t*(2.6+i*.8)+q.seed+i*2.1;
      ctx.beginPath();
      ctx.arc(q.x+Math.cos(a)*(11+i*4), q.y-8+Math.sin(a*1.6)*(6+i*2), 1.5, 0, Math.PI*2);
      ctx.fill();
    }
  }
}

function drawHUD(){
  ctx.textBaseline="middle";
  // score
  goldPanel(ctx,14,12,168,54,14);
  ctx.textAlign="left";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,224,150,.85)"; ctx.fillText("SCORE",30,27);
  chunky(ctx,String(G.score),30,47,25,"#ffe07a","#4a2408");
  ctx.textAlign="right";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.5)"; ctx.fillText("BEST "+G.best,168,27);

  // progress toward beating Bernard
  const gw=154, gx=21, gy=72;
  const gfrac=clamp(G.score/WIN_SCORE,0,1);
  ctx.fillStyle="rgba(6,18,10,.7)";
  ctx.beginPath(); ctx.roundRect(gx-4,gy-4,gw+8,20,9); ctx.fill();
  ctx.fillStyle="rgba(0,0,0,.5)";
  ctx.beginPath(); ctx.roundRect(gx,gy,gw,12,6); ctx.fill();
  const gg=ctx.createLinearGradient(0,gy,0,gy+12);
  if (gfrac>=.8){ gg.addColorStop(0,"#fff6c9"); gg.addColorStop(1,"#e0a512"); }
  else { gg.addColorStop(0,"#a9ef5e"); gg.addColorStop(1,"#59a012"); }
  ctx.fillStyle=gg;
  ctx.beginPath(); ctx.roundRect(gx,gy,Math.max(5,gw*gfrac),12,6); ctx.fill();
  if (gfrac>=.8){
    const pl=(Math.sin(G.pulse*2.2)+1)/2;
    ctx.strokeStyle="rgba(255,246,201,"+(.3+pl*.55)+")"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.roundRect(gx,gy,gw,12,6); ctx.stroke();
  }
  ctx.textAlign="left";
  ctx.font="600 10px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.62)";
  ctx.fillText("BEAT BERNARD  "+G.score+" / "+WIN_SCORE, gx+2, gy+27);

  // timer
  const tw=230, tx=W/2-tw/2;
  goldPanel(ctx,tx,12,tw,48,14);
  const frac=clamp(G.timeLeft/ROUND_TIME,0,1);
  const bw=tw-30;
  ctx.fillStyle="rgba(0,0,0,.45)";
  ctx.beginPath(); ctx.roundRect(tx+15,32,bw,15,7); ctx.fill();
  const tg=ctx.createLinearGradient(0,32,0,47);
  if (G.timeLeft<15){ tg.addColorStop(0,"#ff9f8a"); tg.addColorStop(1,"#c4211a"); }
  else { tg.addColorStop(0,"#a9ef5e"); tg.addColorStop(1,"#59a012"); }
  ctx.fillStyle=tg;
  ctx.beginPath(); ctx.roundRect(tx+15,32,Math.max(6,bw*frac),15,7); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.25)";
  ctx.beginPath(); ctx.roundRect(tx+15,33,Math.max(6,bw*frac),5,4); ctx.fill();
  ctx.textAlign="center";
  const secs=Math.ceil(G.timeLeft);
  chunky(ctx,(secs<10?"0":"")+secs+"s",W/2,25,15,"#fff5cf","#4a2408",600);
  if (G.running && G.timeLeft<=LAST_CALL){
    const k=(Math.sin(G.pulse*2.5)+1)/2;
    chunky(ctx,"LAST CALL \u2014 DOUBLE POINTS",W/2,76,15,"#ffe07a","#4a2408",700);
    ctx.globalAlpha=.4+k*.6;
    chunky(ctx,"LAST CALL \u2014 DOUBLE POINTS",W/2,76,15,"#fff6c9","#4a2408",700);
    ctx.globalAlpha=1;
  }

  // Bernard's haul
  goldPanel(ctx,W-182,12,168,54,14);
  ctx.textAlign="left";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,224,150,.85)"; ctx.fillText("BERNARD",W-166,27);
  for (let i=0;i<STEAL_LIMIT;i++){
    const x=W-166+i*18.5, y=46;
    ctx.fillStyle = i<G.stolen ? "#e0392c" : "rgba(255,255,255,.16)";
    ctx.beginPath(); ctx.arc(x,y,6.5,0,Math.PI*2); ctx.fill();
    if (i<G.stolen){
      ctx.fillStyle="rgba(255,255,255,.45)";
      ctx.beginPath(); ctx.arc(x-2,y-2.4,2.2,0,Math.PI*2); ctx.fill();
    }
  }

  // carry slots
  goldPanel(ctx,14,H-74,150,60,14);
  ctx.textAlign="left";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,224,150,.85)"; ctx.fillText("CARRYING",30,H-56);
  for (let i=0;i<CARRY_MAX;i++){
    const x=42+i*40, y=H-32;
    ctx.fillStyle="rgba(0,0,0,.4)";
    ctx.beginPath(); ctx.arc(x,y,14,0,Math.PI*2); ctx.fill();
    if (G.carry[i]){
      const k=KINDS[G.carry[i]];
      if (!drawBallSpr(ctx,G.carry[i],x,y,13,0)) orb(ctx,x,y,12,k.light,k.dark);
    } else {
      ctx.strokeStyle="rgba(255,255,255,.18)"; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(x,y,12,0,Math.PI*2); ctx.stroke();
    }
  }
  if (carryValue()>0){
    ctx.textAlign="left";
    chunky(ctx,"worth "+carryValue(),172,H-32,15,"#ffe07a","#2b3d16",600);
  }
}

function drawGlass(){
  // vignette grounds the scene whether or not glare is on
  ctx.save();
  const v=ctx.createRadialGradient(W*.46,H*.44,H*.34,W*.46,H*.44,H*.92);
  v.addColorStop(0,"rgba(8,20,12,0)");
  v.addColorStop(1,"rgba(8,20,12,.42)");
  ctx.fillStyle=v; ctx.fillRect(0,0,W,H);
  // low warm sun bloom from the left edge
  const bl=ctx.createRadialGradient(-40,H*.30,20,-40,H*.30,W*.72);
  bl.addColorStop(0,"rgba(255,206,120,.20)");
  bl.addColorStop(1,"rgba(255,206,120,0)");
  ctx.fillStyle=bl; ctx.fillRect(0,0,W,H);
  ctx.restore();

  if (!glare) return;
  ctx.save();
  const g=ctx.createLinearGradient(0,H*.15,W*.75,H);
  g.addColorStop(0,"rgba(255,255,255,0)");
  g.addColorStop(.42,"rgba(255,255,255,.09)");
  g.addColorStop(.52,"rgba(255,255,255,.02)");
  g.addColorStop(.62,"rgba(255,255,255,.06)");
  g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.restore();
}

const clouds=[];
for (let i=0;i<8;i++) clouds.push({x:Math.random()*W,y:8+Math.random()*46,s:.55+Math.random()*.95});
function drawYardLife(dt){
  drawButterflies(G.t,dt||0.016);
}
function drawClouds(){
  ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,84); ctx.clip();
  for (const c of clouds){
    c.x+=.055*c.s; if (c.x>W+90) c.x=-90;
    for (const [dx,dy,r] of [[0,0,18],[17,4,14],[-17,4,13],[8,-9,13],[-9,-7,12],[28,6,9]]){
      const g=ctx.createRadialGradient(c.x+dx*c.s,c.y+dy*c.s-r*.4*c.s,r*.1*c.s,c.x+dx*c.s,c.y+dy*c.s,r*c.s);
      g.addColorStop(0,"#ffffff"); g.addColorStop(1,"#dbe9f2");
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(c.x+dx*c.s,c.y+dy*c.s,r*c.s,0,Math.PI*2); ctx.fill();
    }
  }
  ctx.restore();
}

function draw(){
  ctx.save();
  if (G.shake>0) ctx.translate(rand(-G.shake,G.shake)*.5,rand(-G.shake,G.shake)*.5);
  ctx.drawImage(bg,0,0);
  drawClouds();
  drawYardLife();
  drawDoorZone();
  drawFlies();

  const grounded=G.balls.filter(b=>b.z<12);
  for (const b of grounded) drawBall(b);
  drawBone();

  const actors=[
    ...TREES.map(t=>({y:t.y-30, f:()=>drawTree(t)})),
    {y:G.npc.y,   f:()=>drawYardKid(G.npc,"hopGiulia","#ffd45e","#d98d12","#e8622f","#a3320f")},
    {y:G.dog.y,   f:drawDog},
    {y:G.laura.y, f:drawLaura},
    {y:G.player.y,f:()=>drawYardKid(G.player,"hopNic","#6fd0ff","#1f6f9e","#2f4f8f","#16294f")}
  ].sort((a,b)=>a.y-b.y);
  for (const a of actors) a.f();

  for (const b of G.balls) if (b.z>=12) drawBall(b);

  drawSafetyRing();
  drawPowerMeter();
  drawThrowButton();

  for (const q of G.particles){
    ctx.globalAlpha=clamp(q.life,0,1); ctx.fillStyle=q.color;
    ctx.beginPath(); ctx.arc(q.x,q.y,q.r,0,Math.PI*2); ctx.fill();
  }
  for (const q of G.sparks){
    ctx.globalAlpha=clamp(q.life,0,1); ctx.fillStyle=q.color;
    ctx.save(); ctx.translate(q.x,q.y); ctx.rotate(q.life*7);
    ctx.beginPath();
    for (let i=0;i<4;i++){
      const a=i*Math.PI/2;
      ctx.lineTo(Math.cos(a)*q.sz,Math.sin(a)*q.sz);
      ctx.lineTo(Math.cos(a+Math.PI/4)*q.sz*.32,Math.sin(a+Math.PI/4)*q.sz*.32);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.globalAlpha=1;

  for (const c of G.confetti){
    ctx.globalAlpha=clamp(c.life,0,1);
    ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.rot);
    ctx.fillStyle=c.col;
    ctx.fillRect(-c.sz/2,-c.sz/3,c.sz,c.sz*.66);
    ctx.fillStyle="rgba(255,255,255,.35)";
    ctx.fillRect(-c.sz/2,-c.sz/3,c.sz,c.sz*.2);
    ctx.restore();
  }
  ctx.globalAlpha=1;

  ctx.textAlign="center"; ctx.textBaseline="middle";
  for (const t of G.toasts){
    ctx.globalAlpha=clamp(t.life,0,1);
    chunky(ctx,t.text,t.x,t.y,20,t.color,"#1c2f12");
  }
  ctx.globalAlpha=1;

  drawGlass();
  if (!POSTER){ drawHUD(); }
  ctx.restore();

  if (G.flash>0){
    ctx.fillStyle="rgba("+G.flashCol+","+(G.flash*.24)+")";
    ctx.fillRect(0,0,W,H);
  }
}


// ================================================================
//  SHARED POLISH  —  combo chain, moods, ambient life, motion trails
// ================================================================

// ---- combo: score things back-to-back and the multiplier climbs.
// Every game owns a state object with score/toasts; this hangs off it.
const COMBO_WINDOW = 2.6;
function comboInit(S){ S.combo={n:0,t:0,mult:1,pop:0}; }
function comboTick(S,dt){
  const c=S.combo; if(!c) return;
  if (c.n>0){ c.t-=dt; if (c.t<=0){ c.n=0; c.mult=1; } }
  c.pop=Math.max(0,c.pop-dt*3);
}
// returns the multiplier to apply to this pickup
function comboHit(S,x,y,pushToast){
  const c=S.combo; if(!c) return 1;
  c.n++; c.t=COMBO_WINDOW; c.pop=1;
  c.mult = c.n>=9 ? 4 : c.n>=6 ? 3 : c.n>=3 ? 2 : 1;
  if ((c.n===3||c.n===6||c.n===9) && pushToast){
    pushToast("COMBO x"+c.mult+"!", c.mult>=4?"#ff8fc4":c.mult>=3?"#ffcf3a":"#9be5ff", x, y-46);
    try{ sfx.perfect(); }catch(e){}
  }
  return c.mult;
}
function comboBreak(S){ const c=S.combo; if(c){ c.n=0; c.mult=1; c.t=0; } }
function comboDraw(S,x,y){
  const c=S.combo; if(!c||c.n<2) return;
  const frac=clamp(c.t/COMBO_WINDOW,0,1);
  const sz=15+c.pop*6;
  const col=c.mult>=4?"#ff8fc4":c.mult>=3?"#ffcf3a":c.mult>=2?"#9be5ff":"#dfe9dc";
  ctx.save();
  ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.globalAlpha=.35+frac*.65;
  chunky(ctx,"x"+c.mult+"  \u00b7  "+c.n,x,y,sz,col,"#221206",700);
  ctx.fillStyle="rgba(0,0,0,.35)";
  ctx.beginPath(); ctx.roundRect(x-40,y+14,80,5,3); ctx.fill();
  ctx.fillStyle=col;
  ctx.beginPath(); ctx.roundRect(x-40,y+14,80*frac,5,3); ctx.fill();
  ctx.restore();
}

// ---- ambient life. Cheap, but it makes a scene feel inhabited.
const AMB={ birds:[], flies:[], motes:[] };
function ambInit(){
  for(let i=0;i<4;i++) AMB.birds.push({x:rand(0,W),y:rand(40,150),v:rand(28,52),p:rand(0,6.3),s:rand(.7,1.2)});
  for(let i=0;i<5;i++) AMB.flies.push({x:rand(0,W),y:rand(240,600),p:rand(0,6.3),h:rand(0,1)});
  for(let i=0;i<24;i++) AMB.motes.push({x:rand(420,820),y:rand(160,560),p:rand(0,6.3),r:rand(1,2.4)});
}
function drawBirds(tnow,dt,scroll){
  for (const b of AMB.birds){
    b.x-=b.v*dt*(scroll||1); b.p+=dt*6;
    if (b.x<-40){ b.x=W+40; b.y=rand(40,150); }
    const f=Math.sin(b.p)*5*b.s;
    ctx.strokeStyle="rgba(40,50,60,.55)"; ctx.lineWidth=2; ctx.lineCap="round";
    ctx.beginPath();
    ctx.moveTo(b.x-9*b.s,b.y+f); ctx.quadraticCurveTo(b.x-4*b.s,b.y-4*b.s,b.x,b.y);
    ctx.quadraticCurveTo(b.x+4*b.s,b.y-4*b.s,b.x+9*b.s,b.y+f); ctx.stroke();
  }
}
function drawButterflies(tnow,dt){
  for (const f of AMB.flies){
    f.p+=dt*2.1;
    f.x+=Math.cos(f.p*.7)*26*dt; f.y+=Math.sin(f.p*1.3)*18*dt;
    if (f.x<0) f.x=W; if (f.x>W) f.x=0;
    f.y=clamp(f.y,230,620);
    const w=Math.abs(Math.sin(f.p*7))*6+2;
    const col=f.h<.5?"#ffb347":"#a9d8ff";
    ctx.fillStyle=col;
    ctx.beginPath(); ctx.ellipse(f.x-w*.6,f.y,w,4,-.4,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(f.x+w*.6,f.y,w,4,.4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#3a2a1c"; ctx.fillRect(f.x-1,f.y-3,2,6);
  }
}
function drawMotes(tnow){
  for (const m of AMB.motes){
    const a=.18+.18*Math.sin(tnow*1.3+m.p);
    ctx.fillStyle="rgba(255,226,160,"+a+")";
    ctx.beginPath(); ctx.arc(m.x+Math.sin(tnow*.4+m.p)*10, m.y+Math.cos(tnow*.3+m.p)*8, m.r,0,Math.PI*2); ctx.fill();
  }
}

// ---- motion trail: ghost copies behind something moving fast
function trailPush(list,x,y,extra){
  list.push({x,y,life:.32,...extra});
  if (list.length>7) list.shift();
}
function trailTick(list,dt){ for(const g of list) g.life-=dt; while(list.length&&list[0].life<=0) list.shift(); }

// ================================================================
//  TITA SCOLDER  —  grab the toys, save the Crocs, stay off the stairs
// ================================================================
const T_FIELD = { x0:38, y0:196, x1:W-34, y1:H-30 };
const STAIRS  = { x:0, y:150, w:168, h:300 };     // her launch pad
const T_BIN   = { x:812, y:566, r:46 };           // toy bin
const DOGBED  = { x:756, y:250 };
const T_OBST  = [
  { x:452, y:406, r:64, sq:.60 },                 // gold coffee table
  { x:196, y:648, r:74, sq:.42 },                 // couch arm, lower left
  { x:604, y:656, r:82, sq:.40 }                  // couch, lower right
];

/* ----- Tita Scolder dials: seconds, points to win, Crocs you can lose ----- */
const T_TIME = 90, T_WIN = 700, T_CARRY = 3, T_STRIKES = 3;
const T_TOYS = {
  sloth : { value:40, label:"Sloth"  },
  gecko : { value:55, label:"Gecko"  },
  carrot: { value:70, label:"Carrot" },
  croc  : { value:15, label:"Croc"   }
};
const TOY_ROLL = ["sloth","sloth","gecko","gecko","carrot"];

let T = null;
let tbg = null;
let POSTER = false;

function tPushOut(a){
  for (const o of T_OBST){
    const dx=a.x-o.x, dy=(a.y-o.y)/o.sq, d=Math.hypot(dx,dy)||1;
    if (d<o.r){ const k=(o.r-d)/d; a.x+=dx*k; a.y+=dy*k*o.sq; }
  }
}
function tClear(x,y,pad){
  for (const o of T_OBST) if (Math.hypot(x-o.x,(y-o.y)/o.sq) < o.r+pad) return false;
  if (x<STAIRS.x+STAIRS.w+40 && y<STAIRS.y+STAIRS.h+30) return false;
  if (Math.hypot(x-T_BIN.x,y-T_BIN.y) < T_BIN.r+40) return false;
  return true;
}
function tSpot(pad){
  for (let i=0;i<80;i++){
    const x=rand(T_FIELD.x0+40,T_FIELD.x1-40), y=rand(T_FIELD.y0+30,T_FIELD.y1-30);
    if (tClear(x,y,pad||26)) return {x,y};
  }
  return { x:W*.55, y:H*.5 };
}

function newTita(best){
  const shoes=[];
  const shoeSpots=[[168,556],[222,600],[430,614],[566,600],[318,282]];
  for (let i=0;i<shoeSpots.length;i++){
    shoes.push({ kind:"croc", x:shoeSpots[i][0], y:shoeSpots[i][1],
                 pink:i%2===0, gone:false, spin:rand(-.4,.4) });
  }
  return {
    combo:{n:0,t:0,mult:1,pop:0},
    t:0, pulse:0, running:true, timeLeft:T_TIME,
    score:0, best:best||0, banked:0, lost:0, strikes:0, won:false,
    player:{ x:470, y:560, vx:0, vy:0, face:1, phase:0, freeze:0 },
    dog:{ x:DOGBED.x, y:DOGBED.y, face:Math.PI, phase:0, wag:0, bark:null,
          target:null, chew:0, flee:0, carrying:null, rest:0,
          crocUrge:11, crocMode:0 },
    tita:{ x:STAIRS.x+70, y:STAIRS.y+150, out:0, face:1, phase:0, bark:null, anger:0 },
    carry:[], loose:[], shoes,
    spawnIn:1.2, shooCool:0, nagCool:0,
    shake:0, flash:0, flashCol:"224,58,47",
    toasts:[], particles:[], confetti:[], winFx:0
  };
}
const tCarryValue = () => T.carry.reduce((s,k)=>s+T_TOYS[k].value,0);
const tDogSpeed   = () => Math.min(112 + T.banked*3 + T.strikes*14, 188);

// ------------------------------------------------------------ fx
function tToast(text,color,x,y){
  T.toasts.push({ text,color, x:x!==undefined?x:T.player.x, y:y!==undefined?y:T.player.y-48, life:1.15 });
}
function tBurst(x,y,color,n){
  for(let i=0;i<n;i++){
    const a=rand(0,6.28), s=rand(50,190);
    T.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rand(.3,.7),color,r:rand(2,5)});
  }
}

// ------------------------------------------------------------ actions
function titaShoo(){
  if (!T || !T.running || T.player.freeze>0) return;
  if (T.shooCool>0){
    if (T.nagCool<=0){ tToast("catching your breath\u2026","#9fd0ff"); T.nagCool=.8; }
    return;
  }
  T.shooCool=3;
  sfx.broom();
  tToast("SHOO!","#ffe07a");
  tBurst(T.player.x,T.player.y-20,"#ffe07a",14);
  if (Math.hypot(T.dog.x-T.player.x,T.dog.y-T.player.y) < 158){
    T.dog.flee=2.5; T.dog.target=null; T.dog.chew=0;
    T.dog.bark={text:"Rude.",life:1};
    if (T.dog.carrying){                       // he drops what he grabbed
      T.loose.push({ kind:T.dog.carrying, x:T.dog.x, y:T.dog.y+12, spin:rand(-.5,.5), fresh:.5 });
      T.dog.carrying=null;
      tToast("dropped it!","#b6f23a");
    }
  }
}
function tBank(){
  if (!T.carry.length) return;
  const v=tCarryValue(), n=T.carry.length;
  const crocs=T.carry.filter(k=>k==="croc").length;
  const m=comboHit(T,T_BIN.x,T_BIN.y-30,tToast);
  const full = n>=T_CARRY ? 25 : 0;               // full-arms bonus
  const gained=v*m+full;
  T.score+=gained; T.banked+=n;
  sfx.bank(n);
  tBurst(T_BIN.x,T_BIN.y-14,"#b6f23a",22);
  tToast("+"+gained+(full?"  FULL ARMS":"")+(crocs?"  Crocs safe!":""),"#b6f23a",T_BIN.x,T_BIN.y-52);
  if (m>1) tToast("x"+m,"#9be5ff",T_BIN.x+42,T_BIN.y-80);
  T.carry=[];
}
function tDogGrabs(item){
  comboBreak(T);
  T.dog.carrying=item.kind;
  if (item.kind==="croc"){
    T.strikes++;
    T.flash=1; T.flashCol="224,58,47"; T.shake=13;
    sfx.bark();
    T.dog.bark={text:"Mine.",life:1.3};
    tToast("HE GOT A CROC!  "+T.strikes+"/"+T_STRIKES,"#ff6a5e",T.dog.x,T.dog.y-56);
    if (T.strikes>=T_STRIKES){ tEnd("Bernard ate your Crocs"); }
  } else {
    T.lost++;
    T.flash=.6; T.flashCol="255,180,60"; T.shake=7;
    sfx.bark();
    tToast("he took the "+T_TOYS[item.kind].label.toLowerCase()+"!","#ffb45e",T.dog.x,T.dog.y-52);
  }
}
function titaStorms(){
  const ti=T.tita;
  ti.out=4.2; ti.anger=1;
  ti.x=STAIRS.x+90; ti.y=STAIRS.y+120;
  ti.bark={text:"\u00A1Ya! Off the stairs!",life:2.4};
  sfx.broom();
  T.flash=.75; T.flashCol="255,120,160"; T.shake=11;
  if (T.carry.length){
    for (const k of T.carry){
      const s=tSpot(30);
      T.loose.push({ kind:k, x:s.x, y:s.y, spin:rand(-.5,.5), fresh:.6 });
    }
    tToast("dropped everything!","#ff9ec4");
    T.carry=[];
  } else {
    tToast("busted!","#ff9ec4");
  }
  T.player.freeze=1.5;
}

// ------------------------------------------------------------ end states
function tEnd(reason){
  if (!T.running) return;
  T.running=false;
  if (!T.won) sfx.over();
  if (T.score>T.best){ T.best=T.score; saveTitaBest(T.best); }
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost");
  over.classList.add(T.won?"won":"lost");
  document.getElementById("overShot").style.backgroundImage = PHOTO_TITA;

  let title,line;
  if (T.won){
    title="You saved the toys!";
    line="You stashed "+T.banked+" things for "+T.score+" points and cleared "+T_WIN+
         " with "+Math.ceil(T.timeLeft)+"s left. Bernard got "+T.lost+
         " toys and "+T.strikes+" Crocs. Best: "+T.best+".";
  } else if (T.strikes>=T_STRIKES){
    title="Tita is not happy";
    line=reason+". "+T.strikes+" Crocs chewed to bits \u2014 you banked "+T.score+
         " points first. Best: "+T.best+".";
  } else {
    title="Time!";
    const gap=T_WIN-T.score;
    line="You stashed "+T.banked+" things for "+T.score+" points"+
         (gap>0?", "+gap+" short of saving the toy box":"")+
         ". Bernard got "+T.lost+" toys. Best: "+T.best+".";
  }
  document.getElementById("overTitle").textContent=title;
  document.getElementById("finalLine").textContent=line;
  over.classList.add("on");
}
function tWin(){
  if (!T.running) return;
  T.won=true; T.winFx=1.4;
  for(let i=0;i<120;i++){
    const cols=["#ffcf3a","#b6f23a","#ff8fc4","#6fd0ff","#fff6c9"];
    T.confetti.push({ x:rand(0,W), y:rand(-260,-10), vx:rand(-46,46), vy:rand(70,230),
      sz:rand(6,13), rot:rand(0,6.3), vr:rand(-7,7),
      col:cols[Math.floor(rand(0,cols.length))], life:rand(2.4,4.6) });
  }
  sfx.win();
  tEnd("cleared it");
}
function saveTitaBest(v){ try{ localStorage.setItem("tita_best",String(v)); }catch(e){} }
function loadTitaBest(){ try{ const v=+localStorage.getItem("tita_best"); if(v&&T) T.best=v; }catch(e){} }

// ------------------------------------------------------------ update
function updateTita(dt){
  if (!T) return;
  pollGamepad();
  T.t+=dt; T.pulse+=dt*3.4;
  comboTick(T,dt);
  T.dog.mood = T.dog.carrying ? "happy" : T.dog.flee>0 ? "worried" : undefined;

  for (const p of T.particles){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=340*dt; p.life-=dt; }
  T.particles=T.particles.filter(p=>p.life>0);
  for (const s of T.toasts){ s.y-=26*dt; s.life-=dt; }
  T.toasts=T.toasts.filter(s=>s.life>0);
  for (const c of T.confetti){ c.x+=c.vx*dt; c.y+=c.vy*dt; c.vy+=52*dt; c.rot+=c.vr*dt; c.life-=dt; }
  T.confetti=T.confetti.filter(c=>c.life>0&&c.y<H+40);
  T.shake=Math.max(0,T.shake-dt*30);
  T.flash=Math.max(0,T.flash-dt*2.2);
  T.winFx=Math.max(0,T.winFx-dt);
  if (!T.running) return;

  if (T.score>=T_WIN){ tWin(); return; }

  T.timeLeft-=dt;
  if (T.timeLeft<=0){ T.timeLeft=0; tEnd("clock ran out"); return; }
  T.shooCool=Math.max(0,T.shooCool-dt);
  T.nagCool=Math.max(0,T.nagCool-dt);

  // ---- player
  const p=T.player;
  p.freeze=Math.max(0,p.freeze-dt);
  let mx=0,my=0;
  if (p.freeze<=0){
    if (keys.has("ArrowLeft")||keys.has("KeyA"))  mx-=1;
    if (keys.has("ArrowRight")||keys.has("KeyD")) mx+=1;
    if (keys.has("ArrowUp")||keys.has("KeyW"))    my-=1;
    if (keys.has("ArrowDown")||keys.has("KeyS"))  my+=1;
    if (pointer.down){
      const dx=pointer.x-p.x, dy=pointer.y-p.y, d=Math.hypot(dx,dy);
      if (d>14){ mx=dx/d; my=dy/d; }
    }
  }
  const ml=Math.hypot(mx,my);
  if (ml>0){
    mx/=ml; my/=ml;
    const spd=210*(1-T.carry.length*.06);
    p.x+=mx*spd*dt; p.y+=my*spd*dt;
    p.phase+=dt*11; if (mx) p.face=mx>0?1:-1;
  } else p.phase+=dt*2.2;
  p.x=clamp(p.x,T_FIELD.x0,T_FIELD.x1); p.y=clamp(p.y,T_FIELD.y0,T_FIELD.y1);
  tPushOut(p);

  // ---- the stairs are a trap
  const onStairs = p.x < STAIRS.x+STAIRS.w && p.y < STAIRS.y+STAIRS.h;
  const ti=T.tita;
  if (onStairs && ti.out<=0){
    ti.anger=Math.min(1,ti.anger+dt/1.9);
    if (ti.anger<1 && T.nagCool<=0 && ti.anger>.35){
      tToast("she can hear you\u2026","#ff9ec4"); T.nagCool=1.3;
    }
    if (ti.anger>=1) titaStorms();
  } else if (ti.out<=0){
    ti.anger=Math.max(0,ti.anger-dt*.55);
  }

  // ---- Tita patrols when she's out
  if (ti.out>0){
    ti.out-=dt;
    const tx=clamp(p.x,STAIRS.x+40,STAIRS.x+STAIRS.w+150);
    const ty=clamp(p.y,STAIRS.y+40,STAIRS.y+STAIRS.h);
    const dx=tx-ti.x, dy=ty-ti.y, d=Math.hypot(dx,dy)||1;
    if (d>8){ ti.x+=dx/d*118*dt; ti.y+=dy/d*118*dt; ti.face=dx>0?1:-1; ti.phase+=dt*9; }
    if (ti.out<=0){ ti.anger=0; ti.x=STAIRS.x+70; ti.y=STAIRS.y+150; }
  }
  if (ti.bark){ ti.bark.life-=dt; if (ti.bark.life<=0) ti.bark=null; }

  // ---- toys keep landing on the floor
  T.spawnIn-=dt;
  const looseCount=T.loose.length;
  if (T.spawnIn<=0 && looseCount<5){
    const s=tSpot(30);
    T.loose.push({ kind:TOY_ROLL[Math.floor(rand(0,TOY_ROLL.length))],
                   x:s.x, y:s.y, spin:rand(-.5,.5), fresh:.7 });
    T.spawnIn=rand(1.7,2.9);
    sfx.pick("green");
  }
  for (const l of T.loose) if (l.fresh>0) l.fresh-=dt;

  // ---- pick things up by walking over them
  if (T.carry.length<T_CARRY && p.freeze<=0){
    for (let i=T.loose.length-1;i>=0;i--){
      const l=T.loose[i];
      if (Math.hypot(l.x-p.x,l.y-p.y)<34){
        T.carry.push(l.kind); T.loose.splice(i,1);
        sfx.pick(l.kind==="carrot"?"gold":"green"); tBurst(l.x,l.y,"#fff2b8",8);
        break;
      }
    }
    for (const sh of T.shoes){
      if (sh.gone) continue;
      if (T.carry.length>=T_CARRY) break;
      if (Math.hypot(sh.x-p.x,sh.y-p.y)<34){
        sh.gone=true; T.carry.push("croc");
        sfx.pick("red"); tBurst(sh.x,sh.y,"#ffc0dd",8);
        tToast("got a Croc \u2014 stash it!","#ffc0dd");
      }
    }
  }
  // ---- drop it all in the bin
  if (Math.hypot(p.x-T_BIN.x,p.y-T_BIN.y)<T_BIN.r+16) tBank();

  // ---- Bernard
  const d=T.dog;
  d.phase+=dt*(d.flee>0?13:8);
  d.wag+=dt*(d.carrying?13:6);
  if (d.bark){ d.bark.life-=dt; if (d.bark.life<=0) d.bark=null; }
  d.flee=Math.max(0,d.flee-dt);

  d.rest=Math.max(0,d.rest-dt);
  if (d.rest>0){
    d.target=null;
  } else if (d.flee>0){
    d.target=null;
    const dx=d.x-p.x, dy=d.y-p.y, dd=Math.hypot(dx,dy)||1;
    d.x+=dx/dd*200*dt; d.y+=dy/dd*200*dt; d.face=dx>0?0:Math.PI;
  } else if (d.carrying){
    const dx=DOGBED.x-d.x, dy=DOGBED.y-d.y, dd=Math.hypot(dx,dy)||1;
    if (dd>16){ d.x+=dx/dd*tDogSpeed()*dt; d.y+=dy/dd*tDogSpeed()*dt; d.face=dx>0?0:Math.PI; }
    else { d.carrying=null; d.rest=2.8; d.bark={text:"Heh.",life:1}; }
  } else {
    // every so often he gets a taste for footwear, and he announces it
    d.crocUrge-=dt;
    if (d.crocUrge<=0 && d.crocMode<=0 && T.shoes.some(s=>!s.gone)){
      d.crocMode=7; d.crocUrge=rand(13,17);
      d.bark={text:"Shoes\u2026",life:1.6};
      tToast("HE'S GOING FOR THE CROCS","#ff6a5e",d.x,d.y-58);
      sfx.bark();
    }
    if (d.crocMode>0) d.crocMode-=dt;

    let best=null, bestD=1e9;
    if (d.crocMode>0){
      for (const sh of T.shoes){
        if (sh.gone) continue;
        const dd=Math.hypot(sh.x-d.x,sh.y-d.y);
        if (dd<bestD){ bestD=dd; best=sh; }
      }
    }
    if (!best){
      for (const l of T.loose){
        const dd=Math.hypot(l.x-d.x,l.y-d.y);
        if (dd<bestD){ bestD=dd; best=l; }
      }
      for (const sh of T.shoes){
        if (sh.gone) continue;
        const dd=Math.hypot(sh.x-d.x,sh.y-d.y)*1.35;
        if (dd<bestD){ bestD=dd; best=sh; }
      }
    }
    d.target=best;
    if (best){
      const dx=best.x-d.x, dy=best.y-d.y, dd=Math.hypot(dx,dy)||1;
      if (dd>18){
        d.x+=dx/dd*tDogSpeed()*dt; d.y+=dy/dd*tDogSpeed()*dt;
        d.face=dx>0?0:Math.PI;
        d.chew=0;
      } else {
        d.chew+=dt;
        if (d.chew > (best.kind==="croc" ? 1.35 : .6)){
          d.chew=0;
          if (best.kind==="croc" && !best.gone){ best.gone=true; tDogGrabs(best); }
          else {
            const i=T.loose.indexOf(best);
            if (i>=0){ T.loose.splice(i,1); tDogGrabs(best); }
          }
        }
      }
    } else {
      d.target=null;
      d.x+=Math.cos(T.t*.7)*40*dt; d.y+=Math.sin(T.t*.5)*30*dt;
    }
  }
  d.x=clamp(d.x,T_FIELD.x0,T_FIELD.x1); d.y=clamp(d.y,T_FIELD.y0,T_FIELD.y1);
  tPushOut(d);
}

// ------------------------------------------------------------ room art
function bakeTitaRoom(){
  tbg=document.createElement("canvas"); tbg.width=W; tbg.height=H;
  const b=tbg.getContext("2d");

  // ---- back wall
  const wall=b.createLinearGradient(0,0,0,196);
  wall.addColorStop(0,"#efeae2"); wall.addColorStop(1,"#d8d1c6");
  b.fillStyle=wall; b.fillRect(0,0,W,196);

  // ---- wood plank floor, warm lamp light
  const fl=b.createLinearGradient(0,196,0,H);
  fl.addColorStop(0,"#c2a077"); fl.addColorStop(.5,"#b08d64"); fl.addColorStop(1,"#96754f");
  b.fillStyle=fl; b.fillRect(0,196,W,H-196);
  b.save(); b.beginPath(); b.rect(0,196,W,H-196); b.clip();
  b.translate(0,196);
  for (let row=0;row<9;row++){
    const y=row*58, off=(row%2)*90;
    for (let cx=-140;cx<W+160;cx+=210){
      const x=cx+off+row*24;
      b.fillStyle="rgba(255,255,255,"+(.02+(row%3)*.016)+")";
      b.fillRect(x,y,206,54);
      b.strokeStyle="rgba(72,46,24,.24)"; b.lineWidth=1.6;
      b.strokeRect(x+.5,y+.5,206,54);
      b.strokeStyle="rgba(120,86,50,.16)"; b.lineWidth=1;
      for(let g=0;g<3;g++){
        b.beginPath(); b.moveTo(x+12,y+12+g*15);
        b.bezierCurveTo(x+70,y+9+g*15,x+140,y+16+g*15,x+196,y+11+g*15); b.stroke();
      }
    }
    b.strokeStyle="rgba(60,38,18,.22)"; b.lineWidth=2;
    b.beginPath(); b.moveTo(0,y); b.lineTo(W,y); b.stroke();
  }
  b.restore();

  // ---- baseboard
  b.fillStyle="#f7f4ee"; b.fillRect(0,182,W,15);
  b.fillStyle="rgba(0,0,0,.13)"; b.fillRect(0,196,W,5);

  // ---- area rug under the coffee table
  b.save();
  b.fillStyle="#9c8676"; b.beginPath(); b.ellipse(455,432,268,146,0,0,Math.PI*2); b.fill();
  b.fillStyle="#8b7566"; b.beginPath(); b.ellipse(455,432,240,128,0,0,Math.PI*2); b.fill();
  b.strokeStyle="rgba(238,228,214,.34)"; b.lineWidth=3;
  for(let i=1;i<5;i++){ b.beginPath(); b.ellipse(455,432,60+i*44,32+i*24,0,0,Math.PI*2); b.stroke(); }
  b.restore();

  // ---- staircase, left. this is the no-go zone
  b.save();
  b.fillStyle="#e6e0d6"; b.fillRect(STAIRS.x,STAIRS.y-40,STAIRS.w,STAIRS.h+40);
  for(let i=0;i<7;i++){
    const y=STAIRS.y+18+i*40, w=STAIRS.w-i*7;
    b.fillStyle=i%2?"#cbbfab":"#d8cdba"; b.fillRect(STAIRS.x,y,w,30);
    b.fillStyle="rgba(255,255,255,.5)"; b.fillRect(STAIRS.x,y,w,5);
    b.fillStyle="rgba(60,40,22,.2)"; b.fillRect(STAIRS.x,y+30,w,5);
  }
  b.strokeStyle="#3a3229"; b.lineWidth=7; b.lineCap="round";
  b.beginPath(); b.moveTo(STAIRS.x+8,STAIRS.y+250); b.lineTo(STAIRS.w-6,STAIRS.y-24); b.stroke();
  b.lineWidth=4;
  for(let i=0;i<6;i++){
    const t=i/5, x=lerp(STAIRS.x+14,STAIRS.w-10,t), y=lerp(STAIRS.y+248,STAIRS.y-22,t);
    b.beginPath(); b.moveTo(x,y); b.lineTo(x,y+50); b.stroke();
  }
  b.restore();

  // ---- media console + TV on the back wall
  b.fillStyle="#f2eee7"; b.beginPath(); b.roundRect(510,150,290,42,7); b.fill();
  b.strokeStyle="rgba(90,70,48,.3)"; b.lineWidth=2;
  b.beginPath(); b.moveTo(606,150); b.lineTo(606,192); b.stroke();
  b.beginPath(); b.moveTo(702,150); b.lineTo(702,192); b.stroke();
  b.fillStyle="#1b1f22"; b.beginPath(); b.roundRect(534,44,242,102,7); b.fill();
  const scr=b.createLinearGradient(540,50,770,140);
  scr.addColorStop(0,"#2b7fa8"); scr.addColorStop(1,"#155a86");
  b.fillStyle=scr; b.fillRect(541,51,228,88);
  b.fillStyle="rgba(255,255,255,.16)";
  b.beginPath(); b.moveTo(541,120); b.lineTo(769,86); b.lineTo(769,139); b.lineTo(541,139); b.closePath(); b.fill();
  chunky(b,"BERNARD",655,86,17,"#ffd75e","#4a1f08",700);
  b.fillStyle="#b6f23a"; b.beginPath(); b.arc(655,110,7,0,Math.PI*2); b.fill();

  // ---- window, right wall
  b.fillStyle="#dfe8ef"; b.beginPath(); b.roundRect(838,40,54,140,5); b.fill();
  b.fillStyle="#1d2b39"; b.fillRect(844,46,42,128);
  b.strokeStyle="#f4f1ea"; b.lineWidth=4;
  b.beginPath(); b.moveTo(865,46); b.lineTo(865,174); b.stroke();
  b.beginPath(); b.moveTo(844,110); b.lineTo(886,110); b.stroke();

  // ---- white sectional along the bottom
  function couch(x,y,w,h){
    b.fillStyle="rgba(60,40,22,.2)";
    b.beginPath(); b.ellipse(x+w/2,y+h+6,w*.5,13,0,0,Math.PI*2); b.fill();
    b.fillStyle="#e9e6df"; b.beginPath(); b.roundRect(x,y,w,h,17); b.fill();
    b.fillStyle="#fbfaf7"; b.beginPath(); b.roundRect(x+9,y-16,w-18,h*.55,15); b.fill();
    b.strokeStyle="rgba(150,140,124,.5)"; b.lineWidth=2;
    b.beginPath(); b.moveTo(x+w/2,y-12); b.lineTo(x+w/2,y+h-12); b.stroke();
    b.fillStyle="rgba(255,255,255,.7)"; b.beginPath(); b.roundRect(x+7,y+5,w-14,9,5); b.fill();
  }
  couch(96,614,232,86);
  couch(486,620,246,86);

  // ---- gold coffee table
  b.fillStyle="rgba(50,32,16,.28)";
  b.beginPath(); b.ellipse(456,424,74,26,0,0,Math.PI*2); b.fill();
  const gd=b.createLinearGradient(392,372,520,440);
  gd.addColorStop(0,"#f0d489"); gd.addColorStop(.45,"#c99b34"); gd.addColorStop(1,"#8f671c");
  b.fillStyle=gd; b.beginPath(); b.ellipse(456,398,70,30,0,0,Math.PI*2); b.fill();
  b.fillStyle="#a97c26"; b.fillRect(386,398,140,22);
  b.beginPath(); b.ellipse(456,420,70,28,0,0,Math.PI*2); b.fill();
  b.fillStyle="rgba(255,244,206,.5)";
  b.beginPath(); b.ellipse(432,390,32,11,-.25,0,Math.PI*2); b.fill();

  // ---- dog bed, top right
  b.fillStyle="#c99a6f"; b.beginPath(); b.ellipse(DOGBED.x,DOGBED.y+6,66,32,0,0,Math.PI*2); b.fill();
  b.fillStyle="#e0b98d"; b.beginPath(); b.ellipse(DOGBED.x,DOGBED.y,54,24,0,0,Math.PI*2); b.fill();

  // ---- warm lamp pools + corner shade
  const lamp=b.createRadialGradient(620,300,30,620,300,420);
  lamp.addColorStop(0,"rgba(255,214,140,.24)"); lamp.addColorStop(1,"rgba(255,214,140,0)");
  b.fillStyle=lamp; b.fillRect(0,150,W,H-150);
  const cool=b.createRadialGradient(90,240,20,90,240,300);
  cool.addColorStop(0,"rgba(90,140,220,.16)"); cool.addColorStop(1,"rgba(90,140,220,0)");
  b.fillStyle=cool; b.fillRect(0,120,420,460);
}

// ------------------------------------------------------------ toy art
function drawToy(kind,x,y,s,spin){
  s=s||1;
  ctx.save(); ctx.translate(x,y); ctx.rotate(spin||0); ctx.scale(s,s);
  if (kind==="sloth"){
    softShadow(ctx,2,16,20,7,.3);
    ctx.strokeStyle="#a89b86"; ctx.lineWidth=7; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(-6,-4); ctx.lineTo(-22,-16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6,-4); ctx.lineTo(22,-16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5,10); ctx.lineTo(-16,20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(5,10); ctx.lineTo(16,20); ctx.stroke();
    blob(ctx,0,4,11,14,0,"#bdb09a","#8a7d69");
    for(let i=0;i<9;i++){
      const a=i/9*6.28;
      ctx.strokeStyle="rgba(150,140,120,.75)"; ctx.lineWidth=1.8;
      ctx.beginPath(); ctx.moveTo(Math.cos(a)*10,4+Math.sin(a)*13);
      ctx.lineTo(Math.cos(a)*15,4+Math.sin(a)*18); ctx.stroke();
    }
    orb(ctx,0,-11,9,"#c8bca7","#8f8370",false);
    ctx.fillStyle="#efe9dc"; ctx.beginPath(); ctx.ellipse(0,-9,6,4.6,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#4b4034";
    ctx.beginPath(); ctx.arc(-2.6,-11,1.5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(2.6,-11,1.5,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#4b4034"; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.arc(0,-7,2.6,.2,Math.PI-.2); ctx.stroke();
  } else if (kind==="carrot"){
    softShadow(ctx,2,20,13,7,.3);
    const cg=ctx.createLinearGradient(-9,-22,9,24);
    cg.addColorStop(0,"#ffa63f"); cg.addColorStop(.5,"#f4751a"); cg.addColorStop(1,"#c9520c");
    ctx.fillStyle=cg;
    ctx.beginPath(); ctx.moveTo(-9,-20); ctx.lineTo(9,-20);
    ctx.quadraticCurveTo(6,16,0,26); ctx.quadraticCurveTo(-6,16,-9,-20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(150,58,6,.5)"; ctx.lineWidth=1.6;
    for(let i=0;i<7;i++){
      const t=i/7, yy=-16+t*38, hw=8.4*(1-t*.85);
      ctx.beginPath(); ctx.moveTo(-hw,yy); ctx.quadraticCurveTo(0,yy+3,hw,yy); ctx.stroke();
    }
    ctx.fillStyle="#6cae42";
    for(const a of [-.55,0,.55]){
      ctx.save(); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(0,-26,4,9,0,0,Math.PI*2); ctx.fill();
      ctx.restore();
    }
  } else if (kind==="gecko"){
    softShadow(ctx,2,14,21,7,.3);
    ctx.strokeStyle="#f0a24d"; ctx.lineWidth=7; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(-4,2); ctx.quadraticCurveTo(-20,4,-24,-12); ctx.stroke();
    ctx.strokeStyle="#eda054"; ctx.lineWidth=6;
    ctx.beginPath(); ctx.moveTo(-2,-6); ctx.lineTo(-14,-14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-2,8); ctx.lineTo(-14,16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8,-6); ctx.lineTo(19,-13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8,8); ctx.lineTo(19,15); ctx.stroke();
    blob(ctx,0,1,15,10,0,"#f6ab5d","#c47822");
    ctx.fillStyle="#5ec8cf";
    for(const [sx,sy] of [[-7,-3],[-2,4],[4,-4],[8,3],[-9,4],[2,-6]]){
      ctx.beginPath(); ctx.ellipse(sx,sy,2.4,1.9,0,0,Math.PI*2); ctx.fill();
    }
    orb(ctx,15,2,8,"#f9b268","#c47822",false);
    for(const ey of [-3.4,3.4]){
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(18,ey,2.9,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#1a1410"; ctx.beginPath(); ctx.arc(18.6,ey,1.7,0,Math.PI*2); ctx.fill();
    }
  } else { // croc
    softShadow(ctx,2,10,15,6,.3);
    const pink=arguments[5]!==false;
    const lo=pink?"#e2609a":"#b9b4ab", hi=pink?"#ff9ec4":"#f2efe8";
    const g=ctx.createLinearGradient(-14,-8,14,10);
    g.addColorStop(0,hi); g.addColorStop(1,lo);
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(-15,4); ctx.quadraticCurveTo(-16,-8,-4,-9);
    ctx.quadraticCurveTo(12,-10,15,0); ctx.quadraticCurveTo(16,9,4,10);
    ctx.quadraticCurveTo(-12,11,-15,4); ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(0,0,0,.28)";
    for(const [hx,hy] of [[-6,-3],[0,-4],[6,-2],[-3,2],[3,1],[9,2]]){
      ctx.beginPath(); ctx.arc(hx,hy,1.5,0,Math.PI*2); ctx.fill();
    }
    ctx.strokeStyle=lo; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(-14,2); ctx.quadraticCurveTo(-19,7,-11,9); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------ people art
function drawKid(){
  const p=T.player, bob=Math.sin(p.phase)*2.4;
  softShadow(ctx,p.x+7,p.y+20,20,8,.36);
  ctx.save(); ctx.translate(p.x,p.y+bob); ctx.scale(p.face,1);
  ctx.lineCap="round";
  // pink Crocs
  for (const [lx,sw] of [[-8,1],[8,-1]]){
    const sx=lx+Math.sin(p.phase)*5*sw;
    ctx.fillStyle="#ff8dc0";
    ctx.beginPath(); ctx.ellipse(sx,25,7.5,4.6,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.beginPath(); ctx.arc(sx-1.5,24,1,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(sx+1.5,24,1,0,Math.PI*2); ctx.fill();
  }
  // black joggers
  limb(ctx,-5,6,-8+Math.sin(p.phase)*5,22,7,"#3a3a40","#17171c");
  limb(ctx,5,6,8-Math.sin(p.phase)*5,22,7,"#3a3a40","#17171c");
  // white tee
  blob(ctx,0,-2,13,15,0,"#fdfdfb","#cfcabd");
  // the 100 days graphic
  ctx.fillStyle="#f0709a"; ctx.beginPath(); ctx.arc(-2.5,-2,3.4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#59b7c9"; ctx.beginPath(); ctx.arc(2.5,-2,3.4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#e8b93f"; ctx.beginPath(); ctx.arc(0,-7,2.4,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#57a05a"; ctx.lineWidth=1.6;
  ctx.beginPath(); ctx.arc(0,-2,7.5,.5,2.6); ctx.stroke();
  // arms
  limb(ctx,-11,-6,-16-Math.sin(p.phase)*4,7,5,"#e8b48c","#b8804f");
  limb(ctx,11,-6,16+Math.sin(p.phase)*4,7,5,"#e8b48c","#b8804f");
  // head + long brown hair
  ctx.fillStyle="#5b3a22";
  ctx.beginPath(); ctx.ellipse(-1,-19,12.5,13,0,0,Math.PI*2); ctx.fill();
  orb(ctx,2,-19,9.5,"#f3c299","#c08a56",false);
  ctx.fillStyle="#6b452a";
  ctx.beginPath(); ctx.ellipse(1,-26,11,6.5,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-8,-16,5,11,.2,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#2b1d12";
  ctx.beginPath(); ctx.arc(6,-20,1.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(10.5,-20,1.5,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#b5705c"; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.arc(8.4,-16,2.4,.25,Math.PI-.25); ctx.stroke();
  ctx.fillStyle="#ff9ec4";
  ctx.beginPath(); ctx.arc(-2,-29,2.6,0,Math.PI*2); ctx.fill();
  ctx.restore();

  // whatever she's hauling, stacked overhead
  T.carry.forEach((k,i)=>{
    const a=T.t*2.1+i*(6.283/Math.max(T.carry.length,1));
    drawToy(k,p.x+Math.cos(a)*17,p.y-44+bob+Math.sin(a)*5-i*3,.62,Math.sin(a)*.3,false);
  });
  if (T.player.freeze>0){
    chunky(ctx,"!",p.x,p.y-62+bob,22,"#ff9ec4","#5a1030",700);
  }
}

function drawTitaChar(){
  const ti=T.tita;
  if (ti.out<=0){
    // just her shadow on the stairs, waiting
    const a=.18+ti.anger*.5;
    ctx.fillStyle="rgba(30,18,24,"+a+")";
    ctx.beginPath(); ctx.ellipse(STAIRS.x+72,STAIRS.y+120,34,54,0,0,Math.PI*2); ctx.fill();
    if (ti.anger>.25){
      ctx.globalAlpha=clamp(ti.anger,0,1);
      chunky(ctx,"\uD83D\uDC40",STAIRS.x+72,STAIRS.y+96,26,"#ff9ec4","#5a1030",700);
      ctx.globalAlpha=1;
    }
    return;
  }
  const bob=Math.sin(ti.phase)*2.6;
  softShadow(ctx,ti.x+8,ti.y+22,22,9,.4);
  ctx.save(); ctx.translate(ti.x,ti.y+bob); ctx.scale(ti.face,1);
  ctx.lineCap="round";
  // flip flops
  for (const [lx,sw] of [[-7,1],[7,-1]]){
    const sx=lx+Math.sin(ti.phase)*5*sw;
    ctx.fillStyle="#2a2a30";
    ctx.beginPath(); ctx.ellipse(sx,27,6.5,3.6,0,0,Math.PI*2); ctx.fill();
  }
  limb(ctx,-5,8,-7+Math.sin(ti.phase)*5,24,6.5,"#e8b48c","#b8804f");
  limb(ctx,5,8,7-Math.sin(ti.phase)*5,24,6.5,"#e8b48c","#b8804f");
  // coral dress
  const dg=ctx.createLinearGradient(-15,-16,15,12);
  dg.addColorStop(0,"#ff9d80"); dg.addColorStop(1,"#e2664c");
  ctx.fillStyle=dg;
  ctx.beginPath();
  ctx.moveTo(-12,-16); ctx.lineTo(12,-16);
  ctx.quadraticCurveTo(18,4,16,12); ctx.lineTo(-16,12);
  ctx.quadraticCurveTo(-18,4,-12,-16); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#ffb59c";
  ctx.beginPath(); ctx.ellipse(-12,-13,5,5.5,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(12,-13,5,5.5,0,0,Math.PI*2); ctx.fill();
  // arms, one wagging
  const wag=Math.sin(T.t*13)*7;
  limb(ctx,-13,-10,-19,6,5,"#e8b48c","#b8804f");
  limb(ctx,13,-10,20,-14+wag,5,"#e8b48c","#b8804f");
  // the pointing finger
  ctx.fillStyle="#f0bd93";
  ctx.beginPath(); ctx.arc(21,-15+wag,3,0,Math.PI*2); ctx.fill();
  // head, dark hair pulled back
  ctx.fillStyle="#2e2018";
  ctx.beginPath(); ctx.ellipse(0,-24,11.5,11.5,0,0,Math.PI*2); ctx.fill();
  orb(ctx,1.5,-23,9.2,"#efbe95","#bd8654",false);
  ctx.fillStyle="#2e2018";
  ctx.beginPath(); ctx.ellipse(0,-30,10.5,6,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-9,-26,4,6,.3,0,Math.PI*2); ctx.fill();
  // stern brows and open scolding mouth
  ctx.strokeStyle="#2e2018"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(2,-27.5); ctx.lineTo(7,-26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9.5,-26); ctx.lineTo(13,-27.5); ctx.stroke();
  ctx.fillStyle="#2b1d12";
  ctx.beginPath(); ctx.arc(5,-23.5,1.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(10.5,-23.5,1.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#8e3040";
  ctx.beginPath(); ctx.ellipse(8,-18,3.4,2.6+Math.sin(T.t*15)*.9,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  if (ti.bark) bubble(ti.x,ti.y-56,ti.bark,"#fff0f5","#7a1436");
}

// ------------------------------------------------------------ HUD + draw
function drawTitaHUD(){
  goldPanel(ctx,16,14,182,52,13);
  ctx.textAlign="left"; ctx.textBaseline="middle";
  chunky(ctx,String(T.score),30,38,26,"#fff6c9","#4a1f08",700);
  ctx.textAlign="right";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.5)"; ctx.fillText("BEST "+T.best,186,30);

  const gw=154,gx=25,gy=76,gf=clamp(T.score/T_WIN,0,1);
  ctx.fillStyle="rgba(6,18,10,.7)";
  ctx.beginPath(); ctx.roundRect(gx-5,gy-5,gw+10,20,9); ctx.fill();
  ctx.fillStyle="rgba(0,0,0,.5)";
  ctx.beginPath(); ctx.roundRect(gx,gy,gw,11,6); ctx.fill();
  const gg=ctx.createLinearGradient(0,gy,0,gy+11);
  if (gf>=.8){ gg.addColorStop(0,"#fff6c9"); gg.addColorStop(1,"#e0a512"); }
  else { gg.addColorStop(0,"#a9ef5e"); gg.addColorStop(1,"#59a012"); }
  ctx.fillStyle=gg; ctx.beginPath(); ctx.roundRect(gx,gy,Math.max(5,gw*gf),11,6); ctx.fill();
  ctx.textAlign="left"; ctx.font="600 10px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.62)";
  ctx.fillText("TOY BOX  "+T.score+" / "+T_WIN,gx+2,gy+25);

  // clock
  const low=T.timeLeft<=15;
  goldPanel(ctx,W/2-58,14,116,44,12);
  ctx.textAlign="center";
  const mm=Math.floor(T.timeLeft/60), ss=Math.floor(T.timeLeft%60);
  chunky(ctx,mm+":"+String(ss).padStart(2,"0"),W/2,36,23,
    low?(Math.sin(T.pulse*5)>0?"#ff8a7a":"#fff6c9"):"#fff6c9","#4a1f08",700);

  // crocs remaining
  goldPanel(ctx,W-186,14,170,52,13);
  ctx.textAlign="left";
  ctx.font="600 10px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.55)";
  ctx.fillText("CROCS CHEWED",W-172,27);
  for(let i=0;i<T_STRIKES;i++){
    const cx=W-166+i*26, gone=i<T.strikes;
    ctx.globalAlpha=gone?1:.28;
    drawToy("croc",cx,48,.62,0,true);
    ctx.globalAlpha=1;
    if (gone){
      ctx.strokeStyle="#ff5a48"; ctx.lineWidth=2.6;
      ctx.beginPath(); ctx.moveTo(cx-8,42); ctx.lineTo(cx+8,54); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx+8,42); ctx.lineTo(cx-8,54); ctx.stroke();
    }
  }

  // shoo cooldown
  const sr=30, sx=W-64, sy=H-64;
  ctx.fillStyle=T.shooCool>0?"rgba(20,26,20,.55)":"rgba(182,242,58,.9)";
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.5)"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.stroke();
  if (T.shooCool>0){
    ctx.strokeStyle="#b6f23a"; ctx.lineWidth=5;
    ctx.beginPath(); ctx.arc(sx,sy,sr-4,-Math.PI/2,-Math.PI/2+(1-T.shooCool/3)*6.283); ctx.stroke();
  }
  ctx.textAlign="center"; ctx.textBaseline="middle";
  chunky(ctx,"SHOO",sx,sy,13,T.shooCool>0?"#8fa07f":"#28450f","rgba(0,0,0,.35)",700);

  // carry pips
  ctx.textAlign="center";
  for(let i=0;i<T_CARRY;i++){
    const cx=W/2-26+i*26, has=i<T.carry.length;
    ctx.fillStyle=has?"#b6f23a":"rgba(255,255,255,.2)";
    ctx.beginPath(); ctx.arc(cx,H-30,8,0,Math.PI*2); ctx.fill();
  }
  ctx.font="600 10px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.6)";
  ctx.fillText(T.carry.length?"carrying "+tCarryValue()+" \u2014 get to the bin":"grab the toys",W/2,H-50);
}

function drawTita(){
  ctx.save();
  if (T.shake>.4){
    const s=T.shake*.5;
    ctx.translate(rand(-s,s),rand(-s,s));
  }
  ctx.drawImage(tbg,0,0);

  // the stairs glow hotter the angrier she gets
  const ti=T.tita, warn=ti.out>0?1:ti.anger;
  if (warn>.02){
    ctx.save();
    ctx.globalAlpha=.16+warn*.4;
    const wg=ctx.createLinearGradient(STAIRS.x,0,STAIRS.x+STAIRS.w+60,0);
    wg.addColorStop(0,"rgba(255,90,140,.9)"); wg.addColorStop(1,"rgba(255,90,140,0)");
    ctx.fillStyle=wg; ctx.fillRect(STAIRS.x,STAIRS.y-40,STAIRS.w+60,STAIRS.h+40);
    ctx.restore();
  }
  ctx.setLineDash([9,8]);
  ctx.strokeStyle="rgba(255,120,160,"+(.25+warn*.5)+")"; ctx.lineWidth=3;
  ctx.beginPath();
  ctx.moveTo(STAIRS.x+STAIRS.w,STAIRS.y-40); ctx.lineTo(STAIRS.x+STAIRS.w,STAIRS.y+STAIRS.h);
  ctx.lineTo(STAIRS.x,STAIRS.y+STAIRS.h); ctx.stroke();
  ctx.setLineDash([]);

  // toy bin
  softShadow(ctx,T_BIN.x+5,T_BIN.y+26,44,14,.35);
  const bg2=ctx.createLinearGradient(T_BIN.x-44,T_BIN.y-30,T_BIN.x+44,T_BIN.y+28);
  bg2.addColorStop(0,"#7fc8e8"); bg2.addColorStop(1,"#2f7fae");
  ctx.fillStyle=bg2;
  ctx.beginPath(); ctx.roundRect(T_BIN.x-44,T_BIN.y-26,88,54,10); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.32)";
  ctx.beginPath(); ctx.roundRect(T_BIN.x-44,T_BIN.y-26,88,13,7); ctx.fill();
  ctx.textAlign="center"; ctx.textBaseline="middle";
  chunky(ctx,"TOYS",T_BIN.x,T_BIN.y+6,15,"#fff6c9","#12405c",700);
  if (T.carry.length){
    const pl=(Math.sin(T.pulse*3)+1)/2;
    ctx.strokeStyle="rgba(182,242,58,"+(.4+pl*.5)+")"; ctx.lineWidth=4;
    ctx.beginPath(); ctx.roundRect(T_BIN.x-49,T_BIN.y-31,98,64,13); ctx.stroke();
  }

  // loose things on the floor
  for (const sh of T.shoes){ if (!sh.gone) drawToy("croc",sh.x,sh.y,1,sh.spin,sh.pink); }
  for (const l of T.loose){
    if (l.fresh>0){
      ctx.strokeStyle="rgba(255,246,201,"+clamp(l.fresh,0,1)*.8+")"; ctx.lineWidth=3;
      ctx.beginPath(); ctx.arc(l.x,l.y,26+(1-l.fresh)*16,0,Math.PI*2); ctx.stroke();
    }
    drawToy(l.kind,l.x,l.y,1,l.spin);
  }

  // what Bernard is stalking right now
  if (T.dog.crocMode>0 && T.dog.flee<=0 && !T.dog.carrying){
    const pl=(Math.sin(T.pulse*5)+1)/2;
    ctx.strokeStyle="rgba(255,90,110,"+(.35+pl*.4)+")"; ctx.lineWidth=3;
    ctx.beginPath(); ctx.ellipse(T.dog.x,T.dog.y+16,40,15,0,0,Math.PI*2); ctx.stroke();
  }
  const tg=T.dog.target;
  if (tg && !tg.gone && T.dog.flee<=0 && !T.dog.carrying){
    const croc=tg.kind==="croc", pl=(Math.sin(T.pulse*4)+1)/2;
    ctx.strokeStyle=croc?"rgba(255,90,110,"+(.5+pl*.45)+")":"rgba(255,190,90,"+(.32+pl*.3)+")";
    ctx.lineWidth=croc?4:3;
    ctx.setLineDash([7,6]);
    ctx.beginPath(); ctx.arc(tg.x,tg.y,26+pl*4,0,Math.PI*2); ctx.stroke();
    ctx.setLineDash([]);
    if (T.dog.chew>0){
      ctx.strokeStyle=croc?"#ff5a6e":"#ffbe5a"; ctx.lineWidth=5;
      const lim=croc?1.35:.6;
      ctx.beginPath(); ctx.arc(tg.x,tg.y,32,-Math.PI/2,-Math.PI/2+clamp(T.dog.chew/lim,0,1)*6.283); ctx.stroke();
    }
  }

  // actors, sorted so the closer one overlaps
  const cast=[
    {y:T.dog.y, f:()=>{
        drawDog(T.dog,T.t);
        if (T.dog.carrying){
          const fx=Math.cos(T.dog.face)<0?T.dog.x-36:T.dog.x+36;
          drawToy(T.dog.carrying,fx,T.dog.y-6,.7,Math.sin(T.t*8)*.2,false);
        }
      }},
    {y:T.player.y, f:drawKid},
    {y:T.tita.out>0?T.tita.y:-1, f:drawTitaChar}
  ].sort((a,b)=>a.y-b.y);
  for (const c of cast) c.f();

  for (const p of T.particles){
    ctx.globalAlpha=clamp(p.life*1.7,0,1);
    ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  for (const c of T.confetti){
    ctx.globalAlpha=clamp(c.life,0,1);
    ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.rot);
    ctx.fillStyle=c.col; ctx.fillRect(-c.sz/2,-c.sz/3,c.sz,c.sz*.66);
    ctx.restore();
  }
  ctx.globalAlpha=1;

  ctx.textAlign="center"; ctx.textBaseline="middle";
  for (const s of T.toasts){
    ctx.globalAlpha=clamp(s.life*1.5,0,1);
    chunky(ctx,s.text,s.x,s.y,17,s.color,"#231206",700);
  }
  ctx.globalAlpha=1;

  if (!POSTER){ drawMotes(T.t); drawTitaHUD(); comboDraw(T,W/2,86); }
  ctx.restore();

  drawGlass();
  if (T.flash>0){
    ctx.fillStyle="rgba("+T.flashCol+","+(T.flash*.24)+")";
    ctx.fillRect(0,0,W,H);
  }
}

// ================================================================
//  BERNARDY FLAP  —  he finally learns to fly. Badly.
// ================================================================
const F_GRAV = 940, F_FLAP = -368, F_TERM = 505;
const F_GROUND = 596, F_CEIL = 8;
// no win line — Bernardy Flap is a personal-best chase
const F_GATE = 10, F_BALL = 25;          // scoring

let F = null;
let fbg = null;

function newFlap(best){
  return {
    combo:{n:0,t:0,mult:1,pop:0},
    t:0, pulse:0, running:true, started:false, won:false,
    score:0, best:best||0, passed:0, balls:0,
    bird:{ x:214, y:300, vy:0, flap:0, wing:0, tilt:0 },
    gates:[], nextX:640, scroll:0, cloudX:0,
    speed:172, shake:0, flash:0, flashCol:"224,58,47",
    toasts:[], particles:[], confetti:[], winFx:0, deadFor:0
  };
}
const fGapH  = () => Math.max(176, 244 - F.passed*2.0);
const fSpeed = () => Math.min(272, 164 + F.passed*2.8);

function fToast(text,color,x,y){
  F.toasts.push({text,color,x:x===undefined?W/2:x,y:y===undefined?200:y,life:1.1});
}
function fBurst(x,y,color,n){
  for(let i=0;i<n;i++){
    const a=rand(0,6.28), s=rand(60,220);
    F.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-50,life:rand(.3,.7),color,r:rand(2,5)});
  }
}
function flapJump(){
  if (!F || !F.running) return;
  if (!F.started){ F.started=true; }
  F.bird.vy = F_FLAP;
  F.bird.flap = 1;
  sfx.flap();
  fBurst(F.bird.x-22,F.bird.y+10,"rgba(255,255,255,.85)",8);
  fBurst(F.bird.x-8,F.bird.y+16,"rgba(255,210,120,.7)",4);
}
function fSpawnGate(){
  const gh=fGapH();
  const gy=rand(96+gh/2, F_GROUND-84-gh/2);
  F.gates.push({
    x:F.nextX, gapY:gy, gapH:gh, passed:false,
    ball:{ y:gy+rand(-gh*.22,gh*.22), taken:false, spin:0 },
    kind: Math.random()<.22 ? "gold" : "green"
  });
  F.nextX += rand(268,326);
}
function fEnd(reason){
  if (!F.running) return;
  F.running=false;
  const newBest = F.score>F.best && F.score>0;
  if (newBest){
    F.best=F.score; saveFlapBest(F.best); F.won=true; sfx.win();
    const cols=["#ffcf3a","#b6f23a","#ff8fc4","#6fd0ff","#fff6c9"];
    for(let i=0;i<90;i++)
      F.confetti.push({ x:rand(0,W), y:rand(-240,-10), vx:rand(-46,46), vy:rand(70,230),
        sz:rand(6,13), rot:rand(0,6.3), vr:rand(-7,7),
        col:cols[Math.floor(rand(0,cols.length))], life:rand(2.2,4.2) });
  } else sfx.over();
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost");
  over.classList.add(newBest?"won":"lost");
  document.getElementById("overShot").style.backgroundImage="var(--ph-flap)";
  const title = newBest ? "New best!" : reason==="ground" ? "Belly landing" : "Splat";
  const line = (reason==="ground" ? "He skimmed into the grass" : "He clipped the bricks")+
        " after "+F.passed+" gates. "+F.score+" points, "+F.balls+" balls"+
        (newBest ? " \u2014 your best yet." : ". Best so far: "+F.best+".");
  document.getElementById("overTitle").textContent=title;
  document.getElementById("finalLine").textContent=line;
  over.classList.add("on");
}
function saveFlapBest(v){ try{ const o=+localStorage.getItem("flap_best")||0; if(v>o) ARCADE_FLASH.flap=true; localStorage.setItem("flap_best",String(v)); }catch(e){} }
function loadFlapBest(){ try{ const v=+localStorage.getItem("flap_best"); if(v&&F) F.best=v; }catch(e){} }

// ------------------------------------------------------------ update
function updateFlap(dt){
  if (!F) return;
  pollGamepad();
  F.t+=dt; F.pulse+=dt*3.4;
  F.cloudX-=dt*14;
  comboTick(F,dt);
  F.trail=F.trail||[]; trailTick(F.trail,dt);
  if (F.started && F.running) trailPush(F.trail,F.bird.x,F.bird.y,{tilt:F.bird.tilt});

  for (const p of F.particles){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=320*dt; p.life-=dt; }
  F.particles=F.particles.filter(p=>p.life>0);
  for (const s of F.toasts){ s.y-=26*dt; s.life-=dt; }
  F.toasts=F.toasts.filter(s=>s.life>0);
  for (const c of F.confetti){ c.x+=c.vx*dt; c.y+=c.vy*dt; c.vy+=52*dt; c.rot+=c.vr*dt; c.life-=dt; }
  F.confetti=F.confetti.filter(c=>c.life>0&&c.y<H+40);
  F.shake=Math.max(0,F.shake-dt*30);
  F.flash=Math.max(0,F.flash-dt*2.2);
  F.winFx=Math.max(0,F.winFx-dt);
  F.bird.flap=Math.max(0,F.bird.flap-dt*3.4);
  F.bird.wing+=dt*(F.bird.flap>0?26:11);

  if (!F.running){ F.deadFor+=dt; return; }

  const b=F.bird;
  if (!F.started){
    // hovering on the title beat, waiting for the first flap
    b.y = 300 + Math.sin(F.t*3)*12;
    b.tilt = Math.sin(F.t*3)*.08;
    return;
  }

  b.vy = Math.min(F_TERM, b.vy + F_GRAV*dt);
  b.y += b.vy*dt;
  b.tilt = clamp(b.vy/620, -.62, 1.05);

  const sp=fSpeed();
  F.scroll += sp*dt;
  F.nextX  -= sp*dt;
  for (const g of F.gates) g.x -= sp*dt;
  while (F.nextX < W+180) fSpawnGate();
  F.gates=F.gates.filter(g=>g.x>-130);

  // ---- ground and ceiling
  if (b.y > F_GROUND-22){
    b.y=F_GROUND-22; F.flash=1; F.shake=14; sfx.squish();
    fBurst(b.x,b.y+14,"#8fbe52",18); fEnd("ground"); return;
  }
  if (b.y < F_CEIL+20){
    b.y=F_CEIL+20; b.vy=40; F.flash=.5; F.shake=7;
    if (!F.roofWarned){ F.roofWarned=true; fToast("too high!","#ffd36a",b.x,b.y+50); }
  }

  // ---- gates
  const BR=19;
  for (const g of F.gates){
    const halfW=34;
    const inX = b.x+BR > g.x-halfW && b.x-BR < g.x+halfW;
    if (inX){
      const top=g.gapY-g.gapH/2, bot=g.gapY+g.gapH/2;
      if (b.y-BR < top || b.y+BR > bot){
        F.flash=1; F.shake=15; sfx.squish();
        fBurst(b.x,b.y,"#c2703f",20); fEnd("gate"); return;
      }
    }
    if (!g.passed && g.x+34 < b.x-BR){
      g.passed=true;
      F.passed++;
      // a near-miss on either lip pays extra, a clean centre pass doesn't
      const edge=Math.min(Math.abs(b.y-BR-(g.gapY-g.gapH/2)), Math.abs(g.gapY+g.gapH/2-(b.y+BR)));
      const close = edge<14 ? 8 : 0;
      const gained=F_GATE+close;
      F.score+=gained;
      sfx.gate();
      fToast("+"+gained+(close?"  CLOSE!":""), close?"#ffcf3a":"#b6f23a", b.x+40, b.y-38);
      if (close) fBurst(b.x,b.y,"#ffe07a",10);
    }
    // floating ball in the gap
    const bl=g.ball;
    if (!bl.taken){
      bl.spin+=dt*3;
      if (Math.hypot(g.x-b.x, bl.y-b.y) < BR+14){
        bl.taken=true;
        const m=comboHit(F,g.x,bl.y,fToast);
        const gained=F_BALL*m;
        F.balls++; F.score+=gained;
        sfx.pick(g.kind);
        fBurst(g.x,bl.y,g.kind==="gold"?"#ffcf3a":"#b6f23a",14);
        fToast("+"+gained,"#ffe07a",g.x,bl.y-30);
      }
    }
  }
}

// ------------------------------------------------------------ sky art
function bakeFlapSky(){
  fbg=document.createElement("canvas"); fbg.width=W; fbg.height=H;
  const b=fbg.getContext("2d");

  const sky=b.createLinearGradient(0,0,0,F_GROUND);
  sky.addColorStop(0,"#6fc4e8"); sky.addColorStop(.55,"#a8dcf0"); sky.addColorStop(1,"#dff0e2");
  b.fillStyle=sky; b.fillRect(0,0,W,F_GROUND);

  // low sun glow, matching the yard's golden hour
  const sun=b.createRadialGradient(120,110,20,120,110,340);
  sun.addColorStop(0,"rgba(255,236,170,.85)"); sun.addColorStop(1,"rgba(255,220,140,0)");
  b.fillStyle=sun; b.fillRect(0,0,W,F_GROUND);

  // distant treeline
  b.fillStyle="rgba(70,120,78,.4)";
  for(let x=-40;x<W+60;x+=64){
    const h=44+Math.sin(x*.07)*18;
    b.beginPath(); b.ellipse(x,F_GROUND-104,46,h,0,0,Math.PI*2); b.fill();
  }
  // the brick fence he keeps trying to clear
  b.fillStyle="#b3714a"; b.fillRect(0,F_GROUND-84,W,52);
  b.strokeStyle="rgba(90,52,28,.34)"; b.lineWidth=2;
  for(let r=0;r<3;r++){
    const y=F_GROUND-84+r*17;
    b.beginPath(); b.moveTo(0,y); b.lineTo(W,y); b.stroke();
    for(let x=(r%2)*34;x<W;x+=68){ b.beginPath(); b.moveTo(x,y); b.lineTo(x,y+17); b.stroke(); }
  }
  b.fillStyle="#cf9166"; b.fillRect(0,F_GROUND-90,W,8);

  // grass
  const gr=b.createLinearGradient(0,F_GROUND-32,0,H);
  gr.addColorStop(0,"#67b543"); gr.addColorStop(1,"#2c6330");
  b.fillStyle=gr; b.fillRect(0,F_GROUND-32,W,H-F_GROUND+32);
  b.strokeStyle="rgba(30,72,34,.4)"; b.lineWidth=2;
  for(let x=0;x<W;x+=13){
    const h=9+Math.sin(x*.6)*5;
    b.beginPath(); b.moveTo(x,F_GROUND-26); b.lineTo(x+4,F_GROUND-26-h); b.stroke();
  }
}
function drawCloud(x,y,s){
  ctx.fillStyle="rgba(255,255,255,.82)";
  ctx.beginPath();
  ctx.ellipse(x,y,38*s,20*s,0,0,Math.PI*2);
  ctx.ellipse(x+30*s,y+5*s,26*s,15*s,0,0,Math.PI*2);
  ctx.ellipse(x-30*s,y+6*s,24*s,14*s,0,0,Math.PI*2);
  ctx.ellipse(x+6*s,y-14*s,24*s,16*s,0,0,Math.PI*2);
  ctx.fill();
}

// ------------------------------------------------------------ flying Bernard
function drawFlapBernard(){
  const b=F.bird;
  const wing = Math.sin(b.wing)*(b.flap>0?1:.55);
  if (drawSprC("fly", b.x, b.y, 118, 66, b.tilt)) return;
  ctx.save();
  ctx.translate(b.x,b.y);
  ctx.rotate(b.tilt);
  ctx.lineCap="round";

  // ---- back ear, beating like a wing
  ctx.save(); ctx.rotate(-.35+wing*.85);
  const bw=ctx.createLinearGradient(0,-6,-6,-52);
  bw.addColorStop(0,"#3a322b"); bw.addColorStop(1,"#6d5946");
  ctx.fillStyle=bw;
  ctx.beginPath();
  ctx.moveTo(-4,-6); ctx.quadraticCurveTo(-30,-46,-2,-54);
  ctx.quadraticCurveTo(16,-40,10,-4); ctx.closePath(); ctx.fill();
  fur(ctx,-6,-34,14,20,7,9,"rgba(190,150,96,.55)",Math.PI,2.4);
  ctx.restore();

  // ---- plumed tail streaming behind
  const tw=Math.sin(b.wing*.6)*7;
  limb(ctx,-15,3,-34,-4+tw,12,"#d9a257","#8f6224");
  limb(ctx,-32,-3+tw,-44,-9+tw,9,"#cdc4b2","#8b8172");

  // ---- tucked legs
  limb(ctx,-4,12,-9,22+Math.sin(b.wing)*3,6,"#c4883f","#8a5a24");
  limb(ctx,7,12,3,21-Math.sin(b.wing)*3,6,"#c4883f","#8a5a24");

  // ---- body
  blob(ctx,0,2,22,15,-.1,"#e3ac60","#a0702c");
  blob(ctx,-3,-4,20,10,-.12,"#4b4139","#201c19");
  fur(ctx,-3,-4,20,10,11,8,"rgba(38,32,28,.65)",Math.PI,3.25);
  blob(ctx,14,5,10,11,0,"#eec078","#ac7e36");
  orb(ctx,18,8,4.6,"#fdfaf0","#c9c0ac",false);

  // ---- head
  orb(ctx,20,-9,11.5,"#584c42","#211d1a",false);
  fur(ctx,20,-9,11.5,11.5,8,6,"rgba(48,40,34,.7)",Math.PI*1.1,1.5);
  blob(ctx,15,-4,7.5,7.5,0,"#c98d3f","#8d5f24");
  blob(ctx,29,-6,9.5,6,.12,"#2c2724","#100e0d");
  orb(ctx,37,-6,3.2,"#4a423c","#100e0d",false);
  ctx.fillStyle="rgba(255,255,255,.5)";
  ctx.beginPath(); ctx.ellipse(36,-7.3,1.4,.9,-.4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="rgba(196,140,66,.85)";
  ctx.beginPath(); ctx.ellipse(21,-17,2.5,1.6,-.25,0,Math.PI*2); ctx.fill();
  orb(ctx,23,-12.5,3.4,"#eab04d","#8a5a25",false);
  ctx.fillStyle="#140e08"; ctx.beginPath(); ctx.arc(23.8,-12.5,1.7,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.9)";
  ctx.beginPath(); ctx.arc(22.1,-13.9,1.1,0,Math.PI*2); ctx.fill();
  // tongue flying out behind him
  const tl=5+Math.max(0,b.vy)*.012;
  ctx.fillStyle="#e8808f";
  ctx.beginPath(); ctx.roundRect(30,-2,5,tl,3); ctx.fill();
  // collar
  const cg=ctx.createLinearGradient(9,-13,15,3);
  cg.addColorStop(0,"#ff6a5a"); cg.addColorStop(1,"#b52418");
  ctx.strokeStyle=cg; ctx.lineWidth=5.5;
  ctx.beginPath(); ctx.moveTo(10,-13); ctx.lineTo(13,3); ctx.stroke();

  // ---- front ear-wing, the big one
  ctx.save(); ctx.rotate(-.2+wing);
  const fw=ctx.createLinearGradient(6,-8,4,-62);
  fw.addColorStop(0,"#4b4139"); fw.addColorStop(.6,"#7d5f45"); fw.addColorStop(1,"#c19a6b");
  ctx.fillStyle=fw;
  ctx.beginPath();
  ctx.moveTo(6,-8); ctx.quadraticCurveTo(-16,-52,10,-64);
  ctx.quadraticCurveTo(30,-46,22,-6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(60,46,32,.5)"; ctx.lineWidth=2;
  for(let i=0;i<4;i++){
    ctx.beginPath(); ctx.moveTo(9+i*3,-14-i*2);
    ctx.quadraticCurveTo(4+i*4,-38,12+i*2.5,-58+i*3); ctx.stroke();
  }
  fur(ctx,10,-40,15,22,9,10,"rgba(210,172,116,.6)",Math.PI,2.3);
  ctx.restore();

  ctx.restore();
}

// ------------------------------------------------------------ draw
function drawFlapGate(g){
  const halfW=34, top=g.gapY-g.gapH/2, bot=g.gapY+g.gapH/2;
  function pillar(y0,y1){
    const px=g.x-halfW;
    const bg=ctx.createLinearGradient(px,0,px+halfW*2,0);
    bg.addColorStop(0,"#8f5530"); bg.addColorStop(.35,"#c07a4a");
    bg.addColorStop(.7,"#a9663c"); bg.addColorStop(1,"#7d4a29");
    ctx.fillStyle=bg; ctx.fillRect(px,y0,halfW*2,y1-y0);
    ctx.strokeStyle="rgba(80,44,22,.42)"; ctx.lineWidth=2;
    for(let y=y0+16;y<y1;y+=16){
      ctx.beginPath(); ctx.moveTo(px,y); ctx.lineTo(px+halfW*2,y); ctx.stroke();
      const off=((y-y0)/16|0)%2*34;
      ctx.beginPath(); ctx.moveTo(px+off,y); ctx.lineTo(px+off,y+16); ctx.stroke();
    }
    ctx.fillStyle="rgba(255,255,255,.16)"; ctx.fillRect(px+4,y0,7,y1-y0);
  }
  pillar(-40,top);
  pillar(bot,F_GROUND-26);
  // ivy and moss so the brick stacks feel planted, not like placeholders
  ctx.fillStyle="rgba(62,130,58,.7)";
  for (const y of [top-28, bot+22]){
    ctx.beginPath(); ctx.ellipse(g.x-18, y, 16, 9, -.2, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(g.x+16, y+6, 13, 8, .25, 0, Math.PI*2); ctx.fill();
  }
  // stone caps on the gap edges
  ctx.fillStyle="#d9a97e";
  ctx.beginPath(); ctx.roundRect(g.x-halfW-7,top-16,halfW*2+14,18,5); ctx.fill();
  ctx.beginPath(); ctx.roundRect(g.x-halfW-7,bot-2,halfW*2+14,18,5); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.3)";
  ctx.fillRect(g.x-halfW-7,top-16,halfW*2+14,4);
  ctx.fillRect(g.x-halfW-7,bot-2,halfW*2+14,4);
  // the ball hovering in the gap
  if (!g.ball.taken){
    const k=KINDS[g.kind], bob=Math.sin(F.t*3+g.x*.02)*4;
    const gl=(Math.sin(F.pulse*3)+1)/2;
    ctx.fillStyle=(g.kind==="gold"?"rgba(255,207,58,":"rgba(182,242,58,")+(.16+gl*.14)+")";
    ctx.beginPath(); ctx.arc(g.x,g.ball.y+bob,22,0,Math.PI*2); ctx.fill();
    ctx.save(); ctx.translate(g.x,g.ball.y+bob); ctx.rotate(g.ball.spin);
    orb(ctx,0,0,12,k.light,k.dark);
    ctx.strokeStyle="rgba(255,255,255,.42)"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(0,0,9,-.9,.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,9,Math.PI-.9,Math.PI+.9); ctx.stroke();
    ctx.restore();
  }
}

function drawFlap(){
  ctx.save();
  if (F.shake>.4){ const s=F.shake*.5; ctx.translate(rand(-s,s),rand(-s,s)); }
  ctx.drawImage(fbg,0,0);

  // drifting clouds
  for(let i=0;i<4;i++){
    const x=((F.cloudX*(.5+i*.18) + i*260) % (W+300) + W+300) % (W+300) - 150;
    drawCloud(x, 74+i*46, .7+i*.12);
  }

  for (const g of F.gates) drawFlapGate(g);
  drawBirds(F.t,0.016,F.started?1.6:1);
  // ghost trail behind him
  if (F.trail) for (const g of F.trail){
    ctx.save(); ctx.globalAlpha=g.life*.55; ctx.translate(g.x,g.y); ctx.rotate(g.tilt);
    ctx.fillStyle="#e3ac60";
    ctx.beginPath(); ctx.ellipse(0,2,22,15,-.1,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }

  // scrolling grass edge so the ground reads as moving
  ctx.save();
  ctx.beginPath(); ctx.rect(0,F_GROUND-30,W,H-F_GROUND+30); ctx.clip();
  ctx.strokeStyle="rgba(20,58,26,.5)"; ctx.lineWidth=3;
  for(let x=-40;x<W+40;x+=34){
    const sx=x-(F.scroll%34);
    ctx.beginPath(); ctx.moveTo(sx,F_GROUND-24);
    ctx.lineTo(sx+7,F_GROUND-24-13); ctx.stroke();
  }
  ctx.restore();

  drawFlapBernard();

  for (const p of F.particles){
    ctx.globalAlpha=clamp(p.life*1.7,0,1);
    ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  for (const c of F.confetti){
    ctx.globalAlpha=clamp(c.life,0,1);
    ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.rot);
    ctx.fillStyle=c.col; ctx.fillRect(-c.sz/2,-c.sz/3,c.sz,c.sz*.66);
    ctx.restore();
  }
  ctx.globalAlpha=1;

  ctx.textAlign="center"; ctx.textBaseline="middle";
  for (const s of F.toasts){
    ctx.globalAlpha=clamp(s.life*1.5,0,1);
    chunky(ctx,s.text,s.x,s.y,18,s.color,"#231206",700);
  }
  ctx.globalAlpha=1;

  if (!POSTER){ drawFlapHUD(); comboDraw(F,W/2,138); }
  ctx.restore();

  drawGlass();
  if (F.flash>0){
    ctx.fillStyle="rgba("+F.flashCol+","+(F.flash*.26)+")";
    ctx.fillRect(0,0,W,H);
  }
}

function drawFlapHUD(){
  ctx.textAlign="center"; ctx.textBaseline="middle";
  chunky(ctx,String(F.score),W/2,64,52,"#fff6c9","#4a1f08",700);
  ctx.font="600 12px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.75)";
  ctx.fillText(F.passed+" gates  \u00b7  "+F.balls+" balls  \u00b7  best "+F.best, W/2, 104);


  if (!F.started){
    const pl=(Math.sin(F.pulse*2.2)+1)/2;
    ctx.globalAlpha=.6+pl*.4;
    chunky(ctx,"FLAP TO FLY",W/2,H/2+96,26,"#fff6c9","#4a1f08",700);
    ctx.globalAlpha=1;
    ctx.font="600 13px Fredoka, system-ui, sans-serif";
    ctx.fillStyle="rgba(255,255,255,.8)";
    ctx.fillText("any button, Space, or tap", W/2, H/2+126);
  }
}

// ================================================================
//  PADDLE OUT  —  Giulia or Nick, a board, and a dog who won't sit still
// ================================================================
const P_LEN     = 9600;        // stage length before the boat shows up
const P_TOP     = 210, P_BOT = 616;   // swimmable water band
const P_LANEX   = 236;         // where the board sits on screen
const P_DRIFT   = -74;         // the current always pushes you back
const P_STROKE  = 132;         // speed added per paddle
const P_MAXV    = 268;
const P_DRAG    = 0.30;   // velocity retained per second

let P = null;
let pbg = null;
let P_CHAR = "giulia";         // chosen on the menu

const P_BALLS = { green:{v:30,light:"#d6ff7a",dark:"#5d9109"},
                  red:  {v:10,light:"#ff8a72",dark:"#a3210f"},
                  gold: {v:75,light:"#ffe79b",dark:"#a3760a"} };

function newPaddle(best){
  return {
    combo:{n:0,t:0,mult:1,pop:0},
    t:0, pulse:0, running:true, started:false, finished:false,
    score:0, best:best||0, balls:0, bumps:0,
    dist:0, vx:0,
    rider:{ y:412, bob:0, stroke:0, lean:0 },
    dog:{ aboard:true, x:0, y:0, wx:0, bob:0, paddle:0, whine:0 },
    items:[], hazards:[], wake:[],
    nextItem:340, nextHaz:620,
    boat:null, splash:0,
    shake:0, flash:0, flashCol:"224,58,47",
    toasts:[], particles:[], confetti:[], winFx:0
  };
}
function saveP(v){ try{ localStorage.setItem("paddle_best",String(v)); }catch(e){} }
function loadPBest(){ try{ const v=+localStorage.getItem("paddle_best"); if(v&&P) P.best=v; }catch(e){} }

function pToast(text,color,x,y){
  P.toasts.push({text,color,x:x===undefined?W/2:x,y:y===undefined?260:y,life:1.15});
}
function pBurst(x,y,color,n){
  for(let i=0;i<n;i++){
    const a=rand(0,6.28), s=rand(50,190);
    P.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rand(.3,.7),color,r:rand(2,5)});
  }
}
function pStroke(){
  if (!P || !P.running || P.finished) return;
  P.started=true;
  P.vx = Math.min(P_MAXV, P.vx + P_STROKE);
  P.rider.stroke = 1;
  sfx.paddle();
  for(let i=0;i<7;i++){
    P.particles.push({ x:P_LANEX-26, y:P.rider.y+16+rand(-6,6),
      vx:rand(-150,-40), vy:rand(-70,40), life:rand(.25,.5),
      color:"rgba(255,255,255,.85)", r:rand(2,4) });
  }
}
// world x -> screen x
const pScreen = wx => P_LANEX + (wx - P.dist);

function pDogOverboard(hz){
  comboBreak(P);
  const d=P.dog;
  d.aboard=false;
  d.wx = P.dist - rand(40,90);          // he tumbles off behind the board
  d.y  = clamp(P.rider.y+rand(-30,30), P_TOP+24, P_BOT-24);
  d.whine=1.6;
  P.bumps++;
  P.flash=1; P.flashCol="224,58,47"; P.shake=14;
  P.vx = Math.min(P.vx, 40);
  sfx.splash();
  pBurst(pScreen(d.wx), d.y, "rgba(255,255,255,.9)", 26);
  pToast("Bernard's overboard!","#ff9ec4",W/2,P.rider.y-70);
}
function pDogBack(){
  const d=P.dog;
  d.aboard=true; d.whine=0;
  sfx.bank(2);
  pBurst(P_LANEX+18,P.rider.y-10,"#b6f23a",16);
  pToast("back aboard!","#b6f23a",P_LANEX+20,P.rider.y-60);
}
function pFinish(){
  if (P.finished) return;
  P.finished=true; P.running=false;
  const newBest = P.score>P.best;
  if (newBest){ P.best=P.score; saveP(P.best); }
  P.winFx=1.4;
  const cols=["#ffcf3a","#b6f23a","#ff8fc4","#6fd0ff","#fff6c9"];
  for(let i=0;i<110;i++)
    P.confetti.push({ x:rand(0,W), y:rand(-250,-10), vx:rand(-46,46), vy:rand(70,230),
      sz:rand(6,13), rot:rand(0,6.3), vr:rand(-7,7),
      col:cols[Math.floor(rand(0,cols.length))], life:rand(2.4,4.6) });
  sfx.win();
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost"); over.classList.add("won");
  document.getElementById("overShot").style.backgroundImage="var(--ph-paddle)";
  document.getElementById("overTitle").textContent="You made the boat!";
  const who=P_CHAR==="giulia"?"Giulia":"Nick";
  document.getElementById("finalLine").textContent =
    who+" paddled the whole way and brought back "+P.balls+" balls for "+P.score+" points"+
    (P.bumps ? ", fishing Bernard out of the water "+P.bumps+(P.bumps===1?" time":" times") : " without dunking Bernard once")+
    ". "+(newBest?"That's your best yet.":"Best so far: "+P.best+".");
  over.classList.add("on");
}

// ------------------------------------------------------------ update
function updatePaddle(dt){
  if (!P) return;
  pollGamepad();
  P.t+=dt; P.pulse+=dt*3.4;
  comboTick(P,dt);
  P.trail=P.trail||[]; trailTick(P.trail,dt);
  if (P.vx>200) trailPush(P.trail,P_LANEX,P.rider.y,{});

  for (const p of P.particles){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=140*dt; p.life-=dt; }
  P.particles=P.particles.filter(p=>p.life>0);
  for (const s of P.toasts){ s.y-=26*dt; s.life-=dt; }
  P.toasts=P.toasts.filter(s=>s.life>0);
  for (const c of P.confetti){ c.x+=c.vx*dt; c.y+=c.vy*dt; c.vy+=52*dt; c.rot+=c.vr*dt; c.life-=dt; }
  P.confetti=P.confetti.filter(c=>c.life>0&&c.y<H+40);
  P.shake=Math.max(0,P.shake-dt*30);
  P.flash=Math.max(0,P.flash-dt*2.2);
  P.winFx=Math.max(0,P.winFx-dt);
  P.rider.stroke=Math.max(0,P.rider.stroke-dt*2.6);
  P.rider.bob+=dt*2.2;
  P.dog.bob+=dt*2.6;
  P.dog.paddle+=dt*9;
  P.dog.whine=Math.max(0,P.dog.whine-dt);
  if (!P.running) return;

  // ---- steering
  const r=P.rider;
  let my=0;
  if (keys.has("ArrowUp")||keys.has("KeyW"))   my-=1;
  if (keys.has("ArrowDown")||keys.has("KeyS")) my+=1;
  if (my){ r.y=clamp(r.y+my*252*dt, P_TOP, P_BOT); r.lean=lerp(r.lean,my*.22,dt*8); }
  else r.lean=lerp(r.lean,0,dt*6);

  // back-paddle to go and fetch him
  if (keys.has("ArrowLeft")||keys.has("KeyA")) P.vx=Math.max(-130,P.vx-190*dt);
  if (keys.has("ArrowRight")||keys.has("KeyD")) P.vx=Math.min(P_MAXV,P.vx+90*dt);

  // ---- the current is always working against you
  P.vx += (P_DRIFT - P.vx) * (1-Math.pow(P_DRAG,dt));
  if (!P.started) P.vx=0;
  P.dist += P.vx*dt;
  if (P.dist<0) P.dist=0;

  // ---- wake trail
  if (P.vx>20 && Math.random()<.4)
    P.wake.push({wx:P.dist-30,y:r.y+18,life:1.1,r:rand(6,13)});
  for (const w of P.wake){ w.life-=dt*.8; w.r+=dt*12; }
  P.wake=P.wake.filter(w=>w.life>0);

  // ---- spawn balls and hazards ahead
  while (P.nextItem < P.dist + W){
    // a short trail of balls at a similar height reads better and is reachable
    const n=2+Math.floor(rand(0,3));
    let y=P.trailY===undefined ? rand(P_TOP+40,P_BOT-40)
                               : clamp(P.trailY+rand(-120,120),P_TOP+34,P_BOT-34);
    P.trailY=y;
    for (let i=0;i<n;i++){
      const roll=Math.random();
      const kind = roll<.10 ? "gold" : roll<.30 ? "red" : "green";
      P.items.push({ wx:P.nextItem+i*74, y:clamp(y+rand(-16,16),P_TOP+26,P_BOT-26),
                     kind, taken:false, bob:rand(0,6.3) });
    }
    P.nextItem += n*74 + rand(200,330);
  }
  while (P.nextHaz < P.dist + W){
    const roll=Math.random();
    const type = roll<.36 ? "shark" : roll<.7 ? "kelp" : "jelly";
    P.hazards.push({
      wx:P.nextHaz, y:rand(P_TOP+30,P_BOT-30), type,
      phase:rand(0,6.3), hit:false,
      amp: type==="shark" ? rand(40,80) : type==="jelly" ? rand(16,34) : 0
    });
    P.nextHaz += rand(230,360) - Math.min(90, P.dist*0.02);
  }
  P.items  =P.items.filter(i=>i.wx > P.dist-320);
  P.hazards=P.hazards.filter(h=>h.wx > P.dist-320);

  // ---- Bernard spots sharks coming and says so
  P.dog.warn=Math.max(0,(P.dog.warn||0)-dt);
  if (P.dog.aboard && P.dog.warn<=0){
    for (const h of P.hazards){
      if (h.type!=="shark"||h.hit) continue;
      const sx=pScreen(h.wx);
      if (sx>P_LANEX+120 && sx<P_LANEX+420 && Math.abs(h.y-P.rider.y)<150){
        P.dog.warn=3.2; P.dog.barkT=1.4; sfx.bark();
        break;
      }
    }
  }
  P.dog.barkT=Math.max(0,(P.dog.barkT||0)-dt);

  // ---- hazard motion
  for (const h of P.hazards){
    h.phase+=dt*(h.type==="shark"?1.7:1.1);
    if (h.type==="shark") h.wx -= dt*26;      // sharks swim toward you
  }

  // ---- the boat at the end
  if (P.dist > P_LEN-W*0.6 && !P.boat) P.boat={ wx:P_LEN+120 };
  if (P.boat && P.dist+P_LANEX+40 > P.boat.wx-90){ pFinish(); return; }

  const bx=P_LANEX, by=r.y;

  // ---- collisions
  for (const h of P.hazards){
    if (h.hit) continue;
    const hx=pScreen(h.wx), hy=h.y+Math.sin(h.phase)*h.amp;
    if (Math.abs(hx-bx)<40 && Math.abs(hy-by)<38){
      h.hit=true;
      if (P.dog.aboard) pDogOverboard(h);
      else { P.flash=.5; P.shake=8; P.vx=Math.min(P.vx,20); sfx.splash(); }
    }
  }

  // ---- collect balls, but only when he's aboard to fetch them
  for (const it of P.items){
    if (it.taken) continue;
    const ix=pScreen(it.wx), iy=it.y+Math.sin(P.t*2+it.bob)*7;
    if (Math.abs(ix-bx)<42 && Math.abs(iy-by)<40){
      if (!P.dog.aboard){
        if (!P.nagged){ P.nagged=true; pToast("no Bernard, no fetching!","#ffd36a",bx,by-60); }
        continue;
      }
      it.taken=true;
      const m=comboHit(P,ix,iy,pToast);
      const v=P_BALLS[it.kind].v*m;
      P.score+=v; P.balls++;
      sfx.pick(it.kind);
      pBurst(ix,iy,P_BALLS[it.kind].light,12);
      pToast("+"+v,"#b6f23a",ix,iy-28);
    }
  }

  // ---- go back and get him
  if (!P.dog.aboard){
    const d=P.dog;
    d.y += Math.sin(P.t*1.6)*8*dt;
    const dx=pScreen(d.wx)-bx, dy=d.y-by;
    if (Math.hypot(dx,dy) < 46){ pDogBack(); P.nagged=false; }
  }
}

// ------------------------------------------------------------ sea art
function bakePaddleSea(){
  pbg=document.createElement("canvas"); pbg.width=W; pbg.height=H;
  const b=pbg.getContext("2d");

  const sky=b.createLinearGradient(0,0,0,200);
  sky.addColorStop(0,"#87cdf0"); sky.addColorStop(1,"#d8f0f4");
  b.fillStyle=sky; b.fillRect(0,0,W,200);
  const sun=b.createRadialGradient(760,66,10,760,66,180);
  sun.addColorStop(0,"rgba(255,246,196,.95)"); sun.addColorStop(1,"rgba(255,238,170,0)");
  b.fillStyle=sun; b.fillRect(0,0,W,220);

  // far shoreline
  b.fillStyle="rgba(104,150,110,.6)";
  for(let x=-40;x<W+60;x+=90){
    b.beginPath(); b.ellipse(x,182,66,26+Math.sin(x*.05)*10,0,0,Math.PI*2); b.fill();
  }
  b.fillStyle="#c9b98d"; b.fillRect(0,190,W,14);

  // open water
  const sea=b.createLinearGradient(0,196,0,H);
  sea.addColorStop(0,"#3f9fc4"); sea.addColorStop(.45,"#2d7fae"); sea.addColorStop(1,"#175b86");
  b.fillStyle=sea; b.fillRect(0,196,W,H-196);
  // depth banding
  for(let y=210;y<H;y+=26){
    b.fillStyle="rgba(255,255,255,"+(0.03+0.02*Math.sin(y*.13))+")";
    b.fillRect(0,y,W,11);
  }
  // sun glitter
  b.fillStyle="rgba(255,246,200,.16)";
  for(let i=0;i<90;i++){
    const x=rand(0,W), y=rand(206,H), w=rand(8,26);
    b.beginPath(); b.ellipse(x,y,w,2.2,0,0,Math.PI*2); b.fill();
  }
}

// ------------------------------------------------------------ people
function drawRider(){
  const r=P.rider, bob=Math.sin(r.bob)*3;
  const x=P_LANEX, y=r.y+bob;
  const girl = P_CHAR==="giulia";
  const swim = girl ? ["#ff6fa8","#c93c74"] : ["#3fa9dd","#1c6c96"];

  // ---- board
  ctx.save(); ctx.translate(x,y+26); ctx.rotate(r.lean*.4);
  ctx.fillStyle="rgba(10,40,60,.3)";
  ctx.beginPath(); ctx.ellipse(4,10,76,16,0,0,Math.PI*2); ctx.fill();
  const bd=ctx.createLinearGradient(-74,0,74,0);
  bd.addColorStop(0,"#f4f0e6"); bd.addColorStop(.5,"#ffffff"); bd.addColorStop(1,"#ddd6c6");
  ctx.fillStyle=bd;
  ctx.beginPath(); ctx.ellipse(0,0,76,17,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=girl?"#ff9ec4":"#7fd0f0";
  ctx.beginPath(); ctx.ellipse(-18,0,40,7,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="rgba(90,110,120,.45)"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.ellipse(0,0,76,17,0,0,Math.PI*2); ctx.stroke();
  ctx.restore();

  // ---- rider, kneeling on the board
  ctx.save(); ctx.translate(x,y); ctx.rotate(r.lean*.3);
  ctx.lineCap="round";
  limb(ctx,-4,14,10,22,8,"#eab88f","#b8804f");
  blob(ctx,0,0,12,15,0,swim[0],swim[1]);
  // life vest
  ctx.fillStyle="#ffb02e";
  ctx.beginPath(); ctx.roundRect(-9,-8,18,15,5); ctx.fill();
  ctx.strokeStyle="#d8830f"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(0,-8); ctx.lineTo(0,7); ctx.stroke();

  // paddle: swings through a stroke
  const sw=Math.sin(r.stroke*Math.PI)*1.15;
  ctx.save(); ctx.rotate(-0.5+sw);
  ctx.strokeStyle="#c8935a"; ctx.lineWidth=4.5;
  ctx.beginPath(); ctx.moveTo(2,-14); ctx.lineTo(-16,26); ctx.stroke();
  ctx.fillStyle="#e8e2d2";
  ctx.beginPath(); ctx.ellipse(-18,30,6,10,-.35,0,Math.PI*2); ctx.fill();
  ctx.restore();

  limb(ctx,-2,-6,-13,10,5,"#eab88f","#b8804f");
  limb(ctx,4,-6,14,6,5,"#eab88f","#b8804f");

  // head
  if (girl){
    ctx.fillStyle="#6b452a";
    ctx.beginPath(); ctx.ellipse(-1,-19,12,13,0,0,Math.PI*2); ctx.fill();
  }
  orb(ctx,1,-19,9.4,"#f5c69e","#c08a56",false);
  ctx.fillStyle= girl ? "#6b452a" : "#4a3career".slice(0,7);
  ctx.fillStyle= girl ? "#6b452a" : "#4b3524";
  ctx.beginPath(); ctx.ellipse(0,-26,10.5,6,0,0,Math.PI*2); ctx.fill();
  if (girl){
    ctx.beginPath(); ctx.ellipse(-8,-15,4.6,10,.22,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#ff9ec4";
    ctx.beginPath(); ctx.arc(-3,-29,2.6,0,Math.PI*2); ctx.fill();
  }
  ctx.fillStyle="#2b1d12";
  ctx.beginPath(); ctx.arc(4,-20,1.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(8.6,-20,1.5,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#b5705c"; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.arc(6.4,-16,2.5,.25,Math.PI-.25); ctx.stroke();
  ctx.restore();
}

function drawSeaDog(){
  const d=P.dog;
  if (d.aboard){
    const r=P.rider, bob=Math.sin(d.bob)*2.4;
    drawDog({ x:P_LANEX+42, y:r.y+Math.sin(r.bob)*3+10+bob,
              phase:d.bob, wag:P.t*7, face:0, hasBall:null,
              mood: d.barkT>0 ? "worried" : "happy",
              bark: d.barkT>0 ? {text:"SHARK!",life:d.barkT} : null }, P.t);
    return;
  }
  // in the drink, paddling and waiting to be collected
  const sx=pScreen(d.wx), sy=d.y+Math.sin(d.bob)*3;
  ctx.save();
  ctx.fillStyle="rgba(255,255,255,.32)";
  ctx.beginPath(); ctx.ellipse(sx,sy+16,34,10,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.rect(0,0,W,sy+14); ctx.clip();
  drawDog({ x:sx, y:sy, phase:d.paddle, wag:P.t*5, face:0, hasBall:null, mood:"worried", bark:null }, P.t);
  ctx.restore();
  // ripples
  ctx.strokeStyle="rgba(255,255,255,.5)"; ctx.lineWidth=2;
  for(let i=0;i<2;i++){
    const rr=16+((P.t*22+i*18)%30);
    ctx.globalAlpha=1-rr/46;
    ctx.beginPath(); ctx.ellipse(sx,sy+15,rr,rr*.32,0,0,Math.PI*2); ctx.stroke();
  }
  ctx.globalAlpha=1;
  const pl=(Math.sin(P.pulse*4)+1)/2;
  ctx.textAlign="center"; ctx.textBaseline="middle";
  chunky(ctx,"!",sx,sy-42-pl*4,26,"#ff9ec4","#5a1030",700);
  // off-screen pointer
  if (sx < -10){
    ctx.fillStyle="rgba(255,158,196,"+(.6+pl*.4)+")";
    ctx.beginPath(); ctx.moveTo(26,sy); ctx.lineTo(52,sy-15); ctx.lineTo(52,sy+15); ctx.closePath(); ctx.fill();
    chunky(ctx,"BACK",76,sy,15,"#ff9ec4","#5a1030",700);
  }
}

function drawHazard(h){
  const x=pScreen(h.wx), y=h.y+Math.sin(h.phase)*h.amp;
  if (x<-90||x>W+90) return;
  if (h.type==="shark"){
    ctx.fillStyle="rgba(10,40,60,.28)";
    ctx.beginPath(); ctx.ellipse(x,y+16,42,12,0,0,Math.PI*2); ctx.fill();
    // body just under the surface
    ctx.fillStyle="rgba(70,96,116,.72)";
    ctx.beginPath(); ctx.ellipse(x,y+8,40,13,0,0,Math.PI*2); ctx.fill();
    // fin
    const fg=ctx.createLinearGradient(x-16,y-30,x+14,y+4);
    fg.addColorStop(0,"#8fa4b4"); fg.addColorStop(1,"#3f5568");
    ctx.fillStyle=fg;
    ctx.beginPath(); ctx.moveTo(x-16,y+4); ctx.quadraticCurveTo(x-2,y-34,x+15,y+4);
    ctx.closePath(); ctx.fill();
    // tail flick
    ctx.fillStyle="#4c6274";
    const tf=Math.sin(h.phase*3)*7;
    ctx.beginPath(); ctx.moveTo(x+34,y+6); ctx.lineTo(x+52,y-6+tf); ctx.lineTo(x+50,y+16+tf); ctx.closePath(); ctx.fill();
    // wake
    ctx.strokeStyle="rgba(255,255,255,.5)"; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.moveTo(x+16,y+10); ctx.quadraticCurveTo(x+40,y+2,x+62,y+12); ctx.stroke();
  } else if (h.type==="kelp"){
    const sway=Math.sin(h.phase)*.28;
    for(let i=0;i<3;i++){
      const ox=(i-1)*15;
      ctx.strokeStyle=i===1?"#2f7a3c":"#276a33";
      ctx.lineWidth=9; ctx.lineCap="round";
      ctx.beginPath();
      ctx.moveTo(x+ox,y+44);
      ctx.quadraticCurveTo(x+ox+Math.sin(h.phase+i)*20, y, x+ox+sway*40, y-46);
      ctx.stroke();
      ctx.fillStyle="#3f9450";
      for(let k=0;k<3;k++){
        const t=k/3, ly=lerp(y+40,y-40,t);
        ctx.beginPath(); ctx.ellipse(x+ox+Math.sin(h.phase+i+k)*13, ly, 9, 4.5, .5, 0, Math.PI*2); ctx.fill();
      }
    }
  } else {
    // jellyfish
    const g=ctx.createRadialGradient(x,y-6,4,x,y-6,26);
    g.addColorStop(0,"rgba(255,214,246,.95)"); g.addColorStop(1,"rgba(206,140,222,.55)");
    ctx.fillStyle=g;
    ctx.beginPath(); ctx.ellipse(x,y-6,24,19,0,Math.PI,0); ctx.fill();
    ctx.fillStyle="rgba(214,150,228,.5)";
    ctx.beginPath(); ctx.ellipse(x,y-4,24,7,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="rgba(232,178,240,.8)"; ctx.lineWidth=3; ctx.lineCap="round";
    for(let i=0;i<5;i++){
      const ox=-16+i*8;
      ctx.beginPath(); ctx.moveTo(x+ox,y-2);
      ctx.quadraticCurveTo(x+ox+Math.sin(h.phase*2+i)*10, y+18, x+ox+Math.sin(h.phase*2+i)*16, y+38);
      ctx.stroke();
    }
  }
}

function drawBoat(bx){
  const y=P_BOT-70;
  ctx.fillStyle="rgba(10,40,60,.3)";
  ctx.beginPath(); ctx.ellipse(bx,y+70,120,20,0,0,Math.PI*2); ctx.fill();
  // hull
  const hg=ctx.createLinearGradient(0,y,0,y+72);
  hg.addColorStop(0,"#fdfdfa"); hg.addColorStop(1,"#c9cfd4");
  ctx.fillStyle=hg;
  ctx.beginPath();
  ctx.moveTo(bx-120,y+14); ctx.lineTo(bx+118,y+14);
  ctx.quadraticCurveTo(bx+96,y+70,bx+34,y+70);
  ctx.lineTo(bx-70,y+70);
  ctx.quadraticCurveTo(bx-122,y+62,bx-120,y+14);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="#2f7fae"; ctx.fillRect(bx-120,y+22,238,9);
  // cabin
  ctx.fillStyle="#eef2f4";
  ctx.beginPath(); ctx.roundRect(bx-6,y-40,74,56,8); ctx.fill();
  ctx.fillStyle="#7fc0e0";
  ctx.beginPath(); ctx.roundRect(bx+4,y-32,54,26,5); ctx.fill();
  // people waving on deck
  const folks=[[-88,"#ff6fa8"],[-58,"#3fa9dd"],[-28,"#ffd36a"],[16,"#9be07a"]];
  folks.forEach(([ox,col],i)=>{
    const wob=Math.sin(P.t*3+i)*4;
    ctx.fillStyle=col;
    ctx.beginPath(); ctx.roundRect(bx+ox-8,y-24,16,32,6); ctx.fill();
    orb(ctx,bx+ox,y-32,8,"#f5c69e","#c08a56",false);
    ctx.fillStyle="#4b3524";
    ctx.beginPath(); ctx.ellipse(bx+ox,y-38,8.5,5,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#eab88f"; ctx.lineWidth=4.5; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(bx+ox+7,y-20); ctx.lineTo(bx+ox+16,y-34+wob); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx+ox-7,y-20); ctx.lineTo(bx+ox-14,y-8); ctx.stroke();
  });
  // flag
  ctx.strokeStyle="#8a8f94"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(bx+62,y-40); ctx.lineTo(bx+62,y-76); ctx.stroke();
  ctx.fillStyle="#f0472f";
  ctx.beginPath(); ctx.moveTo(bx+62,y-76); ctx.lineTo(bx+96,y-68); ctx.lineTo(bx+62,y-58); ctx.closePath(); ctx.fill();
  ctx.textAlign="center"; ctx.textBaseline="middle";
  chunky(ctx,"FINISH",bx-30,y+40,20,"#fff6c9","#12405c",700);
}

// ------------------------------------------------------------ draw
function drawPaddle(){
  ctx.save();
  if (P.shake>.4){ const s=P.shake*.5; ctx.translate(rand(-s,s),rand(-s,s)); }
  ctx.drawImage(pbg,0,0);

  // rolling swell so the water reads as moving
  ctx.strokeStyle="rgba(255,255,255,.2)"; ctx.lineWidth=3;
  for(let i=0;i<7;i++){
    const yy=236+i*58;
    const off=(P.dist*(0.5+i*0.09))%180;
    ctx.beginPath();
    for(let x=-180;x<W+180;x+=60){
      const sx=x-off;
      ctx.moveTo(sx,yy+Math.sin((x+P.t*40)*.02)*4);
      ctx.lineTo(sx+30,yy+Math.sin((x+30+P.t*40)*.02)*4);
    }
    ctx.stroke();
  }
  // wake behind the board
  for (const w of P.wake){
    ctx.globalAlpha=clamp(w.life*.5,0,1);
    ctx.strokeStyle="rgba(255,255,255,.8)"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.ellipse(pScreen(w.wx),w.y,w.r,w.r*.3,0,0,Math.PI*2); ctx.stroke();
  }
  ctx.globalAlpha=1;

  drawBirds(P.t,0.016,1+clamp(P.vx/P_MAXV,0,1));
  for (const h of P.hazards) drawHazard(h);
  // speed lines when you're really moving
  if (P.trail) for (const g of P.trail){
    ctx.globalAlpha=g.life*.5; ctx.strokeStyle="rgba(255,255,255,.9)"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(g.x-70,g.y+22); ctx.lineTo(g.x-110-(0.32-g.life)*180,g.y+22); ctx.stroke();
  }
  ctx.globalAlpha=1;

  // floating balls
  for (const it of P.items){
    if (it.taken) continue;
    const x=pScreen(it.wx);
    if (x<-40||x>W+40) continue;
    const y=it.y+Math.sin(P.t*2+it.bob)*7;
    const k=P_BALLS[it.kind], gl=(Math.sin(P.pulse*3+it.bob)+1)/2;
    ctx.fillStyle="rgba(255,255,255,.28)";
    ctx.beginPath(); ctx.ellipse(x,y+13,15,5,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=(it.kind==="gold"?"rgba(255,207,58,":"rgba(182,242,58,")+(.12+gl*.12)+")";
    ctx.beginPath(); ctx.arc(x,y,20,0,Math.PI*2); ctx.fill();
    orb(ctx,x,y,11,k.light,k.dark);
  }

  if (P.boat) drawBoat(pScreen(P.boat.wx));

  drawSeaDog();
  drawRider();

  for (const p of P.particles){
    ctx.globalAlpha=clamp(p.life*1.7,0,1);
    ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  for (const c of P.confetti){
    ctx.globalAlpha=clamp(c.life,0,1);
    ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.rot);
    ctx.fillStyle=c.col; ctx.fillRect(-c.sz/2,-c.sz/3,c.sz,c.sz*.66);
    ctx.restore();
  }
  ctx.globalAlpha=1;

  ctx.textAlign="center"; ctx.textBaseline="middle";
  for (const s of P.toasts){
    ctx.globalAlpha=clamp(s.life*1.5,0,1);
    chunky(ctx,s.text,s.x,s.y,17,s.color,"#231206",700);
  }
  ctx.globalAlpha=1;

  if (!POSTER){ drawPaddleHUD(); comboDraw(P,W/2,78); }
  ctx.restore();

  drawGlass();
  if (P.flash>0){
    ctx.fillStyle="rgba("+P.flashCol+","+(P.flash*.24)+")";
    ctx.fillRect(0,0,W,H);
  }
}

function drawPaddleHUD(){
  goldPanel(ctx,16,14,178,52,13);
  ctx.textAlign="left"; ctx.textBaseline="middle";
  chunky(ctx,String(P.score),30,38,26,"#fff6c9","#4a1f08",700);
  ctx.textAlign="right";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.5)"; ctx.fillText("BEST "+P.best,182,30);

  // distance to the boat
  const gw=290,gx=W/2-gw/2,gy=26,gf=clamp(P.dist/P_LEN,0,1);
  ctx.fillStyle="rgba(6,24,34,.55)";
  ctx.beginPath(); ctx.roundRect(gx-6,gy-7,gw+12,22,11); ctx.fill();
  ctx.fillStyle="rgba(0,0,0,.35)";
  ctx.beginPath(); ctx.roundRect(gx,gy,gw,9,5); ctx.fill();
  const gg=ctx.createLinearGradient(0,gy,0,gy+9);
  gg.addColorStop(0,"#a9ef5e"); gg.addColorStop(1,"#59a012");
  ctx.fillStyle=gg;
  ctx.beginPath(); ctx.roundRect(gx,gy,Math.max(5,gw*gf),9,5); ctx.fill();
  ctx.textAlign="center"; ctx.font="600 10px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.72)";
  ctx.fillText((P_CHAR==="giulia"?"GIULIA":"NICK")+"  \u00b7  "+P.balls+" balls  \u00b7  "+Math.round(gf*100)+"% to the boat", W/2, gy+26);

  // paddle prompt
  ctx.textAlign="center";
  if (!P.started){
    const pl=(Math.sin(P.pulse*2.2)+1)/2;
    ctx.globalAlpha=.6+pl*.4;
    chunky(ctx,"PRESS TO PADDLE",W/2,H-92,26,"#fff6c9","#12405c",700);
    ctx.globalAlpha=1;
    ctx.font="600 13px Fredoka, system-ui, sans-serif";
    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.fillText("up/down to steer \u00b7 hold left to drift back", W/2, H-62);
  } else if (!P.dog.aboard){
    const pl=(Math.sin(P.pulse*4)+1)/2;
    ctx.globalAlpha=.65+pl*.35;
    chunky(ctx,"GO BACK FOR BERNARD",W/2,H-58,22,"#ff9ec4","#3a0a20",700);
    ctx.globalAlpha=1;
  }

  // speed pips
  const sp=clamp(P.vx/P_MAXV,0,1);
  ctx.fillStyle="rgba(6,24,34,.5)";
  ctx.beginPath(); ctx.roundRect(W-118,H-46,102,26,13); ctx.fill();
  for(let i=0;i<6;i++){
    ctx.fillStyle = sp*6>i ? "#b6f23a" : "rgba(255,255,255,.2)";
    ctx.beginPath(); ctx.arc(W-104+i*16,H-33,5,0,Math.PI*2); ctx.fill();
  }
}

// ================================================================
//  FLYING WITH BERNARD  —  goggles on, paws on the stick
// ================================================================
const A_TIME  = 100;                  // seconds of flight before you land
const A_X     = 224;                  // plane's screen x
const A_TOP   = 70, A_BOT = 556;      // flyable band
let A = null, abg = null;
let A_PLANE = "biplane";              // "biplane" | "jet"

const A_PTS = { balloon:40, cat:200, close:20, saucer:30, drone:25, dive:40, disc:45, scout:20, mothership:500 };
const A_BOSS_AT = 9200;
const A_XMIN = 90, A_XMAX = 560;            // how far the plane can roam on screen
const A_LIVES = 3, A_INV = 1.5;
const A_WEAPONS = [
  { name:"basic",   cd:.24 },
  { name:"double",  cd:.22, icon:"bone",    col:"#ffcf3a", glow:"255,207,58" },
  { name:"spread",  cd:.22, icon:"paw",     col:"#ff8c2e", glow:"255,140,46" },
  { name:"rapid",   cd:.09, icon:"ball",    col:"#f0472f", glow:"240,71,47" },
  { name:"missile", cd:.42, icon:"missile", col:"#ff6a3d", glow:"255,106,61" }
];

function newAir(best){
  return {
    combo:{n:0,t:0,mult:1,pop:0},
    t:0, pulse:0, running:true, started:false, timeLeft:A_TIME,
    score:0, best:best||0, balls:0, birds:0, planes:0, cats:0, hits:0,
    ship:{ x:A_X, y:300, vx:0, vy:0, tilt:0, inv:0, xray:0, blink:0, flashHit:0, boost:0 },
    lives:3, weapon:0, ammo:0, over:false, pickups:[],
    scroll:0, gustV:0, rain:0, dark:0,
    shots:[], eshots:[], birdsL:[], enemies:[], clouds:[], storms:[],
    balloons:[], gusts:[], items:[], acorns:[], bolts:[], aliens:[],
    boss:null, phase:"fly",
    squirrel:0, fireCool:0, hitStop:0, muzzle:0,
    nx:{ item:520, bird:760, cloud:1100, storm:1700, enemy:2800, balloon:1500, gust:2600, acorn:3600, cat:5200, weapon:1400, alien:640 },
    shake:0, flash:0, flashCol:"224,58,47",
    toasts:[], particles:[], confetti:[], feathers:[], booms:[], winFx:0
  };
}
const aSpeed = () => (A_PLANE==="jet" ? 236 : 198) * (A.rain>0 ? .62 : 1);
const aTurn  = () => A_PLANE==="jet" ? 300 : 236;
function saveABest(v){ try{ const o=+localStorage.getItem("air_best")||0; if(v>o){ ARCADE_FLASH.air=true; localStorage.setItem("air_best",String(v)); } }catch(e){} }
function loadABest(){ try{ const v=+localStorage.getItem("air_best"); if(v&&A) A.best=v; }catch(e){} }

function aToast(text,color,x,y){ A.toasts.push({text,color,x:x===undefined?W/2:x,y:y===undefined?220:y,life:1.15}); }
function aBurst(x,y,color,n,spd){
  for(let i=0;i<n;i++){
    const a=rand(0,6.28), s=rand(50,spd||200);
    A.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,life:rand(.3,.7),color,r:rand(2,5)});
  }
}
function aFeathers(x,y,n){
  for(let i=0;i<n;i++) A.feathers.push({x,y,vx:rand(-60,40),vy:rand(-90,20),rot:rand(0,6.3),vr:rand(-6,6),life:rand(.8,1.5),
    col:["#f4f1ea","#d9d2c4","#b8ad9a"][i%3]});
}
function aGain(v,x,y,label,col){
  let m=comboHitSilent(A);
  if (A.squirrel>0) m*=2;
  const g=Math.round(v*m);
  A.score+=g;
  aToast("+"+g+(label?"  "+label:""), col||"#b6f23a", x, y-30);
  return g;
}
// combo without its own toast (we label things ourselves here)
function comboHitSilent(S){
  const c=S.combo; c.n++; c.t=COMBO_WINDOW; c.pop=1;
  c.mult = c.n>=9 ? 4 : c.n>=6 ? 3 : c.n>=3 ? 2 : 1;
  if (c.n===3||c.n===6||c.n===9){ aToast("COMBO x"+c.mult+"!", c.mult>=4?"#ff8fc4":c.mult>=3?"#ffcf3a":"#9be5ff", A.ship.x+40, A.ship.y-70); try{sfx.perfect();}catch(e){} }
  return c.mult;
}

function airFire(){
  if (!A || !A.running) return;
  A.started=true; A.firing=true;      // hold to keep shooting
  airFireNow();
}
function airFireNow(){
  if (!A || !A.running) return;
  if (A.fireCool>0) return;
  const w=A_WEAPONS[A.weapon];
  A.fireCool = w.cd * (A_PLANE==="jet" ? .85 : 1);
  const s=A.ship, x0=s.x+46, y0=s.y+2;
  const mk=(dy,vy)=>A.shots.push({ x:x0, y:y0+dy, vx:640, vy:vy||0, life:1.6 });
  const wname=w.name;
  if (wname==="missile"){
    A.shots.push({ x:x0, y:y0, vx:520, vy:0, life:2.2, missile:true });
  } else if (A.weapon===1){ mk(-6); mk(8); }
  else if (A.weapon===2){ mk(0); mk(-4,-150); mk(4,150); }
  else { mk(0); }
  sfx.shot();
  A.muzzle=.1;
  s.x = clamp(s.x-6, A_XMIN, A_XMAX);
  A.particles.push({x:x0+4,y:y0,vx:140,vy:0,life:.12,color:"#fff3b0",r:6});
}
function airHit(why,kind){
  const s=A.ship;
  if (s.inv>0 || !A.running) return;
  A.hits++; A.lives--;
  if (kind==="bolt"){ s.xray=.55; A.flashCol="255,255,255"; A.flash=1; }
  else { s.flashHit=.35; A.flashCol="255,120,90"; A.flash=.6; }
  s.inv=A_INV; s.blink=0;
  s.vy=0; s.vx=0;
  comboBreak(A);
  A.squirrel=0;
  if (A.weapon>0){ A.weapon=0; aToast("back to basic shot","#dfe9dc",s.x,s.y-50); }
  if (!REDUCED) A.shake=14;
  sfx.yelp();
  aBurst(s.x,s.y,kind==="bolt"?"#ffffff":"#ffb3a3",kind==="bolt"?26:16,240);
  aToast(why,"#ff9ec4",s.x,s.y-64);
  if (A.lives<=0){ s.inv=99; airCrash(); }
}
function airCrash(){
  if (!A.running) return;
  A.running=false; A.over=true;
  const newBest=A.score>A.best; if (newBest){ A.best=A.score; saveABest(A.best); }
  sfx.over();
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost"); over.classList.add("lost");
  document.getElementById("overShot").style.backgroundImage="var(--ph-air)";
  document.getElementById("overTitle").textContent="Out of paws";
  document.getElementById("finalLine").textContent =
    "All three lives gone with "+Math.ceil(A.timeLeft)+"s still on the clock. Final score "+A.score+": "+
    A.balls+" balls, "+A.planes+" UFOs"+(A.cats?", "+A.cats+" cat balloon"+(A.cats>1?"s":""):"")+
    ". "+(newBest?"Still a new best.":"Best so far: "+A.best+".");
  over.classList.add("on");
}

function aBoom(x,y,sc){
  A.booms.push({ x, y, life:.42, s:sc||1, rot:rand(-.35,.35) });
  aBurst(x,y,"#ff9a3a",18,250);
  aBurst(x,y,"#fff6c9",10,190);
  if (!REDUCED){ A.shake=Math.max(A.shake,9); A.hitStop=Math.max(A.hitStop||0,.05); }
}
function aPushAlien(wx,y,kind){
  const hp = kind==="disc"?3: kind==="saucer"?2: kind==="dive"?2:1;
  A.aliens.push({
    wx, y, y0:y, kind, dead:false, ph:rand(0,6.3), amp:rand(24,72),
    sp: kind==="scout"?152: kind==="drone"?102: kind==="dive"?58: kind==="disc"?50:78,
    fire:rand(.15,1.1), hp, hpMax:hp, flash:0
  });
}
function aKillAlien(al, ax, ay, missile){
  al.dead=true;
  const pts=A_PTS[al.kind]||A_PTS.saucer;
  aBoom(ax, ay, missile?1.35: al.kind==="disc"?1.2: .9);
  sfx.pick("green");
  aGain(pts,ax,ay,al.kind,"#9be5ff");
  A.planes++;
  const drop=Math.random();
  if (drop<.18){
    const tier = 1+Math.floor(rand(0,4));
    A.pickups.push({ wx:al.wx, y:al.y, tier, taken:false, spin:0 });
  } else if (drop<.5){
    const kind=Math.random()<.22?"gold":Math.random()<.5?"red":"green";
    A.items.push({ wx:al.wx, y:al.y, kind, taken:false, bob:rand(0,6) });
  }
}
function aSpawnAhead(){
  const R = A.scroll + W + 80;
  const n = A.nx;
  while (n.item < R){
    const k=Math.random(); const kind = k<.12?"gold":k<.32?"red":"green";
    const cnt=2+Math.floor(rand(0,3)); const y=rand(A_TOP+40,A_BOT-40);
    for(let i=0;i<cnt;i++) A.items.push({ wx:n.item+i*66, y:clamp(y+Math.sin(i*1.2)*22,A_TOP+20,A_BOT-20), kind, taken:false, bob:rand(0,6.3) });
    n.item += cnt*66 + rand(320,520);
  }
  while (n.cloud < R){ A.clouds.push({ wx:n.cloud, y:rand(A_TOP+50,A_BOT-90), w:rand(120,170), h:rand(60,84) }); n.cloud+=rand(900,1500); }
  while (n.storm < R){ A.storms.push({ wx:n.storm, y:rand(A_TOP+20,A_TOP+120), w:150, arm:0, phase:"drift", tmr:rand(.9,1.8), flashed:0, close:false }); n.storm+=rand(1100,1900); }
  while (n.alien < R && A.phase!=="boss"){
    const r=Math.random();
    const y=rand(A_TOP+70,A_BOT-70);
    if (r<.36){
      const kind=Math.random()<.55?"scout":"drone";
      aPushAlien(n.alien, y, kind);
      aPushAlien(n.alien+70, y-48, kind);
      aPushAlien(n.alien+70, y+48, kind);
      n.alien += rand(500,740);
    } else if (r<.58){
      aPushAlien(n.alien, y-36, "saucer");
      aPushAlien(n.alien, y+36, "saucer");
      n.alien += rand(520,760);
    } else if (r<.78){
      aPushAlien(n.alien, y, "disc");
      aPushAlien(n.alien+88, y-34, "scout");
      aPushAlien(n.alien+88, y+34, "scout");
      n.alien += rand(560,820);
    } else {
      aPushAlien(n.alien, y, "dive");
      n.alien += rand(420,640);
    }
  }
  while (n.balloon < R){
    const cat = A.scroll > n.cat;
    A.balloons.push({ wx:n.balloon, y:rand(A_TOP+70,A_BOT-90), cat, popped:false, bob:rand(0,6.3) });
    if (cat) n.cat = A.scroll + rand(4200,6800);
    n.balloon += rand(1400,2300);
  }
  while (n.gust < R){ A.gusts.push({ wx:n.gust, y:rand(A_TOP+40,A_BOT-40), w:260, h:120, dir: Math.random()<.5?-1:1 }); n.gust+=rand(1800,3000); }
  while (n.weapon < R){
    const r=Math.random(); const tier = r<.28 ? 1 : r<.5 ? 2 : r<.72 ? 3 : 4;
    A.pickups.push({ wx:n.weapon, y:rand(A_TOP+50,A_BOT-50), tier, taken:false, spin:rand(0,6.3) });
    n.weapon += rand(1300,2200);
  }
  while (n.acorn < R){ A.acorns.push({ wx:n.acorn, y:rand(A_TOP+50,A_BOT-50), taken:false, bob:rand(0,6.3) }); n.acorn+=rand(3400,5600); }
}
const aX = wx => A_X + (wx - A.scroll);

// ------------------------------------------------------------ update
function updateAir(dt){
  if (!A) return;
  pollGamepad();
  A.t+=dt; A.pulse+=dt*3.4;
  comboTick(A,dt);
  for (const p of A.particles){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=120*dt; p.life-=dt; }
  A.particles=A.particles.filter(p=>p.life>0);
  for (const b of A.booms){ b.life-=dt; b.s+=1.8*dt; }
  A.booms=A.booms.filter(b=>b.life>0);
  A.muzzle=Math.max(0,(A.muzzle||0)-dt);
  if (A.hitStop>0) A.hitStop=Math.max(0,A.hitStop-dt);
  for (const f of A.feathers){ f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=60*dt; f.vx-=90*dt; f.rot+=f.vr*dt; f.life-=dt; }
  A.feathers=A.feathers.filter(f=>f.life>0);
  for (const s of A.toasts){ s.y-=26*dt; s.life-=dt; }
  A.toasts=A.toasts.filter(s=>s.life>0);
  for (const c of A.confetti){ c.x+=c.vx*dt; c.y+=c.vy*dt; c.vy+=52*dt; c.rot+=c.vr*dt; c.life-=dt; }
  A.confetti=A.confetti.filter(c=>c.life>0&&c.y<H+40);
  A.shake=Math.max(0,A.shake-dt*30); A.flash=Math.max(0,A.flash-dt*2.4);
  A.winFx=Math.max(0,A.winFx-dt);
  const s=A.ship;
  s.xray=Math.max(0,s.xray-dt); s.flashHit=Math.max(0,s.flashHit-dt); s.inv=Math.max(0,s.inv-dt); s.blink+=dt*18;
  s.boost=Math.max(0,s.boost-dt);
  A.fireCool=Math.max(0,A.fireCool-dt);
  A.squirrel=Math.max(0,A.squirrel-dt);
  if (!A.running) return;
  if (A.firing && A.started) airFireNow();

  if (!A.started){ s.y=300+Math.sin(A.t*2.4)*10; s.tilt=Math.sin(A.t*2.4)*.06; return; }

  if (A.started && A.running && Math.random()<dt*28){
    A.particles.push({ x:s.x-52, y:s.y+6+rand(-3,3), vx:rand(-110,-40), vy:rand(-18,18),
      life:rand(.16,.32), color:A_PLANE==="jet"?"#ffb060":"#fff3b0", r:rand(3,6) });
  }
  if (A.hitStop>0) return;

  if (A.phase==="fly"){
    A.timeLeft = Math.max(0, (A_BOSS_AT-A.scroll)/aSpeed());
    if (A.scroll>=A_BOSS_AT) spawnBoss();
  }

  // ---- steering
  let my=0;
  if (keys.has("ArrowUp")||keys.has("KeyW")||STICK.y<-.28) my-=1;
  if (keys.has("ArrowDown")||keys.has("KeyS")||STICK.y>.28) my+=1;
  const target=my*aTurn();
  s.vy = lerp(s.vy, target + A.gustV, 1-Math.pow(.02,dt));
  s.y = clamp(s.y + s.vy*dt, A_TOP, A_BOT);
  s.tilt = lerp(s.tilt, clamp(s.vy/560,-.45,.45), dt*9);
  let mx=0;
  if (keys.has("ArrowLeft")||keys.has("KeyA")||STICK.x<-.28)  mx-=1;
  if (keys.has("ArrowRight")||keys.has("KeyD")||STICK.x>.28) mx+=1;
  s.vx = lerp(s.vx, mx*(A_PLANE==="jet"?300:240), 1-Math.pow(.02,dt));
  s.x = clamp(s.x + s.vx*dt, A_XMIN, A_XMAX);
  A.gustV = lerp(A.gustV, 0, dt*3);

  const sp=A.phase==="boss"? aSpeed()*.35 : aSpeed();
  if (A.phase!=="boss") A.scroll += sp*dt;
  if (A.phase!=="boss") aSpawnAhead();

  // ---- shots
  for (const b of A.shots){
    if (b.missile){
      let ty=null, td=9999;
      for (const al of A.aliens){ if (al.dead) continue; const ax=aX(al.wx); const d=Math.hypot(ax-b.x, al.y-b.y); if (ax>b.x && d<td){ td=d; ty=al.y; } }
      if (A.boss && A.boss.state!=="crack"){ const d=Math.hypot(A.boss.x-b.x, A.boss.y-b.y); if (d<td) ty=A.boss.y; }
      if (ty!=null) b.vy = lerp(b.vy||0, clamp(ty-b.y,-180,180), dt*4);
    }
    b.x+=b.vx*dt; b.y+=(b.vy||0)*dt; b.life-=dt;
  }
  A.shots=A.shots.filter(b=>b.life>0 && b.x<W+40);
  for (const b of A.eshots){ b.x+=b.vx*dt; b.y+=b.vy*dt; b.life-=dt; }
  A.eshots=A.eshots.filter(b=>b.life>0 && b.x>-40);

  // ---- rain & darkness state
  A.rain=0; A.dark=0;
  for (const c of A.clouds){
    const cx=aX(c.wx);
    if (Math.abs(cx-s.x)<c.w*.55 && Math.abs(c.y-s.y)<c.h*.6){ A.rain=1; A.dark=.55; }
  }

  for (const b of A.eshots){ if (Math.abs(b.x-s.x)<(b.r||10)+16 && Math.abs(b.y-s.y)<(b.r||10)+10){ b.life=0; airHit("plasma hit!","plane"); } }

  // ---- storm clouds: flash, then a bolt drops
  for (const st of A.storms){
    const sx=aX(st.wx);
    if (st.phase==="drift"){ st.tmr-=dt; if (st.tmr<=0 && sx<W-40 && sx>60){ st.phase="warn"; st.tmr=1.1; } }
    else if (st.phase==="warn"){ st.tmr-=dt; st.flashed=(Math.sin(A.t*28)+1)/2; if (st.tmr<=0){ st.phase="bolt"; st.tmr=.42; sfx.thunder(); if (!REDUCED) A.shake=Math.max(A.shake,6); } }
    else if (st.phase==="bolt"){
      st.tmr-=dt;
      const dx=Math.abs(sx-s.x);
      if (s.y > st.y+st.w*.25){
        if (dx<24) airHit("zapped!","bolt");
        else if (dx<70 && !st.close && s.inv<=0){ st.close=true; aGain(A_PTS.close,s.x,s.y,"CLOSE CALL","#ffe07a"); aBurst(s.x,s.y,"#ffe07a",10,120); }
      }
      if (st.tmr<=0){ st.phase="done"; }
    }
  }
  A.storms=A.storms.filter(st=>aX(st.wx)>-220);

  // ---- gusts
  for (const g of A.gusts){
    const gx=aX(g.wx);
    if (Math.abs(gx-s.x)<g.w*.5 && Math.abs(g.y-s.y)<g.h*.5){ A.gustV=g.dir*260; if (!g.said){ g.said=true; aToast(g.dir<0?"updraft!":"downdraft!","#dff6ff",s.x,s.y-50); } }
  }
  A.gusts=A.gusts.filter(g=>aX(g.wx)>-320);

  // ---- balloons (all shootable; cat balloons score more)
  for (const bl of A.balloons){
    if (bl.popped) continue;
    const bx=aX(bl.wx), by=bl.y+Math.sin(A.t*1.3+bl.bob)*7;
    for (const sh of A.shots){
      if (Math.abs(sh.x-bx)<38 && Math.abs(sh.y-by)<50){
        bl.popped=true; sh.life=0;
        const cols=["#ffcf3a","#b6f23a","#ff8fc4","#6fd0ff","#fff6c9"];
        if (bl.cat){
          A.cats++;
          sfx.yowl(); aBurst(bx,by,"#ff8fc4",30,280);
          for(let i=0;i<70;i++) A.confetti.push({ x:bx+rand(-30,30), y:by+rand(-30,30), vx:rand(-120,120), vy:rand(-160,40), sz:rand(6,12), rot:rand(0,6.3), vr:rand(-8,8), col:cols[i%5], life:rand(1.6,3) });
          aGain(A_PTS.cat,bx,by,"CAT BALLOON!","#ff8fc4");
          aToast("YOWL!","#ff8fc4",bx,by-70);
        } else {
          sfx.pick("gold"); aBurst(bx,by,"#ffd36a",22,220);
          for(let i=0;i<28;i++) A.confetti.push({ x:bx+rand(-22,22), y:by+rand(-22,22), vx:rand(-90,90), vy:rand(-140,30), sz:rand(5,10), rot:rand(0,6.3), vr:rand(-8,8), col:cols[i%5], life:rand(1.1,2.2) });
          aGain(A_PTS.balloon,bx,by,"BALLOON!","#ffd36a");
        }
        break;
      }
    }
    if (!bl.popped && Math.abs(bx-s.x)<40 && Math.abs(by+10-s.y)<44) airHit(bl.cat?"cat got you!":"balloon bump!","bump");
  }
  A.balloons=A.balloons.filter(b=>!b.popped && aX(b.wx)>-90);

  // ---- balls & acorns
  for (const it of A.items){
    if (it.taken) continue;
    const ix=aX(it.wx), iy=it.y+Math.sin(A.t*2+it.bob)*6;
    if (aHit(ix,iy)){
      it.taken=true; A.balls++;
      const v=KINDS[it.kind].value;
      sfx.pick(it.kind); aBurst(ix,iy,KINDS[it.kind].light,10,150);
      aGain(v,ix,iy,null,KINDS[it.kind].rim);
    }
  }
  A.items=A.items.filter(i=>!i.taken && aX(i.wx)>-40);
  for (const ac of A.acorns){
    if (ac.taken) continue;
    const ax=aX(ac.wx), ay=ac.y+Math.sin(A.t*2+ac.bob)*5;
    if (aHit(ax,ay)){ ac.taken=true; A.squirrel=7; sfx.perfect(); aToast("SQUIRREL CO-PILOT! x2","#ffb347",s.x,s.y-60); aBurst(ax,ay,"#ffb347",14,160); }
  }
  A.acorns=A.acorns.filter(a=>!a.taken && aX(a.wx)>-40);
  for (const pk of A.pickups){
    if (pk.taken) continue;
    pk.spin+=dt*1.6;
    const px=aX(pk.wx), py=pk.y+Math.sin(A.t*2+pk.spin)*6;
    if (aHit(px,py)){
      pk.taken=true;
      const w=A_WEAPONS[pk.tier];
      A.weapon=pk.tier;
      sfx.perfect(); aBurst(px,py,w.col,18,200);
      aToast(w.name.toUpperCase()+" UNTIL HIT!",w.col,s.x,s.y-56);
    }
  }
  A.pickups=A.pickups.filter(p=>!p.taken && aX(p.wx)>-40);

  updateAliens(dt);
  updateBoss(dt);
}

function airLand(){
  if (!A.running) return;
  A.running=false;
  const newBest=A.score>A.best; if (newBest){ A.best=A.score; saveABest(A.best); }
  A.winFx=1.4; sfx.win();
  const cols=["#ffcf3a","#b6f23a","#ff8fc4","#6fd0ff","#fff6c9"];
  for(let i=0;i<110;i++) A.confetti.push({ x:rand(0,W), y:rand(-250,-10), vx:rand(-46,46), vy:rand(70,230), sz:rand(6,13), rot:rand(0,6.3), vr:rand(-7,7), col:cols[i%5], life:rand(2.4,4.6) });
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost"); over.classList.add("won");
  document.getElementById("overShot").style.backgroundImage="var(--ph-air)";
  document.getElementById("overTitle").textContent = newBest ? "New best landing!" : "Wheels down";
  document.getElementById("finalLine").textContent =
    "Bernard brought the "+(A_PLANE==="jet"?"jet":"biplane")+" home with "+A.score+" points: "+A.balls+" balls, "+
    A.planes+" UFOs"+(A.cats?", and "+A.cats+" cat balloon"+(A.cats>1?"s":""):"")+
    ". Hit "+A.hits+(A.hits===1?" time":" times")+". "+(newBest?"Best yet.":"Best so far: "+A.best+".");
  over.classList.add("on");
}

// ------------------------------------------------------------ art
function bakeAirSky(){
  abg=document.createElement("canvas"); abg.width=W; abg.height=H;
  const b=abg.getContext("2d");
  if (sprReady("skyAir")){
    b.drawImage(SPR.skyAir,0,0,W,H);
    return;
  }
  const sky=b.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,"#5fb4e6"); sky.addColorStop(.6,"#a9dcf3"); sky.addColorStop(1,"#e4f2ec");
  b.fillStyle=sky; b.fillRect(0,0,W,H);
  const sun=b.createRadialGradient(780,90,10,780,90,220);
  sun.addColorStop(0,"rgba(255,246,196,.95)"); sun.addColorStop(1,"rgba(255,238,170,0)");
  b.fillStyle=sun; b.fillRect(0,0,W,H);
  // far hills
  b.fillStyle="rgba(92,150,110,.5)";
  for(let x=-60;x<W+80;x+=120){ b.beginPath(); b.ellipse(x,626,110,58+Math.sin(x*.03)*16,0,0,Math.PI*2); b.fill(); }
  b.fillStyle="#5aa055"; b.beginPath(); b.ellipse(W/2,690,W*.8,80,0,0,Math.PI*2); b.fill();
}
function drawAirPlane(x,y,tilt,type,xray,dim){
  if (!xray && !dim){
    const key=type==="jet"?"jet":"biplane";
    const sz=type==="jet"?[176,86]:[168,94];
    if (drawSprC(key,x,y,sz[0],sz[1],tilt, type!=="jet")) return;
  }
  ctx.save(); ctx.translate(x,y); ctx.rotate(tilt);
  if (dim) ctx.globalAlpha=.4;
  const body = type==="jet" ? ["#e33d2f","#8f1d14"] : ["#f2c744","#a37a12"];
  if (xray){
    ctx.globalAlpha=.9;
    ctx.fillStyle="#f7fbff";
    ctx.beginPath(); ctx.ellipse(0,4,54,16,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#1b2a3a"; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.moveTo(-40,4); ctx.lineTo(40,4); ctx.stroke();
    for(let i=-3;i<=3;i++){ ctx.beginPath(); ctx.moveTo(i*11,-8); ctx.lineTo(i*11,16); ctx.stroke(); }
    ctx.fillStyle="#f7fbff"; ctx.beginPath(); ctx.arc(14,-22,15,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#1b2a3a"; ctx.beginPath(); ctx.arc(9,-24,3,0,Math.PI*2); ctx.arc(19,-24,3,0,Math.PI*2); ctx.fill();
    ctx.fillRect(6,-16,16,4);
    ctx.restore(); return;
  }
  // prop / exhaust
  if (type==="jet"){
    ctx.fillStyle="rgba(255,170,60,.85)";
    const fl=10+Math.sin(A?A.t*40:0)*4;
    ctx.beginPath(); ctx.moveTo(-58,0); ctx.lineTo(-58-fl*2,-6); ctx.lineTo(-58-fl*3,0); ctx.lineTo(-58-fl*2,6); ctx.closePath(); ctx.fill();
  } else {
    ctx.strokeStyle="rgba(60,50,40,.55)"; ctx.lineWidth=3;
    const r=(A?A.t*45:0);
    ctx.beginPath(); ctx.moveTo(56,Math.sin(r)*22); ctx.lineTo(56,-Math.sin(r)*22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(56,Math.cos(r)*22); ctx.lineTo(56,-Math.cos(r)*22); ctx.stroke();
  }
  // wings (bottom for biplane)
  const wg=ctx.createLinearGradient(0,-10,0,14);
  wg.addColorStop(0,body[0]); wg.addColorStop(1,body[1]);
  if (type==="jet"){
    ctx.fillStyle=wg;
    ctx.beginPath(); ctx.moveTo(-16,2); ctx.lineTo(-50,30); ctx.lineTo(4,30); ctx.lineTo(18,2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-42,-2); ctx.lineTo(-58,-26); ctx.lineTo(-30,-26); ctx.lineTo(-22,-2); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle=wg;
    ctx.beginPath(); ctx.roundRect(-30,10,66,9,4); ctx.fill();
    ctx.strokeStyle="#5a4626"; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.moveTo(-16,10); ctx.lineTo(-18,-26); ctx.moveTo(22,10); ctx.lineTo(24,-26); ctx.stroke();
  }
  // fuselage
  const fg=ctx.createLinearGradient(0,-14,0,18);
  fg.addColorStop(0,"#fff5d8"); fg.addColorStop(.3,body[0]); fg.addColorStop(1,body[1]);
  ctx.fillStyle=fg;
  ctx.beginPath();
  if (type==="jet"){ ctx.moveTo(56,2); ctx.quadraticCurveTo(30,-16,-40,-12); ctx.lineTo(-56,-4); ctx.lineTo(-56,10); ctx.lineTo(-40,16); ctx.quadraticCurveTo(30,20,56,2); }
  else { ctx.ellipse(0,4,52,15,0,0,Math.PI*2); }
  ctx.closePath(); ctx.fill();
  // tail
  ctx.fillStyle=body[0];
  ctx.beginPath(); ctx.moveTo(-40,-4); ctx.lineTo(-58,-30); ctx.lineTo(-44,-30); ctx.lineTo(-28,-4); ctx.closePath(); ctx.fill();
  // top wing (biplane)
  if (type!=="jet"){ ctx.fillStyle=wg; ctx.beginPath(); ctx.roundRect(-36,-30,76,9,4); ctx.fill(); }
  // cockpit rim
  ctx.fillStyle="rgba(30,40,50,.6)"; ctx.beginPath(); ctx.ellipse(12,-6,17,7,0,0,Math.PI*2); ctx.fill();

  // ---- Bernard at the stick, goggles on
  ctx.save(); ctx.translate(14,-16);
  blob(ctx,0,10,11,9,0,"#e3ac60","#a0702c");
  orb(ctx,4,-6,11,"#584c42","#211d1a",false);
  blob(ctx,0,-2,6.5,6.5,0,"#c98d3f","#8d5f24");
  blob(ctx,13,-3,8,5.4,.12,"#2c2724","#100e0d");
  orb(ctx,20,-3,2.8,"#4a423c","#100e0d",false);
  // ears back in the wind
  ctx.fillStyle="#3a322b";
  ctx.beginPath(); ctx.moveTo(-4,-12); ctx.lineTo(-22,-20); ctx.lineTo(-6,-4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4,-14); ctx.lineTo(-10,-26); ctx.lineTo(8,-8); ctx.closePath(); ctx.fill();
  // goggles
  ctx.strokeStyle="#6b4a1e"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(-8,-9); ctx.quadraticCurveTo(0,-14,12,-9); ctx.stroke();
  const gl=ctx.createRadialGradient(6,-8,1,6,-8,6);
  gl.addColorStop(0,"#dff7ff"); gl.addColorStop(1,"#4aa3c9");
  ctx.fillStyle=gl; ctx.strokeStyle="#5a3d16"; ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(6,-8,5.5,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-3,-9,4,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle="rgba(255,255,255,.8)"; ctx.beginPath(); ctx.arc(4,-10,1.6,0,Math.PI*2); ctx.fill();
  // tongue in the slipstream
  ctx.fillStyle="#e8808f"; ctx.beginPath(); ctx.roundRect(14,1,5,7+Math.sin((A?A.t:0)*9)*2,3); ctx.fill();
  // scarf
  ctx.strokeStyle="#f0472f"; ctx.lineWidth=4; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(-6,4); ctx.quadraticCurveTo(-24,2+Math.sin((A?A.t:0)*12)*5,-40,8); ctx.stroke();
  ctx.restore();
  ctx.restore();
}
// weapon icons: chunky, glossy, spinning, in the same glow style as the balls
function drawWeaponIcon(x,y,tier,spin,scale){
  const w=A_WEAPONS[tier]; const sc=scale||1;
  ctx.save(); ctx.translate(x,y); ctx.scale(sc,sc);
  const pl=(Math.sin((A?A.pulse:0)*3+spin)+1)/2;
  ctx.fillStyle="rgba("+w.glow+","+(.16+pl*.16)+")";
  ctx.beginPath(); ctx.arc(0,0,24,0,Math.PI*2); ctx.fill();
  ctx.rotate(spin);
  if (w.icon==="bone"){
    ctx.strokeStyle="#7a5410"; ctx.lineWidth=9; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(-10,0); ctx.lineTo(10,0); ctx.stroke();
    ctx.strokeStyle="#ffcf3a"; ctx.lineWidth=6;
    ctx.beginPath(); ctx.moveTo(-10,0); ctx.lineTo(10,0); ctx.stroke();
    for (const [ex,ey] of [[-12,-5],[-12,5],[12,-5],[12,5]]){ orb(ctx,ex,ey,5.5,"#fff0b8","#a3760a",false); }
    ctx.fillStyle="rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(-4,-2,7,1.6,0,0,Math.PI*2); ctx.fill();
  } else if (w.icon==="paw"){
    ctx.fillStyle="rgba(255,140,46,.55)";
    ctx.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5, r=i%2?11:19; ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r); } ctx.closePath(); ctx.fill();
    orb(ctx,0,4,8,"#ffb060","#b4520c",false);
    for (const [px,py] of [[-8,-6],[-3,-10],[3,-10],[8,-6]]) orb(ctx,px,py,3.4,"#ffb060","#b4520c",false);
  } else if (w.icon==="missile"){
    ctx.fillStyle="#ff6a3d";
    ctx.beginPath(); ctx.moveTo(16,0); ctx.lineTo(-8,-7); ctx.lineTo(-8,7); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#ffcf3a"; ctx.beginPath(); ctx.moveTo(16,0); ctx.lineTo(6,-4); ctx.lineTo(6,4); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#7cffc6"; ctx.beginPath(); ctx.moveTo(-8,0); ctx.lineTo(-16,-4); ctx.lineTo(-14,0); ctx.lineTo(-16,4); ctx.closePath(); ctx.fill();
  } else {
    ctx.strokeStyle="rgba(255,200,180,.75)"; ctx.lineWidth=2.5; ctx.lineCap="round";
    for (const dy of [-8,0,8]){ ctx.beginPath(); ctx.moveTo(-14,dy); ctx.lineTo(-26-Math.abs(dy)*.4,dy); ctx.stroke(); }
    orb(ctx,2,0,10,"#ff8a72","#a3210f",false);
    ctx.strokeStyle="rgba(255,255,255,.45)"; ctx.lineWidth=1.8;
    ctx.beginPath(); ctx.arc(2,0,7.5,-.9,.9); ctx.stroke(); ctx.beginPath(); ctx.arc(2,0,7.5,Math.PI-.9,Math.PI+.9); ctx.stroke();
  }
  ctx.restore();
}
function drawPaw(x,y,alive){
  ctx.save(); ctx.translate(x,y);
  const l=alive?"#ffd36a":"rgba(255,255,255,.18)", d=alive?"#a3760a":"rgba(0,0,0,.25)";
  orb(ctx,0,3,6,l,d,false);
  for (const [px,py] of [[-6,-4],[-2,-7.5],[2.5,-7.5],[6.5,-4]]) orb(ctx,px,py,2.6,l,d,false);
  ctx.restore();
}
function drawAirCloud(x,y,w,h,dark,flash){
  if (dark && drawSprC("storm",x,y,w*1.15,h*1.35,0)){
    if (flash>0){ ctx.save(); ctx.globalAlpha=flash*.85; ctx.fillStyle="#fffbd0"; ctx.beginPath(); ctx.ellipse(x,y,w*.5,h*.5,0,0,Math.PI*2); ctx.fill(); ctx.restore(); }
    return;
  }
  ctx.save();
  const g=ctx.createLinearGradient(0,y-h/2,0,y+h/2);
  if (dark){ g.addColorStop(0,"#7a8794"); g.addColorStop(1,"#3f4a56"); } else { g.addColorStop(0,"#ffffff"); g.addColorStop(1,"#c6d3dc"); }
  ctx.fillStyle=g;
  ctx.beginPath();
  ctx.ellipse(x,y,w*.5,h*.5,0,0,Math.PI*2);
  ctx.ellipse(x-w*.32,y+h*.1,w*.3,h*.38,0,0,Math.PI*2);
  ctx.ellipse(x+w*.32,y+h*.12,w*.3,h*.36,0,0,Math.PI*2);
  ctx.ellipse(x+w*.05,y-h*.28,w*.32,h*.36,0,0,Math.PI*2);
  ctx.fill();
  if (flash>0){ ctx.fillStyle="rgba(255,255,220,"+(flash*.85)+")"; ctx.fill(); }
  ctx.restore();
}
function drawBird(x,y,flap,s){
  if (drawSprC("bird",x,y,46,46,Math.sin(flap)*.18)) return;
  const f=Math.sin(flap)*7;
  ctx.fillStyle="#3b3f47";
  ctx.beginPath(); ctx.ellipse(x,y,9,5.5,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#3b3f47"; ctx.lineWidth=3; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x-3,y-1); ctx.quadraticCurveTo(x-12,y-9+f,x-20,y-2+f); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+3,y-1); ctx.quadraticCurveTo(x+12,y-9+f,x+20,y-2+f); ctx.stroke();
  ctx.fillStyle="#f2b23a"; ctx.beginPath(); ctx.moveTo(x-9,y); ctx.lineTo(x-15,y+1.5); ctx.lineTo(x-9,y+3); ctx.closePath(); ctx.fill();
}
function drawEnemy(x,y){
  if (drawSprC("enemy",x,y,108,36,0,false)) return;
  ctx.save(); ctx.translate(x,y); ctx.scale(-1,1);
  ctx.fillStyle="#586470";
  ctx.beginPath(); ctx.ellipse(0,2,38,11,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#3e4852";
  ctx.beginPath(); ctx.moveTo(-8,0); ctx.lineTo(-30,22); ctx.lineTo(8,22); ctx.lineTo(14,0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-28,-2); ctx.lineTo(-42,-20); ctx.lineTo(-24,-20); ctx.lineTo(-18,-2); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#2a3038"; ctx.beginPath(); ctx.ellipse(10,-3,10,5,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="rgba(60,50,40,.6)"; ctx.lineWidth=2.5;
  const r=A.t*40; ctx.beginPath(); ctx.moveTo(40,Math.sin(r)*16); ctx.lineTo(40,-Math.sin(r)*16); ctx.stroke();
  ctx.restore();
}
function drawBalloon(x,y,cat){
  if (drawSprC("balloon",x,y+8,58,110,0)) return;
  ctx.save();
  const g=ctx.createRadialGradient(x-10,y-14,6,x,y,40);
  if (cat){ g.addColorStop(0,"#ffd4e8"); g.addColorStop(1,"#e0578f"); } else { g.addColorStop(0,"#fff0b0"); g.addColorStop(1,"#e0952a"); }
  ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(x,y,32,38,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.4)"; ctx.lineWidth=2;
  for(let i=-2;i<=2;i++){ ctx.beginPath(); ctx.ellipse(x,y,Math.abs(i)*9+4,38,0,0,Math.PI*2); ctx.stroke(); }
  ctx.strokeStyle="#6a4a2a"; ctx.lineWidth=1.8;
  ctx.beginPath(); ctx.moveTo(x-14,y+34); ctx.lineTo(x-10,y+56); ctx.moveTo(x+14,y+34); ctx.lineTo(x+10,y+56); ctx.stroke();
  ctx.fillStyle="#8a5a30"; ctx.beginPath(); ctx.roundRect(x-14,y+54,28,14,4); ctx.fill();
  if (cat){
    // a smug cat peering over the basket
    ctx.fillStyle="#8c8c8c"; ctx.beginPath(); ctx.arc(x,y+50,9,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x-8,y+44); ctx.lineTo(x-6,y+34); ctx.lineTo(x-1,y+43); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x+8,y+44); ctx.lineTo(x+6,y+34); ctx.lineTo(x+1,y+43); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#3aa04a"; ctx.beginPath(); ctx.arc(x-3.5,y+49,1.8,0,Math.PI*2); ctx.arc(x+3.5,y+49,1.8,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#f3a0b8"; ctx.beginPath(); ctx.moveTo(x-1.5,y+52); ctx.lineTo(x+1.5,y+52); ctx.lineTo(x,y+54); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawAir(){
  ctx.save();
  if (A.shake>.4){ const s=A.shake*.5; ctx.translate(rand(-s,s),rand(-s,s)); }
  ctx.drawImage(abg,0,0);
  // painted countryside + parallax hills
  if (sprReady("hills")){
    const im=SPR.hills;
    const hh=168, ww=im.naturalWidth/im.naturalHeight*hh;
    const off=-((A.scroll*.42)%ww);
    for (let x=off-ww; x<W+ww; x+=ww-1){
      ctx.drawImage(im, x, H-hh+18, ww, hh);
    }
  } else {
    ctx.fillStyle="rgba(70,120,80,.35)";
    for(let i=0;i<9;i++){ const x=((i*140 - A.scroll*.35)%(W+140)+W+140)%(W+140)-70; ctx.beginPath(); ctx.ellipse(x,600,86,40,0,0,Math.PI*2); ctx.fill(); }
  }
  ctx.fillStyle="rgba(42,90,48,.55)";
  ctx.fillRect(0, H-38, W, 38);
  drawBirds(A.t,0.016,1.3);

  for (const g of A.gusts){
    const gx=aX(g.wx); if (gx<-200||gx>W+200) continue;
    ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=2.5; ctx.lineCap="round";
    for(let i=0;i<5;i++){ const yy=g.y-g.h/2+i*(g.h/4), off=(A.t*220+i*40)%90;
      ctx.beginPath(); ctx.moveTo(gx-g.w/2+off,yy); ctx.lineTo(gx-g.w/2+off+50,yy+g.dir*14); ctx.stroke(); }
  }
  for (const c of A.clouds){ const cx=aX(c.wx); if (cx>-200&&cx<W+200){ drawAirCloud(cx,c.y,c.w,c.h,false,0);
    ctx.strokeStyle="rgba(120,160,200,.55)"; ctx.lineWidth=2;
    for(let i=0;i<6;i++){ const rx=cx-c.w*.4+i*(c.w*.16), ry=c.y+c.h*.4+((A.t*300+i*23)%60); ctx.beginPath(); ctx.moveTo(rx,ry); ctx.lineTo(rx-3,ry+12); ctx.stroke(); } } }
  for (const st of A.storms){
    const sx=aX(st.wx); if (sx<-200||sx>W+200) continue;
    drawAirCloud(sx,st.y,st.w,74,true,st.phase==="warn"?st.flashed:0);
    if (st.phase==="bolt"){
      ctx.save(); ctx.strokeStyle="#fff6b0"; ctx.lineWidth=5; ctx.lineCap="round"; ctx.shadowColor="#ffe97a"; ctx.shadowBlur=18;
      ctx.beginPath(); let y=st.y+30, x=sx;
      ctx.moveTo(x,y); while(y<H-60){ y+=48; x+=rand(-18,18); ctx.lineTo(x,y); } ctx.stroke();
      ctx.restore();
    } else if (st.phase==="warn"){
      ctx.strokeStyle="rgba(255,240,150,"+(.3+st.flashed*.6)+")"; ctx.lineWidth=3; ctx.setLineDash([6,8]);
      ctx.beginPath(); ctx.moveTo(sx,st.y+34); ctx.lineTo(sx,H-60); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  for (const bl of A.balloons){ const bx=aX(bl.wx); if (bx>-80&&bx<W+80) drawBalloon(bx,bl.y+Math.sin(A.t*1.3+bl.bob)*7,bl.cat); }
  for (const it of A.items){ const ix=aX(it.wx); if (ix<-40||ix>W+40) continue; const iy=it.y+Math.sin(A.t*2+it.bob)*6; const k=KINDS[it.kind];
    ctx.fillStyle="rgba(255,255,255,.25)"; ctx.beginPath(); ctx.arc(ix,iy,18,0,Math.PI*2); ctx.fill(); orb(ctx,ix,iy,11,k.light,k.dark); }
  for (const ac of A.acorns){ const ax=aX(ac.wx); if (ax<-40||ax>W+40) continue; const ay=ac.y+Math.sin(A.t*2+ac.bob)*5;
    ctx.fillStyle="#b57a3a"; ctx.beginPath(); ctx.ellipse(ax,ay+3,8,10,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#6d4620"; ctx.beginPath(); ctx.ellipse(ax,ay-5,9,5,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#ffb347"; ctx.font="700 11px Fredoka"; ctx.textAlign="center"; ctx.fillText("x2",ax,ay-16); }
  for (const pk of A.pickups){ const px=aX(pk.wx); if (px>-40&&px<W+40) drawWeaponIcon(px,pk.y+Math.sin(A.t*2+pk.spin)*6,pk.tier,pk.spin,1); }
  for (const al of A.aliens) drawAlien(al);
  if (A.boss) drawBoss();
  for (const b of A.eshots){
    ctx.save();
    ctx.globalCompositeOperation="lighter";
    ctx.fillStyle="rgba(124,255,198,.35)";
    ctx.beginPath(); ctx.arc(b.x,b.y,14,0,Math.PI*2); ctx.fill();
    if (!drawSprC("plasma", b.x, b.y, 26, 26, 0)){
      ctx.fillStyle="#7cffc6"; ctx.beginPath(); ctx.arc(b.x,b.y,b.r||7,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }
  for (const b of A.shots){
    if (b.missile){
      if (!drawSprC("missile", b.x, b.y, 52, 24, Math.atan2(b.vy||0,b.vx))){
        ctx.fillStyle="#ff6a3d"; ctx.beginPath(); ctx.ellipse(b.x,b.y,16,5,0,0,Math.PI*2); ctx.fill();
      }
    } else {
      const ang=Math.atan2(b.vy||0,b.vx);
      if (!drawSprC("shot", b.x, b.y, 42, 18, ang)){
        ctx.fillStyle=A.weapon?A_WEAPONS[A.weapon].col:"#fff3b0";
        ctx.beginPath(); ctx.ellipse(b.x,b.y,12,4,ang,0,Math.PI*2); ctx.fill();
      }
    }
  }
  for (const b of A.booms){
    const a=clamp(b.life*2.4,0,1);
    ctx.save(); ctx.globalAlpha=a;
    const sz=70*b.s;
    if (!drawSprC("boom", b.x, b.y, sz, sz, b.rot)){
      ctx.fillStyle="#ff9a3a"; ctx.beginPath(); ctx.arc(b.x,b.y,sz*0.35,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }
  for (const f of A.feathers){ ctx.save(); ctx.globalAlpha=clamp(f.life,0,1); ctx.translate(f.x,f.y); ctx.rotate(f.rot); ctx.fillStyle=f.col; ctx.beginPath(); ctx.ellipse(0,0,7,2.5,0,0,Math.PI*2); ctx.fill(); ctx.restore(); }

  const s=A.ship;
  const blinkOff = s.inv>0 && s.inv<50 && s.xray<=0 && s.flashHit<=0 && Math.floor(s.blink)%2===1;
  if (!blinkOff && !A.over){
    drawDrop(s.x-4, s.y+28, 58, 10);
    drawAirPlane(s.x,s.y,s.tilt,A_PLANE,s.xray>0,false);
    if (A.muzzle>0){
      ctx.save(); ctx.globalAlpha=clamp(A.muzzle*10,0,1);
      drawSprC("muzzle", s.x+58, s.y+2, 36, 36, 0);
      ctx.restore();
    }
  }
  if (s.flashHit>0 && !A.over){
    ctx.save(); ctx.globalAlpha=s.flashHit*2.4; ctx.globalCompositeOperation="lighter";
    ctx.fillStyle="#ffffff"; ctx.beginPath(); ctx.ellipse(s.x,s.y+2,60,24,s.tilt,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  if (A.squirrel>0){
    // the co-pilot, perched on the tail
    ctx.save(); ctx.translate(s.x-38,s.y-30+Math.sin(A.t*8)*2);
    ctx.fillStyle="#b07040"; ctx.beginPath(); ctx.ellipse(0,0,7,9,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(0,-11,6,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#b07040"; ctx.lineWidth=6; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(-5,6); ctx.quadraticCurveTo(-18,-2,-14,-18); ctx.stroke();
    ctx.fillStyle="#1a1a1a"; ctx.beginPath(); ctx.arc(2,-12,1.5,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }

  for (const p of A.particles){ ctx.globalAlpha=clamp(p.life*1.7,0,1); ctx.fillStyle=p.color; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); }
  ctx.globalAlpha=1;
  for (const c of A.confetti){ ctx.globalAlpha=clamp(c.life,0,1); ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.rot); ctx.fillStyle=c.col; ctx.fillRect(-c.sz/2,-c.sz/3,c.sz,c.sz*.66); ctx.restore(); }
  ctx.globalAlpha=1;
  if (A.dark>0){ ctx.fillStyle="rgba(40,60,80,"+(A.dark*.45)+")"; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="rgba(200,220,240,.5)"; ctx.lineWidth=1.5;
    for(let i=0;i<40;i++){ const x=(i*47+A.t*500)%W, y=(i*83+A.t*700)%H; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-4,y+16); ctx.stroke(); } }

  ctx.textAlign="center"; ctx.textBaseline="middle";
  for (const t of A.toasts){ ctx.globalAlpha=clamp(t.life*1.5,0,1); chunky(ctx,t.text,t.x,t.y,17,t.color,"#231206",700); }
  ctx.globalAlpha=1;
  if (!POSTER){ drawAirHUD(); comboDraw(A,W/2,104); }
  ctx.restore();
  drawGlass();
  if (A.boss && A.boss.mode==="charge"){
    const pulse=.1+Math.abs(Math.sin(A.t*10))*.12;
    ctx.fillStyle="rgba(160,20,24,"+pulse+")";
    ctx.fillRect(0,0,W,18); ctx.fillRect(0,H-18,W,18);
  }
  if (A.flash>0){ ctx.fillStyle="rgba("+A.flashCol+","+(A.flash*.3)+")"; ctx.fillRect(0,0,W,H); }
}
function drawAirHUD(){
  goldPanel(ctx,16,14,178,52,13);
  ctx.textAlign="left"; ctx.textBaseline="middle";
  chunky(ctx,String(A.score),30,38,26,"#fff6c9","#4a1f08",700);
  ctx.textAlign="right"; ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.5)"; ctx.fillText("BEST "+A.best,182,30);
  goldPanel(ctx,W/2-70,14,140,44,12);
  ctx.textAlign="center";
  if (A.phase==="boss" && A.boss){
    chunky(ctx,"BOSS",W/2,36,22,"#c9f24d","#4a1f08",700);
  } else {
    const pct=clamp(A.scroll/A_BOSS_AT,0,1);
    chunky(ctx,Math.round(pct*100)+"%",W/2,36,22,"#fff6c9","#4a1f08",700);
  }
  goldPanel(ctx,W-236,14,220,52,13);
  for (let i=0;i<A_LIVES;i++) drawPaw(W-214+i*22,40,i<A.lives);
  const wx=W-130, wy=40;
  if (A.weapon>0){
    drawWeaponIcon(wx,wy,A.weapon,A.t*1.4,.62);
    ctx.textAlign="left"; ctx.font="600 9.5px Fredoka, system-ui, sans-serif"; ctx.fillStyle="rgba(255,255,255,.75)";
    ctx.fillText(A_WEAPONS[A.weapon].name.toUpperCase(),wx+18,wy-4);
    ctx.fillStyle="rgba(255,255,255,.5)"; ctx.fillText("until hit",wx+18,wy+10);
  } else {
    ctx.fillStyle="rgba(255,255,255,.28)"; ctx.beginPath(); ctx.ellipse(wx,wy,10,3,0,0,Math.PI*2); ctx.fill();
    ctx.textAlign="left"; ctx.font="600 9.5px Fredoka, system-ui, sans-serif"; ctx.fillStyle="rgba(255,255,255,.55)";
    ctx.fillText("BASIC SHOT",wx+18,wy+3);
  }
  ctx.textAlign="right"; ctx.font="600 9.5px Fredoka, system-ui, sans-serif"; ctx.fillStyle="rgba(255,255,255,.55)";
  ctx.fillText(A.balls+" balls \u00b7 "+A.planes+" UFOs"+(A.cats?" \u00b7 "+A.cats+" cats":"")+(A.squirrel>0?"  \u00b7 x2 "+Math.ceil(A.squirrel)+"s":""), W-24, 74);
  if (!A.started){
    const pl=(Math.sin(A.pulse*2.2)+1)/2; ctx.globalAlpha=.6+pl*.4; ctx.textAlign="center";
    chunky(ctx, IS_TOUCH?"TAP TO TAKE OFF":"PRESS TO TAKE OFF",W/2,H-92,26,"#fff6c9","#12405c",700); ctx.globalAlpha=1;
    ctx.font="600 13px Fredoka, system-ui, sans-serif"; ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.fillText(IS_TOUCH?"stick to fly  ·  FIRE to shoot  ·  grab a missile":"d-pad flies all four ways · button shoots · grab a missile — it lasts until you get hit", W/2, H-62);
  }
}


function angNorm(a){ while(a>Math.PI) a-=Math.PI*2; while(a<-Math.PI) a+=Math.PI*2; return a; }
function inShieldGap(b, dx, dy){
  const a=angNorm(Math.atan2(dy,dx)-b.ang);
  const g=b.gap;
  return Math.abs(a)<g || Math.abs(Math.abs(a)-Math.PI)<g;
}
function updateAliens(dt){
  const s=A.ship;
  for (const al of A.aliens){
    if (al.dead) continue;
    al.ph+=dt*(al.kind==="drone"||al.kind==="scout"?3.1:2.2);
    if (al.kind==="saucer"){ al.wx-=al.sp*dt; al.y=clamp(al.y0+Math.sin(al.ph)*20, A_TOP, A_BOT); }
    else if (al.kind==="drone"){ al.wx-=al.sp*dt; al.y=clamp(al.y0+Math.sin(al.ph)*al.amp, A_TOP, A_BOT); }
    else if (al.kind==="disc"){ al.wx-=al.sp*dt; al.y=clamp(al.y0+Math.sin(al.ph*.7)*14, A_TOP, A_BOT); }
    else if (al.kind==="scout"){ al.wx-=al.sp*dt; al.y=clamp(al.y0+Math.sin(al.ph*2.6)*al.amp*.55, A_TOP, A_BOT); }
    else {
      al.wx-=al.sp*dt;
      if (aX(al.wx)<W-20) al.y=lerp(al.y, s.y, dt*1.8);
    }
    al.flash=Math.max(0,(al.flash||0)-dt);
    const ax=aX(al.wx), ay=al.y;
    const hitR = al.kind==="disc"?44: al.kind==="saucer"?34: al.kind==="dive"?30: al.kind==="scout"?20:24;
    al.fire=(al.fire||1.2)-dt;
    if (al.fire<=0 && ax>s.x+90 && ax<W-20){
      al.fire = al.kind==="disc"?1.05: al.kind==="drone"?1.3: al.kind==="scout"?1.55: al.kind==="dive"?0.85: 1.85;
      if (al.kind==="disc"){
        for (const vy of [-110, 0, 110]) A.eshots.push({ x:ax-20, y:ay, vx:-230, vy, life:2.6, r:8 });
      } else {
        A.eshots.push({ x:ax-18, y:ay, vx: al.kind==="scout"?-390:-270, vy:(s.y-ay)*.5, life:2.5, r:7 });
      }
      try{ sfx.shot(); }catch(e){}
    }
    for (const sh of A.shots){
      const rr = sh.missile ? hitR+18 : hitR;
      if (Math.abs(sh.x-ax)<rr && Math.abs(sh.y-ay)<rr*.75){
        if (!sh.missile) sh.life=0;
        al.hp = (al.hp||1) - (sh.missile?3:1);
        al.flash=.16;
        aBurst(ax,ay,"#fff6c9",8,140);
        if (al.hp<=0){ aKillAlien(al, ax, ay, !!sh.missile); }
        else { sfx.bark(); if (!REDUCED) A.shake=Math.max(A.shake,4); }
        break;
      }
    }
    if (!al.dead && Math.abs(ax-s.x)<hitR+8 && Math.abs(ay-s.y)<22){
      aKillAlien(al, ax, ay, false);
      airHit("ufo bump!","plane");
    }
  }
  A.aliens=A.aliens.filter(al=>!al.dead && aX(al.wx)>-90);
}
function spawnBoss(){
  if (!A || A.boss) return;
  A.phase="boss";
  A.boss={
    x:W+180, y:310, hp:22, hpMax:22, ang:0, gap:.62,
    beamT:0, beaming:0, spawnT:2.6, state:"enter", flash:0, crack:0,
    mode:"idle", atkT:.8, homeX:678, chargeDir:-1, volley:0, stage:1, volT:0
  };
  aToast("MOTHERSHIP!","#b6f23a",W/2,140);
  try{ sfx.thunder(); }catch(e){}
}
function bossShoot(b,s){
  const broken=b.stage===2;
  const n=broken?1:2;
  const spd=broken?-150:-210;
  for (let i=0;i<n;i++){
    const spread=n===1?0:(i-(n-1)/2)*48;
    A.eshots.push({ x:b.x-70, y:b.y+spread*.12, vx:spd, vy:(s.y-b.y)*.22+spread, life:2.4, r:9 });
  }
  try{ sfx.shot(); }catch(e){}
}
function bossBreakDown(b){
  if (b.stage===2 || b.state==="crack") return;
  b.stage=2;
  b.mode="idle";
  b.atkT=1.5;
  b.beaming=0;
  b.gap=.88;
  b.chargeDir=1;
  aToast("BREAKING DOWN!","#ff8c2e",W/2,140);
  if (!REDUCED) A.shake=12;
  aBurst(b.x,b.y,"#ff8c2e",28,240);
  aBurst(b.x,b.y,"#8a8a8a",18,140);
  try{ sfx.thunder(); }catch(e){}
}
function updateBoss(dt){
  const b=A.boss; if (!b) return;
  const s=A.ship;
  const broken=b.stage===2;
  b.ang+=dt*(broken?.45:1.05);
  b.flash=Math.max(0,b.flash-dt);
  if (broken && Math.random()<dt*10){
    A.particles.push({ x:b.x+rand(-50,40), y:b.y+rand(-28,18), vx:rand(-24,16), vy:rand(-70,-12),
      life:rand(.5,1.1), color:Math.random()<.4?"#ff8c2e":"#7a7a7a", r:rand(3,8) });
  }
  if (b.state==="enter"){
    b.x=lerp(b.x, 678, dt*1.4);
    if (b.x<700){ b.state="fight"; b.mode="idle"; b.atkT=.8; b.homeX=678; }
    return;
  }
  if (b.state==="crack"){
    b.crack+=dt;
    b.y+=Math.sin(A.t*30)*2;
    if (b.crack>1.6){ A.running=false; openAirStory("end"); }
    return;
  }
  b.spawnT-=dt;
  if (b.spawnT<=0){
    b.spawnT=broken?rand(4.2,6):rand(3.2,4.8);
    const kind=Math.random()<.5?"drone":"scout";
    A.aliens.push({ wx:A.scroll+(b.x-A_X)+20, y:b.y+rand(-40,40), y0:b.y, kind, dead:false, ph:rand(0,6), amp:50, sp:kind==="drone"?80:110, fire:1.2 });
  }
  if (b.beaming>0){
    b.beaming-=dt;
    const inBeam = s.x>b.x-310 && Math.abs(s.y-b.y)<54;
    if (inBeam){
      s.x=clamp(s.x+(broken?120:180)*dt, A_XMIN, A_XMAX);
      s.y=lerp(s.y, b.y, dt*(broken?.7:1.1));
      if (Math.abs(s.x-b.x)<90 && s.inv<=0) airHit("tractor beam!","bump");
    }
  }
  b.atkT-=dt;
  if (b.mode==="idle"){
    const bob=broken?8:22;
    b.y=clamp(b.y+Math.sin(A.t*(broken?.6:1.1))*bob*dt, A_TOP+70, A_BOT-70);
    b.x=lerp(b.x, b.homeX, dt*(broken?.8:2));
    if (b.atkT<=0){
      const r=Math.random();
      if (broken){
        if (r<.7){ b.mode="shoot"; b.volley=1; b.atkT=.2; aToast("PLASMA!","#7cffc6",b.x-60,b.y-70); }
        else { b.mode="beam"; b.beaming=1.0; b.atkT=1.4; aToast("TRACTOR BEAM!","#b6f23a",b.x-80,b.y-70); }
      } else {
        if (r<.46){ b.mode="shoot"; b.volley=2; b.atkT=.18; aToast("PLASMA!","#7cffc6",b.x-60,b.y-70); }
        else if (r<.8){ b.mode="charge"; b.chargeDir=-1; b.atkT=1.7; aToast("LOOK OUT!","#ffcf3a",W/2,140); }
        else { b.mode="beam"; b.beaming=1.1; b.atkT=1.3; aToast("TRACTOR BEAM!","#b6f23a",b.x-80,b.y-70); }
      }
    }
  } else if (b.mode==="shoot"){
    b.y=lerp(b.y, s.y, dt*(broken?.7:1.2));
    if (b.atkT<=0){
      bossShoot(b,s);
      b.volley--;
      b.atkT = b.volley>0 ? .55 : (broken?1.8:1.35);
      if (b.volley<=0) b.mode="idle";
    }
  } else if (b.mode==="charge"){
    const spd=broken?180:340;
    b.x += b.chargeDir * spd * dt;
    b.y=lerp(b.y, s.y, dt*(broken?.9:1.6));
    if (b.chargeDir<0 && b.x<48){ b.chargeDir=1; }
    if (b.chargeDir>0 && b.x>b.homeX-8){ b.x=b.homeX; b.mode="idle"; b.atkT=broken?1.4:.9; }
    if (Math.abs(b.x-s.x)<74 && Math.abs(b.y-s.y)<44 && s.inv<=0) airHit("mothership rush!","plane");
  } else if (b.mode==="beam"){
    if (b.atkT<=0){ b.mode="idle"; b.atkT=broken?1.2:.9; }
  }
  for (const sh of A.shots){
    const dx=sh.x-b.x, dy=sh.y-b.y, d=Math.hypot(dx,dy);
    const ring=sh.missile?130:118, hull=sh.missile?74:62;
    if (d>ring || d<8) continue;
    if (d>hull && !inShieldGap(b,dx,dy)){
      sh.life=0;
      aBurst(sh.x,sh.y,"#7cffc6",6,90);
      continue;
    }
    if (d<=hull){
      sh.life=0;
      b.hp -= sh.missile?3:1; b.flash=.18;
      aBurst(b.x-30,b.y,"#fff6c9",10,160);
      sfx.bark();
      if (b.hp>0 && b.hp<=10) bossBreakDown(b);
      if (b.hp<=0){
        b.hp=0; b.state="crack"; b.crack=0; b.mode="idle";
        aBurst(b.x,b.y,"#b6f23a",36,280);
        aBurst(b.x,b.y,"#fff6c9",24,220);
        aGain(A_PTS.mothership,b.x,b.y,"RESCUE!","#c9f24d");
        try{ sfx.win(); }catch(e){}
      }
    }
  }
}
function drawAlien(al){
  const x=aX(al.wx), y=al.y;
  if (x<-80||x>W+80) return;
  const key=al.kind==="drone"?"drone": al.kind==="dive"?"diver": al.kind==="disc"?"disc": al.kind==="scout"?"scout":"saucer";
  const sz=al.kind==="drone"?[50,50]: al.kind==="dive"?[78,54]: al.kind==="disc"?[108,70]: al.kind==="scout"?[40,38]:[86,52];
  drawDrop(x, y+sz[1]*0.38, sz[0]*0.38, 8);
  ctx.save();
  if (al.flash>0){ ctx.globalAlpha=.55+al.flash*3; ctx.filter="brightness(1.8)"; }
  if (!drawSprC(key,x,y,sz[0],sz[1], al.kind==="dive"?Math.atan2(A.ship.y-y,-40)*.4:0)){
    ctx.fillStyle=al.kind==="drone"?"#7a4ab0": al.kind==="disc"?"#ff8c2e":"#8fd11f";
    ctx.beginPath(); ctx.ellipse(x,y,sz[0]/2,sz[1]/3,0,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();
  if ((al.hpMax||1)>1 && al.hp>0){
    const bw=28, bh=4;
    ctx.fillStyle="rgba(0,0,0,.45)"; ctx.beginPath(); ctx.roundRect(x-bw/2,y-sz[1]/2-10,bw,bh,2); ctx.fill();
    ctx.fillStyle="#c9f24d"; ctx.beginPath(); ctx.roundRect(x-bw/2,y-sz[1]/2-10,bw*(al.hp/al.hpMax),bh,2); ctx.fill();
  }
}

function drawBoss(){
  const b=A.boss; if (!b) return;
  if (b.beaming>0){
    const a=clamp(b.beaming,0,1);
    ctx.save();
    const g=ctx.createLinearGradient(b.x,b.y, b.x-320,b.y);
    g.addColorStop(0,"rgba(180,255,120,"+(.28*a)+")");
    g.addColorStop(1,"rgba(180,255,120,0)");
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(b.x-20,b.y-12);
    ctx.lineTo(b.x-300,b.y-58);
    ctx.lineTo(b.x-300,b.y+58);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.save();
  if (b.flash>0) ctx.globalAlpha=.65+b.flash;
  if (b.state==="crack") ctx.globalAlpha=Math.max(.3,1-b.crack*.5);
  if (b.stage===2 && b.state!=="crack"){
    ctx.translate(Math.sin(A.t*11)*2.2, Math.sin(A.t*7)*1.6);
    ctx.rotate(Math.sin(A.t*3)*.03);
  }
  if (!drawSprC("mothership", b.x, b.y, 248, 168, 0)){
    ctx.fillStyle="#6fd080"; ctx.beginPath(); ctx.ellipse(b.x,b.y,110,56,0,0,Math.PI*2); ctx.fill();
  }
  if (b.stage===2 && b.state!=="crack"){
    ctx.globalCompositeOperation="multiply";
    ctx.fillStyle="rgba(90,40,20,.28)";
    ctx.beginPath(); ctx.ellipse(b.x, b.y, 118, 72, 0, 0, Math.PI*2); ctx.fill();
    ctx.globalCompositeOperation="source-over";
  }
  ctx.restore();
  // rotating shield with two gaps
  ctx.save();
  ctx.translate(b.x,b.y); ctx.rotate(b.ang);
  ctx.strokeStyle=b.stage===2?"rgba(255,140,60,.85)":"rgba(120,255,190,.9)"; ctx.lineWidth=b.stage===2?5:8; ctx.lineCap="butt";
  ctx.shadowColor=b.stage===2?"#ff8c2e":"#7cffc6"; ctx.shadowBlur=12;
  ctx.beginPath(); ctx.arc(0,0,96, b.gap, Math.PI-b.gap); ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,96, Math.PI+b.gap, Math.PI*2-b.gap); ctx.stroke();
  ctx.restore();
  // hp
  const bw=220, bx=W/2-bw/2, by=64;
  ctx.fillStyle="rgba(6,18,10,.55)"; ctx.beginPath(); ctx.roundRect(bx-6,by-8,bw+12,18,9); ctx.fill();
  ctx.fillStyle="#3a1a20"; ctx.beginPath(); ctx.roundRect(bx,by-3,bw,8,4); ctx.fill();
  ctx.fillStyle="#c9f24d"; ctx.beginPath(); ctx.roundRect(bx,by-3,bw*(b.hp/b.hpMax),8,4); ctx.fill();
  ctx.textAlign="center"; ctx.font="700 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="#fff6c9"; ctx.fillText(b.state==="crack"?"POD OPEN!": b.stage===2?"BREAKING DOWN":"MOTHERSHIP", W/2, by-16);
}

const AIR_INTRO=[
  { img:"/art/story-1.jpg", kicker:"Saturday", line:"Nick and Giulia were just playing in the yard." },
  { img:"/art/story-2.jpg", kicker:"Uh-oh", line:"A UFO scooped them up in a sparkly beam!" },
  { img:"/art/story-3.jpg", kicker:"Bernard", line:"He grabbed his goggles. Nobody takes his cousins." }
];
const AIR_END=[
  { img:"/art/story-end-1.jpg", kicker:"Gotcha", line:"He cracked the pod. Nick and Giulia were free." },
  { img:"/art/story-end-2.jpg", kicker:"Home", line:"The three of them flew home under the big sky." },
  { img:"/art/story-end-3.jpg", kicker:"You saved them!", line:"Bernard brought his cousins home." }
];
let STORY=null;
function openAirStory(kind){
  STORY={ kind, i:0 };
  hideAll();
  const el=document.getElementById("airstory");
  el.classList.add("on");
  renderStory();
}
function renderStory(){
  const pack=STORY.kind==="end"?AIR_END:AIR_INTRO;
  const p=pack[STORY.i];
  const shot=document.getElementById("storyShot");
  shot.style.backgroundImage="url('"+p.img+"')";
  document.getElementById("storyKicker").textContent=p.kicker;
  document.getElementById("storyLine").textContent=p.line;
  const last=STORY.i===pack.length-1;
  document.getElementById("storyNext").textContent = last ? (STORY.kind==="end"?"You Saved Them!":"Take off") : "Next";
  const dots=document.getElementById("storyDots");
  dots.innerHTML=pack.map((_,i)=>"<i"+(i===STORY.i?" class='on'":"")+"></i>").join("");
}
function storyAdvance(){
  if (!STORY) return;
  const pack=STORY.kind==="end"?AIR_END:AIR_INTRO;
  if (STORY.i<pack.length-1){ STORY.i++; renderStory(); return; }
  if (STORY.kind==="intro") beginAirPlay();
  else finishAirWin();
}
function beginAirPlay(){
  STORY=null;
  hideAll();
  if (A){ A.running=true; A.started=false; }
  MODE="air"; setMark("air");
  if (!ac) beep(1,.01);
}
function finishAirWin(){
  STORY=null;
  const newBest=A && A.score>A.best; if (A && newBest){ A.best=A.score; saveABest(A.best); }
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost"); over.classList.add("won");
  document.getElementById("overShot").style.backgroundImage="url('/art/story-end-3.jpg')";
  document.getElementById("overTitle").textContent="You Saved Them!";
  document.getElementById("finalLine").textContent =
    "Nick and Giulia are home. Score "+(A?A.score:0)+": "+(A?A.balls:0)+" balls, "+
    (A?A.planes:0)+" UFOs"+(A&&A.cats?", "+A.cats+" cat balloons":"")+
    ". "+(newBest?"New best rescue.":"Best so far: "+(A?A.best:0)+".");
  hideAll(); over.classList.add("on");
}

// ================================================================
//  BERNARD GOES OFF ROAD!  —  white Jeep, Tita riding shotgun
// ================================================================
const J_GOAL = 10800;
const J_MAXV = 286;
const J_ACCEL = 210;
const J_BRAKE = 420;
const J_DRAG = 38;
const J_XMIN = 118, J_XMAX = 470;
const J_FUEL0 = 100;
let J = null, jbg = null;

function jLayout(){
  return {
    ramps: [
      {wx: 980,  h: 74, w: 250},
      {wx: 1280, h: 42, w: 150},
      {wx: 2140, h: 98, w: 290},
      {wx: 2520, h: 50, w: 170},
      {wx: 3460, h: 112,w: 310},
      {wx: 4380, h: 68, w: 220},
      {wx: 5220, h: 90, w: 270},
      {wx: 6320, h: 104,w: 300},
      {wx: 7180, h: 58, w: 190},
      {wx: 8280, h: 120,w: 330},
      {wx: 9380, h: 76, w: 230},
      {wx: 10140,h: 92, w: 260}
    ],
    crosses: [
      {wx: 540,  w: 236},
      {wx: 1680, w: 250},
      {wx: 2920, w: 244},
      {wx: 4180, w: 258},
      {wx: 5540, w: 240},
      {wx: 6820, w: 252},
      {wx: 7920, w: 246},
      {wx: 9140, w: 260},
      {wx: 10340,w: 236}
    ]
  };
}
function jGround(wx){
  let y = 438
    + Math.sin(wx*0.0026)*16
    + Math.sin(wx*0.0074+1.1)*10
    + Math.sin(wx*0.018)*5;
  if (J && J.ramps){
    for (const r of J.ramps){
      const t = (wx - r.wx) / (r.w * 0.5);
      if (t>-1 && t<1) y -= r.h * 0.5 * (1 + Math.cos(t * Math.PI));
    }
  }
  return y;
}
function jLaneY(lane, wx){
  return jGround(wx) - 62 + lane*128;
}
function jWorldX(){ return J.dist + J.jeep.x; }
function jSX(wx){ return wx - J.dist; }

function newJeep(best){
  const L=jLayout();
  return {
    t:0, pulse:0, running:true, started:false, over:false, won:false,
    score:0, best:best||0, balls:0, cans:0, bumps:0,
    dist:0, speed:0, fuel:J_FUEL0,
    jeep:{ x:210, lane:0.48, vy:0, tilt:0, inv:0, blink:0, flash:0 },
    air:0, airV:0,
    ramps: L.ramps,
    items:[], hazards:[],
    crosses: L.crosses.map(c=>({ wx:c.wx, w:c.w, seeded:false, warned:false })),
    cars:[],
    nextItem:280,
    particles:[], toasts:[], confetti:[], dust:[],
    shake:0, flash:0, flashCol:"224,58,47",
    yell:{ text:"", life:0, cool:0 },
    touchGas:false, touchBrake:false,
    winFx:0
  };
}
function jToast(text,color,x,y){
  J.toasts.push({text,color,x:x===undefined?W/2:x,y:y===undefined?220:y,life:1.15});
}
function jBurst(x,y,color,n,spd){
  spd=spd||180;
  for(let i=0;i<n;i++){
    const a=rand(0,6.28), s=rand(40,spd);
    J.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rand(.25,.65),color,r:rand(2,5)});
  }
}
function titaYell(msg, force){
  if (!J) return;
  if (!force && J.yell.cool>0) return;
  J.yell={ text:msg, life:1.7, cool: force?1.1:2.4 };
  try{ sfx.bark(); }catch(e){}
}
function saveJeepBest(v){ try{ localStorage.setItem("jeep_best",String(v)); }catch(e){} }
function loadJeepBest(){ try{ const v=+localStorage.getItem("jeep_best"); if(v&&J) J.best=v; }catch(e){} }

function jOnCross(wx){
  if (!J) return null;
  for (const c of J.crosses) if (wx>c.wx-12 && wx<c.wx+c.w+12) return c;
  return null;
}
function jSeedCars(c){
  const n=5+Math.floor(rand(0,2));
  for (let i=0;i<n;i++){
    const fromTop = i%2===0;
    const lane = (i+0.5)/n;
    J.cars.push({
      wx: c.wx + 28 + lane*(c.w-56),
      y: fromTop ? -70 - i*70 : H+70 + i*70,
      vy: (fromTop?1:-1)*rand(120,190),
      kind: i%2,
      hit:false,
      born: c.wx
    });
  }
}
function jSpawnAhead(){
  const R=J.dist+W+260;
  for (const c of J.crosses){
    if (!c.seeded && c.wx < R){
      c.seeded=true;
      jSeedCars(c);
    }
    const dx = c.wx - jWorldX();
    if (!c.warned && dx<240 && dx>20){
      c.warned=true;
      titaYell("Watch the cars!", true);
      jToast("INTERSECTION!","#ffd36a", W/2, 150);
    }
  }
  while (J.nextItem<R){
    const wx=J.nextItem;
    J.nextItem += rand(180,300);
    if (jOnCross(wx)) continue;
    const onRamp = (J.ramps||[]).some(r=>Math.abs(wx-r.wx)<r.w*0.45);
    const lane=rand(0.16,0.84);
    const roll=Math.random();
    if (roll<.40) J.items.push({wx, lane, kind: Math.random()<.2?"gold":"green", taken:false, bob:rand(0,6)});
    else if (roll<.66) J.items.push({wx, lane, kind:"fuel", taken:false, bob:rand(0,6)});
    else if (roll<.84 && !onRamp) J.hazards.push({wx, lane, type:"rock", hit:false});
    else if (!onRamp) J.hazards.push({wx, lane, type:"mud", hit:false, w:rand(78,130)});
  }
}

function jBump(kind){
  const jp=J.jeep;
  if (jp.inv>0) return;
  jp.inv=1.05; jp.flash=.28; jp.blink=0;
  J.bumps++;
  J.flash=.45; J.flashCol="255,120,80";
  if (!REDUCED) J.shake=12;
  J.speed *= kind==="car"?0.34:0.58;
  jp.x = Math.max(J_XMIN, jp.x - (kind==="car"?54:22));
  if (kind==="car"){
    titaYell("Watch the cars!", true);
    jToast("Watch it!","#ff9ec4", jp.x, jLaneY(jp.lane, jWorldX())-70);
    try{ sfx.yelp(); }catch(e){}
  } else if (kind==="rock"){
    titaYell("Watch it!", true);
    J.airV = Math.min(J.airV, -160);
    J.air = Math.max(J.air, 8);
    try{ sfx.squish(); }catch(e){}
  } else {
    titaYell("Slow down Bernard!", true);
    try{ sfx.splash(); }catch(e){}
  }
  jBurst(jp.x, jLaneY(jp.lane, jWorldX())-J.air, "#e8d2a0", 12, 160);
}

function jEnd(why){
  if (!J.running) return;
  J.running=false; J.over=true;
  const newBest=J.score>J.best && J.score>0;
  if (newBest){ J.best=J.score; saveJeepBest(J.best); }
  const won=why==="trail";
  J.won=won;
  if (won){
    try{ sfx.win(); }catch(e){}
    const cols=["#ffcf3a","#b6f23a","#ff8fc4","#6fd0ff","#fff6c9"];
    for(let i=0;i<110;i++)
      J.confetti.push({ x:rand(0,W), y:rand(-250,-10), vx:rand(-46,46), vy:rand(70,230),
        sz:rand(6,13), rot:rand(0,6.3), vr:rand(-7,7),
        col:cols[Math.floor(rand(0,cols.length))], life:rand(2.4,4.6) });
    J.winFx=1.4;
  } else {
    try{ sfx.over(); }catch(e){}
    titaYell("We need gas!", true);
  }
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost"); over.classList.add(won?"won":"lost");
  document.getElementById("overShot").style.backgroundImage="url('/art/card-jeep.jpg')";
  document.getElementById("overTitle").textContent = won ? "End of the trail!" : "Out of gas";
  document.getElementById("finalLine").textContent = won
    ? ("Bernard and Tita made it. "+J.balls+" balls, "+J.cans+" fuel cans, "+J.score+" points"
      +(J.bumps? ", and "+J.bumps+" close call"+(J.bumps===1?"":"s") : " — Tita barely yelled")
      +". "+(newBest?"New best run.":"Best so far: "+J.best+"."))
    : ("The Jeep coughed to a stop after "+Math.round(J.dist/J_GOAL*100)+"% of the trail. "
      +J.score+" points, "+J.balls+" balls. Tita packed snacks — next time pack more gas. "
      +(newBest?"Still a new best.":"Best so far: "+J.best+"."));
  over.classList.add("on");
}

function jGasHeld(){
  return keys.has("Space")||keys.has("KeyX")||(J&&J.touchGas);
}
function jBrakeHeld(){
  return keys.has("ShiftLeft")||keys.has("ShiftRight")||keys.has("KeyZ")||keys.has("KeyC")||(J&&J.touchBrake);
}

function updateJeep(dt){
  if (!J) return;
  pollGamepad();
  J.t+=dt; J.pulse+=dt*3.4;
  J.shake=Math.max(0,J.shake-dt*28); J.flash=Math.max(0,J.flash-dt*2.2);
  J.winFx=Math.max(0,J.winFx-dt);
  const jp=J.jeep;
  jp.inv=Math.max(0,jp.inv-dt); jp.flash=Math.max(0,jp.flash-dt); jp.blink+=dt*16;
  J.yell.life=Math.max(0,J.yell.life-dt); J.yell.cool=Math.max(0,J.yell.cool-dt);
  for (const p of J.particles){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=140*dt; p.life-=dt; }
  J.particles=J.particles.filter(p=>p.life>0);
  for (const s of J.toasts){ s.y-=28*dt; s.life-=dt; }
  J.toasts=J.toasts.filter(s=>s.life>0);
  for (const c of J.confetti){ c.x+=c.vx*dt; c.y+=c.vy*dt; c.vy+=52*dt; c.rot+=c.vr*dt; c.life-=dt; }
  J.confetti=J.confetti.filter(c=>c.life>0&&c.y<H+40);
  for (const d of J.dust){ d.x+=d.vx*dt; d.y+=d.vy*dt; d.life-=dt; d.r+=12*dt; }
  J.dust=J.dust.filter(d=>d.life>0);
  if (!J.running) return;

  if (!J.started){
    if (jGasHeld()) J.started=true;
    else {
      jp.x=210+Math.sin(J.t*1.6)*6;
      jp.tilt=Math.sin(J.t*1.6)*.04;
      jSpawnAhead();
      for (const c of J.cars){
        c.y += c.vy*dt;
        if (c.y>H+90 && c.vy>0){ c.y=-70; c.hit=false; }
        if (c.y<-90 && c.vy<0){ c.y=H+70; c.hit=false; }
      }
      return;
    }
  }

  // ---- steer: A/left = left on screen, D/right = right; W/up S/down = trail lane
  let mx=0, my=0;
  if (keys.has("ArrowLeft")||keys.has("KeyA")||STICK.x<-.28) mx-=1;
  if (keys.has("ArrowRight")||keys.has("KeyD")||STICK.x>.28) mx+=1;
  if (keys.has("ArrowUp")||keys.has("KeyW")||STICK.y<-.28) my-=1;
  if (keys.has("ArrowDown")||keys.has("KeyS")||STICK.y>.28) my+=1;
  const steerScale = 0.35 + 0.65*clamp(J.speed/J_MAXV,0,1);
  jp.x = clamp(jp.x + mx*240*steerScale*dt, J_XMIN, J_XMAX);
  jp.vy = lerp(jp.vy, my*1.15, 1-Math.pow(.04,dt));
  jp.lane = clamp(jp.lane + jp.vy*dt, 0.08, 0.92);

  const gas=jGasHeld(), brk=jBrakeHeld();
  if (brk) J.speed = Math.max(0, J.speed - J_BRAKE*dt);
  else if (gas) J.speed = Math.min(J_MAXV, J.speed + J_ACCEL*dt);
  else J.speed = Math.max(0, J.speed - J_DRAG*dt);

  const wx=jWorldX();
  const g0=jGround(wx), g1=jGround(wx+36);
  const slope=(g1-g0)/36;
  // uphill (y shrinking) slows you; downhill speeds you up
  if (slope < -0.16) J.speed = Math.max(0, J.speed + slope*110*dt);
  if (slope >  0.12 && J.speed>24) J.speed = Math.min(J_MAXV+28, J.speed + slope*70*dt);

  // catch air off a crest
  const rise = jGround(wx-40) - g0;
  if (J.air<=0 && J.speed>85 && rise>8){
    J.airV = -(120 + J.speed*0.95 + rise*5.5);
    J.air = 6;
    titaYell("Hold on!");
    jBurst(jp.x-20, jLaneY(jp.lane,wx)+18, "rgba(232,210,160,.9)", 10, 140);
  }
  const wasAir=J.air;
  if (J.air>0 || J.airV<0){
    J.airV += 880*dt;
    J.air -= J.airV * dt;
    if (J.air>170){ J.air=170; J.airV=Math.max(0,J.airV); }
    if (J.air<=0){
      if (wasAir>32){
        jBurst(jp.x, jLaneY(jp.lane,wx)+20, "rgba(210,180,120,.85)", 14, 150);
        if (!REDUCED) J.shake=Math.max(J.shake,8);
      }
      J.air=0; J.airV=0;
    }
  }
  jp.tilt = lerp(jp.tilt, clamp(slope*0.9 + (J.air>0?J.airV*0.0007:0) + mx*0.08, -0.48, 0.48), dt*8);

  J.dist += J.speed*dt;
  J.fuel -= (1.55 + J.speed*0.0064)*dt;
  if (J.fuel<=0){ J.fuel=0; jEnd("fuel"); return; }
  if (J.dist>=J_GOAL){ J.dist=J_GOAL; jEnd("trail"); return; }

  jSpawnAhead();

  const visY=jLaneY(jp.lane, wx) - J.air;
  const jhw=78, jhh=34;

  // mud drag
  let inMud=false;
  for (const h of J.hazards){
    const hx=jSX(h.wx);
    if (hx<-80||hx>W+80) continue;
    const hy=jLaneY(h.lane, h.wx);
    if (h.type==="mud"){
      const hw=h.w||90;
      if (Math.abs(hx-jp.x)<(hw+jhw)/2 && Math.abs(hy-visY)<48 && J.air<18){
        inMud=true;
        J.speed = Math.max(0, J.speed - 160*dt);
      }
    } else if (h.type==="rock" && !h.hit){
      if (Math.abs(hx-jp.x)<(52+jhw)/2 && Math.abs(hy-visY)<(30+jhh)/2 && J.air<22){
        h.hit=true;
        jBump("rock");
      }
    }
  }

  // cars (Frogger cross-traffic)
  let nearCar=false;
  for (const c of J.cars){
    c.y += c.vy*dt;
    if (c.y>H+90 && c.vy>0){ c.y=-70; c.hit=false; }
    if (c.y<-90 && c.vy<0){ c.y=H+70; c.hit=false; }
    const cx=jSX(c.wx);
    if (cx>-80 && cx<W+80 && Math.abs(c.y-visY)<160) nearCar=true;
    if (c.hit) continue;
    if (Math.abs(cx-jp.x)<(58+jhw)/2 && Math.abs(c.y-visY)<(28+jhh)/2 && J.air<36){
      c.hit=true;
      jBump("car");
    }
  }
  J.cars=J.cars.filter(c=> jSX(c.wx)<W+240);

  // pickups
  for (const it of J.items){
    if (it.taken) continue;
    const ix=jSX(it.wx), iy=jLaneY(it.lane, it.wx)+Math.sin(J.t*2.2+it.bob)*6;
    if (Math.abs(ix-jp.x)<(30+jhw)/2 && Math.abs(iy-visY)<(28+jhh)/2 + Math.min(J.air,22)){
      it.taken=true;
      if (it.kind==="fuel"){
        J.fuel=Math.min(100, J.fuel+32);
        J.cans++; J.score+=15;
        jToast("+FUEL","#b6f23a", ix, iy-28);
        try{ sfx.bank(1); }catch(e){}
      } else {
        const val=it.kind==="gold"?40:25;
        J.balls++; J.score+=val;
        jToast("+"+val, it.kind==="gold"?"#ffcf3a":"#b6f23a", ix, iy-28);
        try{ sfx.pick(it.kind); }catch(e){}
      }
      jBurst(ix, iy, it.kind==="fuel"?"#b6f23a":"#fff6c9", 10, 140);
    }
  }
  J.items=J.items.filter(it=>!it.taken && jSX(it.wx)<W+160);
  J.hazards=J.hazards.filter(h=>jSX(h.wx)<W+160);
  J.cars=J.cars.filter(c=> jSX(c.wx)<W+280 && jSX(c.wx)>-200);

  // dust
  if (J.air<=0 && J.speed>50 && Math.random()<dt*18){
    J.dust.push({ x:jp.x-60+rand(-8,8), y:visY+28+rand(-4,6), vx:rand(-80,-20), vy:rand(-18,10),
      life:rand(.25,.5), r:rand(4,9), col: inMud?"rgba(90,70,40,.45)":"rgba(210,180,120,.4)" });
  }

  // Tita looking out for him
  if (J.yell.life<=0){
    if (J.fuel<20) titaYell("We need gas!");
    else if (nearCar && J.speed>90) titaYell("Watch the cars!");
    else if (J.speed>250) titaYell("Slow down Bernard!");
    else if (J.speed<28 && J.t>4) titaYell("Go! Go!");
  }

  J.score = Math.max(J.score, Math.floor(J.dist/20) + J.balls*25 + J.cans*15);
}

function bakeJeepSky(){
  jbg=document.createElement("canvas"); jbg.width=W; jbg.height=H;
  const b=jbg.getContext("2d");
  const sky=b.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,"#6ec4f0"); sky.addColorStop(.48,"#c8e89a"); sky.addColorStop(1,"#7eb24a");
  b.fillStyle=sky; b.fillRect(0,0,W,H);
  if (sprReady("skyJeep")){
    const im=SPR.skyJeep;
    b.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight*0.52, 0, 0, W, H*0.55);
    const fade=b.createLinearGradient(0,H*0.44,0,H*0.62);
    fade.addColorStop(0,"rgba(200,232,154,0)");
    fade.addColorStop(1,"#8fc85a");
    b.fillStyle=fade; b.fillRect(0, H*0.44, W, H*0.22);
  }
  const grass=b.createLinearGradient(0,H*0.58,0,H);
  grass.addColorStop(0,"#8fc85a"); grass.addColorStop(1,"#3f7a32");
  b.fillStyle=grass; b.fillRect(0, H*0.58, W, H*0.42);
}

function drawJeepTrail(){
  // far palmetto scrub
  for(let i=0;i<8;i++){
    const x=((i*190 - J.dist*.22)%(W+190)+W+190)%(W+190)-70;
    const y=292+Math.sin(i*1.4)*16;
    if (!drawSprC("jscrub", x, y, 150, 92, 0)){
      ctx.fillStyle="rgba(46,92,48,.5)";
      ctx.beginPath(); ctx.ellipse(x,y,28,46,0,0,Math.PI*2); ctx.fill();
    }
  }
  // near palmettos along the ribbon
  for(let i=0;i<10;i++){
    const x=((i*240+80 - J.dist*.92)%(W+240)+W+240)%(W+240)-40;
    const y=jGround(J.dist+x) - 118;
    if (!drawSprC("jpalm", x, y, 78, 150, 0)){
      ctx.fillStyle="#2e6a34";
      ctx.beginPath(); ctx.ellipse(x,y,18,50,0,0,Math.PI*2); ctx.fill();
    }
  }

  const th=188, sl=6;
  if (sprReady("jtrail")){
    const im=SPR.jtrail;
    for (let x=0; x<=W; x+=sl){
      const wx=J.dist+x;
      if (jOnCross(wx)) continue;
      const y=jGround(wx);
      const sx=((wx % im.naturalWidth)+im.naturalWidth)%im.naturalWidth;
      const sw=Math.min(sl+1, im.naturalWidth-sx);
      ctx.drawImage(im, sx, 0, sw, im.naturalHeight, x, y-th*0.46, sl+2, th);
    }
  } else {
    ctx.beginPath();
    ctx.moveTo(0,H);
    for (let x=0;x<=W;x+=8) ctx.lineTo(x, jGround(J.dist+x)+92);
    ctx.lineTo(W,H); ctx.closePath();
    ctx.fillStyle="#c4964a"; ctx.fill();
  }

  for (const r of J.ramps){
    const x=jSX(r.wx);
    if (x<-160||x>W+160) continue;
    const y=jGround(r.wx)+18;
    drawSprC("jramp", x, y, r.w*1.15, r.h*1.35, 0);
  }

  for (const c of J.crosses){
    const x0=jSX(c.wx), w=c.w;
    if (x0+w<0||x0>W) continue;
    ctx.fillStyle="#3e4046";
    ctx.fillRect(x0, 0, w, H);
    ctx.fillStyle="#555860";
    ctx.fillRect(x0+10, 0, w-20, H);
    ctx.fillStyle="#2e3036";
    ctx.fillRect(x0, 0, 10, H); ctx.fillRect(x0+w-10, 0, 10, H);
    ctx.fillStyle="#e8c84a";
    ctx.fillRect(x0,0,6,H); ctx.fillRect(x0+w-6,0,6,H);
    ctx.strokeStyle="rgba(255,236,110,.9)"; ctx.lineWidth=5; ctx.setLineDash([22,18]);
    ctx.beginPath(); ctx.moveTo(x0+w/2, 0); ctx.lineTo(x0+w/2, H); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.fillRect(x0+16, jGround(c.wx)-78, w-32, 8);
    ctx.fillRect(x0+16, jGround(c.wx)+70, w-32, 8);
    drawSprC("jstop", x0+22, jGround(c.wx)-118, 36, 76, 0);
    drawSprC("jstop", x0+w-22, jGround(c.wx)+108, 36, 76, 0);
  }

  const fx=jSX(J_GOAL);
  if (fx>-40 && fx<W+40){
    ctx.fillStyle="#c9f24d";
    ctx.fillRect(fx-6, 80, 12, H-160);
    ctx.fillStyle="#3a1f08";
    ctx.fillRect(fx-70, 86, 140, 36);
    ctx.textAlign="center"; ctx.textBaseline="middle";
    chunky(ctx,"FINISH", fx, 104, 18, "#fff6c9", "#3a1f08", 700);
  }
}

function drawTitaBubble(x,y){
  if (!J.yell.life) return;
  const a=clamp(J.yell.life*1.6,0,1);
  const msg=J.yell.text;
  ctx.save();
  ctx.globalAlpha=a;
  ctx.font="700 15px Fredoka, system-ui, sans-serif";
  const tw=Math.max(90, ctx.measureText(msg).width+28);
  const bx=clamp(x+70, tw/2+8, W-tw/2-8), by=y-78;
  ctx.fillStyle="#fff6e8";
  ctx.beginPath(); ctx.roundRect(bx-tw/2, by-20, tw, 36, 14); ctx.fill();
  ctx.strokeStyle="#c46a8a"; ctx.lineWidth=2.5; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x+36, y-40); ctx.lineTo(bx-18, by+14); ctx.lineTo(bx-6, by+14);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle="#7a2a48"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(msg, bx, by-1);
  ctx.restore();
}

function drawJeep(){
  if (!jbg) bakeJeepSky();
  ctx.save();
  if (J.shake>.4){ const s=J.shake*.45; ctx.translate(rand(-s,s),rand(-s,s)); }
  if (jbg){
    ctx.drawImage(jbg, 0, 0, W, H);
  } else {
    ctx.fillStyle="#7ec8ef"; ctx.fillRect(0,0,W,H);
  }
  drawJeepTrail();

  for (const h of J.hazards){
    const hx=jSX(h.wx); if (hx<-90||hx>W+90) continue;
    const hy=jLaneY(h.lane, h.wx);
    if (h.type==="mud"){
      const hw=h.w||90;
      if (!drawSprC("mud", hx, hy+16, hw, 48, 0)){
        ctx.fillStyle="rgba(70,48,24,.55)";
        ctx.beginPath(); ctx.ellipse(hx,hy+18,hw/2,18,0,0,Math.PI*2); ctx.fill();
      }
    } else {
      ctx.globalAlpha=h.hit?0.45:1;
      if (!drawSprC("jrock", hx, hy, 54, 46, 0)){
        ctx.fillStyle="#6a5a4a";
        ctx.beginPath(); ctx.ellipse(hx,hy,22,16,0,0,Math.PI*2); ctx.fill();
      }
      ctx.globalAlpha=1;
    }
  }
  for (const it of J.items){
    const ix=jSX(it.wx); if (ix<-50||ix>W+50) continue;
    const iy=jLaneY(it.lane, it.wx)+Math.sin(J.t*2.2+it.bob)*6;
    if (it.kind==="fuel"){
      if (!drawSprC("jfuel", ix, iy, 36, 52, Math.sin(J.t*2+it.bob)*.08)){
        ctx.fillStyle="#c9f24d"; ctx.fillRect(ix-10,iy-16,20,32);
        ctx.fillStyle="#3a1f08"; ctx.font="700 11px Fredoka, system-ui, sans-serif";
        ctx.textAlign="center"; ctx.fillText("GAS", ix, iy+24);
      }
    } else {
      const k=KINDS[it.kind]||KINDS.green;
      ctx.fillStyle="rgba(255,255,255,.28)"; ctx.beginPath(); ctx.arc(ix,iy,16,0,Math.PI*2); ctx.fill();
      orb(ctx,ix,iy,11,k.light,k.dark);
    }
  }
  for (const c of J.cars){
    const cx=jSX(c.wx); if (cx<-80||cx>W+80) continue;
    const key=c.kind? "traffic2":"traffic";
    ctx.globalAlpha=c.hit?0.5:1;
    drawDrop(cx, c.y+22, 42, 9);
    if (!drawSprC(key, cx, c.y, 118, 64, 0)){
      ctx.fillStyle=c.kind?"#d94a3a":"#3a6ad9";
      ctx.beginPath(); ctx.roundRect(cx-36,c.y-16,72,32,8); ctx.fill();
    }
    ctx.globalAlpha=1;
  }

  const jp=J.jeep;
  const wx=jWorldX();
  const visY=jLaneY(jp.lane, wx) - J.air;
  // shadow
  ctx.fillStyle="rgba(40,24,8,"+(J.air>0?0.18:0.32)+")";
  ctx.beginPath(); ctx.ellipse(jp.x-6, jLaneY(jp.lane,wx)+32, 70+J.air*0.15, 12+J.air*0.04, 0,0,Math.PI*2); ctx.fill();
  const blinkOff = jp.inv>0 && Math.floor(jp.blink)%2===1;
  if (!blinkOff){
    ctx.save();
    if (jp.flash>0){ ctx.globalAlpha=0.7+jp.flash; }
    if (!drawSprC("jeep", jp.x, visY, 220, 124, jp.tilt)){
      ctx.fillStyle="#f4f1ea";
      ctx.beginPath(); ctx.roundRect(jp.x-90, visY-36, 180, 72, 16); ctx.fill();
    }
    ctx.restore();
  }
  if (jp.flash>0){
    ctx.save(); ctx.globalAlpha=jp.flash*1.8; ctx.globalCompositeOperation="lighter";
    ctx.fillStyle="#ffffff"; ctx.beginPath(); ctx.ellipse(jp.x, visY, 100, 40, jp.tilt, 0, Math.PI*2); ctx.fill();
    ctx.restore();
  }

  for (const d of J.dust){
    ctx.globalAlpha=clamp(d.life*1.8,0,1);
    ctx.fillStyle=d.col; ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  for (const p of J.particles){
    ctx.globalAlpha=clamp(p.life*1.7,0,1);
    ctx.fillStyle=p.color; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  for (const c of J.confetti){
    ctx.globalAlpha=clamp(c.life,0,1);
    ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.rot);
    ctx.fillStyle=c.col; ctx.fillRect(-c.sz/2,-c.sz/3,c.sz,c.sz*.66);
    ctx.restore();
  }
  ctx.globalAlpha=1;

  drawTitaBubble(jp.x, visY);

  ctx.textAlign="center"; ctx.textBaseline="middle";
  for (const t of J.toasts){
    ctx.globalAlpha=clamp(t.life*1.5,0,1);
    chunky(ctx,t.text,t.x,t.y,17,t.color,"#231206",700);
  }
  ctx.globalAlpha=1;
  if (!POSTER) drawJeepHUD();
  ctx.restore();
  drawGlass();
  if (J.flash>0){ ctx.fillStyle="rgba("+J.flashCol+","+(J.flash*.28)+")"; ctx.fillRect(0,0,W,H); }
}

function drawJeepHUD(){
  goldPanel(ctx,16,14,178,52,13);
  ctx.textAlign="left"; ctx.textBaseline="middle";
  chunky(ctx,String(J.score),30,38,26,"#fff6c9","#4a1f08",700);
  ctx.textAlign="right";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.5)"; ctx.fillText("BEST "+J.best,182,30);

  const gw=300,gx=W/2-gw/2,gy=26,gf=clamp(J.dist/J_GOAL,0,1);
  ctx.fillStyle="rgba(20,28,12,.55)";
  ctx.beginPath(); ctx.roundRect(gx-6,gy-7,gw+12,22,11); ctx.fill();
  ctx.fillStyle="rgba(0,0,0,.35)";
  ctx.beginPath(); ctx.roundRect(gx,gy,gw,9,5); ctx.fill();
  const gg=ctx.createLinearGradient(0,gy,0,gy+9);
  gg.addColorStop(0,"#e2c36a"); gg.addColorStop(1,"#b07a22");
  ctx.fillStyle=gg;
  ctx.beginPath(); ctx.roundRect(gx,gy,Math.max(5,gw*gf),9,5); ctx.fill();
  ctx.textAlign="center"; ctx.font="600 10px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="rgba(255,255,255,.78)";
  ctx.fillText(Math.round(gf*100)+"%  ·  "+J.balls+" balls  ·  trail", W/2, gy+26);

  // fuel
  goldPanel(ctx,W-236,14,220,52,13);
  ctx.textAlign="left";
  ctx.font="700 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="#ffe9b0"; ctx.fillText("FUEL", W-220, 32);
  const fw=168, fx=W-220, fy=40, ff=clamp(J.fuel/100,0,1);
  ctx.fillStyle="#1a1008"; ctx.beginPath(); ctx.roundRect(fx,fy,fw,10,5); ctx.fill();
  const fg=ctx.createLinearGradient(fx,0,fx+fw,0);
  fg.addColorStop(0, ff<.25?"#ff6a5e":"#c9f24d");
  fg.addColorStop(1, ff<.25?"#c4211a":"#6ba712");
  ctx.fillStyle=fg;
  ctx.beginPath(); ctx.roundRect(fx,fy,Math.max(4,fw*ff),10,5); ctx.fill();

  // speed pips
  const sp=clamp(J.speed/J_MAXV,0,1);
  ctx.fillStyle="rgba(20,28,12,.5)";
  ctx.beginPath(); ctx.roundRect(W-118,H-46,102,26,13); ctx.fill();
  for(let i=0;i<6;i++){
    ctx.fillStyle = sp*6>i ? (i>=5?"#ff6a5e":"#b6f23a") : "rgba(255,255,255,.2)";
    ctx.beginPath(); ctx.arc(W-104+i*16,H-33,5,0,Math.PI*2); ctx.fill();
  }

  if (!J.started){
    const pl=(Math.sin(J.pulse*2.2)+1)/2;
    ctx.globalAlpha=.6+pl*.4;
    chunky(ctx,"HOLD GAS",W/2,H-92,26,"#fff6c9","#3a1f08",700);
    ctx.globalAlpha=1;
    ctx.font="600 13px Fredoka, system-ui, sans-serif";
    ctx.fillStyle="rgba(255,255,255,.88)";
    ctx.textAlign="center";
    ctx.fillText("d-pad steers  ·  B gas  ·  A brake  ·  watch the cars", W/2, H-62);
  }
}

function openJeep(){
  hideAll();
  const el=document.getElementById("jeepmenu");
  if (el) el.classList.add("on");
  setMark("jeep");
  MODE="jeep";
  if (!J){ J=newJeep(0); loadJeepBest(); }
  J.running=false; drawJeep();
}
function startJeep(){
  const best=J?J.best:0;
  J=newJeep(best);
  MODE="jeep"; setMark("jeep");
  hideAll();
  jSpawnAhead();
  if (!jbg) bakeJeepSky();
  if (!ac) beep(1,.01);
  syncHud();
}

// ================================================================
//  LANE HOPPERS WITH BERNARD  —  Nick or Giulia, Bernard the ferry
//  Glossy 3/4 isometric endless hopper. Companion, never a rival.
// ================================================================
const H_COLS = 9;
const H_PLAY0 = 1, H_PLAY1 = 7;
const H_TW = 100, H_TH = 76, H_LIP = 0, H_SKEW = 0;
const H_ORIGIN = 548;
const H_FERRY_CD = 6;
const H_HOP_DUR = 0.18;
const H_BIKE_HOPS = 8;
const H_CAR_PAL = [
  {body:"#e44545", dark:"#9a1c1c", win:"#d7f1ff", chrome:"#e8e4dc"},
  {body:"#f0c12e", dark:"#b07a10", win:"#fff4c8", chrome:"#efeae0"},
  {body:"#3ea0e8", dark:"#1a5f9c", win:"#e7f5ff", chrome:"#e8e4dc"},
  {body:"#4ecf86", dark:"#1b7a46", win:"#e4ffef", chrome:"#e8e4dc"},
  {body:"#f2783a", dark:"#a03c12", win:"#ffe8d4", chrome:"#efeae0"},
  {body:"#c9cdd4", dark:"#6a7078", win:"#eef6ff", chrome:"#ffffff"}
];
const H_CAR_KINDS = ["sedan","suv","pickup"];

// ------------------------------------------------------------
//  Drop-in image overrides for Lane Hoppers environment sprites.
//  Paste a base64 PNG as a data URI to replace a generated sprite:
//      tree_0: "data:image/png;base64,iVBOR..."
//  Leave a key as null to use the high-res baked sprite instead.
//  Everything stays in this one file — no extra network requests.
// ------------------------------------------------------------
const SPRITE_OVERRIDES = {
  grass_0:null, grass_1:null, grass_2:null,
  yard_0:null, yard_1:null,
  road_0:null, road_1:null,
  water_0:null, water_1:null, water_2:null, water_3:null,
  tree_0:null, tree_1:null, tree_2:null,
  car_sedan_0:null, car_sedan_1:null, car_sedan_2:null, car_sedan_3:null, car_sedan_4:null, car_sedan_5:null,
  car_suv_0:null, car_suv_1:null, car_suv_2:null, car_suv_3:null, car_suv_4:null, car_suv_5:null,
  car_pickup_0:null, car_pickup_1:null, car_pickup_2:null, car_pickup_3:null, car_pickup_4:null, car_pickup_5:null,
  toy_pad:null, toy_ring:null, toy_duck:null,
  sprinkler:null, spray_0:null, spray_1:null, spray_2:null,
  ball:null, bone:null
};

let LH = null;
let H_CHAR = "giulia";
let H_LAST_CHAR = "";

function hMulberry(s){
  return function(){
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function newHop(best){
  const seed = (Math.random()*1e9)|0;
  return {
    t:0, pulse:0, running:true, started:false,
    score:0, rowScore:0, best:best||0, bonus:0,
    rng: hMulberry(seed),
    lanes: [],
    seq: [],
    player:{ c:4, r:2, face:1, hop:null, ride:null, squash:0, bob:0 },
    dog:{ c:4, r:0, face:1, hop:null, squash:0, glow:0 },
    path: [{c:4,r:2}],
    cars: [], floats: [], pickups: [], bike:0,
    particles: [], toasts: [], ripples: [],
    camC:4, camR:1.15,
    ferry:null, sinceFerry: H_FERRY_CD,
    booping:0, shake:0, flash:0, flashCol:"80,180,255",
    prevKey:{up:true,down:true,left:true,right:true,ferry:true}, stickHeld:true, nextGen:18
  };
}
function saveHopBest(v){ try{ const o=+localStorage.getItem("hop_best")||0; if(v>o) ARCADE_FLASH.hop=true; localStorage.setItem("hop_best",String(v)); }catch(e){} }
function loadHopBest(){ try{ const v=+localStorage.getItem("hop_best"); if(v&&LH) LH.best=v; }catch(e){} }

function hToast(text,color){
  LH.toasts.push({text,color:color||"#fff6c9",x:W/2,y:210,life:1.15});
}
function hPuff(x,y,col,n){
  for(let i=0;i<n;i++){
    const a=rand(0,6.28), s=rand(40,140);
    LH.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,life:rand(.25,.55),color:col,r:rand(2,5)});
  }
}

function hLane(row){
  row = Math.round(+row||0);
  if (row<0) return {type:"grass", row:-1};
  while (LH.lanes.length <= row) hBuildLane(LH.lanes.length);
  return LH.lanes[row] || {type:"grass", row};
}

function hBuildLane(row){
  const rnd = LH.rng;
  let type = "grass";
  const prev = (row>0 && LH.lanes[row-1]) ? LH.lanes[row-1].type : "grass";
  let lastW = -99, lastS = -99, lastY = -99, lastT = -99;
  for (let i=0;i<row;i++){
    const t = LH.lanes[i] && LH.lanes[i].type;
    if (t==="water") lastW=i;
    if (t==="street") lastS=i;
    if (t==="yard") lastY=i;
    if (t==="tracks") lastT=i;
  }
  if (row <= 3) type = "grass";
  else if (row === 5) type = "water";
  else if (row === 8) type = "street";
  else if (row === 14) type = "tracks";
  else if (prev==="water" || prev==="yard" || prev==="tracks") type = "grass";
  else if (prev==="street") type = (rnd()<0.38 ? "street" : "grass");
  else if (row-lastW >= 6) type = "water";
  else if (row-lastT >= 9 && row-lastW>2 && row-lastS>1) type = "tracks";
  else if (row-lastS >= 5) type = "street";
  else {
    const roll = rnd();
    if (roll<0.24) type="street";
    else if (roll<0.44) type="water";
    else if (roll<0.56 && row-lastY>4) type="yard";
    else if (roll<0.64 && row-lastT>8) type="tracks";
    else type="grass";
  }
  const lane = { type, row, dir: rnd()<0.5 ? -1 : 1, phase: rnd()*6.28, trees:[] };
  if (type==="grass" || type==="yard"){
    if (rnd()<0.55) lane.trees.push(0);
    if (rnd()<0.55) lane.trees.push(H_COLS-1);
  }
  if (type==="yard"){
    lane.sprinklers = [];
    const n = 1 + (rnd()<0.5?1:0);
    const used={};
    for(let i=0;i<n;i++){
      const c = H_PLAY0 + 1 + ((rnd()* (H_PLAY1-H_PLAY0-1))|0);
      if (used[c] || c===4) continue;
      used[c]=1;
      lane.sprinklers.push({c, phase: rnd()*4, period: 2.6 + rnd()*1.0});
    }
  }
  if (type==="tracks"){
    lane.clock = rnd()*4;
    lane.period = 11 + rnd()*3;
    lane.warn = false;
    lane.trainOn = false;
    lane.trainCol = -8;
    lane.trainW = 5.4;
  }
  LH.lanes[row] = lane;
  if (type==="street") hSpawnCars(lane);
  if (type==="water") hSpawnFloats(lane);
  if ((type==="grass"||type==="yard") && row>3 && rnd()<0.34) hSpawnPickup(row);
  return lane;
}
function hSpawnCars(lane){
  const dist = Math.max(0, lane.row-4);
  const speed = Math.min(2.3, 1.05 + dist*0.035 + LH.rng()*0.25);
  const gap = Math.max(3.6, 5.6 - dist*0.03);
  let col = LH.rng()*gap;
  const dir = lane.dir;
  const row = lane.row|0;
  let palI = (LH.rng()*H_CAR_PAL.length)|0;
  const palStep = 1 + ((LH.rng()*(H_CAR_PAL.length-1))|0);
  while (col < H_COLS+4){
    palI = (palI + palStep) % H_CAR_PAL.length;
    LH.cars.push({
      row, col: dir>0 ? col-2 : H_COLS+2-col,
      dir, speed, w: 1.25,
      pal: H_CAR_PAL[palI],
      palI,
      kind: H_CAR_KINDS[(LH.rng()*H_CAR_KINDS.length)|0],
      w: 1.55
    });
    col += gap + LH.rng()*1.15;
  }
}
function hSpawnFloats(lane){
  const dir = lane.dir;
  const speed = 0.55 + LH.rng()*0.18;
  const kinds = ["pad","ring","duck"];
  const slots = [1.6, 4.0, 6.4];
  for (let i=0;i<slots.length;i++){
    LH.floats.push({
      row: lane.row|0,
      col: slots[i] + (LH.rng()-0.5)*0.25,
      dir, speed,
      kind: kinds[i%kinds.length],
      bob: LH.rng()*6.28
    });
  }
}
function hSpawnPickup(row){
  const c = H_PLAY0 + ((LH.rng()*(H_PLAY1-H_PLAY0+1))|0);
  const roll = LH.rng();
  const kind = (row>6 && roll<0.14) ? "bike" : roll<0.6 ? "ball" : "bone";
  LH.pickups.push({row, c, kind, taken:false, bob:LH.rng()*4});
}

function hIso(c, r){
  return {
    x: W/2 + (c - LH.camC) * H_TW,
    y: H_ORIGIN - (r - LH.camR) * H_TH
  };
}
function hDepth(c,r){ return r*20 + c; }

function hSprayOn(sp, t){
  const u = (t + sp.phase) % sp.period;
  return u < sp.period * 0.42;
}
function hCarHits(c, r, margin){
  r = Math.round(r);
  const m = margin===undefined ? 0.18 : margin;
  for (const car of LH.cars){
    if ((car.row|0)!==r) continue;
    if (hLane(car.row).type!=="street") continue;
    if (Math.abs(car.col - c) < car.w*0.5 + m) return car;
  }
  return null;
}
function hTrainHits(c, r){
  r = Math.round(r);
  const lane = hLane(r);
  if (lane.type!=="tracks" || !lane.trainOn) return null;
  if (Math.abs((lane.trainCol||0) - c) < (lane.trainW||5)*0.48 + 0.35) return lane;
  return null;
}
function hPadAt(c, r, slop){
  slop = slop==null ? 0.55 : slop;
  let best=null, bd=9;
  for (const f of LH.floats){
    if (f.row!==r) continue;
    const d=Math.abs(f.col - c);
    if (d<slop && d<bd){ bd=d; best=f; }
  }
  return best;
}
function hCanStand(c, r){
  if (c < H_PLAY0-0.2 || c > H_PLAY1+0.2) return false;
  if (r < 0) return false;
  const lane = hLane(r);
  if (lane.type==="street") return !hCarHits(c,r,0.02);   // landing: only a real overlap counts
  if (lane.type==="tracks") return !hTrainHits(c,r);
  if (lane.type==="water") return !!hPadAt(c,r,0.62);
  if (lane.type==="yard"){
    for (const sp of (lane.sprinklers||[])){
      if (sp.c===Math.round(c) && hSprayOn(sp, LH.t)) return false;
    }
  }
  return true;
}

function hTryHop(dc, dr){
  if (!LH || !LH.running || LH.booping>0 || LH.ferry) return;
  const p=LH.player;
  if (p.hop) return;
  let nc = (p.ride ? p.ride.col : p.c) + dc;
  let nr = p.r + dr;
  if (dr===0) nc = Math.round(nc);
  if (nr < 0) return;
  if (nc < H_PLAY0) nc = H_PLAY0;
  if (nc > H_PLAY1) nc = H_PLAY1;
  const lane = hLane(nr);
  if (lane.type==="water"){
    const pad = hPadAt(nc, nr, 0.72);
    if (pad) nc = pad.col;
  } else nc = Math.round(nc);
  LH.started = true;
  p.hop = { fc:p.c, fr:p.r, tc:nc, tr:nr, t:0 };
  p.face = dc===0 ? p.face : (dc>0?1:-1);
  p.squash = 1;
  const from = hIso(p.c, p.r);
  hPuff(from.x, from.y+8, "rgba(255,255,255,.7)", 6);
  sfx.flap();
}

function hLand(){
  const p=LH.player;
  const hop=p.hop; if (!hop) return;
  p.c = hop.tc; p.r = hop.tr; p.hop=null; p.squash=1;
  p.ride = null;
  if (LH.bike>0){ LH.bike--; if (!LH.bike) hToast("BIKE'S DONE","#cfe9ff"); }
  const lane = hLane(p.r);
  if (lane.type==="water"){
    const pad = hPadAt(p.c, p.r, 0.75);
    if (pad){ p.ride=pad; p.c=pad.col; }
  }
  if (!hCanStand(p.c, p.r)){
    hBoop(lane.type==="water" ? "Splash!" : lane.type==="street" ? "Watch the cars!" : lane.type==="tracks" ? "Train!" : "Sprinkler!");
    return;
  }
  LH.path.push({c:Math.round(p.c), r:p.r});
  if (LH.path.length>24) LH.path.shift();
  const rows = Math.max(0, p.r - 2);
  if (rows > LH.rowScore){
    const add = rows - LH.rowScore;
    LH.rowScore = rows;
    LH.sinceFerry += add;
  }
  for (const pk of LH.pickups){
    if (pk.taken) continue;
    if (pk.row===p.r && Math.abs(pk.c - p.c)<0.55){
      pk.taken=true;
      if (pk.kind==="bike"){
        LH.bike = H_BIKE_HOPS;
        const pos=hIso(pk.c, pk.row);
        hPuff(pos.x, pos.y-20, "#9be5ff", 14);
        hToast("BIKE! HOPS ARE FASTER", "#9be5ff");
        sfx.carGo();
        continue;
      }
      const pts = pk.kind==="ball"?25:10;
      LH.bonus += pts;
      const pos=hIso(pk.c, pk.row);
      hPuff(pos.x, pos.y-20, pk.kind==="ball"?"#b6f23a":"#ffe29a", 12);
      hToast("+"+pts, pk.kind==="ball"?"#b6f23a":"#ffe29a");
      sfx.pick(pk.kind==="ball"?"gold":"green");
    }
  }
  LH.score = LH.rowScore + LH.bonus;
  if (LH.score > LH.best){ LH.best=LH.score; saveHopBest(LH.best); }
  hNudgeDog();
  const land = hIso(p.c, p.r);
  hPuff(land.x, land.y+6, "rgba(255,255,255,.55)", 5);
}

function hNudgeDog(){
  const d=LH.dog;
  if (d.hop || LH.ferry) return;
  const target = LH.path[Math.max(0, LH.path.length-2)];
  if (!target) return;
  if (target.r===d.r && Math.abs(target.c-d.c)<0.2) return;
  d.hop = { fc:d.c, fr:d.r, tc:target.c, tr:target.r, t:0 };
  d.face = target.c>=d.c ? 1 : -1;
  d.squash = 1;
}

function hFerryReady(){
  if (!LH || LH.ferry || LH.booping>0) return false;
  if (LH.sinceFerry < H_FERRY_CD) return false;
  const r = LH.player.r;
  const here = hLane(r).type==="water";
  const next = hLane(r+1).type==="water";
  return here || next;
}
function hFerry(){
  if (!LH || !LH.running || LH.booping>0) return;
  if (!hFerryReady()){
    if (LH.sinceFerry < H_FERRY_CD) hToast("Bernard's resting — "+(H_FERRY_CD-LH.sinceFerry)+" more", "#c9e7ff");
    else hToast("Need a creek for a ride", "#c9e7ff");
    return;
  }
  const p=LH.player;
  let start = p.r;
  if (hLane(start).type!=="water") start = p.r+1;
  let end = start;
  while (hLane(end+1).type==="water") end++;
  const bank = end+1;
  const col = clamp(Math.round(p.c), H_PLAY0, H_PLAY1);
  p.hop=null; p.ride=null;
  LH.dog.hop=null;
  LH.ferry = { t:0, dur:0.82, fromR:p.r, toR:bank, c:col, fromC:p.c, dogFromR:LH.dog.r, dogFromC:LH.dog.c };
  LH.sinceFerry = 0;
  sfx.splash();
  hToast("Hop on, Bernard!", "#b6f23a");
}

function hBoop(why){
  if (LH.booping>0) return;
  LH.booping = 0.7;
  LH.flash=1; LH.shake=12; LH.flashCol="120,200,255";
  sfx.squish();
  hToast(why||"Boop!", "#9ee7ff");
  const pos=hIso(LH.player.c, LH.player.r);
  hPuff(pos.x, pos.y, "rgba(180,230,255,.9)", 18);
}

function hAfterBoop(){
  const best=LH.best, char=H_CHAR;
  LH=newHop(best);
  H_CHAR=char;
  LH.running=true;
  LH.started=true;
  hLane(16);
}

function hInputEdges(){
  const now = {
    up: keys.has("ArrowUp")||keys.has("KeyW"),
    down: keys.has("ArrowDown")||keys.has("KeyS"),
    left: keys.has("ArrowLeft")||keys.has("KeyA"),
    right: keys.has("ArrowRight")||keys.has("KeyD"),
    ferry: keys.has("Space")||keys.has("KeyX")||keys.has("KeyZ")
  };
  const prev = LH.prevKey;
  if (now.up && !prev.up) hTryHop(0,1);
  if (now.down && !prev.down) hTryHop(0,-1);
  if (now.left && !prev.left) hTryHop(-1,0);
  if (now.right && !prev.right) hTryHop(1,0);
  if (now.ferry && !prev.ferry) hFerry();
  LH.prevKey = now;

  const sx=STICK.x, sy=STICK.y, mag=Math.hypot(sx,sy);
  if (mag>0.55){
    if (!LH.stickHeld){
      LH.stickHeld=true;
      if (Math.abs(sy)>=Math.abs(sx)) hTryHop(0, sy<0?1:-1);
      else hTryHop(sx<0?-1:1, 0);
    }
  } else LH.stickHeld=false;
}

function hCanvasTap(p){
  if (!LH || !LH.running) return;
  if (LH.booping>0) return;
  if (!LH.started){ hTryHop(0,1); return; }
  const dpos = hIso(LH.dog.c, LH.dog.r);
  if (Math.hypot(p.x-dpos.x, p.y-(dpos.y-36)) < 56){ hFerry(); return; }
  const pos = hIso(LH.player.c, LH.player.r);
  const dx=p.x-pos.x, dy=p.y-pos.y;
  if (Math.abs(dy)>=Math.abs(dx)) hTryHop(0, dy<0?1:-1);
  else hTryHop(dx<0?-1:1, 0);
}

function hAnim(ent, dt, dur){
  if (!ent.hop) return false;
  ent.hop.t += dt / (dur||H_HOP_DUR);
  const u = Math.min(1, ent.hop.t);
  const s = u*u*(3-2*u);
  ent.c = ent.hop.fc + (ent.hop.tc-ent.hop.fc)*s;
  ent.r = ent.hop.fr + (ent.hop.tr-ent.hop.fr)*s;
  return ent.hop.t>=1;
}

function updateHop(dt){
  if (!LH) return;
  pollGamepad();
  LH.t+=dt; LH.pulse+=dt*3.2;
  LH.shake=Math.max(0,LH.shake-dt*28);
  LH.flash=Math.max(0,LH.flash-dt*2.4);
  LH.player.squash=Math.max(0,LH.player.squash-dt*5);
  LH.dog.squash=Math.max(0,LH.dog.squash-dt*5);
  LH.dog.glow = lerp(LH.dog.glow, hFerryReady()?1:0, dt*6);
  for (const p of LH.particles){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=180*dt; p.life-=dt; }
  LH.particles=LH.particles.filter(p=>p.life>0);
  for (const s of LH.toasts){ s.y-=28*dt; s.life-=dt; }
  LH.toasts=LH.toasts.filter(s=>s.life>0);
  for (const r of LH.ripples){ r.life-=dt; r.r+=28*dt; }
  LH.ripples=LH.ripples.filter(r=>r.life>0);

  if (LH.booping>0){
    LH.booping-=dt;
    if (LH.booping<=0) hAfterBoop();
    return;
  }
  if (!LH.running) return;

  const dist = Math.max(0, LH.player.r-2);
  const spdMul = 1 + dist*0.018;

  for (const car of LH.cars){
    if (hLane(car.row).type!=="street") continue;
    car.col += car.dir * car.speed * spdMul * dt;
    if (car.dir>0 && car.col > H_COLS+2.2) car.col = -1.6;
    if (car.dir<0 && car.col < -1.6) car.col = H_COLS+2.2;
  }
  for (let i=0;i<LH.lanes.length;i++){
    const lane=LH.lanes[i];
    if (!lane || lane.type!=="tracks") continue;
    lane.clock = (lane.clock||0)+dt;
    const C = lane.period||12;
    const u = lane.clock % C;
    const was = !!lane.warn;
    lane.warn = u>=3.5 && u<8.6;
    if (lane.warn && !was){ try{ beep(880,.08,"square",.045); setTimeout(()=>beep(660,.08,"square",.04),90); }catch(e){} }
    lane.trainOn = u>=5.4 && u<8.3;
    if (lane.trainOn){
      const k=(u-5.4)/2.9;
      lane.trainCol = lane.dir>0 ? (-5.6 + k*(H_COLS+11.2)) : (H_COLS+5.6 - k*(H_COLS+11.2));
    } else lane.trainCol = lane.dir>0 ? -8 : H_COLS+8;
  }
  for (const f of LH.floats){
    if (hLane(f.row).type!=="water") continue;
    f.col += f.dir * f.speed * dt;
    f.bob += dt*3;
    if (f.dir>0 && f.col > H_PLAY1+0.8) f.col = H_PLAY0-0.4;
    if (f.dir<0 && f.col < H_PLAY0-0.8) f.col = H_PLAY1+0.4;
    if (LH.rng()<0.03){
      const p=hIso(f.col,f.row);
      LH.ripples.push({x:p.x,y:p.y+8,r:8,life:.5});
    }
  }

  if (LH.ferry){
    const F=LH.ferry;
    F.t += dt/F.dur;
    const u = Math.min(1, F.t);
    const s = u*u*(3-2*u);
    LH.player.c = F.fromC + (F.c-F.fromC)*s;
    LH.player.r = F.fromR + (F.toR-F.fromR)*s;
    LH.dog.c = F.dogFromC + (F.c-F.dogFromC)*s;
    LH.dog.r = F.dogFromR + (F.toR-F.dogFromR)*s;
    LH.player.ride=null;
    if (LH.t%0.08<dt){
      const p=hIso(LH.dog.c,LH.dog.r);
      LH.ripples.push({x:p.x,y:p.y+10,r:8,life:.55});
      hPuff(p.x, p.y+8, "rgba(200,240,255,.8)", 3);
    }
    if (u>=1){
      LH.player.c=F.c; LH.player.r=F.toR; LH.player.hop=null;
      LH.dog.c=F.c; LH.dog.r=F.toR-1; LH.dog.hop=null;
      LH.path.push({c:F.c,r:F.toR});
      const rows=Math.max(0,F.toR-2);
      if (rows>LH.rowScore){ LH.sinceFerry += rows-LH.rowScore; LH.rowScore=rows; }
      LH.score = LH.rowScore + LH.bonus;
      if (LH.score>LH.best){ LH.best=LH.score; saveHopBest(LH.best); }
      LH.sinceFerry = 0;
      LH.ferry=null;
      LH.player.squash=1; LH.dog.squash=1;
      sfx.bank(1);
    }
  } else {
    if (hAnim(LH.player, dt, LH.bike>0 ? H_HOP_DUR*0.48 : H_HOP_DUR)) hLand();
    if (hAnim(LH.dog, dt, H_HOP_DUR+0.04)){
      LH.dog.c = LH.dog.hop.tc; LH.dog.r = LH.dog.hop.tr; LH.dog.hop=null;
    }
    if (LH.player.ride){
      LH.player.c = LH.player.ride.col;
      if (LH.player.c < H_PLAY0-0.35 || LH.player.c > H_PLAY1+0.35){
        hBoop("Swept away!");
      }
    }
    if (!LH.player.hop && !LH.player.ride && hLane(LH.player.r).type==="street" && hCarHits(LH.player.c, LH.player.r)){
      hBoop("Watch the cars!");
    }
    if (!LH.player.hop && !LH.player.ride && hLane(LH.player.r).type==="tracks" && hTrainHits(LH.player.c, LH.player.r)){
      hBoop("Train!");
    }
    if (!LH.player.hop && hLane(LH.player.r).type==="yard"){
      const lane=hLane(LH.player.r);
      for (const sp of (lane.sprinklers||[])){
        if (sp.c===Math.round(LH.player.c) && hSprayOn(sp,LH.t)){ hBoop("Sprinkler!"); break; }
      }
    }
  }

  hInputEdges();

  const wantR = LH.player.r - 0.9;
  LH.camC = 4;
  LH.camR = lerp(LH.camR, wantR, 1-Math.exp(-dt*5.6));

  while (LH.lanes.length < LH.player.r + 14) hBuildLane(LH.lanes.length);
  const minR = LH.player.r - 8;
  if (minR>2){
    LH.cars = LH.cars.filter(c=>c.row>=minR);
    LH.floats = LH.floats.filter(f=>f.row>=minR);
    LH.pickups = LH.pickups.filter(p=>p.row>=minR);
  }
}

function hHash(c,r){
  let n = (c*374761393 + r*668265263) | 0;
  n = (n ^ (n>>>13)) * 1274126177;
  return ((n ^ (n>>>16)) >>> 0) / 4294967296;
}
function hSquash(ent){
  let sx=1, sy=1;
  if (ent.squash>0){ sx=1.16; sy=0.82; }
  if (ent.hop){
    const u=Math.min(1,ent.hop.t);
    const air=Math.sin(u*Math.PI);
    sx=1-0.14*air; sy=1+0.22*air;
  }
  return {sx,sy};
}
function hActorPos(ent){
  let air=0;
  if (ent.hop){
    const u=Math.min(1,ent.hop.t);
    air = Math.sin(u*Math.PI) * 28;
  }
  if (LH.ferry && (ent===LH.player || ent===LH.dog)) air = 8 + Math.sin(LH.ferry.t*Math.PI)*10;
  const p=hIso(ent.c, ent.r);
  return {x:p.x, y:p.y-air, air};
}


const H_BAKE = 3;
const H_SPR = {};
let H_ATLAS_READY = false;

function hNewCv(w,h){
  const c=document.createElement("canvas");
  c.width=Math.max(2, Math.ceil(w)); c.height=Math.max(2, Math.ceil(h));
  const g=c.getContext("2d");
  g.imageSmoothingEnabled=true;
  try{ g.imageSmoothingQuality="high"; }catch(e){}
  return {c,g};
}
function hBakeSpr(dw, dh, ax, ay, painter, name){
  const S=H_BAKE;
  const {c,g}=hNewCv(dw*S, dh*S);
  g.scale(S,S);
  painter(g);
  const rec={img:c, ax:ax, ay:ay, dw:dw, dh:dh};
  const uri = name && SPRITE_OVERRIDES[name];
  if (uri && typeof uri==="string" && uri.indexOf("data:image")===0){
    const im=new Image();
    im.onload=()=>{ rec.img=im; };
    im.src=uri;
  }
  if (name) H_SPR[name]=rec;
  return rec;
}
function hBlit(name, x, y, flip, sx, sy){
  const s=H_SPR[name];
  if (!s) return false;
  ctx.save();
  ctx.translate(x,y);
  if (flip) ctx.scale(-1,1);
  if (sx||sy) ctx.scale(sx||1, sy||1);
  ctx.drawImage(s.img, -s.ax, -s.ay, s.dw, s.dh);
  ctx.restore();
  return true;
}
function hEll(g,x,y,rx,ry,rot,fill){
  g.save(); g.translate(x,y); g.rotate(rot||0);
  g.fillStyle=fill;
  g.beginPath(); g.ellipse(0,0,rx,ry,0,0,Math.PI*2); g.fill();
  g.restore();
}
function hLin(g,x0,y0,x1,y1,stops){
  const gr=g.createLinearGradient(x0,y0,x1,y1);
  for (const [t,c] of stops) gr.addColorStop(t,c);
  return gr;
}
function hRad(g,x,y,r0,r1,stops){
  const gr=g.createRadialGradient(x,y,r0,x,y,r1);
  for (const [t,c] of stops) gr.addColorStop(t,c);
  return gr;
}

function hTilePath(g, cx, cy){
  const tw=H_TW, th=H_TH-2, sk=H_SKEW;
  g.beginPath();
  g.moveTo(cx-tw/2+sk, cy-th/2);
  g.lineTo(cx+tw/2+sk, cy-th/2);
  g.lineTo(cx+tw/2,     cy+th/2);
  g.lineTo(cx-tw/2,     cy+th/2);
  g.closePath();
}
function hTileFront(g, cx, cy){
  const tw=H_TW, th=H_TH-2;
  g.beginPath();
  g.moveTo(cx-tw/2, cy+th/2);
  g.lineTo(cx+tw/2, cy+th/2);
  g.lineTo(cx+tw/2, cy+th/2+H_LIP);
  g.lineTo(cx-tw/2, cy+th/2+H_LIP);
  g.closePath();
}
function hTileRight(g, cx, cy){
  const tw=H_TW, th=H_TH-2, sk=H_SKEW;
  g.beginPath();
  g.moveTo(cx+tw/2+sk, cy-th/2);
  g.lineTo(cx+tw/2,     cy+th/2);
  g.lineTo(cx+tw/2,     cy+th/2+H_LIP);
  g.lineTo(cx+tw/2+sk, cy-th/2+H_LIP);
  g.closePath();
}

function makeGrassTile(variant, yard){
  const pad=10;
  const dw=H_TW+H_SKEW+pad*2, dh=H_TH+H_LIP+pad*2;
  const cx=pad+H_TW/2, cy=pad+(H_TH-2)/2;
  const name = yard ? ("yard_"+variant) : ("grass_"+variant);
  return hBakeSpr(dw, dh, cx, cy, function(g){
    const rnd=hMulberry(1400+variant*97+(yard?9:0));
    // contact shadow
    g.fillStyle="rgba(18,40,16,.28)";
    hTileFront(g, cx+3, cy+4); g.fill();
    hTilePath(g, cx+3, cy+4); g.fill();
    // right face
    g.fillStyle=yard?"#2a6c18":"#246014";
    hTileRight(g,cx,cy); g.fill();
    g.fillStyle="rgba(255,255,255,.08)";
    hTileRight(g,cx,cy); g.fill();
    // front lip / soil
    g.fillStyle=hLin(g, cx, cy+(H_TH-2)/2, cx, cy+(H_TH-2)/2+H_LIP, [
      [0, yard?"#4a9a28":"#3f8a22"], [0.45,"#6b4a24"], [1,"#4a3218"]
    ]);
    hTileFront(g,cx,cy); g.fill();
    g.fillStyle="rgba(255,220,140,.18)";
    g.fillRect(cx-H_TW/2, cy+(H_TH-2)/2, H_TW, 3);
    // top silhouette
    const a = yard ? ["#8ee05a","#6cc83c","#4ea428"] : ["#86dc50","#62c236","#3e9a22"];
    if (variant===1){ a[0]="#96ea62"; a[1]="#6ed044"; }
    if (variant===2){ a[0]="#74d448"; a[1]="#56b830"; }
    g.fillStyle=hLin(g, cx, cy-(H_TH-2)/2, cx, cy+(H_TH-2)/2, [[0,a[0]],[.55,a[1]],[1,a[2]]]);
    hTilePath(g,cx,cy); g.fill();
    g.save(); hTilePath(g,cx,cy); g.clip();
    // mid-tone patches
    for (let i=0;i<8;i++){
      const u=rnd(), v=rnd();
      hEll(g, cx-H_TW*0.35+u*H_TW*0.7, cy-10+v*28, 10+u*8, 5+v*4, -0.4, i%2?"rgba(40,110,20,.22)":"rgba(180,255,90,.16)");
    }
    // blades
    g.lineCap="round";
    for (let i=0;i<28;i++){
      const u=rnd(), v=rnd();
      const gx=cx-H_TW*0.4+u*H_TW*0.8;
      const gy=cy-12+v*26;
      g.strokeStyle = u>0.5 ? "rgba(28,96,18,.55)" : "rgba(210,255,140,.4)";
      g.lineWidth=1.1+u;
      g.beginPath(); g.moveTo(gx,gy); g.lineTo(gx+(u-0.5)*5, gy-6-v*6); g.stroke();
    }
    // clover / flowers
    for (let i=0;i<3;i++){
      const u=rnd(), v=rnd();
      if (yard){
        hEll(g, cx-20+u*40, cy-4+v*10, 2.4, 2.4, 0, ["#ffe56a","#ff8ab0","#fff"][i%3]);
      } else {
        hEll(g, cx-24+u*48, cy+v*12, 3, 2, 0, "rgba(70,160,40,.55)");
      }
    }
    // key light
    hEll(g, cx-14, cy-12, 18, 7, -0.5, "rgba(255,255,255,.22)");
    // edge rim
    g.strokeStyle="rgba(255,255,255,.16)"; g.lineWidth=1.4;
    g.beginPath();
    g.moveTo(cx-H_TW/2+H_SKEW+4, cy-(H_TH-2)/2+3);
    g.lineTo(cx+H_TW/2+H_SKEW-6, cy-(H_TH-2)/2+3);
    g.stroke();
    g.restore();
  }, name);
}

function makeRoadTile(variant){
  const pad=10;
  const dw=H_TW+H_SKEW+pad*2, dh=H_TH+H_LIP+pad*2;
  const cx=pad+H_TW/2, cy=pad+(H_TH-2)/2;
  const name="road_"+variant;
  return hBakeSpr(dw, dh, cx, cy, function(g){
    const rnd=hMulberry(2200+variant*41);
    g.fillStyle="rgba(10,12,18,.3)";
    hTilePath(g, cx+3, cy+5); g.fill();
    g.fillStyle="#1e1e26"; hTileRight(g,cx,cy); g.fill();
    // curb
    g.fillStyle=hLin(g, cx, cy+(H_TH-2)/2, cx, cy+(H_TH-2)/2+H_LIP, [
      [0,"#d8cbb0"],[.4,"#b8a888"],[1,"#7a6a50"]
    ]);
    hTileFront(g,cx,cy); g.fill();
    g.fillStyle="rgba(255,255,255,.28)";
    g.fillRect(cx-H_TW/2, cy+(H_TH-2)/2, H_TW, 3);
    g.fillStyle="#8a7a62";
    for (let i=0;i<6;i++) g.fillRect(cx-H_TW/2+8+i*14, cy+(H_TH-2)/2+8, 8, 3);
    // asphalt
    g.fillStyle=hLin(g, cx, cy-(H_TH-2)/2, cx, cy+(H_TH-2)/2, [
      [0, variant?"#6c6c76":"#64646e"], [.5,"#4a4a54"], [1,"#363640"]
    ]);
    hTilePath(g,cx,cy); g.fill();
    g.save(); hTilePath(g,cx,cy); g.clip();
    // grit
    for (let i=0;i<40;i++){
      const u=rnd(), v=rnd();
      g.fillStyle=u>0.5?"rgba(0,0,0,.22)":"rgba(255,255,255,.08)";
      g.fillRect(cx-H_TW*0.42+u*H_TW*0.84, cy-16+v*32, 1.6+u, 1.2);
    }
    // wear
    hEll(g, cx+8, cy+4, 22, 7, 0.1, "rgba(20,20,24,.18)");
    hEll(g, cx-16, cy-6, 14, 5, -0.2, "rgba(80,90,100,.12)");
    // lane dash
    g.strokeStyle="rgba(255,214,80,.9)"; g.lineWidth=2.6; g.setLineDash([9,11]); g.lineCap="round";
    g.beginPath(); g.moveTo(cx-H_TW*0.36, cy+3); g.lineTo(cx+H_TW*0.36, cy+3); g.stroke();
    g.setLineDash([]);
    // far curb line
    g.strokeStyle="rgba(255,255,255,.3)"; g.lineWidth=2;
    g.beginPath(); g.moveTo(cx-H_TW/2+H_SKEW+6, cy-(H_TH-2)/2+5); g.lineTo(cx+H_TW/2+H_SKEW-6, cy-(H_TH-2)/2+5); g.stroke();
    // oil sheen
    hEll(g, cx-6, cy-8, 16, 4, -0.4, "rgba(180,220,255,.08)");
    g.restore();
  }, name);
}

function makeWaterTile(frame){
  const pad=10;
  const dw=H_TW+H_SKEW+pad*2, dh=H_TH+H_LIP+pad*2;
  const cx=pad+H_TW/2, cy=pad+(H_TH-2)/2;
  const name="water_"+frame;
  return hBakeSpr(dw, dh, cx, cy, function(g){
    g.fillStyle="rgba(6,24,40,.28)";
    hTilePath(g, cx+3, cy+5); g.fill();
    g.fillStyle="#0a3a54"; hTileRight(g,cx,cy); g.fill();
    g.fillStyle=hLin(g, cx, cy+(H_TH-2)/2, cx, cy+(H_TH-2)/2+H_LIP, [
      [0,"#1a7aa0"],[1,"#0a3a54"]
    ]);
    hTileFront(g,cx,cy); g.fill();
    const ph = frame*0.9;
    g.fillStyle=hLin(g, cx, cy-(H_TH-2)/2, cx, cy+(H_TH-2)/2, [
      [0,"#14688e"],[.4,"#1f9cc8"],[.75,"#4ec8ea"],[1,"#9aecff"]
    ]);
    hTilePath(g,cx,cy); g.fill();
    g.save(); hTilePath(g,cx,cy); g.clip();
    // depth dark at back
    hEll(g, cx+4, cy-10, 40, 10, 0, "rgba(8,50,80,.35)");
    // ripples
    g.strokeStyle="rgba(255,255,255,.28)"; g.lineWidth=1.6;
    for (let i=0;i<4;i++){
      const yy=cy-14+i*9 + Math.sin(ph+i)*2;
      g.beginPath();
      g.moveTo(cx-36, yy);
      g.quadraticCurveTo(cx+Math.sin(ph+i*1.3)*8, yy-5, cx+38, yy+1);
      g.stroke();
    }
    // caustics
    g.fillStyle="rgba(255,255,255,.14)";
    for (let i=0;i<5;i++){
      const a=ph+i*1.2;
      hEll(g, cx+Math.cos(a)*16, cy+Math.sin(a*1.3)*8, 7, 2.4, a, "rgba(255,255,255,.12)");
    }
    // specular
    hEll(g, cx-12, cy-8, 12, 4, -0.5, "rgba(255,255,255,.32)");
    // foam lip
    g.fillStyle="rgba(255,255,255,.22)";
    g.fillRect(cx-H_TW/2, cy+(H_TH-2)/2-3, H_TW, 4);
    g.restore();
  }, name);
}

function makeTreeSprite(variant){
  const dw=120, dh=170, ax=60, ay=158;
  const name="tree_"+variant;
  return hBakeSpr(dw, dh, ax, ay, function(g){
    const rnd=hMulberry(3300+variant*73);
    const cx=ax, feet=ay;
    // contact shadow
    hEll(g, cx+4, feet, 34, 11, 0, "rgba(16,36,16,.32)");
    hEll(g, cx+2, feet-2, 20, 6, 0, "rgba(16,36,16,.2)");
    // trunk
    g.fillStyle=hLin(g, cx-10, feet-80, cx+14, feet, [[0,"#d4a060"],[.35,"#a06a32"],[1,"#5a3214"]]);
    g.beginPath();
    g.moveTo(cx-7, feet-78); g.lineTo(cx+8, feet-78);
    g.lineTo(cx+12, feet); g.lineTo(cx-11, feet); g.closePath(); g.fill();
    // bark
    g.strokeStyle="rgba(70,40,16,.45)"; g.lineWidth=1.4; g.lineCap="round";
    for (let i=0;i<7;i++){
      const y=feet-70+i*10;
      g.beginPath(); g.moveTo(cx-4+rnd()*4, y); g.quadraticCurveTo(cx+2, y+4, cx+5, y+8); g.stroke();
    }
    g.fillStyle="rgba(255,220,140,.2)";
    g.fillRect(cx-6, feet-76, 3, 70);
    hEll(g, cx+2, feet-40, 4, 5, 0.2, "rgba(70,40,16,.35)");
    // foliage clusters back to front
    const clusters = variant===1
      ? [[-22,-92,28,22,"#2f8a1c"],[20,-96,26,22,"#3a9c24"],[0,-118,30,24,"#4eb830"],[-12,-108,20,16,"#62cc3c"],[16,-112,18,16,"#7ae050"]]
      : variant===2
      ? [[-18,-88,26,20,"#277816"],[24,-90,24,20,"#348a1e"],[-4,-114,32,26,"#46a828"],[10,-102,20,18,"#5cc038"],[-16,-104,16,14,"#70d44a"]]
      : [[-20,-90,27,21,"#2c841a"],[22,-94,25,21,"#3a9822"],[2,-120,31,25,"#4eac2c"],[-10,-106,19,16,"#64c43c"],[14,-110,18,15,"#7cdc50"]];
    for (const [dx,dy,rx,ry,col] of clusters){
      const x=cx+dx, y=feet+dy;
      hEll(g, x+3, y+6, rx, ry*0.7, 0.1, "rgba(20,70,16,.28)");
      g.fillStyle=hRad(g, x-rx*0.35, y-ry*0.4, 4, rx, [[0,col],[.55,col],[1,"#1e5c12"]]);
      g.beginPath(); g.ellipse(x,y,rx,ry, -0.12, 0, Math.PI*2); g.fill();
      hEll(g, x-rx*0.25, y-ry*0.35, rx*0.45, ry*0.28, -0.4, "rgba(255,255,255,.2)");
      // leaf dabs
      for (let i=0;i<6;i++){
        const u=rnd(), v=rnd();
        hEll(g, x-rx*0.5+u*rx, y-ry*0.4+v*ry, 3+u*2, 2, u, v>0.5?"rgba(30,90,20,.35)":"rgba(200,255,120,.28)");
      }
    }
  }, name);
}

function makeCarSprite(kind, palI){
  const pal=H_CAR_PAL[palI];
  const dw=128, dh=86, ax=64, ay=78;
  const name="car_"+kind+"_"+palI;
  return hBakeSpr(dw, dh, ax, ay, function(g){
    const cx=ax, y=ay-8;
    // contact shadow
    hEll(g, cx+2, ay-2, 48, 10, 0, "rgba(10,16,24,.38)");
    hEll(g, cx, ay-4, 30, 6, 0, "rgba(10,16,24,.18)");
    function wheel(wx,wy){
      hEll(g, wx, wy+2, 11, 5, 0, "rgba(0,0,0,.35)");
      g.fillStyle=hRad(g, wx-2, wy-2, 2, 11, [[0,"#4a4a52"],[0.45,"#1c1c22"],[1,"#050508"]]);
      g.beginPath(); g.arc(wx,wy,10,0,Math.PI*2); g.fill();
      g.fillStyle=hRad(g, wx-2, wy-2, 1, 6, [[0,"#eeeae2"],[0.5,"#b0aaa2"],[1,"#6a6660"]]);
      g.beginPath(); g.arc(wx,wy,5.4,0,Math.PI*2); g.fill();
      g.fillStyle="#2e2e36"; g.beginPath(); g.arc(wx,wy,2.1,0,Math.PI*2); g.fill();
      g.fillStyle="rgba(255,255,255,.45)"; g.beginPath(); g.arc(wx-2.2,wy-2.4,1.5,0,Math.PI*2); g.fill();
      g.strokeStyle="rgba(0,0,0,.35)"; g.lineWidth=1.2;
      g.beginPath(); g.arc(wx,wy,10,0,Math.PI*2); g.stroke();
    }
    wheel(cx-24, y+18);
    wheel(cx+28, y+18);
    const bodyTop = kind==="suv" ? y-8 : kind==="pickup" ? y-4 : y-6;
    // under glow / wheel wells
    hEll(g, cx-24, y+12, 12, 6, 0, "rgba(0,0,0,.25)");
    hEll(g, cx+28, y+12, 12, 6, 0, "rgba(0,0,0,.25)");
    // lower body
    g.fillStyle=hLin(g, cx, bodyTop-10, cx, y+16, [[0,pal.body],[.55,pal.body],[1,pal.dark]]);
    g.beginPath();
    if (kind==="pickup"){
      g.roundRect(cx-46, y-4, 50, 22, 5);
      g.roundRect(cx-2, y-6, 48, 24, 7);
    } else {
      g.roundRect(cx-46, y-6, 94, 24, 8);
    }
    g.fill();
    // belt shadow
    g.fillStyle="rgba(0,0,0,.18)";
    g.fillRect(cx-42, y+2, 86, 4);
    // cabin
    g.fillStyle=hLin(g, cx, bodyTop-28, cx, y, [[0,pal.body],[1,pal.dark]]);
    g.beginPath();
    if (kind==="suv"){
      g.moveTo(cx-20, y-6); g.lineTo(cx-10, y-32); g.lineTo(cx+26, y-32); g.lineTo(cx+42, y-6);
    } else if (kind==="pickup"){
      g.moveTo(cx+2, y-6); g.lineTo(cx+8, y-28); g.lineTo(cx+30, y-28); g.lineTo(cx+42, y-6);
    } else {
      g.moveTo(cx-16, y-6); g.lineTo(cx-6, y-28); g.lineTo(cx+22, y-28); g.lineTo(cx+42, y-6);
    }
    g.closePath(); g.fill();
    // windshield
    const wg=hLin(g, cx, y-30, cx+10, y-6, [[0,"#f7fcff"],[.4,pal.win],[1,"#6aa0c8"]]);
    g.fillStyle=wg;
    g.beginPath();
    if (kind==="suv"){
      g.moveTo(cx-14, y-8); g.lineTo(cx-6, y-30); g.lineTo(cx+22, y-30); g.lineTo(cx+36, y-8);
    } else if (kind==="pickup"){
      g.moveTo(cx+6, y-8); g.lineTo(cx+11, y-26); g.lineTo(cx+28, y-26); g.lineTo(cx+38, y-8);
    } else {
      g.moveTo(cx-10, y-8); g.lineTo(cx-2, y-26); g.lineTo(cx+20, y-26); g.lineTo(cx+36, y-8);
    }
    g.closePath(); g.fill();
    // glass reflection slash
    g.strokeStyle="rgba(255,255,255,.7)"; g.lineWidth=2; g.lineCap="round";
    g.beginPath(); g.moveTo(cx-2, y-24); g.lineTo(cx+10, y-12); g.stroke();
    g.strokeStyle="rgba(255,255,255,.3)"; g.lineWidth=1.4;
    g.beginPath(); g.moveTo(cx+6, y-24); g.lineTo(cx+16, y-14); g.stroke();
    // side window divider
    g.strokeStyle="rgba(20,40,60,.22)"; g.lineWidth=2;
    g.beginPath(); g.moveTo(cx+10, y-8); g.lineTo(cx+10, y-26); g.stroke();
    if (kind==="pickup"){
      g.fillStyle="rgba(20,20,24,.32)";
      g.beginPath(); g.roundRect(cx-40, y-2, 36, 12, 3); g.fill();
      g.strokeStyle="rgba(255,255,255,.12)"; g.stroke();
    }
    // roof highlight
    hEll(g, cx+6, y-22, 16, 4, -0.35, "rgba(255,255,255,.38)");
    // bumper chrome
    g.fillStyle=hLin(g, cx-20, y+10, cx+20, y+16, [[0,"#f4f0e8"],[.5,"#c8c4bc"],[1,"#8a8680"]]);
    g.fillRect(cx-22, y+10, 50, 3.5);
    // headlight
    g.fillStyle=hRad(g, cx+42, y-2, 1, 7, [[0,"#fffce8"],[.45,"#ffe56a"],[1,"#c09020"]]);
    g.beginPath(); g.ellipse(cx+44, y+2, 5.5, 4, 0, 0, Math.PI*2); g.fill();
    g.fillStyle="rgba(255,255,220,.55)"; g.beginPath(); g.arc(cx+43, y+1, 1.6, 0, Math.PI*2); g.fill();
    // taillight
    g.fillStyle=hRad(g, cx-44, y, 1, 6, [[0,"#ffb0b0"],[.4,"#ff4a4a"],[1,"#7a1010"]]);
    g.beginPath(); g.ellipse(cx-44, y+2, 5, 3.4, 0, 0, Math.PI*2); g.fill();
    // grill
    g.fillStyle="rgba(20,20,24,.45)";
    g.fillRect(cx+36, y+6, 10, 5);
    g.strokeStyle="rgba(220,220,220,.35)"; g.lineWidth=1;
    g.beginPath(); g.moveTo(cx+37, y+7.5); g.lineTo(cx+45, y+7.5); g.stroke();
    // body panel highlight
    g.strokeStyle="rgba(255,255,255,.22)"; g.lineWidth=1.6;
    g.beginPath(); g.moveTo(cx-30, y-2); g.quadraticCurveTo(cx, y-10, cx+30, y-2); g.stroke();
    // outline
    g.strokeStyle="rgba(0,0,0,.2)"; g.lineWidth=1.2;
    g.beginPath(); g.roundRect(cx-46, y-6, 94, 24, 8); g.stroke();
  }, name);
}

function makePoolToySprite(kind){
  const dw=90, dh=70, ax=45, ay=58;
  const name="toy_"+kind;
  return hBakeSpr(dw, dh, ax, ay, function(g){
    const cx=ax, cy=ay-12;
    hEll(g, cx, ay-4, 30, 8, 0, "rgba(8,30,50,.3)");
    if (kind==="ring"){
      g.lineCap="round";
      g.strokeStyle=hLin(g, cx-20, cy-10, cx+20, cy+12, [[0,"#ffd0e4"],[.4,"#ff6fa8"],[1,"#c43a74"]]);
      g.lineWidth=16;
      g.beginPath(); g.ellipse(cx, cy, 24, 14, 0, 0, Math.PI*2); g.stroke();
      g.strokeStyle="rgba(255,255,255,.45)"; g.lineWidth=4;
      g.beginPath(); g.ellipse(cx-8, cy-8, 10, 5, -0.5, 0, Math.PI); g.stroke();
      g.strokeStyle="rgba(120,20,60,.35)"; g.lineWidth=3;
      g.beginPath(); g.ellipse(cx+8, cy+6, 12, 6, 0.3, 0, Math.PI); g.stroke();
      g.fillStyle="rgba(255,255,255,.25)";
      g.beginPath(); g.arc(cx-12, cy-4, 3, 0, Math.PI*2); g.fill();
    } else if (kind==="duck"){
      g.fillStyle=hLin(g, cx, cy-8, cx, cy+14, [[0,"#fff0a0"],[.5,"#ffe056"],[1,"#d8a010"]]);
      g.beginPath(); g.ellipse(cx-2, cy+4, 24, 15, 0, 0, Math.PI*2); g.fill();
      g.fillStyle=hRad(g, cx+14, cy-12, 2, 12, [[0,"#fff6c0"],[1,"#e0b01a"]]);
      g.beginPath(); g.arc(cx+16, cy-8, 12, 0, Math.PI*2); g.fill();
      hEll(g, cx-12, cy+2, 9, 6, 0.4, "#f0c430");
      g.fillStyle=hLin(g, cx+24, cy-10, cx+34, cy-6, [[0,"#ffb070"],[1,"#ff7a2a"]]);
      g.beginPath(); g.ellipse(cx+28, cy-8, 9, 4.5, 0, 0, Math.PI*2); g.fill();
      g.fillStyle="#1a1a1a"; g.beginPath(); g.arc(cx+20, cy-11, 2, 0, Math.PI*2); g.fill();
      g.fillStyle="rgba(255,255,255,.7)"; g.beginPath(); g.arc(cx+19.2, cy-11.8, 0.8, 0, Math.PI*2); g.fill();
      hEll(g, cx+8, cy-14, 7, 3, -0.4, "rgba(255,255,255,.45)");
      g.strokeStyle="rgba(160,90,10,.3)"; g.lineWidth=1.4;
      g.beginPath(); g.arc(cx-2, cy+6, 10, 0.2, Math.PI-0.2); g.stroke();
    } else {
      g.fillStyle=hLin(g, cx, cy+8, cx, cy-8, [[0,"#1e7a20"],[.4,"#4ecb3a"],[1,"#8aee72"]]);
      g.beginPath(); g.ellipse(cx, cy+4, 32, 15, 0, 0, Math.PI*2); g.fill();
      g.fillStyle=hRad(g, cx-6, cy-2, 4, 22, [[0,"#9aee72"],[.5,"#5ed448"],[1,"#2e9a28"]]);
      g.beginPath(); g.ellipse(cx, cy, 24, 11, 0, 0, Math.PI*2); g.fill();
      g.strokeStyle="rgba(20,80,20,.4)"; g.lineWidth=1.6;
      g.beginPath(); g.moveTo(cx-8, cy); g.lineTo(cx+10, cy-4); g.lineTo(cx+4, cy+5); g.stroke();
      hEll(g, cx-10, cy-2, 9, 3.5, -0.4, "rgba(255,255,255,.28)");
      for (let i=0;i<4;i++){
        hEll(g, cx-12+i*8, cy+6, 3, 1.6, 0, "rgba(20,90,20,.25)");
      }
    }
  }, name);
}

function makeSprinklerSprite(){
  return hBakeSpr(70, 70, 35, 62, function(g){
    const cx=35, cy=50;
    hEll(g, cx, 62, 16, 6, 0, "rgba(16,20,24,.28)");
    g.fillStyle=hLin(g, cx, cy+8, cx, cy+16, [[0,"#c0c6cc"],[1,"#5c656c"]]);
    g.beginPath(); g.ellipse(cx, cy+10, 14, 6, 0, 0, Math.PI*2); g.fill();
    g.fillStyle=hLin(g, cx-6, cy-16, cx+6, cy+10, [[0,"#f0f4f8"],[.5,"#c8d0d6"],[1,"#7c8790"]]);
    g.beginPath(); g.roundRect(cx-5, cy-18, 10, 28, 4); g.fill();
    g.fillStyle=hRad(g, cx-2, cy-24, 1, 9, [[0,"#e8ffa0"],[.4,"#c6f06a"],[1,"#4a8810"]]);
    g.beginPath(); g.arc(cx, cy-22, 8, 0, Math.PI*2); g.fill();
    g.fillStyle="rgba(255,255,255,.45)"; g.beginPath(); g.arc(cx-2, cy-24, 2.4, 0, Math.PI*2); g.fill();
    g.strokeStyle="rgba(40,40,40,.25)"; g.lineWidth=1.2;
    g.beginPath(); g.arc(cx, cy-22, 8, 0, Math.PI*2); g.stroke();
  }, "sprinkler");
}
function makeSpraySprite(frame){
  return hBakeSpr(80, 70, 40, 58, function(g){
    const ph=frame*0.8;
    g.globalAlpha=0.55;
    for (let i=0;i<12;i++){
      const a=-Math.PI/2+(i-5.5)*0.17;
      const len=18+10*Math.sin(ph+i);
      const x=40+Math.cos(a)*len;
      const y=22+Math.sin(a)*len;
      g.fillStyle=hRad(g, x, y, 0, 7, [[0,"rgba(220,250,255,.9)"],[1,"rgba(140,220,255,0)"]]);
      g.beginPath(); g.ellipse(x, y, 3.4, 8, a, 0, Math.PI*2); g.fill();
    }
    g.globalAlpha=1;
  }, "spray_"+frame);
}
function makeBallSprite(){
  return hBakeSpr(40, 40, 20, 34, function(g){
    hEll(g, 20, 36, 12, 4, 0, "rgba(20,40,10,.3)");
    g.fillStyle=hRad(g, 14, 12, 3, 16, [[0,"#f2ffb0"],[.35,"#d6ff7a"],[1,"#5d9109"]]);
    g.beginPath(); g.arc(20, 18, 14, 0, Math.PI*2); g.fill();
    g.strokeStyle="rgba(255,255,255,.55)"; g.lineWidth=2;
    g.beginPath(); g.arc(20, 18, 14, -0.6, 1.0); g.stroke();
    g.fillStyle="rgba(255,255,255,.4)"; g.beginPath(); g.ellipse(15, 12, 5, 3, -0.5, 0, Math.PI*2); g.fill();
  }, "ball");
}
function makeBoneSprite(){
  return hBakeSpr(48, 36, 24, 30, function(g){
    hEll(g, 24, 32, 16, 5, 0, "rgba(40,30,16,.28)");
    const col=hLin(g, 8, 8, 40, 28, [[0,"#fff6d8"],[.5,"#f3e0b0"],[1,"#c8a060"]]);
    g.fillStyle=col;
    g.beginPath(); g.ellipse(24, 16, 16, 7, 0.2, 0, Math.PI*2); g.fill();
    g.beginPath(); g.ellipse(10, 12, 8, 8, 0, 0, Math.PI*2); g.fill();
    g.beginPath(); g.ellipse(10, 20, 7, 7, 0, 0, Math.PI*2); g.fill();
    g.beginPath(); g.ellipse(38, 12, 8, 8, 0, 0, Math.PI*2); g.fill();
    g.beginPath(); g.ellipse(38, 20, 7, 7, 0, 0, Math.PI*2); g.fill();
    hEll(g, 16, 10, 6, 3, -0.4, "rgba(255,255,255,.4)");
  }, "bone");
}

function bakeHopAtlas(){
  if (H_ATLAS_READY) return;
  makeGrassTile(0,false); makeGrassTile(1,false); makeGrassTile(2,false);
  makeGrassTile(0,true);  makeGrassTile(1,true);
  makeRoadTile(0); makeRoadTile(1);
  makeWaterTile(0); makeWaterTile(1); makeWaterTile(2); makeWaterTile(3);
  makeTreeSprite(0); makeTreeSprite(1); makeTreeSprite(2);
  for (let k=0;k<H_CAR_KINDS.length;k++){
    for (let p=0;p<H_CAR_PAL.length;p++) makeCarSprite(H_CAR_KINDS[k], p);
  }
  makePoolToySprite("pad"); makePoolToySprite("ring"); makePoolToySprite("duck");
  makeSprinklerSprite();
  makeSpraySprite(0); makeSpraySprite(1); makeSpraySprite(2);
  makeBallSprite(); makeBoneSprite();
  H_ATLAS_READY = true;
}

function hBlitActor(name, x, yFeet, height, flip, sx, sy, rot){
  if (!sprReady(name)) return false;
  const im=SPR[name];
  const hh=height*(sy||1);
  const ww=hh*(im.naturalWidth/Math.max(1,im.naturalHeight))*(sx||1);
  drawDrop(x, yFeet+5, Math.max(10, ww*0.28), 6);
  drawSprC(name, x, yFeet - hh*0.46, ww, hh, rot||0, flip);
  return true;
}

function hDrawTile(c,r,lane){
  const p=hIso(c,r);
  const x0=Math.round(p.x-H_TW/2), y0=Math.round(p.y-H_TH/2);
  let name="hopGrassTop";
  if (lane.type==="street") name="hopRoadTop";
  else if (lane.type==="water") name="hopWaterTop";
  else if (lane.type==="tracks") name="hopTracks";
  else if (lane.type==="yard") name="hopGrassTop2";
  else name = ((c+r)&1) ? "hopGrassTop2" : "hopGrassTop";
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, H_TW, H_TH);
  ctx.clip();
  if (sprReady(name)){
    ctx.drawImage(SPR[name], x0, y0, H_TW, H_TH);
  } else {
    ctx.fillStyle = lane.type==="street"?"#5a5a64":lane.type==="water"?"#2aa0c8":lane.type==="tracks"?"#6a5a48":"#5aaa32";
    ctx.fillRect(x0, y0, H_TW, H_TH);
  }
  ctx.restore();
  ctx.fillStyle="rgba(0,0,0,.16)";
  ctx.fillRect(x0, y0+H_TH-3, H_TW, 3);
  if (lane.type==="street"){
    ctx.fillStyle="rgba(0,0,0,.22)";
    ctx.fillRect(x0, y0, H_TW, 3);
  }
}
function hDrawTree(x,y,variant){
  if (sprReady("hopTree")){
    const s = 0.92 + (variant%3)*0.08;
    drawSprC("hopTree", x, y-58*s, 92*s, 128*s);
    return;
  }
  bakeHopAtlas();
  hBlit("tree_"+(variant%3), x, y, false);
}
function hDrawSprinklerArt(x,y,on,t,ph){
  if (sprReady("hopSprinkler")){
    drawSprC("hopSprinkler", x, y-18, 48, 56);
    if (on){
      bakeHopAtlas();
      hBlit("spray_"+(Math.floor(t*8+ph)%3), x, y-6, false);
    }
    return;
  }
  bakeHopAtlas();
  hBlit("sprinkler", x, y, false);
  if (on) hBlit("spray_"+(Math.floor(t*8+ph)%3), x, y-6, false);
}
function hDrawFloatArt(f,x,y){
  const bob=Math.sin(f.bob)*4;
  const map={pad:"hopPad", ring:"hopRing", duck:"hopDuck"};
  const n=map[f.kind]||"hopPad";
  if (sprReady(n)){
    const hh = f.kind==="duck"?54:46;
    const ww = f.kind==="duck"?70:64;
    drawSprC(n, x, y-10+bob, ww, hh);
    return;
  }
  bakeHopAtlas();
  hBlit("toy_"+(f.kind||"pad"), x, y+bob, false);
}
function hDrawCarArt(car,x,y){
  const names=["hopCarRed","hopCarYel","hopCarBlu","hopCarGrn"];
  const n=names[(car.palI||0)%names.length];
  if (sprReady(n)){
    const im=SPR[n];
    const hh=50;
    const ww=hh*(im.naturalWidth/Math.max(1,im.naturalHeight));
    drawSprC(n, x, y+8, ww, hh, 0, car.dir<0);
    return;
  }
  bakeHopAtlas();
  const kind=car.kind||"sedan";
  const pal=car.palI!=null?car.palI:0;
  hBlit("car_"+kind+"_"+pal, x, y+2, car.dir<0);
}
function hDrawTrainArt(lane,x,y){
  if (!lane.trainOn) return;
  const p=hIso(lane.trainCol, lane.row);
  if (sprReady("hopTrain")){
    drawSprC("hopTrain", p.x, p.y+6, 460, 82, 0, lane.dir>0);
  } else {
    ctx.fillStyle="#c45a18";
    ctx.fillRect(p.x-200, p.y-18, 400, 40);
  }
}
function hDrawSignalArt(x,y,warn,t){
  if (sprReady("hopSignal")){
    drawSprC("hopSignal", x, y-36, 52, 118);
  } else {
    ctx.fillStyle="#1a1a1a";
    ctx.fillRect(x-4, y-70, 8, 80);
  }
  if (warn){
    const left = Math.sin(t*16)>0;
    const glow = 0.55+0.45*Math.abs(Math.sin(t*16));
    ctx.save();
    ctx.globalAlpha=glow;
    ctx.fillStyle="#ff2a2a";
    ctx.beginPath(); ctx.arc(x+(left?-10:10), y-78, 7, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,80,80,.45)";
    ctx.beginPath(); ctx.arc(x+(left?-10:10), y-78, 14, 0, Math.PI*2); ctx.fill();
    ctx.restore();
  }
}
function hDrawPickupArt(pk,x,y){
  const bob=Math.sin(LH.t*4+pk.bob)*5;
  if (pk.kind==="bike"){ hDrawBike(x, y-6+bob*.5, 1.05, LH.t*6); return; }
  const n=pk.kind==="ball"?"hopBall":"hopBone";
  if (sprReady(n)){
    drawSprC(n, x, y-18+bob, 34, 34);
    return;
  }
  bakeHopAtlas();
  hBlit(pk.kind==="ball"?"ball":"bone", x, y-8+bob, false);
}

function hBikeShape(spin){
  ctx.fillStyle="rgba(16,30,16,.32)";
  ctx.beginPath(); ctx.ellipse(0,18,30,5,0,0,Math.PI*2); ctx.fill();
  const wheel=(wx)=>{
    ctx.fillStyle="#14161a";
    ctx.beginPath(); ctx.arc(wx,4,14,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#3a3e48"; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(wx,4,11,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle="#e4e7ee"; ctx.lineWidth=1.3;
    for (let i=0;i<6;i++){
      const a=spin+i*Math.PI/3;
      ctx.beginPath();
      ctx.moveTo(wx+Math.cos(a)*2.2, 4+Math.sin(a)*2.2);
      ctx.lineTo(wx+Math.cos(a)*8, 4+Math.sin(a)*8);
      ctx.stroke();
    }
    ctx.fillStyle="#f2f4f8";
    ctx.beginPath(); ctx.arc(wx,3,2.4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#9aa0aa";
    ctx.beginPath(); ctx.arc(wx,4.5,1.2,0,Math.PI*2); ctx.fill();
  };
  wheel(-22); wheel(22);
  ctx.strokeStyle="#d8252a"; ctx.lineWidth=4.2; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.beginPath();
  ctx.moveTo(-22,4); ctx.lineTo(-4,-14); ctx.lineTo(16,-14); ctx.lineTo(22,4);
  ctx.moveTo(-4,-4); ctx.lineTo(-4,-14);
  ctx.stroke();
  ctx.strokeStyle="rgba(255,255,255,.4)"; ctx.lineWidth=1.3;
  ctx.beginPath(); ctx.moveTo(-20,2); ctx.lineTo(-4,-12); ctx.lineTo(14,-12); ctx.stroke();
  ctx.fillStyle="#1c1c1c";
  ctx.beginPath(); ctx.ellipse(-6,-18,9,3.2,-0.15,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#3a3a3a";
  ctx.beginPath(); ctx.ellipse(-7,-19,5,1.4,-0.2,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#2a2c30"; ctx.lineWidth=3.2;
  ctx.beginPath(); ctx.moveTo(16,-14); ctx.lineTo(24,-24); ctx.stroke();
  ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(16,-24); ctx.lineTo(30,-23); ctx.stroke();
  ctx.fillStyle="#111";
  ctx.beginPath(); ctx.arc(28,-23,2.2,0,Math.PI*2); ctx.fill();
  const a=spin;
  ctx.strokeStyle="#4a4e56"; ctx.lineWidth=2.4;
  ctx.beginPath();
  ctx.moveTo(-4+Math.cos(a)*10, -2+Math.sin(a)*6);
  ctx.lineTo(-4-Math.cos(a)*10, -2-Math.sin(a)*6);
  ctx.stroke();
  ctx.fillStyle="#1a1a1a";
  ctx.fillRect(-4+Math.cos(a)*9-3.5, -2+Math.sin(a)*5-1.6, 7, 3.2);
  ctx.fillRect(-4-Math.cos(a)*9-3.5, -2-Math.sin(a)*5-1.6, 7, 3.2);
}
function hDrawBike(x,y,s,spin){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  hBikeShape(spin);
  ctx.restore();
}
function hDrawRider(x,y,flip,girl,spin){
  ctx.save();
  ctx.translate(x,y);
  if (flip) ctx.scale(-1,1);
  hBikeShape(spin);
  const name=girl?"hopGiulia":"hopNic";
  if (sprReady(name)){
    const im=SPR[name];
    const hh=74, ww=hh*(im.naturalWidth/im.naturalHeight);
    const top=-hh+4;
    ctx.save();
    ctx.beginPath();
    ctx.rect(-ww/2-6, top-4, ww+12, hh*0.60);
    ctx.clip();
    ctx.drawImage(im, -ww/2, top, ww, hh);
    ctx.restore();
    const pant=girl?"#5e646e":"#2c5ea6";
    const shoe=girl?"#f4f1ea":"#f7f7f7";
    const hipY=top+hh*0.56;
    for (const side of [0,1]){
      const a=spin+(side?Math.PI:0);
      const px=-4+Math.cos(a)*10, py=-2+Math.sin(a)*6;
      const hx=side?-8:6;
      ctx.strokeStyle=pant; ctx.lineWidth=7; ctx.lineCap="round"; ctx.lineJoin="round";
      ctx.beginPath();
      ctx.moveTo(hx, hipY);
      ctx.quadraticCurveTo((hx+px)/2, hipY+8, px, py);
      ctx.stroke();
      ctx.strokeStyle=shoe; ctx.lineWidth=4.5;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px+5, py+1); ctx.stroke();
    }
  }
  ctx.restore();
}
function hPose(name, x, yCenter, w, h, flip, rotWhole, parts){
  if (!sprReady(name)) return false;
  const im=SPR[name];
  const sw=im.naturalWidth, sh=im.naturalHeight;
  const pad=Math.ceil(Math.max(w,h)*0.45);
  const oc=hPose.c || (hPose.c=document.createElement("canvas"));
  const ow=Math.ceil(w)+pad*2, oh=Math.ceil(h)+pad*2;
  if (oc.width<ow) oc.width=ow+4;
  if (oc.height<oh) oc.height=oh+4;
  const o=oc.getContext("2d");
  o.clearRect(0,0,oc.width,oc.height);
  o.drawImage(im, pad, pad, w, h);
  for (const p of (parts||[])){
    if (!p.rot) continue;
    const ax=p.ax==null?0.5:p.ax, ay=p.ay==null?0.5:p.ay;
    const dx=pad+p.x*w, dy=pad+p.y*h, dw=p.w*w, dh=p.h*h;
    const px=dx+dw*ax, py=dy+dh*ay;
    o.save();
    o.globalCompositeOperation="destination-out";
    o.fillStyle="#000";
    o.beginPath();
    o.rect(dx, dy, dw, dh);
    o.moveTo(px+7, py);
    o.arc(px, py, 7, 0, Math.PI*2);
    o.fill("evenodd");
    o.restore();
    o.save();
    o.translate(px, py);
    o.rotate(p.rot);
    o.drawImage(im, p.x*sw, p.y*sh, Math.max(1,p.w*sw), Math.max(1,p.h*sh), -dw*ax, -dh*ay, dw, dh);
    o.restore();
  }
  ctx.save();
  ctx.translate(x, yCenter);
  if (rotWhole) ctx.rotate(rotWhole);
  if (flip) ctx.scale(-1,1);
  ctx.drawImage(oc, 0, 0, ow, oh, -w/2-pad, -h/2-pad, ow, oh);
  ctx.restore();
  return true;
}
function hKidParts(girl, phase, wave){
  const step=Math.sin(phase||0);
  const arm=step*0.55 + (wave||0)*1.1;
  const nod=Math.sin((phase||0)*0.7)*0.08;
  if (girl){
    return [
      {x:0.20,y:0.72,w:0.26,h:0.26, ax:0.55, ay:0.05, rot: step*0.5},
      {x:0.52,y:0.74,w:0.34,h:0.26, ax:0.4, ay:0.05, rot:-step*0.5},
      {x:0.00,y:0.46,w:0.22,h:0.20, ax:0.85, ay:0.25, rot:-arm},
      {x:0.74,y:0.42,w:0.26,h:0.18, ax:0.12, ay:0.35, rot: arm},
      {x:0.12,y:0.00,w:0.70,h:0.34, ax:0.5, ay:0.92, rot: nod}
    ];
  }
  return [
    {x:0.16,y:0.64,w:0.26,h:0.36, ax:0.55, ay:0.06, rot: step*0.5},
    {x:0.55,y:0.62,w:0.28,h:0.32, ax:0.45, ay:0.06, rot:-step*0.5},
    {x:0.08,y:0.28,w:0.24,h:0.22, ax:0.8, ay:0.3, rot:-arm},
    {x:0.72,y:0.32,w:0.26,h:0.18, ax:0.12, ay:0.4, rot: arm},
    {x:0.22,y:0.00,w:0.55,h:0.30, ax:0.5, ay:0.9, rot: nod}
  ];
}
function hBernardParts(t, step, wag){
  return [
    {x:0.08,y:0.73,w:0.26,h:0.25, ax:0.5, ay:0.06, rot:(step||0)*0.5},
    {x:0.48,y:0.71,w:0.34,h:0.22, ax:0.4, ay:0.08, rot:-(step||0)*0.45},
    {x:0.00,y:0.00,w:0.42,h:0.46, ax:0.78, ay:0.90, rot: Math.sin((t||0)*2.5)*0.1},
    {x:0.68,y:0.52,w:0.32,h:0.20, ax:0.0, ay:0.55, rot: wag||0}
  ];
}
function hDrawBernard(x,y,flip,sx,sy,swim,t){
  const bob=Math.sin((t||0)*2.6)*1.5;
  const name = swim && sprReady("hopSwim") ? "hopSwim" : "hopBernard";
  if (sprReady(name)){
    const hh=(swim?62:78)*((sy||1));
    const ww=hh*(SPR[name].naturalWidth/Math.max(1,SPR[name].naturalHeight))*(sx||1);
    const yFeet=y+bob;
    const wag=Math.sin((t||0)*7.2)*0.55;
    const moving=!!(LH&&LH.dog&&LH.dog.hop);
    drawDrop(x, yFeet+5, Math.max(10, ww*0.28), 6);
    const parts = swim
      ? [{x:0.00,y:0.42,w:0.18,h:0.28, ax:0.95, ay:0.5, rot: wag}]
      : [{x:0.78,y:0.54,w:0.22,h:0.16, ax:0.0, ay:0.55, rot: wag}];
    hPose(name, x, yFeet-hh*0.46, ww, hh, flip, moving?Math.sin((t||0)*9)*0.04:0, parts);
    return;
  }
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(flip?-1:1, 1);
  ctx.scale((sx||1)*1.22, (sy||1)*1.22);
  ctx.fillStyle="rgba(16,32,20,.32)";
  ctx.beginPath(); ctx.ellipse(2, 6, 24, 8, 0,0,Math.PI*2); ctx.fill();
  if (swim){
    blob(ctx, 2, -8, 28, 13, 0.12, "#e3ac60", "#a0702c");
    blob(ctx, -6, -14, 22, 10, -0.08, "#3c342e", "#1a1614");
    orb(ctx, 18, -4, 6, "#fdfaf0", "#c9c0ac", false);
    blob(ctx, -26, -10, 10, 8, 0.4, "#d9a257", "#8f6224");
    orb(ctx, 22, -18, 12, "#584c42", "#211d1a", false);
    blob(ctx, 30, -16, 9, 6, 0.15, "#2c2724", "#100e0d");
    blob(ctx, 16, -30, 5, 10, -0.15, "#3c342e", "#1a1614");
    blob(ctx, 26, -30, 5, 10, 0.1, "#3c342e", "#1a1614");
    orb(ctx, 26, -20, 2.2, "#f6e3c2", "#140e08", false);
    ctx.fillStyle="#140e08"; ctx.beginPath(); ctx.arc(26.4,-19.4,1.1,0,Math.PI*2); ctx.fill();
  } else {
    limb(ctx,-12,-6,-14,6,8,"#c4883f","#8a5a24");
    limb(ctx,10,-6,12,6,8,"#c4883f","#8a5a24");
    limb(ctx,-4,-4,-6,5,7,"#dba95e","#a4752f");
    limb(ctx,16,-4,18,5,7,"#dba95e","#a4752f");
    blob(ctx, 2, -8, 22, 14, 0, "#e3ac60", "#a0702c");
    blob(ctx, -2, -16, 20, 11, -0.08, "#3c342e", "#1a1614");
    blob(ctx, 14, -6, 12, 12, 0, "#eec078", "#ac7e36");
    orb(ctx, 18, -2, 6, "#fdfaf0", "#c9c0ac", false);
    blob(ctx, -22, -12, 11, 9, 0.5, "#d9a257", "#8f6224");
    blob(ctx, 16, -22, 13, 12, 0, "#584c42", "#211d1a");
    blob(ctx, 10, -18, 7, 7, 0, "#c98d3f", "#8d5f24");
    blob(ctx, 26, -20, 9, 6, 0.12, "#2c2724", "#100e0d");
    blob(ctx, 12, -36, 6, 11, -0.12, "#3c342e", "#1a1614");
    blob(ctx, 22, -37, 6, 11, 0.08, "#3c342e", "#1a1614");
    blob(ctx, 22, -34, 3, 6, 0.08, "#7d5f45", "#3c342e");
    ctx.fillStyle="rgba(196,140,66,.9)";
    ctx.beginPath(); ctx.ellipse(14,-28,3,2,-0.3,0,Math.PI*2); ctx.fill();
    orb(ctx, 20, -24, 3.4, "#f6e3c2", "#9a7b52", false);
    ctx.fillStyle="#140e08"; ctx.beginPath(); ctx.arc(20.6,-23.4,1.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(19.6,-24.6,0.9,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#b5705c"; ctx.lineWidth=1.6;
    ctx.beginPath(); ctx.arc(24,-17,3.2,0.15,Math.PI-0.15); ctx.stroke();
  }
  ctx.restore();
}
function hDrawPaw(x,y,s){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.fillStyle="#ffe56a";
  ctx.beginPath(); ctx.ellipse(0,4,7,6,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-7,-4,3.4,4.2,-0.4,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-2,-8,3.2,4.4,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(4,-8,3.2,4.4,0.1,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(8,-3,3.4,4.2,0.4,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function hDrawKidArt(x,y,flip,sx,sy,girl,hopU){
  const hopping = hopU>0.12 && hopU<0.88;
  const bob = hopping ? Math.sin(Math.min(1,hopU)*Math.PI)*10 : 0;
  const hopName = girl ? "hopGiuliaHop" : "hopNicHop";
  const stand = girl ? "hopGiulia" : "hopNic";
  const name = (hopping && sprReady(hopName)) ? hopName : stand;
  if (hBlitActor(name, x, y+bob, hopping?106:100, flip, sx, sy, 0)) return;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(flip?-1:1, 1);
  ctx.scale(sx*1.42, sy*1.42);
  ctx.fillStyle="rgba(16,32,20,.3)";
  ctx.beginPath(); ctx.ellipse(0, 6, 16, 6, 0,0,Math.PI*2); ctx.fill();
  const swing = hopU ? Math.sin(hopU*Math.PI)*6 : 0;
  const skinL="#f3c299", skinD="#c08a56";
  const shirtL = girl ? "#d492a4" : "#9a7a90";
  const shirtD = girl ? "#a45d74" : "#6a4e64";
  const pantL = girl ? "#8a8f98" : "#3d6cb0";
  const pantD = girl ? "#4e545c" : "#1f3f78";
  limb(ctx,-8,-4,-10+swing,10,8,pantL,pantD);
  limb(ctx,8,-4,10-swing,10,8,pantL,pantD);
  blob(ctx, -10+swing, 12, 6, 3.5, 0, girl?"#e8e2d8":"#f2f2f2", "#b8b2a8");
  blob(ctx, 10-swing, 12, 6, 3.5, 0, girl?"#e8e2d8":"#f2f2f2", "#b8b2a8");
  blob(ctx, 0, -10, 16, 16, 0, shirtL, shirtD);
  limb(ctx,-14,-14,-18-swing,-2,7,skinL,skinD);
  limb(ctx,14,-14,18+swing,-2,7,skinL,skinD);
  if (girl){
    blob(ctx, -2, -28, 16, 16, 0, "#6b452a", "#3a2414");
    orb(ctx, 2, -30, 12, skinL, skinD, false);
    blob(ctx, 0, -40, 13, 7, 0, "#6b452a", "#3a2414");
    blob(ctx, -12, -24, 6, 12, 0.2, "#6b452a", "#3a2414");
    blob(ctx, 10, -22, 5, 11, -0.15, "#6b452a", "#3a2414");
  } else {
    orb(ctx, 2, -30, 12, skinL, skinD, false);
    blob(ctx, 1, -40, 12, 7, 0, "#4b3524", "#2a1c12");
    blob(ctx, -8, -34, 6, 8, 0.2, "#4b3524", "#2a1c12");
    blob(ctx, 10, -34, 5, 6, -0.1, "#4b3524", "#2a1c12");
  }
  ctx.fillStyle="#2b1d12";
  ctx.beginPath(); ctx.arc(5,-32,1.8,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(11,-32,1.8,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.7)";
  ctx.beginPath(); ctx.arc(4.4,-32.6,0.6,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(10.4,-32.6,0.6,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#b5705c"; ctx.lineWidth=1.7;
  ctx.beginPath(); ctx.arc(8,-26,3.4,0.2,Math.PI-0.2); ctx.stroke();
  ctx.restore();
}

function drawHop(){
  if (!LH) return;
  ctx.save();
  if (LH.shake){ ctx.translate((Math.random()-0.5)*LH.shake,(Math.random()-0.5)*LH.shake); }

  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,"#6ec0ff"); sky.addColorStop(.5,"#c5eaff"); sky.addColorStop(1,"#b7d98a");
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(255,255,255,.5)";
  for (let i=0;i<4;i++){
    const cx=((i*210 + LH.t*10)%(W+180))-90;
    const cy=40+i*16;
    ctx.beginPath(); ctx.ellipse(cx,cy,70,18,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx+28,cy+6,48,14,0,0,Math.PI*2); ctx.fill();
  }

  const r0 = Math.max(0, Math.floor(LH.camR-2.1));
  const r1 = Math.floor(LH.camR+12);

  // Tiles first, clipped to their own row, so nothing can bury cars.
  for (let r=r1;r>=r0;r--){
    const lane=hLane(r);
    for (let c=0;c<H_COLS;c++) hDrawTile(c,r,lane);
  }
  for (let r=r1;r>=r0;r--){
    const lane=hLane(r);
    for (const tcol of (lane.trees||[])){
      const p=hIso(tcol,r);
      hDrawTree(p.x, p.y+H_TH*0.28, (tcol + r) % 3);
    }
    if (lane.sprinklers){
      for (const sp of lane.sprinklers){
        const p=hIso(sp.c,r);
        hDrawSprinklerArt(p.x, p.y+H_TH*0.2, hSprayOn(sp,LH.t), LH.t, sp.phase);
      }
    }
    if (lane.type==="street"){
      for (const car of LH.cars){
        if ((car.row|0)!==r) continue;
        const p=hIso(car.col, car.row);
        hDrawCarArt(car, p.x, p.y+4);
      }
    }
    if (lane.type==="tracks"){
      const left=hIso(0.15, r), right=hIso(H_COLS-1.15, r);
      hDrawSignalArt(left.x, left.y+H_TH*0.2, !!lane.warn, LH.t);
      hDrawSignalArt(right.x, right.y+H_TH*0.2, !!lane.warn, LH.t);
      hDrawTrainArt(lane);
    }
    if (lane.type==="water"){
      for (const f of LH.floats){
        if ((f.row|0)!==r) continue;
        const p=hIso(f.col, f.row);
        hDrawFloatArt(f, p.x, p.y+6);
      }
    }
    for (const pk of LH.pickups){
      if (pk.taken || pk.row!==r) continue;
      const p=hIso(pk.c, pk.row);
      hDrawPickupArt(pk, p.x, p.y);
    }
    if (Math.round(LH.dog.r)===r){
      const p=hActorPos(LH.dog);
      const sq=hSquash(LH.dog);
      const ready=hFerryReady();
      const cool=Math.max(0, H_FERRY_CD-LH.sinceFerry);
      const fy=p.y+H_TH*0.28;
      if (LH.ferry){
        hDrawBernard(p.x, fy, LH.dog.face<0, sq.sx, sq.sy, true, LH.t);
      } else if (ready){
        const pulse=0.55+0.45*Math.sin(LH.pulse*2);
        ctx.save();
        ctx.globalAlpha=0.4+0.35*pulse;
        ctx.strokeStyle="#ffe56a"; ctx.lineWidth=5;
        ctx.beginPath(); ctx.ellipse(p.x, fy-28, 32, 38, 0,0,Math.PI*2); ctx.stroke();
        ctx.restore();
        hDrawBernard(p.x, fy, LH.dog.face<0, sq.sx, sq.sy, false, LH.t);
        hDrawPaw(p.x, fy-80, 0.95+0.12*pulse);
      } else {
        if (cool>0){
          ctx.save(); ctx.globalAlpha=0.62;
          hDrawBernard(p.x, fy, LH.dog.face<0, sq.sx, sq.sy, false, LH.t);
          ctx.restore();
          goldPanel(ctx, p.x-16, fy-74, 32, 22, 8);
          ctx.textAlign="center";
          ctx.font="700 13px Fredoka, system-ui, sans-serif";
          ctx.fillStyle="#ffe9b0";
          ctx.fillText(String(cool), p.x, fy-58);
        } else {
          hDrawBernard(p.x, fy, LH.dog.face<0, sq.sx, sq.sy, false, LH.t);
        }
      }
    }
    if (Math.round(LH.player.r)===r){
      const p=hActorPos(LH.player);
      const sq=hSquash(LH.player);
      const hopU=LH.player.hop?LH.player.hop.t:0;
      if (LH.bike>0){
        hDrawRider(p.x, p.y+H_TH*0.42, LH.player.face<0, H_CHAR!=="nic", LH.t*(LH.player.hop?16:6));
      } else {
        hDrawKidArt(p.x, p.y+H_TH*0.28, LH.player.face<0, sq.sx, sq.sy, H_CHAR!=="nic", hopU);
      }
    }
  }

  for (const rp of LH.ripples){
    ctx.strokeStyle="rgba(255,255,255,"+(rp.life*0.55)+")";
    ctx.lineWidth=2;
    ctx.beginPath(); ctx.ellipse(rp.x,rp.y, rp.r, rp.r*0.45, 0,0,Math.PI*2); ctx.stroke();
  }
  for (const p of LH.particles){
    ctx.globalAlpha=Math.max(0,p.life*2);
    ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  if (LH.flash>0){
    ctx.fillStyle="rgba("+LH.flashCol+","+(LH.flash*0.28)+")";
    ctx.fillRect(0,0,W,H);
  }
  ctx.restore();
  if (!POSTER) drawHopHUD();
}

function drawHopHUD(){
  goldPanel(ctx, 16, 12, 168, 64, 14);
  ctx.textAlign="left";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="#ffe9b0";
  ctx.fillText("ROWS", 30, 32);
  chunky(ctx, String(LH.score), 30, 58, 26, "#fff6c9", "#4a2408");
  goldPanel(ctx, W-176, 12, 160, 64, 14);
  ctx.textAlign="left";
  ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="#ffe9b0";
  ctx.fillText("BEST", W-162, 32);
  chunky(ctx, String(LH.best), W-162, 58, 26, "#fff6c9", "#4a2408");
  if (LH.bike>0){
    goldPanel(ctx, W/2-70, 12, 140, 44, 14);
    hDrawBike(W/2-38, 36, .55, LH.t*4);
    ctx.textAlign="left";
    chunky(ctx, "x"+LH.bike, W/2-12, 34, 20, "#9be5ff", "#4a2408", 700);
  }

  for (const s of LH.toasts){
    ctx.globalAlpha=Math.max(0, s.life);
    chunky(ctx, s.text, s.x, s.y, 22, s.color, "#2a1810");
  }
  ctx.globalAlpha=1;

  if (!LH.started){
    const pl=(Math.sin(LH.pulse)+1)/2;
    goldPanel(ctx, W/2-230, H-132, 460, 96, 18);
    ctx.globalAlpha=.75+pl*.25;
    chunky(ctx,"HOP TO START",W/2, H-86, 28, "#fff6c9", "#4a1f08", 700);
    ctx.globalAlpha=1;
    ctx.font="600 14px Fredoka, system-ui, sans-serif";
    ctx.fillStyle="#ffe9b0";
    ctx.textAlign="center";
    ctx.fillText("d-pad hops  ·  A / B  Bernard ferry  ·  tap to hop", W/2, H-58);
  }
}

function setHopChar(who){
  H_CHAR=who;
  const girl = who!=="nic";
  const src = girl ? "/art/spr-hop-giulia.png" : "/art/spr-hop-nic.png";
  const label = girl ? "Giulia" : "Nick";
  const g=document.getElementById("hopGiulia"), n=document.getElementById("hopNic");
  if (g) g.classList.toggle("chosen", girl);
  if (n) n.classList.toggle("chosen", !girl);
  const menu=document.getElementById("hopmenu");
  if (menu) menu.classList.toggle("nick", !girl);
  const hero=document.getElementById("hopHero");
  if (hero){
    if (hero.getAttribute("data-who")!==who){
      hero.setAttribute("data-who", who);
      hero.style.opacity="0";
      setTimeout(()=>{
        hero.src=src;
        hero.alt=label;
        hero.style.opacity="1";
      }, 70);
    } else {
      hero.alt=label;
      hero.style.opacity="1";
    }
  }
  const shot=document.querySelector("#hopmenu .shot");
  if (shot) shot.setAttribute("aria-label", label+" and Bernard hopping the park lanes");
}
function openHop(){
  bakeHopAtlas();
  hideAll();
  const el=document.getElementById("hopmenu");
  if (el) el.classList.add("on");
  setMark("hop");
  MODE="hop";
  setHopChar(H_CHAR);
  if (!LH){ LH=newHop(0); loadHopBest(); }
  LH.running=false; drawHop();
}
function startHop(){
  bakeHopAtlas();
  const best=LH?LH.best:0;
  LH=newHop(best);
  MODE="hop"; setMark("hop");
  hideAll();
  hLane(16);
  if (!ac) beep(1,.01);
  syncHud();
}

// ---------------------------------------------------------------- Catch with Bernard
let C=null;
const CATCH_FEET=608;
function newCatch(best){
  return {
    running:false, t:0, score:0, best:best||0, lives:3, combo:0, fever:0,
    spawn:0.8, beeT:6, mudT:4, windT:9, wind:0, windDir:1,
    pulse:0, hint:3.2, inv:0, pops:[], toasts:[], leaves:[],
    dog:{x:450, y:CATCH_FEET, vx:0, vy:0, on:true, face:1, step:0, wag:1, stun:0, land:0},
    balls:[], mud:[], bees:[],
    spr:[
      {x:210, ph:0.2, on:false},
      {x:690, ph:2.4, on:false}
    ],
    clouds:[
      {x:120,y:90,w:150,s:1},
      {x:420,y:60,w:190,s:.8},
      {x:700,y:110,w:140,s:1.1}
    ]
  };
}
function saveCatchBest(v){ try{ const o=+localStorage.getItem("catch_best")||0; if(v>o){ ARCADE_FLASH.catch=true; localStorage.setItem("catch_best",String(v)); } }catch(e){} }
function loadCatchBest(){ try{ const v=+localStorage.getItem("catch_best"); if(v&&C) C.best=v; }catch(e){} }
function catchToast(text,col,x,y){ C.toasts.push({text,col:col||"#fff6c9",x:x||W/2,y:y||150,life:1.05}); }
function catchHurt(why){
  if (C.inv>0 || !C.running) return;
  C.lives--; C.combo=0; C.fever=0; C.inv=1.05; C.dog.stun=0.45;
  sfx.yelp();
  catchToast(why,"#ff8a72", C.dog.x, C.dog.y-150);
  if (C.lives<=0) catchOver();
}
function catchOver(){
  if (!C.running) return;
  C.running=false;
  if (C.score>C.best){ C.best=C.score; saveCatchBest(C.best); }
  sfx.over();
  const over=document.getElementById("gameover");
  over.classList.remove("won","lost"); over.classList.add("lost");
  document.getElementById("overShot").style.backgroundImage="var(--ph-catch)";
  document.getElementById("overTitle").textContent = C.score>=400 ? "Good boy!" : C.score>=150 ? "Nice catches" : "The yard won";
  document.getElementById("finalLine").textContent =
    "Bernard banked "+C.score+" points. Best so far: "+C.best+". Jump the high ones, let the mud hit the grass, and stay out of the bees.";
  over.classList.add("on");
}
function catchJump(){
  if (!C || !C.running || C.dog.stun>0) return;
  if (C.dog.on){ C.dog.vy=-640; C.dog.on=false; sfx.flap(); }
}
function catchSpawnBall(){
  const r=Math.random();
  const kind = (C.score>40 && r<0.09) ? "gold" : r<0.42 ? "green" : "red";
  const fast = kind==="gold" ? 1.35 : kind==="green" ? 1.12 : 1;
  C.balls.push({
    x:rand(70,W-70), y:-24, kind, r: kind==="gold"?15:17,
    vx:rand(-40,40), vy:(78+Math.min(160,C.score*0.22))*fast, spin:rand(0,6)
  });
}
function updateCatch(dt){
  if (!C) return;
  C.t+=dt; C.pulse+=dt; C.hint=Math.max(0,C.hint-dt);
  C.dog.wag+=dt*(C.fever>0?16:9);
  for (const cl of C.clouds){ cl.x-=dt*(12+cl.s*8); if (cl.x<-200) cl.x=W+80; }
  for (const s of C.spr) s.on=Math.sin(C.t*1.35+s.ph)>0.15;
  if (!C.running) return;
  const d=C.dog;
  d.stun=Math.max(0,d.stun-dt);
  C.inv=Math.max(0,C.inv-dt);
  C.fever=Math.max(0,C.fever-dt);
  C.wind=Math.max(0,C.wind-dt);
  let dir=0;
  if (keys.has("ArrowLeft")||keys.has("KeyA")) dir-=1;
  if (keys.has("ArrowRight")||keys.has("KeyD")) dir+=1;
  if (STICK.x<-0.3) dir-=1; else if (STICK.x>0.3) dir+=1;
  const up=keys.has("ArrowUp")||keys.has("KeyW");
  if (up && !C.wasUp) catchJump();
  C.wasUp=up;
  if (pointer.down && Math.abs(dir)<0.1){
    const dx=pointer.x-d.x;
    d.vx = Math.abs(dx)<14 ? d.vx*0.8 : clamp(dx*6.5,-380,380);
  } else if (dir) d.vx=dir*(d.stun>0?120:360);
  else d.vx*=0.82;
  if (d.stun<=0){
    for (const s of C.spr){
      if (!s.on || !d.on) continue;
      if (Math.abs(d.x-s.x)<48) d.vx += (d.x<s.x?-1:1)*220*dt*8;
    }
  }
  d.vy += 1680*dt;
  d.x=clamp(d.x+d.vx*dt, 64, W-64);
  d.y+=d.vy*dt;
  if (d.y>=CATCH_FEET){
    if (!d.on) d.land=0.16;
    d.y=CATCH_FEET; d.vy=0; d.on=true;
  }
  d.land=Math.max(0,d.land-dt);
  if (Math.abs(d.vx)>40 && d.on){ d.step+=dt*Math.abs(d.vx)*0.03; d.face=d.vx>0?1:-1; }
  const cap=1+Math.min(3, Math.floor(C.score/140));
  C.spawn-=dt;
  if (C.spawn<=0 && C.balls.length<cap){
    catchSpawnBall();
    C.spawn=Math.max(0.38, 1.05-C.score/500);
  }
  C.beeT-=dt;
  if (C.beeT<=0){
    const fromL=Math.random()<0.5;
    C.bees.push({x:fromL?-30:W+30, y:rand(150,430), dir:fromL?1:-1, v:rand(150,230), t:0});
    C.beeT=rand(3.2, 6.2-Math.min(2.4,C.score/200));
  }
  C.mudT-=dt;
  if (C.mudT<=0){
    C.mud.push({x:rand(80,W-80), y:-20, vy:rand(150,210), vx:rand(-30,30), r:16, spin:0});
    C.mudT=rand(3.4, 6.5);
  }
  C.windT-=dt;
  if (C.windT<=0){
    C.wind=2.3; C.windDir=Math.random()<0.5?-1:1; C.windT=rand(11,16);
    catchToast(C.windDir<0?"WIND  ←":"WIND  →","#d7f4ff", W/2, 120);
    for (let i=0;i<10;i++) C.leaves.push({x:rand(0,W), y:rand(40,280), v:C.windDir*rand(80,160), life:2.2});
  }
  const gust=C.wind>0 ? C.windDir*70 : 0;
  const mouth={x:d.x+d.face*16, y:d.y-86, r:36};
  const body={x:d.x, y:d.y-48, r:30};
  for (const b of C.balls){
    b.spin+=dt*4; b.vx += gust*dt*1.4;
    for (const s of C.spr) if (s.on && Math.abs(b.x-s.x)<36 && b.y>180 && b.y<520) b.vx += (b.x<s.x?-1:1)*90*dt*6;
    b.x+=b.vx*dt; b.y+=b.vy*dt;
    if (!b.dead && Math.hypot(b.x-mouth.x, b.y-mouth.y)<mouth.r+b.r){
      b.dead=true;
      const mult=1+Math.min(4,Math.floor(C.combo/4))+(C.fever>0?1:0);
      const val=KINDS[b.kind].value*mult;
      C.score+=val; C.combo++;
      if (C.combo===8){ C.fever=6; catchToast("GOOD BOY!","#ffcf3a"); sfx.perfect(); }
      else if (C.combo%5===0) catchToast("x"+C.combo,"#c9f24d", b.x, b.y-20);
      sfx.pick(b.kind);
      catchToast("+"+val, KINDS[b.kind].rim, b.x, b.y-16);
      for (let i=0;i<8;i++) C.pops.push({x:b.x,y:b.y,vx:rand(-80,80),vy:rand(-140,-20),life:.5,col:KINDS[b.kind].rim});
    } else if (b.y>CATCH_FEET-6){
      b.dead=true; C.combo=0; C.fever=0;
      catchHurt("MISSED!");
    }
  }
  C.balls=C.balls.filter(b=>!b.dead && b.y<H+40);
  for (const m of C.mud){
    m.spin+=dt*3; m.x+= (m.vx+gust)*dt; m.y+=m.vy*dt;
    if (!m.dead && Math.hypot(m.x-mouth.x, m.y-mouth.y)<mouth.r+m.r){
      m.dead=true; sfx.squish(); catchHurt("MUD!");
    } else if (m.y>CATCH_FEET) m.dead=true;
  }
  C.mud=C.mud.filter(m=>!m.dead);
  for (const bee of C.bees){
    bee.t+=dt; bee.x+=bee.dir*bee.v*dt; bee.y+=Math.sin(bee.t*6)*18*dt;
    if (!bee.dead && C.inv<=0 && Math.hypot(bee.x-body.x, bee.y-body.y)<body.r+14){
      bee.dead=true; d.vx=bee.dir*260; catchHurt("BZZT!");
    }
  }
  C.bees=C.bees.filter(b=>!b.dead && b.x>-60 && b.x<W+60);
  for (const p of C.pops){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=300*dt; p.life-=dt; }
  C.pops=C.pops.filter(p=>p.life>0);
  for (const t of C.toasts) t.life-=dt;
  C.toasts=C.toasts.filter(t=>t.life>0);
  for (const lf of C.leaves){ lf.x+=lf.v*dt; lf.y+=20*dt; lf.life-=dt; }
  C.leaves=C.leaves.filter(lf=>lf.life>0);
}
const catchBg=document.createElement("canvas"); catchBg.width=W; catchBg.height=H;
let catchBaked=false;
function bakeCatchBg(){
  if (catchBaked) return;
  catchBaked=true;
  const g=catchBg.getContext("2d");
  const sky=g.createLinearGradient(0,0,0,520);
  sky.addColorStop(0,"#3aa0e0"); sky.addColorStop(.55,"#8fd0f2"); sky.addColorStop(1,"#e7f6c8");
  g.fillStyle=sky; g.fillRect(0,0,W,H);
  g.fillStyle="#ffe9a0";
  g.beginPath(); g.arc(760,78,36,0,Math.PI*2); g.fill();
  g.fillStyle="rgba(255,244,190,.35)";
  g.beginPath(); g.arc(760,78,58,0,Math.PI*2); g.fill();
  const hill=g.createLinearGradient(0,300,0,470);
  hill.addColorStop(0,"#7dbe4a"); hill.addColorStop(1,"#3e7a28");
  g.fillStyle=hill;
  g.beginPath(); g.moveTo(0,430); g.quadraticCurveTo(220,340,460,400); g.quadraticCurveTo(700,450,900,360); g.lineTo(900,520); g.lineTo(0,520); g.fill();
  g.fillStyle="#6b4a2a";
  for (let x=20;x<W;x+=46){
    g.fillRect(x,468,8,52);
    g.fillStyle="#d8c29a"; g.fillRect(x-16,462,40,10); g.fillStyle="#6b4a2a";
  }
  const lawn=g.createLinearGradient(0,500,0,H);
  lawn.addColorStop(0,"#8ed24a"); lawn.addColorStop(.4,"#4ea328"); lawn.addColorStop(1,"#2f7a1c");
  g.fillStyle=lawn; g.fillRect(0,500,W,H-500);
  g.strokeStyle="rgba(255,255,255,.18)"; g.lineWidth=2;
  for (let i=0;i<80;i++){
    const x=(i*97)%W, y=520+(i*53)%140;
    g.beginPath(); g.moveTo(x,y); g.lineTo(x+4,y-10); g.stroke();
  }
}
function drawCatchCloud(cl){
  ctx.save(); ctx.translate(cl.x, cl.y); ctx.scale(cl.s, cl.s);
  ctx.fillStyle="rgba(255,255,255,.92)";
  ctx.beginPath(); ctx.ellipse(0,0,70,28,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-30,-14,34,26,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(28,-12,40,24,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function drawCatchBee(b){
  ctx.save(); ctx.translate(b.x, b.y); ctx.scale(b.dir,1);
  const wing=Math.sin(b.t*30)*6;
  ctx.fillStyle="rgba(220,240,255,.75)";
  ctx.beginPath(); ctx.ellipse(-2,-10-wing,10,5,-.4,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6,-8-wing,8,4,.3,0,Math.PI*2); ctx.fill();
  const body=ctx.createLinearGradient(0,-8,0,8);
  body.addColorStop(0,"#ffe56a"); body.addColorStop(1,"#e0a020");
  ctx.fillStyle=body;
  ctx.beginPath(); ctx.ellipse(0,0,16,9,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#1c1408";
  ctx.fillRect(-6,-8,4,16); ctx.fillRect(2,-8,4,16);
  ctx.fillStyle="#2a1c10";
  ctx.beginPath(); ctx.moveTo(14,0); ctx.lineTo(22,3); ctx.lineTo(14,6); ctx.fill();
  ctx.restore();
}
function drawCatchMud(m){
  ctx.save(); ctx.translate(m.x,m.y); ctx.rotate(m.spin);
  const g=ctx.createRadialGradient(-4,-4,2,0,0,m.r);
  g.addColorStop(0,"#a97848"); g.addColorStop(1,"#5c3a22");
  ctx.fillStyle=g;
  ctx.beginPath(); ctx.ellipse(0,0,m.r,m.r*.86,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#3e2616";
  ctx.beginPath(); ctx.arc(-4,2,3.2,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(5,-2,2.4,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function drawCatchSprinkler(s){
  ctx.save(); ctx.translate(s.x, 548);
  ctx.fillStyle="#8d97a3";
  ctx.beginPath(); ctx.roundRect(-10,8,20,28,4); ctx.fill();
  ctx.fillStyle="#d5dde6";
  ctx.beginPath(); ctx.arc(0,6,9,0,Math.PI*2); ctx.fill();
  if (s.on){
    ctx.strokeStyle="rgba(180,230,255,.55)"; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(0,4,54,Math.PI*1.15,Math.PI*1.85); ctx.stroke();
    ctx.fillStyle="rgba(210,245,255,.8)";
    for (let i=0;i<7;i++){
      const a=Math.PI*1.2+i*0.12+Math.sin(C.t*8+i)*0.05;
      ctx.beginPath(); ctx.arc(Math.cos(a)*48, Math.sin(a)*36, 2.4, 0, Math.PI*2); ctx.fill();
    }
  }
  ctx.restore();
}
function drawCatchDog(){
  const d=C.dog;
  const hh=124, im=SPR.hopBernard;
  const ww=im&&im.naturalWidth? hh*(im.naturalWidth/im.naturalHeight) : 90;
  const bob=d.on && Math.abs(d.vx)>40 ? Math.abs(Math.sin(d.step))*5 : 0;
  const squash=d.land>0 ? 0.9 : (!d.on && d.vy<0 ? 1.06 : 1);
  const cy=d.y-hh/2+10-bob;
  if (C.inv>0 && Math.sin(C.t*30)>0) return;
  softShadow(ctx, d.x+8, CATCH_FEET+4, 36*(d.on?1:0.6), 9, .3);
  ctx.save();
  ctx.translate(d.x, cy);
  ctx.scale(squash, 1/squash);
  ctx.translate(-d.x, -cy);
  if (C.fever>0){
    ctx.shadowColor="#ffcf3a"; ctx.shadowBlur=18;
  }
  const lean=!d.on ? clamp(-d.vy*0.0004,-0.2,0.25)*d.face : d.vx*0.00015;
  if (typeof gaitDraw==="function" && d.on && Math.abs(d.vx)>30){
    gaitDraw("hopBernard", d.x, cy, ww, hh, d.face>0, {
      lean,
      keep:0.5,
      parts:[
        {x:0.76,y:0.50,w:0.22,h:0.22,ax:0,ay:0.55, rot:Math.sin(d.wag)*0.55},
        {x:0.12,y:0.76,w:0.26,h:0.20,ax:0.5,ay:0, rot:Math.sin(d.step)*0.4},
        {x:0.50,y:0.76,w:0.24,h:0.20,ax:0.4,ay:0, rot:-Math.sin(d.step)*0.35}
      ]
    });
  } else {
    drawSprC("hopBernard", d.x, cy, ww, hh, lean, d.face>0);
  }
  ctx.restore();
}
function drawCatchHUD(){
  goldPanel(ctx,16,12,168,64,14);
  ctx.textAlign="left"; ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="#ffe9b0"; ctx.fillText("SCORE",30,32);
  chunky(ctx,String(C.score),30,60,26,"#fff6c9","#4a2408");
  goldPanel(ctx,W-176,12,160,64,14);
  ctx.fillStyle="#ffe9b0"; ctx.fillText("BEST",W-162,32);
  chunky(ctx,String(C.best),W-162,60,26,"#fff6c9","#4a2408");
  for (let i=0;i<3;i++){
    ctx.fillStyle=i<C.lives?"#ff5a4a":"rgba(255,255,255,.25)";
    ctx.beginPath(); ctx.arc(40+i*22, 92, 7, 0, Math.PI*2); ctx.fill();
  }
  if (C.combo>1){
    chunky(ctx,"x"+C.combo, W/2, 48, 22, C.fever>0?"#ffcf3a":"#c9f24d", "#1f3a08");
  }
  if (C.fever>0){
    ctx.globalAlpha=.7+Math.sin(C.t*8)*.3;
    chunky(ctx,"GOOD BOY", W/2, 78, 18, "#fff6c9", "#6a3a08");
    ctx.globalAlpha=1;
  }
  if (C.hint>0 && C.running){
    ctx.globalAlpha=clamp(C.hint,0,1);
    goldPanel(ctx, W/2-230, H-86, 460, 58, 16);
    ctx.font="600 14px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#ffe9b0"; ctx.textAlign="center";
    ctx.fillText("Run with the d-pad  ·  jump with A  ·  dodge mud and bees", W/2, H-52);
    ctx.globalAlpha=1;
  }
  for (const t of C.toasts){
    ctx.globalAlpha=clamp(t.life,0,1);
    chunky(ctx,t.text,t.x,t.y,22,t.col,"#2a1810",700);
  }
  ctx.globalAlpha=1;
}
function drawCatch(){
  if (!C) return;
  bakeCatchBg();
  ctx.drawImage(catchBg,0,0);
  for (const cl of C.clouds) drawCatchCloud(cl);
  for (const lf of C.leaves){
    ctx.globalAlpha=clamp(lf.life,0,1); ctx.fillStyle="#7fbf45";
    ctx.beginPath(); ctx.ellipse(lf.x, lf.y, 5, 3, lf.x*.01, 0, Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  for (const s of C.spr) drawCatchSprinkler(s);
  for (const m of C.mud) drawCatchMud(m);
  for (const b of C.balls){
    if (!drawBallSpr(ctx,b.kind,b.x,b.y,b.r,b.spin)){
      const k=KINDS[b.kind];
      orb(ctx,b.x,b.y,b.r,k.light,k.dark);
    }
  }
  for (const bee of C.bees) drawCatchBee(bee);
  drawCatchDog();
  for (const p of C.pops){
    ctx.globalAlpha=clamp(p.life*2,0,1); ctx.fillStyle=p.col;
    ctx.beginPath(); ctx.arc(p.x,p.y,3.2,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  if (!POSTER) drawCatchHUD();
  if (glare && !POSTER) drawGlass();
}
function openCatch(){
  hideAll();
  if (catchEl) catchEl.classList.add("on");
  setMark("catch");
  MODE="catch";
  if (!C){ C=newCatch(0); loadCatchBest(); }
  C.running=false;
  drawCatch();
}
function startCatch(){
  const best=C?C.best:0;
  C=newCatch(best);
  loadCatchBest();
  C.running=true; C.hint=3.4;
  MODE="catch"; setMark("catch");
  hideAll();
  if (!ac) beep(1,.01);
  syncHud();
}

// ---------------------------------------------------------------- Bernard Hides the Ball
// Bernard hides the red, green and gold balls. He names one. Find that cup.
let CU=null;
const cupsEl=document.getElementById("cupsmenu");
const cupRand=(a,b)=>a+Math.random()*(b-a);
function newCups(best){
  return { best:best||0, score:0, lives:3, round:0, running:false, over:false, overT:0,
    phase:"call", phaseT:0, cups:[], target:"gold", sel:0, swaps:[], swapT:0,
    hit:false, held:{}, pops:[], shake:0, cheer:"" };
}
function loadCupsBest(){ try{ if(CU) CU.best=+localStorage.getItem("cups_best")||0; }catch(e){} }
function saveCupsBest(v){ try{ const o=+localStorage.getItem("cups_best")||0; if(v>o){ ARCADE_FLASH.cups=true; localStorage.setItem("cups_best",String(v)); } }catch(e){} }
function cupsCount(round){ return round<2 ? 3 : round<5 ? 4 : 5; }
function cupsPlace(n){
  const gap = n<=3 ? 200 : n===4 ? 168 : 142;
  const left = (W-(n-1)*gap)/2;
  const xs=[]; for(let i=0;i<n;i++) xs.push(left+i*gap);
  return xs;
}
function cupsBeginRound(){
  const n=cupsCount(CU.round);
  const kinds=["red","green","gold"];
  const target=kinds[Math.floor(Math.random()*3)];
  const decoys = CU.round===0 ? 0 : CU.round<3 ? 1 : 2;
  const xs=cupsPlace(n);
  const cups=xs.map((x,i)=>({i, x, home:x, y:560, lift:1, ball:null, hop:0}));
  const free=cups.map((_,i)=>i);
  const take=()=>free.splice(Math.floor(Math.random()*free.length),1)[0];
  cups[take()].ball=target;
  const others=kinds.filter(k=>k!==target);
  for(let d=0;d<decoys && free.length;d++) cups[take()].ball=others[d%others.length];
  const swaps=[];
  let a=0;
  const nSwap=REDUCED ? 1 : 2+Math.min(5, CU.round);
  for(let s=0;s<nSwap;s++){
    let b=(a+1+Math.floor(Math.random()*(n-1)))%n;
    if(b===a) b=(a+1)%n;
    swaps.push([a,b]); a=b;
  }
  CU.cups=cups; CU.target=target; CU.sel=cups.findIndex(c=>c.ball===target);
  CU.swaps=swaps; CU.swapT=0; CU.hit=false; CU.cheer="";
  CU.phase="call"; CU.phaseT=0;
  try{ beep(520,.08,"triangle",.04); }catch(e){}
}
function cupsEase(t){ return t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2; }
function cupsByX(){ return CU.cups.slice().sort((a,b)=>a.x-b.x); }
function cupsNudge(dir){
  const row=cupsByX();
  let i=row.findIndex(c=>c.i===CU.sel);
  if(i<0) i=0;
  i=clamp(i+dir,0,row.length-1);
  CU.sel=row[i].i;
  try{ beep(440,.04,"square",.03); }catch(e){}
}
function cupsConfirm(){
  if(!CU || CU.over || CU.phase!=="pick") return;
  const c=CU.cups.find(q=>q.i===CU.sel);
  CU.hit=!!(c && c.ball===CU.target);
  CU.phase="reveal"; CU.phaseT=0;
  if(CU.hit){
    const add=100+CU.round*25;
    CU.score+=add; CU.cheer="+"+add;
    if(CU.score>CU.best){ CU.best=CU.score; saveCupsBest(CU.best); }
    try{ beep(660,.07,"square",.05); setTimeout(()=>beep(880,.1,"square",.05),90); }catch(e){}
    for(let i=0;i<14;i++) CU.pops.push({x:c.x+cupRand(-20,20), y:c.y-40, vx:cupRand(-80,80), vy:cupRand(-220,-80), life:0.8, col:KINDS[CU.target].rim});
  } else {
    CU.lives--;
    try{ beep(180,.18,"sawtooth",.05); }catch(e){}
    CU.shake=.35;
  }
}
function cupsEdge(name, down){
  const was=!!CU.held[name]; CU.held[name]=down; return down && !was;
}
function cupsPointer(p){
  if(!CU) return;
  if(CU.over){ if(CU.overT>.55) startCups(); return; }
  if(CU.phase!=="pick") return;
  let best=null, bd=78;
  for(const c of CU.cups){
    const d=Math.hypot(p.x-c.x, p.y-(c.y-36));
    if(d<bd){ bd=d; best=c; }
  }
  if(!best) return;
  CU.sel=best.i;
  cupsConfirm();
}
function updateCups(dt){
  if(!CU.running) return;
  CU.phaseT+=dt; CU.t=(CU.t||0)+dt;
  if(CU.shake>0) CU.shake=Math.max(0, CU.shake-dt);
  for(let i=CU.pops.length-1;i>=0;i--){
    const q=CU.pops[i]; q.life-=dt; q.x+=q.vx*dt; q.y+=q.vy*dt; q.vy+=420*dt;
    if(q.life<=0) CU.pops.splice(i,1);
  }
  if(CU.over){
    CU.overT+=dt;
    const go=keys.has("Space")||keys.has("Enter")||keys.has("KeyX");
    if(CU.overT>.55 && cupsEdge("go", go)) startCups();
    return;
  }
  const go=keys.has("Space")||keys.has("Enter")||keys.has("KeyX")||keys.has("ArrowUp")||keys.has("KeyW");
  if(CU.phase==="pick"){
    if(cupsEdge("l", keys.has("ArrowLeft")||keys.has("KeyA"))) cupsNudge(-1);
    if(cupsEdge("r", keys.has("ArrowRight")||keys.has("KeyD"))) cupsNudge(1);
    if(cupsEdge("go", go)) cupsConfirm();
  } else CU.held.go=go;
  const showFor=Math.max(.55, 1.35-CU.round*.08);
  if(CU.phase==="call" && CU.phaseT>1.05){ CU.phase="show"; CU.phaseT=0; }
  else if(CU.phase==="show" && CU.phaseT>showFor){ CU.phase="close"; CU.phaseT=0; }
  else if(CU.phase==="close" && CU.phaseT>.42){ CU.phase="shuffle"; CU.phaseT=0; CU.swapT=0; CU.sel=0; }
  else if(CU.phase==="shuffle"){
    const dur=REDUCED ? .16 : Math.max(.34, .82-CU.round*.05);
    const pair=CU.swaps[0];
    if(!pair){
      const row=cupsByX();
      CU.sel=row.length?row[0].i:0;
      CU.phase="pick"; CU.phaseT=0; CU.held={};
      return;
    }
    CU.swapT+=dt;
    const t=clamp(CU.swapT/dur,0,1), e=cupsEase(t);
    const A=CU.cups[pair[0]], B=CU.cups[pair[1]];
    if(!A._sx){ A._sx=A.home; B._sx=B.home; }
    A.x=lerp(A._sx, B._sx, e); B.x=lerp(B._sx, A._sx, e);
    const hop=Math.sin(t*Math.PI)*(REDUCED?8:34);
    A.hop=hop; B.hop=-hop*.35;
    if(t>=1){
      const ah=A._sx; A.home=B._sx; B.home=ah; A.x=A.home; B.x=B.home; A.hop=B.hop=0;
      delete A._sx; delete B._sx;
      CU.swaps.shift(); CU.swapT=0;
      try{ beep(300+CU.round*20,.04,"square",.025); }catch(e){}
    }
  }
  else if(CU.phase==="reveal" && CU.phaseT>1.05){
    if(CU.hit){ CU.round++; cupsBeginRound(); }
    else if(CU.lives<=0){ CU.over=true; CU.overT=0; CU.running=true; try{ beep(140,.3,"triangle",.06); }catch(e){} }
    else cupsBeginRound();
  }
  for(const c of CU.cups){
    let goal=0;
    if(CU.phase==="call"||CU.phase==="show") goal=1;
    else if(CU.phase==="reveal"){
      if(c.i===CU.sel) goal=1;
      else if(!CU.hit && c.ball===CU.target && CU.phaseT>.28) goal=1;
    }
    c.lift=lerp(c.lift, goal, 1-Math.pow(.001, dt));
  }
}
function cupsBall(c,x,y,r){
  if(drawBallSpr(ctx, c.ball, x, y, r, CU.t||0)) return;
  const k=KINDS[c.ball];
  ctx.fillStyle=k.rim; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#2b1a10"; ctx.lineWidth=3; ctx.stroke();
}
function drawOneCup(c, hot){
  const x=c.x, up=c.lift*62+(c.hop||0);
  ctx.save();
  ctx.fillStyle="rgba(40,24,10,.28)";
  ctx.beginPath(); ctx.ellipse(x, c.y+8, 40, 10, 0, 0, Math.PI*2); ctx.fill();
  if(c.ball && c.lift>.2) cupsBall(c, x, c.y-18, 20);
  ctx.translate(x, c.y-up);
  if(hot){ ctx.strokeStyle="#ffcf3a"; ctx.lineWidth=6; ctx.beginPath(); ctx.ellipse(0, 16, 52, 16, 0, 0, Math.PI*2); ctx.stroke(); }
  ctx.fillStyle=hot?"#fff8df":"#f3ecdf";
  ctx.strokeStyle="#2b1a10"; ctx.lineWidth=4; ctx.lineJoin="round";
  ctx.beginPath();
  ctx.moveTo(-48,-4); ctx.lineTo(-32,-86); ctx.quadraticCurveTo(0,-108,32,-86); ctx.lineTo(48,-4); ctx.quadraticCurveTo(0,16,-48,-4);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0,-2,48,15,0,0,Math.PI*2);
  ctx.fillStyle="#fff6c9"; ctx.fill(); ctx.stroke();
  ctx.strokeStyle="#e2a21a"; ctx.lineWidth=5;
  ctx.beginPath(); ctx.moveTo(-36,-48); ctx.lineTo(36,-48); ctx.stroke();
  ctx.restore();
}
function cupsLabel(text,x,y,size,fill,align){
  ctx.font="700 "+size+"px Fredoka, system-ui, sans-serif";
  ctx.textAlign=align||"center"; ctx.textBaseline="middle";
  ctx.lineWidth=Math.max(4, size/6); ctx.strokeStyle="#2b1a10"; ctx.strokeText(text,x,y);
  ctx.fillStyle=fill||"#fff6c9"; ctx.fillText(text,x,y);
}
function drawCupsBernard(){
  if(sprReady("hopBernard")){
    const im=SPR.hopBernard, h=188, w=h*(im.naturalWidth/im.naturalHeight);
    ctx.drawImage(im, 8, 372, w, h);
    return;
  }
  ctx.save(); ctx.translate(96, 455);
  ctx.fillStyle="#c9844a"; ctx.strokeStyle="#2b1a10"; ctx.lineWidth=4;
  ctx.beginPath(); ctx.ellipse(0, 28, 28, 22, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, 32, 28, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle="#1a120c";
  ctx.beginPath(); ctx.moveTo(-18,-10); ctx.lineTo(-30,-46); ctx.lineTo(-6,-16); ctx.fill();
  ctx.beginPath(); ctx.moveTo(18,-10); ctx.lineTo(30,-46); ctx.lineTo(6,-16); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 8, 14, 11, 0, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle="#f0472f"; ctx.beginPath(); ctx.ellipse(5, 14, 6, 3.5, .4, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(-9,-2,3.4,0,Math.PI*2); ctx.arc(9,-2,3.4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#1a120c"; ctx.beginPath(); ctx.arc(-9,-2,1.7,0,Math.PI*2); ctx.arc(9,-2,1.7,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function drawCups(){
  if(!CU) return;
  ctx.save();
  if(CU.shake>0){ ctx.translate(Math.sin(CU.shake*80)*6, 0); }
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,"#7ec0ee"); sky.addColorStop(.55,"#ffe7a8"); sky.addColorStop(1,"#6aaa4a");
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);
  ctx.fillStyle="#3f8a3a"; ctx.fillRect(0,560,W,H-560);
  ctx.fillStyle="#c9844a";
  ctx.beginPath(); ctx.roundRect(70,548,W-140,28,14); ctx.fill();
  ctx.strokeStyle="#6a3e22"; ctx.lineWidth=4; ctx.stroke();
  drawCupsBernard();
  const k=KINDS[CU.target]||KINDS.gold;
  ctx.fillStyle="rgba(255,246,201,.94)";
  ctx.strokeStyle="#2b1a10"; ctx.lineWidth=4;
  ctx.beginPath(); ctx.roundRect(250,28,400,78,18); ctx.fill(); ctx.stroke();
  const say = CU.over ? "He kept that one!" : CU.phase==="pick" ? "Which cup?" : CU.phase==="reveal" ? (CU.hit?"YES! That's it!":"Not that one!") : "Find the "+k.label+" ball!";
  cupsLabel(say, 450, 68, 28, "#2b1a10");
  if(!CU.over && (CU.phase==="call"||CU.phase==="show")){
    cupsBall({ball:CU.target}, 610, 66, 22);
  }
  for(const c of CU.cups) drawOneCup(c, CU.phase==="pick" && c.i===CU.sel);
  if(CU.cheer){ cupsLabel(CU.cheer, W/2, 250, 42, "#ffcf3a"); }
  for(const q of CU.pops){ ctx.globalAlpha=clamp(q.life*2,0,1); ctx.fillStyle=q.col; ctx.beginPath(); ctx.arc(q.x,q.y,6,0,Math.PI*2); ctx.fill(); }
  ctx.globalAlpha=1;
  if(!POSTER){
    cupsLabel(String(CU.score).padStart(6,"0"), 28, 36, 22, "#fff6c9", "left");
    cupsLabel("BEST "+CU.best, 28, 64, 14, "#ffe08a", "left");
    let hx=W-36;
    for(let i=0;i<3;i++){
      ctx.beginPath(); ctx.arc(hx, 40, 12, 0, Math.PI*2);
      ctx.fillStyle=i<CU.lives?"#f0472f":"rgba(0,0,0,.25)"; ctx.fill();
      ctx.strokeStyle="#2b1a10"; ctx.lineWidth=3; ctx.stroke();
      hx-=32;
    }
    cupsLabel("ROUND "+(CU.round+1), W/2, 150, 16, "#fff6c9");
  }
  if(CU.over && !POSTER){
    ctx.fillStyle="rgba(18,10,6,.55)"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#fff6c9"; ctx.strokeStyle="#2b1a10"; ctx.lineWidth=5;
    ctx.beginPath(); ctx.roundRect(W/2-230, 200, 460, 220, 22); ctx.fill(); ctx.stroke();
    cupsLabel("BALL KEPT", W/2, 250, 36, "#f0472f");
    cupsLabel("Score "+CU.score, W/2, 304, 22, "#2b1a10");
    if(CU.score>=CU.best && CU.score>0) cupsLabel("NEW BEST!", W/2, 340, 18, "#d99406");
    if(Math.floor((CU.t||0)*2)%2===0) cupsLabel("Press A to play again", W/2, 384, 16, "#2b1a10");
  }
  ctx.restore();
  if(glare && !POSTER) drawGlass();
}
function openCups(){
  hideAll();
  if(cupsEl) cupsEl.classList.add("on");
  setMark("cups");
  MODE="cups";
  if(!CU){ CU=newCups(0); loadCupsBest(); }
  CU.running=false;
  if(!CU.cups.length){
    CU.round=1; cupsBeginRound(); CU.phase="show"; CU.phaseT=1;
  }
  drawCups();
}
function startCups(){
  const best=CU?CU.best:0;
  CU=newCups(best); loadCupsBest();
  CU.running=true;
  cupsBeginRound();
  MODE="cups"; setMark("cups");
  hideAll();
  if(!ac) beep(1,.01);
  syncHud();
}
function makeCupsPoster(){
  const keep=CU, keepMode=MODE;
  CU=newCups(0); CU.round=1; cupsBeginRound();
  CU.phase="show"; CU.phaseT=1;
  for(const c of CU.cups) c.lift = c.ball==="gold" ? 1 : .15;
  CU.target="gold";
  POSTER=true;
  try{ drawCups(); document.documentElement.style.setProperty("--ph-cups","url("+cv.toDataURL("image/jpeg",.82)+")"); }catch(e){}
  POSTER=false; CU=keep; MODE=keepMode;
}

// ---------------------------------------------------------------- loop
let last=performance.now();
let frameErr=0;
let PAUSED=false;
let lastPlaying="";
function frame(now){
  gpTick++;
  const dt=Math.min((now-last)/1000,.05); last=now;
  try{
    pollGamepad();
    const pl = gameRunning() ? "1" : "0";
    if (pl!==lastPlaying){ lastPlaying=pl; document.body.dataset.playing=pl; syncHud(); }
    musicTick();
    const d = PAUSED ? 0 : dt;
    const onHome = homeEl && homeEl.classList.contains("on");
    tickCarousel(dt);
    if (onHome){
      pollGamepad();
    } else {
      if (PAUSED) pollGamepad();
      if (MODE==="tita"){ if (T){ if(!PAUSED) updateTita(d); drawTita(); } }
      else if (MODE==="flap"){ if (F){ if(!PAUSED) updateFlap(d); drawFlap(); } }
      else if (MODE==="paddle"){ if (P){ if(!PAUSED) updatePaddle(d); drawPaddle(); } }
      else if (MODE==="air"){ if (A){ if(!PAUSED) updateAir(d); drawAir(); } }
      else if (MODE==="hop"){ if (LH){ if(!PAUSED) updateHop(d); drawHop(); } }
      else if (MODE==="jeep"){ if (J){ if(!PAUSED) updateJeep(d); drawJeep(); } }
      else if (MODE==="memo"){ if (M){ if(!PAUSED) updateMemo(d); drawMemo(); } }
      else if (MODE==="cups"){ if (CU){ if(!PAUSED) updateCups(d); drawCups(); } }
      else if (MODE==="catch"){ if (C){ if(!PAUSED) updateCatch(d); drawCatch(); } }
      else if (MODE==="bba"){ /* Bernard's Big Adventure draws on its own canvas */ }
      else if (MODE==="brt"){ /* Bernard's Road Trip draws on its own canvas */ }
      else if (MODE==="keep" || MODE==="park" || MODE==="bingo" || MODE==="mystery" || MODE==="bman" || MODE==="cabin"){ /* Keep-Away and the Park draw on their own canvases */ }
      else { if (G){ if(!PAUSED) update(d); draw(); } }
    }
  }catch(err){
    // never let one bad frame stop the loop — the TV would just freeze
    if (frameErr++ < 3 && window.console) console.error("frame error:",err);
  }
  requestAnimationFrame(frame);
}

const homeEl=document.getElementById("home");
const menuEl=document.getElementById("menu");
const titaEl=document.getElementById("titamenu");
const flapEl=document.getElementById("flapmenu");
const memoEl=document.getElementById("memomenu");
const catchEl=document.getElementById("catchmenu");
const padEl=document.getElementById("paddlemenu");
const airEl=document.getElementById("airmenu");
const hopEl=document.getElementById("hopmenu");
const jeepEl=document.getElementById("jeepmenu");
const pauseEl=document.getElementById("pause");
const overEl=document.getElementById("gameover");


// ================================================================
//  BERNARD SAYS  —  updated cabinet build
// ================================================================
let M=null;
function drawPaintBernard(x,y){
  ctx.save(); ctx.translate(x,y);
  ctx.fillStyle="#1a120e";
  ctx.beginPath(); ctx.ellipse(8,36,34,16,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#c47a3a"; ctx.beginPath(); ctx.ellipse(0,18,28,16,-.2,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#1a120e"; ctx.beginPath(); ctx.ellipse(-6,16,16,12,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(18,6,16,14,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#c47a3a"; ctx.beginPath(); ctx.ellipse(22,2,10,9,.2,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#1a120e";
  ctx.beginPath(); ctx.moveTo(12,-6); ctx.lineTo(4,-22); ctx.lineTo(22,-4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(28,-4); ctx.lineTo(36,-20); ctx.lineTo(34,2); ctx.fill();
  ctx.fillStyle="#fff6c9"; ctx.beginPath(); ctx.arc(26,2,2,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#1a120e"; ctx.beginPath(); ctx.arc(27,2,1,0,Math.PI*2); ctx.fill();
  const wag=Math.sin((M?M.t:0)*6)*(M&&M.mood==="happy"?16:8);
  ctx.strokeStyle="#c47a3a"; ctx.lineWidth=6; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(-24,14); ctx.quadraticCurveTo(-36,8+wag,-30,-8+wag); ctx.stroke();
  ctx.restore();
}
const Music={
  on:true, timer:null, next:0, i:0,
  melody:[0,4,7,12,7,4,0,-5, 2,5,9,14,9,5,2,-3],
  bass:[0,-12,7,-12, 2,-10,5,-10],
  tempo(){ return 96+clamp(M?M.seq.length:0,0,20)*5; },
  start(){ if (this.timer) return; ensureAC(); if (!ac) return; this.next=ac.currentTime+.05; this.i=0; this.timer=setInterval(()=>this.tick(),60); },
  stop(){ if (this.timer){ clearInterval(this.timer); this.timer=null; } },
  tick(){
    if (!audioOn || !ac || !M || M.over) return;
    const beat=60/this.tempo()/2;
    while (this.next < ac.currentTime+.18){
      const t=this.next, i=this.i;
      const n=this.melody[i%this.melody.length];
      if (M.phase!=="show") beep(440*Math.pow(2,(n+3)/12), beat*1.6, "triangle", .018, t);
      if (i%2===0){ const b=this.bass[(i/2)%this.bass.length]; beep(110*Math.pow(2,(b+3)/12), beat*2.2, "sine", .03, t); }
      if (M.party>0 && i%2===1) beep(1760, .03, "square", .012, t);
      this.next+=beat; this.i++;
    }
  }
};
function memoPollPad(){
  const pads=navigator.getGamepads?navigator.getGamepads():[];
  let gp=null; for (let i=0;i<pads.length;i++) if (pads[i]) gp=pads[i];
  if (!gp) return;
  const b=gp.buttons, DEAD=.42, ax=gp.axes[0]||0, ay=gp.axes[1]||0;
  memoPadInput(b, gpBtn(b,12)||ay<-DEAD, gpBtn(b,13)||ay>DEAD, gpBtn(b,14)||ax<-DEAD, gpBtn(b,15)||ax>DEAD);
}
function drawMemoOver(){
  ctx.save();
  const a=clamp(M.overT*2,0,1);
  // dim the room but leave the pad bright: Bernard replays the run on it
  ctx.fillStyle="rgba(8,4,16,"+(.66*a)+")"; ctx.fillRect(0,0,W,MEMO_PAD.y-MEMO_PAD.h/2-16); ctx.fillRect(0,MEMO_PAD.y+MEMO_PAD.h/2+16,W,H);
  ctx.fillStyle="rgba(8,4,16,"+(.35*a)+")"; ctx.fillRect(0,MEMO_PAD.y-MEMO_PAD.h/2-16,W,MEMO_PAD.h+32);
  const pop=1-Math.pow(1-clamp(M.overT*1.6,0,1),3), cy=150;
  ctx.translate(W/2,cy); ctx.scale(pop,pop); ctx.translate(-W/2,-cy);
  goldPanel(ctx, W/2-300, cy-118, 600, 236, 18);
  ctx.textAlign="center";
  chunky(ctx, M.overTitle||"He got you", W/2, cy-66, 32, "#fff6c9", "#4a2408");
  ctx.font="600 15px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#ffe9b0";
  const words=(M.overLine||"").split(" ");
  let line="", y=cy-34;
  for (const w of words){
    const next=line?line+" "+w:w;
    if (ctx.measureText(next).width>540){ ctx.fillText(line,W/2,y); y+=20; line=w; }
    else line=next;
  }
  if (line) ctx.fillText(line,W/2,y);
  // stat chips
  const chips=[["ROUND",String(M.score)],["BEST",String(M.best)],["FASTEST",M.fastest?M.fastest.toFixed(2)+"s":"—"],["BONES USED",String(M.bonesUsed)]];
  const cw=128, x0=W/2-(chips.length*cw)/2+cw/2;
  chips.forEach((c,i)=>{
    const cx=x0+i*cw;
    ctx.fillStyle="rgba(0,0,0,.28)"; ctx.beginPath(); ctx.roundRect(cx-56,cy+14,112,52,10); ctx.fill();
    ctx.font="600 10px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#ffe9b0"; ctx.fillText(c[0],cx,cy+31);
    chunky(ctx,c[1],cx,cy+56,20,"#fff6c9","#4a2408");
  });
  ctx.font="600 12px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#ffe9b0";
  ctx.fillText("Watch the pad: Bernard replays the run, and the one you missed glows red",W/2,cy+88);
  ctx.globalAlpha=.7+Math.sin(M.t*5)*.3;
  chunky(ctx,"PRESS ANY BUTTON", W/2, cy+112, 18, "#ffcf3a", "#4a2408");
  ctx.restore();
}
function startSays(){
  const keep=M?M.best:0;
  M=newMemo(keep);
  loadMemoBest();
  M.record=M.best||0; M.broke=false;
  Music.stop();
}

// ================================================================
//  BERNARD SAYS  —  Simon on an SNES pad. He barks a run of buttons,
//  you press them back. One more each round; a wrong press ends it…
//  unless you have a bone. Every 5 rounds earns one (free do-over).
// ================================================================
const memoPick=a=>a[Math.floor(Math.random()*a.length)];
// ---- memo-local helpers (kept inside this block so the arcade can take the whole block as one piece)
function memoBubble(x,y,b,bgc,fgc){
  ctx.save(); ctx.globalAlpha=clamp(b.life,0,1);
  const pop=b.pop!==undefined ? 1-Math.pow(1-clamp(b.pop,0,1),3) : 1; // little pop-in
  ctx.translate(x,y+13); ctx.scale(pop,pop); ctx.translate(-x,-(y+13));
  ctx.font="700 15px Fredoka, system-ui, sans-serif";
  const tw=ctx.measureText(b.text).width;
  ctx.strokeStyle="#2b1a10"; ctx.lineWidth=2.5; ctx.lineJoin="round";
  ctx.beginPath(); ctx.roundRect(x-tw/2-12,y-2,tw+24,30,11); ctx.moveTo(x-8,y+27); ctx.lineTo(x-14,y+40); ctx.lineTo(x+6,y+27); ctx.stroke();
  ctx.fillStyle=bgc; ctx.beginPath(); ctx.roundRect(x-tw/2-12,y-2,tw+24,30,11); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x-9,y+26); ctx.lineTo(x-14,y+39); ctx.lineTo(x+7,y+26); ctx.fill(); // tail
  ctx.fillStyle=fgc; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(b.text,x,y+13); ctx.restore();
}
function memoDrawBone(c,x,y,s,col,outline){
  c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle=col; c.strokeStyle=outline||"#4a2408"; c.lineWidth=2.2; c.lineJoin="round";
  c.beginPath(); c.roundRect(-9,-3,18,6,3); c.fill(); c.stroke();
  for (const sx of [-1,1]) for (const sy of [-1,1]){ c.beginPath(); c.arc(sx*9,sy*3.2,4,0,Math.PI*2); c.fill(); c.stroke(); }
  c.fillStyle=col; c.beginPath(); c.roundRect(-9,-3,18,6,3); c.fill();
  c.restore();
}
function memoDrawPaw(c,x,y,s,col){
  c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=col;
  c.beginPath(); c.ellipse(0,6,9,7,0,0,Math.PI*2); c.fill();
  for (const [tx,ty] of [[-9,-4],[-3,-9],[4,-9],[10,-4]]){ c.beginPath(); c.ellipse(tx,ty,3.4,4,0,0,Math.PI*2); c.fill(); }
  c.restore();
}
function memoWoof(){ // a quick noisy "ruff"
  if (!audioOn) return;
  try{
    if (!ac) beep(1,.01); if (!ac) return;
    const t0=ac.currentTime, n=ac.createBufferSource(), buf=ac.createBuffer(1,ac.sampleRate*.14,ac.sampleRate), d=buf.getChannelData(0);
    for (let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);
    n.buffer=buf; const f=ac.createBiquadFilter(); f.type="bandpass"; f.frequency.setValueAtTime(420,t0); f.frequency.exponentialRampToValueAtTime(190,t0+.13); f.Q.value=2;
    const g=ac.createGain(); g.gain.setValueAtTime(.35,t0); g.gain.exponentialRampToValueAtTime(.001,t0+.15);
    n.connect(f); f.connect(g); g.connect(ac.destination); n.start(t0); n.stop(t0+.15);
    const o=ac.createOscillator(), og=ac.createGain(); o.type="square"; o.frequency.setValueAtTime(150,t0); o.frequency.exponentialRampToValueAtTime(95,t0+.12);
    og.gain.setValueAtTime(.05,t0); og.gain.exponentialRampToValueAtTime(.0001,t0+.14); o.connect(og); og.connect(ac.destination); o.start(t0); o.stop(t0+.14);
  }catch(e){}
}
const MSFX={
  chord:()=>{ [523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.5-i*.06,"triangle",.05),i*40)); },
  fanfare:()=>{ [523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>{ beep(f,.3,"square",.045); beep(f/2,.3,"triangle",.04); },i*90)); },
  tick:()=>beep(1200,.05,"square",.03),
  bone:()=>{ beep(392,.12,"triangle",.07); setTimeout(()=>beep(523,.12,"triangle",.07),110); setTimeout(()=>beep(659,.25,"triangle",.07),220); }
};
const MEMO_BONE_EVERY=5, MEMO_BONE_MAX=2;
const BARKS={
  watch:["Watch!","Like this…","Ready?","Pay attention!","Eyes on the pad!"],
  yourTurn:["Your turn!","Go!","Copy me!","Now you!"],
  good:["Woof!","Again!","Nice!","Good human!","Yes!!"],
  quick:["Quick paws!","Zoomies!","So fast!"],
  hurry:["Hurry!","Tick tock…","Hmm?","Press it!"],
  bone:["I'll show you again.","Bone power!","One more try!"],
  milestone:["WOOF WOOF!!","I'm so proud!","Best friend!"],
  sad:["Aww…","Hmph.","Wrong one!","Nooo…"],
  record:["NEW RECORD!!","TOP DOG!!"]
};
const MEMO_KEYS = ["up","right","down","left","x","a","b","y"];
const MEMO_INFO = {
  up:   { label:"▲", note:523, col:"#8fa2b8", lit:"#ffffff", key:"ArrowUp" },
  right:{ label:"▶", note:587, col:"#8fa2b8", lit:"#ffffff", key:"ArrowRight" },
  down: { label:"▼", note:659, col:"#8fa2b8", lit:"#ffffff", key:"ArrowDown" },
  left: { label:"◀", note:698, col:"#8fa2b8", lit:"#ffffff", key:"ArrowLeft" },
  x:    { label:"X", note:784,  col:"#3d7fe0", lit:"#9ec8ff", key:"KeyX" },
  a:    { label:"A", note:880,  col:"#d8303a", lit:"#ff9aa0", key:"KeyA" },
  b:    { label:"B", note:988,  col:"#e9b31a", lit:"#fff0a0", key:"KeyB" },
  y:    { label:"Y", note:1047, col:"#3aa85a", lit:"#a6f2b8", key:"KeyY" }
};
// standard gamepad mapping: 0 bottom, 1 right, 2 left, 3 top
const MEMO_PAD_FACE = { 0:"b", 1:"a", 2:"y", 3:"x" };
const MEMO_PAD = { x:520, y:440, w:600, h:236, dpad:{x:330,y:440,arm:42}, face:{x:712,y:440,r:33,off:52} };
const MEMO_POS = {
  up:   ()=>({x:MEMO_PAD.dpad.x, y:MEMO_PAD.dpad.y-MEMO_PAD.dpad.arm}),
  down: ()=>({x:MEMO_PAD.dpad.x, y:MEMO_PAD.dpad.y+MEMO_PAD.dpad.arm}),
  left: ()=>({x:MEMO_PAD.dpad.x-MEMO_PAD.dpad.arm, y:MEMO_PAD.dpad.y}),
  right:()=>({x:MEMO_PAD.dpad.x+MEMO_PAD.dpad.arm, y:MEMO_PAD.dpad.y}),
  x:    ()=>({x:MEMO_PAD.face.x, y:MEMO_PAD.face.y-MEMO_PAD.face.off}),
  b:    ()=>({x:MEMO_PAD.face.x, y:MEMO_PAD.face.y+MEMO_PAD.face.off}),
  y:    ()=>({x:MEMO_PAD.face.x-MEMO_PAD.face.off, y:MEMO_PAD.face.y}),
  a:    ()=>({x:MEMO_PAD.face.x+MEMO_PAD.face.off, y:MEMO_PAD.face.y})
};
const MUSIC_BTN={x:W-34,y:H-34,r:17};
function memoCrowdBalls(){
  const cols=["#e83a2c","#c6ff1a","#ffcf3a","#fff6c9"];
  const a=[];
  for (let i=0;i<7;i++) a.push({x:70+i*125, y:H-70-rand(0,50), vx:rand(-50,50), vy:rand(-30,30), r:11+rand(0,5), col:cols[i%cols.length]});
  return a;
}
function memoCrowd(){ // the front row: dog silhouettes watching the show
  const a=[]; for (let i=0;i<9;i++) a.push({x:150+i*90+((i*37)%23)-11, kind:i%3, s:.72+((i*53)%30)/120, ph:i*1.3, jump:0, vy:0, y:0});
  return a;
}
function memoHop(n,power){ if (!M||!M.crowd) return; const idx=[...M.crowd.keys()].sort(()=>Math.random()-.5).slice(0,n); for (const i of idx){ const d=M.crowd[i]; if (d.y>=0) d.vy=-(power||rand(220,320)); } }
function memoNoise(dur,vol,hp){ // a short burst of filtered noise: crashes, firework pops
  if (!audioOn) return; try{ ensureAC(); if (!ac) return;
    const t0=ac.currentTime, n=ac.createBufferSource(), buf=ac.createBuffer(1,Math.max(1,ac.sampleRate*dur|0),ac.sampleRate), d=buf.getChannelData(0);
    for (let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.2);
    n.buffer=buf; const f=ac.createBiquadFilter(); f.type="highpass"; f.frequency.value=hp||600;
    const g=ac.createGain(); g.gain.value=vol||.12; n.connect(f); f.connect(g); g.connect(ac.destination); n.start(t0);
  }catch(e){} }
function memoDrop(big){ // bass drop: a sweeping low thump + a cymbal crash
  if (!audioOn) return; try{ ensureAC(); if (!ac) return;
    const t0=ac.currentTime, o=ac.createOscillator(), g=ac.createGain(); o.type="sine";
    o.frequency.setValueAtTime(big?190:160,t0); o.frequency.exponentialRampToValueAtTime(38,t0+(big?.55:.38));
    g.gain.setValueAtTime(big?.32:.24,t0); g.gain.exponentialRampToValueAtTime(.001,t0+(big?.7:.45));
    o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0+.75);
  }catch(e){} memoNoise(big?.9:.55, big?.16:.1, 2500); }
function memoRocket(delay,big){ M.rockets.push({x:rand(170,W-170), y:H*.72, tx:0, ty:rand(70,big?230:200), vy:-rand(640,820), wait:delay||0, hue:Math.floor(rand(0,360)), big:!!big}); }
function memoExplode(r){
  const n=r.big?70:44, hues=[r.hue,(r.hue+40)%360,(r.hue+200)%360];
  for (let i=0;i<n;i++){ const a=i/n*Math.PI*2+rand(-.05,.05), sp=rand(120,r.big?380:300)*(i%3===0?.6:1);
    M.fw.push({x:r.x,y:r.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:rand(.8,1.3),max:1.3,hue:hues[i%3],sz:rand(2,3.6)}); }
  M.rings.push({x:r.x,y:r.y,r:6,life:.7,w:10,col:"hsl("+r.hue+",100%,75%)"});
  memoNoise(.25,.07,1200); setTimeout(()=>memoNoise(.4,.035,4000),120);
}
// THE BOOM: every cleared round. Bigger on every 5th round and on a new record.
function memoBoom(n,kind){
  const big=kind==="record"||kind==="mile", huge=kind==="record"||n>=10&&n%5===0;
  M.boom={t:0,n,kind,big,text: kind==="record"?"NEW RECORD!":kind==="mile"?n+" IN A ROW!":kind==="quick"?"QUICK PAWS!":"LEVEL UP!",
          sub: kind==="record"?"You beat the high score!":"Round "+n+" cleared"};
  M.flash={col:"#ffffff",life:big?.35:.22}; M.zoom=big?1:.6; M.shake=Math.max(M.shake,big?16:8); M.party=Math.max(M.party,big?1.8:1.1);
  memoDrop(big); (big?MSFX.fanfare:MSFX.chord)();
  const rockets=huge?7:big?5:Math.min(4,1+Math.floor(n/3));
  for (let i=0;i<rockets;i++) memoRocket(i*.13,big);
  memoBurst(MEMO_PAD.x, MEMO_PAD.y-40, big?40:22, true);
  if (big) memoConfetti(huge?110:70);
  memoHop(9,big?380:300);
  for (let i=0;i<M.eq.length;i++) M.eq[i]=1;
}
function newMemo(best){
  return {
    running:true, started:false, over:false, overT:0, t:0, pulse:0,
    seq:[], step:0, phase:"idle", showI:0, showT:0, waitT:0,
    lit:null, litT:0, litBy:null, wrong:null, score:0, best:best||0, bestRun:0,
    toasts:[], sparks:[], bark:null, wag:0, mood:"idle", prevKey:{},
    balls:null, party:0, wash:null, lean:0, demoI:0, demoT:.4,
    shake:0, rings:[], banner:null, record:best||0, broke:false,
    // new: feel + mechanics
    btnAnim:{}, paws:[], confetti:[], hearts:[], flash:null, roundCard:null, nope:0, padBounce:0,
    bones:0, bonesUsed:0, boneSpin:0, inputT:0, inputMax:0, hurried:false, roundStart:0, fastest:0, lastPressT:0,
    missIdx:-1, replayI:0, replayT:.8, kidsJump:0, hue:0,
    // concert stage: spotlights aim at lit buttons, an EQ wall, a dog crowd, fireworks + the level-up boom
    aim:null, aimT:0, eq:new Array(28).fill(0), notes:[], rockets:[], fw:[], boom:null, zoom:0, crowd:memoCrowd()
  };
}
function saveMemoBest(v){ try{ const o=+localStorage.getItem("memo_best")||0; if(v>o){ ARCADE_FLASH.memo=true; localStorage.setItem("memo_best",String(v)); } }catch(e){} }
function loadMemoBest(){ try{ const v=+localStorage.getItem("memo_best"); if(v&&M) M.best=v; }catch(e){} }
function memoShowDur(){ return Math.max(.22, .5 - M.seq.length*.018); }
function memoInputTime(){ return Math.max(2.6, 5 - M.seq.length*.12); } // seconds allowed per press
function memoToast(text,col,y){ y=y||214; while (M.toasts.some(t=>Math.abs(t.y-y)<28)) y-=30; M.toasts.push({text,col:col||"#fff6c9",x:W/2,y,life:1.2,pop:0}); }
function memoBark(text,life){ M.bark={text,life:life||1.2,pop:0}; }
function memoBurst(x,y,n,big){
  const cols=["#ffcf3a","#f0472f","#fff6c9","#7CFF6B","#9ec8ff","#ff7ad9","#fff"];
  for (let i=0;i<n;i++){
    const a=rand(0,Math.PI*2), sp=rand(big?140:60, big?540:280);
    M.sparks.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-rand(10,70),life:rand(.4,big?1.05:.7),col:cols[i%cols.length],sz:big?rand(3,7):rand(2,4)});
  }
  M.rings.push({x,y,r:14,life:big?.9:.48,w:big?12:6,col:big?"#fff6c9":"#ffcf3a"});
  if (big) M.rings.push({x:x+rand(-40,40),y:y+rand(-30,20),r:8,life:1,w:16,col:"#f0472f"});
}
function memoConfetti(n){
  const cols=["#ffcf3a","#f0472f","#7CFF6B","#3de0ff","#ff7ad9","#fff6c9","#b388ff"];
  for (let i=0;i<n;i++) M.confetti.push({x:rand(60,W-60),y:rand(-80,-10),vx:rand(-40,40),vy:rand(40,140),rot:rand(0,6.3),vr:rand(-6,6),col:memoPick(cols),w:rand(6,11),h:rand(4,7),life:rand(2.2,3.6),sway:rand(0,6.3)});
}
function memoHeart(){ const x=108+(M.lean||0)*50; M.hearts.push({x:x+rand(-20,40),y:H-250,vy:-rand(40,70),life:1,col:memoPick(["#ff6b8a","#ff9aa0","#ffcf3a"])}); }
function memoCelebrate(n){ // returns the kind of boom to throw
  const broke=!M.broke && M.record>0 && n>M.record;
  if (broke){ M.broke=true; M.kidsJump=1.4; M.banner=null; memoBark(memoPick(BARKS.record),1.6); return "record"; }
  if (n>0 && n%5===0){ memoBark(memoPick(BARKS.milestone),1.5); return "mile"; }
  return null;
}
function memoLight(k,dur,by){
  M.lit=k; M.litT=dur||memoShowDur(); M.litBy=by||"bernard";
  M.btnAnim[k]=1;
  const info=MEMO_INFO[k];
  beep(info.note,Math.max(.12,M.litT*.9),"square",.06);
  M.wash={col:info.lit, life:.42};
  const p=MEMO_POS[k]();
  M.aim={x:p.x,y:p.y,col:info.lit}; M.aimT=Math.max(.35,M.litT+.15);
  { const c=Math.floor((MEMO_KEYS.indexOf(k)+.5)/MEMO_KEYS.length*M.eq.length); for (let i=0;i<M.eq.length;i++) M.eq[i]=Math.max(M.eq[i], Math.max(0,1-Math.abs(i-c)/5)*(.75+Math.random()*.25)); }
  M.notes.push({x:p.x,y:p.y-20,vx:rand(-30,30),vy:-rand(170,230),life:1,col:info.lit,glyph:memoPick(["♪","♫","♬"])});
  for (let i=0;i<6;i++) M.sparks.push({x:p.x,y:p.y,vx:rand(-90,90),vy:rand(-120,-20),life:.5,col:info.lit});
  if (M.litBy==="bernard"){ M.paws.push({x:p.x,y:p.y,life:.75,rot:rand(-.5,.5)}); M.rings.push({x:p.x,y:p.y,r:10,life:.4,w:5,col:"#ffcf3a"}); }
  else M.rings.push({x:p.x,y:p.y,r:16,life:.3,w:4,col:"#ffffff"});
}
function memoNextRound(){
  M.seq.push(MEMO_KEYS[Math.floor(rand(0,MEMO_KEYS.length))]);
  M.phase="wait"; M.waitT=1.1; M.step=0;
  M.mood="show";
  M.roundCard={text:"ROUND "+M.seq.length, life:1.0}; M.padBounce=1;
  M.hue=(M.seq.length*47)%360;
  beep(660,.08,"square",.04); setTimeout(()=>beep(880,.1,"square",.04),90);
}
function memoReplayRound(){ // bone used: show the same sequence again
  M.phase="wait"; M.waitT=1.2; M.step=0; M.mood="show"; M.wrong=null;
}
function memoStartShowing(){
  M.phase="show"; M.showI=0; M.showT=0; M.lit=null;
  memoBark(memoPick(BARKS.watch),1.4);
}
function memoBeginInput(){
  M.phase="input"; M.lit=null; M.mood="listen"; M.hurried=false;
  M.inputMax=memoInputTime(); M.inputT=M.inputMax; M.roundStart=M.t;
  memoBark(memoPick(BARKS.yourTurn),1.1);
}
function memoPress(k){
  if (!M) return;
  if (M.over){ startSays(); return; }
  if (!M.running) return;
  if (!M.started){ M.started=true; Music.start(); memoNextRound(); return; }
  if (M.phase!=="input") { M.btnAnim[k]=.6; return; } // buttons still feel pressy while he's showing
  const want=M.seq[M.step];
  if (k===want){
    memoLight(k,.28,"you");
    M.step++; M.inputT=memoInputTime(); M.hurried=false; M.lastPressT=M.t;
    M.wag=Math.max(M.wag,.5); if (M.step%2===0) memoHeart(); memoHop(2);
    if (M.step>=M.seq.length){
      M.score=M.seq.length;
      M.bestRun=Math.max(M.bestRun,M.score);
      if (M.score>M.best){ M.best=M.score; saveMemoBest(M.best); }
      const took=M.t-M.roundStart, per=took/M.seq.length;
      if (M.seq.length>=3 && (!M.fastest || took<M.fastest)) M.fastest=took;
      M.phase="wait"; M.waitT=.85;
      M.mood="happy"; M.wag=1.2; M.party=Math.max(M.party||0,1.1); M.kidsJump=Math.max(M.kidsJump,.9);
      let gotBone=false; if (M.score%MEMO_BONE_EVERY===0 && M.bones<MEMO_BONE_MAX){ M.bones++; M.boneSpin=1.2; gotBone=true; setTimeout(()=>MSFX.bone(),500); }
      let kind=memoCelebrate(M.score);
      if (!kind){ const quick=M.seq.length>=3 && per<.42; kind=quick?"quick":"level"; memoBark(memoPick(quick?BARKS.quick:BARKS.good),1.1); }
      memoBoom(M.score,kind); if (gotBone) M.boom.sub+="  ·  +1 BONE (a free do-over)";
      setTimeout(()=>{ if (M && M.running && M.phase==="wait") memoNextRound(); }, M.boom&&M.boom.big?1250:950);
    }
  } else memoMistake(k, want);
}
function memoMistake(k, want){
  M.wrong=k; M.lit=k; M.litT=.6; M.litBy="you"; M.btnAnim[k]=1;
  beep(160,.35,"sawtooth",.07); M.flash={col:"#ff5a45",life:.35}; M.shake=Math.max(M.shake,9); M.nope=.7;
  if (M.bones>0){
    M.bones--; M.bonesUsed++; M.boneSpin=1; MSFX.bone();
    memoToast("BONE SAVED YOU!","#ffe9b0"); memoBark(memoPick(BARKS.bone),1.4);
    M.flash={col:"#ffcf3a",life:.45}; M.mood="show";
    setTimeout(()=>{ if (M && M.running) memoReplayRound(); }, 900);
    M.phase="wait"; M.waitT=99; // hold until the replay kicks in
    return;
  }
  memoBark(memoPick(BARKS.sad),2);
  memoOver(want);
}
function memoOver(wanted){
  if (!M.running) return;
  M.running=false; M.over=true; M.overT=0; M.phase="over"; M.mood="sad"; M.missIdx=M.step; M.replayI=0; M.replayT=1.2;
  sfx.over(); Music.stop();
  const info=MEMO_INFO[wanted];
  const which = MEMO_KEYS.indexOf(wanted)<4 ? "d-pad "+({up:"up",down:"down",left:"left",right:"right"})[wanted] : info.label;
  M.overTitle = M.score>=12 ? "Bernard is amazed" : M.score>=6 ? "Not bad at all" : "He got you";
  M.overLine = (M.wrong==="time" ? "Too slow! " : "")+"You remembered "+M.score+" button"+(M.score===1?"":"s")+" in a row. It was "+which+" next. Best so far: "+M.best+".";
}
// keyboard presses arrive straight from keydown, so a quick tap is never missed
const MEMO_BY_KEY={};
for (const k of MEMO_KEYS) MEMO_BY_KEY[MEMO_INFO[k].key]=k;
function memoKey(code){ const k=MEMO_BY_KEY[code]; if (k) memoPress(k); else if ((code==="Space"||code==="Enter") && M && !M.started) memoPress("up"); }
// the pad: d-pad by direction, the four face buttons by position rather than by letter
function memoPadInput(b,up,down,left,right){
  const now={up,down,left,right};
  for (const k in now){ if (now[k] && !GP.prev["md"+k]) memoPress(k); GP.prev["md"+k]=now[k]; }
  for (let i=0;i<4;i++){
    const on=gpBtn(b,i);
    if (on && !GP.prev["mf"+i]) memoPress(MEMO_PAD_FACE[i]);
    GP.prev["mf"+i]=on;
  }
  if (gpBtn(b,9) && !GP.prev.start && M && M.over) startSays(); GP.prev.start=gpBtn(b,9);
}
function memoTap(p){
  if (!M) return;
  if (Math.hypot(p.x-MUSIC_BTN.x,p.y-MUSIC_BTN.y)<MUSIC_BTN.r+8){ toggleAudio(); return; }
  let best=null,bd=1e9;
  for (const k of MEMO_KEYS){
    const q=MEMO_POS[k](), d=Math.hypot(p.x-q.x,p.y-q.y);
    if (d<bd){ bd=d; best=k; }
  }
  if (bd<46) memoPress(best);
  else if (!M.started) memoPress("up");
}
function toggleAudio(){ audioOn=!audioOn; if (audioOn && M && M.started && !M.over) Music.start(); if (M) memoToast(audioOn?"SOUND ON":"SOUND OFF","#fff6c9",H-150); }
function updateMemo(dt){
  if (!M) return;
  // pad input arrives from the arcade's pollGamepad
  M.t+=dt; M.pulse+=dt*3;
  M.wag=Math.max(0,M.wag-dt);
  if (M.bark){ M.bark.life-=dt; M.bark.pop+=dt*5; if (M.bark.life<=0) M.bark=null; }
  for (const t of M.toasts){ t.y-=dt*30; t.life-=dt*.9; t.pop+=dt*6; }
  M.toasts=M.toasts.filter(t=>t.life>0);
  for (const s of M.sparks){ s.x+=s.vx*dt; s.y+=s.vy*dt; s.vy+=260*dt; s.life-=dt*1.6; }
  M.sparks=M.sparks.filter(s=>s.life>0);
  for (const c of M.confetti){ c.sway+=dt*4; c.x+=(c.vx+Math.sin(c.sway)*40)*dt; c.y+=c.vy*dt; c.vy=Math.min(c.vy+60*dt,170); c.rot+=c.vr*dt; c.life-=dt; }
  M.confetti=M.confetti.filter(c=>c.life>0 && c.y<H+20);
  for (const h of M.hearts){ h.y+=h.vy*dt; h.x+=Math.sin(h.life*9)*20*dt; h.life-=dt*.8; }
  M.hearts=M.hearts.filter(h=>h.life>0);
  for (const p of M.paws) p.life-=dt; M.paws=M.paws.filter(p=>p.life>0);
  for (const k in M.btnAnim) M.btnAnim[k]=Math.max(0,M.btnAnim[k]-dt*6);
  if (M.flash){ M.flash.life-=dt; if (M.flash.life<=0) M.flash=null; }
  if (M.roundCard){ M.roundCard.life-=dt; if (M.roundCard.life<=0) M.roundCard=null; }
  M.padBounce=Math.max(0,M.padBounce-dt*2.2); M.nope=Math.max(0,M.nope-dt); M.boneSpin=Math.max(0,M.boneSpin-dt); M.kidsJump=Math.max(0,M.kidsJump-dt*.8);
  M.party=Math.max(0,M.party-dt*.55);
  M.shake=Math.max(0,M.shake-dt*18);
  if (M.banner){ M.banner.life-=dt; if (M.banner.life<=0) M.banner=null; }
  for (const r of M.rings){ r.r+=dt*(r.w>10?280:180); r.life-=dt*1.3; }
  M.rings=M.rings.filter(r=>r.life>0);
  if (M.wash){ M.wash.life-=dt; if (M.wash.life<=0) M.wash=null; }
  M.aimT=Math.max(0,M.aimT-dt); if (M.aimT<=0) M.aim=null;
  for (let i=0;i<M.eq.length;i++) M.eq[i]=Math.max(0,M.eq[i]-dt*1.6);
  for (const n of M.notes){ n.x+=n.vx*dt; n.y+=n.vy*dt; n.vy+=40*dt; n.life-=dt*.9; } M.notes=M.notes.filter(n=>n.life>0);
  for (const r of M.rockets){ if (r.wait>0){ r.wait-=dt; continue; } r.y+=r.vy*dt; r.vy+=520*dt; if (Math.random()<.8) M.fw.push({x:r.x+rand(-2,2),y:r.y+6,vx:rand(-20,20),vy:rand(20,60),life:.35,max:.35,hue:40,sz:2}); if (r.y<=r.ty||r.vy>=-40){ r.dead=true; memoExplode(r); } }
  M.rockets=M.rockets.filter(r=>!r.dead);
  for (const f of M.fw){ f.x+=f.vx*dt; f.y+=f.vy*dt; f.vx*=Math.pow(.25,dt); f.vy=f.vy*Math.pow(.25,dt)+120*dt; f.life-=dt; } M.fw=M.fw.filter(f=>f.life>0);
  if (M.boom){ M.boom.t+=dt; if (M.boom.t>(M.boom.big?1.5:1.1)) M.boom=null; }
  M.zoom=Math.max(0,M.zoom-dt*2.6);
  for (const d of M.crowd||[]){ if (d.vy||d.y<0){ d.vy+=1400*dt; d.y+=d.vy*dt; if (d.y>=0){ d.y=0; d.vy=0; } } }
  if (M.balls){
    for (const b of M.balls){
      b.vy+=820*dt; b.x+=b.vx*dt; b.y+=b.vy*dt;
      if (b.y>H-36){ b.y=H-36; b.vy*=-.62; if (Math.abs(b.vy)<50) b.vy=-rand(160,280); }
      if (b.x<16||b.x>W-16) b.vx*=-1;
    }
  }
  if (M.lit){
    const target=(MEMO_POS[M.lit]().x-W/2)/420;
    M.lean+=(target-M.lean)*Math.min(1,dt*7);
  } else if (M.lean) M.lean+=(0-M.lean)*Math.min(1,dt*3);
  if (M.litT>0){ M.litT-=dt; if (M.litT<=0 && M.phase!=="over"){ M.lit=null; } }
  if (M.over){ // replay the run on the pad behind the panel
    M.overT+=dt; M.replayT-=dt;
    if (M.replayT<=0 && M.seq.length){
      const i=M.replayI%(M.seq.length+1);
      if (i<M.seq.length){ const k=M.seq[i]; M.lit=k; M.litT=.32; M.litBy="bernard"; M.btnAnim[k]=.8; M.wrong=(i===M.missIdx)?k:null; M.paws.push({x:MEMO_POS[k]().x,y:MEMO_POS[k]().y,life:.5,rot:0}); beep(MEMO_INFO[k].note,.12,"square",i===M.missIdx?.05:.02); M.replayT=.48; }
      else { M.replayT=1.3; M.wrong=null; }
      M.replayI++;
    }
    return;
  }
  if (!M.running) return;
  if (!M.started){
    M.demoT-=dt;
    if (M.demoT<=0){
      M.demoI=(M.demoI+1)%MEMO_KEYS.length;
      const k=MEMO_KEYS[M.demoI];
      M.lit=k; M.litT=.28; M.demoT=.48; M.btnAnim[k]=.7;
      M.wash={col:MEMO_INFO[k].lit, life:.22}; const q=MEMO_POS[k](); M.aim={x:q.x,y:q.y,col:MEMO_INFO[k].lit}; M.aimT=.4;
      beep(MEMO_INFO[k].note,.07,"square",.015);
    }
    return;
  }
  if (M.phase==="wait"){
    M.waitT-=dt;
    if (M.waitT<=0 && M.mood==="show") memoStartShowing();
  } else if (M.phase==="show"){
    M.showT-=dt;
    if (M.showT<=0){
      if (M.showI>=M.seq.length) memoBeginInput();
      else {
        const d=memoShowDur();
        memoLight(M.seq[M.showI],d,"bernard");
        M.showT=d+Math.max(.08,.18-M.seq.length*.006);
        M.showI++;
      }
    }
  } else if (M.phase==="input"){
    M.inputT-=dt;
    if (M.inputT<1.6 && !M.hurried){ M.hurried=true; memoBark(memoPick(BARKS.hurry),1.2); memoWoof(); }
    if (M.inputT<1.6 && Math.floor(M.inputT*4)!==Math.floor((M.inputT+dt)*4)) MSFX.tick();
    if (M.inputT<=0){ M.wrong="time"; const want=M.seq[M.step]; M.lit=null; M.flash={col:"#ff5a45",life:.35}; M.shake=Math.max(M.shake,9); M.nope=.7; beep(160,.35,"sawtooth",.07);
      if (M.bones>0){ M.bones--; M.bonesUsed++; M.boneSpin=1; MSFX.bone(); memoToast("BONE SAVED YOU!","#ffe9b0",160); memoBark(memoPick(BARKS.bone),1.4); M.flash={col:"#ffcf3a",life:.45}; M.mood="show"; M.phase="wait"; M.waitT=99; setTimeout(()=>{ if (M && M.running) memoReplayRound(); }, 900); }
      else { memoBark("Too slow!",2); memoOver(want); }
    }
  }
}
// ---- drawing
const mbg=document.createElement("canvas"); mbg.width=W; mbg.height=H;
// stage geometry shared by the baked room and the live layer
const MEMO_WALL={x:200,y:176,w:640,h:120};          // LED video wall behind the controller
const MEMO_LIGHTS=[230,385,655,810];                // moving heads hanging from the truss
function bakeMemoRoom(){
  const g=mbg.getContext("2d");
  const sky=g.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,"#05040f"); sky.addColorStop(.45,"#160b33"); sky.addColorStop(.7,"#2a0f45"); sky.addColorStop(1,"#0b0510");
  g.fillStyle=sky; g.fillRect(0,0,W,H);
  // back wall: tall acoustic panels with soft vertical light
  for (let x=90;x<W-90;x+=48){ const pg=g.createLinearGradient(x,0,x+48,0); pg.addColorStop(0,"rgba(255,255,255,.02)"); pg.addColorStop(.5,"rgba(255,255,255,.055)"); pg.addColorStop(1,"rgba(0,0,0,.08)"); g.fillStyle=pg; g.fillRect(x+2,70,44,H*.66-70); }
  const R=seeded(777);
  for (let i=0;i<46;i++){ g.fillStyle="rgba(255,230,180,"+(.15+R()*.5)+")"; g.beginPath(); g.arc(90+R()*(W-180), 70+R()*150, R()*1.3+.3, 0, Math.PI*2); g.fill(); }
  // stage floor in perspective: boards run toward the middle of the wall
  const fy=H*.66, fl=g.createLinearGradient(0,fy,0,H);
  fl.addColorStop(0,"#3a2216"); fl.addColorStop(1,"#120806");
  g.fillStyle=fl; g.fillRect(0,fy,W,H-fy);
  g.strokeStyle="rgba(255,207,58,.14)"; g.lineWidth=1.5;
  for (let i=-10;i<=10;i++){ g.beginPath(); g.moveTo(W/2+i*18,fy); g.lineTo(W/2+i*150,H); g.stroke(); }
  for (let k=0;k<7;k++){ const y=fy+Math.pow(k/7,1.7)*(H-fy); g.beginPath(); g.moveTo(0,y); g.lineTo(W,y); g.stroke(); }
  g.fillStyle="#ffcf3a"; g.globalAlpha=.55; g.fillRect(0,fy-3,W,3); g.globalAlpha=1; // stage lip
  // LED wall frame (the live dots are drawn every frame)
  const Wl=MEMO_WALL; g.fillStyle="#07060c"; g.beginPath(); g.roundRect(Wl.x-10,Wl.y-10,Wl.w+20,Wl.h+20,12); g.fill();
  g.strokeStyle="#3a3350"; g.lineWidth=3; g.stroke();
  // truss across the top with the light fixtures
  g.fillStyle="#2b2838"; g.fillRect(150,44,W-300,10); g.fillRect(150,58,W-300,4);
  g.strokeStyle="#3d3950"; g.lineWidth=2; for (let x=150;x<W-150;x+=16){ g.beginPath(); g.moveTo(x,46); g.lineTo(x+16,60); g.stroke(); }
  for (const x of MEMO_LIGHTS){ g.fillStyle="#1a1824"; g.beginPath(); g.roundRect(x-13,60,26,22,6); g.fill(); g.strokeStyle="#4a4560"; g.lineWidth=2; g.stroke(); }
  // curtains
  for (const side of [-1,1]){
    const x=side<0?0:W-84;
    const cg=g.createLinearGradient(x,0,x+84,0);
    cg.addColorStop(0, side<0?"#4a0c1a":"#22060d"); cg.addColorStop(.5,"#b62e44"); cg.addColorStop(1, side<0?"#22060d":"#4a0c1a");
    g.fillStyle=cg; g.fillRect(x,0,84,H);
    g.fillStyle="rgba(0,0,0,.18)"; for (let k=0;k<4;k++) g.fillRect(x+10+k*20,0,5,H);
    g.strokeStyle="rgba(255,246,201,.22)"; g.lineWidth=2; for (let yy=20; yy<H; yy+=28){ g.beginPath(); g.arc(x+42,yy,16,0,Math.PI); g.stroke(); }
  }
  // valance
  const vg=g.createLinearGradient(0,0,0,40); vg.addColorStop(0,"#7a1426"); vg.addColorStop(1,"#4a0c1a"); g.fillStyle=vg;
  g.beginPath(); g.moveTo(0,0); g.lineTo(W,0); g.lineTo(W,26); for (let x=W;x>=0;x-=50) g.quadraticCurveTo(x-25,46,x-50,26); g.closePath(); g.fill();
  g.fillStyle="#ffcf3a"; for (let x=25;x<W;x+=50){ g.beginPath(); g.arc(x,40,3,0,Math.PI*2); g.fill(); }
  // speaker stacks
  for (const x of [128, W-128]){
    g.fillStyle="#15101c"; g.beginPath(); g.roundRect(x-30,H*.47,60,146,8); g.fill(); g.strokeStyle="#3a3350"; g.lineWidth=2; g.stroke();
    for (const [yy,r] of [[H*.47+30,12],[H*.47+82,20],[H*.47+124,12]]){ g.fillStyle="#0a0810"; g.beginPath(); g.arc(x,yy,r+4,0,Math.PI*2); g.fill(); g.strokeStyle="#ffcf3a"; g.lineWidth=2; g.beginPath(); g.arc(x,yy,r,0,Math.PI*2); g.stroke(); }
  }
}
function drawSign(){ // marquee box with chasing bulbs and the neon title
  const x=W/2-200, y=88, w=400, h=62, bulbs=24, sp=4+M.seq.length*.3+M.party*6;
  ctx.fillStyle="#1d0f2c"; ctx.beginPath(); ctx.roundRect(x,y,w,h,14); ctx.fill();
  ctx.strokeStyle="#ffcf3a"; ctx.lineWidth=3; ctx.stroke();
  for (let i=0;i<bulbs;i++){ // bulbs run round the edge
    const t=i/bulbs, per=2*(w+h), d=t*per; let bx,by;
    if (d<w){ bx=x+d; by=y; } else if (d<w+h){ bx=x+w; by=y+d-w; } else if (d<2*w+h){ bx=x+w-(d-w-h); by=y+h; } else { bx=x; by=y+h-(d-2*w-h); }
    const on=Math.sin(M.t*sp-i*.9)>0;
    ctx.fillStyle=on?(M.party>0?"hsl("+((M.hue+i*15)%360)+",100%,70%)":"#fff1b8"):"rgba(255,241,184,.18)";
    ctx.beginPath(); ctx.arc(bx,by,on?3.6:2.6,0,Math.PI*2); ctx.fill();
  }
  const flick = M.party>0 ? .88+Math.sin(M.t*40)*.12 : (Math.sin(M.t*1.3)>.985 ? .55 : 1);
  ctx.save(); ctx.globalAlpha=flick; ctx.textAlign="center"; ctx.textBaseline="middle";
  const col=M.party>0?"hsl("+M.hue+",100%,72%)":"#ff5fa2";
  ctx.font="700 40px Fredoka, system-ui, sans-serif";
  ctx.lineJoin="round"; ctx.strokeStyle=col; ctx.globalAlpha=flick*.35; ctx.lineWidth=12; ctx.strokeText("BERNARD SAYS",W/2,y+h/2+2);
  ctx.globalAlpha=flick; ctx.lineWidth=4; ctx.strokeText("BERNARD SAYS",W/2,y+h/2+2);
  ctx.fillStyle="#fff0f7"; ctx.fillText("BERNARD SAYS",W/2,y+h/2+2);
  ctx.restore();
}
function drawMemoWall(){ // LED video wall: dot matrix, equalizer bars in the round's colour, a wash on every note
  const Wl=MEMO_WALL;
  ctx.save(); ctx.beginPath(); ctx.roundRect(Wl.x,Wl.y,Wl.w,Wl.h,6); ctx.clip();
  const base=M.wash?M.wash.col:null, hue=M.hue;
  ctx.fillStyle="#0c0a18"; ctx.fillRect(Wl.x,Wl.y,Wl.w,Wl.h);
  if (base){ ctx.globalAlpha=clamp(M.wash.life,0,1)*.35; ctx.fillStyle=base; ctx.fillRect(Wl.x,Wl.y,Wl.w,Wl.h); ctx.globalAlpha=1; }
  const n=M.eq.length, bw=Wl.w/n;
  for (let i=0;i<n;i++){
    const idle=.12+.08*Math.sin(M.t*(2+M.seq.length*.1)+i*.7)+(M.started?.06*Math.sin(M.t*7+i*1.9):0);
    const v=clamp(Math.max(idle,M.eq[i]),0,1), cells=Math.round(v*10);
    for (let c=0;c<cells;c++){
      const yy=Wl.y+Wl.h-8-c*11, l=50+c*4;
      ctx.fillStyle="hsl("+((hue+i*6+c*8)%360)+",95%,"+l+"%)";
      ctx.fillRect(Wl.x+i*bw+3,yy-6,bw-6,7);
    }
  }
  ctx.fillStyle="rgba(0,0,0,.35)"; for (let y=Wl.y;y<Wl.y+Wl.h;y+=4) ctx.fillRect(Wl.x,y,Wl.w,1); // scanlines
  if (M.boom && M.boom.t<.12){ ctx.fillStyle="rgba(255,255,255,"+(1-M.boom.t/.12)*.8+")"; ctx.fillRect(Wl.x,Wl.y,Wl.w,Wl.h); }
  ctx.restore();
}
function drawMemoBeams(front){ // the moving heads swing to the lit button and wash it in its colour; idle they sweep the stage
  ctx.save(); ctx.globalCompositeOperation="lighter";
  if (front){ // in front of the controller: just the pools of light on the lit button
    if (M.aim){ const r=58, gp=ctx.createRadialGradient(M.aim.x,M.aim.y,4,M.aim.x,M.aim.y,r); gp.addColorStop(0,M.aim.col); gp.addColorStop(1,"rgba(0,0,0,0)"); ctx.globalAlpha=clamp(.25+M.aimT*.6,0,.7); ctx.fillStyle=gp; ctx.beginPath(); ctx.arc(M.aim.x,M.aim.y,r,0,Math.PI*2); ctx.fill();
      MEMO_LIGHTS.forEach((lx,i)=>{ const tx=M.aim.x+(i-1.5)*14, ty=M.aim.y, ang=Math.atan2(ty-82,tx-lx), len=Math.hypot(tx-lx,ty-82); ctx.save(); ctx.translate(lx,82); ctx.rotate(ang-Math.PI/2); const gr=ctx.createLinearGradient(0,len*.55,0,len); gr.addColorStop(0,"rgba(0,0,0,0)"); gr.addColorStop(1,M.aim.col); ctx.globalAlpha=clamp(.10+M.aimT*.2,0,.3); ctx.fillStyle=gr; ctx.beginPath(); ctx.moveTo(-6,0); ctx.lineTo(6,0); ctx.lineTo(30,len); ctx.lineTo(-30,len); ctx.closePath(); ctx.fill(); ctx.restore(); }); }
    ctx.restore(); ctx.globalAlpha=1; return;
  }
  MEMO_LIGHTS.forEach((lx,i)=>{
    let tx, ty, col, a;
    if (M.aim){ tx=M.aim.x+(i-1.5)*14; ty=M.aim.y; col=M.aim.col; a=.28+M.aimT*.35; }
    else { tx=W/2+Math.sin(M.t*(.6+M.party*1.5)+i*1.7)*(260+M.party*80); ty=H*.86; col="hsl("+((M.hue+i*90)%360)+",100%,65%)"; a=.09+M.party*.10; }
    const ang=Math.atan2(ty-82,tx-lx), len=Math.hypot(tx-lx,ty-82)+30, wid=M.aim?46:70;
    ctx.save(); ctx.translate(lx,82); ctx.rotate(ang-Math.PI/2);
    const gr=ctx.createLinearGradient(0,0,0,len); gr.addColorStop(0,col); gr.addColorStop(1,"rgba(0,0,0,0)");
    ctx.globalAlpha=clamp(a,0,.6); ctx.fillStyle=gr; ctx.beginPath(); ctx.moveTo(-6,0); ctx.lineTo(6,0); ctx.lineTo(wid,len); ctx.lineTo(-wid,len); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.globalAlpha=1; ctx.fillStyle=M.aim?M.aim.col:"#fff6c9"; ctx.beginPath(); ctx.arc(lx,80,5,0,Math.PI*2); ctx.fill();
  });
  // lasers during the boom
  if (M.boom){ const b=M.boom, life=1-b.t/(b.big?1.5:1.1);
    for (let i=0;i<(b.big?10:6);i++){ const lx=MEMO_LIGHTS[i%4], sw=Math.sin(b.t*(3+i*.4)+i)*1.1, ex=lx+Math.sin(sw)*900, ey=82+Math.cos(sw)*900;
      ctx.globalAlpha=life*.7; ctx.strokeStyle="hsl("+((M.hue+i*36)%360)+",100%,62%)"; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(lx,82); ctx.lineTo(ex,ey); ctx.stroke(); }
  }
  ctx.restore();
}
function drawMemoCrowdDogs(){ // front row of dog silhouettes, lit from the stage
  const hue=M.hue, hz=ctx.createLinearGradient(0,H-120,0,H); hz.addColorStop(0,"rgba(0,0,0,0)"); hz.addColorStop(.55,"hsla("+hue+",80%,55%,"+(.16+M.party*.12)+")"); hz.addColorStop(1,"hsla("+((hue+60)%360)+",80%,60%,"+(.28+M.party*.15)+")"); ctx.fillStyle=hz; ctx.fillRect(0,H-120,W,120);
  for (const d of M.crowd||[]){
    const bob=M.started?Math.abs(Math.sin(M.t*(3+M.seq.length*.15)+d.ph))*4:Math.sin(M.t*1.5+d.ph)*1.5;
    const x=d.x, y=H+14+d.y-bob, s=d.s;
    ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
    ctx.fillStyle="#0b0812";
    ctx.beginPath(); ctx.ellipse(0,-18,36,26,0,0,Math.PI*2); ctx.fill();               // shoulders
    ctx.beginPath(); ctx.arc(0,-50,19,0,Math.PI*2); ctx.fill();                         // head
    ctx.beginPath(); ctx.ellipse(0,-40,9,7,0,0,Math.PI*2); ctx.fill();                  // muzzle (seen from behind it's just a bump)
    if (d.kind===0){ for (const k of [-1,1]){ ctx.beginPath(); ctx.moveTo(k*6,-62); ctx.lineTo(k*16,-88); ctx.lineTo(k*19,-58); ctx.closePath(); ctx.fill(); } }      // shepherd ears
    else if (d.kind===1){ for (const k of [-1,1]){ ctx.beginPath(); ctx.ellipse(k*18,-46,7,15,k*.3,0,Math.PI*2); ctx.fill(); } }                                   // floppy ears
    else { for (const k of [-1,1]){ ctx.beginPath(); ctx.arc(k*14,-66,7,0,Math.PI*2); ctx.fill(); } }                                                                // round ears
    ctx.strokeStyle="hsla("+((hue+d.ph*40)%360)+",100%,72%,.8)"; ctx.lineWidth=3;      // rim light from the stage
    ctx.beginPath(); ctx.arc(0,-50,19,Math.PI*1.05,Math.PI*1.95); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0,-18,36,26,0,Math.PI*1.1,Math.PI*1.9); ctx.stroke();
    if (M.party>.3){ ctx.strokeStyle="hsl("+((hue+d.ph*70)%360)+",100%,65%)"; ctx.lineWidth=4; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(24,-30); ctx.lineTo(34+Math.sin(M.t*10+d.ph)*6,-62); ctx.stroke(); } // glow stick when the place is loud
    ctx.restore();
  }
}
function drawMemoFireworks(){
  ctx.save(); ctx.globalCompositeOperation="lighter";
  for (const r of M.rockets){ if (r.wait>0) continue; ctx.fillStyle="#fff6c9"; ctx.beginPath(); ctx.arc(r.x,r.y,3,0,Math.PI*2); ctx.fill(); }
  for (const f of M.fw){ const a=clamp(f.life/f.max,0,1); ctx.globalAlpha=a; ctx.fillStyle="hsl("+f.hue+",100%,"+(55+a*25)+"%)"; ctx.beginPath(); ctx.arc(f.x,f.y,f.sz*(.6+a*.6),0,Math.PI*2); ctx.fill(); }
  ctx.restore(); ctx.globalAlpha=1;
  for (const n of M.notes){ ctx.globalAlpha=clamp(n.life,0,1); ctx.font="700 24px system-ui, sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.lineWidth=4; ctx.strokeStyle="#1a0f24"; ctx.strokeText(n.glyph,n.x,n.y); ctx.fillStyle=n.col; ctx.fillText(n.glyph,n.x,n.y); }
  ctx.globalAlpha=1;
}
function drawMemoBoomText(){ // the slam: big text drops in with an overshoot, a shockwave, then fades
  const b=M.boom; if (!b) return;
  const T=b.big?1.5:1.1, inT=.22, p=clamp(b.t/inT,0,1), out=clamp((T-b.t)/.3,0,1);
  const sc=p<1 ? 2.6-1.75*(1-Math.pow(1-p,3)) : 1+Math.sin(Math.min(1,(b.t-inT)/.25)*Math.PI)*.06;
  const y=MEMO_WALL.y+MEMO_WALL.h/2-8;
  ctx.save(); ctx.globalAlpha=Math.min(p*1.5,1)*out; ctx.translate(W/2,y); ctx.scale(sc,sc); ctx.rotate(Math.sin(b.t*14)*.015);
  ctx.textAlign="center"; ctx.textBaseline="middle";
  const fill=b.kind==="record"?"#ffe066":b.kind==="mile"?"#7CFF6B":b.kind==="quick"?"#9ec8ff":"#fff6c9";
  chunky(ctx,b.text,0,0,b.big?54:46,fill,"#3a0f24",700);
  ctx.restore();
  ctx.save(); ctx.globalAlpha=out*clamp((b.t-.15)*4,0,1); ctx.textAlign="center"; ctx.textBaseline="middle";
  chunky(ctx,b.sub,W/2,y+44,17,"#ffe9b0","#2a1810",600); ctx.restore();
  if (b.t<inT+.05 && !b.slammed){ b.slammed=true; M.rings.push({x:W/2,y,r:30,life:.8,w:16,col:"#fff6c9"}); M.rings.push({x:W/2,y,r:10,life:1,w:10,col:"hsl("+M.hue+",100%,70%)"}); }
}
function drawMemoPad(){
  const P=MEMO_PAD;
  ctx.save();
  if (M && M.shake>0.3){
    const s=M.shake*.9;
    ctx.translate(Math.sin(M.t*46)*s, Math.cos(M.t*33)*s*.55);
  }
  if (M && M.padBounce>0){ const b=Math.sin(M.padBounce*Math.PI)*M.padBounce; ctx.translate(P.x,P.y); ctx.scale(1+b*.04,1-b*.04); ctx.translate(-P.x,-P.y); }
  // body
  softShadow(ctx,P.x+6,P.y+P.h/2+20,P.w*.5,26,.55);
  const body=ctx.createLinearGradient(0,P.y-P.h/2,0,P.y+P.h/2);
  body.addColorStop(0,"#dcdde2"); body.addColorStop(.5,"#b9bcc6"); body.addColorStop(1,"#8d909c");
  ctx.fillStyle=body;
  ctx.beginPath(); ctx.roundRect(P.x-P.w/2,P.y-P.h/2,P.w,P.h,110); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=3;
  ctx.beginPath(); ctx.roundRect(P.x-P.w/2+6,P.y-P.h/2+6,P.w-12,P.h-12,104); ctx.stroke();
  // grips
  for (const sx of [-1,1]){
    const gx=P.x+sx*(P.w/2-70);
    const gg=ctx.createRadialGradient(gx-10,P.y-20,10,gx,P.y+10,120);
    gg.addColorStop(0,"#eef0f4"); gg.addColorStop(1,"#a6a9b4");
    ctx.fillStyle=gg;
    ctx.beginPath(); ctx.ellipse(gx,P.y+16,84,116,sx*.25,0,Math.PI*2); ctx.fill();
  }
  // centre plate, select/start
  const cp=ctx.createLinearGradient(0,P.y-40,0,P.y+60);
  cp.addColorStop(0,"#c5c8d2"); cp.addColorStop(1,"#9a9da9");
  ctx.fillStyle=cp;
  ctx.beginPath(); ctx.roundRect(P.x-90,P.y-44,180,110,26); ctx.fill();
  ctx.save(); ctx.translate(P.x,P.y+28); ctx.rotate(-.5);
  for (const dx of [-28,14]){
    ctx.fillStyle="#3b3d47"; ctx.beginPath(); ctx.roundRect(dx-16,-7,32,14,7); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.18)"; ctx.beginPath(); ctx.roundRect(dx-14,-6,28,5,3); ctx.fill();
  }
  ctx.restore();
  ctx.font="700 9px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#3b3d47"; ctx.textAlign="center";
  ctx.fillText("SELECT",P.x-28,P.y+56); ctx.fillText("START",P.x+18,P.y+56);
  ctx.font="700 13px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#6b6e7a";
  ctx.fillText("BERNARD",P.x,P.y-22);
  // a tiny LED on the plate: green while it's your turn, amber while he shows, red when time is short
  const led = M.phase==="input" ? (M.inputT<1.6 ? "#ff5a45" : "#7CFF6B") : M.phase==="show" ? "#ffcf3a" : "#555a66";
  ctx.save(); ctx.shadowColor=led; ctx.shadowBlur=led==="#555a66"?0:12; ctx.fillStyle=led; ctx.beginPath(); ctx.arc(P.x,P.y-6,4,0,Math.PI*2); ctx.fill(); ctx.restore();
  // d-pad
  const D=P.dpad, a=D.arm, t=19;
  ctx.save();
  // the whole d-pad rocks toward whichever direction is pressed
  const rk=M ? {up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]} : null;
  if (rk && M.lit && rk[M.lit]){ const am=(M.btnAnim[M.lit]||0)*.08; ctx.translate(D.x,D.y); ctx.transform(1,rk[M.lit][0]*am*.6,rk[M.lit][1]*am*.6,1,0,0); ctx.translate(-D.x,-D.y); }
  ctx.fillStyle="#1e2028";
  ctx.beginPath(); ctx.roundRect(D.x-t,D.y-a-t,t*2,a*2+t*2,7); ctx.fill();
  ctx.beginPath(); ctx.roundRect(D.x-a-t,D.y-t,a*2+t*2,t*2,7); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.08)";
  ctx.beginPath(); ctx.arc(D.x,D.y,11,0,Math.PI*2); ctx.fill();
  for (const k of ["up","right","down","left"]) drawMemoButton(k);
  ctx.restore();
  // face buttons
  for (const k of ["x","y","a","b"]) drawMemoButton(k);
  // paw stamps where Bernard pressed
  for (const p of M.paws){ ctx.save(); ctx.globalAlpha=clamp(p.life*2,0,1)*.85; ctx.translate(p.x,p.y); ctx.rotate(p.rot); const s=1.15+(1-clamp(p.life/.75,0,1))*.25; memoDrawPaw(ctx,0,0,s,"rgba(60,34,18,.9)"); ctx.restore(); }
  ctx.restore();
}
function drawMemoButton(k){
  const info=MEMO_INFO[k], p=MEMO_POS[k](), lit=M && M.lit===k, wrong=M && M.wrong===k;
  const isFace=MEMO_KEYS.indexOf(k)>=4;
  const glowA = lit ? (M.litT>0 ? clamp(M.litT*3,0,1)*.9+.1 : 0) : 0;
  const press = M ? (M.btnAnim[k]||0) : 0;
  ctx.save();
  // press-in: the button sinks and squashes a touch
  if (press>0){ ctx.translate(p.x,p.y+press*3); ctx.scale(1-press*.1,1-press*.14); ctx.translate(-p.x,-p.y); }
  if (lit){
    ctx.shadowColor=wrong?"#ff5a45":info.lit; ctx.shadowBlur=34;
  }
  if (isFace){
    const r=MEMO_PAD.face.r;
    const g=ctx.createRadialGradient(p.x-r*.35,p.y-r*.4,r*.1,p.x,p.y,r);
    if (lit && wrong){ g.addColorStop(0,"#ffffff"); g.addColorStop(.4,"#ff8a7a"); g.addColorStop(1,"#b3261e"); }
    else if (lit){ g.addColorStop(0,"#ffffff"); g.addColorStop(.45,info.lit); g.addColorStop(1,info.col); }
    else { g.addColorStop(0,info.lit); g.addColorStop(.35,info.col); g.addColorStop(1,"#111"); }
    ctx.fillStyle="rgba(0,0,0,.35)"; ctx.beginPath(); ctx.arc(p.x+2,p.y+4-press*3,r+2,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,r+(lit?3:0),0,Math.PI*2); ctx.fill();
    ctx.shadowBlur=0;
    chunky(ctx,info.label,p.x,p.y+1,24,"#fff",lit?"#2a2a2a":"#1a1a1a",700);
  } else {
    const s=MEMO_PAD.dpad.arm*.9;
    const g=ctx.createLinearGradient(0,p.y-s/2,0,p.y+s/2);
    if (lit && wrong){ g.addColorStop(0,"#ffb0a6"); g.addColorStop(1,"#d84a3c"); }
    else if (lit){ g.addColorStop(0,"#ffffff"); g.addColorStop(1,"#c8d2e0"); }
    else { g.addColorStop(0,"#3a3d48"); g.addColorStop(1,"#1e2028"); }
    ctx.fillStyle=g;
    ctx.beginPath(); ctx.roundRect(p.x-s/2+2,p.y-s/2+2,s-4,s-4,7); ctx.fill();
    ctx.shadowBlur=0;
    ctx.fillStyle=lit?"#1e2028":"#8fa2b8";
    ctx.font="700 18px system-ui, sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(info.label,p.x,p.y+1);
  }
  if (lit && glowA>0){
    ctx.strokeStyle=(wrong?"rgba(255,90,69,":"rgba(255,255,255,")+glowA+")"; ctx.lineWidth=4;
    ctx.beginPath(); ctx.arc(p.x,p.y,(isFace?MEMO_PAD.face.r:MEMO_PAD.dpad.arm*.5)+12+(1-glowA)*10,0,Math.PI*2); ctx.stroke();
  }
  // during your turn, the next button to press gets no hint — but the ones already done keep a faint green tick ring
  ctx.restore();
}
function drawMemoBernard(){
  const x=108+(M.over?0:(M.lean||0)*50)+(M.nope>0?Math.sin(M.t*30)*6*M.nope:0), y=H-118;
  const bob=M.mood==="happy" ? Math.abs(Math.sin(M.t*12))*10 : M.mood==="listen" ? Math.sin(M.t*3)*3 : Math.sin(M.t*2)*2;
  const tilt=M.mood==="show" ? Math.sin(M.t*6)*.06 : M.mood==="sad" ? .12 : M.mood==="listen" ? (M.lean||0)*.15 : 0;
  softShadow(ctx,x+8,y+8,60,16,.45);
  if (sprReady("hopBernard")){
    const im=SPR.hopBernard, hh=190, ww=hh*(im.naturalWidth/im.naturalHeight);
    drawSprC("hopBernard",x,y-hh/2-bob,ww,hh,tilt,true);
  } else {
    drawPaintBernard(x, y-70-bob);
  }
  // hearts float up when you're doing well
  for (const h of M.hearts){ ctx.save(); ctx.globalAlpha=clamp(h.life,0,1); ctx.fillStyle=h.col; ctx.font="700 18px system-ui, sans-serif"; ctx.textAlign="center"; ctx.fillText("♥",h.x,h.y); ctx.restore(); }
  if (M.mood==="sad" && M.over){ ctx.save(); ctx.globalAlpha=.8; ctx.font="700 22px system-ui, sans-serif"; ctx.fillStyle="#9ec8ff"; ctx.textAlign="center"; ctx.fillText("?",x+40,y-230+Math.sin(M.t*2)*4); ctx.restore(); }
  if (M.bark) memoBubble(x+62,y-252,M.bark,"#fff","#1e2a18");
}
function drawMemoHUD(){
  goldPanel(ctx,16,12,168,60,14);
  ctx.textAlign="left"; ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="#ffe9b0"; ctx.fillText("ROUND",30,32);
  chunky(ctx,String(M.seq.length),30,56,26,"#fff6c9","#4a2408");
  // bones you're holding
  for (let i=0;i<MEMO_BONE_MAX;i++){
    const have=i<M.bones, spin=(have && i===M.bones-1 && M.boneSpin>0) ? Math.sin(M.boneSpin*Math.PI*2)*.6 : 0;
    ctx.save(); ctx.translate(132+i*26,50); ctx.rotate(spin); ctx.globalAlpha=have?1:.22; memoDrawBone(ctx,0,0,1.1,have?"#fff6c9":"#6b5a44"); ctx.restore();
  }
  goldPanel(ctx,W-176,12,160,60,14);
  ctx.textAlign="left"; ctx.font="600 11px Fredoka, system-ui, sans-serif";
  ctx.fillStyle="#ffe9b0"; ctx.fillText("BEST",W-162,32);
  chunky(ctx,String(M.best),W-162,56,26,"#fff6c9","#4a2408");
  const heat=clamp((M.seq.length+(M.party||0))/14,0,1);
  goldPanel(ctx,W/2-120,12,240,28,10);
  ctx.fillStyle="rgba(0,0,0,.25)"; ctx.beginPath(); ctx.roundRect(W/2-108,20,216,12,6); ctx.fill();
  if (heat>0){ ctx.fillStyle=heat>.7?"#ff5a45":"#ffcf3a"; ctx.beginPath(); ctx.roundRect(W/2-108,20,216*heat,12,6); ctx.fill(); }
  ctx.font="700 10px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#4a2408"; ctx.textAlign="center";
  ctx.fillText(heat>.7?"YARD IS LOUD":"YARD",W/2,30);
  // progress dots through this round's sequence
  if (M.seq.length){
    const n=M.seq.length, dw=Math.min(22,560/n), x0=W/2-(n-1)*dw/2, y=164;
    for (let i=0;i<n;i++){
      const done = M.phase==="input" ? i<M.step : M.phase==="show" ? i<M.showI : M.phase==="wait" && M.mood==="happy";
      const cur = (M.phase==="input" && i===M.step) || (M.phase==="show" && i===M.showI-1);
      ctx.fillStyle= done ? "#c9f24d" : cur ? "#fff6c9" : "rgba(255,255,255,.22)";
      ctx.beginPath(); ctx.arc(x0+i*dw,y,Math.min(7,dw*.32)*(cur?1.35:1),0,Math.PI*2); ctx.fill();
    }
  }
  ctx.textAlign="center";
  const pl=(Math.sin(M.pulse)+1)/2;
  if (!M.started){
    goldPanel(ctx,W/2-250,H-124,500,92,18);
    ctx.globalAlpha=.75+pl*.25;
    chunky(ctx,"PRESS ANY BUTTON",W/2,H-80,26,"#fff6c9","#4a1f08",700);
    ctx.globalAlpha=1;
    ctx.font="600 13px Fredoka, system-ui, sans-serif"; ctx.fillStyle="#ffe9b0";
    ctx.fillText("Bernard lights up the pad · press the same buttons back · one more each round",W/2,H-52);
  } else if (M.phase==="input"){
    const low=M.inputT<1.6;
    ctx.fillStyle="rgba(12,8,20,.78)"; ctx.beginPath(); ctx.roundRect(W/2-130,H-76,260,58,16); ctx.fill(); ctx.strokeStyle="rgba(255,207,58,.5)"; ctx.lineWidth=2; ctx.stroke();
    ctx.globalAlpha=.6+pl*.4;
    chunky(ctx,low?"HURRY!":"YOUR TURN",W/2,H-54,22,low?"#ff8a7a":"#c9f24d",low?"#4a1208":"#1f3a08",700);
    ctx.globalAlpha=1;
    // time left for this press
    const f=clamp(M.inputT/M.inputMax,0,1);
    ctx.fillStyle="rgba(0,0,0,.35)"; ctx.beginPath(); ctx.roundRect(W/2-110,H-38,220,10,5); ctx.fill();
    ctx.fillStyle=low?"#ff5a45":"#c9f24d"; ctx.beginPath(); ctx.roundRect(W/2-110,H-38,220*f,10,5); ctx.fill();
  } else if (M.phase==="show"){
    ctx.fillStyle="rgba(12,8,20,.78)"; ctx.beginPath(); ctx.roundRect(W/2-130,H-72,260,44,16); ctx.fill(); ctx.strokeStyle="rgba(255,207,58,.5)"; ctx.lineWidth=2; ctx.stroke();
    chunky(ctx,"WATCH BERNARD",W/2,H-48,22,"#ffcf3a","#4a2408",700);
  }
  for (const t of M.toasts){
    ctx.globalAlpha=clamp(t.life,0,1);
    const pop=1-Math.pow(1-clamp(t.pop,0,1),3);
    ctx.save(); ctx.translate(t.x,t.y); ctx.scale(.6+pop*.4,.6+pop*.4);
    chunky(ctx,t.text,0,0,26,t.col,"#2a1810",700);
    ctx.restore();
  }
  if (M.roundCard){
    const life=M.roundCard.life, a=clamp(life*3,0,1), zoom=1+Math.max(0,life-.8)*2.5;
    if (M.boom){ ctx.globalAlpha=1; } else { ctx.save(); ctx.globalAlpha=a; ctx.translate(W/2,MEMO_WALL.y+MEMO_WALL.h/2); ctx.scale(zoom,zoom);
    ctx.textAlign="center"; ctx.textBaseline="middle"; chunky(ctx,M.roundCard.text,0,0,46,"#fff6c9","#4a2408",700);
    ctx.restore(); }
  }
  if (M.banner){
    const a=clamp(M.banner.life,0,1);
    ctx.globalAlpha=a;
    ctx.save();
    ctx.translate(W/2, 232);
    const sc=1+Math.sin(M.t*10)*.03;
    ctx.scale(sc,sc);
    chunky(ctx,M.banner.text,0,0,32,"#fff6c9","#f0472f",700);
    ctx.restore();
  }
  ctx.globalAlpha=1;
  // sound toggle
  ctx.save(); ctx.globalAlpha=.9; ctx.fillStyle="rgba(0,0,0,.45)"; ctx.beginPath(); ctx.arc(MUSIC_BTN.x,MUSIC_BTN.y,MUSIC_BTN.r,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle="#ffcf3a"; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle=audioOn?"#ffcf3a":"#8a8a8a"; ctx.font="700 16px system-ui, sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(audioOn?"♪":"✕",MUSIC_BTN.x,MUSIC_BTN.y+1); ctx.restore();
}
function drawMemo(){
  ctx.drawImage(mbg,0,0);
  ctx.save();
  // camera punch-in on the boom
  if (M.zoom>0){ const z=1+Math.pow(M.zoom,2)*.07; ctx.translate(W/2,H*.55); ctx.scale(z,z); ctx.translate(-W/2,-H*.55); }
  drawMemoWall();
  drawMemoBeams(false);
  drawSign();
  drawMemoPad();
  drawMemoBeams(true);
  drawMemoBernard();
  drawMemoFireworks();
  for (const s of M.sparks){
    ctx.globalAlpha=clamp(s.life*2,0,1); ctx.fillStyle=s.col;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.sz||3,0,Math.PI*2); ctx.fill();
  }
  for (const r of (M.rings||[])){
    ctx.globalAlpha=clamp(r.life,0,1)*.85;
    ctx.strokeStyle=r.col; ctx.lineWidth=r.w*(.4+r.life);
    ctx.beginPath(); ctx.arc(r.x,r.y,r.r,0,Math.PI*2); ctx.stroke();
  }
  for (const c of M.confetti){
    ctx.globalAlpha=clamp(c.life,0,1); ctx.save(); ctx.translate(c.x,c.y); ctx.rotate(c.rot); ctx.scale(Math.cos(c.sway*1.3),1);
    ctx.fillStyle=c.col; ctx.fillRect(-c.w/2,-c.h/2,c.w,c.h); ctx.restore();
  }
  ctx.globalAlpha=1;
  drawMemoCrowdDogs();
  if (!POSTER) drawMemoBoomText();
  ctx.restore();
  if (M.flash){ ctx.globalAlpha=clamp(M.flash.life*2,0,1)*(M.flash.col==="#ffffff"?.55:.35); ctx.fillStyle=M.flash.col; ctx.fillRect(0,0,W,H); ctx.globalAlpha=1; }
  if (!POSTER) drawMemoHUD();
  if (M.over && !POSTER) drawMemoOver();
  if (glare && !POSTER) drawGlass();
}

const MARKS={
  home:  ["Bernard's","ARCADE"],
  ballies:["Ballies with","BERNARD"],
  tita:  ["Tita","SCOLDER"],
  flap:  ["Bernardy","FLAP"],
  paddle:["Giulia & Nick","PADDLE"],
  air:   ["Flying with","BERNARD"],
  hop:   ["Lane Hoppers","BERNARD"],
  catch: ["Catch with","BERNARD"],
  bba:   ["Bernard's","ADVENTURE"],
  brt:   ["Bernard's","ROAD TRIP"],
  keep:  ["Bernard's","KEEP-AWAY"],
  park:  ["Bernard in","THE PARK"],
  bingo: ["Bernard's","BINGO"],
  mystery: ["Bernard's","MYSTERY"],
  bman: ["Bernard","MAN"],
  cabin: ["Bernard in","THE CABIN"],
  memo:  ["Bernard","SAYS"],
  cups:  ["Bernard Hides","THE BALL"],
  jeep:  ["Bernard Goes","OFF ROAD"]
};
function setMark(which){
  document.querySelector(".mark .eyebrow").textContent=MARKS[which][0];
  document.querySelector(".mark .word").firstChild.textContent=MARKS[which][1];
  document.body.dataset.screen=which;
}
function hideAll(){
  menuHumStop();
  homeEl.classList.remove("on"); menuEl.classList.remove("on");
  titaEl.classList.remove("on"); flapEl.classList.remove("on"); padEl.classList.remove("on");
  airEl.classList.remove("on");
  if (hopEl) hopEl.classList.remove("on");
  if (memoEl) memoEl.classList.remove("on");
  if (cupsEl) cupsEl.classList.remove("on");
  if (catchEl) catchEl.classList.remove("on");
  if (jeepEl) jeepEl.classList.remove("on");
  pauseEl.classList.remove("on"); PAUSED=false;
  const storyEl=document.getElementById("airstory"); if (storyEl) storyEl.classList.remove("on");
  overEl.classList.remove("on","won","lost");
  syncHud();
}
function refreshBests(){
  const get=k=>{ try{ return +localStorage.getItem(k)||0; }catch(e){ return 0; } };
  const set=(id,v)=>{ const el=document.getElementById(id); if(el) el.textContent = v ? "\u2605 "+v : ""; };
  set("bestBallies",get("ballies_best")); set("bestKeep",get("ka_best")); set("bestPark",get("park_best")); set("bestTita",get("tita_best")); set("bestFlap",get("flap_best"));
  set("bestPaddle",get("paddle_best")); set("bestAir",get("air_best")); set("bestHop",get("hop_best")); set("bestJeep",get("jeep_best"));
  set("bestMemo",get("memo_best"));
  set("bestMystery",get("mystery_best"));
  set("bestBman",get("bman_best"));
  set("bestCabin",get("cabin_best"));
  set("bestCups",get("cups_best"));
  set("bestCatch",get("catch_best"));
  set("bestBba",get("bba_best"));
  set("bestBrt",get("brt_best"));
}
function goHome(){
  if (typeof bbaShutdown==="function") bbaShutdown();
  if (typeof Music!=="undefined" && Music.stop) Music.stop();
  if (MODE==="brt" && window.BRT && typeof window.BRT.stop==="function"){ try{ window.BRT.stop(); }catch(e){} }
  const brtRoot=document.getElementById("brt-root");
  if (brtRoot) brtRoot.classList.remove("on");
  if (MODE==="keep" && window.KA && typeof window.KA.stop==="function"){ try{ window.KA.stop(); }catch(e){} }
  const kaRoot=document.getElementById("ka-root"); if (kaRoot) kaRoot.classList.remove("on");
  if (MODE==="park" && window.PK && typeof window.PK.stop==="function"){ try{ window.PK.stop(); }catch(e){} }
  const bpRoot=document.getElementById("bp-root"); if (bpRoot) bpRoot.classList.remove("on");
  if (MODE==="bingo" && window.BG && typeof window.BG.stop==="function"){ try{ window.BG.stop(); }catch(e){} }
  const bgRoot=document.getElementById("bg-root"); if (bgRoot) bgRoot.classList.remove("on");
  if (MODE==="mystery" && window.MY && typeof window.MY.stop==="function"){ try{ window.MY.stop(); }catch(e){} }
  const myRoot=document.getElementById("my-root"); if (myRoot) myRoot.classList.remove("on");
  if (MODE==="bman" && window.BM && typeof window.BM.stop==="function"){ try{ window.BM.stop(); }catch(e){} }
  if (MODE==="cabin" && window.CB && typeof window.CB.stop==="function"){ try{ window.CB.stop(); }catch(e){} }
  const cbRoot=document.getElementById("cb-root"); if (cbRoot) cbRoot.classList.remove("on");
  const bmRoot=document.getElementById("bm-root"); if (bmRoot) bmRoot.classList.remove("on");
  refreshBests();
  hideAll(); homeEl.classList.add("on"); setMark("home");
  MODE="ballies";
  if (G) G.running=false;
  if (T) T.running=false;
  if (F) F.running=false;
  if (P) P.running=false;
  if (A) A.running=false;
  if (LH) LH.running=false;
  if (J) J.running=false;
  if (M) M.running=false;
  if (CU) CU.running=false;
  if (C) C.running=false;
  initCarousel();
  applyNewHighRibbons();
  carouselSyncFocus();
  carouselLayout();
  menuHumStart();
  draw();
}
function openBallies(){
  hideAll(); menuEl.classList.add("on"); setMark("ballies");
  MODE="ballies";
  if (!G){ G=newGame(0); loadBest(); }
  G.running=false; draw();
}
function openTita(){
  hideAll(); titaEl.classList.add("on"); setMark("tita");
  MODE="tita";
  if (!T){ T=newTita(0); loadTitaBest(); }
  T.running=false; drawTita();
}
function openFlap(){
  hideAll(); flapEl.classList.add("on"); setMark("flap");
  MODE="flap";
  if (!F){ F=newFlap(0); loadFlapBest(); }
  F.running=false; drawFlap();
}
function openMemo(){
  hideAll(); memoEl.classList.add("on"); setMark("memo");
  MODE="memo";
  if (!M){ M=newMemo(0); loadMemoBest(); }
  M.running=false; drawMemo();
}
function startMemo(){
  startSays();
  MODE="memo"; setMark("memo");
  hideAll();
  if (!ac) beep(1,.01);
}
function startFlap(){
  const best=F?F.best:0;
  F=newFlap(best);
  MODE="flap"; setMark("flap");
  hideAll();
  if (!ac) beep(1,.01);
}
function openPaddle(){
  hideAll(); padEl.classList.add("on"); setMark("paddle");
  MODE="paddle";
  if (!P){ P=newPaddle(0); loadPBest(); }
  P.running=false; drawPaddle();
}
function setChar(who){
  P_CHAR=who;
  document.getElementById("padGiulia").classList.toggle("chosen",who==="giulia");
  document.getElementById("padNic").classList.toggle("chosen",who==="nic");
}
function startPaddle(){
  const best=P?P.best:0;
  P=newPaddle(best);
  MODE="paddle"; setMark("paddle");
  hideAll();
  if (!ac) beep(1,.01);
}
function openAir(){
  hideAll(); airEl.classList.add("on"); setMark("air");
  MODE="air";
  lastPlanePick="";
  if (!A){ A=newAir(0); loadABest(); }
  A.running=false; drawAir();
}
function setPlane(t){
  const jet=t==="jet";
  A_PLANE=t;
  document.getElementById("airBiplane").classList.toggle("chosen",!jet);
  document.getElementById("airJet").classList.toggle("chosen",jet);
  const airEl=document.getElementById("airmenu");
  if (airEl){
    const shot=airEl.querySelector(".shot");
    airEl.classList.toggle("jet", jet);
    if (shot){ shot.style.opacity="0"; setTimeout(()=>{ shot.style.opacity="1"; }, 70); }
  }
  updateStar();
}
let lastPlanePick="";
function pickPlane(t){
  const same = lastPlanePick===t && A_PLANE===t;
  setPlane(t);
  lastPlanePick=t;
  if (same) startAir();
}
function updateStar(){
  const img=document.getElementById("starPic");
  const cap=document.getElementById("starCap");
  if (!img) return;
  const on = id => document.getElementById(id) && document.getElementById(id).classList.contains("on");
  if (!on("home")) return;
  const id=(GP_ITEMS.home||[])[GP.focus]||"pickFlap";
  const air=id==="pickAir";
  const hop=id==="pickHop";
  const yard=id==="pickBallies", memo=id==="pickMemo", cupsCard=id==="pickCups", cat=id==="pickCatch", bbaCard=id==="pickBba", brtCard=id==="pickBrt", keepCard=id==="pickKeep";
  const which=keepCard?"keep":brtCard?"brt":bbaCard?"bba":cat?"catch":cupsCard?"cups":memo?"memo":yard?"yard":hop?"hop":air?(A_PLANE==="jet"?"jet":"air"):"flap";
  if (img.getAttribute("data-which")===which){ img.style.opacity="1"; return; }
  img.style.opacity="0";
  setTimeout(()=>{
    img.src=hop?"/art/bernard-portrait.jpg":air?(which==="jet"?"/art/bernard-jet-portrait.jpg":"/art/bernard-pilot-portrait.jpg"):"/art/bernard-portrait.jpg";
    img.setAttribute("data-which",which);
    if (cap) cap.textContent=keepCard?"Keep-away":brtCard?"Road trip":bbaCard?"Big adventure":cat?"Catch!":cupsCard?"Hides the ball":memo?"Simon says":yard?"Ball thief":hop?"The hoppers":air?(which==="jet"?"Firefighter":"Pilot"):"The proprietor";
    img.style.opacity="1";
  },90);
}
function startAir(opts){
  const best=A?A.best:0;
  A=newAir(best);
  A.running=false;
  MODE="air"; setMark("air");
  if (opts && opts.skipStory) beginAirPlay();
  else openAirStory("intro");
}
// ---- pause / quit, reachable from every game
function gameRunning(){
  if (MODE==="bba" && bba && bba.phase==="play") return true;
  return (MODE==="tita"&&T&&T.running)||(MODE==="flap"&&F&&F.running)||
         (MODE==="paddle"&&P&&P.running)||(MODE==="air"&&A&&A.running)||
         (MODE==="hop"&&LH&&LH.running)||(MODE==="jeep"&&J&&J.running)||(MODE==="ballies"&&G&&G.running)||
         (MODE==="memo"&&M&&(M.running||M.over))||(MODE==="cups"&&CU&&(CU.running||CU.over))||(MODE==="catch"&&C&&C.running);
}
function togglePause(){
  if (MODE==="bba"){ bbaTogglePause(); return; }
  if (MODE==="memo" && M && M.over) return;
  if (MODE==="cups" && CU && CU.over) return;
  if (!gameRunning()) return;
  PAUSED=!PAUSED;
  pauseEl.classList.toggle("on",PAUSED);
  if (PAUSED){ UI_FOCUS=true; GP.focus=0; GP.lastScreen="pause"; gpApplyFocus(); }
  syncHud();
}
function resumeGame(){ if (PAUSED){ PAUSED=false; pauseEl.classList.remove("on"); } syncHud(); }
function quitToArcade(){
  // don't throw away a high score just because they bailed early
  try{
    if (MODE==="tita"&&T&&T.score>T.best){ T.best=T.score; saveTitaBest(T.best); }
    if (MODE==="flap"&&F&&F.score>F.best){ F.best=F.score; saveFlapBest(F.best); }
    if (MODE==="paddle"&&P&&P.score>P.best){ P.best=P.score; saveP(P.best); }
    if (MODE==="air"&&A&&A.score>A.best){ A.best=A.score; saveABest(A.best); }
    if (MODE==="hop"&&LH&&LH.score>LH.best){ LH.best=LH.score; saveHopBest(LH.best); }
    if (MODE==="jeep"&&J&&J.score>J.best){ J.best=J.score; saveJeepBest(J.best); }
    if (MODE==="ballies"&&G&&G.score>G.best){ G.best=G.score; saveBest(G.best); }
    if (MODE==="catch"&&C&&C.score>C.best){ C.best=C.score; saveCatchBest(C.best); }
  }catch(e){}
  PAUSED=false; goHome();
}
function start(){
  const best=G?G.best:0;
  for (const q of POOPS) q.cool=0;
  G=newGame(best);
  MODE="ballies"; setMark("ballies");
  hideAll();
  if (!ac) beep(1,.01);
}
function startTita(){
  const best=T?T.best:0;
  T=newTita(best);
  MODE="tita"; setMark("tita");
  hideAll();
  if (!ac) beep(1,.01);
}
function startCurrent(){ if (MODE==="tita") startTita(); else if (MODE==="flap") startFlap(); else if (MODE==="paddle") startPaddle(); else if (MODE==="air") startAir({skipStory:true}); else if (MODE==="hop") startHop(); else if (MODE==="jeep") startJeep(); else if (MODE==="memo") startMemo(); else if (MODE==="cups") startCups(); else if (MODE==="catch") startCatch(); else start(); }

document.getElementById("goalNum").textContent=WIN_SCORE;
document.getElementById("titaGoal").textContent=T_WIN;
document.getElementById("startBtn").addEventListener("click",start);
document.getElementById("titaStartBtn").addEventListener("click",startTita);
document.getElementById("flapStartBtn").addEventListener("click",startFlap);
document.getElementById("againBtn").addEventListener("click",startCurrent);
document.getElementById("pickBallies").addEventListener("click",openBallies);
document.getElementById("pickTita").addEventListener("click",openTita);
document.getElementById("pickPaddle").addEventListener("click",openPaddle);
document.getElementById("padStartBtn").addEventListener("click",startPaddle);
document.getElementById("padGiulia").addEventListener("click",()=>setChar("giulia"));
document.getElementById("padNic").addEventListener("click",()=>setChar("nic"));
document.getElementById("hopStartBtn").addEventListener("click",startHop);
const memoStartBtn=document.getElementById("memoStartBtn");
if (memoStartBtn) memoStartBtn.addEventListener("click",startMemo);
const cupsStartBtn=document.getElementById("cupsStartBtn");
if (cupsStartBtn) cupsStartBtn.addEventListener("click",startCups);
const cupsBackBtn=document.getElementById("cupsBack");
if (cupsBackBtn) cupsBackBtn.addEventListener("click",goHome);
const catchStartBtn=document.getElementById("catchStartBtn");
if (catchStartBtn) catchStartBtn.addEventListener("click",startCatch);
const catchBackBtn=document.getElementById("catchBack");
if (catchBackBtn) catchBackBtn.addEventListener("click",goHome);
document.getElementById("hopGiulia").addEventListener("click",()=>setHopChar("giulia"));
document.getElementById("hopNic").addEventListener("click",()=>setHopChar("nic"));
document.getElementById("airStartBtn").addEventListener("click",startAir);
document.getElementById("storyNext").addEventListener("click",storyAdvance);
document.getElementById("airstory").addEventListener("click",e=>{ if (e.target.id==="storyNext"||e.target.closest(".play")) return; storyAdvance(); });
document.getElementById("airBiplane").addEventListener("click",()=>pickPlane("biplane"));
document.getElementById("airBiplane").addEventListener("mouseenter",()=>setPlane("biplane"));
document.getElementById("airJet").addEventListener("click",()=>pickPlane("jet"));
document.getElementById("airJet").addEventListener("mouseenter",()=>setPlane("jet"));
document.getElementById("pauseBtn").addEventListener("click",togglePause);
document.getElementById("pauseResume").addEventListener("click",resumeGame);
document.getElementById("pauseQuit").addEventListener("click",quitToArcade);
document.getElementById("pauseSound").addEventListener("click",()=>{ document.getElementById("soundBtn").click(); document.getElementById("pauseSound").textContent="Sound: "+(audioOn?"on":"off"); });
for (const b of document.querySelectorAll(".backBtn")) b.addEventListener("click",goHome);
document.getElementById("overHome").addEventListener("click",goHome);

document.getElementById("soundBtn").addEventListener("click",e=>{
  audioOn=!audioOn;
  e.target.textContent="Sound: "+(audioOn?"on":"off");
  e.target.setAttribute("aria-pressed",String(audioOn));
  if (audioOn && homeEl.classList.contains("on")) menuHumStart();
  else menuHumStop();
});

let FS_SOFT=false;
function fsOn(){
  return !!(document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement||FS_SOFT);
}
function syncFs(){
  const on=fsOn();
  document.body.classList.toggle("fs", on);
  const b=document.getElementById("fsBtn");
  if (b){
    b.textContent=on?"Exit full":"Full screen";
    b.setAttribute("aria-pressed", String(on));
  }
}
function toggleFullscreen(){
  const on=document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement;
  if (on || FS_SOFT){
    FS_SOFT=false;
    const exit=document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen;
    if (on && exit){ try{ const p=exit.call(document); if (p&&p.catch) p.catch(()=>{}); }catch(e){} }
    syncFs();
    return;
  }
  const el=document.documentElement;
  const req=el.requestFullscreen||el.webkitRequestFullscreen||el.webkitRequestFullScreen||el.msRequestFullscreen;
  let asked=false;
  if (req){
    try{
      const p=req.call(el,{navigationUI:"hide"});
      asked=true;
      if (p&&p.then) p.then(()=>syncFs()).catch(()=>{ FS_SOFT=true; syncFs(); });
    }catch(e){ asked=false; }
  }
  if (!asked){ FS_SOFT=true; syncFs(); }
  try{ if (navigator.getGamepads) navigator.getGamepads(); }catch(e){}
}
const fsBtn=document.getElementById("fsBtn");
if (fsBtn) fsBtn.addEventListener("click", toggleFullscreen);
// Full screen from the controller or keyboard, anywhere in the arcade (games included):
//  - L + R shoulder buttons pressed together (some pads report them as 6/7 instead of 4/5)
//  - the F key
// Browsers often refuse true full screen from a controller press; toggleFullscreen() then
// falls back to filling the whole browser window, which looks the same on the TV.
let fsComboWas=false;
setInterval(()=>{
  let pads=[]; try{ pads=navigator.getGamepads?navigator.getGamepads():[]; }catch(e){}
  let combo=false;
  for (const gp of pads){ if (!gp||!gp.buttons) continue; const p=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
    if ((p(4)||p(6)) && (p(5)||p(7))) combo=true; }
  if (combo && !fsComboWas) toggleFullscreen();
  fsComboWas=combo;
}, 50);
window.addEventListener("keydown", e=>{ if (e.code==="KeyF" && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey){ toggleFullscreen(); } });
document.addEventListener("fullscreenchange", syncFs);
document.addEventListener("webkitfullscreenchange", syncFs);

ambInit();
bakeBackground();
bakeMemoRoom();
bakeTitaRoom();
bakeFlapSky();
bakePaddleSea();
bakeAirSky();
bakeJeepSky();

// Tita Scolder's menu art is rendered from the game's own scene — a posed
// frame of the living room, grabbed off the canvas at load.
function makeTitaPoster(){
  const keep=T;
  T=newTita(0); T.running=false; T.t=1.1; T.pulse=2.2;
  T.player.x=352; T.player.y=486; T.player.face=1; T.player.phase=1.2;
  T.carry=["carrot","sloth"];
  T.dog.x=648; T.dog.y=430; T.dog.face=Math.PI; T.dog.phase=2.1; T.dog.wag=1.4;
  T.dog.crocMode=0; T.dog.target=null;
  T.tita.out=3; T.tita.x=214; T.tita.y=336; T.tita.face=1; T.tita.phase=1.6;
  T.tita.bark={text:"\u00A1Ya!",life:2};
  T.loose=[
    {kind:"gecko", x:604,y:556,spin:.16,fresh:0},
    {kind:"sloth", x:486,y:344,spin:-.3,fresh:0}
  ];
  T.shoes.forEach((sh,i)=>{ sh.gone=i>2; });
  POSTER=true;
  try{
    drawTita();
    const url=cv.toDataURL("image/jpeg",.82);
    document.documentElement.style.setProperty("--ph-tita","url("+url+")");
  }catch(e){}
  POSTER=false;
  T=keep;
}
G=newGame(0); G.running=false;
T=newTita(0); T.running=false;
F=newFlap(0); F.running=false;
P=newPaddle(0); P.running=false;
A=newAir(0); A.running=false;
J=newJeep(0); J.running=false;
LH=newHop(0); LH.running=false;
M=newMemo(0); M.running=false;
C=newCatch(0); C.running=false;
loadBest(); loadTitaBest(); loadFlapBest(); loadPBest(); loadABest(); loadJeepBest(); loadHopBest(); loadMemoBest(); loadCatchBest();

// Bernardy Flap's card art, rendered from a posed frame of the game
function makeFlapPoster(){
  const keep=F;
  F=newFlap(0); F.running=false; F.started=true; F.t=1.4; F.pulse=2.1;
  F.bird.x=250; F.bird.y=286; F.bird.vy=-150; F.bird.tilt=-.32;
  F.bird.flap=1; F.bird.wing=1.9;
  F.gates=[
    {x:470,gapY:250,gapH:206,passed:false,kind:"green",ball:{y:250,taken:false,spin:.4}},
    {x:760,gapY:352,gapH:196,passed:false,kind:"gold", ball:{y:352,taken:false,spin:1.1}}
  ];
  F.score=180; F.passed=18;
  POSTER=true;
  try{
    drawFlap();
    document.documentElement.style.setProperty("--ph-flap","url("+cv.toDataURL("image/jpeg",.82)+")");
  }catch(e){}
  POSTER=false;
  F=keep;
}
function makePaddlePoster(){
  const keep=P, keepChar=P_CHAR;
  P=newPaddle(0); P.running=false; P.started=true; P.t=1.3; P.pulse=2.0; P.dist=600;
  P.vx=210; P.rider.y=402; P.rider.stroke=.55;
  P.items=[{wx:900,y:330,kind:"gold",taken:false,bob:1},
           {wx:1040,y:470,kind:"green",taken:false,bob:2.4}];
  P.hazards=[{wx:1130,y:392,type:"shark",phase:.6,hit:false,amp:0},
             {wx:760,y:560,type:"kelp",phase:1.2,hit:false,amp:0}];
  for(let i=0;i<5;i++) P.wake.push({wx:P.dist-30-i*26,y:P.rider.y+18,life:1-i*.15,r:8+i*5});
  POSTER=true;
  try{
    drawPaddle();
    document.documentElement.style.setProperty("--ph-paddle","url("+cv.toDataURL("image/jpeg",.82)+")");
  }catch(e){}
  POSTER=false;
  P=keep; P_CHAR=keepChar;
}
function makeAirPoster(){
  const keep=A;
  A=newAir(0); A.running=false; A.started=true; A.t=1.2; A.pulse=2; A.scroll=800;
  A.ship.y=300; A.ship.tilt=-.14;
  A.clouds=[{wx:1180,y:180,w:150,h:70},{wx:1400,y:430,w:120,h:60}];
  A.items=[{wx:1080,y:260,kind:"green",taken:false,bob:1},{wx:1146,y:270,kind:"gold",taken:false,bob:2},{wx:1212,y:262,kind:"green",taken:false,bob:3}];
  A.birdsL=[{wx:1320,y:330,amp:0,ph:0,sp:0,dead:false,flap:1}];
  A.balloons=[{wx:1520,y:250,cat:true,popped:false,bob:0}];
  A.pickups=[{wx:1290,y:420,tier:1,taken:false,spin:.8}];
  A.squirrel=5;
  POSTER=true;
  try{ drawAir(); document.documentElement.style.setProperty("--ph-air","url("+cv.toDataURL("image/jpeg",.82)+")"); }catch(e){}
  POSTER=false; A=keep;
}
function makeBalliesPoster(){
  const keep=G, keepMode=MODE;
  G=newGame(0); G.running=false; G.t=1.2; G.pulse=2;
  G.player.x=470; G.player.y=470; G.player.face=0; G.player.step=1;
  G.dog.x=330; G.dog.y=440; G.dog.face=0; G.dog.hasBall="gold"; G.dog.phase=1;
  G.carry=["green","gold"];
  G.balls=[newBall(560,520,"red"),newBall(620,430,"green"),newBall(420,560,"gold")];
  G.balls[1].z=60;
  POSTER=true;
  try{ draw(); document.documentElement.style.setProperty("--ph-ballies","url("+cv.toDataURL("image/jpeg",.82)+")"); }catch(e){}
  POSTER=false; G=keep; MODE=keepMode;
}
function makeMemoPoster(){
  bakeMemoRoom();
  const keep=M, keepMode=MODE;
  M=newMemo(0); M.running=false; M.t=1; M.started=true; M.seq=["a","up","b"]; M.lit="a"; M.litT=.3; M.mood="show";
  M.bark={text:"Watch!",life:1};
  POSTER=true;
  try{ drawMemo(); document.documentElement.style.setProperty("--ph-memo","url("+cv.toDataURL("image/jpeg",.82)+")"); }catch(e){}
  POSTER=false; M=keep; MODE=keepMode;
}
function makeCatchPoster(){
  const keep=C, keepMode=MODE;
  C=newCatch(0); C.t=1.4; C.score=180; C.combo=6; C.lives=3; C.running=false;
  C.dog.x=430; C.dog.y=CATCH_FEET-70; C.dog.on=false; C.dog.vy=-80; C.dog.face=1;
  C.balls=[
    {x:470,y:360,kind:"gold",r:15,spin:1,vx:0,vy:80},
    {x:250,y:180,kind:"red",r:17,spin:.4,vx:0,vy:90},
    {x:640,y:240,kind:"green",r:17,spin:2,vx:0,vy:100}
  ];
  C.bees=[{x:760,y:300,dir:-1,v:0,t:1}];
  C.mud=[{x:180,y:420,vy:0,vx:0,r:16,spin:.5}];
  C.spr[0].on=true;
  POSTER=true;
  try{ drawCatch(); document.documentElement.style.setProperty("--ph-catch","url("+cv.toDataURL("image/jpeg",.82)+")"); }catch(e){}
  POSTER=false; C=keep; MODE=keepMode;
}
function makePosters(){ makeTitaPoster(); makeFlapPoster(); makePaddlePoster(); makeAirPoster(); makeBalliesPoster(); makeMemoPoster(); makeCupsPoster(); makeCatchPoster(); }
makePosters();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(makePosters);
setMark("home");
refreshBests();
initCarousel();
applyNewHighRibbons();
menuHumStart();
draw();
requestAnimationFrame(frame);
window.__BA={
  spawn(){ if(A) spawnBoss(); },
  go(n){ if(A){ A.scroll=n; A.started=true; A.running=true; } },
  plane(){ return A_PLANE; },
  god(){ if(A&&A.ship){ A.ship.inv=99; A.lives=3; } },
  setW(n){ if(A) A.weapon=n|0; },
  hit(){ if(A) airHit("test hit","plane"); },
  hurt(n){ if(A&&A.boss){ A.boss.hp=Math.max(0,A.boss.hp-(n||1)); if(A.boss.hp>0 && A.boss.hp<=10) bossBreakDown(A.boss); if(A.boss.hp<=0){ A.boss.hp=0; A.boss.state="crack"; A.boss.crack=0; } } },
  state(){ return A?{weapon:A.weapon,lives:A.lives,phase:A.phase,started:!!A.started,scroll:Math.round(A.scroll),aliens:A.aliens.length,eshots:A.eshots.length,boss:A.boss&&A.boss.mode,hp:A.boss&&A.boss.hp,stage:A.boss&&A.boss.stage,kinds:(A.aliens||[]).map(a=>a.kind)}:null; },
  jeep(){ return J?{speed:Math.round(J.speed),x:Math.round(J.jeep.x),lane:+J.jeep.lane.toFixed(2),air:Math.round(J.air),fuel:Math.round(J.fuel),dist:Math.round(J.dist),started:!!J.started,running:!!J.running,yell:J.yell.text,cars:(J.cars||[]).length,cross:J.crosses.length}:null; },
  jeepGo(n){ if(J){ J.dist=n; J.started=true; J.running=true; J.fuel=100; jSpawnAhead(); } },
  jeepFuel(){ if(J) J.fuel=100; },
  hop(){ return LH?{score:LH.score,best:LH.best,c:+LH.player.c.toFixed(2),r:LH.player.r,started:!!LH.started,running:!!LH.running,ferry:!!LH.ferry,ready:hFerryReady(),cars:LH.cars.length,char:H_CHAR}:null; },
  car(){ return {i:CAR.index,pos:+CAR.pos.toFixed(2)}; },
  carNudge(d){ carouselNudge(d||1); },
  hopGo(n){ if(LH){ LH.player.r=n; LH.started=true; LH.running=true; } },
  hopRide(){ hFerry(); },
  memoOpen(){ openMemo(); }, memoStart(){ startMemo(); }, memo(){ return M; }, memoPress(k){ memoPress(k); }
};
// =============================================================================
// Bernard's Big Adventure
// A self-contained 2D stage. Nothing above this line belongs to this game.
// Edit the three blocks marked LEVEL, COLORS, and SPEEDS.
// Everything is drawn on a canvas. No images, no audio files, no Three.js.
// =============================================================================

// ----- LEVEL ---------------------------------------------------------------
// One character is one tile. The top string is the sky, the bottom is the ground.
//   . empty          = grass ground
//   B brick          ? treat box (pops a ball)     N treat box (pops a bone)
//   o green ball     R red ball                    Q golden squeaky toy
//   S squirrel       C cat                         W crow
//   H fire hydrant   - still platform              M moving platform
//   P water bowl     D doghouse (the goal)
// Bricks belong on row 5 (two tiles above Bernard's head) so Big Bernard
// can still walk underneath them. Do not move them down a row.
const BBA_MAP = [
"............................................................................................................................................................................................................................................................................................................",
"............................................................................................................................................................................................................................................................................................................",
"............................................................................................................................................................................................................................................................................................................",
"............................................................................................................................................................................................................W.....................W.................W.................W.....................................",
"...................................................................................................................................................................Q........................................................................................................................................",
"..................................R.?.......BB............N.......?.................B.B...............?...................N...............?.........BB.............-......................?.......B.B.............N.................?..........BB...............?.........N.................................",
"....................o.............-.............................o....................R..............o...................................o....................o..-.........o........................R........................o....................R............o.............................................",
"....o.o.o.o.R.o.o.o.o.H.o.o.S.o.R.o.o.o.o.o.o..-..o.R.o.o.o.C.o.o.o.o.H.o.R.o...--..o.o.o.S.o.R.H.o.o.o.o.o.S.o....M....o.o.o.R.C.o.o.H.o.o.S.o.R.P.o.o.o.H.o-o.o.o.o.o.....o.R.C.o.S.o.o.o.o.H.o.o.o.o.R.o.o....M....o.o.o.o.S.o.o.o.H.o.R.C.o.o.o.o.o..-.-..o.o.R.S.o.H.o.C.o.H.o.....o.o.o.R.o.o.D.o.o...",
"==============================================...=============================.....=============================........================================================....==================================........==================================.....=======================....===================="
];

// ----- COLORS --------------------------------------------------------------
const BBA_COLORS = {
  fur:"#e0853a", furDeep:"#c86a2e", cheek:"#f2a45e",
  saddle:"#161310", mask:"#1a1614", chest:"#fff8ee", nose:"#14110f",
  ear:"#161310", earIn:"#e0a05a", outline:"#1c140f",
  eye:"#fffdf8", pupil:"#24180f",
  ball:"#C6FF00", ballRed:"#FF2A2A",
  grass:"#22e03a", grassTop:"#c6ff4a", dirt:"#c16a32", dirtDeep:"#8a3e16",
  brick:"#ef5b45", brickDark:"#b9342c", mortar:"#ffb39a",
  gold:"#ffd24a", goldDeep:"#e08a12",
  skyTop:"#1d5fd6", skyHorizon:"#bfe9ff",
  wood:"#d0893c", roofRed:"#e23b3b", roofBlue:"#3a7bff", roofGreen:"#2fbf55",
  wall:"#fff3d6", ink:"#1c140f", cream:"#fff6c9", leaf:"#1ea84a"
};

// ----- SPEEDS --------------------------------------------------------------
// walk / run / enemies are in tiles per second. Jump physics is in pixels.
const BBA_SPEED = {
  walk:5.3, run:8.4,
  jump:490, gravity:1900,
  squirrel:1.65, cat:1.25, crow:1.35,
  kick:8, plat:3.5
};
const BBA_T = 48;
const BBA_VW = 960;
const BBA_VH = 540;
const BBA_PAR = 150;

let bba = null;

function bbaPadDefault(){
  return { jump:0, jump2:3, run:2, bark:1, start:9, select:8, l:4, r:5 };
}
function bbaLoadPad(){
  const d = bbaPadDefault();
  try{
    const s = JSON.parse(localStorage.getItem("bba_pad") || "null");
    if (s && typeof s.jump === "number") return Object.assign(d, s);
  }catch(e){}
  return d;
}
function bbaSavePad(map){
  try{ localStorage.setItem("bba_pad", JSON.stringify(map)); }catch(e){}
}
function bbaSaveBest(v){
  try{
    const o = +localStorage.getItem("bba_best") || 0;
    if (v > o){ ARCADE_FLASH.bba = true; localStorage.setItem("bba_best", String(v)); if (bba) bba.best = v; }
  }catch(e){}
}
function bbaSfxJump(){ beep(200,.08,"sawtooth",.055); setTimeout(function(){ beep(130,.1,"sawtooth",.04); }, 60); }
function bbaSfxBall(){ beep(980,.07,"sine",.05); }
function bbaSfxBone(){ beep(150,.12,"square",.06); setTimeout(function(){ beep(90,.14,"triangle",.05); }, 80); }
function bbaSfxBark(){ beep(240,.09,"sawtooth",.07); setTimeout(function(){ beep(160,.12,"sawtooth",.055); }, 80); }
function bbaSfxHurt(){ beep(100,.22,"sawtooth",.07); }
function bbaSfxPower(){ [523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ beep(f,.1,"square",.045); }, i*65); }); }
function bbaSfxWin(){ [392,523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ beep(f,.16,"square",.05); }, i*130); }); }
function bbaSfxStomp(){ beep(180,.08,"square",.05); }
function bbaSfxOne(){ beep(660,.08,"square",.05); setTimeout(function(){ beep(880,.12,"square",.05); }, 90); }

function bbaMake(w, h, draw){
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.lineJoin = "round";
  g.lineCap = "round";
  draw(g);
  return c;
}
function bbaPathRound(g, x, y, w, h, r){
  r = Math.max(0, Math.min(r, w/2, h/2));
  g.beginPath();
  g.moveTo(x+r, y);
  g.arcTo(x+w, y, x+w, y+h, r);
  g.arcTo(x+w, y+h, x, y+h, r);
  g.arcTo(x, y+h, x, y, r);
  g.arcTo(x, y, x+w, y, r);
  g.closePath();
}
function bbaRR(g, x, y, w, h, r, fill, strokeW){
  bbaPathRound(g, x, y, w, h, r);
  g.fillStyle = fill;
  g.fill();
  g.save();
  g.clip();
  const gr = g.createLinearGradient(x, y, x, y+h);
  gr.addColorStop(0, "rgba(255,255,255,.45)");
  gr.addColorStop(0.42, "rgba(255,255,255,0)");
  gr.addColorStop(1, "rgba(0,0,0,.14)");
  g.fillStyle = gr;
  g.fillRect(x, y-1, w, h+2);
  g.restore();
  if (strokeW){
    bbaPathRound(g, x, y, w, h, r);
    g.lineWidth = strokeW;
    g.strokeStyle = BBA_COLORS.outline;
    g.stroke();
  }
}
function bbaOval(g, x, y, rx, ry, fill, strokeW){
  g.beginPath();
  g.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, Math.PI*2);
  if (fill){
    g.fillStyle = fill;
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = "rgba(255,255,255,.32)";
    g.beginPath();
    g.ellipse(x-rx*0.28, y-ry*0.42, Math.max(1,rx*0.5), Math.max(1,ry*0.36), -0.5, 0, 7);
    g.fill();
    g.restore();
  }
  if (strokeW){
    g.beginPath();
    g.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, Math.PI*2);
    g.lineWidth = strokeW;
    g.strokeStyle = BBA_COLORS.outline;
    g.stroke();
  }
}
function bbaLimb(g, x1, y1, x2, y2, far){
  const C = BBA_COLORS;
  g.lineCap = "round";
  g.strokeStyle = C.outline;
  g.lineWidth = far ? 18 : 22;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  g.strokeStyle = far ? C.furDeep : C.fur;
  g.lineWidth = far ? 11 : 14;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  bbaOval(g, x2, y2+1, far?7:8, far?5.5:6.5, far?C.furDeep:C.fur, 6);
}
function bbaEar(g, x, y, rot, sc){
  const C = BBA_COLORS;
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(sc, sc);
  g.beginPath();
  g.moveTo(-8, 10);
  g.quadraticCurveTo(-14, -16, 0, -40);
  g.quadraticCurveTo(14, -16, 10, 10);
  g.closePath();
  g.fillStyle = C.ear;
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = C.outline;
  g.stroke();
  g.beginPath();
  g.moveTo(-3, 6);
  g.quadraticCurveTo(-6, -10, 1, -26);
  g.quadraticCurveTo(8, -10, 5, 6);
  g.closePath();
  g.fillStyle = C.earIn;
  g.fill();
  g.restore();
}
function bbaPaintDog(g, pose){
  const C = BBA_COLORS;
  const wag = pose==="idle0"?-0.75:pose==="idle1"?0:pose==="idle2"?0.6:pose==="idle3"?0.2:pose==="win"?1.1:pose==="jump"?0.15:-0.2;
  const blink = pose==="idle3" || pose==="hurt";
  const drop = pose==="crouch" ? 28 : 0;
  const earUp = pose==="jump" ? -0.65 : pose==="fall" ? 0.3 : pose==="win" ? -0.15 : 0;
  const legs = {
    run0:{b:46,bl:0,f:-44,fl:2},
    run1:{b:8,bl:-40,f:-4,fl:-32},
    run2:{b:-44,bl:2,f:46,fl:0},
    run3:{b:-8,bl:-34,f:10,fl:-40},
    jump:{b:-30,bl:-36,f:-36,fl:-32},
    fall:{b:18,bl:10,f:24,fl:14},
    crouch:{b:16,bl:-6,f:-12,fl:-4},
    hurt:{b:-8,bl:6,f:14,fl:6}
  }[pose] || {b:0,bl:0,f:0,fl:0};
  g.save();
  if (pose==="hurt") g.translate(12, 6);
  g.save();
  g.translate(86, 150+drop*0.25);
  g.rotate(wag);
  bbaOval(g, -42, 6, 44, 20, C.fur, 8);
  bbaOval(g, -44, -10, 34, 14, C.saddle, 7);
  g.restore();
  bbaLimb(g, 110, 168+drop, 110+legs.b*0.4, 236, true);
  bbaLimb(g, 168, 172+drop, 168+legs.f*0.4, 236, true);
  bbaOval(g, 150, 164+drop, 64, 40, C.fur, 8);
  bbaOval(g, 136, 146+drop, 46, 20, C.saddle, 8);
  bbaOval(g, 190, 176+drop, 24, 20, C.chest, 7);
  bbaLimb(g, 124, 176+drop, 124+legs.b, 248+Math.min(0, legs.bl), false);
  bbaLimb(g, 186, 180+drop, 186+legs.f, 248+Math.min(0, legs.fl), false);
  const hx = 222, hy = 112+drop*0.7;
  bbaOval(g, hx, hy, 40, 36, C.fur, 8);
  bbaOval(g, hx+16, hy+18, 18, 14, C.cheek, 0);
  g.beginPath();
  g.moveTo(hx-8, hy-16);
  g.quadraticCurveTo(hx+36, hy-30, hx+46, hy+6);
  g.quadraticCurveTo(hx+42, hy+28, hx+12, hy+16);
  g.quadraticCurveTo(hx-10, hy+2, hx-14, hy-8);
  g.closePath();
  g.fillStyle = C.mask;
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = C.outline;
  g.stroke();
  bbaEar(g, hx-18, hy-8, -0.3+earUp, 1.05);
  bbaEar(g, hx+6, hy-20, 0.08+earUp, 1.15);
  if (blink){
    g.strokeStyle = "#fff";
    g.lineWidth = 7;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(hx+8, hy-2);
    g.quadraticCurveTo(hx+22, hy-14, hx+36, hy);
    g.stroke();
  } else {
    bbaOval(g, hx+18, hy-6, 16, 17, C.eye, 7);
    bbaOval(g, hx+22, hy-3, 7, 8, C.pupil, 0);
    bbaOval(g, hx+26, hy-10, 4.5, 4.5, "#fff", 0);
  }
  bbaOval(g, hx+40, hy+12, 10, 8, C.nose, 7);
  bbaOval(g, hx+36, hy+9, 3, 2, "rgba(255,255,255,.9)", 0);
  g.lineCap = "round";
  g.strokeStyle = C.outline;
  g.lineWidth = 5;
  if (pose==="win") bbaOval(g, hx+20, hy+26, 10, 12, "#ff5d6c", 6);
  else if (pose==="hurt"){
    g.beginPath(); g.moveTo(hx+12, hy+24); g.lineTo(hx+32, hy+20); g.stroke();
  } else {
    g.beginPath(); g.arc(hx+16, hy+22, 11, 0.1, 1.2); g.stroke();
  }
  g.restore();
}

const BBA_DOG = { w:300, h:270, ax:150, ay:248, body:172 };

function bbaBakeBall(color){
  const frames = [];
  for (let i=0;i<8;i++){
    frames.push(bbaMake(72, 72, function(g){
      g.translate(36, 36);
      bbaOval(g, 0, 0, 28, 28, color, 7);
      g.save();
      g.rotate(i * Math.PI/4);
      g.strokeStyle = "#fff";
      g.lineWidth = 5;
      g.beginPath();
      g.ellipse(0, 0, 12, 24, 0, 0.65, 2.5);
      g.stroke();
      g.restore();
      g.fillStyle = "rgba(255,255,255,.7)";
      g.beginPath();
      g.ellipse(-8, -10, 7, 4.5, -0.5, 0, 7);
      g.fill();
    }));
  }
  return frames;
}
function bbaBakeSquirrel(){
  function paint(g, step, flat){
    const C = BBA_COLORS;
    if (flat){
      bbaOval(g, 48, 58, 36, 12, "#c47a3a", 7);
      bbaOval(g, 78, 50, 16, 10, "#8a4e22", 6);
      bbaOval(g, 30, 54, 6, 5, "#fff", 5);
      return;
    }
    const lift = step ? -8 : 0;
    g.save();
    g.translate(18, 36);
    g.rotate(step ? 0.4 : -0.2);
    bbaOval(g, 0, 0, 18, 14, "#a86428", 7);
    g.restore();
    bbaOval(g, 52, 40+lift, 24, 16, "#d4843c", 7);
    bbaOval(g, 56, 46+lift, 12, 8, "#ffe0b8", 0);
    bbaLimb(g, 40, 48, 36, 64+(step?0:-6), true);
    bbaLimb(g, 62, 50, 68, 66+(step?-6:0), false);
    bbaOval(g, 70, 30+lift, 14, 12, "#e09048", 7);
    bbaOval(g, 66, 22+lift, 5, 7, "#a86428", 5);
    bbaOval(g, 76, 28+lift, 4.5, 4.5, "#fff", 4);
    bbaOval(g, 77, 28+lift, 2, 2, "#24180f", 0);
  }
  return {
    a:bbaMake(100, 80, function(g){ paint(g, 0, false); }),
    b:bbaMake(100, 80, function(g){ paint(g, 1, false); }),
    f:bbaMake(100, 80, function(g){ paint(g, 0, true); })
  };
}
function bbaBakeCat(){
  function walk(g, step){
    const lift = step ? -6 : 0;
    bbaOval(g, 28, 48, 16, 8, "#e07a32", 6);
    bbaOval(g, 58, 46+lift, 28, 18, "#f0943e", 7);
    bbaOval(g, 70, 52+lift, 12, 8, "#fff6ea", 0);
    g.strokeStyle = "#c86420"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(48, 40+lift); g.lineTo(62, 44+lift); g.stroke();
    g.beginPath(); g.moveTo(50, 48+lift); g.lineTo(64, 50+lift); g.stroke();
    bbaLimb(g, 46, 54, 42, 70+(step?0:-8), true);
    bbaLimb(g, 70, 56, 76, 72+(step?-8:0), false);
    bbaOval(g, 84, 36+lift, 16, 14, "#f0943e", 7);
    bbaRR(g, 74, 16+lift, 8, 16, 4, "#f0943e", 6);
    bbaRR(g, 90, 18+lift, 8, 14, 4, "#e07a32", 6);
    bbaOval(g, 90, 34+lift, 5, 5, "#fff", 4);
    bbaOval(g, 91, 34+lift, 2.2, 2.4, "#24180f", 0);
    bbaOval(g, 98, 40+lift, 3.5, 2.6, "#ff8aa0", 4);
  }
  return {
    a:bbaMake(120, 90, function(g){ walk(g, 0); }),
    b:bbaMake(120, 90, function(g){ walk(g, 1); }),
    c:bbaMake(90, 90, function(g){
      bbaOval(g, 46, 48, 30, 26, "#f0943e", 8);
      bbaOval(g, 46, 50, 16, 12, "#ffe0c2", 0);
      g.strokeStyle = "#c86420"; g.lineWidth = 4;
      g.beginPath(); g.arc(46, 48, 14, 0.4, 2.2); g.stroke();
      bbaRR(g, 28, 22, 10, 16, 5, "#e07a32", 6);
      bbaRR(g, 52, 18, 10, 18, 5, "#f0943e", 6);
      bbaOval(g, 58, 42, 5, 5, "#fff", 4);
      bbaOval(g, 59, 42, 2, 2, "#24180f", 0);
    })
  };
}
function bbaBakeCrow(){
  function bird(g, up){
    g.save();
    g.translate(20, 46);
    g.rotate(up ? -0.7 : 0.25);
    bbaOval(g, 0, 0, 18, 10, "#2a2438", 6);
    g.restore();
    bbaOval(g, 58, 40, 26, 16, "#221c2e", 7);
    bbaOval(g, 82, 36, 12, 10, "#221c2e", 6);
    bbaRR(g, 90, 34, 16, 7, 3, "#ffcf3a", 5);
    bbaOval(g, 80, 32, 5, 5, "#fff", 4);
    bbaOval(g, 81, 32, 2.2, 2.2, "#24180f", 0);
    bbaOval(g, 48, 36, 8, 5, "rgba(255,255,255,.18)", 0);
  }
  return {
    a:bbaMake(120, 80, function(g){ bird(g, true); }),
    b:bbaMake(120, 80, function(g){ bird(g, false); })
  };
}
function bbaHouse(g, x, roof){
  const C = BBA_COLORS;
  bbaRR(g, x, 78, 108, 86, 8, C.wall, 7);
  g.beginPath();
  g.moveTo(x-12, 86);
  g.lineTo(x+54, 28);
  g.lineTo(x+120, 86);
  g.closePath();
  g.fillStyle = roof;
  g.fill();
  g.lineWidth = 7;
  g.strokeStyle = C.outline;
  g.stroke();
  g.save();
  g.clip();
  g.fillStyle = "rgba(255,255,255,.28)";
  g.beginPath();
  g.moveTo(x-12, 86); g.lineTo(x+54, 28); g.lineTo(x+54, 86); g.closePath();
  g.fill();
  g.restore();
  bbaRR(g, x+16, 98, 26, 26, 5, "#b9e6ff", 6);
  g.fillStyle = "rgba(255,255,255,.7)";
  g.fillRect(x+20, 102, 6, 16);
  bbaRR(g, x+62, 112, 26, 52, 5, "#6a3a22", 6);
  bbaOval(g, x+80, 140, 3, 3, "#ffd24a", 0);
}
function bbaBakeWorld(){
  const C = BBA_COLORS;
  const s = {};
  s.sky = bbaMake(8, 540, function(g){
    const gr = g.createLinearGradient(0, 0, 0, 540);
    gr.addColorStop(0, C.skyTop);
    gr.addColorStop(0.62, "#6eb6f2");
    gr.addColorStop(1, C.skyHorizon);
    g.fillStyle = gr;
    g.fillRect(0, 0, 8, 540);
  });
  s.sun = bbaMake(120, 120, function(g){
    const gr = g.createRadialGradient(60, 60, 10, 60, 60, 58);
    gr.addColorStop(0, "#fff6c4");
    gr.addColorStop(0.55, "#ffe08a");
    gr.addColorStop(1, "rgba(255,224,138,0)");
    g.fillStyle = gr;
    g.beginPath(); g.arc(60, 60, 58, 0, 7); g.fill();
  });
  s.hills = bbaMake(640, 220, function(g){
    g.clearRect(0, 0, 640, 220);
    function hill(y, col, h){
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(0, y+40);
      for (let x=0;x<=640;x+=40){
        const yy = y - Math.sin(x*0.02)*18 - Math.sin(x*0.008)*10;
        g.lineTo(x, yy);
      }
      g.lineTo(640, 220); g.lineTo(0, 220); g.closePath();
      g.fill();
    }
    hill(90, "#7dce63", 1);
    hill(130, "#3dae45", 1);
  });
  s.clouds = bbaMake(720, 160, function(g){
    function cloud(x, y, sc){
      g.save(); g.translate(x, y); g.scale(sc, sc);
      bbaOval(g, 0, 20, 28, 18, "#fff", 6);
      bbaOval(g, 30, 14, 34, 24, "#fff", 6);
      bbaOval(g, 62, 22, 26, 16, "#fff", 6);
      g.restore();
    }
    cloud(80, 40, 1);
    cloud(300, 70, 0.85);
    cloud(500, 36, 1.15);
  });
  s.houses = bbaMake(860, 200, function(g){
    bbaHouse(g, 20, C.roofRed);
    bbaHouse(g, 230, C.roofBlue);
    bbaHouse(g, 450, C.roofGreen);
    bbaHouse(g, 660, C.roofRed);
    // bushes between
    bbaOval(g, 180, 150, 28, 18, C.leaf, 6);
    bbaOval(g, 400, 154, 24, 16, "#187a38", 6);
    bbaOval(g, 620, 150, 26, 16, C.leaf, 6);
  });
  s.fence = bbaMake(480, 120, function(g){
    // rails
    bbaRR(g, 0, 28, 480, 14, 6, C.wood, 6);
    bbaRR(g, 0, 62, 480, 12, 6, "#b8742e", 6);
    for (let x=16; x<480; x+=48){
      bbaRR(g, x, 8, 16, 100, 5, "#e0a058", 6);
      bbaOval(g, x+8, 10, 8, 6, "#f2c48a", 0);
    }
    bbaOval(g, 70, 86, 34, 22, C.leaf, 6);
    bbaOval(g, 250, 90, 40, 24, "#187a38", 6);
    bbaOval(g, 400, 84, 30, 20, C.leaf, 6);
  });
  s.dirt = bbaMake(96, 96, function(g){
    g.fillStyle = C.dirt;
    g.fillRect(0, 0, 96, 96);
    g.fillStyle = "rgba(0,0,0,.08)";
    g.beginPath(); g.ellipse(24, 40, 7, 4, 0.4, 0, 7); g.fill();
    g.beginPath(); g.ellipse(68, 70, 9, 5, -0.3, 0, 7); g.fill();
    g.fillStyle = "rgba(255,220,170,.12)";
    g.beginPath(); g.ellipse(50, 24, 5, 3, 0.2, 0, 7); g.fill();
  });
  s.grass = bbaMake(96, 64, function(g){
    bbaRR(g, 0, 22, 96, 42, 8, C.grass, 0);
    g.fillStyle = C.grassTop;
    bbaPathRound(g, 0, 18, 96, 22, 8);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.35)";
    g.fillRect(8, 22, 80, 6);
    g.strokeStyle = C.outline;
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(0, 28);
    g.quadraticCurveTo(16, 8, 28, 26);
    g.quadraticCurveTo(40, 4, 52, 26);
    g.quadraticCurveTo(70, 10, 84, 24);
    g.quadraticCurveTo(96, 12, 96, 28);
    g.stroke();
    // flower
    bbaOval(g, 64, 16, 5, 5, "#ff5d8a", 4);
    bbaOval(g, 64, 16, 2, 2, "#ffe14a", 0);
  });
  s.grassB = bbaMake(96, 64, function(g){
    bbaRR(g, 0, 22, 96, 42, 8, C.grass, 0);
    g.fillStyle = C.grassTop;
    bbaPathRound(g, 0, 18, 96, 20, 8);
    g.fill();
    g.strokeStyle = C.outline; g.lineWidth = 6;
    g.beginPath();
    g.moveTo(0, 30);
    g.quadraticCurveTo(20, 12, 36, 28);
    g.quadraticCurveTo(58, 6, 78, 26);
    g.lineTo(96, 24);
    g.stroke();
  });
  s.brick = bbaMake(96, 96, function(g){
    bbaRR(g, 2, 2, 92, 92, 10, C.brick, 8);
    g.strokeStyle = "rgba(90,20,16,.45)";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(8, 34); g.lineTo(88, 34);
    g.moveTo(8, 64); g.lineTo(88, 64);
    g.moveTo(30, 8); g.lineTo(30, 34);
    g.moveTo(62, 34); g.lineTo(62, 64);
    g.moveTo(24, 64); g.lineTo(24, 90);
    g.stroke();
  });
  s.box = bbaMake(96, 96, function(g){
    bbaRR(g, 2, 2, 92, 92, 12, C.gold, 8);
    bbaOval(g, 48, 50, 22, 22, C.goldDeep, 6);
    // paw
    g.fillStyle = "#fff6d8";
    g.beginPath(); g.arc(48, 56, 8, 0, 7); g.fill();
    g.beginPath(); g.arc(38, 42, 4.5, 0, 7); g.fill();
    g.beginPath(); g.arc(48, 38, 4.5, 0, 7); g.fill();
    g.beginPath(); g.arc(58, 42, 4.5, 0, 7); g.fill();
  });
  s.boxN = bbaMake(96, 96, function(g){
    bbaRR(g, 2, 2, 92, 92, 12, "#ffe07a", 8);
    bbaOval(g, 48, 52, 26, 12, "#fff8ee", 6);
    bbaOval(g, 28, 46, 10, 10, "#fff8ee", 6);
    bbaOval(g, 68, 46, 10, 10, "#fff8ee", 6);
  });
  s.used = bbaMake(96, 96, function(g){
    bbaRR(g, 2, 2, 92, 92, 12, "#c9a04a", 8);
    g.strokeStyle = "rgba(80,50,10,.35)";
    g.lineWidth = 4;
    g.beginPath(); g.arc(48, 52, 10, 0, 7); g.stroke();
  });
  s.plat = bbaMake(96, 36, function(g){
    bbaRR(g, 2, 2, 92, 28, 10, "#8fd14e", 7);
    g.fillStyle = C.grassTop;
    g.fillRect(10, 6, 76, 6);
  });
  s.hydrant = bbaMake(80, 150, function(g){
    bbaRR(g, 22, 28, 36, 100, 12, "#ef3b3b", 8);
    bbaRR(g, 14, 18, 52, 28, 10, "#ff5a4e", 8);
    bbaOval(g, 40, 22, 10, 8, "#f2f4f8", 6);
    bbaRR(g, 52, 58, 22, 16, 8, "#ff5a4e", 7);
    bbaOval(g, 74, 66, 8, 8, "#d9dde6", 6);
    bbaRR(g, 16, 118, 48, 14, 5, "#c9ced8", 6);
    g.fillStyle = "rgba(255,255,255,.35)";
    g.fillRect(30, 40, 8, 70);
  });
  s.bone = bbaMake(84, 40, function(g){
    bbaOval(g, 16, 12, 12, 10, "#fff6e4", 6);
    bbaOval(g, 16, 28, 12, 10, "#fff6e4", 6);
    bbaOval(g, 68, 12, 12, 10, "#fff6e4", 6);
    bbaOval(g, 68, 28, 12, 10, "#fff6e4", 6);
    bbaRR(g, 16, 10, 52, 20, 8, "#fff6e4", 6);
  });
  s.toy = bbaMake(80, 72, function(g){
    bbaOval(g, 40, 40, 26, 18, C.gold, 7);
    bbaOval(g, 62, 28, 14, 12, C.gold, 7);
    bbaRR(g, 70, 24, 8, 8, 2, "#e23b3b", 4);
    bbaOval(g, 58, 26, 3, 3, "#24180f", 0);
    bbaOval(g, 28, 36, 8, 6, "rgba(255,255,255,.35)", 0);
  });
  s.bowl = bbaMake(120, 70, function(g){
    bbaOval(g, 60, 40, 50, 18, "#d9dde6", 7);
    bbaOval(g, 60, 36, 40, 12, "#3aa0e8", 6);
    g.fillStyle = "rgba(255,255,255,.65)";
    g.beginPath(); g.ellipse(48, 32, 10, 4, -0.4, 0, 7); g.fill();
  });
  s.house = bbaMake(180, 160, function(g){
    bbaRR(g, 28, 70, 120, 78, 8, C.wood, 8);
    g.beginPath();
    g.moveTo(16, 78); g.lineTo(88, 22); g.lineTo(160, 78); g.closePath();
    g.fillStyle = C.roofRed; g.fill();
    g.lineWidth = 8; g.strokeStyle = C.outline; g.stroke();
    g.fillStyle = "rgba(255,255,255,.25)";
    g.beginPath(); g.moveTo(16, 78); g.lineTo(88, 22); g.lineTo(88, 78); g.closePath(); g.fill();
    bbaRR(g, 62, 96, 46, 52, 8, "#24180f", 7);
    bbaOval(g, 70, 88, 6, 8, C.roofRed, 0);
  });
  s.flag = bbaMake(70, 48, function(g){
    g.fillStyle = "#ffcf3a";
    g.strokeStyle = C.outline;
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(4, 8); g.lineTo(58, 20); g.lineTo(4, 34); g.closePath();
    g.fill(); g.stroke();
  });
  s.heart = bbaMake(40, 36, function(g){
    g.fillStyle = "#ff3b4e";
    g.strokeStyle = C.outline;
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(20, 32);
    g.bezierCurveTo(-6, 16, 8, 0, 20, 10);
    g.bezierCurveTo(32, 0, 46, 16, 20, 32);
    g.fill(); g.stroke();
  });
  const poses = ["idle0","idle1","idle2","idle3","run0","run1","run2","run3","jump","fall","crouch","hurt","win"];
  s.dog = {};
  for (let i=0;i<poses.length;i++){
    const pose = poses[i];
    s.dog[pose] = bbaMake(BBA_DOG.w, BBA_DOG.h, function(g){ bbaPaintDog(g, pose); });
  }
  s.ballG = bbaBakeBall(C.ball);
  s.ballR = bbaBakeBall(C.ballRed);
  s.sq = bbaBakeSquirrel();
  s.cat = bbaBakeCat();
  s.crow = bbaBakeCrow();
  return s;
}
function bbaHit(a, b){
  return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
}
function bbaNormalize(rows){
  let n = 0;
  for (let i=0;i<rows.length;i++) if (rows[i].length > n) n = rows[i].length;
  const out = [];
  for (let i=0;i<rows.length;i++){
    const r = rows[i];
    out.push(r.length < n ? r + ".".repeat(n - r.length) : r.slice(0, n));
  }
  return out;
}
function bbaParse(rows){
  rows = bbaNormalize(rows);
  const T = BBA_T;
  const cols = rows[0].length;
  const groundY = (rows.length-1) * T;
  const gnd = [];
  const solids = [];
  let run = null;
  for (let c=0;c<=cols;c++){
    const on = c<cols && rows[rows.length-1][c] === "=";
    gnd[c] = on;
    if (on && !run) run = c;
    if (!on && run !== null){
      solids.push({ x:run*T, y:groundY, w:(c-run)*T, h:T*30, kind:"ground", alive:true });
      run = null;
    }
  }
  const plats = [];
  const items = [];
  const foes = [];
  const marks = [];
  for (let r=0;r<rows.length-1;r++){
    for (let c=0;c<cols;c++){
      const ch = rows[r][c];
      if (ch === "." || ch === "=") continue;
      const x = c*T, y = r*T;
      if (ch === "B") solids.push({ x:x, y:y, w:T, h:T, kind:"brick", alive:true, bump:0 });
      else if (ch === "?" || ch === "N") solids.push({ x:x, y:y, w:T, h:T, kind:ch==="?"?"q":"n", alive:true, used:false, bump:0 });
      else if (ch === "-" || ch === "M") plats.push({ x:x, y:y, w:T, h:16, ox:x, range: ch==="M" ? BBA_SPEED.plat*T : 0, t:c*0.37, dx:0, mov:ch==="M" });
      else if (ch === "o" || ch === "R" || ch === "Q") items.push({ x:x+T/2, y:y+T-18, kind:ch==="o"?"g":ch==="R"?"r":"q", bob:c*0.7, got:false });
      else if (ch === "S") foes.push({ kind:"s", x:x+8, y:y+T-28, w:32, h:28, vx:(c%2?1:-1)*BBA_SPEED.squirrel*T, dir:c%2?1:-1, alive:true, flat:0, stun:0, vy:0 });
      else if (ch === "C") foes.push({ kind:"c", x:x+4, y:y+T-34, w:40, h:34, vx:(c%2?-1:1)*BBA_SPEED.cat*T, dir:c%2?-1:1, alive:true, curl:0, roll:0, stun:0, safe:0, vy:0 });
      else if (ch === "W") foes.push({ kind:"w", x:x, y:y+6, w:40, h:28, baseX:x, baseY:y+6, dir:1, t:c, alive:true, stun:0, vx:BBA_SPEED.crow*T });
      else if (ch === "H") marks.push({ kind:"h", x:x+T/2, y:y+T });
      else if (ch === "P") marks.push({ kind:"p", x:x+T/2, y:y+T, got:false });
      else if (ch === "D") marks.push({ kind:"d", x:x+4, y:y+T });
    }
  }
  for (let i=0;i<marks.length;i++){
    const d = marks[i];
    if (d.kind === "h"){
      const w = 26, h = 64;
      solids.push({ x:d.x-w/2, y:d.y-h, w:w, h:h, kind:"hydrant", alive:true, bump:0 });
    }
  }
  return { rows:rows, cols:cols, groundY:groundY, gnd:gnd, solids:solids, plats:plats, items:items, foes:foes, marks:marks, worldW:cols*T };
}
function bbaMakePlayer(){
  return {
    x:64, y:0, w:26, h:46, vx:0, vy:0, dir:1,
    big:false, grounded:false, coyote:0, buf:0, cut:false,
    crouch:false, iframe:0, star:0, barkCd:0, ft:0,
    anim:"idle", frame:0, squash:0, hurtT:0, spin:0, jumpLock:false
  };
}
function bbaFeet(p){ return p.y + p.h; }
function bbaSize(p, big){
  const feet = bbaFeet(p);
  p.big = big;
  p.w = big ? 39 : 26;
  p.h = p.crouch ? (big ? 46 : 32) : (big ? 69 : 46);
  p.y = feet - p.h;
}
function bbaBlocked(box){
  const list = bba.solids;
  for (let i=0;i<list.length;i++){
    const s = list[i];
    if (!s.alive) continue;
    if (s.kind === "ground") continue;
    if (bbaHit(box, s)) return true;
  }
  return false;
}
function bbaReset(){
  const lvl = bbaParse(BBA_MAP);
  bba.cols = lvl.cols;
  bba.groundY = lvl.groundY;
  bba.gnd = lvl.gnd;
  bba.solids = lvl.solids;
  bba.plats = lvl.plats;
  bba.items = lvl.items;
  bba.foes = lvl.foes;
  bba.marks = lvl.marks;
  bba.worldW = lvl.worldW;
  bba.player = bbaMakePlayer();
  bba.player.y = bba.groundY - bba.player.h;
  bba.player.grounded = true;
  bba.cpX = bba.player.x;
  bba.score = 0;
  bba.show = 0;
  bba.balls = 0;
  bba.lives = 3;
  bba.time = 0;
  bba.parts = [];
  bba.pops = [];
  bba.bones = [];
  bba.barks = [];
  bba.camX = -20;
  bba.camY = bba.groundY - BBA_VH * 0.62;
  bba.look = 0;
  bba.bonus = 0;
  bba.bonusGiven = false;
  bba.saved = false;
  bba.shake = 0;
  bba.winT = 0;
  bba.tallyT = 0;
}
function bbaBtn(pad, i){
  return !!(pad && pad.buttons[i] && pad.buttons[i].pressed);
}
function bbaPoll(){
  const held = { left:false, right:false, up:false, down:false, jump:false, run:false, bark:false, start:false, select:false, lookL:false, lookR:false };
  const keysOn = typeof keys !== "undefined" && keys;
  if (keysOn){
    held.left = keys.has("ArrowLeft");
    held.right = keys.has("ArrowRight");
    held.up = keys.has("ArrowUp");
    held.down = keys.has("ArrowDown");
    held.jump = keys.has("Space");
    held.run = keys.has("ShiftLeft") || keys.has("ShiftRight");
    held.bark = keys.has("KeyZ");
    held.start = keys.has("Enter") || keys.has("NumpadEnter");
  }
  const t = bba.touch;
  if (t.left) held.left = true;
  if (t.right) held.right = true;
  if (t.down) held.down = true;
  if (t.jump) held.jump = true;
  if (t.run) held.run = true;
  if (t.bark) held.bark = true;
  let pad = null;
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  if (pads){
    for (let i=0;i<pads.length;i++){
      if (pads[i] && pads[i].connected){ pad = pads[i]; break; }
    }
  }
  if (pad && !bba.sawPad){
    bba.sawPad = true;
    bba.toast = "Controller connected";
    bba.toastT = 2.6;
  }
  bba.pad = pad;
  if (pad){
    const b = pad.buttons;
    const ax = pad.axes || [];
    const dead = 0.5;
    if ((b[14] && b[14].pressed) || (ax[0] < -dead)) held.left = true;
    if ((b[15] && b[15].pressed) || (ax[0] > dead)) held.right = true;
    if ((b[12] && b[12].pressed) || (ax[1] < -dead)) held.up = true;
    if ((b[13] && b[13].pressed) || (ax[1] > dead)) held.down = true;
    const m = bba.padMap;
    if (bbaBtn(pad, m.jump) || bbaBtn(pad, m.jump2)) held.jump = true;
    if (bbaBtn(pad, m.run)) held.run = true;
    if (bbaBtn(pad, m.bark)) held.bark = true;
    if (bbaBtn(pad, m.start)) held.start = true;
    if (bbaBtn(pad, m.select)) held.select = true;
    if (bbaBtn(pad, m.l)) held.lookL = true;
    if (bbaBtn(pad, m.r)) held.lookR = true;
  }
  const prev = bba.prevHeld;
  const edge = {};
  for (const k in held) edge[k] = held[k] && !prev[k];
  bba.held = held;
  bba.edge = edge;
  bba.prevHeld = held;
}
function bbaMenuItems(){
  const ph = bba.phase;
  if (ph === "title") return ["Start game", "Controller setup"];
  if (ph === "pause") return ["Resume", "Controller setup", "Quit"];
  if (ph === "quit") return ["Yes, quit", "Keep playing"];
  if (ph === "over") return ["Try again", "Quit"];
  if (ph === "tally") return ["Back to the arcade"];
  return [];
}
function bbaMenuActivate(){
  const ph = bba.phase;
  const i = bba.menuI;
  if (ph === "title"){
    if (i === 0) bbaBegin();
    else bbaOpenSetup("title");
  } else if (ph === "pause"){
    if (i === 0){ bba.phase = "play"; bba.player.jumpLock = true; }
    else if (i === 1) bbaOpenSetup("pause");
    else { bba.quitBack = "pause"; bba.phase = "quit"; bba.menuI = 1; }
  } else if (ph === "quit"){
    if (i === 0) bbaQuit();
    else bba.phase = bba.quitBack || "play";
  } else if (ph === "over"){
    if (i === 0){ bbaReset(); bba.phase = "play"; bba.player.jumpLock = true; }
    else { bba.quitBack = "over"; bba.phase = "quit"; bba.menuI = 1; }
  } else if (ph === "tally"){
    bbaQuit();
  }
}
function bbaOpenSetup(back){
  bba.setupReturn = back;
  bba.phase = "setup";
  bba.setupI = 0;
  bba.padDraft = {};
  bba.setupPrev = [];
}
function bbaSetupStep(){
  const pad = bba.pad;
  const order = ["jump","run","bark","start","select","l","r"];
  const labels = ["Jump","Run","Bark","Start","Select","Look left","Look right"];
  bba.setupLabel = labels[bba.setupI] || "";
  if (!pad) return;
  const startI = bba.padMap.start;
  const prev = bba.setupPrev;
  // Start cancels until the player is binding Start itself.
  if (order[bba.setupI] !== "start" && bbaBtn(pad, startI) && !prev[startI]){
    bba.phase = bba.setupReturn || "title";
    bba.menuI = 0;
    return;
  }
  const used = {};
  for (const k in bba.padDraft) used[bba.padDraft[k]] = true;
  for (let i=0;i<pad.buttons.length;i++){
    if (i >= 12 && i <= 15) continue;
    const pressed = !!(pad.buttons[i] && pad.buttons[i].pressed);
    const was = !!prev[i];
    prev[i] = pressed;
    if (!pressed || was || used[i]) continue;
    if (order[bba.setupI] !== "start" && i === startI) continue;
    bba.padDraft[order[bba.setupI]] = i;
    beep(720, .05, "square", .04);
    bba.setupI++;
    if (bba.setupI >= order.length){
      const m = bbaPadDefault();
      for (const k in bba.padDraft) m[k] = bba.padDraft[k];
      const taken = {};
      for (let k=0;k<order.length;k++) taken[m[order[k]]] = true;
      if (taken[m.jump2] && m.jump2 !== m.jump) m.jump2 = m.jump;
      bba.padMap = m;
      bbaSavePad(m);
      bba.phase = bba.setupReturn || "title";
      bba.menuI = 0;
      bba.toast = "Controller saved";
      bba.toastT = 2.2;
    }
    return;
  }
}
function bbaInputGame(){
  const ph = bba.phase;
  if (ph === "setup"){ bbaSetupStep(); return; }
  const items = bbaMenuItems();
  if (ph !== "play" && ph !== "win"){
    let step = bba.nav || 0;
    bba.nav = 0;
    if (bba.edge.down || bba.edge.right) step++;
    if (bba.edge.up || bba.edge.left) step--;
    if (step > 0){ bba.menuI = (bba.menuI + 1) % Math.max(1, items.length); beep(520,.04,"square",.03); }
    else if (step < 0){ bba.menuI = (bba.menuI - 1 + items.length) % Math.max(1, items.length); beep(520,.04,"square",.03); }
    if (bba.edge.jump){ bbaMenuActivate(); if (!bba) return; }
    if (bba.edge.start){ bbaTogglePause(); if (!bba) return; }
    if (bba.edge.select) bbaSelect();
    return;
  }
  if (bba.edge.start) bbaTogglePause();
  if (!bba) return;
  if (bba.edge.select) bbaSelect();
}
function bbaBegin(){
  bba.phase = "play";
  bba.player.jumpLock = true;
  bba.player.buf = 0;
}
function bbaAdd(n, x, y){
  bba.score += n;
  bba.pops.push({ x:x, y:y, vy:-40, life:0.7, text:(n>0?"+":"")+n });
}
function bbaBurst(x, y, color){
  for (let i=0;i<7;i++){
    bba.parts.push({
      x:x, y:y,
      vx:(Math.random()-0.5)*220,
      vy:-80-Math.random()*160,
      life:0.45+Math.random()*0.25,
      s:4+Math.random()*5,
      c:color
    });
  }
}
function bbaSpawnBall(s){
  const red = Math.random() < 0.18;
  bba.items.push({ x:s.x+s.w/2, y:s.y-8, kind:red?"r":"g", bob:0, got:false });
}
function bbaSpawnBone(s){
  const dir = bba.player.dir || 1;
  bba.bones.push({ x:s.x+s.w/2-14, y:s.y+s.h-6, w:30, h:16, vx:160*dir, vy:-40 });
}
function bbaBonk(s){
  if (!s || s.kind === "ground" || s.kind === "hydrant") return;
  s.bump = 0.18;
  if (s.kind === "brick"){
    if (bba.player.big){
      s.alive = false;
      bbaAdd(20, s.x+20, s.y);
      bbaBurst(s.x+24, s.y+24, BBA_COLORS.brick);
      bbaSfxStomp();
      bba.shake = Math.max(bba.shake, 0.12);
    } else beep(160, .05, "square", .04);
  } else if ((s.kind === "q" || s.kind === "n") && !s.used){
    s.used = true;
    if (s.kind === "n"){ bbaSpawnBone(s); bbaSfxBone(); }
    else { bbaSpawnBall(s); bbaSfxBall(); }
  }
}
function bbaResolveX(box, vx){
  const list = bba.solids;
  for (let i=0;i<list.length;i++){
    const s = list[i];
    if (!s.alive) continue;
    if (!bbaHit(box, s)) continue;
    if (vx > 0) box.x = s.x - box.w;
    else if (vx < 0) box.x = s.x + s.w;
    else {
      const penL = (box.x+box.w) - s.x;
      const penR = (s.x+s.w) - box.x;
      if (penL < penR) box.x = s.x - box.w;
      else box.x = s.x + s.w;
    }
    return true;
  }
  return false;
}
function bbaJump(){
  const p = bba.player;
  p.vy = -BBA_SPEED.jump;
  p.grounded = false;
  p.coyote = 0;
  p.cut = false;
  p.buf = 0;
  p.crouch = false;
  bbaSize(p, p.big);
  bbaSfxJump();
}
function bbaLoseLife(){
  bba.lives -= 1;
  bba.shake = 0.2;
  bbaSfxHurt();
  const p = bba.player;
  p.big = false;
  p.crouch = false;
  p.star = 0;
  p.vx = 0;
  p.vy = 0;
  p.w = 26;
  p.h = 46;
  if (bba.lives <= 0){
    bba.phase = "over";
    bba.menuI = 0;
    if (!bba.saved){ bba.saved = true; bbaSaveBest(bba.score); }
    return;
  }
  p.x = bba.cpX;
  p.y = bba.groundY - p.h;
  p.iframe = 1.6;
  p.hurtT = 0.35;
  bba.camX = p.x - 180;
}
function bbaHurt(){
  const p = bba.player;
  if (p.iframe > 0 || p.star > 0) return;
  if (p.big){
    const feet = bbaFeet(p);
    p.big = false;
    p.w = 26;
    p.h = p.crouch ? 32 : 46;
    p.y = feet - p.h;
    p.iframe = 1.4;
    p.hurtT = 0.4;
    p.vy = -180;
    bba.shake = 0.16;
    bbaSfxHurt();
  } else {
    p.hurtT = 0.3;
    bbaLoseLife();
  }
}
function bbaKillFoe(f){
  if (!f.alive || f.flat) return;
  if (f.kind === "s"){
    f.flat = 0.85;
    f.vx = 0;
    f.h = 14;
    f.y += 14;
  } else if (f.kind === "c" && !f.curl){
    f.curl = 1;
    f.roll = 0;
    f.vx = 0;
    const feet = f.y+f.h;
    f.w = 32; f.h = 32;
    f.y = feet - f.h;
  } else if (f.kind === "w"){
    f.alive = false;
  } else if (f.kind === "c" && f.curl && !f.roll){
    return;
  } else {
    f.alive = false;
  }
  bbaAdd(50, f.x, f.y);
  bbaBurst(f.x+f.w/2, f.y, "#ffe08a");
  bbaSfxStomp();
  bba.player.vy = -280;
  bba.player.grounded = false;
}
function bbaSupportAt(px, footY){
  const T = BBA_T;
  const c = Math.floor(px / T);
  if (c >= 0 && c < bba.cols && bba.gnd[c] && footY >= bba.groundY-2 && footY <= bba.groundY+36) return bba.groundY;
  const plats = bba.plats;
  for (let i=0;i<plats.length;i++){
    const pl = plats[i];
    if (px >= pl.x && px <= pl.x+pl.w && Math.abs(footY - pl.y) < 14) return pl.y;
  }
  return null;
}
function bbaFoeWall(f){
  const list = bba.solids;
  for (let i=0;i<list.length;i++){
    const s = list[i];
    if (!s.alive || s.kind === "ground") continue;
    if (bbaHit(f, s)) return s;
  }
  return null;
}
function bbaStepFoes(dt){
  const foes = bba.foes;
  for (let i=0;i<foes.length;i++){
    const f = foes[i];
    if (!f.alive) continue;
    if (f.flat){ f.flat -= dt; if (f.flat <= 0) f.alive = false; continue; }
    if (f.stun > 0 && !(f.kind === "c" && f.roll)){ f.stun -= dt; continue; }
    if (f.kind === "w"){
      f.t += dt;
      if (f.stun > 0){ f.stun -= dt; continue; }
      f.x += f.dir * f.vx * dt;
      if (f.x < f.baseX - 80 || f.x > f.baseX + 240) f.dir *= -1;
      const wave = Math.sin(f.t * 0.9);
      const dip = wave > 0.15 ? (wave-0.15) * 250 : 0;
      f.y = Math.min(f.baseY + dip, bba.groundY - 48);
      continue;
    }
    if (f.safe > 0) f.safe -= dt;
    const dir = f.vx < 0 ? -1 : 1;
    if (!(f.kind === "c" && f.roll)){
      const ahead = f.x + f.w/2 + dir * (f.w*0.45 + 8);
      if (!bbaSupportAt(ahead, f.y+f.h+2)) f.vx = -f.vx;
    }
    f.x += f.vx * dt;
    const wall = bbaFoeWall(f);
    if (wall){
      if (f.vx > 0) f.x = wall.x - f.w;
      else f.x = wall.x + wall.w;
      f.vx = -f.vx;
    }
    f.dir = f.vx < 0 ? -1 : 1;
    const surf = bbaSupportAt(f.x+f.w/2, f.y+f.h+1);
    if (surf !== null && f.vy >= 0 && f.y+f.h >= surf-1 && f.y+f.h <= surf+22){
      f.y = surf - f.h;
      f.vy = 0;
    } else {
      f.vy += BBA_SPEED.gravity * dt;
      if (f.vy > 800) f.vy = 800;
      f.y += f.vy * dt;
      if (f.y > bba.groundY + 80) f.alive = false;
    }
    if (f.kind === "c" && f.roll){
      for (let j=0;j<foes.length;j++){
        if (j === i) continue;
        const o = foes[j];
        if (!o.alive || o.flat) continue;
        if (bbaHit(f, o)){
          o.alive = false;
          bbaAdd(50, o.x, o.y);
          bbaBurst(o.x, o.y, "#ffe08a");
          bbaSfxStomp();
        }
      }
    }
  }
}
function bbaStepBones(dt){
  const arr = bba.bones;
  for (let i=arr.length-1;i>=0;i--){
    const b = arr[i];
    b.vy += BBA_SPEED.gravity * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    const box = { x:b.x, y:b.y, w:b.w, h:b.h };
    const prevBottom = b.y + b.h - b.vy*dt;
    for (let s=0;s<bba.solids.length;s++){
      const sol = bba.solids[s];
      if (!sol.alive || !bbaHit(box, sol)) continue;
      if (b.vy >= 0 && prevBottom <= sol.y+2){
        b.y = sol.y - b.h;
        b.vy = 0;
      } else if (b.vx > 0){ b.x = sol.x - b.w; b.vx = 0; }
      else if (b.vx < 0){ b.x = sol.x + sol.w; b.vx = 0; }
    }
    const c = Math.floor((b.x+b.w/2)/BBA_T);
    if (!(c>=0 && c<bba.cols && bba.gnd[c]) && b.y+b.h > bba.groundY+8 && b.vy>=0){
      // slide off an edge
    }
    if (b.y > bba.groundY + 120) arr.splice(i, 1);
  }
}
function bbaCollect(it){
  const p = bba.player;
  if (it.kind === "q"){
    p.star = 8;
    bbaAdd(200, it.x, it.y);
    bbaSfxPower();
  } else if (it.kind === "bone"){
    bbaAdd(100, it.x, it.y);
    bbaSfxBone();
    if (!p.big){
      const feet = bbaFeet(p);
      const trial = { x:p.x-(39-p.w)/2, y:feet-69, w:39, h:69 };
      if (!bbaBlocked(trial)){
        p.x = trial.x; p.y = trial.y; p.w = 39; p.h = 69; p.big = true;
      }
    }
  } else {
    const red = it.kind === "r";
    bbaAdd(red ? 25 : 10, it.x, it.y);
    bba.balls += 1;
    bbaSfxBall();
    if (bba.balls % 100 === 0){
      bba.lives += 1;
      bbaSfxOne();
      bba.pops.push({ x:p.x, y:p.y-20, vy:-30, life:1, text:"1UP" });
    }
  }
}
function bbaPlay(dt){
  const p = bba.player;
  const held = bba.held;
  p.ft += dt;
  if (p.iframe > 0) p.iframe -= dt;
  if (p.star > 0) p.star -= dt;
  if (p.barkCd > 0) p.barkCd -= dt;
  if (p.hurtT > 0) p.hurtT -= dt;
  if (p.squash > 0) p.squash -= dt;
  bba.time += dt;

  if (p.jumpLock){
    if (!held.jump) p.jumpLock = false;
  } else if (bba.edge.jump) p.buf = 0.12;
  if (p.buf > 0) p.buf -= dt;

  const spd = (held.run || p.star > 0 ? BBA_SPEED.run : BBA_SPEED.walk) * BBA_T * (p.star > 0 ? 1.28 : 1);
  let target = 0;
  if (held.left){ target = -spd; p.dir = -1; }
  if (held.right){ target = spd; p.dir = 1; }
  const wantCrouch = held.down && p.grounded && !held.jump;
  if (wantCrouch && !p.crouch){
    p.crouch = true;
    bbaSize(p, p.big);
  } else if (!wantCrouch && p.crouch){
    const feet = bbaFeet(p);
    const h = p.big ? 69 : 46;
    const trial = { x:p.x, y:feet-h, w:p.w, h:h };
    if (!bbaBlocked(trial)){ p.crouch = false; bbaSize(p, p.big); }
  }
  if (p.crouch && p.grounded) target *= 0.45;
  const accel = 2400;
  if (p.vx < target) p.vx = Math.min(target, p.vx + accel*dt);
  else if (p.vx > target) p.vx = Math.max(target, p.vx - accel*dt);

  if ((p.grounded || p.coyote > 0) && p.buf > 0 && !p.jumpLock) bbaJump();

  let grav = BBA_SPEED.gravity;
  if (p.vy < 0 && held.jump && !p.cut) grav *= 0.6;
  if (Math.abs(p.vy) < 80) grav *= 0.45;
  if (!held.jump && !p.cut && p.vy < 0){ p.vy *= 0.48; p.cut = true; }
  if (!p.grounded){
    p.vy += grav * dt;
    if (p.vy > 860) p.vy = 860;
  }

  p.x += p.vx * dt;
  if (p.x < 0){ p.x = 0; p.vx = 0; }
  if (p.x + p.w > bba.worldW){ p.x = bba.worldW - p.w; p.vx = 0; }
  if (bbaResolveX(p, p.vx)) p.vx = 0;

  const prevBottom = p.y + p.h;
  const prevTop = p.y;
  p.y += p.vy * dt;
  let landed = false;
  const sols = bba.solids;
  for (let i=0;i<sols.length;i++){
    const s = sols[i];
    if (!s.alive || !bbaHit(p, s)) continue;
    if (p.vy >= 0 && prevBottom <= s.y + 2){
      p.y = s.y - p.h;
      if (p.vy > 420) p.squash = 0.18;
      p.vy = 0;
      landed = true;
    } else if (p.vy < 0 && prevTop >= s.y + s.h - 3){
      p.y = s.y + s.h;
      p.vy = 20;
      bbaBonk(s);
    } else if (p.x + p.w/2 < s.x + s.w/2){
      p.x = s.x - p.w;
    } else p.x = s.x + s.w;
  }
  let ride = null;
  if (p.vy >= 0){
    const plats = bba.plats;
    for (let i=0;i<plats.length;i++){
      const pl = plats[i];
      if (p.x+p.w > pl.x+6 && p.x < pl.x+pl.w-6 && prevBottom <= pl.y+2 && p.y+p.h >= pl.y){
        p.y = pl.y - p.h;
        p.vy = 0;
        landed = true;
        ride = pl;
      }
    }
  }
  if (ride){
    p.x += ride.dx;
    if (bbaResolveX(p, ride.dx)) {}
  }
  if (!landed && p.vy >= 0){
    const foot = p.y + p.h;
    const mid = p.x + p.w * 0.5;
    const surf = bbaSupportAt(mid, foot);
    if (surf !== null && foot >= surf - 1 && foot <= surf + 4){
      p.y = surf - p.h;
      p.vy = 0;
      landed = true;
    }
  }
  const wasGround = p.grounded;
  p.grounded = landed;
  if (landed){ p.coyote = 0.14; p.cut = false; }
  else p.coyote -= dt;
  if (!wasGround && landed) p.squash = Math.max(p.squash, 0.1);

  if (p.y > bba.groundY + 8){
    p.big = false;
    bbaLoseLife();
    return;
  }

  if (bba.edge.bark && p.barkCd <= 0 && !p.crouch){
    p.barkCd = 1.15;
    bbaSfxBark();
    const mx = p.x + p.w/2 + p.dir * 24;
    const my = p.y + p.h*0.35;
    bba.barks.push({ x:mx, y:my, life:0.28 });
    const foes = bba.foes;
    for (let i=0;i<foes.length;i++){
      const f = foes[i];
      if (!f.alive) continue;
      const dx = (f.x+f.w/2) - mx;
      const dy = (f.y+f.h/2) - my;
      if (dx*dx + dy*dy < 120*120) f.stun = Math.max(f.stun, 1);
    }
  }

  // items
  const items = bba.items;
  for (let i=0;i<items.length;i++){
    const it = items[i];
    if (it.got) continue;
    const bob = Math.sin(bba.clock*3 + it.bob) * 4;
    const box = { x:it.x-14, y:it.y-18+bob, w:28, h:28 };
    if (bbaHit(p, box)){ it.got = true; bbaCollect(it); }
  }
  for (let i=bba.bones.length-1;i>=0;i--){
    const b = bba.bones[i];
    if (bbaHit(p, b)){ bba.bones.splice(i, 1); bbaCollect({ kind:"bone", x:b.x, y:b.y }); }
  }

  const foes = bba.foes;
  for (let i=0;i<foes.length;i++){
    const f = foes[i];
    if (!f.alive || f.flat) continue;
    if (!bbaHit(p, f)) continue;
    const stomp = p.vy > 40 && prevBottom <= f.y + f.h*0.45;
    if (p.star > 0){
      f.alive = false;
      bbaAdd(50, f.x, f.y);
      bbaBurst(f.x, f.y, "#fff");
      bbaSfxStomp();
      p.vy = -240;
      continue;
    }
    if (stomp){
      if (f.kind === "c" && f.curl && !f.roll){
        p.vy = -260;
      } else bbaKillFoe(f);
      continue;
    }
    if (f.kind === "c" && f.curl && !f.roll){
      f.roll = 1;
      f.vx = ((p.x+p.w/2) < (f.x+f.w/2) ? 1 : -1) * BBA_SPEED.kick * BBA_T;
      f.safe = 0.18;
      f.dir = f.vx < 0 ? -1 : 1;
      bbaSfxStomp();
      continue;
    }
    if (f.kind === "c" && f.roll && f.safe > 0) continue;
    bbaHurt();
    break;
  }

  // checkpoint + goal
  const marks = bba.marks;
  for (let i=0;i<marks.length;i++){
    const d = marks[i];
    if (d.kind === "p" && !d.got){
      const box = { x:d.x-28, y:d.y-36, w:56, h:40 };
      if (bbaHit(p, box)){
        d.got = true;
        bba.cpX = p.x;
        beep(640,.08,"sine",.05);
        bba.toast = "Water bowl saved";
        bba.toastT = 1.6;
      }
    } else if (d.kind === "d"){
      const box = { x:d.x+10, y:d.y-70, w:70, h:74 };
      if (bbaHit(p, box)){ bbaWin(); return; }
    }
  }

  if (held.lookL) bba.look = Math.max(-170, bba.look - 380*dt);
  else if (held.lookR) bba.look = Math.min(200, bba.look + 380*dt);
  else bba.look *= Math.max(0, 1 - dt*3);

  // anim
  if (p.hurtT > 0) p.anim = "hurt";
  else if (!p.grounded && p.vy < 0) p.anim = "jump";
  else if (!p.grounded) p.anim = "fall";
  else if (p.crouch) p.anim = "crouch";
  else if (Math.abs(p.vx) > 30) p.anim = "run";
  else p.anim = "idle";

  if (p.grounded && Math.abs(p.vx) > 220 && Math.random() < 0.35){
    bba.parts.push({ x:p.x+p.w/2, y:bbaFeet(p), vx:-p.vx*0.05, vy:-20, life:0.22, s:4, c:"#ead7b0" });
  }
}
function bbaWin(){
  if (bba.phase !== "play") return;
  bba.phase = "win";
  bba.winT = 0;
  bba.player.vx = 0;
  bba.player.anim = "win";
  bbaSfxWin();
}
function bbaWinTick(dt){
  const p = bba.player;
  bba.winT += dt;
  p.ft += dt;
  p.spin += dt * 7;
  if (Math.floor(bba.winT * 2.1) !== Math.floor((bba.winT-dt) * 2.1)) bbaSfxBark();
  if (bba.winT > 2.35){
    if (!bba.bonusGiven){
      bba.bonus = Math.max(0, Math.round((BBA_PAR - bba.time) * 8));
      bba.score += bba.bonus;
      bba.bonusGiven = true;
      bba.saved = true;
      bbaSaveBest(bba.score);
    }
    bba.phase = "tally";
    bba.menuI = 0;
    bba.tallyT = 0;
  }
}
function bbaStepWorld(dt){
  const plats = bba.plats;
  for (let i=0;i<plats.length;i++){
    const pl = plats[i];
    if (!pl.mov){ pl.dx = 0; continue; }
    const last = pl.x;
    pl.t += dt;
    pl.x = pl.ox + Math.sin(pl.t * 1.15) * pl.range;
    pl.dx = pl.x - last;
  }
  const sols = bba.solids;
  for (let i=0;i<sols.length;i++) if (sols[i].bump > 0) sols[i].bump -= dt;
  bbaStepFoes(dt);
  bbaStepBones(dt);
  const parts = bba.parts;
  for (let i=parts.length-1;i>=0;i--){
    const q = parts[i];
    q.life -= dt;
    q.x += q.vx * dt;
    q.y += q.vy * dt;
    q.vy += 500 * dt;
    if (q.life <= 0) parts.splice(i, 1);
  }
  if (parts.length > 48) parts.splice(0, parts.length-48);
  const pops = bba.pops;
  for (let i=pops.length-1;i>=0;i--){
    pops[i].life -= dt;
    pops[i].y += pops[i].vy * dt;
    if (pops[i].life <= 0) pops.splice(i, 1);
  }
  const barks = bba.barks;
  for (let i=barks.length-1;i>=0;i--){
    barks[i].life -= dt;
    if (barks[i].life <= 0) barks.splice(i, 1);
  }
}
function bbaFollow(dt){
  const p = bba.player;
  const target = p.x + p.w/2 - BBA_VW * 0.36 + p.dir * 70 + bba.look;
  bba.camX += (target - bba.camX) * Math.min(1, dt * 5);
  const max = Math.max(-20, bba.worldW - BBA_VW + 20);
  if (bba.camX < -20) bba.camX = -20;
  if (bba.camX > max) bba.camX = max;
  bba.camY = bba.groundY - BBA_VH * 0.62;
}
function bbaTick(dt){
  bba.clock += dt;
  if (bba.toastT > 0) bba.toastT -= dt;
  bba.show += (bba.score - bba.show) * Math.min(1, dt * 8);
  if (bba.phase === "play"){
    bbaStepWorld(dt);
    bbaPlay(dt);
    bbaFollow(dt);
  } else if (bba.phase === "win"){
    bbaWinTick(dt);
    bbaFollow(dt);
  } else if (bba.phase === "tally"){
    bba.tallyT += dt;
  } else if (bba.phase === "title"){
    bba.player.ft += dt;
    bbaFollow(dt);
  }
  if (bba.shake > 0) bba.shake -= dt;
}

function bbaRoundScreen(x, y, w, h, r){
  const ctx = bba.ctx;
  bbaPathRound(ctx, x, y, w, h, r);
}
function bbaText(text, x, y, size, fill, stroke, align){
  const ctx = bba.ctx;
  ctx.font = "700 " + size + "px Fredoka, system-ui, sans-serif";
  ctx.textAlign = align || "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.miterLimit = 2;
  ctx.lineWidth = Math.max(3, size * 0.16);
  ctx.strokeStyle = stroke || "#1c140f";
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill || "#fff6c9";
  ctx.fillText(text, x, y);
}
function bbaDrawDog(p, name){
  const ctx = bba.ctx;
  const spr = bba.sprites.dog[name] || bba.sprites.dog.idle0;
  const visualH = p.big ? 82 : 64;
  const k = visualH / BBA_DOG.body;
  const sq = p.squash > 0 ? p.squash : 0;
  ctx.save();
  ctx.translate(p.x + p.w/2, p.y + p.h);
  ctx.scale(p.dir < 0 ? -1 : 1, 1);
  if (p.anim === "win") ctx.rotate(Math.sin(p.spin) * 0.9);
  ctx.scale(k * (1 + sq*0.8), k * (1 - sq));
  if (p.star > 0) ctx.filter = "hue-rotate(" + ((bba.clock * 220) % 360 | 0) + "deg)";
  if (p.iframe > 0 && p.star <= 0 && ((bba.clock * 16) | 0) % 2 === 0) ctx.globalAlpha = 0.4;
  ctx.drawImage(spr, -BBA_DOG.ax, -BBA_DOG.ay);
  ctx.filter = "none";
  ctx.restore();
}
function bbaDrawWorld(){
  const ctx = bba.ctx;
  const S = bba.sprites;
  const camX = bba.camX;
  const camY = bba.camY;
  const gy = bba.groundY;
  ctx.save();
  if (bba.shake > 0){
    const m = bba.shake * 10;
    ctx.translate((Math.random()-0.5)*m, (Math.random()-0.5)*m);
  }
  ctx.translate(-Math.round(camX), -Math.round(camY));
  // ground dirt + grass, only real collision runs
  const sols = bba.solids;
  const viewL = camX - 48, viewR = camX + BBA_VW + 48;
  const viewB = camY + BBA_VH + 8;
  for (let i=0;i<sols.length;i++){
    const s = sols[i];
    if (s.kind !== "ground") continue;
    if (s.x > viewR || s.x+s.w < viewL) continue;
    ctx.save();
    ctx.beginPath();
    ctx.rect(s.x, gy - 20, s.w, viewB - gy + 24);
    ctx.clip();
    ctx.fillStyle = BBA_COLORS.dirt;
    ctx.fillRect(s.x, gy, s.w, Math.max(0, viewB - gy));
    ctx.fillStyle = BBA_COLORS.dirtDeep;
    ctx.fillRect(s.x, gy, 14, Math.max(0, viewB - gy));
    ctx.fillRect(s.x + s.w - 14, gy, 14, Math.max(0, viewB - gy));
    for (let x=s.x; x<s.x+s.w; x+=48){
      if (x > viewR || x+48 < viewL) continue;
      const tile = ((x/48)|0) % 2 ? S.grassB : S.grass;
      ctx.drawImage(tile, x, gy-18, 48, 32);
    }
    ctx.restore();
  }
  // platforms, bricks, boxes
  const plats = bba.plats;
  for (let i=0;i<plats.length;i++){
    const pl = plats[i];
    if (pl.x > viewR || pl.x+pl.w < viewL) continue;
    ctx.drawImage(S.plat, pl.x, pl.y, pl.w, 18);
  }
  for (let i=0;i<sols.length;i++){
    const s = sols[i];
    if (s.kind === "ground" || s.kind === "hydrant" || !s.alive) continue;
    if (s.x > viewR || s.x+s.w < viewL) continue;
    const bob = s.bump > 0 ? -Math.sin((0.18-s.bump)/0.18*Math.PI)*12 : 0;
    const img = s.kind === "brick" ? S.brick : s.used ? S.used : s.kind === "n" ? S.boxN : S.box;
    ctx.drawImage(img, s.x, s.y+bob, s.w, s.h);
  }
  // marks
  const marks = bba.marks;
  for (let i=0;i<marks.length;i++){
    const d = marks[i];
    if (d.x < viewL || d.x > viewR) continue;
    if (d.kind === "h") ctx.drawImage(S.hydrant, d.x-20, d.y-72, 40, 74);
    else if (d.kind === "p"){
      ctx.save();
      if (d.got) ctx.filter = "saturate(1.4)";
      ctx.drawImage(S.bowl, d.x-30, d.y-28, 60, 32);
      ctx.filter = "none";
      ctx.restore();
    } else if (d.kind === "d"){
      ctx.drawImage(S.house, d.x, d.y-78, 90, 80);
      ctx.save();
      ctx.translate(d.x+78, d.y-92);
      const wave = Math.sin(bba.clock*6)*0.25;
      ctx.rotate(wave);
      ctx.drawImage(S.flag, 0, -8, 34, 22);
      ctx.restore();
      ctx.fillStyle = BBA_COLORS.outline;
      ctx.fillRect(d.x+76, d.y-96, 4, 28);
    }
  }
  // items
  const spin = (bba.clock * 10) | 0;
  const items = bba.items;
  for (let i=0;i<items.length;i++){
    const it = items[i];
    if (it.got) continue;
    if (it.x < viewL || it.x > viewR) continue;
    const bob = Math.sin(bba.clock*3 + it.bob) * 5;
    if (it.kind === "q") ctx.drawImage(S.toy, it.x-20, it.y-28+bob, 40, 36);
    else {
      const frames = it.kind === "r" ? S.ballR : S.ballG;
      const fr = frames[(spin + (it.bob|0)) % 8];
      ctx.drawImage(fr, it.x-16, it.y-22+bob, 32, 32);
    }
  }
  for (let i=0;i<bba.bones.length;i++){
    const b = bba.bones[i];
    ctx.drawImage(S.bone, b.x, b.y, b.w, b.h);
  }
  // foes
  const foes = bba.foes;
  const step = ((bba.clock*8)|0) % 2;
  for (let i=0;i<foes.length;i++){
    const f = foes[i];
    if (!f.alive && !f.flat) continue;
    if (f.x > viewR || f.x+f.w < viewL) continue;
    ctx.save();
    if (f.stun > 0) ctx.globalAlpha = 0.75;
    if (f.kind === "s"){
      const img = f.flat ? S.sq.f : (step ? S.sq.b : S.sq.a);
      const dh = f.flat ? 22 : 40;
      ctx.translate(f.x+f.w/2, f.y+f.h);
      ctx.scale(f.dir < 0 ? -1 : 1, 1);
      ctx.drawImage(img, -24, -dh, 48, dh);
    } else if (f.kind === "c"){
      const img = f.curl || f.roll ? S.cat.c : (step ? S.cat.b : S.cat.a);
      ctx.translate(f.x+f.w/2, f.y+f.h);
      if (f.roll) ctx.rotate(bba.clock * f.dir * 10);
      else ctx.scale(f.dir < 0 ? -1 : 1, 1);
      ctx.drawImage(img, -28, -44, 56, 44);
    } else {
      const img = step ? S.crow.b : S.crow.a;
      ctx.translate(f.x+f.w/2, f.y+f.h/2);
      ctx.scale(f.dir < 0 ? -1 : 1, 1);
      ctx.drawImage(img, -28, -18, 56, 36);
    }
    ctx.restore();
    if (f.stun > 0){
      bbaText("z", f.x+f.w, f.y-6, 12, "#fff6c9", "#1c140f", "center");
    }
  }
  // particles + barks
  for (let i=0;i<bba.parts.length;i++){
    const q = bba.parts[i];
    ctx.globalAlpha = Math.max(0, q.life*2);
    ctx.fillStyle = q.c;
    ctx.beginPath();
    ctx.arc(q.x, q.y, q.s, 0, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  for (let i=0;i<bba.barks.length;i++){
    const bk = bba.barks[i];
    ctx.strokeStyle = "rgba(255,246,201," + (bk.life*3) + ")";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(bk.x, bk.y, (0.28-bk.life)*160, 0, 7);
    ctx.stroke();
  }
  // player shadow + dog
  const p = bba.player;
  if (bba.phase !== "over"){
    ctx.save();
    ctx.fillStyle = "rgba(20,16,12,.28)";
    ctx.beginPath();
    ctx.ellipse(p.x+p.w/2, bbaFeet(p)+2, p.w*0.7, 5, 0, 0, 7);
    ctx.fill();
    ctx.restore();
    let pose = p.anim;
    if (pose === "idle"){
      const blink = Math.floor(p.ft*2) % 8 === 0;
      pose = blink ? "idle3" : ["idle0","idle1","idle2"][Math.floor(p.ft*6)%3];
    } else if (pose === "run") pose = "run" + (Math.floor(p.ft*12)%4);
    else if (pose === "win") pose = "win";
    bbaDrawDog(p, pose);
  }
  for (let i=0;i<bba.pops.length;i++){
    const pop = bba.pops[i];
    ctx.globalAlpha = Math.max(0, pop.life);
    bbaText(pop.text, pop.x, pop.y, 16, "#fff6c9", "#1c140f", "center");
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
function bbaDrawParallax(){
  const ctx = bba.ctx;
  const S = bba.sprites;
  const camX = bba.camX;
  ctx.drawImage(S.sky, 0, 0, BBA_VW, BBA_VH);
  ctx.drawImage(S.sun, 760, 18, 130, 130);
  function strip(img, speed, y, h){
    const w = img.width * (h / img.height);
    let x = -((camX * speed) % w);
    if (x > 0) x -= w;
    for (let i=x; i<BBA_VW+w; i+=w) ctx.drawImage(img, i, y, w, h);
  }
  strip(S.hills, 0.12, 230, 180);
  strip(S.clouds, 0.08, 16, 120);
  strip(S.houses, 0.32, 148, 140);
  // close fence, clipped to real ground so pits stay open
  ctx.save();
  ctx.beginPath();
  const sols = bba.solids;
  for (let i=0;i<sols.length;i++){
    const s = sols[i];
    if (s.kind !== "ground") continue;
    const x0 = s.x - camX;
    const x1 = s.x + s.w - camX;
    if (x1 < 0 || x0 > BBA_VW) continue;
    ctx.rect(x0, 0, x1-x0, BBA_VH);
  }
  ctx.clip();
  strip(S.fence, 0.55, 196, 72);
  ctx.restore();
}
function bbaHud(){
  const ctx = bba.ctx;
  const S = bba.sprites;
  ctx.drawImage(S.ballG[0], 16, 12, 28, 28);
  bbaText(String(bba.balls), 52, 26, 20, "#f4ffc4", "#1c140f", "left");
  bbaText(String(Math.round(bba.show)), BBA_VW/2, 26, 22, "#fff6c9", "#1c140f", "center");
  const t = Math.max(0, bba.time);
  const mm = (t/60)|0;
  const ss = (t%60)|0;
  bbaText(mm+":"+(ss<10?"0":"")+ss, BBA_VW-20, 26, 20, "#fff6c9", "#1c140f", "right");
  for (let i=0;i<bba.lives;i++) ctx.drawImage(S.heart, 16+i*26, 46, 22, 20);
  if (bba.player.star > 0){
    bbaText("SQUEAK " + Math.ceil(bba.player.star), 16, 78, 14, "#ffe14a", "#1c140f", "left");
  }
}
function bbaPanel(x, y, w, h){
  const ctx = bba.ctx;
  bbaRoundScreen(x, y, w, h, 22);
  ctx.fillStyle = "rgba(18,12,8,.84)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#ffcf3a";
  ctx.stroke();
}
function bbaOption(label, x, y, w, on){
  const ctx = bba.ctx;
  bbaRoundScreen(x, y, w, 46, 16);
  ctx.fillStyle = on ? "#d6ff4a" : "rgba(255,255,255,.08)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = on ? "#1c140f" : "rgba(255,246,201,.45)";
  ctx.stroke();
  bbaText(label, x+w/2, y+23, 18, on ? "#17300a" : "#fff6c9", on ? "#ffffff" : "#1c140f", "center");
}
function bbaDrawMenu(){
  const ph = bba.phase;
  if (ph === "play" || ph === "win") return;
  const ctx = bba.ctx;
  ctx.fillStyle = "rgba(8,16,32,.28)";
  ctx.fillRect(0, 0, BBA_VW, BBA_VH);
  if (ph === "setup"){
    bbaPanel(180, 70, 600, 400);
    bbaText("Controller setup", 480, 110, 32, "#ffe07a", "#4a1f08", "center");
    bbaText("Press a button for", 480, 168, 18, "#fff6c9", "#1c140f", "center");
    bbaText(bba.setupLabel || "", 480, 214, 36, "#d6ff4a", "#17300a", "center");
    const names = ["Jump","Run","Bark","Start","Select","Look left","Look right"];
    for (let i=0;i<names.length;i++){
      const col = i < bba.setupI ? "#d6ff4a" : i === bba.setupI ? "#fff" : "rgba(255,246,201,.45)";
      bbaText((i<bba.setupI?"OK  ":"") + names[i], 480, 260+i*24, 16, col, "#1c140f", "center");
    }
    bbaText("Start cancels until you bind it", 480, 440, 14, "#ffe7a8", "#1c140f", "center");
    return;
  }
  const items = bbaMenuItems();
  let title = "Bernard's Big Adventure";
  let sub = "Arrows move   ·   Space jump   ·   Shift run   ·   Z bark";
  if (ph === "pause"){ title = "Paused"; sub = "Start resumes"; }
  else if (ph === "quit"){ title = "Quit to the arcade?"; sub = "Select goes back"; }
  else if (ph === "over"){ title = "Out of lives"; sub = "Score " + bba.score; }
  else if (ph === "tally"){
    title = "Home!";
    const u = Math.min(1, bba.tallyT / 0.8);
    sub = "Score " + Math.round(bba.score * u);
  }
  const h = 150 + items.length * 56;
  const y0 = ph === "title" ? 36 : (BBA_VH - h) / 2;
  bbaPanel(200, y0, 560, h);
  bbaText(title, 480, y0+42, ph==="title"?30:34, "#ffe07a", "#4a1f08", "center");
  bbaText(sub, 480, y0+78, 15, "#fff6c9", "#1c140f", "center");
  if (ph === "tally"){
    bbaText("Time bonus " + bba.bonus, 480, y0+102, 15, "#d6ff4a", "#1c140f", "center");
    bbaText("Balls " + bba.balls + "    Best " + (bba.best||0), 480, y0+124, 14, "#fff6c9", "#1c140f", "center");
  } else if (ph === "title"){
    bbaText("Best " + (bba.best||0), 480, y0+102, 14, "#ffe7a8", "#1c140f", "center");
  }
  const top = y0 + (ph === "tally" ? 150 : ph === "title" ? 124 : 108);
  for (let i=0;i<items.length;i++) bbaOption(items[i], 250, top+i*56, 460, i === bba.menuI);
}
function bbaDrawToast(){
  if (bba.toastT <= 0 || !bba.toast) return;
  const ctx = bba.ctx;
  ctx.globalAlpha = Math.min(1, bba.toastT*2);
  bbaRoundScreen(280, BBA_VH-64, 400, 36, 18);
  ctx.fillStyle = "rgba(6,20,12,.82)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#d6ff4a";
  ctx.stroke();
  bbaText(bba.toast, 480, BBA_VH-46, 16, "#f3ffd2", "#102008", "center");
  ctx.globalAlpha = 1;
}
function bbaDraw(){
  const ctx = bba.ctx;
  const c = bba.cv;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = BBA_COLORS.skyTop;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.setTransform(bba.fit.a, 0, 0, bba.fit.d, bba.fit.e, bba.fit.f);
  ctx.imageSmoothingEnabled = true;
  bbaDrawParallax();
  bbaDrawWorld();
  if (bba.phase === "play" || bba.phase === "pause" || bba.phase === "win" || bba.phase === "quit") bbaHud();
  bbaDrawMenu();
  bbaDrawToast();
}
function bbaFit(){
  const stage = bba.root;
  const cw = stage.clientWidth || 960;
  const ch = stage.clientHeight || 540;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const c = bba.cv;
  c.width = Math.max(2, Math.round(cw * dpr));
  c.height = Math.max(2, Math.round(ch * dpr));
  const s = Math.min(cw / BBA_VW, ch / BBA_VH);
  const ox = (cw - BBA_VW * s) / 2;
  const oy = Math.max(0, ch - BBA_VH * s);
  bba.fit = { a:dpr*s, d:dpr*s, e:dpr*ox, f:dpr*oy };
}
function bbaFrame(ts){
  if (!bba) return;
  const dt = Math.min(0.033, Math.max(0, (ts - bba.last) / 1000) || 0.016);
  bba.last = ts;
  bbaPoll();
  if (bba.boot > 0){
    bba.boot -= 1;
    bbaDraw();
    if (!bba) return;
    bba.raf = requestAnimationFrame(bbaFrame);
    return;
  }
  bbaInputGame();
  if (!bba) return;
  bbaTick(dt);
  bbaDraw();
  if (!bba) return;
  bba.raf = requestAnimationFrame(bbaFrame);
}
function bbaMount(){
  const stage = document.getElementById("stage");
  if (!stage) return;
  const root = document.createElement("div");
  root.id = "bba-root";
  root.innerHTML =
    '<style>'+
    '#bba-root{position:absolute;inset:0;z-index:7;background:#1d5fd6;overflow:hidden;touch-action:none;font-family:Fredoka,system-ui,sans-serif}'+
    '#bba-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
    '#bba-touch{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;justify-content:space-between;gap:10px;padding:10px;pointer-events:none}'+
    '#bba-touch .grp{display:flex;gap:8px;pointer-events:auto}'+
    '#bba-touch button{min-width:64px;min-height:54px;border-radius:16px;border:3px solid #1c140f;background:linear-gradient(#fff6c9,#f0c14d);color:#4a2408;font:700 13px Fredoka,system-ui,sans-serif;box-shadow:0 4px 0 #6a3a08;touch-action:none}'+
    '#bba-touch button.jump{min-width:84px;background:linear-gradient(#d6ff4a,#7dcc22)}'+
    '#bba-pausebtn{position:absolute;right:10px;top:10px;z-index:3;border-radius:12px;border:3px solid #1c140f;background:#fff6c9;color:#4a2408;font:700 12px Fredoka,system-ui,sans-serif;padding:6px 8px}'+
    '</style>'+
    '<canvas id="bba-cv"></canvas>'+
    '<button type="button" id="bba-pausebtn" tabindex="-1">PAUSE</button>'+
    '<div id="bba-touch"><div class="grp"><button type="button" data-k="left" tabindex="-1">LEFT</button><button type="button" data-k="down" tabindex="-1">DUCK</button><button type="button" data-k="right" tabindex="-1">RIGHT</button></div>'+
    '<div class="grp"><button type="button" data-k="bark" tabindex="-1">BARK</button><button type="button" data-k="run" tabindex="-1">RUN</button><button type="button" class="jump" data-k="jump" tabindex="-1">JUMP</button></div></div>';
  stage.appendChild(root);
  const blank = { left:false, right:false, up:false, down:false, jump:false, run:false, bark:false, start:false, select:false, lookL:false, lookR:false };
  bba = {
    root:root, phase:"title", raf:0, padMap:bbaLoadPad(), touch:{},
    prevHeld:blank, held:blank, edge:{}, menuI:0, clock:0, last:performance.now(),
    toast:"", toastT:0, sawPad:false, best:0, setupI:0, setupPrev:[], padDraft:{},
    look:0, score:0, show:0, balls:0, lives:3, time:0
  };
  bba.boot = 1;
  bba.cv = root.querySelector("#bba-cv");
  bba.ctx = bba.cv.getContext("2d");
  const touch = root.querySelector("#bba-touch");
  const pauseBtn = root.querySelector("#bba-pausebtn");
  if (typeof IS_TOUCH === "undefined" || !IS_TOUCH){
    touch.style.display = "none";
    pauseBtn.style.display = "none";
  }
  touch.querySelectorAll("button").forEach(function(btn){
    const k = btn.getAttribute("data-k");
    const down = function(ev){ ev.preventDefault(); bba.touch[k] = true; };
    const up = function(ev){ ev.preventDefault(); bba.touch[k] = false; };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("pointerleave", up);
  });
  pauseBtn.addEventListener("pointerdown", function(ev){
    ev.preventDefault();
    bbaTogglePause();
  });
  bba.sprites = bbaBakeWorld();
  bbaReset();
  bba.onResize = function(){ if (bba) bbaFit(); };
  bba.onKey = function(e){
    if (!bba || e.repeat) return;
    if (bba.phase === "play" || bba.phase === "win" || bba.phase === "setup") return;
    const c = e.code || "";
    if (c === "ArrowDown" || c === "ArrowRight") bba.nav = (bba.nav || 0) + 1;
    else if (c === "ArrowUp" || c === "ArrowLeft") bba.nav = (bba.nav || 0) - 1;
  };
  addEventListener("resize", bba.onResize);
  addEventListener("keydown", bba.onKey);
  bbaFit();
  bbaDraw();
  bba.raf = requestAnimationFrame(bbaFrame);
}
function bbaOpen(){
  hideAll();
  setMark("bba");
  MODE = "bba";
  if (bba) bbaShutdown();
  bbaMount();
}
function bbaShutdown(){
  if (!bba) return;
  const st = bba;
  bba = null;
  if (st.raf) cancelAnimationFrame(st.raf);
  if (st.onResize) removeEventListener("resize", st.onResize);
  if (st.onKey) removeEventListener("keydown", st.onKey);
  if (st.root && st.root.parentNode) st.root.parentNode.removeChild(st.root);
}
function bbaSelect(){
  if (!bba) return;
  if (bba.phase === "setup"){ bba.phase = bba.setupReturn || "title"; bba.menuI = 0; return; }
  if (bba.phase === "quit"){ bba.phase = bba.quitBack || "play"; return; }
  if (bba.phase === "win") return;
  if (bba.phase === "play"){ bba.quitBack = "play"; bba.phase = "quit"; bba.menuI = 1; return; }
  if (bba.phase === "pause"){ bba.quitBack = "pause"; bba.phase = "quit"; bba.menuI = 1; return; }
  bba.quitBack = bba.phase;
  bba.phase = "quit";
  bba.menuI = 1;
}
function bbaTogglePause(){
  if (!bba) return;
  if (bba.phase === "play"){ bba.phase = "pause"; bba.menuI = 0; return; }
  if (bba.phase === "pause"){ bba.phase = "play"; bba.player.jumpLock = true; return; }
  if (bba.phase === "title"){ bbaBegin(); return; }
  if (bba.phase === "over"){ bbaReset(); bba.phase = "play"; bba.player.jumpLock = true; return; }
  if (bba.phase === "tally"){ bbaQuit(); return; }
  if (bba.phase === "quit"){ bba.phase = bba.quitBack || "play"; return; }
}
function bbaQuit(){
  bbaShutdown();
  goHome();
}

window.bbaOpen = bbaOpen;
window.bbaShutdown = bbaShutdown;

window.__controlsTest={
  getYaw(){ return (MODE==="hop"&&LH) ? LH.player.c : (MODE==="jeep"&&J) ? J.jeep.x : (MODE==="air"&&A&&A.ship) ? A.ship.x : 0; },
  getSpeed(){ return (MODE==="hop"&&LH) ? LH.player.r : (MODE==="jeep"&&J) ? J.speed : (MODE==="air"&&A&&A.started) ? 1 : 0; },
  setKeys(codes){
    keys.clear();
    STICK.x=0; STICK.y=0;
    if (J){ J.touchGas=false; J.touchBrake=false; }
    for (const c of (codes||[])){
      keys.add(c);
      if ((c==="Space"||c==="KeyX") && J) J.touchGas=true;
      if ((c==="ShiftLeft"||c==="KeyZ") && J) J.touchBrake=true;
    }
  }
};
})();
