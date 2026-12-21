// Clean gates in a row build the chain; one clipped ring or a
// dump outside the smoke resets the multiplier to nothing.
export function chainMultiplier(chain) {
  return 1 + Math.min(chain, 12) * 0.25;
}

export function gatePoints(centreOffsetM, chain) {
  const base = centreOffsetM <= 5 ? 400 : centreOffsetM <= 15 ? 250 : 100;
  return Math.round(base * chainMultiplier(chain));
}

export function nextChain(chain, clean) {
  return clean ? chain + 1 : 0;
}

export function chainLabel(chain) {
  return chain > 1 ? `CHAIN x${chain}` : 'CHAIN —';
}
