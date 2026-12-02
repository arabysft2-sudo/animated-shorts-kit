import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawPlaque, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Barn, Windmill, HayBale, Cow, Chicken} from './furniture';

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
    grass: toon({color: '#5d9a4a'}),
    dirt: toon({color: '#a08050'}),
    soil: toon({color: '#5a3a22'}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    barnRed: toon({color: '#c8432a'}),
    trim: toon({color: '#f4ecd2'}),
    roof: toon({color: '#5a3a2e'}),
    iron: toon({color: '#2e2a33'}),
    hay: toon({color: '#e0b64a'}),
    cowWhite: toon({color: '#f2efe6'}),
    cowBlack: toon({color: '#241726'}),
    leaf: toon({color: '#4d8f5a'}),
    crop: toon({color: '#6faf3f'}),
    cream: toon({color: '#f4ecd2'}),
    red: toon({color: '#c8432a'}),
    orange: toon({color: '#e07b2a'}),
    sign: plq([['FARM', 2, '#f6e7b4'], ['EST. 1924', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const fenceXs: number[] = [];
for (let x = -8.6; x <= 8.6; x += 0.9) { if (Math.abs(x) >= 1.2) fenceXs.push(x); }

const gardenZs = [-4.2, -3.3, -2.4, -1.5];
const cropXs = [5.4, 5.9, 6.4, 6.9, 7.4, 7.9];

export const Farm: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.grass} p={[0, 0, 0]} s={[18, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.dirt} p={[0, 0.01, 2.2]} s={[2.4, 7.6, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sky} p={[0, 3.4, -6.5]} s={[24, 7, 1]} sh={false} rc={false} />

    {fenceXs.map((x) => (
      <M key={x} g={box} m={m.woodD} p={[x, 0.45, 4.6]} s={[0.08, 0.9, 0.08]} />
    ))}
    {[-4.9, 4.9].map((cx) => (
      <React.Fragment key={cx}>
        <M g={box} m={m.wood} p={[cx, 0.35, 4.6]} s={[7.4, 0.06, 0.08]} />
        <M g={box} m={m.wood} p={[cx, 0.70, 4.6]} s={[7.4, 0.06, 0.08]} />
      </React.Fragment>
    ))}

    {gardenZs.map((gz) => (
      <M key={gz} g={box} m={m.soil} p={[6.6, 0.07, gz]} s={[3.0, 0.14, 0.5]} />
    ))}
    {gardenZs.map((gz, zi) =>
      cropXs.map((cx) => (
        <M key={`${zi}-${cx}`} g={sph} m={m.crop} p={[cx, 0.22, gz]} s={[0.09, 0.09, 0.09]} />
      ))
    )}

    <Tb a={[-0.9, 0, 4.6]} b={[-0.9, 2.1, 4.6]} r={0.03} m={m.iron} />
    <Tb a={[0.9, 0, 4.6]} b={[0.9, 2.1, 4.6]} r={0.03} m={m.iron} />
    <M g={box} m={m.sign} p={[0, 2.5, 4.6]} s={[2.6, 0.9, 0.08]} />

    <Barn m={m} p={[-4.8, 0, -3.6]} />
    <Windmill m={m} p={[0.2, 0, -4.6]} />
    <HayBale m={m} p={[5.5, 0, 1.2]} ry={0.3} />
    <HayBale m={m} p={[6.6, 0, 2.4]} ry={-0.4} />
    <HayBale m={m} p={[6.05, 1.65, 1.8]} ry={0.1} />
    <Cow m={m} p={[2.5, 0, -0.5]} ry={-0.6} />
    <Chicken m={m} p={[-2.5, 0, -0.8]} ry={0.4} />
    <Chicken m={m} p={[-1.8, 0, -0.2]} ry={-0.8} />
    <Chicken m={m} p={[-3.2, 0, 0.3]} ry={1.2} />
  </group>
);
