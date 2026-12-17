// CAMERA - "The Bell": one take per beat (~3 s), pushing in; a few beats get a second key on the spoken word.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {X, ROPE_X, HUSBAND_G, COFFIN_R, BED_D, MOUND_E, POST_E} from './bellData';
export const PROPS: Props = {
  colG: [[X.ground - 0.4, 2.4, 6.4], [3.4, 4.9, 0.5]],
  bellG: [[ROPE_X, 7.0, 6.2], [0.9, 0.7, 0.3]],
  ropeG: [[ROPE_X, 3.8, 6.6], [0.6, 3.4, 0.2]],
  husbandG: [[HUSBAND_G[0] + 0.9, 0.0, 6.7], [1.5, 0.55, 0.3]],
  village: [[X.village, 2.0, -4], [5.0, 2.5, 8]],
  coffinR: [[COFFIN_R[0], 1.2, 5.8], [1.5, 0.8, 0.5]],
  bedD: [[BED_D[0], 0.5, BED_D[2]], [2.3, 0.6, 0.9]],
  bellE: [[POST_E[0] + 0.45, 2.4, 5.4], [0.7, 0.8, 0.3]],
  moundE: [[MOUND_E[0] - 0.5, 0.5, MOUND_E[2]], [1.8, 0.6, 0.5]],
};
export const TAKES: Take[] = [
  {name: 'bury', keys: [K(R.bury, 'prop:husbandG', 'CU', 0, 7, 36, {push: 1.06})]},
  {name: 'scared', keys: [K(R.scared, 'prop:colG', 'WS', 0, 0, 52, {push: 1.05})]},
  {name: 'graves', keys: [K(R.graves, 'prop:bellG', 'MS', 0, 6, 34, {push: 1.06})]},
  {name: 'string', keys: [K(R.string, 'prop:bellG', 'MS', 0, 0, 40, {push: 1.03}), K(T('string', 'string'), 'prop:ropeG', 'MS', 0, 0, 44, {move: 'dolly', lead: 0.2, dur: 0.8}), K(T('string', 'finger'), 'prop:husbandG', 'MS', 0, 7, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06})]},
  {name: 'ring', keys: [K(R.ring, 'rancher', 'MS', -15, 3, 38, {push: 1.07})]},
  {name: 'wind', keys: [K(R.wind, 'rancher', 'MS', 18, 4, 40, {push: 1.06})]},
  {name: 'porches', keys: [K(R.porches, 'prop:village', 'WS', 0, 4, 50, {push: 1.1}), K(R.porches + 1.4, ['woman', 'youngman', 'goldman'], 'MS', 0, 8, 50, {push: 1.05})]},
  {name: 'doctor', keys: [K(R.doctor, ['woman', 'youngman', 'goldman'], 'MS', 6, 8, 50, {push: 1.04}), K(T('doctor', 'drags'), ['magee', 'goldman'], 'MS', 10, 5, 46, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'twitch', keys: [K(R.twitch, 'magee', 'MCU', -10, 3, 38, {push: 1.07})]},
  {name: 'wife', keys: [K(R.wife, 'grandma', 'MS', -10, 3, 42, {push: 1.07})]},
  {name: 'ring2', keys: [K(R.ring2, 'grandma', 'MCU', 10, 2, 36, {push: 1.08, ecu: true})]},
  {name: 'signal', keys: [K(R.signal, 'grandma', 'CU', -12, 2, 34, {push: 1.06, ecu: true}), K(T('signal', 'Well'), 'prop:coffinR', 'MS', 5, 5, 40, {push: 1.06})]},
  {name: 'owed', keys: [K(R.owed, ['goldman', 'cop', 'man', 'shopper2'], 'MS', 0, 3, 36, {push: 1.05})]},
  {name: 'grab', keys: [K(R.grab, ['grandma', 'shopper2'], 'MS', 12, 6, 40, {push: 1.06})]},
  {name: 'instead', keys: [K(R.instead, 'grandma', 'MS', -12, 5, 40, {push: 1.05})]},
  {name: 'fast', keys: [K(R.fast, 'grandma', 'MS', -12, 3, 40, {push: 1.06}), K(T('fast', 'slow'), 'grandma', 'MCU', 10, 2, 34, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06})]},
  {name: 'sunrise', keys: [K(R.sunrise, 'prop:bellE', 'MS', -10, 6, 36, {push: 1.04}), K(T('sunrise', 'finally'), 'grandma', 'MS', 12, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'debts', keys: [K(R.debts, 'grandma', 'MS', 12, 4, 36, {push: 1.06})]},
  {name: 'house', keys: [K(R.house, 'grandma', 'MS', 0, 3, 36, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
