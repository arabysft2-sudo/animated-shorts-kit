import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawTiles, drawWallpaper, drawPlaque, drawClock, drawDay, drawWood} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Escalator, Fountain, ShopFront, Bench} from './furniture';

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
  const tiles = drawTiles(); tiles.repeat.set(8, 6);
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const mats = {
    floor: toon({map: tiles}),
    wall: toon({map: drawWallpaper(2)}),
    cream: toon({color: '#f4ecd2'}),
    marble: toon({color: '#e8e0d0'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    red: toon({color: '#c8432a'}),
    teal: toon({color: '#2f6f73'}),
    gold: toon({color: '#e9b64a'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    water: toon({color: '#3f8fb5'}),
    sign: plq([['MALL', 3, '#f6e7b4'], ['SHOPS  ·  FOOD  ·  CINEMA', 0.9, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.2, 1.8, 1]} />
    <M m={m.brass} p={[0, 0.9, 0.02]} s={[1.4, 0.1, 0.04]} />
    <M m={m.brass} p={[0, -0.9, 0.02]} s={[1.4, 0.1, 0.04]} />
    <M m={m.brass} p={[-0.65, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M m={m.brass} p={[0.65, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
  </group>
);

export const Mall: React.FC<{m: Mats; f?: number}> = ({m, f = 1}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[16, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.wall} p={[0, 2.5, -6]} s={[16, 5, 0.1]} />
    <M m={m.wall} p={[8, 2.5, 0]} s={[0.1, 5, 12]} />
    <M m={m.wall} p={[-8, 2.5, 0]} s={[0.1, 5, 12]} />
    <M m={m.wall} p={[-4.75, 2.5, 6]} s={[6.5, 5, 0.1]} />
    <M m={m.wall} p={[4.75, 2.5, 6]} s={[6.5, 5, 0.1]} />
    <M m={m.wall} p={[0, 4.1, 6]} s={[3, 1.8, 0.1]} />
    <M g={plane} m={m.cream} p={[0, 5, 0]} s={[16, 12, 1]} r={[PI / 2, 0, 0]} />
    {[-4.5, -1.5, 1.5, 4.5].map((z, i) => (
      <M key={i} m={m.brass} p={[0, 4.9, z]} s={[16, 0.2, 0.25]} />
    ))}
    <M m={m.marble} p={[0, 3.0, -5.2]} s={[10, 0.15, 1.6]} />
    {[-4.5, -1.5, 1.5, 4.5].map((x, i) => (
      <M key={i} g={cyl} m={m.brass} p={[x, 1.5, -4.5]} s={[0.18, 3.0, 0.18]} />
    ))}
    <Tb a={[-5, 3.9, -4.45]} b={[5, 3.9, -4.45]} r={0.03} m={m.brass} />
    {[-5, -3, -1, 1, 3, 5].map((x, i) => (
      <M key={i} m={m.brass} p={[x, 3.45, -4.45]} s={[0.04, 0.85, 0.04]} />
    ))}
    {[-5.4, 5.4].map((z) => (
      <group key={'wr' + z} position={[7.94, 0, z]}><Win m={m} rx={-PI / 2} /></group>
    ))}
    {[-5.4, 5.4].map((z) => (
      <group key={'wl' + z} position={[-7.94, 0, z]}><Win m={m} rx={PI / 2} /></group>
    ))}
    <M g={circ} m={m.clock} p={[0, 4.2, -5.94]} s={[0.35, 0.35, 1]} />
    <M m={m.sign} p={[0, 4.2, 5.94]} s={[3.6, 1.2, 0.05]} />
    {[-4, 0, 4].map((x, i) => (
      <React.Fragment key={i}>
        <M g={circ} m={m.lamp} p={[x, 4.95, -3]} s={[0.3, 0.3, 1]} r={[PI / 2, 0, 0]} sh={false} rc={false} />
        <M g={circ} m={m.lamp} p={[x, 4.95, 3]} s={[0.3, 0.3, 1]} r={[PI / 2, 0, 0]} sh={false} rc={false} />
      </React.Fragment>
    ))}
    <Escalator m={m} p={[-1.6, 0, 0]} />
    <Escalator m={m} p={[1.6, 0, 0]} />
    <Fountain m={m} p={[0, 0, 1.2]} />
    {[-4, -0.5, 3].map((z, i) => (
      <React.Fragment key={i}>
        <ShopFront m={m} p={[7.7, 0, z]} ry={-PI / 2} />
        <ShopFront m={m} p={[-7.7, 0, z]} ry={PI / 2} />
      </React.Fragment>
    ))}
    <Bench m={m} p={[-4.5, 0, 3.5]} ry={PI} />
    <Bench m={m} p={[4.5, 0, 3.5]} ry={PI} />
  </group>
);
