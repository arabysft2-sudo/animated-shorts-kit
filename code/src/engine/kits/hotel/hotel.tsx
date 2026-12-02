import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles, drawTin} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {ReceptionDesk, Armchair, LuggageCart, Plant} from './furniture';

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
  const mats = {
    floor: toon({map: drawTiles()}),
    wall: toon({map: drawWallpaper(2)}),
    tin: toon({map: drawTin()}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    red: toon({color: '#8a2a2a'}),
    gold: toon({color: '#c9a227'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    marble: toon({color: '#e8e2d4'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['HOTEL', 3, '#f6e7b4'], ['GRAND PALACE', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    green: toon({color: '#2f6f4a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats}> = ({m}) => (
  <group position={[0, 1.8, 0]} rotation={[0, 0, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.2, 1.8, 1]} />
    <M g={box} m={m.woodD} p={[0, 0.91, 0.02]} s={[1.2, 0.08, 0.04]} />
    <M g={box} m={m.woodD} p={[0, -0.91, 0.02]} s={[1.2, 0.08, 0.04]} />
    <M g={box} m={m.woodD} p={[-0.62, 0, 0.02]} s={[0.08, 1.8, 0.04]} />
    <M g={box} m={m.woodD} p={[0.62, 0, 0.02]} s={[0.08, 1.8, 0.04]} />
    <M g={box} m={m.red} p={[-0.72, 0, 0.03]} s={[0.2, 1.8, 0.04]} />
    <M g={box} m={m.red} p={[0.72, 0, 0.03]} s={[0.2, 1.8, 0.04]} />
  </group>
);

const Chandelier: React.FC<{m: Mats; p: V3; s?: V3}> = ({m, p, s = [1, 1, 1]}) => (
  <group position={p} scale={s}>
    <Tb a={[0, 0, 0]} b={[0, -0.8, 0]} m={m.brass} />
    <M g={cyl} m={m.brass} p={[0, -0.8, 0]} s={[0.5, 0.04, 0.5]} />
    {[...Array(8)].map((_, i) => {
      const ang = (i / 8) * Math.PI * 2;
      return <M key={i} g={sph} m={m.lamp} p={[Math.cos(ang) * 0.35, -0.86, Math.sin(ang) * 0.35]} s={[0.06, 0.06, 0.06]} />;
    })}
    {[...Array(8)].map((_, i) => {
      const ang = (i / 8) * Math.PI * 2;
      return <M key={'c' + i} g={box} m={m.gold} p={[Math.cos(ang) * 0.35, -1.06, Math.sin(ang) * 0.35]} s={[0.03, 0.3, 0.03]} />;
    })}
  </group>
);

export const Hotel: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[14, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 2, -5]} s={[14, 4, 0.1]} />
    <M g={box} m={m.wall} p={[-4.1, 2, 5]} s={[5.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[4.1, 2, 5]} s={[5.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[0, 3.4, 5]} s={[2.4, 1.2, 0.1]} />
    <M g={box} m={m.wall} p={[-7, 2, 0]} s={[0.1, 4, 10]} />
    <M g={box} m={m.wall} p={[7, 2, 0]} s={[0.1, 4, 10]} />
    <M g={plane} m={m.tin} p={[0, 4, 0]} s={[14, 10, 1]} r={[PI / 2, 0, 0]} />
    {[-5.25, -1.75, 1.75, 5.25].map((x, i) => (
      <M key={i} g={box} m={m.woodD} p={[x, 3.94, 0]} s={[0.12, 0.12, 10]} />
    ))}
    <group position={[6.94, 0, -2]} rotation={[0, -PI / 2, 0]}><Win m={m} /></group>
    <group position={[6.94, 0, 2]} rotation={[0, -PI / 2, 0]}><Win m={m} /></group>
    <group position={[-6.94, 0, -2]} rotation={[0, PI / 2, 0]}><Win m={m} /></group>
    <group position={[-6.94, 0, 2]} rotation={[0, PI / 2, 0]}><Win m={m} /></group>
    {[-4.5, 4.5].map((x) => (
      <group key={x}>
        <M g={box} m={m.brass} p={[x, 1.1, -4.94]} s={[1.4, 2.2, 0.06]} />
        <M g={box} m={m.iron} p={[x - 0.32, 1.05, -4.90]} s={[0.62, 2.1, 0.04]} />
        <M g={box} m={m.iron} p={[x + 0.32, 1.05, -4.90]} s={[0.62, 2.1, 0.04]} />
        <M g={box} m={m.gold} p={[x, 2.35, -4.90]} s={[0.2, 0.12, 0.04]} />
        <M g={box} m={m.brass} p={[x, 1.5, -4.88]} s={[0.08, 0.2, 0.03]} />
      </group>
    ))}
    <M g={circ} m={m.clock} p={[0, 3.2, -4.94]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M g={box} m={m.sign} p={[0, 3.4, 4.94]} s={[2.4, 0.9, 0.05]} sh={false} rc={false} />
    <M g={plane} m={m.red} p={[0, 0.01, 1.5]} s={[2.0, 6.0, 1]} r={[-PI / 2, 0, 0]} />
    <Chandelier m={m} p={[0, 4, 0]} />
    <Chandelier m={m} p={[-4, 4, -2.5]} s={[0.7, 0.7, 0.7]} />
    <Chandelier m={m} p={[4, 4, -2.5]} s={[0.7, 0.7, 0.7]} />
    <ReceptionDesk m={m} p={[0, 0, -4.2]} />
    <Armchair m={m} p={[-4.5, 0, 1.5]} ry={PI / 2} />
    <Armchair m={m} p={[-4.5, 0, -0.5]} ry={PI / 2} />
    <Armchair m={m} p={[4.5, 0, 1.5]} ry={-PI / 2} />
    <Armchair m={m} p={[4.5, 0, -0.5]} ry={-PI / 2} />
    <LuggageCart m={m} p={[5.5, 0, 3.2]} ry={-PI / 4} />
    <Plant m={m} p={[-6.3, 0, 4.2]} />
    <Plant m={m} p={[6.3, 0, 4.2]} />
  </group>
);
