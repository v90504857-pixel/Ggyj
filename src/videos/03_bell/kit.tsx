// Tiny set-building kit for "The Bell": toon boxes/cylinders/cones + painted canvas textures (flat, warm, ink-dark edges come from the engine ink pass).
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
const MC = new Map<string, THREE.Material>();
export const mat = (c: string, map?: THREE.Texture, o: any = {}) => {
  const k = c + (map ? map.uuid : '') + JSON.stringify(o); let m = MC.get(k);
  if (!m) { const col = new THREE.Color(c); const hsl = {h: 0, s: 0, l: 0}; col.getHSL(hsl); col.setHSL(hsl.h, hsl.s * 0.8, hsl.l * (map ? 0.92 : 0.86));   // calmer than raw: the grade lifts saturation
    m = lookToon({color: col, ...(map ? {map} : {}), ...o}); MC.set(k, m); } return m;
};
export const glow = (c: string) => { const k = 'g' + c; let m = MC.get(k); if (!m) { m = new THREE.MeshBasicMaterial({color: c, toneMapped: false}); MC.set(k, m); } return m; };
type V3 = [number, number, number];
type P = {p?: V3; s: V3; c?: string; m?: THREE.Texture; ry?: number; rz?: number; rx?: number; g?: boolean; shadow?: boolean};
const sh = (P: P) => ({castShadow: P.shadow !== false, receiveShadow: true});
export const Bx: React.FC<P> = (P) => <mesh position={P.p ?? [0, 0, 0]} rotation={[P.rx ?? 0, P.ry ?? 0, P.rz ?? 0]} {...sh(P)}><boxGeometry args={P.s} /><primitive object={P.g ? glow(P.c ?? '#fff') : mat(P.c ?? '#fff', P.m)} attach="material" /></mesh>;
export const Cy: React.FC<P & {r: number; r2?: number; h: number; seg?: number}> = (P) => <mesh position={P.p ?? [0, 0, 0]} rotation={[P.rx ?? 0, P.ry ?? 0, P.rz ?? 0]} {...sh(P)}><cylinderGeometry args={[P.r2 ?? P.r, P.r, P.h, P.seg ?? 14]} /><primitive object={P.g ? glow(P.c ?? '#fff') : mat(P.c ?? '#fff', P.m)} attach="material" /></mesh>;
export const Sp: React.FC<P & {r: number}> = (P) => <mesh position={P.p ?? [0, 0, 0]} scale={P.s} {...sh(P)}><sphereGeometry args={[P.r, 18, 12]} /><primitive object={P.g ? glow(P.c ?? '#fff') : mat(P.c ?? '#fff', P.m)} attach="material" /></mesh>;
export const Cone: React.FC<P & {r: number; h: number}> = (P) => <mesh position={P.p ?? [0, 0, 0]} {...sh(P)}><coneGeometry args={[P.r, P.h, 10]} /><primitive object={mat(P.c ?? '#fff')} attach="material" /></mesh>;
export const Pl: React.FC<P & {w: number; h: number}> = (P) => <mesh position={P.p ?? [0, 0, 0]} rotation={[P.rx ?? 0, P.ry ?? 0, P.rz ?? 0]}><planeGeometry args={[P.w, P.h]} /><primitive object={P.g ? glow(P.c ?? '#fff') : mat(P.c ?? '#fff', P.m)} attach="material" /></mesh>;
/** gable roof: two tilted slabs, ridge at the centre, width w (x), depth d (z), pitch rad */
export const Gable: React.FC<{p: V3; w: number; d: number; pitch?: number; c: string; m?: THREE.Texture; th?: number}> = ({p, w, d, pitch = 0.62, c, m, th = 0.16}) => {
  const hw = w / 2, L = hw / Math.cos(pitch);
  return (<group position={p}>
    <Bx p={[-hw / 2, Math.tan(pitch) * hw / 2, 0]} s={[L, th, d]} rz={pitch} c={c} m={m} />
    <Bx p={[hw / 2, Math.tan(pitch) * hw / 2, 0]} s={[L, th, d]} rz={-pitch} c={c} m={m} />
  </group>);
};
// ---------- painted textures ----------
const TC = new Map<string, THREE.CanvasTexture>();
const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const make = (key: string, w: number, h: number, fn: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep: [number, number] = [1, 1]) => {
  let t = TC.get(key); if (t) return t;
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')!, w, h);
  t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; TC.set(key, t); return t;
};
const INK = '#241726';
export const soilTex = () => make('soil', 512, 512, (g, w, h) => {
  const r = rnd(7); g.fillStyle = '#93602f'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#82522a'; for (let i = 0; i < 60; i++) g.fillRect(r() * w, r() * h, 20 + r() * 60, 3 + r() * 5);
  for (let i = 0; i < 70; i++) { g.fillStyle = ['#d8b890', '#6f4220', '#e8d0a8', '#b8845a'][Math.floor(r() * 4)]; g.beginPath(); g.ellipse(r() * w, r() * h, 5 + r() * 12, 4 + r() * 8, r() * 3, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(36,23,38,.55)'; g.stroke(); }
  g.strokeStyle = '#d8808a'; g.lineWidth = 7; g.beginPath(); g.moveTo(70, 300); g.bezierCurveTo(110, 270, 130, 330, 170, 300); g.stroke();
});
export const plankTex = (base: string, line = 'rgba(36,23,38,.55)', n = 8) => make('pl' + base + n, 256, 256, (g, w, h) => {
  const r = rnd(11); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(0,0,0,${0.04 + r() * 0.09})`; g.fillRect(i * w / n, 0, w / n, h); g.fillStyle = line; g.fillRect(i * w / n, 0, 4, h); for (let k = 0; k < 2; k++) { g.beginPath(); g.ellipse(i * w / n + w / n / 2, r() * h, 5, 9, 0, 0, 7); g.strokeStyle = 'rgba(36,23,38,.35)'; g.lineWidth = 2; g.stroke(); } }
});
export const clapTex = (base: string, n = 12) => make('cl' + base + n, 128, 256, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(0, i * h / n + h / n * 0.62, w, h / n * 0.38); g.fillStyle = 'rgba(36,23,38,.6)'; g.fillRect(0, i * h / n, w, 3); }
});
export const paperTex = (base: string, acc: string) => make('pa' + base + acc, 256, 256, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 8; i += 2) g.fillRect(i * w / 8, 0, w / 8, h);
  g.fillStyle = acc; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 64 + 32 + (y % 2) * 32, cy = y * 64 + 32; g.beginPath(); g.moveTo(cx, cy - 14); g.lineTo(cx + 9, cy); g.lineTo(cx, cy + 14); g.lineTo(cx - 9, cy); g.closePath(); g.fill(); }
});
export const quiltTex = () => make('quilt', 256, 256, (g, w, h) => {
  const cols = ['#e8483a', '#f2b234', '#3f9a8c', '#2a5f9a', '#8a3a5a', '#f2e3c0', '#d0532f', '#5aa05a']; const r = rnd(5);
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x * w / 6, y * h / 6, w / 6, h / 6); g.strokeStyle = 'rgba(36,23,38,.5)'; g.lineWidth = 3; g.strokeRect(x * w / 6, y * h / 6, w / 6, h / 6); }
});
export const rugTex = () => make('rug', 256, 256, (g, w, h) => {
  const cols = ['#e8483a', '#f2b234', '#3f9a8c', '#2a5f9a', '#f2e3c0', '#8a3a5a', '#f2992a']; g.fillStyle = INK; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) { g.fillStyle = cols[i]; g.beginPath(); g.arc(w / 2, h / 2, 125 - i * 17, 0, 7); g.fill(); g.strokeStyle = 'rgba(36,23,38,.5)'; g.lineWidth = 3; g.stroke(); }
});
export const skyTex = (stops: [number, string][], stars = 0) => make('sky' + stops.join() + stars, 64, 512, (g, w, h) => {
  const v = g.createLinearGradient(0, 0, 0, h); for (const [o, c] of stops) v.addColorStop(o, c); g.fillStyle = v; g.fillRect(0, 0, w, h);
  const r = rnd(3); for (let i = 0; i < stars; i++) { g.fillStyle = `rgba(255,255,255,${0.5 + r() * 0.5})`; g.fillRect(r() * w, r() * h * 0.6, 2, 2); }
});
export const ropeTex = () => make('rope', 32, 64, (g, w, h) => {
  g.fillStyle = '#f6f0e4'; g.fillRect(0, 0, w, h); g.fillStyle = '#d83a3a'; for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(0, i * 16); g.lineTo(w, i * 16 + 10); g.lineTo(w, i * 16 + 22); g.lineTo(0, i * 16 + 12); g.fill(); }
}, [1, 40]);
export const signTex = (txt: string, bg = '#e8d8b0') => make('sg' + txt + bg, 256, 128, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#b2391f'; g.font = '900 54px Arial Black, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 4);
});
export const grassTex = (a: string, b: string) => make('gr' + a + b, 256, 256, (g, w, h) => {
  const r = rnd(9); g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let i = 0; i < 160; i++) { g.beginPath(); g.moveTo(r() * w, r() * h); g.lineTo(r() * w + 6, r() * h - 14); g.lineTo(r() * w + 12, r() * h); g.fill(); }
});
