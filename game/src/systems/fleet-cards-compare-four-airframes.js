// Four airframes, four tempers: the hangar cards compare tank,
// stall and climb so the choice is a trade, not a trophy.
export const FLEET = [
  { id: 'SL-41', name: 'PLOVER', tankL: 1800, stallClean: 48, climbFpm: 1040 },
  { id: 'SL-42', name: 'KESTREL', tankL: 2400, stallClean: 52, climbFpm: 920 },
  { id: 'SL-43', name: 'HARRIER', tankL: 2800, stallClean: 56, climbFpm: 810 },
  { id: 'SL-44', name: 'OSPREY', tankL: 3200, stallClean: 60, climbFpm: 700 },
];

export function stallFull(frame) {
  return frame.stallClean + Math.round((frame.tankL / 2400) * 16);
}

export function fleetCard(frame) {
  return `${frame.id} ${frame.name} · tank ${frame.tankL.toLocaleString('en-US')} L · stall ${frame.stallClean} → ${stallFull(frame)} kt`;
}

export function bestForFire(firePct) {
  return firePct > 45 ? FLEET[3] : FLEET[1];
}
