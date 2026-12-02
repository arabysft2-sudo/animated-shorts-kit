import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSky, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {AncientTree, FallenLog, Mushroom, Bush} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 12), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    ground: toon({color: '#5d7038'}),
    dirt: toon({color: '#8a6b45'}),
    stream: new THREE.MeshBasicMaterial({color: new THREE.Color(0.55, 0.85, 0.95), toneMapped: true}),
    mist: new THREE.MeshBasicMaterial({map: drawSky('#cfe8c0', '#7ba05b')}),
    trunk: wd('#6e4a2a', {planks: 2, seed: 3}),
    barkD: wd('#4a2f1c', {planks: 2, seed: 5}),
    leaf: toon({color: '#3d6b35'}),
    leafB: toon({color: '#4d8f5a'}),
    leafC: toon({color: '#2e5230'}),
    stone: toon({color: '#9a938a'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    red: toon({color: '#c8432a'}),
    iron: toon({color: '#2e2a33'}),
    glow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.7, 0.6), toneMapped: true}),
    sign: toon({map: drawPlaque([['FOREST', 2, '#f6e7b4']], {w: 1024, h: 256, bg: '#27493f', border: '#e9b64a'}), emissive: '#3a2410'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const PINES: [number, number, number][] = [
  [-7.2, -4.8, 0.9], [-5.8, -5.2, 1.0], [-1.5, -5.3, 1.1], [2.5, -5.2, 1.2], [6.0, -5.0, 1.3],
  [7.4, -3.0, 1.1], [-7.4, 0.5, 1.0], [7.5, 4.5, 1.2], [-6.8, 4.8, 1.3], [5.5, 5.2, 1.1]
];
const FLIES: V3[] = [
  [-3.5, 1.2, -2.0], [-1.0, 0.9, 1.0], [3.0, 1.4, -1.0], [0.5, 1.1, 3.5],
  [-5.0, 1.5, 0.5], [5.0, 1.0, -3.5], [2.0, 1.6, 4.5], [-2.5, 1.3, -4.5]
];

const Pine: React.FC<{m: Mats; p: V3; h?: number}> = ({m, p, h = 1}) => (
  <group position={p} scale={[h, h, h]}>
    <M g={cyl} m={m.trunk} p={[0, 1.0, 0]} s={[0.18, 2.0, 0.18]} />
    <M g={cone} m={m.leaf} p={[0, 2.6, 0]} s={[1.1, 2.2, 1.1]} />
    <M g={cone} m={m.leafB} p={[0, 3.6, 0]} s={[0.85, 1.8, 0.85]} />
    <M g={cone} m={m.leafC} p={[0, 4.5, 0]} s={[0.55, 1.4, 0.55]} />
  </group>
);

export const Forest: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.ground} p={[0, 0, 0]} s={[16, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.mist} p={[0, 3.4, -6.2]} s={[20, 8, 1]} sh={false} rc={false} />
    <M g={plane} m={m.dirt} p={[-2, 0.01, 4.3]} s={[1.6, 3.4, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.dirt} p={[-2, 0.01, 0.9]} s={[1.6, 3.4, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.dirt} p={[-2, 0.01, -2.5]} s={[1.6, 3.4, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.stream} p={[0, 0.02, 2.0]} s={[16, 1.2, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.stone} p={[-5.5, 0.03, 2.0]} s={[0.7, 0.06, 0.5]} />
    <M g={box} m={m.stone} p={[-3.0, 0.03, 2.0]} s={[0.7, 0.06, 0.5]} />
    <M g={box} m={m.stone} p={[4.5, 0.03, 2.0]} s={[0.7, 0.06, 0.5]} />
    <M g={box} m={m.stone} p={[6.5, 0.03, 2.0]} s={[0.7, 0.06, 0.5]} />
    {PINES.map(([x, z, h], i) => <Pine key={i} m={m} p={[x, 0, z]} h={h} />)}
    {FLIES.map((p, i) => <M key={i} g={sph} m={m.glow} p={p} s={[0.03, 0.03, 0.03]} sh={false} />)}
    <Tb a={[6.5, 0, 4.5]} b={[6.5, 2.2, 4.5]} r={0.03} m={m.iron} />
    <M m={m.sign} p={[6.5, 2.5, 4.5]} s={[1.6, 0.4, 0.05]} />
    <AncientTree m={m} p={[-4.5, 0, -3.5]} />
    <FallenLog m={m} p={[1.5, 0, 2.0]} ry={0} />
    <Mushroom m={m} p={[-3.3, 0, -2.6]} />
    <Mushroom m={m} p={[-5.6, 0, -2.4]} />
    <Mushroom m={m} p={[3.2, 0, 0.2]} />
    <Bush m={m} p={[-6.5, 0, 1.5]} />
    <Bush m={m} p={[6.8, 0, 0.8]} />
    <Bush m={m} p={[0.5, 0, -4.8]} />
    <Bush m={m} p={[-0.5, 0, 5.2]} />
  </group>
);
