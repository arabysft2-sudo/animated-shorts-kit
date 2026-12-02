import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Counter, Stove, DiningTable, Fridge, Sink} from './furniture';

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
  const tiles = drawTiles(); tiles.repeat.set(9, 6);
  const mats = {
    floor: toon({map: tiles}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    red: toon({color: '#c8432a'}),
    teal: toon({color: '#2f6f73'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    steel: toon({color: '#b8b0a0'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['KITCHEN', 2, '#f6e7b4'], ['HOME SWEET HOME', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    pot: toon({color: '#8a3a2a'}),
    steam: new THREE.MeshBasicMaterial({color: '#f6ead0', transparent: true, opacity: 0.7, depthWrite: false}),
    rug: toon({color: '#b2391f'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.2, 1.8, 1]} sh={false} rc={false} />
    <M g={box} m={m.woodD} p={[-0.62, 0, 0]} s={[0.04, 1.8, 0.04]} />
    <M g={box} m={m.woodD} p={[0.62, 0, 0]} s={[0.04, 1.8, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 0.9, 0]} s={[1.2, 0.04, 0.04]} />
    <M g={box} m={m.woodD} p={[0, -0.9, 0]} s={[1.2, 0.04, 0.04]} />
    <M m={m.teal} p={[-0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
    <M m={m.teal} p={[0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
  </group>
);

export const Kitchen: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[9, 6, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 1.6, -3]} s={[9, 3.2, 0.1]} />
    <M g={box} m={m.wall} p={[-4.5, 1.6, 0]} s={[0.1, 3.2, 6]} />
    <M g={box} m={m.wall} p={[4.5, 1.6, 0]} s={[0.1, 3.2, 6]} />
    <M g={box} m={m.wall} p={[-2.55, 1.6, 3]} s={[3.9, 3.2, 0.1]} />
    <M g={box} m={m.wall} p={[2.55, 1.6, 3]} s={[3.9, 3.2, 0.1]} />
    <M g={box} m={m.wall} p={[0, 2.7, 3]} s={[1.2, 1.0, 0.1]} />
    <M g={plane} m={m.cream} p={[0, 3.2, 0]} s={[9, 6, 1]} r={[PI / 2, 0, 0]} sh={false} rc={false} />
    <M g={box} m={m.woodD} p={[-2, 3.14, 0]} s={[0.12, 0.12, 6]} />
    <M g={box} m={m.woodD} p={[0, 3.14, 0]} s={[0.12, 0.12, 6]} />
    <M g={box} m={m.woodD} p={[2, 3.14, 0]} s={[0.12, 0.12, 6]} />
    <group position={[-4.44, 0, -0.5]}><Win m={m} rx={PI / 2} /></group>
    <group position={[4.44, 0, -0.5]}><Win m={m} rx={-PI / 2} /></group>
    <M g={circ} m={m.clock} p={[0, 2.6, -2.94]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M g={box} m={m.sign} p={[0, 2.6, 2.94]} s={[2.4, 0.9, 0.05]} sh={false} rc={false} />
    <M g={box} m={m.woodD} p={[0, 1.05, 3.02]} s={[1.1, 2.1, 0.06]} />
    <M g={box} m={m.brass} p={[0.42, 1.05, 2.96]} s={[0.06, 0.06, 0.06]} />
    <M g={box} m={m.rug} p={[1.8, 0.01, 0.8]} s={[2.2, 0.02, 1.4]} sh={false} />
    <Tb a={[4.35, 2.3, -1.5]} b={[4.35, 2.3, 0.5]} m={m.iron} />
    <M g={cyl} m={m.pot} p={[4.35, 2.05, -1.2]} s={[0.14, 0.18, 0.14]} />
    <M g={cyl} m={m.pot} p={[4.35, 2.05, -0.5]} s={[0.14, 0.18, 0.14]} />
    <M g={cyl} m={m.pot} p={[4.35, 2.05, 0.2]} s={[0.14, 0.18, 0.14]} />
    <Tb a={[1.8, 2.85, 0.8]} b={[1.8, 2.45, 0.8]} m={m.iron} sq />
    <M g={box} m={m.lamp} p={[1.8, 2.45, 0.8]} s={[0.09, 0.09, 0.09]} sh={false} rc={false} />
    <Counter m={m} p={[-2.6, 0, -2.6]} />
    <Stove m={m} p={[0, 0, -2.6]} />
    <Sink m={m} p={[2.6, 0, -2.6]} />
    <DiningTable m={m} p={[1.8, 0, 0.8]} />
    <Fridge m={m} p={[4.0, 0, 2.2]} />
  </group>
);
