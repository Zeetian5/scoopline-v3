// The drop gate pays for the centre line, not for passing near
// it: dead centre is a bonus, the rim is a warning.
export function ringBonus(offsetM) {
  if (offsetM <= 5) return 400;
  if (offsetM <= 12) return 200;
  if (offsetM <= 25) return 50;
  return 0;
}

export function ringVerdict(offsetM) {
  if (offsetM <= 5) return 'DEAD CENTRE';
  if (offsetM <= 25) return 'INSIDE';
  return 'MISSED THE RING';
}

export function gateLabel(gate, gates) {
  return `DROP GATE ${gate}/${gates}`;
}
