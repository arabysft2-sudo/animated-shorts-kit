import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles, drawTin} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Throne, BanquetTable, CrownCushion, Chandelier} from './furniture';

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
    marble: toon({color: '#efe8d8'}),
    marbleGrey: toon({color: '#b8b2a4'}),
    cream: toon({color: '#f4ecd2'}),
    gold: toon({color: '#d4af37'}),
    goldBright: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.6), toneMapped: true}),
    red: toon({color: '#a02030'}),
    carpet: toon({color: '#8f1d2c'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['PALACE', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 0, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.4, 3.0, 1]} />
    <M g={circ} m={m.glass} p={[0, 1.5, 0]} s={[0.7, 0.7, 1]} />
    <M m={m.gold} p={[0, 1.5, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M m={m.gold} p={[0, -1.5, 0.02]} s={[1.6, 0.1, 0.04]} />
    <M m={m.gold} p={[-0.75, 0, 0.02]} s={[0.1, 3.0, 0.04]} />
    <M m={m.gold} p={[0.75, 0, 0.02]} s={[0.1, 3.0, 0.04]} />
    <M m={m.gold} p={[0, 0, 0.02]} s={[0.06, 3.0, 0.04]} />
    <M m={m.gold} p={[0, 0.3, 0.02]} s={[1.4, 0.06, 0.04]} />
    <M m={m.red} p={[-0.85, 0, 0.03]} s={[0.25, 3.2, 0.06]} />
    <M m={m.red} p={[0.85, 0, 0.03]} s={[0.25, 3.2, 0.06]} />
  </group>
);

export const Palace: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[14, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 5, 0]} s={[14, 10, 1]} r={[PI / 2, 0, 0]} />
    {[-4.5, -1.5, 1.5, 4.5].map((x, i) => (
      <M key={i} m={m.woodD} p={[x, 4.95, 0]} s={[0.15, 0.1, 10]} />
    ))}
    <M m={m.wall} p={[0, 2.5, -5]} s={[14, 5, 0.1]} />
    <M m={m.wall} p={[-7, 2.5, 0]} s={[0.1, 5, 10]} />
    <M m={m.wall} p={[7, 2.5, 0]} s={[0.1, 5, 10]} />
    <M m={m.wall} p={[-4.6, 2.5, 5]} s={[4.8, 5, 0.1]} />
    <M m={m.wall} p={[4.6, 2.5, 5]} s={[4.8, 5, 0.1]} />
    <M m={m.wall} p={[0, 4.1, 5]} s={[2.4, 1.8, 0.1]} />
    <M m={m.marble} p={[0, 0.15, -4.2]} s={[6, 0.3, 1.6]} />
    <M m={m.marble} p={[0, 0.075, -3.15]} s={[4.5, 0.15, 0.5]} />
    <M g={plane} m={m.carpet} p={[0, 0.012, 0.2]} s={[2.2, 8.6, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.gold} p={[-1.15, 0.02, 0.2]} s={[0.1, 0.02, 8.6]} />
    <M m={m.gold} p={[1.15, 0.02, 0.2]} s={[0.1, 0.02, 8.6]} />
    {[-3.5, 0, 3.5].flatMap((z) => [-6.5, 6.5].map((x, i) => (
      <React.Fragment key={`${x}-${z}-${i}`}>
        <M m={m.marble} p={[x, 2.5, z]} s={[0.35, 5, 0.35]} g={cyl} />
        <M m={m.gold} p={[x, 4.85, z]} s={[0.9, 0.15, 0.9]} />
        <M m={m.gold} p={[x, 0.075, z]} s={[0.9, 0.15, 0.9]} />
      </React.Fragment>
    )))}
    <group position={[-6.94, 2.4, -1.75]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[-6.94, 2.4, 1.75]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[6.94, 2.4, -1.75]}>
      <Win m={m} rx={-PI / 2} />
    </group>
    <group position={[6.94, 2.4, 1.75]}>
      <Win m={m} rx={-PI / 2} />
    </group>
    <M m={m.red} p={[-3.8, 2.6, -4.93]} s={[1.2, 2.8, 0.06]} />
    <M m={m.red} p={[3.8, 2.6, -4.93]} s={[1.2, 2.8, 0.06]} />
    <M m={m.gold} p={[-3.8, 3.4, -4.89]} s={[0.35, 0.35, 1]} g={circ} />
    <M m={m.gold} p={[3.8, 3.4, -4.89]} s={[0.35, 0.35, 1]} g={circ} />
    <M m={m.gold} p={[-3.8, 1.15, -4.93]} s={[1.2, 0.1, 0.06]} />
    <M m={m.gold} p={[3.8, 1.15, -4.93]} s={[1.2, 0.1, 0.06]} />
    <M m={m.clock} p={[0, 4.2, -4.94]} s={[0.35, 0.35, 1]} g={circ} />
    <M m={m.sign} p={[0, 3.9, 4.94]} s={[2.4, 0.9, 0.05]} />
    <Throne m={m} p={[0, 0.3, -4.2]} />
    <BanquetTable m={m} p={[-4.2, 0, 1.5]} ry={PI / 2} />
    <CrownCushion m={m} p={[4.6, 0, -1.0]} />
    <Chandelier m={m} p={[0, 5, 1.5]} />
    <Chandelier m={m} p={[0, 5, -1.5]} />
  </group>
);
