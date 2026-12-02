import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles, drawChalk} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {DiningTable, Counter, PendantLamp, MenuBoard, Plant} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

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
  const tiles = drawTiles(); tiles.repeat.set(11, 7);
  const mats = {
    floor: toon({map: tiles}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    cloth: toon({color: '#b2391f'}),
    red: toon({color: '#c8432a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    chalk: toon({map: drawChalk()}),
    sign: plq([['CAFÉ LUMIÈRE', 2, '#f6e7b4'], ['RESTAURANT · CAFÉ', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    plate: toon({color: '#fdf9f6'}),
    green: toon({color: '#4d8f5a'}),
    leaf: toon({color: '#3a7a44'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number; w?: number; h?: number}> = ({m, rx, w = 1.4, h = 1.8}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[w, h, 1]} />
    <M m={m.woodD} p={[0, h / 2, 0.02]} s={[w + 0.2, 0.1, 0.04]} />
    <M m={m.woodD} p={[0, -h / 2, 0.02]} s={[w + 0.2, 0.1, 0.04]} />
    <M m={m.woodD} p={[-w / 2, 0, 0.02]} s={[0.1, h, 0.04]} />
    <M m={m.woodD} p={[w / 2, 0, 0.02]} s={[0.1, h, 0.04]} />
    <M m={m.woodD} p={[0, 0, 0.02]} s={[0.06, h, 0.04]} />
    <M m={m.woodD} p={[0, 0, 0.02]} s={[w, 0.06, 0.04]} />
    <M m={m.cloth} p={[-w / 2 - 0.12, 0, 0.03]} s={[0.24, h, 0.05]} />
    <M m={m.cloth} p={[w / 2 + 0.12, 0, 0.03]} s={[0.24, h, 0.05]} />
  </group>
);

export const Restaurant: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[11, 7, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 3.6, 0]} s={[11, 7, 1]} r={[PI / 2, 0, 0]} />
    {[-3.5, 0, 3.5].map(x => <M m={m.woodD} p={[x, 3.55, 0]} s={[0.12, 0.12, 7]} key={x} />)}
    <M m={m.wall} p={[-2.15, 1.8, -3.5]} s={[6.7, 3.6, 0.1]} />
    <M m={m.wall} p={[4.35, 1.8, -3.5]} s={[2.3, 3.6, 0.1]} />
    <M m={m.wall} p={[2.2, 0.525, -3.5]} s={[2.0, 1.05, 0.1]} />
    <M m={m.wall} p={[2.2, 2.825, -3.5]} s={[2.0, 1.55, 0.1]} />
    <M m={m.woodD} p={[2.2, 2.08, -3.44]} s={[2.2, 0.08, 0.06]} />
    <M m={m.woodD} p={[2.2, 1.02, -3.44]} s={[2.2, 0.08, 0.06]} />
    <M m={m.woodD} p={[1.17, 1.55, -3.44]} s={[0.08, 1.1, 0.06]} />
    <M m={m.woodD} p={[3.23, 1.55, -3.44]} s={[0.08, 1.1, 0.06]} />
    <M m={m.wood} p={[2.2, 1.0, -3.2]} s={[2.2, 0.06, 0.5]} />
    <M g={cyl} m={m.plate} p={[1.8, 1.04, -3.2]} s={[0.14, 0.02, 0.14]} />
    <M g={cyl} m={m.plate} p={[2.6, 1.04, -3.2]} s={[0.14, 0.02, 0.14]} />
    <M m={m.wall} p={[5.5, 1.8, 0]} s={[0.1, 3.6, 7]} />
    <M m={m.wall} p={[-5.5, 1.8, 0]} s={[0.1, 3.6, 7]} />
    <M m={m.wall} p={[-3.9, 1.8, 3.5]} s={[3.2, 3.6, 0.1]} />
    <M m={m.wall} p={[3.9, 1.8, 3.5]} s={[3.2, 3.6, 0.1]} />
    <M m={m.wall} p={[0, 3.0, 3.5]} s={[2.4, 1.2, 0.1]} />
    <group position={[-5.44, 0, 0.5]}><Win m={m} rx={PI / 2} w={2.6} h={2.0} /></group>
    <group position={[5.44, 0, -0.5]}><Win m={m} rx={-PI / 2} w={1.6} h={1.8} /></group>
    <M g={circ} m={m.clock} p={[0, 2.9, -3.44]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M m={m.sign} p={[0, 2.9, 3.42]} s={[2.4, 0.9, 0.05]} sh={false} rc={false} />
    <PendantLamp m={m} p={[-2.2, 2.95, -0.5]} />
    <PendantLamp m={m} p={[-0.8, 2.95, -0.5]} />
    <PendantLamp m={m} p={[4.3, 2.95, -0.3]} />
    <PendantLamp m={m} p={[4.3, 2.95, 1.3]} />
    <DiningTable m={m} p={[-1.5, 0, -0.5]} story />
    <DiningTable m={m} p={[2.8, 0, -1.8]} ry={0.3} />
    <DiningTable m={m} p={[2.8, 0, 1.5]} ry={-0.2} />
    <DiningTable m={m} p={[-3.8, 0, 1.8]} ry={0.5} />
    <Counter m={m} p={[5.05, 0, 0.5]} />
    <MenuBoard m={m} p={[-3.2, 0, -3.44]} />
    <Plant m={m} p={[-5.0, 0, 3.0]} />
    <Plant m={m} p={[5.0, 0, 3.0]} />
  </group>
);
