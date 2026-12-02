import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Hospital, type Mats} from '../../engine/kits/hospital/ward';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null; sfx: string | null} = {voice: 'henry-molaison/voice.wav', bed: null, sfx: 'sfx/henry-molaison.wav'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => (<>
  <Hospital m={d} f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
