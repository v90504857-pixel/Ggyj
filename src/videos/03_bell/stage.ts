// STAGE - "The Bell": which set is on screen, who stands where (identity timeline: frame f = voice time f / 30).
import {TOTAL, shotAt, T, SHOT_REAL as R, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {X, type SceneName, HUSBAND_G, BED_A, DECK, CHAIR_R, COFFIN_R, BED_D, HOUSE_D, MOUND_E} from './bellData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; scene: SceneName; rock: number; shovelUp: boolean};
const F = (s: number) => Math.round(s * 30);
const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));
/** rocking chair angle: slow rocking, frantic while the bell rings fast, then slow again */
export const rockAt = (t: number) => t < R.fast ? 0.07 * Math.sin(t * 2.3) : t < T('fast', 'slow') ? 0.1 * Math.sin(t * 7) : 0.06 * Math.sin(t * 2.0);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], t = f / 30;
  const add = (who: PersonP['who'], p: V3, list: Parameters<typeof seq>[1], o: Partial<PersonP> = {}) => P.push({who, p, ...seq(lf, list), ...o});
  let scene: SceneName = 'ground', shovelUp = false;
  const gx = X.ground, px = X.porch, ex = X.dawn, rx = X.parlour;
  const husbandG = (e: any) => add('shopper2', HUSBAND_G, [[0, 'idle', e]], {roll: -1.45, view: 'front'});
  switch (s.name) {
    case 'bury': scene = 'ground'; husbandG('smug'); break;
    case 'scared': scene = 'ground'; husbandG('smug');
      break;
    case 'graves': case 'string': scene = 'ground'; husbandG('smug'); break;
    case 'ring': case 'wind': scene = 'attic';
      add('rancher', [BED_A[0], BED_A[1], BED_A[2]], s.name === 'ring' ? [[0, 'idle', 'neutral'], [F(0.6), 'lookSide', 'surprised']] : [[0, 'shrug', 'smug'], [F(2.6), 'lookSide', 'worried']], {sit: true, gaze: 'cam'}); break;
    case 'porches': case 'doctor': case 'twitch': {
      const venue = s.name === 'porches' && lf < F(1.4);
      if (venue) { scene = 'village'; break; }
      scene = 'porch'; const D = DECK;
      add('woman', [px - 3.0, D, 4.7], [[0, 'cross', 'worried'], [s.name === 'porches' ? Math.round((T('porches', 'go') - R.porches) * 30) : 0, 'point', 'angry']], {gaze: [px - 0.2, 1.3, 4.7]});
      add('youngman', [px - 1.3, D, 4.5], [[0, 'cross', 'worried'], [F(1.9), 'point', 'angry']], {gaze: [px + 1.2, 1.3, 4.7]});
      add('goldman', [px + 0.9, D, 4.9], [[0, 'idle', 'worried'], [F(2.1), 'point', 'angry']], {gaze: [px - 1.3, 1.3, 4.5]});
      add('rancher', [px + 3.6, D, 4.6], [[0, 'cross', 'worried']], {gaze: [px + 1.4, 1.3, 4.7]});
      if (s.name !== 'porches') {
        const f0 = s.name === 'doctor' ? F(T('doctor', 'Somebody') - R.doctor) : 0, x = s.name === 'doctor' ? lerp(px + 5.0, px + 2.0, (lf - f0) / F(1.2)) : px + 2.0;
        if (s.name === 'twitch') add('magee', [px + 2.0, D, 5.2], [[0, 'shrug', 'smug'], [F(1.3), 'talk', 'smug']], {dir: -1});
        else if (lf >= f0) add('magee', [x, D, 5.2], [[f0, 'walk', 'tired'], [f0 + F(1.2), 'talk', 'tired']], {dir: -1});
      } break;
    }
    case 'wife': case 'ring2': case 'signal': case 'fast': {
      scene = 'parlour'; const well = F(T('signal', 'Well') - R.signal);
      if (s.name === 'signal' && lf >= well) { add('shopper2', [COFFIN_R[0], 0.8, COFFIN_R[2]], [[well, 'idle', 'grin'], [well + F(0.7), 'cheer', 'grin']], {sit: true, gaze: 'cam'}); break; }
      const e: any = s.name === 'wife' ? [[0, 'idle', 'neutral'], [F(1.6), 'think', 'worried']] : s.name === 'ring2' ? [[0, 'idle', 'worried'], [F(2.3), 'think', 'worried']] : s.name === 'signal' ? [[0, 'think', 'worried'], [F(1.9), 'wink', 'smirk']] : [[0, 'idle', 'tired'], [F(1.9), 'tired', 'tired']];
      add('grandma', [CHAIR_R[0], 0, CHAIR_R[2]], e, {sit: true, roll: rockAt(t), gaze: s.name === 'signal' ? 'cam' : undefined}); break;
    }
    case 'owed': scene = 'garden';
      add('shopper2', [X.garden + 0.8, 0, 8.4], [[0, 'shrug', 'worried']], {gaze: [X.garden - 1.4, 1.3, 8.6]});
      add('goldman', [X.garden - 2.4, 0, 8.4], [[0, 'point', 'angry']], {gaze: [X.garden + 0.8, 1.3, 8.4]});
      add('cop', [X.garden - 1.4, 0, 8.8], [[0, 'cross', 'angry']], {gaze: [X.garden + 0.8, 1.3, 8.4]});
      add('man', [X.garden - 0.5, 0, 8.3], [[0, 'idle', 'angry'], [F(1.4), 'point', 'rage']], {gaze: [X.garden + 0.8, 1.3, 8.4]}); break;
    case 'grab': scene = 'garden';
      add('shopper2', [BED_D[0] - 0.6, 0, BED_D[2]], [[0, 'idle', 'smug'], [F(1.5), 'cheer', 'grin']], {gaze: 'cam'});
      add('grandma', [BED_D[0] + 1.3, 0, BED_D[2] + 1.35], [[0, 'present', 'grin'], [F(0.9), 'pull', 'grin']], {gaze: [BED_D[0] - 0.6, 1.0, BED_D[2]]}); break;
    case 'instead': scene = 'garden'; shovelUp = true;
      add('grandma', [BED_D[0] + 2.4, 0, BED_D[2] + 1.2], [[0, 'idle', 'tired'], [F(0.8), 'slump', 'tired']], {gaze: [BED_D[0], 0.4, BED_D[2]]}); break;
    case 'sunrise': scene = 'dawn';
      add('grandma', [ex - 2.4, 0, 6.9], [[0, 'tired', 'closed'], [F(1.6), 'idle', 'tired']], {gaze: [MOUND_E[0], 0.4, MOUND_E[2]]}); break;
    case 'debts': scene = 'dawn';
      add('grandma', [ex - 2.4, 0, 6.9], [[0, 'idle', 'smug'], [F(1.5), 'proud', 'smug']], {gaze: [MOUND_E[0], 0.4, MOUND_E[2]]}); break;
    case 'house': scene = 'garden';
      add('grandma', [HOUSE_D[0] - 0.3, 0, HOUSE_D[2] + 2.9], [[0, 'idle', 'smug'], [F(0.6), 'proud', 'grin']], {gaze: 'cam'}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 2.0, nStoryCars: 0, scene, rock: rockAt(t), shovelUp};
}
