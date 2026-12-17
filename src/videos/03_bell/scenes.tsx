// The seven sets of "The Bell" (low-poly toon, flat colours, warm lamps vs blue night - like the reference).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Bx, Cy, Sp, Cone, Pl, Gable, mat, glow, soilTex, plankTex, clapTex, paperTex, quiltTex, rugTex, skyTex, ropeTex, signTex, grassTex} from './kit';
import {X, GY, ROPE_X, BELL_G, CANDLE_A, DECK, CHAIR_R, COFFIN_R, SHOVEL_R, BED_D, HOUSE_D, MOUND_E, POST_E, bellAng} from './bellData';
type V3 = [number, number, number];
const INK = '#241726';
const Sky: React.FC<{p: V3; w: number; h: number; stops: [number, string][]; stars?: number}> = ({p, w, h, stops, stars}) => {
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: skyTex(stops, stars), toneMapped: false, fog: false}), [stops.join(), stars]);
  return <mesh position={p}><planeGeometry args={[w, h]} /><primitive object={m} attach="material" /></mesh>;
};
const Pine: React.FC<{p: V3; s?: number; snow?: boolean}> = ({p, s = 1, snow}) => (<group position={p} scale={s}>
  <Cy p={[0, 0.25, 0]} r={0.12} h={0.5} c="#5a3a22" />
  {[0, 1, 2].map((i) => <Cone key={i} p={[0, 0.9 + i * 0.75, 0]} r={1.0 - i * 0.26} h={1.3} c={snow ? '#2f5f55' : '#2f6f4a'} />)}
  {snow && [0, 1, 2].map((i) => <Cone key={'s' + i} p={[0, 1.15 + i * 0.75, 0]} r={0.62 - i * 0.17} h={0.7} c="#e8f0ff" />)}
</group>);
const BellModel: React.FC<{ang: number}> = ({ang}) => (<group rotation={[0, 0, ang]}>
  <Cy p={[0, -0.1, 0]} r={0.2} r2={0.07} h={0.3} c="#e0a52a" /><Cy p={[0, -0.27, 0]} r={0.23} r2={0.2} h={0.05} c="#c98a1c" /><Sp p={[0, -0.32, 0]} r={0.05} s={[1, 1, 1]} c={INK} />
</group>);
const Cabin: React.FC<{p: V3; w?: number; h?: number; d?: number; wall: string; roof: string; lit?: boolean; door?: string}> = ({p, w = 2.6, h = 2.2, d = 2.2, wall, roof, lit = true, door = '#f4ead6'}) => (<group position={p}>
  <Bx p={[0, h / 2, 0]} s={[w, h, d]} c={wall} m={clapTex(wall)} />
  <Gable p={[0, h, 0]} w={w + 0.3} d={d + 0.3} pitch={0.7} c={roof} />
  <Bx p={[0, h + 0.05, 0]} s={[w + 0.3, 0.08, d + 0.3]} c="#e8f0ff" ry={0} />
  <Bx p={[-w * 0.25, h * 0.55, d / 2 + 0.02]} s={[0.55, 0.7, 0.06]} c={lit ? '#ffd27a' : '#3a4a7a'} g={lit} />
  <Bx p={[w * 0.2, h * 0.38, d / 2 + 0.02]} s={[0.55, h * 0.76, 0.06]} c={door} />
</group>);

