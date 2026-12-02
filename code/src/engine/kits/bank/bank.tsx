import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles, drawTin} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {TellerCounter, VaultDoor, ManagerDesk, QueueRope} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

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
  const tiles = drawTiles(); tiles.repeat.set(3.5, 2);
  const tin = drawTin(); tin.repeat.set(7, 4);
  const mats = {
    floor: toon({map: tiles}),
    wall: toon({map: drawWallpaper(2)}),
    ceiling: toon({map: tin}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    stone: toon({color: '#d8cdb4'}),
    marble: toon({color: '#e8e0d0'}),
    brass: toon({color: '#b8864e'}),
    gold: toon({color: '#d9a83a'}),
    steel: toon({color: '#8a8f98'}),
    iron: toon({color: '#2e2a33'}),
    green: toon({color: '#2e5a4a'}),
    red: toon({color: '#c8432a'}),
    sheet: toon({color: '#fdf9f6'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['BANK', 2, '#f6e7b4'], ['EST. 1937', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0.02]} s={[1.2, 1.8, 1]} />
    <M g={box} m={m.woodD} p={[0, 0.9, 0.02]} s={[1.2, 0.1, 0.04]} />
    <M g={box} m={m.woodD} p={[0, -0.9, 0.02]} s={[1.2, 0.1, 0.04]} />
    <M g={box} m={m.woodD} p={[-0.6, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M g={box} m={m.woodD} p={[0.6, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
  </group>
);

const Chandelier: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <Tb a={[0, 4.0, 0]} b={[0, 3.3, 0]} r={0.025} m={m.brass} />
    <M g={cyl} m={m.brass} p={[0, 3.3, 0]} s={[0.28, 0.04, 0.28]} />
    <M g={sph} m={m.lamp} p={[-0.22, 3.25, 0]} s={[0.07, 0.07, 0.07]} />
    <M g={sph} m={m.lamp} p={[0.22, 3.25, 0]} s={[0.07, 0.07, 0.07]} />
    <M g={sph} m={m.lamp} p={[0, 3.25, -0.22]} s={[0.07, 0.07, 0.07]} />
    <M g={sph} m={m.lamp} p={[0, 3.25, 0.22]} s={[0.07, 0.07, 0.07]} />
    <M g={sph} m={m.lamp} p={[0, 3.2, 0]} s={[0.09, 0.09, 0.09]} />
  </group>
);

export const Bank: React.FC<{m: Mats}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[14, 8, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 2, -4]} s={[14, 4, 0.1]} />
    <M g={box} m={m.wall} p={[-4.1, 2, 4]} s={[5.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[4.1, 2, 4]} s={[5.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[0, 3.4, 4]} s={[2.4, 1.2, 0.1]} />
    <M g={box} m={m.wall} p={[7, 2, 0]} s={[0.1, 4, 8]} />
    <M g={box} m={m.wall} p={[-7, 2, 0]} s={[0.1, 4, 8]} />
    <M g={plane} m={m.ceiling} p={[0, 4, 0]} s={[14, 8, 1]} r={[PI / 2, 0, 0]} sh={false} rc={false} />
    <M g={box} m={m.woodD} p={[0, 3.9, -2]} s={[14, 0.2, 0.26]} sh={false} />
    <M g={box} m={m.woodD} p={[0, 3.9, 0]} s={[14, 0.2, 0.26]} sh={false} />
    <M g={box} m={m.woodD} p={[0, 3.9, 2]} s={[14, 0.2, 0.26]} sh={false} />
    <M g={cyl} m={m.marble} p={[3.5, 2, -1.5]} s={[0.28, 4, 0.28]} />
    <M g={cyl} m={m.marble} p={[3.5, 2, 1.5]} s={[0.28, 4, 0.28]} />
    <M g={cyl} m={m.marble} p={[-3.5, 2, -1.5]} s={[0.28, 4, 0.28]} />
    <M g={cyl} m={m.marble} p={[-3.5, 2, 1.5]} s={[0.28, 4, 0.28]} />
    <M g={box} m={m.brass} p={[3.5, 0.15, -1.5]} s={[0.7, 0.3, 0.7]} />
    <M g={box} m={m.brass} p={[3.5, 0.15, 1.5]} s={[0.7, 0.3, 0.7]} />
    <M g={box} m={m.brass} p={[-3.5, 0.15, -1.5]} s={[0.7, 0.3, 0.7]} />
    <M g={box} m={m.brass} p={[-3.5, 0.15, 1.5]} s={[0.7, 0.3, 0.7]} />
    <M g={box} m={m.brass} p={[3.5, 3.85, -1.5]} s={[0.7, 0.3, 0.7]} />
    <M g={box} m={m.brass} p={[3.5, 3.85, 1.5]} s={[0.7, 0.3, 0.7]} />
    <M g={box} m={m.brass} p={[-3.5, 3.85, -1.5]} s={[0.7, 0.3, 0.7]} />
    <M g={box} m={m.brass} p={[-3.5, 3.85, 1.5]} s={[0.7, 0.3, 0.7]} />
    <group position={[6.94, 0, -1]}><Win m={m} rx={-PI / 2} /></group>
    <group position={[6.94, 0, 2]}><Win m={m} rx={-PI / 2} /></group>
    <group position={[-6.94, 0, -1]}><Win m={m} rx={PI / 2} /></group>
    <group position={[-6.94, 0, 2]}><Win m={m} rx={PI / 2} /></group>
    <M g={circ} m={m.clock} p={[0, 3.2, -3.94]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M g={box} m={m.sign} p={[0, 3.1, 3.9]} s={[2.6, 0.9, 0.05]} sh={false} rc={false} />
    <Chandelier m={m} p={[0, 0, 0]} />
    <Chandelier m={m} p={[-4.5, 0, 0]} />
    <Chandelier m={m} p={[4.5, 0, 0]} />
    <TellerCounter m={m} p={[0, 0, -2.2]} />
    <VaultDoor m={m} p={[5.2, 0, -3.8]} />
    <ManagerDesk m={m} p={[-5.3, 0, -3.0]} ry={PI / 2} />
    <QueueRope m={m} p={[-2.2, 0, -0.9]} />
    <QueueRope m={m} p={[2.2, 0, -0.9]} />
  </group>
);
