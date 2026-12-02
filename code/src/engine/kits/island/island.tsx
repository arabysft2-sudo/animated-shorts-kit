import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {PalmTree, Raft, Campfire, TreasureChest, Bottle} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 12, 8);

const PI = Math.PI;
const toon = lookToon;

const S = [[-0.3,0.4],[0,0.4],[0.3,0.4],[-0.3,0.2],[-0.3,0],[0,0],[0.3,0],[0.3,-0.2],[-0.3,-0.4],[0,-0.4],[0.3,-0.4]];
const O = [[-0.3,0.4],[0,0.4],[0.3,0.4],[-0.3,0.2],[0.3,0.2],[-0.3,0],[0.3,0],[-0.3,-0.2],[0.3,-0.2],[-0.3,-0.4],[0,-0.4],[0.3,-0.4]];
const SOS = [...S.map(o => [o[0] - 1.6, o[1] + 1.0]), ...O.map(o => [o[0], o[1] + 1.0]), ...S.map(o => [o[0] + 1.6, o[1] + 1.0])] as [number, number][];

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => {
    const t = drawWood(c, o);
    t.repeat.set(rx, ry);
    return toon({map: t});
  };
  const mats = {
    sand: toon({color: '#eed9a0'}),
    sandD: toon({color: '#d9b878'}),
    sea: toon({color: '#3f8fb5'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack()}),
    sun: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.6, 0.9), toneMapped: true}),
    rock: toon({color: '#8a7a68'}),
    rockD: toon({color: '#6e6152'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    trunk: wd('#6e4a2a', {planks: 2, seed: 3}),
    palm: toon({color: '#4d8f5a'}),
    palmD: toon({color: '#2f6f3f'}),
    fire: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.0, 0.35), toneMapped: true}),
    ember: toon({color: '#c8432a'}),
    gold: toon({color: '#f2c23a'}),
    bottleGreen: toon({color: '#4d8f5a'}),
    paper: toon({color: '#f4ecd2'}),
    cream: toon({color: '#f4ecd2'}),
    iron: toon({color: '#2e2a33'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Island: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.sand} p={[0, 0, 0]} s={[16, 12, 1]} r={[-PI / 2, 0, 0]} sh={false} rc={true} />
    <M g={plane} m={m.sandD} p={[-2, 0.01, -2]} s={[4, 3, 1]} r={[-PI / 2, 0, 0]} sh={false} rc={true} />
    <M g={plane} m={m.sandD} p={[3, 0.01, 4]} s={[3, 2.5, 1]} r={[-PI / 2, 0, 0]} sh={false} rc={true} />
    <M g={plane} m={m.sea} p={[0, -0.15, -4.6]} s={[16, 2.8, 1]} r={[-PI / 2, 0, 0]} sh={false} rc={false} />
    <M g={plane} m={m.sky} p={[0, 4, -6]} s={[26, 9, 1]} sh={false} rc={false} />
    <M g={circ} m={m.sun} p={[6.5, 6.2, -5.9]} s={[1.1, 1.1, 1]} sh={false} rc={false} />
    {SOS.map(([dx, dz]) => (
      <M key={`${dx},${dz}`} g={sph} m={m.rock} p={[dx, 0.07, dz]} s={[0.09, 0.09, 0.09]} />
    ))}
    <M g={sph} m={m.rock} p={[6.0, 0.1, -2.0]} s={[0.8, 0.3, 0.6]} />
    <M g={sph} m={m.rockD} p={[-4.5, 0.15, 3.0]} s={[1.0, 0.2, 0.9]} />
    <M g={sph} m={m.rock} p={[7.5, 0.1, 5.0]} s={[0.6, 0.25, 0.7]} />
    <M g={sph} m={m.rockD} p={[-7.0, 0.12, -1.0]} s={[0.9, 0.2, 0.5]} />
    <M g={sph} m={m.rock} p={[1.0, 0.05, -5.5]} s={[0.7, 0.2, 0.6]} />
    <PalmTree m={m} p={[-5.5, 0, -1.5]} lean={0.35} />
    <Raft m={m} p={[3.8, 0, -4.3]} />
    <Campfire m={m} p={[1.8, 0, 3.2]} />
    <TreasureChest m={m} p={[-3.2, 0, 4.0]} ry={0.5} />
    <Bottle m={m} p={[0.6, 0, 2.2]} />
  </group>
);
