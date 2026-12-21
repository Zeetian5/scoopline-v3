// The refit draft offers three honest trades; every gain names
// its price in stall, drag, or turnaround minutes.
export const REFITS = [
  { id: 'big-probes', name: 'Wider scoop probes', gain: 'fill in 9 s', price: 'drag +3%' },
  { id: 'light-hull', name: 'Lightened hull frames', gain: 'stall clean 52 → 50', price: 'hull 82% cap' },
  { id: 'fast-pump', name: 'Fast fuel pump', gain: 'turnaround −4 min', price: 'purse 180 cr' },
];

export function draftChoices(seed) {
  const start = Math.abs(Math.floor(seed)) % REFITS.length;
  return [0, 1, 2].map((i) => REFITS[(start + i) % REFITS.length]);
}

export function refitLabel(refit) {
  return `${refit.name}: ${refit.gain}, ${refit.price}`;
}
