import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawAsphalt, drawSkyBack, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Crane, CementMixer, BrickPile, Barrier} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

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
  const br = (c: string, rx = 1, ry = 1) => { const t = drawBrick(c); t.repeat.set(rx, ry); return toon({map: t}); };
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const mats = {
    dirt: toon({map: (() => { const t = drawAsphalt('#8a6a48'); t.repeat.set(7, 5); return t; })()}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    brick: br('#b9552f', 4, 2),
    concrete: toon({color: '#9a938a'}),
    concreteD: toon({color: '#6e6860'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    iron: toon({color: '#2e2a33'}),
    yellow: toon({color: '#f2b234'}),
    yellowD: toon({color: '#d08a1e'}),
    red: toon({color: '#c8432a'}),
    cream: toon({color: '#f4ecd2'}),
    sign: plq([['CONSTRUCTION', 2, '#f6e7b4'], ['DANGER — KEEP OUT', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Construction: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.sky} p={[0, 4, -6.2]} s={[22, 8, 1]} sh={false} rc={false} />
    <M g={plane} m={m.dirt} p={[0, 0, 0]} s={[18, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.brick} p={[1.5, 1.1, -4.6]} s={[6, 2.2, 0.4]} />
    <M m={m.brick} p={[-0.5, 2.6, -4.6]} s={[2, 0.8, 0.4]} />
    <M m={m.concrete} p={[-1.5, 1.5, -4.6]} s={[0.5, 3.0, 0.5]} />
    <M m={m.concrete} p={[4.5, 1.5, -4.6]} s={[0.5, 3.0, 0.5]} />
    {[0, 1.5, 3, 4.5].map(x => <Tb key={x} a={[x, 0, -3.9]} b={[x, 3.2, -3.9]} r={0.05} m={m.woodD} sq={true} />)}
    <Tb a={[0, 1.6, -3.9]} b={[4.5, 1.6, -3.9]} r={0.03} m={m.woodD} sq={true} />
    <Tb a={[0, 3.2, -3.9]} b={[4.5, 3.2, -3.9]} r={0.03} m={m.woodD} sq={true} />
    <M m={m.woodD} p={[2.25, 1.6, -3.9]} s={[4.5, 0.08, 0.6]} />
    <M m={m.woodD} p={[2.25, 3.2, -3.9]} s={[4.5, 0.08, 0.6]} />
    <M g={sph} m={m.dirt} p={[-7.5, 0.25, 2.5]} s={[1.2, 0.5, 1.0]} />
    <M g={sph} m={m.dirt} p={[3.0, 0.2, 3.8]} s={[0.9, 0.4, 0.8]} />
    {[-4, -2, 0, 2, 4].map(x => <Barrier key={x} m={m} p={[x, 0, 3.5]} />)}
    <Tb a={[7.2, 0, 3.0]} b={[7.2, 2.4, 3.0]} r={0.03} m={m.iron} sq={true} />
    <Tb a={[8.8, 0, 3.0]} b={[8.8, 2.4, 3.0]} r={0.03} m={m.iron} sq={true} />
    <M m={m.sign} p={[8.0, 2.7, 3.0]} s={[2.0, 0.8, 0.06]} sh={false} rc={false} />
    <Crane m={m} p={[-6.5, 0, -3.5]} />
    <CementMixer m={m} p={[5.5, 0, -2.0]} />
    <BrickPile m={m} p={[6.5, 0, 1.5]} />
    <BrickPile m={m} p={[-2.0, 0, 2.5]} />
  </group>
);
