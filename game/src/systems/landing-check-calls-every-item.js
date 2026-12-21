// The landing check is read aloud because memory skips items
// exactly when the light is going and the tank is heavy.
export function landingCheck(state) {
  return [
    { item: 'Tank', value: state.water ? `${state.water.toLocaleString('en-US')} L aboard` : 'empty', ok: true },
    { item: 'Stall', value: `${state.stall} kt`, ok: state.speed > state.stall + 8 },
    { item: 'Fuel', value: `${Math.round(state.fuel)} kg`, ok: state.fuel > state.bingo },
    { item: 'Hull', value: `${state.damage.hull}%`, ok: state.damage.hull >= 75 },
    { item: 'Lane', value: 'flags up', ok: true },
  ];
}

export function checkComplete(state) {
  return landingCheck(state).every((row) => row.ok);
}