// ================= 1 GROUND: grass + bell posts above, soil cut-away, coffin, rope =================
export const Ground: React.FC<{f: number}> = ({f}) => {
  const gx = X.ground, t = f / 30, ang = bellAng(t), tug = ang * 0.04;
  const rope = ropeTex();
  return (<group position={[0, GY, 0]}>
    <Sky p={[gx, 9, 2.4]} w={30} h={24} stops={[[0, '#4a3a7a'], [0.45, '#c8586a'], [0.8, '#f2993a'], [1, '#ffcf6a']]} />
    <Bx p={[gx, -0.2, 4.6]} s={[26, 0.4, 3.6]} c="#6fae3a" m={grassTex('#6fae3a', '#8cc850')} />
    <Bx p={[gx, -3.5, 4.4]} s={[26, 6.6, 3.9]} c="#a86a38" m={soilTex()} />
    <Bx p={[gx, -3.5, 6.36]} s={[26, 6.6, 0.1]} c="#a86a38" m={soilTex()} />
    <Bx p={[gx, -7.1, 4.4]} s={[30, 0.6, 3.9]} c="#3d3a70" /><Bx p={[gx, -22, 4.4]} s={[30, 30, 3.9]} c="#2a2850" /><Bx p={[gx, -3.5, 4.4]} s={[30, 6.6, 3.9]} c="#a86a38" m={soilTex()} />
    {/* coffin (cut-away: back wall, floor, ends, propped lid) */}
    <Bx p={[gx - 0.3, -4.85, 6.5]} s={[3.9, 1.5, 0.12]} c="#4a2418" />
    <Bx p={[gx - 0.3, -5.45, 6.8]} s={[3.9, 0.14, 0.8]} c="#8a5a32" m={plankTex('#8a5a32')} />
    <Bx p={[gx - 2.2, -4.85, 6.8]} s={[0.14, 1.5, 0.8]} c="#7a4a28" /><Bx p={[gx + 1.6, -4.85, 6.8]} s={[0.14, 1.5, 0.8]} c="#7a4a28" />
    <Bx p={[gx - 0.3, -4.8, 7.2]} s={[3.9, 0.1, 0.12]} c="#7a4a28" shadow={false} />
    <Bx p={[gx - 0.5, -5.0, 6.86]} s={[3.2, 0.12, 0.7]} c="#d8cfe8" />
    {/* rope from the finger to the bell, tugging with the bell */}
    <mesh position={[ROPE_X + tug, -0.95, 6.62]}><boxGeometry args={[0.07, 7.1, 0.07]} /><primitive object={mat('#fff', rope)} attach="material" /></mesh>
    {/* bell post (arm toward the rope) + two background posts */}
    {[[ROPE_X + 1.0, 1], [gx - 5.2, 0.8], [gx + 5.6, 0.8]].map(([x, s], i) => <group key={i} position={[x, 0, i ? 4.2 : 6.2]} scale={s}>
      <Cy p={[0, 1.4, 0]} r={0.1} r2={0.13} h={2.8} c="#6b4a2a" /><Bx p={[0, 0.06, 0]} s={[0.5, 0.12, 0.5]} c="#4a3524" />
      <Bx p={[i ? -0.35 : -0.5, 2.75, 0]} s={[i ? 0.9 : 1.1, 0.12, 0.14]} c="#6b4a2a" />
      <group position={[i ? -0.7 : -1.0, 2.7, 0]}>{i === 0 ? <group position={[ROPE_X - (ROPE_X + 1.0) + 1.0, 0, 0]} /> : <BellModel ang={0} />}</group>
    </group>)}
    <group position={[ROPE_X, 2.62, 6.2]}><BellModel ang={ang} /></group>
    <Bx p={[ROPE_X, 2.62, 6.2]} s={[0.1, 0.1, 0.1]} c={INK} />
    <Bx p={[ROPE_X + 0.5, 2.78, 6.2]} s={[1.1, 0.12, 0.14]} c="#6b4a2a" />
    <pointLight position={[gx - 0.5, -4.6, 8]} intensity={3.5} distance={7} decay={1.6} color="#ffcf9a" />
  </group>);
};

