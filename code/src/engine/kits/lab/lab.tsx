
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles, drawChalkboard} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {LabBench, Microscope, Skeleton, BottleShelf} from './furniture';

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
  const mats = {
    floor: toon({map: drawTiles()}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    sheet: toon({color: '#fdf9f6'}),
    iron: toon({color: '#2e2a33'}),
    brass: toon({color: '#b8864e'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    chalk: toon({map: drawChalkboard('FORMULAS', ['H2O = WATER', 'Na + Cl = NaCl', 'E = mc2', 'O2 + H2 = H2O'], {w: 1024, h: 512})}),
    sign: plq([['LABORATORY', 2, '#f6e7b4'], ['EST. 1924', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    greenLiq: toon({color: '#39d353'}),
    steam: new THREE.MeshBasicMaterial({color: '#eef6f0', transparent: true, opacity: 0.55, depthWrite: false}),
    flame: new THREE.MeshBasicMaterial({color: new THREE.Color(0.6, 1.4, 2.2), toneMapped: true}),
    bottleGreen: toon({color: '#4d8f5a'}),
    bottleOchre: toon({color: '#b8742a'}),
    bottleBlue: toon({color: '#5b8fb5'}),
    bottleRed: toon({color: '#c8432a'}),
    bottleBrown: toon({color: '#8a4a3a'}),
    bottleWhite: toon({color: '#f2efe6'}),
    bone: toon({color: '#efe8d2'}),
    teal: toon({color: '#2f6f73'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.4, 2.4, 1]} />
    <M m={m.woodD} p={[0, 1.2, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M m={m.woodD} p={[0, -1.2, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M m={m.woodD} p={[-0.75, 0, 0.02]} s={[0.1, 2.4, 0.04]} />
    <M m={m.woodD} p={[0.75, 0, 0.02]} s={[0.1, 2.4, 0.04]} />
    <M m={m.woodD} p={[0, 0, 0.02]} s={[0.06, 2.4, 0.04]} />
    <M m={m.woodD} p={[0, 0, 0.02]} s={[1.4, 0.06, 0.04]} />
  </group>
);

export const Lab: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[10, 7, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 3.4, 0]} s={[10, 7, 1]} r={[PI / 2, 0, 0]} />
    <M m={m.woodD} p={[-2.5, 3.34, 0]} s={[0.12, 0.12, 7]} />
    <M m={m.woodD} p={[2.5, 3.34, 0]} s={[0.12, 0.12, 7]} />
    <M m={m.wall} p={[0, 1.7, -3.5]} s={[10, 3.4, 0.1]} />
    <M m={m.wall} p={[-5, 1.7, 0]} s={[0.1, 3.4, 7]} />
    <M m={m.wall} p={[5, 1.7, 0]} s={[0.1, 3.4, 7]} />
    <M m={m.wall} p={[-3.1, 1.7, 3.5]} s={[3.8, 3.4, 0.1]} />
    <M m={m.wall} p={[3.1, 1.7, 3.5]} s={[3.8, 3.4, 0.1]} />
    <M m={m.wall} p={[0, 2.9, 3.5]} s={[2.4, 1.0, 0.1]} />
    <group position={[-4.94, 0, -1.8]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[-4.94, 0, 1.8]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[4.94, 0, -1.8]}>
      <Win m={m} rx={-PI / 2} />
    </group>
    <group position={[4.94, 0, 1.8]}>
      <Win m={m} rx={-PI / 2} />
    </group>
    <M g={plane} m={m.chalk} p={[2.2, 1.8, -3.44]} s={[3.2, 1.6, 1]} />
    <M m={m.woodD} p={[2.2, 2.62, -3.43]} s={[3.3, 0.08, 0.04]} />
    <M m={m.woodD} p={[2.2, 0.98, -3.43]} s={[3.3, 0.08, 0.04]} />
    <M m={m.woodD} p={[0.56, 1.8, -3.43]} s={[0.08, 1.7, 0.04]} />
    <M m={m.woodD} p={[3.84, 1.8, -3.43]} s={[0.08, 1.7, 0.04]} />
    <M m={m.woodD} p={[2.2, 0.94, -3.38]} s={[3.2, 0.04, 0.12]} />
    <M g={circ} m={m.clock} p={[-2.2, 2.7, -3.44]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M m={m.sign} p={[0, 2.9, 3.42]} s={[2.4, 0.9, 0.05]} sh={false} rc={false} />
    <M m={m.lamp} p={[-2.5, 3.3, 0]} s={[0.9, 0.06, 0.3]} sh={false} />
    <M m={m.lamp} p={[2.5, 3.3, 0]} s={[0.9, 0.06, 0.3]} sh={false} />
    <M m={m.iron} p={[-2.5, 3.34, 0]} s={[1.0, 0.04, 0.4]} sh={false} />
    <M m={m.iron} p={[2.5, 3.34, 0]} s={[1.0, 0.04, 0.4]} sh={false} />
    <LabBench m={m} p={[-2.2, 0, -1.2]} ry={0} story />
    <LabBench m={m} p={[2.2, 0, -1.2]} ry={0} />
    <Microscope m={m} p={[0.6, 0, 1.6]} />
    <Skeleton m={m} p={[-4.3, 0, 2.4]} ry={0.4} />
    <BottleShelf m={m} p={[-4.9, 0, -2.6]} ry={PI / 2} />
    <BottleShelf m={m} p={[4.9, 0, -2.6]} ry={-PI / 2} />
  </group>
);
