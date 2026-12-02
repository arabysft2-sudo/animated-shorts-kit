import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {JudgeBench, WitnessStand, JuryBox, DefendantDock, LawyerTable, GalleryBench, Rail} from './furniture';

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
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    red: toon({color: '#c8432a'}),
    carpet: toon({color: '#7a2e2e'}),
    blue: toon({color: '#2f4a7a'}),
    gold: toon({color: '#d9a84a'}),
    paper: toon({color: '#fdf9f6'}),
    leather: toon({color: '#5a3a28'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    clock: toon({map: drawClock()}),
    sign: plq([['COURT OF LAW', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 2.7, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.4, 1.6, 1]} />
    <M m={m.woodD} p={[0, 0.8, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M m={m.woodD} p={[0, -0.8, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M m={m.woodD} p={[-0.7, 0, 0.02]} s={[0.1, 1.6, 0.04]} />
    <M m={m.woodD} p={[0.7, 0, 0.02]} s={[0.1, 1.6, 0.04]} />
    <M m={m.cream} p={[-0.78, 0, 0.03]} s={[0.2, 1.6, 1]} />
    <M m={m.cream} p={[0.78, 0, 0.03]} s={[0.2, 1.6, 1]} />
  </group>
);

export const Courtroom: React.FC<{m: Mats}> = ({m}) => (
  <group>
    {/* floor + ceiling */}
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[12, 9, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 4.5, 0]} s={[12, 9, 1]} r={[PI / 2, 0, 0]} />
    {/* back wall (z=-4.5) and side walls (x=+/-6) — solid boxes */}
    <M m={m.wall} p={[0, 2.25, -4.5]} s={[12, 4.5, 0.1]} />
    <M m={m.wall} p={[6, 2.25, 0]} s={[0.1, 4.5, 9]} />
    <M m={m.wall} p={[-6, 2.25, 0]} s={[0.1, 4.5, 9]} />
    {/* front wall (z=+4.5) with a 2.4 m wide, 3.3 m high entry opening at x=0 */}
    <M m={m.wall} p={[-3.6, 2.25, 4.5]} s={[4.8, 4.5, 0.1]} />
    <M m={m.wall} p={[3.6, 2.25, 4.5]} s={[4.8, 4.5, 0.1]} />
    <M m={m.wall} p={[0, 3.9, 4.5]} s={[2.4, 1.2, 0.1]} />
    {/* ceiling beams along z */}
    {[-4, 0, 4].map(x => <M m={m.woodD} p={[x, 4.42, 0]} s={[0.15, 0.15, 9]} key={x} />)}
    {/* wood wainscot panelling, 1.1 m high, on back + side walls (thin boxes just inside the wall faces) */}
    <M m={m.woodD} p={[0, 0.55, -4.44]} s={[12, 1.1, 0.06]} />
    <M m={m.woodD} p={[5.94, 0.55, 0]} s={[0.06, 1.1, 9]} />
    <M m={m.woodD} p={[-5.94, 0.55, 0]} s={[0.06, 1.1, 9]} />
    {/* high daylight windows on both side walls */}
    {[-2.5, 0, 2.5].map(z => (
      <group key={z} position={[5.94, 0, z]}><Win m={m} rx={-PI / 2} /></group>
    ))}
    {[-2.5, 0, 2.5].map(z => (
      <group key={'s' + z} position={[-5.94, 0, z]}><Win m={m} rx={PI / 2} /></group>
    ))}
    {/* red carpet runner down the centre aisle, entry to the bar */}
    <M m={m.carpet} p={[0, 0.011, 0.75]} s={[1.8, 0.02, 7]} sh={false} />
    {/* brass scales-of-justice emblem above the bench, on the back wall (z=-4.44, just in front of the wall face) */}
    <group position={[0, 3.1, -4.42]}>
      <Tb a={[0, -0.45, 0]} b={[0, 0.45, 0]} r={0.03} m={m.brass} />
      <Tb a={[-0.4, 0.35, 0]} b={[0.4, 0.35, 0]} r={0.02} m={m.brass} />
      <Tb a={[-0.4, 0.35, 0]} b={[-0.4, 0.05, 0]} r={0.008} m={m.brass} />
      <Tb a={[0.4, 0.35, 0]} b={[0.4, 0.05, 0]} r={0.008} m={m.brass} />
      <M g={cyl} m={m.brass} p={[-0.4, 0.02, 0]} s={[0.18, 0.03, 0.18]} />
      <M g={cyl} m={m.brass} p={[0.4, 0.02, 0]} s={[0.18, 0.03, 0.18]} />
      <M g={cyl} m={m.gold} p={[0, 0.52, 0]} s={[0.06, 0.06, 0.06]} />
    </group>
    {/* COURT OF LAW sign above the emblem */}
    <M m={m.sign} p={[0, 4.0, -4.44]} s={[2.6, 0.7, 0.05]} sh={false} rc={false} />
    {/* wall clock on the back wall, right side */}
    <M g={circ} m={m.clock} p={[4.4, 3.3, -4.44]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    {/* two flags flanking the bench: pole + hanging flag plane facing +z (into the room) */}
    {[-3.9, 3.9].map((x, i) => (
      <group key={x} position={[x, 0, -4.1]}>
        <Tb a={[0, 0, 0]} b={[0, 3.3, 0]} r={0.025} m={m.brass} />
        <M g={plane} m={i === 0 ? m.red : m.blue} p={[0.45, 2.95, 0]} s={[0.9, 0.55, 1]} sh={false} />
        <M g={plane} m={m.cream} p={[0.45, 2.95, 0.01]} s={[0.9, 0.12, 1]} sh={false} />
      </group>
    ))}
    {/* furniture placement — every piece inside x -6..6, z -4.5..4.5 */}
    <JudgeBench m={m} p={[0, 0, -3.5]} />
    <WitnessStand m={m} p={[-3.4, 0, -3.3]} />
    <JuryBox m={m} p={[4.7, 0, -2.2]} />
    <DefendantDock m={m} p={[-4.7, 0, -1.8]} />
    <LawyerTable m={m} p={[-1.7, 0, -0.9]} />
    <LawyerTable m={m} p={[1.7, 0, -0.9]} />
    <Rail m={m} p={[-2.9, 0, 0.7]} len={4.4} />
    <Rail m={m} p={[2.9, 0, 0.7]} len={4.4} />
    <GalleryBench m={m} p={[-2.55, 0, 1.7]} />
    <GalleryBench m={m} p={[2.55, 0, 1.7]} />
    <GalleryBench m={m} p={[-2.55, 0, 2.7]} />
    <GalleryBench m={m} p={[2.55, 0, 2.7]} />
    <GalleryBench m={m} p={[-2.55, 0, 3.7]} />
    <GalleryBench m={m} p={[2.55, 0, 3.7]} />
  </group>
);