// ================= 2 ATTIC: sloped wood roof, bed with patchwork quilt, candle =================
export const Attic: React.FC<{f: number}> = ({f}) => {
  const ax = X.attic, fl = 0.8 + 0.2 * Math.sin(f * 0.9) + 0.1 * Math.sin(f * 2.3);
  const wood = plankTex('#c58a4a', undefined, 9), dark = plankTex('#a8683a', undefined, 6);
  return (<group>
    <Bx p={[ax, -0.1, 8]} s={[9, 0.2, 13]} c="#b97a3f" m={plankTex('#b97a3f', undefined, 10)} />
    <Bx p={[ax, 2.6, 2.4]} s={[9, 5.4, 0.2]} c="#c58a4a" m={wood} />
    <Bx p={[ax - 4.5, 1.2, 5]} s={[0.2, 2.6, 6.4]} c="#a8683a" m={dark} /><Bx p={[ax + 4.5, 1.2, 5]} s={[0.2, 2.6, 6.4]} c="#a8683a" m={dark} />
    <Bx p={[ax - 2.4, 3.55, 5]} s={[5.4, 0.22, 6.6]} c="#8a5a32" m={dark} rz={0.62} /><Bx p={[ax + 2.4, 3.55, 5]} s={[5.4, 0.22, 6.6]} c="#8a5a32" m={dark} rz={-0.62} />
    <Bx p={[ax, 4.55, 2.55]} s={[0.25, 0.2, 0.25]} c="#6b4a2a" />
    {/* window with night sky */}
    <Bx p={[ax + 1.9, 2.0, 2.52]} s={[1.5, 1.9, 0.1]} c="#e8d8b0" /><Bx p={[ax + 1.9, 2.0, 2.58]} s={[1.2, 1.6, 0.05]} c="#3a4a9a" g />
    <Bx p={[ax + 1.9, 2.0, 2.62]} s={[1.2, 0.07, 0.05]} c="#e8d8b0" /><Bx p={[ax + 1.9, 2.0, 2.62]} s={[0.07, 1.6, 0.05]} c="#e8d8b0" />
    {/* picture frame */}
    <Bx p={[ax - 2.6, 2.4, 2.54]} s={[0.55, 0.7, 0.06]} c="#6b4a2a" /><Bx p={[ax - 2.6, 2.4, 2.58]} s={[0.4, 0.55, 0.04]} c="#e8c8a0" />
    {/* bed */}
    <Bx p={[ax + 0.3, 0.3, 5.2]} s={[2.5, 0.35, 2.0]} c="#7a4a28" m={dark} />
    <Bx p={[ax + 0.3, 0.62, 5.25]} s={[2.4, 0.3, 1.9]} c="#f2e3c0" />
    <Bx p={[ax + 0.3, 0.8, 5.6]} s={[2.42, 0.08, 1.1]} c="#e8483a" m={quiltTex()} />
    <Bx p={[ax + 0.3, 0.95, 4.2]} s={[2.5, 1.4, 0.16]} c="#7a4a28" m={dark} />
    <Bx p={[ax + 0.3, 0.88, 4.4]} s={[0.95, 0.18, 0.5]} c="#fbf3e0" ry={0.1} />
    {/* nightstand + candle */}
    <Bx p={[ax - 1.9, 0.38, 5.2]} s={[0.9, 0.76, 0.8]} c="#8a5a32" m={dark} />
    <Cy p={[CANDLE_A[0], 0.88, CANDLE_A[2]]} r={0.07} h={0.24} c="#f4ead6" /><Sp p={[CANDLE_A[0], 1.07, CANDLE_A[2]]} r={0.06} s={[0.8, 1.5 * fl, 0.8]} c="#ffcf5a" g />
    <pointLight position={[ax - 1.9, 1.3, 5.6]} intensity={9 * fl} distance={7} decay={1.5} color="#ffb860" />
    <pointLight position={[ax + 1.9, 2.4, 4.5]} intensity={5} distance={7} decay={1.6} color="#7a9aff" />
  </group>);
};

