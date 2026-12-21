// SCOOPLINE bot proof: 1,000 autopilot scoop runs through the same
// world physics the game uses. Scooping 2,400 litres raises stall
// 52 -> 68 kt; the bot dumps when the margin gets thin.
import { simBot } from './game/src/world.js';

const result = simBot(1000);
console.log('SCOOPLINE sim:', JSON.stringify(result));
if (result.safeRate < 0.9) {
  console.error('safe rate below 0.9 — refusing to call this proof');
  process.exit(1);
}
