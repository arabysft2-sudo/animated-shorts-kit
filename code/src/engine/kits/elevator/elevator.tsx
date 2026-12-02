import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawTiles, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {ButtonPanel, Handrail, Mirror, Bench} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1);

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
    floor: toon({map: drawTiles()}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    wall: toon({color: '#9aa5ad'}),
    steel: toon({color: '#c8d2d6'}),
    steelD: toon({color: '#8b979e'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    cream: toon({color: '#f4ecd2'}),
    red: toon({color: '#c8432a'}),
    mirror: new THREE.MeshBasicMaterial({color: new THREE.Color(1.15, 1.25, 1.3), toneMapped: true}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    indicator: plq([['3', 2, '#e9b64a']], {w: 256, h: 128, bg: '#1c1a22', border: '#e9b64a'}),
    plaque: plq([['MAX 8 PERSONS', 2, '#f6e7b4'], ['1200 KG', 1, '#e9b64a']], {w: 512, h: 192, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Elevator: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[2, 2, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 2.4, 0]} s={[2, 2, 1]} r={[PI / 2, 0, 0]} />
    <M m={m.wall} p={[0, 1.2, -1]} s={[2, 2.4, 0.1]} />
    <M m={m.wall} p={[-1, 1.2, 0]} s={[0.1, 2.4, 2]} />
    <M m={m.wall} p={[1, 1.2, 0]} s={[0.1, 2.4, 2]} />
    <M m={m.wall} p={[-0.725, 1.2, 1]} s={[0.55, 2.4, 0.1]} />
    <M m={m.wall} p={[0.725, 1.2, 1]} s={[0.55, 2.4, 0.1]} />
    <M m={m.wall} p={[0, 2.25, 1]} s={[0.9, 0.3, 0.1]} />
    <M m={m.steel} p={[-0.225, 1.05, 0.98]} s={[0.45, 2.1, 0.04]} />
    <M m={m.steel} p={[0.225, 1.05, 0.98]} s={[0.45, 2.1, 0.04]} />
    <M m={m.steelD} p={[-0.225, 1.05, 0.965]} s={[0.06, 1.9, 0.01]} />
    <M m={m.steelD} p={[0.225, 1.05, 0.965]} s={[0.06, 1.9, 0.01]} />
    <M m={m.iron} p={[0, 1.05, 0.975]} s={[0.02, 2.1, 0.01]} />
    <M m={m.brass} p={[-0.47, 1.05, 1.0]} s={[0.04, 2.1, 0.06]} />
    <M m={m.brass} p={[0.47, 1.05, 1.0]} s={[0.04, 2.1, 0.06]} />
    <M m={m.brass} p={[0, 2.12, 1.0]} s={[0.98, 0.04, 0.06]} />
    <M m={m.indicator} p={[0, 2.32, 0.96]} s={[0.5, 0.16, 0.04]} />
    <M g={plane} m={m.indicator} p={[0, 2.32, 0.935]} s={[0.5, 0.16, 1]} r={[0, PI, 0]} rc={false} sh={false} />
    <M m={m.lamp} p={[0, 2.38, 0]} s={[0.9, 0.02, 0.5]} rc={false} sh={false} />
    <M m={m.iron} p={[0, 2.395, 0]} s={[1.0, 0.02, 0.6]} />
    <M m={m.plaque} p={[0, 1.7, -0.94]} s={[0.7, 0.25, 0.05]} rc={false} sh={false} />
    <ButtonPanel m={m} p={[0.82, 0, 0.35]} ry={-PI / 2} />
    <Handrail m={m} p={[0, 0, -0.88]} />
    <Mirror m={m} p={[-0.92, 0, 0]} />
    <Bench m={m} p={[-0.6, 0, -0.78]} />
  </group>
);
