import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack, drawCrate} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Mast, Helm, Crate, Barrel, RopeCoil} from './furniture';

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
  const mats = {
    deck: wd('#a86f3e', {planks: 6, seed: 1}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    hull: wd('#5a3220', {planks: 4, seed: 3}),
    sea: toon({color: '#2e6f8f'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack()}),
    sail: toon({color: '#fdf9f6'}),
    cream: toon({color: '#f4ecd2'}),
    rope: toon({color: '#c9a86a'}),
    iron: toon({color: '#2e2a33'}),
    brass: toon({color: '#b8864e'}),
    red: toon({color: '#c8432a'}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    crate: toon({map: drawCrate()}),
    barrel: wd('#8a5a2e', {planks: 3, seed: 5}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Sea: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.deck} p={[0, 0, 0]} s={[10, 6, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.hull} p={[0, -0.15, 0]} s={[10, 0.3, 6]} />
    <M g={plane} m={m.sea} p={[0, -0.3, 0]} s={[40, 40, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sky} p={[0, 4, -8]} s={[30, 10, 1]} sh={false} rc={false} />
    <M g={circ} m={m.lamp} p={[6, 6.5, -7.9]} s={[0.8, 0.8, 1]} sh={false} rc={false} />
    {[-2.7, -1.8, -0.9, 0, 0.9, 1.8, 2.7].map(z => (
      <React.Fragment key={z}>
        <M m={m.woodD} p={[-4.9, 0.5, z]} s={[0.08, 1.0, 0.08]} />
        <M m={m.woodD} p={[4.9, 0.5, z]} s={[0.08, 1.0, 0.08]} />
      </React.Fragment>
    ))}
    {[-4.5, -3.6, -2.7, -1.8, -0.9, 0, 0.9, 1.8, 2.7, 3.6, 4.5].map(x => (
      <React.Fragment key={x}>
        <M m={m.woodD} p={[x, 0.5, -2.9]} s={[0.08, 1.0, 0.08]} />
        <M m={m.woodD} p={[x, 0.5, 2.9]} s={[0.08, 1.0, 0.08]} />
      </React.Fragment>
    ))}
    <M m={m.wood} p={[-4.9, 1.0, 0]} s={[0.08, 0.08, 6]} />
    <M m={m.wood} p={[4.9, 1.0, 0]} s={[0.08, 0.08, 6]} />
    <M m={m.wood} p={[0, 1.0, -2.9]} s={[10, 0.08, 0.08]} />
    <M m={m.wood} p={[0, 1.0, 2.9]} s={[10, 0.08, 0.08]} />
    <M m={m.wood} p={[-4.9, 0.55, 0]} s={[0.08, 0.08, 6]} />
    <M m={m.wood} p={[4.9, 0.55, 0]} s={[0.08, 0.08, 6]} />
    <M m={m.wood} p={[0, 0.55, -2.9]} s={[10, 0.08, 0.08]} />
    <M m={m.wood} p={[0, 0.55, 2.9]} s={[10, 0.08, 0.08]} />
    <M g={cyl} m={m.woodD} p={[0, 0.15, -1.2]} s={[0.18, 0.3, 0.18]} />
    <Mast m={m} p={[0, 0, -1.2]} />
    <Helm m={m} p={[0, 0, 2.2]} />
    <Crate m={m} p={[-3.6, 0, 1.8]} ry={0.4} />
    <Crate m={m} p={[3.8, 0, -2.2]} ry={-0.3} />
    <Barrel m={m} p={[3.9, 0, 1.9]} />
    <Barrel m={m} p={[-4.0, 0, -2.0]} />
    <RopeCoil m={m} p={[2.6, 0, 2.3]} />
    <RopeCoil m={m} p={[-2.4, 0, -2.4]} />
  </group>
);
