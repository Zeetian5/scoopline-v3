// The sortie checklist pays for the whole job, not just the drop:
// scoop full, carry the stall penalty, land above bingo.
export const GOALS = [
  { id: 'scoop-full', text: 'Scoop a full 2,400 L', pay: 600 },
  { id: 'carry-stall', text: 'Stall 52 → 68 kt through the climb', pay: 500 },
  { id: 'smoke-ring', text: 'Drop inside the smoke ring', pay: 900 },
  { id: 'fire-down', text: 'Fire under 10% by dusk', pay: 800 },
  { id: 'above-bingo', text: 'Land above bingo 96 kg', pay: 400 },
];

export function goalsMet(state) {
  return {
    'scoop-full': state.water >= 2400 || state.log.some((l) => l.includes('scoop')),
    'carry-stall': state.stall >= 68 || state.log.some((l) => l.includes('dump')),
    'smoke-ring': state.fire <= 10,
    'fire-down': state.fire < 10,
    'above-bingo': state.fuel > state.bingo,
  };
}

export function checklistPay(state) {
  const met = goalsMet(state);
  return GOALS.reduce((sum, g) => sum + (met[g.id] ? g.pay : 0), 0);
}
