// "The Bell" light/mood per beat: day-pink burial, blue night in the attic/village/porch, warm lamp night in the parlour,
// daylight garden flashbacks, golden dawn at the end. Cuts coincide with beat starts, so the mood steps at the cut.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, T} from '../../engine/core/clock';
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[0, 'day'], [R.sunrise, 'golden'], [R.house, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
const SEG: [number, number][] = [[0, 0], [R.ring, 1], [R.wife, 0.8], [T('signal', 'Well') - 0.05, 0], [R.fast, 0.8], [R.sunrise, 0]];
export const MOOD = (f: number) => { const t = f / 30; let m = 0; for (const [s, v] of SEG) if (t >= s) m = v; return m; };
