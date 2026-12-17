// Story layout: seven small sets side by side along x (only the active one is drawn, see set.tsx).
export type V3 = [number, number, number];
export const X = {ground: -36, attic: -22, village: -8, porch: 6, parlour: 20, garden: 34, dawn: 48};
export type SceneName = keyof typeof X;
// --- ground (cross-section): grass at y 0, soil front face z 6.4, coffin + husband lying, rope up to the bell post
export const ROPE_X = X.ground - 0.75;
export const GY = 4.6;                                           // the whole cross-section is lifted so the coffin level is y = 0 (engine checks assume floor y = 0)
export const HUSBAND_G: V3 = [X.ground - 1.6, 0, 6.75];       // feet (he lies with roll)
export const BELL_G: V3 = [ROPE_X, 2.3 + GY, 6.2];
// --- attic
export const BED_A: V3 = [X.attic + 0.3, 0.35, 5.2];            // neighbour sits up in bed (hip ~0.5 above this y)
export const CANDLE_A: V3 = [X.attic - 2.0, 0.95, 5.2];
// --- porch (deck top y 0.35)
export const DECK = 0;
// --- parlour
export const CHAIR_R: V3 = [X.parlour + 2.1, 0, 6.3];           // rocking chair base (the wife sits here)
export const COFFIN_R: V3 = [X.parlour - 1.9, 0, 5.8];
export const SHOVEL_R: V3 = [X.parlour + 4.3, 0, 4.1];
// --- garden
export const BED_D: V3 = [X.garden - 1.6, 0, 6.6];              // vegetable bed (soil top y 0.42)
export const HOUSE_D: V3 = [X.garden + 3.6, 0, 3.4];
// --- dawn
export const MOUND_E: V3 = [X.dawn - 0.4, 0, 6.2];
export const POST_E: V3 = [X.dawn + 1.6, 0, 5.4];
/** bell swing windows [start s, end s, Hz, amplitude rad] (ground-scene bell + rope tug) */
const W: [number, number, number, number][] = [
  [9.9, 11.9, 2.0, 0.38], [12.0, 14.3, 2.5, 0.5], [14.35, 18.7, 3.6, 0.62], [18.8, 24.8, 3.2, 0.5], [24.9, 28.0, 2.4, 0.4], [28.08, 30.4, 3.0, 0.45],
  [30.55, 30.8, 4, 0.5], [30.95, 31.2, 4, 0.5], [31.35, 31.58, 4, 0.5], [31.66, 31.86, 3, 0.65],
  [40.84, 42.36, 3.6, 0.5], [42.4, 44.0, 3.4, 0.5], [44.0, 45.2, 1.7, 0.4], [45.2, 45.93, 0.9, 0.28]];
export const bellAng = (t: number) => { let a = 0; for (const [s, e, hz, amp] of W) if (t >= s && t < e) a += amp * Math.sin(Math.PI * (t - s) / (e - s)) ** 0.5 * Math.sin(2 * Math.PI * hz * (t - s)); return a; };