// ================= 3 VILLAGE: snowy street at night, houses, pines, mountains, snowfall =================
export const Village: React.FC<{f: number}> = ({f}) => {
  const vx = X.village;
  const flakes = useMemo(() => Array.from({length: 90}, (_, i) => [((i * 37) % 53) / 53 * 22 - 11, ((i * 61) % 47) / 47 * 12, ((i * 17) % 41) / 41 * 40 - 8] as V3), []);
  return (<group>
    <Sky p={[vx, 14, -44]} w={160} h={60} stops={[[0, '#141c4a'], [0.5, '#2a3a8a'], [1, '#5a6ab8']]} />
    <Bx p={[vx, -0.1, -12]} s={[90, 0.2, 100]} c="#c6d0f2" /><Bx p={[vx, 0.01, -10]} s={[4.2, 0.04, 50]} c="#aeb8e0" />
    {[-30, -12, 8, 28].map((x, i) => <Cone key={i} p={[vx + x, 5, -30]} r={11} h={10} c={i % 2 ? '#7a86c8' : '#6a78bc'} />)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <group key={i}>
      <Cabin p={[vx - 3.8, 0, 4 - i * 6.5]} wall={['#4a8ad8', '#d8564a', '#3fa08a', '#e8b23a', '#8a6ad8', '#d8564a'][i]} roof={i % 2 ? '#3a4a7a' : '#7a3a4a'} />
      <Cabin p={[vx + 3.8, 0, 1 - i * 6.5]} wall={['#e8b23a', '#3fa08a', '#d8564a', '#4a8ad8', '#e8b23a', '#3fa08a'][i]} roof={i % 2 ? '#7a3a4a' : '#3a4a7a'} />
    </group>)}
    {[[-7, -2], [7.5, -10], [-8, -16], [8, -24], [-7, -30], [6.8, 3]].map(([x, z], i) => <Pine key={i} p={[vx + x, 0, z]} s={1.1} snow />)}
    {flakes.map((q, i) => <mesh key={i} position={[vx + q[0] + Math.sin((f + i * 9) * 0.05) * 0.4, ((q[1] - f * 0.045) % 12 + 12) % 12, q[2]]}><planeGeometry args={[0.07, 0.07]} /><primitive object={glow('#ffffff')} attach="material" /></mesh>)}
    <pointLight position={[vx, 3, 6]} intensity={10} distance={14} decay={1.4} color="#ffcf8a" />
  </group>);
};

// ================= 4 PORCH: warm lit clapboard house, lanterns, snow yard =================
export const Porch: React.FC<{f: number}> = () => {
  const px = X.porch;
  return (<group>
    <Sky p={[px, 6, -4]} w={60} h={24} stops={[[0, '#141c4a'], [0.6, '#2a3a8a'], [1, '#4a5aa8']]} />
    <Bx p={[px, -0.55, 14]} s={[70, 0.2, 60]} c="#c6d0f2" />
    <Bx p={[px, 2.7, 2.2]} s={[10.5, 5.4, 0.3]} c="#e0a85a" m={clapTex('#e0a85a')} />
    <Gable p={[px, 5.4, 3.0]} w={11} d={3.6} pitch={0.34} c="#6a4a8a" />
    <Bx p={[px, -0.2, 4.4]} s={[10.5, 0.4, 3.3]} c="#a8683a" m={plankTex('#a8683a', undefined, 12)} />
    <Bx p={[px, -0.28, 6.7]} s={[3.0, 0.2, 0.7]} c="#a8683a" /><Bx p={[px, -0.42, 7.2]} s={[3.0, 0.14, 0.6]} c="#8a5a32" />
    {[-5, -1.7, 1.7, 5].map((x, i) => <Cy key={i} p={[px + x, 1.9, 5.9]} r={0.1} h={3.1} c="#f4ead6" />)}
    <Bx p={[px, 3.45, 5.9]} s={[10.8, 0.22, 0.3]} c="#f4ead6" />
    <Bx p={[px, 3.8, 4.4]} s={[10.8, 0.14, 3.6]} c="#6a4a8a" rx={0.0} />
    <Bx p={[px - 1.2, 1.55, 2.4]} s={[1.5, 2.4, 0.2]} c="#f4ead6" /><Bx p={[px - 1.2, 1.6, 2.52]} s={[0.8, 1.2, 0.06]} c="#ffd27a" g />
    <Bx p={[px + 3.2, 1.9, 2.4]} s={[1.5, 1.6, 0.14]} c="#f4ead6" /><Bx p={[px + 3.2, 1.9, 2.5]} s={[1.15, 1.25, 0.06]} c="#ffd27a" g />
    <Bx p={[px - 3.4, 1.9, 2.4]} s={[1.5, 1.6, 0.14]} c="#f4ead6" /><Bx p={[px - 3.4, 1.9, 2.5]} s={[1.15, 1.25, 0.06]} c="#ffd27a" g />
    {[-3.4, 0.2, 3.4].map((x, i) => <group key={i} position={[px + x, 2.75, 5.9]}><Cy p={[0, 0.3, 0]} r={0.01} h={0.4} c={INK} /><Bx p={[0, 0, 0]} s={[0.3, 0.42, 0.3]} c="#ffb04a" g /><pointLight intensity={4} distance={5} decay={1.6} color="#ffb04a" /></group>)}
    {[-7, 7.4].map((x, i) => <Pine key={i} p={[px + x, -0.45, 4.5]} s={1.2} snow />)}
    <pointLight position={[px, 2.4, 6.6]} intensity={14} distance={11} decay={1.4} color="#ffc27a" />
  </group>);
};

