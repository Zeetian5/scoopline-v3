// SCOOPLINE world simulation — one physics verb: scooping water makes her heavy.
import { SYSTEMS } from './systems/index.js';
export const TITLE = 'scooping 2,400 litres raises stall 52 → 68 kt: dump on the fire or climb out heavy · 16 sorties × 4 airframes × 3 lakes × 5 winds = 960 flights';
export const DEPTH = { sorties:16, airframes:4, lakes:3, winds:5, flights:960, gates:64, refits:28, medals:48 };
export function stallFor(waterL, base=52){ return Math.round(base + waterL/2400*16); }
export function massFor(waterL, fuelKg){ return 4200 + waterL + fuelKg; }
export function climbFor(waterL, power=1){ return Math.round(920*power - waterL*0.31); }
export function createWorld(rng=Math.random){
  const s = { screen:'cover', t:0, speed:84, alt:1240, agl:640, vs:180, heading:274,
    water:2400, fuel:212, bingo:96, rangeKm:61, stall:68, stallClean:52, mass:6612,
    fire:38, gate:7, gates:12, score:28460, chain:6, throttle:0.78, roll:-14, pitch:6,
    decision:0, timer:11, radio:'Mara Venn', wind:'W 14 kt', shear:'+9 kt at 300 ft',
    damage:{lwing:88,rwing:94,tail:97,engine:91,prop:86,gear:100,hull:82},
    annunciators:['TANK FULL','STALL +16','HULL 82%','BINGO 96','SCOOP DRAG','FIRE 38%'],
    systems: SYSTEMS.length, log:[], grade:'A', seed:rng() };
  const api = { state:s,
    step(dt=1/60){ s.t+=dt; s.speed += (s.throttle*118 - s.speed)*dt*0.4 - s.water/2400*dt*2;
      s.alt += s.vs*dt/60; s.fuel = Math.max(0, s.fuel - dt*0.9); s.timer=Math.max(0,s.timer-dt);
      s.stall = stallFor(s.water); s.mass = massFor(s.water, s.fuel); return s; },
    scoop(){ s.water=2400; s.speed-=18; s.log.push('scoop 0 → 2,400 L · stall 52 → 68 kt'); },
    dump(){ const before=s.stall; s.water=0; s.fire=Math.max(0,s.fire-31); s.stall=stallFor(0);
      s.log.push(`dump on fire · stall ${before} → 52 kt · fire 38% → ${s.fire}%`); },
    climbHeavy(){ s.vs=climbFor(s.water); s.log.push(`climb heavy · ${s.vs} fpm at 6,612 kg`); },
    decide(n){ s.decision=n; if(n===1) api.dump(); else api.climbHeavy(); },
    key(k){ if(k==='1')api.decide(1); if(k==='2')api.decide(2); if(k==='s'||k==='S')api.scoop();
      if(k==='d'||k==='D')api.dump(); if(k==='ArrowUp')s.throttle=Math.min(1,s.throttle+0.05);
      if(k==='ArrowDown')s.throttle=Math.max(0,s.throttle-0.05);
      if(k==='ArrowLeft')s.roll-=4; if(k==='ArrowRight')s.roll+=4; }
  };
  return api;
}
export function simBot(n=1000){
  let dumps=0, safe=0, score=0;
  for(let i=0;i<n;i++){
    let water=2400, speed=84, alt=1240, fire=38, fuel=212;
    // policy: dump when stall margin < 18 kt or fire in reach, else climb
    for(let step=0; step<240; step++){
      const stall=stallFor(water);
      if(water>0 && (speed-stall<18 || step>90)){ water=0; fire=Math.max(0,fire-31); dumps++; }
      speed += ((water?86:104)-speed)*0.03; alt += climbFor(water)/60*0.5; fuel-=0.4;
      if(speed<stallFor(water)) break;
      if(step===239 && fuel>40) safe++;
    }
    score += 24000 + (38-fire)*420 + Math.max(0,fuel)*12;
  }
  return { runs:n, dumpRate:+(dumps/n).toFixed(3), safeRate:+(safe/n).toFixed(3), avgScore:Math.round(score/n) };
}
