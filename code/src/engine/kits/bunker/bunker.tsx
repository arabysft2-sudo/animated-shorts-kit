import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawAsphalt, drawPlaque, drawClock, drawWood} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {MapTable, Radio, Safe, Crate} from './furniture';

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
    floor: toon({map: drawAsphalt('#5c5e6c')}),
    wall: toon({color: '#8a8f7a'}),
    wallD: toon({color: '#6e7263'}),
    ceil: toon({color: '#4a4a48'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    mapCream: toon({color: '#e8d9a8'}),
    paper: toon({color: '#f2efe6'}),
    red: toon({color: '#c8432a'}),
    blue: toon({color: '#3a5a8a'}),
    green: toon({color: '#4d8f5a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    steel: toon({color: '#7b838e'}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['TOP SECRET', 2, '#f6e7b4'], ['EYES ONLY', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#3a3a3a', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Bunker: React.FC<{m: Mats}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[9, 7, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.ceil} p={[0, 3.0, 0]} s={[9, 7, 1]} r={[PI / 2, 0, 0]} />
    <M m={m.wall} p={[0, 1.5, -3.5]} s={[9, 3, 0.1]} />
    <M m={m.wall} p={[-4.5, 1.5, 0]} s={[0.1, 3, 7]} />
    <M m={m.wall} p={[4.5, 1.5, 0]} s={[0.1, 3, 7]} />
    <M m={m.wall} p={[-2.65, 1.5, 3.5]} s={[3.7, 3, 0.1]} />
    <M m={m.wall} p={[2.65, 1.5, 3.5]} s={[3.7, 3, 0.1]} />
    <M m={m.wall} p={[0, 2.7, 3.5]} s={[1.6, 0.6, 0.1]} />
    <M m={m.iron} p={[-2.2, 2.94, 0]} s={[0.14, 0.12, 7]} />
    <M m={m.iron} p={[2.2, 2.94, 0]} s={[0.14, 0.12, 7]} />
    <Tb a={[-4.4, 2.8, -3.42]} b={[4.4, 2.8, -3.42]} r={0.04} m={m.iron} />
    <M m={m.iron} p={[0, 1.2, 3.44]} s={[1.5, 2.4, 0.08]} />
    <M m={m.steel} p={[-0.68, 0.5, 3.38]} s={[0.08, 0.22, 0.06]} />
    <M m={m.steel} p={[-0.68, 1.9, 3.38]} s={[0.08, 0.22, 0.06]} />
    <M g={cyl} m={m.brass} p={[0, 1.2, 3.37]} s={[0.26, 0.05, 0.26]} r={[PI / 2, 0, 0]} />
    <Tb a={[-0.24, 1.2, 3.36]} b={[0.24, 1.2, 3.36]} r={0.02} m={m.brass} />
    <Tb a={[0, 0.96, 3.36]} b={[0, 1.44, 3.36]} r={0.02} m={m.brass} />
    <M g={cyl} m={m.iron} p={[0, 1.2, 3.35]} s={[0.06, 0.05, 0.06]} r={[PI / 2, 0, 0]} />
    <Tb a={[0, 3.0, -0.3]} b={[0, 2.28, -0.3]} r={0.008} m={m.iron} />
    <M g={cyl} m={m.iron} p={[0, 2.3, -0.3]} s={[0.22, 0.08, 0.22]} />
    <M g={cyl} m={m.lamp} p={[0, 2.2, -0.3]} s={[0.07, 0.1, 0.07]} sh={false} rc={false} />
    <M g={circ} m={m.clock} p={[1.8, 2.4, -3.44]} s={[0.28, 0.28, 1]} sh={false} rc={false} />
    <M m={m.sign} p={[-2.4, 2.2, -3.44]} s={[1.8, 0.7, 0.05]} sh={false} rc={false} />
    <MapTable m={m} p={[0, 0, -0.3]} />
    <Radio m={m} p={[4.0, 0, -2.6]} ry={-PI / 2} />
    <Safe m={m} p={[-4.0, 0, -2.7]} ry={PI / 2} />
    <Crate m={m} p={[-3.6, 0, 2.3]} ry={0.3} />
    <Crate m={m} p={[-3.6, 0.62, 2.3]} ry={0.5} />
    <Crate m={m} p={[3.7, 0, 2.4]} ry={0.9} />
  </group>
);