// ================= 5 PARLOUR: wallpaper, window, round rug, rocking chair, tea table, coffin on trestles =================
export const Parlour: React.FC<{f: number; rock: number}> = ({rock}) => {
  const rx = X.parlour, paper = paperTex('#3f8a86', '#f2e3c0'), wood = plankTex('#9a6234', undefined, 9);
  return (<group>
    <Bx p={[rx, -0.1, 9]} s={[11, 0.2, 14]} c="#9a6234" m={plankTex('#a8683a', undefined, 14)} />
    <Bx p={[rx, 2.4, 2.2]} s={[11, 5, 0.2]} c="#3f8a86" m={paper} /><Bx p={[rx, 0.55, 2.35]} s={[11, 1.1, 0.12]} c="#5a3a22" m={wood} />
    <Bx p={[rx - 5.5, 2.4, 5.2]} s={[0.2, 5, 6.6]} c="#3f8a86" m={paper} /><Bx p={[rx + 5.5, 2.4, 5.2]} s={[0.2, 5, 6.6]} c="#3f8a86" m={paper} />
    <Bx p={[rx, 4.95, 5.2]} s={[11, 0.2, 6.8]} c="#5a3a22" />
    {/* window + curtains */}
    <Bx p={[rx - 0.2, 2.5, 2.35]} s={[2.0, 2.4, 0.14]} c="#f4ead6" /><Bx p={[rx - 0.2, 2.5, 2.44]} s={[1.65, 2.05, 0.05]} c="#4a62c8" g />
    <Bx p={[rx - 0.2, 2.5, 2.5]} s={[1.65, 0.07, 0.05]} c="#f4ead6" /><Bx p={[rx - 0.2, 2.5, 2.5]} s={[0.07, 2.05, 0.05]} c="#f4ead6" />
    <Bx p={[rx - 1.35, 2.5, 2.5]} s={[0.5, 2.5, 0.12]} c="#f4ead6" /><Bx p={[rx + 0.95, 2.5, 2.5]} s={[0.5, 2.5, 0.12]} c="#f4ead6" />
    {/* door right */}
    <Bx p={[rx + 3.7, 1.55, 2.38]} s={[1.5, 3.1, 0.16]} c="#4a2a1a" m={plankTex('#4a2a1a', undefined, 4)} />
    {/* frames */}
    {[[-3.4, 3.0], [-4.2, 2.2], [2.2, 3.3]].map(([x, y], i) => <group key={i}><Sp p={[rx + x, y, 2.38]} r={0.36} s={[0.9, 1.15, 0.2]} c="#6b4a2a" /><Sp p={[rx + x, y, 2.45]} r={0.28} s={[0.85, 1.1, 0.1]} c={['#e8c8a0', '#c8d8b0', '#d8b0b0'][i]} /></group>)}
    <Cy p={[rx + 0.5, 0.012, 6]} r={2.4} h={0.03} c="#fff" m={rugTex()} seg={40} />
    {/* tea table */}
    <group position={[rx + 3.6, 0, 4.8]}><Cy p={[0, 0.7, 0]} r={0.5} h={0.06} c="#7a4a28" /><Cy p={[0, 0.35, 0]} r={0.07} h={0.7} c="#5a3a22" /><Cy p={[0, 0.03, 0]} r={0.28} h={0.06} c="#5a3a22" />
      <Cy p={[-0.12, 0.84, 0]} r={0.12} h={0.2} c="#f4ead6" /><Sp p={[0.18, 0.78, 0.06]} r={0.07} s={[1, 0.8, 1]} c="#f4ead6" /></group>
    {/* rocking chair: seat, back, arm, rockers (rotates with the wife) */}
    <group position={[CHAIR_R[0], 0, CHAIR_R[2]]} rotation={[0, 0, rock]}>
      <Bx p={[0, 0.45, 0]} s={[0.9, 0.1, 0.8]} c="#6b3a28" /><Bx p={[0, 1.15, -0.38]} s={[0.9, 1.4, 0.1]} c="#6b3a28" rx={-0.08} />
      {[-0.42, 0.42].map((x, i) => <group key={i}><Bx p={[x, 0.75, 0.05]} s={[0.08, 0.1, 0.8]} c="#6b3a28" /><Bx p={[x, 0.22, 0.0]} s={[0.07, 0.5, 0.07]} c="#6b3a28" />
        <mesh position={[x, 0.02, 0]} rotation={[0, Math.PI / 2, 0]} castShadow><torusGeometry args={[1.05, 0.045, 8, 28, 0.9]} /><primitive object={mat('#5a2a1a')} attach="material" /></mesh></group>)}
    </group>
    {/* coffin on trestles (for the "he was never dead" beat) */}
    <group position={[COFFIN_R[0], 0, COFFIN_R[2]]}>
      {[-0.95, 0.95].map((x, i) => <group key={i}><Bx p={[x, 0.4, 0]} s={[0.1, 0.9, 0.9]} c="#7a4a28" rz={0.3} /><Bx p={[x, 0.4, 0]} s={[0.1, 0.9, 0.9]} c="#7a4a28" rz={-0.3} /></group>)}
      <Bx p={[0, 0.75, 0]} s={[2.9, 0.1, 1.0]} c="#8a5a32" m={wood} />
      <Bx p={[0, 1.12, 0.5]} s={[2.9, 0.7, 0.08]} c="#8a5a32" m={wood} /><Bx p={[0, 1.12, -0.5]} s={[2.9, 0.7, 0.08]} c="#8a5a32" m={wood} />
      <Bx p={[-1.45, 1.12, 0]} s={[0.08, 0.7, 1.0]} c="#8a5a32" /><Bx p={[1.45, 1.12, 0]} s={[0.08, 0.7, 1.0]} c="#8a5a32" />
      <Bx p={[0, 0.82, 0]} s={[2.7, 0.06, 0.85]} c="#d8cfe8" />
    </group>
    {/* shovel by the door */}
    <group position={[SHOVEL_R[0], 0, SHOVEL_R[2]]} rotation={[0, 0, 0.16]}><Cy p={[0, 1.1, 0]} r={0.035} h={2.2} c="#7a5a3a" /><Bx p={[0, 0.2, 0.0]} s={[0.3, 0.42, 0.05]} c="#8a8f98" /></group>
    <pointLight position={[rx + 2.6, 2.6, 5.4]} intensity={12} distance={9} decay={1.4} color="#ffb860" />
    <pointLight position={[rx - 0.2, 2.8, 3.4]} intensity={6} distance={8} decay={1.6} color="#7a9aff" />
  </group>);
};

