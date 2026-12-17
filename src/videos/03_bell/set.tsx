// SET - "The Bell": only the active scene of seven custom sets is drawn (see scenes.tsx).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
import {Ground, Attic, Village, Porch, Parlour, Garden, Dawn} from './scenes';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'bell/voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st}) => (<>
  {st.scene === 'ground' && <Ground f={f} />}
  {st.scene === 'attic' && <Attic f={f} />}
  {st.scene === 'village' && <Village f={f} />}
  {st.scene === 'porch' && <Porch f={f} />}
  {st.scene === 'parlour' && <Parlour f={f} rock={st.rock} />}
  {st.scene === 'garden' && <Garden f={f} shovelUp={st.shovelUp} />}
  {st.scene === 'dawn' && <Dawn f={f} />}
</>);
export const SetAfter: React.FC<P> = () => null;
