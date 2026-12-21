// SCOOPLINE systems registry: sixty named systems, each one a
// sentence about the physics or the sortie, imported so the world
// can count and call them. Scooping 2,400 litres raises stall
// 52 → 68 kt; these are the parts that make that true.
import * as altitudeTape from './altitude-tape-counts-feet-above-lake.js';
import * as annunciators from './annunciators-shout-the-urgent-truth.js';
import * as bingoFuel from './bingo-fuel-guards-the-flight-home.js';
import * as brakeEnergy from './brake-energy-matters-on-the-strip.js';
import * as chainBonus from './chain-bonus-multiplies-clean-gates.js';
import * as checklist from './checklist-goals-pay-for-clean-drops.js';
import * as circularMap from './circular-map-draws-the-bingo-arc.js';
import * as climbRate from './climb-rate-falls-as-water-mass-climbs.js';
import * as cloudShadow from './cloud-shadow-cools-the-fire-line.js';
import * as coolant from './coolant-heat-climbs-with-full-power.js';
import * as crabAngle from './crab-angle-fights-the-crosswind.js';
import * as investigator from './crash-investigator-names-the-avoided-one.js';
import * as crosswind from './crosswind-crabs-the-lake-approach.js';
import * as damageBars from './damage-bars-report-every-surface.js';
import * as decisionCard from './decision-card-prices-both-choices.js';
import * as emberSpotting from './ember-spotting-starts-new-fires.js';
import * as emergencyDump from './emergency-dump-saves-the-climb.js';
import * as engineTorque from './engine-torque-fades-in-hot-thin-air.js';
import * as eveningLight from './evening-light-gilds-the-mountains.js';
import * as fireLine from './fire-line-advances-with-the-afternoon-wind.js';
import * as flaps from './flaps-trade-drag-for-lift-on-final.js';
import * as fleetCards from './fleet-cards-compare-four-airframes.js';
import * as forestGlow from './forest-fire-glow-lights-the-smoke.js';
import * as fuelTruck from './fuel-truck-waits-beside-the-hangar.js';
import * as gateRing from './gate-ring-bonus-needs-centre-line.js';
import * as gearDown from './gear-down-is-hull-down-on-water.js';
import * as goAround from './go-around-costs-fuel-and-time.js';
import * as groundCrew from './ground-crew-signals-the-scoop-lane.js';
import * as turnaround from './hangar-turnaround-prices-every-minute.js';
import * as headingTape from './heading-tape-centres-the-runway.js';
import * as hullStep from './hull-step-breaks-free-above-sixty-knots.js';
import * as lakeGlass from './lake-glass-reflects-the-evening-sky.js';
import * as landingCheck from './landing-check-calls-every-item.js';
import * as medals from './medals-reward-the-clean-scoop.js';
import * as nightFalls from './night-falls-after-the-last-bell.js';
import * as oilPressure from './oil-pressure-warns-before-it-fails.js';
import * as papi from './papi-lights-judge-the-glidepath.js';
import * as jetty from './people-wave-from-the-jetty-rail.js';
import * as propwash from './propwash-sprays-the-tailplane-wet.js';
import * as radio from './radio-calls-name-the-next-lake.js';
import * as recorder from './recorder-graphs-mass-stall-and-fire.js';
import * as refitDraft from './refit-draft-offers-three-honest-trades.js';
import * as retardant from './retardant-line-holds-the-flank.js';
import * as scoopProbes from './scoop-probes-fill-the-tank-at-lake-speed.js';
import * as smokeColumn from './smoke-column-marks-the-drop-target.js';
import * as sortieBoard from './sortie-board-lists-pay-and-par.js';
import * as speedTape from './speed-tape-marks-the-stall-band.js';
import * as spotter from './spotter-plane-circles-the-smoke.js';
import * as stallRise from './stall-speed-rises-sixteen-knots-when-full.js';
import * as stickRoll from './stick-roll-tilts-the-horizon-line.js';
import * as tankDoors from './tank-doors-dump-two-thousand-litres-in-four-seconds.js';
import * as tankGauge from './tank-gauge-reads-litres-not-guesses.js';
import * as thermal from './thermal-lift-bumps-the-ridge-line.js';
import * as throttle from './throttle-quadrant-moves-like-a-lever.js';
import * as timeline from './timeline-tells-what-happened-in-order.js';
import * as touchdown from './touchdown-spray-marks-the-hull.js';
import * as village from './village-lights-ask-for-one-more-drop.js';
import * as waterDensity from './water-density-changes-with-temperature.js';
import * as waveHeight from './wave-height-limits-the-scoop-run.js';
import * as windShear from './wind-shear-waits-at-three-hundred-feet.js';

export const SYSTEMS = [
  altitudeTape, annunciators, bingoFuel, brakeEnergy, chainBonus,
  checklist, circularMap, climbRate, cloudShadow, coolant,
  crabAngle, investigator, crosswind, damageBars, decisionCard,
  emberSpotting, emergencyDump, engineTorque, eveningLight, fireLine,
  flaps, fleetCards, forestGlow, fuelTruck, gateRing,
  gearDown, goAround, groundCrew, turnaround, headingTape,
  hullStep, lakeGlass, landingCheck, medals, nightFalls,
  oilPressure, papi, jetty, propwash, radio,
  recorder, refitDraft, retardant, scoopProbes, smokeColumn,
  sortieBoard, speedTape, spotter, stallRise, stickRoll,
  tankDoors, tankGauge, thermal, throttle, timeline,
  touchdown, village, waterDensity, waveHeight, windShear,
];

export function systemCount() {
  return SYSTEMS.length;
}
