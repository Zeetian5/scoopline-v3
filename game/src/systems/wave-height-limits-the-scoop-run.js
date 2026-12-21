// Wave height limits the scoop run: chop is fine, swell is a
// hammer, and the probes only fill in water that holds still.
export function scoopSafe(waveHeightM) {
  return waveHeightM <= 0.45;
}

export function fillRateFactor(waveHeightM) {
  return Math.max(0.4, 1 - waveHeightM * 0.7);
}

export function waveCall(waveHeightM) {
  if (waveHeightM > 0.6) return 'swell too tall — find sheltered water';
  if (waveHeightM > 0.3) return 'chop on the lane, fill will be rough';
  return 'lane is smooth enough';
}

export function fillSeconds(waveHeightM) {
  return Math.round(12 / fillRateFactor(waveHeightM));
}
