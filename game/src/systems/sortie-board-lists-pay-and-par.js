// The sortie board lists pay and par before anyone flies, so a
// hard lake at dusk is a priced choice, not a surprise.
export const SORTIES = [
  { n: 9, lake: 'Ember Lake', pay: 1800, par: '6:40', fire: 38 },
  { n: 10, lake: 'Cinder Lake', pay: 2100, par: '7:15', fire: 44 },
  { n: 11, lake: 'Aldermere', pay: 1500, par: '5:50', fire: 29 },
  { n: 12, lake: 'Ember Lake', pay: 2400, par: '7:40', fire: 51 },
];

export function sortieLabel(sortie) {
  return `SORTIE ${sortie.n} · ${sortie.lake.toUpperCase()} · pay ${sortie.pay.toLocaleString('en-US')} · par ${sortie.par} · fire ${sortie.fire}%`;
}

export function bestPayingSortie() {
  return SORTIES.reduce((best, s) => (s.pay > best.pay ? s : best), SORTIES[0]);
}
