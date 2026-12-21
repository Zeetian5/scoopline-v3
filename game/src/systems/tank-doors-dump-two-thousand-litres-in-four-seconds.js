// The tank doors dump the whole load in four seconds; the pitch
// change when 2,400 kilograms leave is its own small weather.
export const DUMP_LITRES = 2400;
export const DUMP_SECONDS = 4;

export function remainingLitres(secondsIn) {
  return Math.max(0, Math.round(DUMP_LITRES * (1 - secondsIn / DUMP_SECONDS)));
}

export function pitchKickDeg(secondsIn) {
  return secondsIn > 0 && secondsIn < DUMP_SECONDS ? 4 : 0;
}

export function massAfterDump(massKg) {
  return massKg - DUMP_LITRES;
}

export function doorsCall(secondsIn) {
  return secondsIn >= DUMP_SECONDS ? 'doors closed, tank empty' : 'doors open — load going';
}
