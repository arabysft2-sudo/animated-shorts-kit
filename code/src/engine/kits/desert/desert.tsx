import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawPlaque, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Camel, Oasis, Tent, Campfire} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 12, 8);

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
    sand: toon({color: '#e3b96e'}),
    sandD: toon({color: '#c99a4e'}),
    dune: toon({color: '#d9a75c'}),
    duneD: toon({color: '#c98f45'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack()}),
    sun: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.6, 0.9), toneMapped: true}),
    rock: toon({color: '#8a7a68'}),
    rockD: toon({color: '#6e6152'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    iron: toon({color: '#2e2a33'}),
    cream: toon({color: '#f4ecd2'}),
    camel: toon({color: '#c98f4e'}),
    camelD: toon({color: '#8a5a2e'}),
    saddle: toon({color: '#c8432a'}),
    blanket: toon({color: '#2f6f73'}),
    tent: toon({color: '#e8dcc0'}),
    tentStripe: toon({color: '#a03a2a'}),
    palm: toon({color: '#4d8f5a'}),
    palmD: toon({color: '#2f6f3f'}),
    trunk: wd('#6e4a2a', {planks: 2, seed: 3}),
    water: toon({color: '#3f8fb5'}),
    fire: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.0, 0.35), toneMapped: true}),
    ember: toon({color: '#c8432a'}),
    sign: plq([['DESERT', 2, '#f6e7b4'], ['THE EMPTY QUARTER', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Desert: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.sand} p={[0, 0, 0]} s={[18, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sandD} p={[-4, 0.01, 1.5]} s={[6, 4, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sandD} p={[5, 0.01, -1]} s={[5, 3, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sky} p={[0, 4, -6]} s={[26, 9, 1]} sh={false} rc={false} />
    <M g={sph} m={m.dune} p={[-6.5, 0.4, -5.2]} s={[4.5, 1.4, 1.6]} />
    <M g={sph} m={m.duneD} p={[-2, 0.45, -5.2]} s={[5, 1.8, 1.8]} />
    <M g={sph} m={m.dune} p={[3, 0.35, -5.2]} s={[4.5, 1.5, 1.6]} />
    <M g={sph} m={m.duneD} p={[7, 0.3, -5.2]} s={[4, 1.2, 1.5]} />
    <M g={sph} m={m.dune} p={[-7, 0, -3.5]} s={[2.5, 0.9, 1.8]} />
    <M g={sph} m={m.duneD} p={[7.5, 0, -4]} s={[2.2, 0.8, 1.6]} />
    <M g={sph} m={m.dune} p={[-7.8, 0, 5.2]} s={[1.6, 0.6, 1.0]} />
    <M g={circ} m={m.sun} p={[6.5, 6.2, -5.9]} s={[1.1, 1.1, 1]} sh={false} rc={false} />
    <M g={sph} m={m.rock} p={[-1.5, 0.15, 3.8]} s={[0.5, 0.3, 0.4]} />
    <M g={sph} m={m.rockD} p={[-1.0, 0.1, 4.1]} s={[0.3, 0.2, 0.25]} />
    <M g={sph} m={m.rock} p={[6.8, 0.2, 1.2]} s={[0.6, 0.35, 0.5]} />
    <M g={box} m={m.rockD} p={[7.3, 0.15, 1.6]} s={[0.4, 0.3, 0.35]} r={[0, 0.5, 0]} />
    <M g={sph} m={m.rock} p={[-7.8, 0.12, -1.5]} s={[0.4, 0.25, 0.35]} />
    <Tb a={[7.6, 0, 4.6]} b={[7.6, 2.3, 4.6]} r={0.04} m={m.woodD} sq />
    <Tb a={[8.6, 0, 4.6]} b={[8.6, 2.3, 4.6]} r={0.04} m={m.woodD} sq />
    <M m={m.sign} p={[7.8, 2.6, 4.6]} s={[2.2, 0.85, 0.08]} sh={false} rc={false} />
    <Camel m={m} p={[-2.5, 0, -1]} ry={0.3} />
    <Oasis m={m} p={[4.5, 0, -2.5]} />
    <Tent m={m} p={[-5.5, 0, 2.5]} ry={-0.4} />
    <Campfire m={m} p={[0.8, 0, 3.0]} />
  </group>
);