// ================= 6 GARDEN: sunny, picket fence, purple house, WEST sign, vegetable bed =================
export const Garden: React.FC<{f: number; shovelUp: boolean}> = ({shovelUp}) => {
  const dx = X.garden;
  return (<group>
    <Sky p={[dx, 6, -3]} w={60} h={22} stops={[[0, '#4a86c8'], [0.6, '#8ab8e0'], [1, '#d0e4f4']]} />
    <Bx p={[dx, -0.1, 14]} s={[70, 0.2, 70]} c="#58934a" m={grassTex('#58934a', '#74ad55')} />
    {Array.from({length: 17}, (_, i) => <Bx key={i} p={[dx - 8 + i * 0.5, 0.45, 3.3]} s={[0.22, 0.9, 0.06]} c="#fbf3e0" />)}
    <Bx p={[dx - 4, 0.3, 3.3]} s={[8.4, 0.1, 0.05]} c="#fbf3e0" /><Bx p={[dx - 4, 0.7, 3.3]} s={[8.4, 0.1, 0.05]} c="#fbf3e0" />
    {/* purple house, right */}
    <Bx p={[HOUSE_D[0], 2.3, HOUSE_D[2]]} s={[4.4, 4.6, 3.2]} c="#8a4a9a" m={clapTex('#8a4a9a')} />
    <Gable p={[HOUSE_D[0], 4.6, HOUSE_D[2]]} w={4.8} d={3.6} pitch={0.55} c="#f4ead6" />
    <Bx p={[HOUSE_D[0] - 0.3, 1.5, HOUSE_D[2] + 1.62]} s={[1.0, 2.2, 0.08]} c="#fbf3e0" /><Bx p={[HOUSE_D[0] - 0.3, 1.8, HOUSE_D[2] + 1.68]} s={[0.5, 0.8, 0.05]} c="#3f8a6a" />
    <Bx p={[HOUSE_D[0] + 1.3, 2.4, HOUSE_D[2] + 1.62]} s={[0.9, 1.1, 0.08]} c="#fbf3e0" /><Bx p={[HOUSE_D[0] + 1.3, 2.4, HOUSE_D[2] + 1.68]} s={[0.6, 0.8, 0.05]} c="#8ac8f8" g />
    <Bx p={[HOUSE_D[0] - 0.3, -0.06, HOUSE_D[2] + 2.1]} s={[2.2, 0.24, 1.0]} c="#c8b8a0" /><Bx p={[HOUSE_D[0] - 0.3, -0.04, HOUSE_D[2] + 2.9]} s={[2.4, 0.1, 0.8]} c="#fbf3e0" />
    {/* WEST sign */}
    <group position={[dx - 5.2, 0, 4.4]}><Cy p={[0, 1.0, 0]} r={0.06} h={2.0} c="#5a3a22" /><Bx p={[0.3, 1.8, 0.05]} s={[1.3, 0.4, 0.08]} c="#e8d8b0" m={signTex('WEST')} rz={0.04} /></group>
    {/* vegetable bed: soil + wooden frame + cabbages */}
    <Bx p={[BED_D[0], 0.2, BED_D[2]]} s={[4.6, 0.42, 1.9]} c="#a86a38" m={soilTex()} />
    <Bx p={[BED_D[0], 0.25, BED_D[2] + 0.98]} s={[4.8, 0.5, 0.1]} c="#9a6234" m={plankTex('#9a6234', undefined, 6)} />
    <Bx p={[BED_D[0], 0.25, BED_D[2] - 0.98]} s={[4.8, 0.5, 0.1]} c="#9a6234" m={plankTex('#9a6234', undefined, 6)} />
    <Bx p={[BED_D[0] - 2.35, 0.25, BED_D[2]]} s={[0.1, 0.5, 2.0]} c="#9a6234" /><Bx p={[BED_D[0] + 2.35, 0.25, BED_D[2]]} s={[0.1, 0.5, 2.0]} c="#9a6234" />
    {[-2.0, 1.9].map((x, i) => <Sp key={i} p={[BED_D[0] + x, 0.6, BED_D[2] + 0.4]} r={0.3} s={[1, 0.9, 1]} c="#8ac84a" />)}
    {shovelUp && <group position={[BED_D[0] + 0.6, 0, BED_D[2] + 0.2]}><Cy p={[0, 1.2, 0]} r={0.035} h={2.2} c="#7a5a3a" /><Bx p={[0, 0.2, 0]} s={[0.3, 0.42, 0.05]} c="#8a8f98" /></group>}
    <directionalLight position={[dx + 4, 7, 12]} intensity={0.5} />
  </group>);
};

