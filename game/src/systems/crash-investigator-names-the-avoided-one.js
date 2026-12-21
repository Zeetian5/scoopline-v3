// The debrief investigator names the accident that nearly happened,
// not the one that did: the stall margin is the whole story.
export function investigatorNote(state) {
  const margin = state.speed - state.stall;
  if (margin < 8) return 'Margin was single digits. The lake nearly kept her.';
  if (state.water > 0 && state.alt < 1480) {
    return 'Heavy under the ridge line. Dump earlier next time.';
  }
  if (state.fuel <= state.bingo) return 'Landed on bingo. Brave, not repeatable.';
  return 'Clean sortie. The numbers never lied once.';
}

export function closestCall(state) {
  return {
    stallMarginKt: state.speed - state.stall,
    ridgeGapFt: state.alt - 1480,
    fuelAboveBingoKg: state.fuel - state.bingo,
  };
}
