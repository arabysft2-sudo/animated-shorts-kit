import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawPlaque, drawSidewalk, drawSkyBack, drawAwning, drawValance, drawCrate, drawBurlap, drawBrick} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Stall, Crate, Well, Cart, Sack} from './furniture';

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
    pave: toon({map: (() => { const t = drawSidewalk(); t.repeat.set(7, 5); return t; })()}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    crate: toon({map: drawCrate()}),
    awning: toon({map: drawAwning(), side: THREE.DoubleSide}),
    valance: toon({map: drawValance(), side: THREE.DoubleSide, transparent: true, alphaTest: 0.5}),
    stone: toon({color: '#b9b3a8'}),
    stoneD: toon({color: '#8a8478'}),
    iron: toon({color: '#2e2a33'}),
    burlap: toon({map: drawBurlap()}),
    cream: toon({color: '#f4ecd2'}),
    apple: toon({color: '#c8432a'}),
    orange: toon({color: '#e07b2a'}),
    lemon: toon({color: '#e9c33c'}),
    grape: toon({color: '#6b4a8a'}),
    melon: toon({color: '#4d8f5a'}),
    water: toon({color: '#5b8fb5'}),
    sign: plq([['MARKET', 2, '#f6e7b4'], ['PLACE DU MARCHÉ', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    brick: toon({map: drawBrick()}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const CRATES: [number, number, number][] = [[-2.2, -2.2, 0.3], [1.6, -3.0, -0.2], [-5.6, -1.2, 0.5], [1.2, 2.8, 0.9]];
const SACKS: [number, number][] = [[3.4, 2.6], [-3.2, 2.5], [5.4, -1.6]];

export const Market: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.pave} p={[0, 0, 0]} s={[14, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sky} p={[0, 6, -5.5]} s={[30, 12, 1]} sh={false} rc={false} />
    <M g={box} m={m.stoneD} p={[0, 0.06, 4.85]} s={[14, 0.12, 0.3]} />
    <Tb a={[-1.2, 0, -4.7]} b={[-1.2, 2.6, -4.7]} r={0.04} m={m.iron} sq />
    <Tb a={[1.2, 0, -4.7]} b={[1.2, 2.6, -4.7]} r={0.04} m={m.iron} sq />
    <M g={box} m={m.sign} p={[0, 2.9, -4.7]} s={[2.8, 1.0, 0.08]} sh={false} rc={false} />
    <Stall m={m} p={[-4.3, 0, -3.6]} ry={0} main />
    <Stall m={m} p={[4.3, 0, -3.6]} ry={0} />
    <Stall m={m} p={[-6.0, 0, 0.8]} ry={PI / 2} />
    <Stall m={m} p={[6.0, 0, 0.8]} ry={-PI / 2} />
    <Well m={m} p={[0, 0, -0.3]} />
    {CRATES.map(([x, z, ry]) => <Crate m={m} p={[x, 0, z]} ry={ry} key={x} />)}
    {SACKS.map(([x, z]) => <Sack m={m} p={[x, 0, z]} key={x} />)}
    <Cart m={m} p={[2.8, 0, 1.8]} ry={-0.4} />
    <M g={box} m={m.brick} p={[-6.1, 0.45, -4.7]} s={[1.8, 0.9, 0.3]} />
    <M g={box} m={m.brick} p={[6.1, 0.45, -4.7]} s={[1.8, 0.9, 0.3]} />
  </group>
);
