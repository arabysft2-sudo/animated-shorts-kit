import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawDisplay} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Bed, Nightstand, Sofa, CoffeeTable, Bookshelf, TvStand, SideTable} from './furniture';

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
    floor: wd('#a86f3e', {planks: 4, seed: 1}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    sheet: toon({color: '#fdf9f6'}),
    blanket: toon({color: '#2f6f73'}),
    red: toon({color: '#c8432a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    curtain: toon({color: '#b2391f', side: THREE.DoubleSide}),
    shade: toon({color: '#e8c890', side: THREE.DoubleSide}),
    rug: toon({color: '#a8442f'}),
    rugIn: toon({color: '#e8c890'}),
    sofa: toon({color: '#4a6b8a'}),
    cushion: toon({color: '#e8c890'}),
    bookR: toon({color: '#b2391f'}),
    bookB: toon({color: '#2a5f9a'}),
    bookG: toon({color: '#4d8f5a'}),
    bookO: toon({color: '#d9a04a'}),
    screen: new THREE.MeshBasicMaterial({map: drawDisplay(), color: new THREE.Color(0.9, 0.9, 0.95)}),
    phone: toon({color: '#1f1a26'}),
    pic1: plq([['HOME', 2, '#f6e7b4']], {w: 512, h: 384, bg: '#2f6f73', border: '#f2e3c0'}),
    pic2: plq([['FAMILY', 2, '#f6e7b4']], {w: 512, h: 384, bg: '#b2391f', border: '#f6e7b4'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.2, 1.8, 1]} />
    <M g={box} m={m.woodD} p={[0, 0.9, 0.02]} s={[1.22, 0.1, 0.02]} />
    <M g={box} m={m.woodD} p={[0, -0.9, 0.02]} s={[1.22, 0.1, 0.02]} />
    <M g={box} m={m.woodD} p={[-0.61, 0, 0.02]} s={[0.1, 1.82, 0.02]} />
    <M g={box} m={m.woodD} p={[0.61, 0, 0.02]} s={[0.1, 1.82, 0.02]} />
    <M g={plane} m={m.curtain} p={[-0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
    <M g={plane} m={m.curtain} p={[0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
  </group>
);

export const Bedroom: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[10, 6, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 1.6, -3]} s={[10, 3.2, 0.1]} />
    <M g={box} m={m.wall} p={[-2.85, 1.6, 3]} s={[4.3, 3.2, 0.1]} />
    <M g={box} m={m.wall} p={[2.85, 1.6, 3]} s={[4.3, 3.2, 0.1]} />
    <M g={box} m={m.wall} p={[0, 2.7, 3]} s={[1.4, 1.0, 0.1]} />
    <M g={box} m={m.woodD} p={[0, 1.1, 2.96]} s={[1.15, 2.2, 0.06]} />
    <M g={box} m={m.brass} p={[0.42, 1.05, 2.92]} s={[0.06, 0.06, 0.06]} />
    <M g={box} m={m.wall} p={[5, 1.6, 0]} s={[0.1, 3.2, 6]} />
    <M g={box} m={m.wall} p={[-5, 1.6, 0]} s={[0.1, 3.2, 6]} />
    <M g={plane} m={m.cream} p={[0, 3.2, 0]} s={[10, 6, 1]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.woodD} p={[-2.5, 3.15, 0]} s={[0.12, 0.12, 6]} />
    <M g={box} m={m.woodD} p={[0, 3.15, 0]} s={[0.12, 0.12, 6]} />
    <M g={box} m={m.woodD} p={[2.5, 3.15, 0]} s={[0.12, 0.12, 6]} />
    <group position={[-4.94, 0, 0.8]}><Win m={m} rx={PI / 2} /></group>
    <group position={[4.94, 0, -0.5]}><Win m={m} rx={-PI / 2} /></group>
    <M g={plane} m={m.rug} p={[-3.4, 0.01, -0.6]} s={[3.0, 3.4, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.rugIn} p={[-3.4, 0.015, -0.6]} s={[2.6, 3.0, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.rug} p={[3.3, 0.01, -1.0]} s={[2.8, 2.2, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.rugIn} p={[3.3, 0.015, -1.0]} s={[2.4, 1.8, 1]} r={[-PI / 2, 0, 0]} />
    <M g={circ} m={m.clock} p={[0, 2.7, -2.94]} s={[0.28, 0.28, 1]} sh={false} rc={false} />
    <M g={plane} m={m.pic1} p={[-1.4, 2.1, -2.94]} s={[1.0, 0.7, 0.05]} sh={false} rc={false} />
    <M g={plane} m={m.pic2} p={[1.8, 2.2, -2.94]} s={[0.9, 0.65, 0.05]} sh={false} rc={false} />
    <Bed m={m} p={[-3.5, 0, -1.88]} ry={0} />
    <Nightstand m={m} p={[-2.3, 0, -2.55]} />
    <Sofa m={m} p={[3.3, 0, -2.35]} ry={0} />
    <CoffeeTable m={m} p={[3.3, 0, -1.0]} />
    <TvStand m={m} p={[3.3, 0, 0.35]} ry={PI} />
    <Bookshelf m={m} p={[4.62, 0, 1.6]} ry={-PI / 2} />
    <SideTable m={m} p={[1.85, 0, -2.55]} />
  </group>
);
