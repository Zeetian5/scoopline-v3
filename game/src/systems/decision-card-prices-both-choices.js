// The decision card prices both choices in the same currency:
// stall knots, fire percent, climb feet, and points.
export function decisionCards(state) {
  return [
    {
      key: 1,
      title: 'DUMP ON THE FIRE',
      lines: [
        `stall ${state.stall} → ${state.stallClean} kt · fire ${state.fire}% → ${Math.max(0, state.fire - 31)}%`,
        'lose the load · +2,400 · lake 2.1 km',
      ],
      pay: 2400,
    },
    {
      key: 2,
      title: 'CLIMB OUT HEAVY',
      lines: [
        `keep 2,400 L · climb ${Math.round(920 - state.water * 0.31)} fpm`,
        `stall stays ${state.stall} · ridge 1,480 ft · +900`,
      ],
      pay: 900,
    },
  ];
}

export function decisionSecondsLeft(timer) {
  return Math.max(0, Math.ceil(timer));
}
