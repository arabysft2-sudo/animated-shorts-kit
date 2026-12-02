import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {FrontDesk, InterrogationTable, Cell, EvidenceLocker} from './furniture';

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
  const tiles = drawTiles(); tiles.repeat.set(3, 2);
  const mats = {
    floor: toon({map: tiles}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    sheet: toon({color: '#fdf9f6'}),
    navy: toon({color: '#2a3a5e'}),
    grey: toon({color: '#8a8a92'}),
    paper: toon({color: '#f2efe6'}),
    red: toon({color: '#c8432a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    mirror: toon({color: '#7a8a99'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['POLICE', 2, '#f6e7b4'], ['PRECINCT 12', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#2a3a5e', border: '#e9b64a'}),
    poster: plq([['WANTED', 2, '#b2391f'], ['REWARD $500', 1, '#241726']], {w: 512, h: 640, bg: '#f2e3c0', border: '#241726'}),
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
    <M m={m.navy} p={[-0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
    <M m={m.navy} p={[0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
  </group>
);

export const Police: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[11, 7, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 3.6, 0]} s={[11, 7, 1]} r={[PI / 2, 0, 0]} />
    <M m={m.wall} p={[0, 1.8, -3.5]} s={[11, 3.6, 0.1]} />
    <M m={m.wall} p={[5.5, 1.8, 0]} s={[0.1, 3.6, 7]} />
    <M m={m.wall} p={[-5.5, 1.8, 0]} s={[0.1, 3.6, 7]} />
    <M m={m.wall} p={[-3.35, 1.8, 3.5]} s={[4.3, 3.6, 0.1]} />
    <M m={m.wall} p={[3.35, 1.8, 3.5]} s={[4.3, 3.6, 0.1]} />
    <M m={m.cream} p={[0, 3.0, 3.5]} s={[2.4, 1.2, 0.1]} />
    {[-3, -1, 1, 3].map(x => <M m={m.woodD} p={[x, 3.55, 0]} s={[0.12, 0.12, 7]} key={x} />)}
    <group position={[5.44, 0, 0.5]}><Win m={m} rx={-PI / 2} /></group>
    <group position={[5.44, 0, 2]}><Win m={m} rx={-PI / 2} /></group>
    <group position={[-5.44, 0, -2]}><Win m={m} rx={PI / 2} /></group>
    <group position={[-5.44, 0, 0]}><Win m={m} rx={PI / 2} /></group>
    <group position={[-5.44, 0, 2]}><Win m={m} rx={PI / 2} /></group>
    <M m={m.iron} p={[-3.8, 1.7, -3.44]} s={[1.8, 1.1, 0.05]} />
    <M g={plane} m={m.mirror} p={[-3.8, 1.7, -3.41]} s={[1.6, 0.9, 1]} />
    <M g={circ} m={m.clock} p={[0, 2.9, -3.44]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M m={m.sign} p={[0, 2.9, 3.44]} s={[2.4, 0.9, 0.05]} sh={false} rc={false} />
    <M m={m.poster} p={[1.2, 1.9, -3.44]} s={[0.7, 0.9, 0.04]} />
    <M m={m.poster} p={[-5.44, 1.9, 1.5]} s={[0.04, 0.9, 0.7]} />
    <FrontDesk m={m} p={[0, 0, 2.0]} />
    <InterrogationTable m={m} p={[-3.8, 0, -2.3]} />
    <Cell m={m} p={[4.55, 0, -2.15]} />
    <EvidenceLocker m={m} p={[2.6, 0, -3.2]} />
  </group>
);
