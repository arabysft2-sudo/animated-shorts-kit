import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawPlaque, drawSkyBack, drawCrate} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Ship, Crane, Crate, Barrel, RopeCoil} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24), sph = new THREE.SphereGeometry(1, 10, 8);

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
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    woodL: wd('#c79a5c', {planks: 3, seed: 3}),
    sea: toon({color: '#2f7ea8'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack()}),
    cream: toon({color: '#f4ecd2'}),
    sail: toon({color: '#fdf6e0'}),
    hull: wd('#5a2e1e', {planks: 3, seed: 4}),
    hullRed: toon({color: '#8a2e1e'}),
    red: toon({color: '#c8432a'}),
    white: toon({color: '#f2efe6'}),
    rock: toon({color: '#6e6a63'}),
    iron: toon({color: '#2e2a33'}),
    brass: toon({color: '#b8864e'}),
    rope: toon({color: '#c9a86a'}),
    crate: toon({map: drawCrate()}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    flag: toon({color: '#c8432a'}),
    sign: plq([['HARBOR', 2, '#f6e7b4']], {w: 1024, h: 256, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Harbor: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[16, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sea} p={[0, -0.4, -3]} s={[46, 34, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sky} p={[0, 5, -14]} s={[44, 13, 1]} sh={false} rc={false} />
    {[-8, 8].map((x) => [-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((z) => (
      <M key={`${x}-${z}`} m={m.wood} p={[x, -0.25, z]} s={[0.15, 0.5, 0.15]} />
    )))}
    {[-8, 8].map((x) => (
      <M key={x} m={m.woodD} p={[x, -0.12, 0]} s={[0.12, 0.25, 10]} />
    ))}
    <M g={cyl} m={m.iron} p={[-6.5, 0.125, 4.2]} s={[0.09, 0.25, 0.09]} />
    <M g={cyl} m={m.iron} p={[6.5, 0.125, 4.2]} s={[0.09, 0.25, 0.09]} />
    <M g={cyl} m={m.rock} p={[-11, -0.15, -9]} s={[1.6, 0.5, 1.6]} />
    <M g={cyl} m={m.white} p={[-11, 2.2, -9]} s={[0.9, 4.2, 0.9]} />
    <M g={cyl} m={m.red} p={[-11, 1.6, -9]} s={[0.92, 0.5, 0.92]} />
    <M g={cyl} m={m.red} p={[-11, 3.2, -9]} s={[0.92, 0.5, 0.92]} />
    <M g={cyl} m={m.iron} p={[-11, 4.6, -9]} s={[0.7, 0.6, 0.7]} />
    <M g={sph} m={m.lamp} p={[-11, 4.6, -9]} s={[0.28, 0.28, 0.28]} sh={false} rc={false} />
    <M g={cyl} m={m.red} p={[-11, 5.1, -9]} s={[0.75, 0.4, 0.75]} />
    <M m={m.wood} p={[-1.2, 1.1, 4.6]} s={[0.12, 2.2, 0.12]} />
    <M m={m.wood} p={[1.2, 1.1, 4.6]} s={[0.12, 2.2, 0.12]} />
    <M m={m.sign} p={[0, 2.3, 4.6]} s={[2.8, 0.7, 0.06]} />
    {([[-4, 6.5, -8], [-1, 7.2, -10], [2.5, 6.8, -7], [5, 7.5, -11], [-7, 5.8, -6]] as V3[]).map((p, i) => (
      <group key={i} position={p}>
        <M m={m.white} p={[-0.16, 0, 0]} s={[0.35, 0.03, 0.08]} r={[0, 0, 0.5]} sh={false} rc={false} />
        <M m={m.white} p={[0.16, 0, 0]} s={[0.35, 0.03, 0.08]} r={[0, 0, -0.5]} sh={false} rc={false} />
      </group>
    ))}
    <Ship m={m} p={[9.8, -0.4, -0.5]} />
    <Crane m={m} p={[-5.5, 0, -3.2]} />
    <Crate m={m} p={[-5.2, 0, 1.2]} ry={0.4} />
    <Crate m={m} p={[5.6, 0, 2.6]} ry={0.4} />
    <Barrel m={m} p={[6.2, 0, -3.4]} />
    <Barrel m={m} p={[-6.6, 0, 0.2]} />
    <RopeCoil m={m} p={[2.5, 0, 3.2]} />
  </group>
);
