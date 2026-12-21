// Every surface reports its own health; a bent left wing does not
// hide inside an average, it pulls and the panel says which way.
export const SURFACES = ['lwing', 'rwing', 'hull', 'engine', 'prop', 'floats'];

export function damageRows(damage) {
  return SURFACES.map((key) => ({
    key,
    label: key.replace('lwing', 'L WING').replace('rwing', 'R WING').toUpperCase(),
    pct: damage[key] ?? 100,
    tone: (damage[key] ?? 100) < 85 ? 'amber' : 'green',
  }));
}

export function pullDirection(damage) {
  if (damage.lwing < damage.rwing - 3) return 'pulls LEFT';
  if (damage.rwing < damage.lwing - 3) return 'pulls RIGHT';
  return 'flies straight';
}

export function worstSurface(damage) {
  return SURFACES.reduce((worst, key) =>
    (damage[key] ?? 100) < (damage[worst] ?? 100) ? key : worst, SURFACES[0]);
}
