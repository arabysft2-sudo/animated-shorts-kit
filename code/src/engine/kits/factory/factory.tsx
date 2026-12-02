import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawPlaque, drawDial, drawCrate, drawPegboard, drawAsphalt} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {PressMachine, Workbench, ControlPanel, Crate, ToolWall} from './furniture';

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
    floor: toon({map: drawAsphalt('#6f7178')}),
    wall: toon({map: drawBrick('#9a5a3a', '#cbb98f')}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    steel: toon({color: '#8b95a1'}),
    steelD: toon({color: '#5a636e'}),
    iron: toon({color: '#2e2a33'}),
    yellow: toon({color: '#e8a81c'}),
    red: toon({color: '#c8432a'}),
    cream: toon({color: '#f4ecd2'}),
    belt: toon({color: '#33302e'}),
    cardboard: toon({color: '#c9a86a'}),
    barrelTeal: toon({color: '#3f7a72'}),
    barrelRust: toon({color: '#a85a2a'}),
    crate: toon({map: drawCrate()}),
    peg: toon({map: drawPegboard()}),
    dial: toon({map: drawDial()}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    sign: plq([['FACTORY', 2, '#f6e7b4'], ['EST. 1924', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#2e2a33', border: '#e8a81c'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const BARRELS: [number, number][] = [[7.3, 3.6], [7.3, 4.4], [6.4, 4.3]];

export const Factory: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[16, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.steelD} p={[0, 4.5, 0]} s={[16, 10, 1]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 2.25, -5]} s={[16, 4.5, 0.1]} />
    <M g={box} m={m.wall} p={[-8, 2.25, 0]} s={[0.1, 4.5, 10]} />
    <M g={box} m={m.wall} p={[8, 2.25, 0]} s={[0.1, 4.5, 10]} />
    <M g={box} m={m.wall} p={[-4.6, 2.25, 5]} s={[6.8, 4.5, 0.1]} />
    <M g={box} m={m.wall} p={[4.6, 2.25, 5]} s={[6.8, 4.5, 0.1]} />
    <M g={box} m={m.wall} p={[0, 3.75, 5]} s={[2.4, 1.5, 0.1]} />
    {[-6, -2, 2, 6].map((x) => <M key={x} g={box} m={m.steelD} p={[x, 4.3, 0]} s={[0.25, 0.3, 10]} />)}
    <Tb a={[-7.5, 3.6, -4.9]} b={[7.5, 3.6, -4.9]} r={0.06} m={m.steel} />
    <Tb a={[-7.5, 3.85, -4.9]} b={[7.5, 3.85, -4.9]} r={0.06} m={m.steel} />
    <Tb a={[-7.5, 3.85, -4.9]} b={[-7.5, 0, -4.9]} r={0.06} m={m.steel} />
    <Tb a={[7.5, 3.85, -4.9]} b={[7.5, 0, -4.9]} r={0.06} m={m.steel} />
    {[-4, 0, 4].map((x) => (
      <group key={x} position={[x, 0, 0]}>
        <Tb a={[0, 4.5, 0]} b={[0, 3.5, 0]} r={0.015} m={m.iron} />
        <M g={cyl} m={m.steelD} p={[0, 3.4, 0]} s={[0.35, 0.25, 0.35]} />
        <M g={cyl} m={m.lamp} p={[0, 3.28, 0]} s={[0.09, 0.12, 0.09]} />
      </group>
    ))}
    <M g={box} m={m.belt} p={[5.8, 0.85, -0.5]} s={[1.0, 0.12, 6.0]} />
    {[ [5.45, -3.0], [6.15, -3.0], [5.45, 2.0], [6.15, 2.0] ].map(([px, pz]) => (
      <M key={`${px}-${pz}`} g={box} m={m.iron} p={[px, 0.4, pz]} s={[0.08, 0.8, 0.08]} />
    ))}
    {[-3, -2, -1, 0, 1, 2].map((z) => (
      <M key={z} g={cyl} m={m.steel} p={[5.8, 0.85, z]} s={[0.1, 1.0, 0.1]} r={[0, 0, PI / 2]} />
    ))}
    <M g={box} m={m.cardboard} p={[5.8, 1.15, -2.5]} s={[0.6, 0.4, 0.6]} />
    <M g={box} m={m.cardboard} p={[5.8, 1.1, 0.5]} s={[0.5, 0.3, 0.5]} />
    <M g={box} m={m.sign} p={[0, 3.6, 4.94]} s={[3.0, 1.0, 0.05]} />
    {BARRELS.map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <M g={cyl} m={i === 2 ? m.barrelRust : m.barrelTeal} p={[0, 0.45, 0]} s={[0.35, 0.9, 0.35]} />
        <M g={cyl} m={m.steel} p={[0, 0.75, 0]} s={[0.36, 0.06, 0.36]} />
      </group>
    ))}
    <PressMachine m={m} p={[-4.5, 0, -3.2]} />
    <Workbench m={m} p={[2.5, 0, -4.3]} />
    <ControlPanel m={m} p={[7.5, 0, -2.0]} ry={-PI / 2} />
    <ToolWall m={m} p={[0.8, 0, -4.93]} />
    <Crate m={m} p={[-7.2, 0, 3.5]} />
    <Crate m={m} p={[-7.2, 0.8, 3.5]} />
    <Crate m={m} p={[5.8, 0, 3.6]} />
  </group>
);
