// Thermals bump along the sunlit ridge; a heavy climb can borrow
// lift there, if the pilot is willing to fly close to rock.
export function thermalLiftFpm(hourOfDay, slopeSun) {
  const afternoon = hourOfDay >= 14 && hourOfDay <= 19 ? 1 : 0.4;
  return Math.round(260 * afternoon * slopeSun);
}

export function climbWithThermal(climbFpm, hourOfDay, slopeSun) {
  return climbFpm + thermalLiftFpm(hourOfDay, slopeSun);
}

export function thermalCall(hourOfDay) {
  return hourOfDay >= 14 && hourOfDay <= 19
    ? 'ridge is working — borrow its lift'
    : 'thermals are done for the day';
}
