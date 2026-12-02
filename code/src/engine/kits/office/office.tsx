import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawWhiteboard} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Desk, ConferenceTable, BossDesk, Bookshelf, Plant} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;
const toon = lookToon;

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[2.2, 1.8, 1]} />
    <M m={m.woodD} p={[0, 0.9, 0.02]} s={[2.4, 0.1, 0.04]} />
    <M m={m.woodD} p={[0, -0.9, 0.02]} s={[2.4, 0.1, 0.04]} />
    <M m={m.woodD} p={[-1.15, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M m={m.woodD} p={[1.15, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M m={m.woodD} p={[0, 0, 0.02]} s={[0.08, 1.8, 0.04]} />
    <M m={m.woodD} p={[0, 0, 0.02]} s={[2.2, 0.08, 0.04]} />
    <M m={m.woodD} p={[0, -1.0, 0.1]} s={[2.5, 0.06, 0.2]} />
  </group>
);

const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const mats = {
    floor: wd('#8a6a48', {planks: 5, seed: 8}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    paper: toon({color: '#fdf9f6'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    chalk: toon({map: drawWhiteboard('MEETING', ['Q3 PLAN', 'SALES UP 20%', 'CALL ACME', 'TODO: REPORT'])}),
    screen: toon({color: '#3a6a8a'}),
    leather: toon({color: '#5a2e22'}),
    chairGrey: toon({color: '#4a4a55'}),
    chairBlue: toon({color: '#2f5a8a'}),
    plantGreen: toon({color: '#3f7a4a'}),
    plantPot: toon({color: '#b8542a'}),
    red: toon({color: '#c8432a'}),
    sign: plq([['ACME CORPORATION', 2, '#f6e7b4'], ['EXECUTIVE OFFICES', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#1c2a4a', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Office: React.FC<{m: Mats}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[12, 8, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.wall} p={[0, 1.8, -4]} s={[12, 3.6, 0.1]} />
    <M m={m.wall} p={[6, 1.8, 0]} s={[0.1, 3.6, 8]} />
    <M m={m.wall} p={[-6, 1.8, 0]} s={[0.1, 3.6, 8]} />
    <M m={m.wall} p={[-3.6, 1.8, 4]} s={[4.8, 3.6, 0.1]} />
    <M m={m.wall} p={[3.6, 1.8, 4]} s={[4.8, 3.6, 0.1]} />
    <M m={m.wall} p={[0, 3.0, 4]} s={[2.4, 1.2, 0.1]} />
    <M g={plane} m={m.cream} p={[0, 3.6, 0]} s={[12, 8, 1]} r={[PI / 2, 0, 0]} />
    {[-4.5, -1.5, 1.5, 4.5].map(x => <M m={m.woodD} key={x} p={[x, 3.55, 0]} s={[0.12, 0.12, 8]} />)}
    {[-3.6, 0, 3.6].map(x => <group key={x} position={[x, 0, -3.94]}><Win m={m} rx={0} /></group>)}
    <M m={m.woodD} p={[-0.59, 1.2, 4]} s={[1.16, 2.4, 0.06]} />
    <M m={m.woodD} p={[0.59, 1.2, 4]} s={[1.16, 2.4, 0.06]} />
    <M g={plane} m={m.glass} p={[-0.59, 1.7, 3.96]} s={[0.7, 0.9, 1]} r={[0, PI, 0]} />
    <M g={plane} m={m.glass} p={[0.59, 1.7, 3.96]} s={[0.7, 0.9, 1]} r={[0, PI, 0]} />
    <M m={m.brass} p={[-0.12, 1.05, 3.94]} s={[0.05, 0.3, 0.05]} />
    <M m={m.brass} p={[0.12, 1.05, 3.94]} s={[0.05, 0.3, 0.05]} />
    <M g={plane} m={m.chalk} p={[-5.94, 1.8, 0.8]} s={[1.8, 1.2, 1]} r={[0, PI / 2, 0]} />
    <M m={m.woodD} p={[-5.94, 2.43, 0.8]} s={[0.04, 0.06, 1.9]} />
    <M m={m.woodD} p={[-5.94, 1.17, 0.8]} s={[0.04, 0.06, 1.9]} />
    <M m={m.woodD} p={[-5.94, 1.8, -0.12]} s={[0.04, 1.32, 0.06]} />
    <M m={m.woodD} p={[-5.94, 1.8, 1.72]} s={[0.04, 1.32, 0.06]} />
    <M g={circ} m={m.clock} p={[-5.94, 2.9, -2.5]} s={[0.3, 0.3, 1]} r={[0, PI / 2, 0]} sh={false} rc={false} />
    <M m={m.sign} p={[0, 2.9, 3.94]} s={[2.6, 0.9, 0.05]} sh={false} rc={false} />
    {[-3, 3].map(x => [-1.5, 1.5].map(z => (
      <group key={`${x}-${z}`}>
        <M m={m.iron} p={[x, 3.53, z]} s={[1.3, 0.04, 0.6]} sh={false} />
        <M m={m.lamp} p={[x, 3.48, z]} s={[1.2, 0.06, 0.5]} sh={false} />
      </group>
    )))}
    <Desk m={m} p={[-4, 0, -0.8]} />
    <Desk m={m} p={[-2, 0, -0.8]} />
    <Desk m={m} p={[0, 0, -0.8]} />
    <Desk m={m} p={[2, 0, -0.8]} />
    <Desk m={m} p={[-4.2, 0, 1.4]} />
    <Desk m={m} p={[-2.4, 0, 1.4]} />
    <ConferenceTable m={m} p={[2.2, 0, 2.2]} />
    <BossDesk m={m} p={[4.2, 0, -2.8]} />
    <Bookshelf m={m} p={[-5.3, 0, -3.55]} />
    <Plant m={m} p={[-5.5, 0, 3.4]} />
    <Plant m={m} p={[5.5, 0, 3.4]} />
    <Plant m={m} p={[-5.5, 0, -2.0]} />
  </group>
);
