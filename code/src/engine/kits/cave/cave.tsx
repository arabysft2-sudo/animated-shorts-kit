import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {TreasureChest, Spike, Crystal, Torch, Rock} from './furniture';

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
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const mats = {
    floor: toon({color: '#5a5148'}),
    rock: toon({color: '#6b6258'}),
    rockD: toon({color: '#4e463e'}),
    rockL: toon({color: '#8a8178'}),
    water: new THREE.MeshBasicMaterial({color: new THREE.Color(0.35, 0.65, 0.85), toneMapped: true}),
    dark: toon({color: '#17120f'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    iron: toon({color: '#2e2a33'}),
    gold: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.55, 0.45), toneMapped: true}),
    goldD: toon({color: '#b8821c'}),
    gem: new THREE.MeshBasicMaterial({color: new THREE.Color(0.5, 1.6, 1.5), toneMapped: true}),
    gemB: new THREE.MeshBasicMaterial({color: new THREE.Color(1.3, 0.7, 1.9), toneMapped: true}),
    flame: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.0, 0.25), toneMapped: true}),
    sign: plq([['CAVE', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#2e2620', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const STALS: [number, number, number][] = [[-4, -3, 1.2], [-2, 1, 0.9], [1, -3.5, 1.4], [3, 0.5, 1.0], [5, -3, 0.8], [-5, 2, 1.1], [0, 3, 0.7], [4.5, 3.5, 0.9]];
const STAGS: [number, number, number][] = [[-4.5, -1.5, 0.9], [-2.2, 3.2, 0.7], [2.5, -1, 1.1], [5.5, 1, 0.8], [-3, -3.8, 0.6]];
const RIM: [number, number, number][] = [[2.8, -2.5, 0], [4.8, -2.5, 0], [3.8, -3.4, 1.57], [3.8, -1.6, 1.57], [3.0, -3.2, 0.8]];

export const Cave: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[12, 9, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.rockD} p={[0, 4, 0]} s={[12, 9, 1]} r={[PI / 2, 0, 0]} />
    <M m={m.rock} p={[0, 2, -4.5]} s={[12, 4, 0.2]} />
    <M m={m.rock} p={[-6, 2, 0]} s={[0.2, 4, 9]} />
    <M m={m.rock} p={[6, 2, 0]} s={[0.2, 4, 9]} />
    <M m={m.rock} p={[-3.6, 2, 4.5]} s={[4.8, 4, 0.2]} />
    <M m={m.rock} p={[3.6, 2, 4.5]} s={[4.8, 4, 0.2]} />
    <M m={m.rock} p={[0, 3.1, 4.5]} s={[2.4, 1.8, 0.2]} />
    <M g={plane} m={m.dark} p={[0, 1.1, 5.4]} s={[2.4, 2.2, 1]} r={[0, PI, 0]} />
    <M m={m.dark} p={[-1.3, 1.1, 5.0]} s={[0.2, 2.2, 1.0]} />
    <M m={m.dark} p={[1.3, 1.1, 5.0]} s={[0.2, 2.2, 1.0]} />
    <M g={circ} m={m.water} p={[3.8, 0.02, -2.5]} s={[1.1, 0.8, 1]} r={[-PI / 2, 0, 0]} sh={false} />
    {RIM.map(([x, z, rz], i) => <M m={m.rockL} p={[x, 0.06, z]} s={[0.3, 0.12, 0.25]} r={[0, rz, 0]} key={i} />)}
    <M m={m.sign} p={[0, 2.9, -4.38]} s={[2.0, 0.7, 0.05]} sh={false} rc={false} />
    {STALS.map(([x, z, h], i) => <Spike m={m} p={[x, 4, z]} h={h} down key={i} />)}
    {STAGS.map(([x, z, h], i) => <Spike m={m} p={[x, 0, z]} h={h} key={i} />)}
    <TreasureChest m={m} p={[-1.5, 0, -2.5]} ry={0} />
    <Torch m={m} p={[5.88, 0, -1]} ry={-PI / 2} />
    <Torch m={m} p={[-5.88, 0, 1.5]} ry={PI / 2} />
    <Crystal m={m} p={[3.0, 0, -3.5]} />
    <Crystal m={m} p={[4.6, 0, -1.2]} />
    <Crystal m={m} p={[-4.5, 0, -3.8]} />
    <Rock m={m} p={[-4.8, 0, 0.5]} s={1.2} />
    <Rock m={m} p={[2.0, 0, 3.5]} s={0.8} />
    <Rock m={m} p={[5.2, 0, 3.8]} s={1.0} />
  </group>
);