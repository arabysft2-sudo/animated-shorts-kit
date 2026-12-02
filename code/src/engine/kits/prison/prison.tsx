import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawPlaque, drawDay, drawAsphalt} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {CellDoor, BunkBed, CellTable, Bucket} from './furniture';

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
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const mats = {
    floor: toon({map: drawAsphalt('#5f5f5c')}),
    wall: toon({map: drawBrick('#7d6a58', '#c9bfa8')}),
    wood: wd('#6e4a2a', {planks: 4, seed: 3}),
    woodD: wd('#4a2f1c', {planks: 3, seed: 4}),
    iron: toon({color: '#2e2a33'}),
    ironD: toon({color: '#1c1a20'}),
    brass: toon({color: '#b8864e'}),
    cream: toon({color: '#e8e2d2'}),
    sheet: toon({color: '#d8d2c4'}),
    blanket: toon({color: '#5a5f66'}),
    tin: toon({color: '#b8bcc0'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    sign: plq([['CELL 13', 2, '#f6e7b4']], {w: 512, h: 192, bg: '#1c1a22', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const BarredWin: React.FC<{m: Mats}> = ({m}) => (
  <group position={[0, 2.45, -2.94]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.4, 1.0, 1]} />
    <M m={m.woodD} p={[0, 0.5, 0.02]} s={[1.5, 0.1, 0.04]} />
    <M m={m.woodD} p={[0, -0.5, 0.02]} s={[1.5, 0.1, 0.04]} />
    <M m={m.woodD} p={[-0.7, 0, 0.02]} s={[0.1, 1.0, 0.04]} />
    <M m={m.woodD} p={[0.7, 0, 0.02]} s={[0.1, 1.0, 0.04]} />
    {[-0.5, -0.25, 0, 0.25, 0.5].map((x) => (
      <M key={x} m={m.iron} p={[x, 0, 0.04]} s={[0.05, 1.0, 0.05]} />
    ))}
    <M m={m.iron} p={[0, 0, 0.04]} s={[1.4, 0.05, 0.05]} />
  </group>
);

export const Prison: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} r={[-PI / 2, 0, 0]} s={[10, 6, 1]} />
    <M g={plane} m={m.cream} p={[0, 3.5, 0]} r={[PI / 2, 0, 0]} s={[10, 6, 1]} />
    <M m={m.wall} p={[0, 1.75, -3]} s={[10, 3.5, 0.1]} />
    <M m={m.wall} p={[-5, 1.75, 0]} s={[0.1, 3.5, 6]} />
    <M m={m.wall} p={[5, 1.75, 0]} s={[0.1, 3.5, 6]} />
    <M m={m.wall} p={[-3.1, 1.75, 3]} s={[3.8, 3.5, 0.1]} />
    <M m={m.wall} p={[3.1, 1.75, 3]} s={[3.8, 3.5, 0.1]} />
    <M m={m.wall} p={[0, 2.85, 3]} s={[2.4, 1.3, 0.1]} />
    {[-3, 0, 3].map((x) => (
      <M key={x} m={m.woodD} p={[x, 3.42, 0]} s={[0.15, 0.15, 6]} />
    ))}
    <BarredWin m={m} />
    <M g={box} m={m.sign} p={[0, 2.75, 2.94]} s={[1.8, 0.6, 0.05]} sh={false} rc={false} />
    <Tb a={[0, 3.5, 0]} b={[0, 3.25, 0]} r={0.015} m={m.ironD} />
    <M g={sph} m={m.lamp} p={[0, 3.12, 0]} s={[0.12, 0.12, 0.12]} sh={false} />
    <Tb a={[0.2, 3.0, 0]} b={[0.2, 3.28, 0]} r={0.012} m={m.iron} />
    <Tb a={[-0.2, 3.0, 0]} b={[-0.2, 3.28, 0]} r={0.012} m={m.iron} />
    <Tb a={[0, 3.0, 0.2]} b={[0, 3.28, 0.2]} r={0.012} m={m.iron} />
    <Tb a={[0, 3.0, -0.2]} b={[0, 3.28, -0.2]} r={0.012} m={m.iron} />
    <M g={cyl} m={m.iron} p={[0, 3.0, 0]} s={[0.2, 0.02, 0.2]} />
    <Tb a={[-5, 1.05, 2.0]} b={[-1.2, 1.05, 2.0]} r={0.03} m={m.iron} sq />
    <Tb a={[1.2, 1.05, 2.0]} b={[5, 1.05, 2.0]} r={0.03} m={m.iron} sq />
    <Tb a={[-5, 0.08, 2.0]} b={[-1.2, 0.08, 2.0]} r={0.03} m={m.iron} sq />
    <Tb a={[1.2, 0.08, 2.0]} b={[5, 0.08, 2.0]} r={0.03} m={m.iron} sq />
    {[-4.8, -4.4, -4.0, -3.6, -3.2, -2.8, -2.4, -2.0, -1.6, 1.6, 2.0, 2.4, 2.8, 3.2, 3.6, 4.0, 4.4, 4.8].map((x) => (
      <Tb key={x} a={[x, 0.08, 2.0]} b={[x, 1.05, 2.0]} r={0.018} m={m.iron} />
    ))}
    <CellDoor m={m} p={[-3.2, 0, -0.6]} />
    <BunkBed m={m} p={[-4.5, 0, -1.9]} />
    <CellTable m={m} p={[2.6, 0, -2.0]} />
    <Bucket m={m} p={[4.5, 0, -2.55]} />
  </group>
);
