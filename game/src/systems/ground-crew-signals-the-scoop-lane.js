// The ground crew marks the scoop lane with flags where the water
// is deep and the shore traffic is not; trust the flags, not habit.
export function laneClear(boatsInLane, flagsUp) {
  return flagsUp && boatsInLane === 0;
}

export function laneLengthM(windKt) {
  return Math.round(900 + windKt * 22);
}

export function crewSignal(clear) {
  return clear ? 'flags up — lane is yours' : 'hold off, lane not clear';
}

export function scoopSeconds(laneM, speedKt = 68) {
  return Math.round(laneM / (speedKt * 0.514444));
}
