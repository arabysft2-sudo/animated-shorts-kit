import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Bookshelf, ReadingTable, Ladder, Globe} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24), sph = new THREE.SphereGeometry(1, 10, 8);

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
    floor: wd('#8a5a30', {planks: 4, seed: 1}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#8a5a30', {planks: 4, seed: 1}),
    woodD: wd('#5a2e18', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    red: toon({color: '#8a2a22'}),
    gold: toon({color: '#c9a227'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    stone: toon({color: '#9a8f7a'}),
    dark: toon({color: '#1c1410'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    fire: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.1, 0.35), toneMapped: true}),
    page: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.7, 1.2), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['LIBRARY', 2, '#f6e7b4'], ['READING ROOM', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#2e3a2a', border: '#e9b64a'}),
    bookRed: toon({color: '#8a2a22'}),
    bookGreen: toon({color: '#2e5a3a'}),
    bookBlue: toon({color: '#2a4a6a'}),
    bookGold: toon({color: '#c9a227'}),
    bookBrown: toon({color: '#6a4a2a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 2.0, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.4, 2.4, 1]} />
    <M g={circ} m={m.glass} p={[0, 1.2, 0]} s={[0.7, 0.7, 1]} />
    <M g={box} m={m.woodD} p={[0, 1.2, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M g={box} m={m.woodD} p={[0, -1.2, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M g={box} m={m.woodD} p={[-0.7, 0, 0.02]} s={[0.1, 2.4, 0.04]} />
    <M g={box} m={m.woodD} p={[0.7, 0, 0.02]} s={[0.1, 2.4, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 0, 0.02]} s={[0.06, 2.4, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 0, 0.02]} s={[1.4, 0.06, 0.04]} />
    <M g={box} m={m.red} p={[-0.78, 0, 0.03]} s={[0.2, 2.6, 0.05]} />
    <M g={box} m={m.red} p={[0.78, 0, 0.03]} s={[0.2, 2.6, 0.05]} />
  </group>
);

export const Library: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[12, 8, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 4, 0]} s={[12, 8, 1]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 2, -4]} s={[12, 4, 0.1]} />
    <M g={box} m={m.wall} p={[-6, 2, 0]} s={[0.1, 4, 8]} />
    <M g={box} m={m.wall} p={[6, 2, 0]} s={[0.1, 4, 8]} />
    <M g={box} m={m.wall} p={[-3.6, 2, 4]} s={[4.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[3.6, 2, 4]} s={[4.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[0, 3.2, 4]} s={[2.4, 1.6, 0.1]} />

    {[-4, 0, 4].map(x => (
      <M key={x} g={box} m={m.woodD} p={[x, 3.9, 0]} s={[0.15, 0.2, 8]} />
    ))}

    <group position={[-5.94, 0, -2.8]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[-5.94, 0, 2.8]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[5.94, 0, -2.8]}>
      <Win m={m} rx={-PI / 2} />
    </group>
    <group position={[5.94, 0, 2.8]}>
      <Win m={m} rx={-PI / 2} />
    </group>

    <M g={box} m={m.stone} p={[0, 2.6, -3.92]} s={[2.2, 2.8, 0.16]} />
    <M g={box} m={m.stone} p={[-0.9, 0.75, -3.88]} s={[0.3, 1.5, 0.24]} />
    <M g={box} m={m.stone} p={[0.9, 0.75, -3.88]} s={[0.3, 1.5, 0.24]} />
    <M g={box} m={m.woodD} p={[0, 1.55, -3.86]} s={[2.4, 0.12, 0.3]} />
    <M g={box} m={m.dark} p={[0, 0.6, -3.9]} s={[1.5, 1.2, 0.2]} />
    <M g={sph} m={m.fire} p={[-0.3, 0.35, -3.78]} s={[0.22, 0.3, 0.15]} />
    <M g={sph} m={m.fire} p={[0.25, 0.3, -3.78]} s={[0.18, 0.24, 0.15]} />
    <M g={sph} m={m.fire} p={[0, 0.5, -3.78]} s={[0.15, 0.2, 0.12]} />
    <M g={box} m={m.stone} p={[0, 0.06, -3.5]} s={[2.4, 0.12, 0.8]} />

    <M g={plane} m={m.red} p={[0, 0.01, 0.8]} s={[4.5, 3.2, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.gold} p={[0, 0.015, -0.75]} s={[4.5, 0.01, 0.08]} />
    <M g={box} m={m.gold} p={[0, 0.015, 2.35]} s={[4.5, 0.01, 0.08]} />
    <M g={box} m={m.gold} p={[-2.2, 0.015, 0.8]} s={[0.08, 0.01, 3.2]} />
    <M g={box} m={m.gold} p={[2.2, 0.015, 0.8]} s={[0.08, 0.01, 3.2]} />

    <M g={circ} m={m.clock} p={[0, 2.9, -3.83]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M g={box} m={m.sign} p={[0, 3.2, 3.94]} s={[2.2, 0.8, 0.05]} sh={false} rc={false} />

    <Bookshelf m={m} p={[-5.55, 0, 0]} ry={PI / 2} />
    <Bookshelf m={m} p={[5.55, 0, 0]} ry={-PI / 2} />
    <Bookshelf m={m} p={[-3.4, 0, -3.55]} />
    <Bookshelf m={m} p={[3.4, 0, -3.55]} />
    <ReadingTable m={m} p={[0, 0, 0.8]} />
    <Ladder m={m} p={[-5.37, 0, 0.8]} ry={PI / 2} />
    <Globe m={m} p={[1.9, 0, 1.9]} />
  </>
);
