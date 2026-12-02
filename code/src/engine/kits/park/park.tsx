import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawPlaque, drawSidewalk, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Fountain, Bench, Tree, FlowerBed, Lamp} from './furniture';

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
    grass: toon({color: '#5a9a4a'}),
    path: toon({map: (() => { const t = drawSidewalk(); t.repeat.set(1, 3); return t; })()}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), fog: false}),
    stone: toon({color: '#b9b3a8'}),
    stoneD: toon({color: '#8a8478'}),
    iron: toon({color: '#2e2a33'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    water: toon({color: '#5b8fb5'}),
    leaf: toon({color: '#3f7a3a'}),
    leafD: toon({color: '#2f5e2e'}),
    flowerR: toon({color: '#c8432a'}),
    flowerY: toon({color: '#e9c33c'}),
    flowerP: toon({color: '#d97a9a'}),
    soil: toon({color: '#4a3220'}),
    brass: toon({color: '#b8864e'}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    sign: plq([['PUBLIC PARK', 2, '#f6e7b4'], ['EST. 1924', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Park: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.grass} p={[0, 0, 0]} s={[16, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.sky} p={[0, 3.4, -6.5]} s={[34, 10, 1]} sh={false} rc={false} />

    <M g={plane} m={m.path} p={[0.9, 0.01, 4.2]} s={[1.6, 3.6, 1]} r={[-PI / 2, 0, 0.18]} />
    <M g={plane} m={m.path} p={[-0.6, 0.01, 1.2]} s={[1.6, 3.4, 1]} r={[-PI / 2, 0, -0.15]} />
    <M g={plane} m={m.path} p={[0, 0.01, -1.6]} s={[1.6, 2.4, 1]} r={[-PI / 2, 0, 0]} />

    <Fountain m={m} p={[0, 0, -2.6]} />

    <Bench m={m} p={[-2.4, 0, 0.6]} ry={0.5} />
    <Bench m={m} p={[2.4, 0, 0.6]} ry={-0.5} />
    <Bench m={m} p={[5.6, 0, -4.6]} ry={PI} />

    {[[-6.8, -4.6], [6.8, -4.6], [-7.2, 2.2], [7.3, 0.6], [-5.4, 4.8], [6.9, 5.3]].map(([x, z], i) => <Tree key={i} m={m} p={[x, 0, z]} />)}

    <FlowerBed m={m} p={[-4.2, 0, -3.4]} ry={0.3} />
    <FlowerBed m={m} p={[4.2, 0, -3.4]} ry={-0.3} />

    <Lamp m={m} p={[1.9, 0, 2.6]} />
    <Lamp m={m} p={[-1.9, 0, 2.6]} />

    <M g={cyl} m={m.stoneD} p={[5.8, 0.04, 3.6]} s={[1.4, 0.08, 1.4]} />
    <M g={circ} m={m.water} p={[5.8, 0.09, 3.6]} s={[1.25, 1.25, 1]} r={[-PI / 2, 0, 0]} sh={false} />

    <Tb a={[1.1, 0, 5.6]} b={[1.1, 2.4, 5.6]} r={0.04} m={m.iron} sq />
    <Tb a={[-1.1, 0, 5.6]} b={[-1.1, 2.4, 5.6]} r={0.04} m={m.iron} sq />
    <M m={m.sign} p={[0, 2.7, 5.6]} s={[2.6, 0.9, 0.08]} sh={false} rc={false} />
  </group>
);