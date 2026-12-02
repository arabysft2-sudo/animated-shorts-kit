import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSky, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Tent, Campfire, SleepingBag, Lantern, LogSeat} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 12), sph = new THREE.SphereGeometry(1, 10, 8);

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
  const mats = {
    grass: toon({color: '#3a5a34'}),
    dirt: toon({color: '#6e5138'}),
    skyNight: new THREE.MeshBasicMaterial({map: drawSky('#0b1030', '#2a3a6b')}),
    starGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.8, 1.8, 1.4), toneMapped: true}),
    moon: new THREE.MeshBasicMaterial({color: new THREE.Color(1.6, 1.55, 1.2), toneMapped: true}),
    trunk: wd('#4a3220', {planks: 2, seed: 3}),
    leaf: toon({color: '#24402a'}),
    leafB: toon({color: '#2e5230'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    stone: toon({color: '#8a857c'}),
    tent: toon({color: '#e8722a'}),
    tentStripe: toon({color: '#f4ecd2'}),
    tentGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.3, 0.55), toneMapped: true}),
    fire: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 0.9, 0.25), toneMapped: true}),
    ember: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 0.4, 0.1), toneMapped: true}),
    bagBlue: toon({color: '#2f6f73'}),
    bagRed: toon({color: '#c8432a'}),
    lanternGlass: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.7), toneMapped: true}),
    iron: toon({color: '#2e2a33'}),
    cream: toon({color: '#f4ecd2'}),
    sign: toon({map: drawPlaque([['CAMPSITE', 2, '#f6e7b4']], {w: 1024, h: 256, bg: '#27493f', border: '#e9b64a'}), emissive: '#3a2410'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Pine: React.FC<{m: Mats; p: V3; h?: number}> = ({m, p, h = 1}) => (
  <group position={p} scale={[h, h, h]}>
    <M g={cyl} m={m.trunk} p={[0, 1.0, 0]} s={[0.18, 2.0, 0.18]} />
    <M g={cone} m={m.leaf} p={[0, 2.6, 0]} s={[1.1, 2.2, 1.1]} />
    <M g={cone} m={m.leafB} p={[0, 3.6, 0]} s={[0.85, 1.8, 0.85]} />
    <M g={cone} m={m.leaf} p={[0, 4.5, 0]} s={[0.55, 1.4, 0.55]} />
  </group>
);

export const Campsite: React.FC<{m: Mats; f?: number}> = ({m}) => {
  const STARS: [number, number, number, number][] = [
    [-8.2, 2.1, -6.1, 0.05], [-6.4, 5.2, -6.1, 0.04], [-4.1, 1.8, -6.1, 0.06], [-2.3, 6.8, -6.1, 0.05],
    [0.0, 3.5, -6.1, 0.04], [1.9, 2.9, -6.1, 0.06], [3.7, 5.8, -6.1, 0.05], [5.2, 2.4, -6.1, 0.08],
    [7.1, 4.6, -6.1, 0.05], [8.5, 3.1, -6.1, 0.04], [-7.8, 5.5, -6.1, 0.06], [-3.3, 2.8, -6.1, 0.04],
    [6.6, 6.2, -6.1, 0.05], [1.1, 1.8, -6.1, 0.06]
  ];
  const PINES: [number, number, number][] = [
    [-7.2, -5.0, 1.1], [-5.0, -5.3, 0.9], [-0.5, -5.4, 1.2], [2.5, -5.2, 1.0], [5.5, -5.0, 1.3],
    [7.4, -3.5, 1.1], [-7.4, -1.0, 1.0], [7.5, 2.0, 1.2], [-7.5, 4.8, 1.1], [7.4, 5.0, 0.9]
  ];

  return (
    <group>
      <M g={plane} m={m.grass} p={[0, 0, 0]} s={[16, 12, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.dirt} p={[0.5, 0.01, 0.5]} s={[4.5, 3.5, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.skyNight} p={[0, 3.4, -6.2]} s={[20, 8, 1]} sh={false} rc={false} />
      {STARS.map(([x, y, z, s]) => <M key={`${x},${y}`} g={sph} m={m.starGlow} p={[x, y, z]} s={[s, s, s]} sh={false} />)}
      <M g={circ} m={m.moon} p={[5.8, 5.6, -6.1]} s={[0.6, 0.6, 1]} sh={false} rc={false} />
      {PINES.map(([x, z, h]) => <Pine key={`${x},${z}`} m={m} p={[x, 0, z]} h={h} />)}
      <Tb a={[6.5, 0, 4.5]} b={[6.5, 2.2, 4.5]} r={0.03} m={m.iron} />
      <M m={m.sign} p={[6.5, 2.5, 4.5]} s={[1.6, 0.4, 0.05]} />
      <M g={sph} m={m.stone} p={[-5.5, 0.05, 1.5]} s={[0.2, 0.14, 0.2]} />
      <M g={sph} m={m.stone} p={[3.5, 0.05, 3.5]} s={[0.2, 0.14, 0.2]} />
      <M g={sph} m={m.stone} p={[-2.0, 0.05, 4.5]} s={[0.2, 0.14, 0.2]} />
      <M g={sph} m={m.stone} p={[5.0, 0.05, -3.5]} s={[0.2, 0.14, 0.2]} />
      <Tent m={m} p={[-3.5, 0, -2.5]} ry={0.35} />
      <Campfire m={m} p={[0.5, 0, 0.5]} />
      <SleepingBag m={m} p={[-0.5, 0, -3.2]} ry={PI / 2} />
      <SleepingBag m={m} p={[-0.5, 0, -1.6]} ry={PI / 2} red />
      <Lantern m={m} p={[2.4, 0, 1.8]} />
      <LogSeat m={m} p={[-1.1, 0, 1.8]} ry={0.6} />
      <LogSeat m={m} p={[2.1, 0, -0.9]} ry={-0.5} />
    </group>
  );
};
