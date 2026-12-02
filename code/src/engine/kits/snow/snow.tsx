import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSky} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Igloo, Campfire, Sled, PineTree} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 4), sph = new THREE.SphereGeometry(1, 10, 8);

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
    snow: toon({color: '#eef4fa'}),
    snowShade: toon({color: '#cfdce9'}),
    sky: new THREE.MeshBasicMaterial({map: drawSky('#bcd6ee', '#f2f7fc')}),
    rock: toon({color: '#7d8ba0'}),
    rockD: toon({color: '#5d6b80'}),
    pine: toon({color: '#2f5d43'}),
    pineD: toon({color: '#244a35'}),
    trunk: wd('#6e4a2a', {planks: 2, seed: 3}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    stone: toon({color: '#9a938a'}),
    ice: toon({color: '#bcd9e8'}),
    glow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.4, 0.7), toneMapped: true}),
    flame: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 0.9, 0.25), toneMapped: true}),
    flameIn: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.7, 0.6), toneMapped: true}),
    print: toon({color: '#b9c9dc'}),
    iron: toon({color: '#2e2a33'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Snow: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.snow} p={[0, 0, 0]} s={[16, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sky} p={[0, 3.4, -5.2]} s={[20, 7, 1]} r={[0, 0, 0]} sh={false} rc={false} />

    <M g={sph} m={m.snow} p={[-6.5, 0, -3.5]} s={[1.2, 0.35, 0.9]} />
    <M g={sph} m={m.snowShade} p={[-4, 0, -2]} s={[1.2, 0.35, 0.9]} />
    <M g={sph} m={m.snowShade} p={[4.5, 0, -1]} s={[1.2, 0.35, 0.9]} />
    <M g={sph} m={m.snow} p={[6.5, 0, 2]} s={[1.2, 0.35, 0.9]} />

    <M g={cone} m={m.rock} p={[-7, 1.6, -4.6]} s={[1.8, 3.2, 1.8]} />
    <M g={cone} m={m.rockD} p={[-4, 2.25, -4.6]} s={[2, 4.5, 2]} />
    <M g={cone} m={m.rock} p={[-0.5, 2.5, -4.6]} s={[2.2, 5, 2.2]} />
    <M g={cone} m={m.rockD} p={[3, 1.6, -4.6]} s={[2.5, 3.2, 2.5]} />
    <M g={cone} m={m.rock} p={[6.5, 2.5, -4.6]} s={[2.8, 5, 2.8]} />
    <M g={cone} m={m.snow} p={[-4, 4.05, -4.6]} s={[0.4, 0.9, 0.4]} />
    <M g={cone} m={m.snow} p={[6.5, 4.5, -4.6]} s={[0.56, 1, 0.56]} />

    {[
      [-1.2, 0, 0.6], [-0.9, 0, 0.75], [-0.5, 0, 0.9], [0.1, 0, 1.05], [0.7, 0, 1.1], [1.2, 0, 1.15], [1.45, 0, 1.18], [1.6, 0, 1.2]
    ].map(([x, y, z], i) => (
      <M key={i} g={circ} m={m.print} p={[x, 0.01, z]} s={[0.09, 0.14, 1]} r={[-PI / 2, 0, 0]} rc={false} />
    ))}
    {[2.2, 2.8, 3.4].map((x, i) => (
      <M key={i} g={circ} m={m.print} p={[x, 0.01, 1.2]} s={[0.09, 0.14, 1]} r={[-PI / 2, 0, 0]} rc={false} />
    ))}

    <Igloo m={m} p={[-2.2, 0, -1.2]} />
    <Campfire m={m} p={[1.8, 0, 0.8]} />
    <Sled m={m} p={[4.6, 0, 1.6]} ry={-0.4} />
    <PineTree m={m} p={[-6.8, 0, -2.6]} />
    <PineTree m={m} p={[-5.6, 0, 1.8]} />
    <PineTree m={m} p={[7.0, 0, -1.8]} />
    <PineTree m={m} p={[5.9, 0, 2.4]} />
    <PineTree m={m} p={[-3.2, 0, -2.4]} />
  </group>
);
