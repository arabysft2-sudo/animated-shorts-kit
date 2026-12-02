import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSidewalk, drawBrick, drawSkyBack, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {WaterTank, AcUnit, Antenna, Bench, Clothesline} from './furniture';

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
    slab: toon({map: drawSidewalk()}),
    brick: toon({map: drawBrick('#a8583a')}),
    parapet: toon({color: '#cbb9a0'}),
    shed: toon({map: drawBrick('#8f6b4a')}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    iron: toon({color: '#2e2a33'}),
    brass: toon({color: '#b8864e'}),
    tankRed: toon({color: '#d84a2a'}),
    tankWhite: toon({color: '#f2efe6'}),
    acGrey: toon({color: '#9aa0a6'}),
    sky: toon({map: drawSkyBack()}),
    laundryBlue: toon({color: '#5b8fb5'}),
    laundryWhite: toon({color: '#fdf9f6'}),
    laundryYellow: toon({color: '#e9b64a'}),
    laundryRed: toon({color: '#c8432a'}),
    laundryGreen: toon({color: '#4d8f5a'}),
    sign: plq([['ROOFTOP', 2, '#f6e7b4']], {w: 1024, h: 256, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const parapets: V3[] = [
  [0, 0.55, -4.375],
  [0, 0.55, 4.375],
  [-5.875, 0.55, 0],
  [5.875, 0.55, 0],
];
const parapetSizes: V3[] = [
  [12, 1.1, 0.25],
  [12, 1.1, 0.25],
  [0.25, 1.1, 8.5],
  [0.25, 1.1, 8.5],
];

export const Rooftop: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.slab} p={[0, 0, 0]} s={[12, 9, 1]} r={[-PI / 2, 0, 0]} />

    {parapets.map((p, i) => (
      <M key={i} m={m.parapet} p={p} s={parapetSizes[i]} />
    ))}

    {parapets.map((p, i) => (
      <M key={'rail-' + i} m={m.iron} p={[p[0], 1.12, p[2]]}
        s={[parapetSizes[i][0] + 0.04, 0.06, parapetSizes[i][2] + 0.04]} />
    ))}

    <M g={plane} m={m.sky} p={[0, 2.0, -4.49]} s={[12, 4, 1]} />

    <M m={m.shed} p={[-4.4, 1.25, -3.4]} s={[2.4, 2.5, 1.8]} />
    <M g={box} m={m.parapet} p={[-4.4, 2.56, -3.4]} s={[2.6, 0.12, 2.0]} />

    <M m={m.woodD} p={[-4.4, 1.0, -2.46]} s={[0.95, 2.0, 0.08]} />
    <M g={cyl} m={m.brass} p={[-4.05, 1.0, -2.40]} r={[PI / 2, 0, 0]} s={[0.05, 0.05, 0.05]} />

    <M g={box} m={m.sign} p={[-4.4, 2.25, -2.48]} s={[1.2, 0.4, 0.05]} />

    <WaterTank m={m} p={[-1.2, 0, -3.2]} />
    <AcUnit m={m} p={[2.2, 0, -3.6]} />
    <AcUnit m={m} p={[3.4, 0, -3.6]} />
    <Antenna m={m} p={[5.3, 0, -3.8]} />
    <Bench m={m} p={[1.6, 0, 1.8]} ry={PI} />
    <Clothesline m={m} p={[-3.4, 0, 2.6]} />
  </group>
);