// ================= 7 DAWN: pink sky, snowy hills, bell post, snow-capped mound =================
export const Dawn: React.FC<{f: number}> = ({f}) => {
  const ex = X.dawn, ang = bellAng(f / 30);
  return (<group>
    <Sky p={[ex, 7, -8]} w={70} h={26} stops={[[0, '#6a5ab8'], [0.45, '#d8689a'], [0.8, '#f8a878'], [1, '#ffe0a8']]} />
    <Bx p={[ex, -0.1, 14]} s={[70, 0.2, 60]} c="#e8eefc" />
    {[[-9, -3, 5], [8, -4, 6], [0, -8, 8]].map(([x, z, r], i) => <Sp key={i} p={[ex + x, -r * 0.55, z]} r={r} s={[1.6, 0.8, 1]} c={['#dce4f8', '#e8eefc', '#c8d4f0'][i]} />)}
    {[[-7, 3], [-5, 0], [6, 1], [8.5, 3.5], [-9, 4]].map(([x, z], i) => <Pine key={i} p={[ex + x, 0, z]} s={1.0} snow />)}
    {/* far purple house */}
    <Cabin p={[ex - 6, 0, -2]} w={3} h={2.6} d={2.4} wall="#8a4a9a" roof="#f4ead6" />
    {/* bell post with snow roof + sign */}
    <group position={[POST_E[0], 0, POST_E[2]]}>
      <Cy p={[0, 1.4, 0]} r={0.1} r2={0.14} h={2.8} c="#6b4a2a" /><Cy p={[0.9, 1.0, 0]} r={0.08} h={2.0} c="#6b4a2a" /><Bx p={[0.45, 2.6, 0]} s={[1.6, 0.14, 0.18]} c="#6b4a2a" />
      <Gable p={[0.45, 2.7, 0]} w={1.9} d={0.9} pitch={0.4} c="#8a4a2a" /><Bx p={[0.45, 2.85, 0]} s={[1.9, 0.1, 0.9]} c="#f4f8ff" />
      <group position={[0.45, 2.35, 0]}><BellModel ang={ang} /></group>
      <Bx p={[0.45, 1.4, 0.2]} s={[0.7, 0.4, 0.06]} c="#e8d8b0" m={signTex('RIP', '#e8d8b0')} />
    </group>
    {/* snowy mound + cross board */}
    <Sp p={[MOUND_E[0], 0.05, MOUND_E[2]]} r={1} s={[1.4, 0.3, 0.7]} c="#f4f8ff" />
    <Bx p={[MOUND_E[0] - 1.45, 0.45, MOUND_E[2]]} s={[0.14, 0.9, 0.5]} c="#b9b3a6" />
    <pointLight position={[ex, 3, 8]} intensity={6} distance={14} decay={1.5} color="#ffc8a0" />
  </group>);
};
