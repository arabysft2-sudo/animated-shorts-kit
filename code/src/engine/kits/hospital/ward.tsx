import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawScreenFabric} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Bed, Desk, Cabinet, Basin} from './furniture';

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
    screen: toon({map: drawScreenFabric()}),
    sheet: toon({color: '#fdf9f6'}),
    blanket: toon({color: '#2f6f73'}),
    red: toon({color: '#c8432a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['HÔPITAL NECKER', 2, '#f6e7b4'], ['SALLE DES MALADES', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    bottleGreen: toon({color: '#4d8f5a'}),
    bottleOchre: toon({color: '#b8742a'}),
    bottleBlue: toon({color: '#5b8fb5'}),
    bottleRed: toon({color: '#c8432a'}),
    bottleBrown: toon({color: '#8a4a3a'}),
    bottleWhite: toon({color: '#f2efe6'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.2, 1.8, 1]} />
    <M m={m.woodD} p={[0, 0.9, 0.02]} s={[1.4, 0.1, 0.04]} />
    <M m={m.woodD} p={[0, -0.9, 0.02]} s={[1.4, 0.1, 0.04]} />
    <M m={m.woodD} p={[-0.65, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M m={m.woodD} p={[0.65, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M m={m.blanket} p={[-0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
    <M m={m.blanket} p={[0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
  </group>
);

// Privacy screen, rebuilt as a real room divider: woven fabric panel in an
// iron frame — two upright posts, top + bottom rails, and splayed feet so it
// stands on the floor instead of floating. The old build was a bare cream
// plane, and the left one was rolled PI/6, so its corners dipped below the
// floor and poked above the rail — it read as a floating white diamond.
const Screen: React.FC<{m: Mats; x: number}> = ({m, x}) => (
  <group position={[x, 0, 0]}>
    <M g={plane} m={m.screen} p={[0, 1.05, 0]} s={[1.9, 1.8, 1]} r={[0, PI / 2, 0]} />
    <Tb a={[0, 0, -0.95]} b={[0, 1.95, -0.95]} m={m.iron} sq />
    <Tb a={[0, 0, 0.95]} b={[0, 1.95, 0.95]} m={m.iron} sq />
    <Tb a={[0, 1.95, -0.95]} b={[0, 1.95, 0.95]} m={m.iron} sq />
    <Tb a={[0, 0.15, -0.95]} b={[0, 0.15, 0.95]} m={m.iron} sq />
    <Tb a={[-0.3, 0.012, -0.95]} b={[0.3, 0.012, -0.95]} m={m.iron} sq />
    <Tb a={[-0.3, 0.012, 0.95]} b={[0.3, 0.012, 0.95]} m={m.iron} sq />
  </group>
);

export const Hospital: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[12, 6, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.wall} p={[0, 1.8, -3]} s={[12, 3.6, 0.1]} />
    <M m={m.wall} p={[6, 1.8, 0]} s={[0.1, 3.6, 6]} />
    <M m={m.wall} p={[-6, 1.8, 0]} s={[0.1, 3.6, 6]} />
    <M m={m.wall} p={[-3.6, 1.8, 3]} s={[4.8, 3.6, 0.1]} />
    <M m={m.wall} p={[3.6, 1.8, 3]} s={[4.8, 3.6, 0.1]} />
    <M m={m.wall} p={[0, 3.0, 3]} s={[2.4, 1.2, 0.1]} />
    <M g={plane} m={m.cream} p={[0, 3.6, 0]} s={[12, 6, 1]} r={[PI / 2, 0, 0]} />
    {[-3, -1, 1, 3].map(x => <M m={m.woodD} p={[x, 3.55, 0]} s={[0.12, 0.12, 6]} key={x} />)}
    {[-2, 0, 2].map(z => (
      <group key={z} position={[5.94, 0, z]}><Win m={m} rx={-PI / 2} /></group>
    ))}
    {[-2, 0, 2].map(z => (
      <group key={'s' + z} position={[-5.94, 0, z]}><Win m={m} rx={PI / 2} /></group>
    ))}
    <Screen m={m} x={3.5} />
    <Screen m={m} x={-3.5} />
    <M g={circ} m={m.clock} p={[0, 2.9, -2.94]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M m={m.sign} p={[0, 2.9, 2.94]} s={[2.4, 0.9, 0.05]} sh={false} rc={false} />
    <Bed m={m} p={[-3.5, 0, -2.0]} ry={0} />
    <Bed m={m} p={[3.5, 0, -2.0]} ry={PI} />
    <Bed m={m} p={[-3.5, 0, 2.0]} ry={PI} />
    <Bed m={m} p={[3.5, 0, 2.0]} ry={0} story />
    <Desk m={m} p={[0, 0, -2.5]} />
    <Cabinet m={m} p={[2.2, 0, -2.9]} />
    <Basin m={m} p={[-5.4, 0, 2.4]} />
  </group>
);
