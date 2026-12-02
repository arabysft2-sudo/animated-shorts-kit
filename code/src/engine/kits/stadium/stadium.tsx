import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawAsphalt, drawSidewalk, drawSky, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Goal, Trophy, Floodlight, Scoreboard, CornerFlag} from './furniture';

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
  const mats = {
    track: toon({map: drawAsphalt()}),
    pitch: toon({color: '#3f9e4d'}),
    pitchLight: toon({color: '#57b25e'}),
    line: toon({color: '#f2efe6'}),
    concrete: toon({map: drawSidewalk()}),
    sky: new THREE.MeshBasicMaterial({map: drawSky('#1a3a6e', '#7fb2e0')}),
    stand: toon({color: '#8a8f96'}),
    standB: toon({color: '#6e747c'}),
    standC: toon({color: '#aab0b8'}),
    crowdA: toon({color: '#c8432a'}),
    crowdB: toon({color: '#f4ecd2'}),
    crowdC: toon({color: '#2f5d8a'}),
    crowdD: toon({color: '#e9b64a'}),
    iron: toon({color: '#2e2a33'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    gold: toon({color: '#e9b64a'}),
    white: toon({color: '#f2efe6'}),
    net: toon({color: '#d8e8d8'}),
    lampGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    board: toon({color: '#1c2a3a'}),
    boardFace: toon({map: drawPlaque([['HOME  2 - 1  AWAY', 2, '#f6e7b4'], ['90:00', 1, '#e9b64a']], {w: 1024, h: 512, bg: '#1c2a3a', border: '#e9b64a'}), emissive: '#3a2410'}),
    sign: toon({map: drawPlaque([['STADIUM', 2, '#f6e7b4']], {w: 1024, h: 256, bg: '#27493f', border: '#e9b64a'}), emissive: '#3a2410'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Stadium: React.FC<{m: Mats; f?: number}> = ({m}) => {
  const crowdCols = [m.crowdA, m.crowdB, m.crowdC, m.crowdD];
  const far = [
    [-7.5, 0.95, -5.6, 0], [-6, 0.95, -5.6, 1], [-4.5, 0.95, -5.6, 2], [-3, 0.95, -5.6, 3], [-1.5, 0.95, -5.6, 0], [0, 0.95, -5.6, 1], [1.5, 0.95, -5.6, 2], [3, 0.95, -5.6, 3], [4.5, 0.95, -5.6, 0], [6, 0.95, -5.6, 1], [7.5, 0.95, -5.6, 2],
    [-7, 2.05, -6.2, 3], [-5, 2.05, -6.2, 0], [-3, 2.05, -6.2, 1], [-1, 2.05, -6.2, 2], [1, 2.05, -6.2, 3], [3, 2.05, -6.2, 0], [5, 2.05, -6.2, 1], [7, 2.05, -6.2, 2],
    [-6, 3.25, -6.8, 3], [-3, 3.25, -6.8, 0], [0, 3.25, -6.8, 1], [3, 3.25, -6.8, 2], [6, 3.25, -6.8, 3],
  ];
  const side: number[][] = [-8.6, 8.6].flatMap((x, xi) => [-4, -2, 0, 2, 4].map((z, zi) => [x, 0.95, z, (xi * 5 + zi) % 4]));

  return (
    <group position={[0, 0, 0]} scale={[1, 1, 1]}>
      <M g={plane} m={m.track} p={[0, 0, 0]} s={[20, 14, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.pitch} p={[0, 0.01, 0]} s={[12, 7, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.pitchLight} p={[-3, 0.015, 0]} s={[3, 7, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.pitchLight} p={[3, 0.015, 0]} s={[3, 7, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.line} p={[0, 0.02, 0]} s={[0.12, 7, 1]} r={[-PI / 2, 0, 0]} />
      <M g={circ} m={m.line} p={[0, 0.02, 0]} s={[1.0, 1.0, 1]} r={[-PI / 2, 0, 0]} />
      <M g={circ} m={m.pitch} p={[0, 0.025, 0]} s={[0.88, 0.88, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.line} p={[-5.1, 0.02, 1.6]} s={[1.8, 0.12, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.line} p={[-5.1, 0.02, -1.6]} s={[1.8, 0.12, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.line} p={[-6, 0.02, 0]} s={[0.12, 3.2, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.line} p={[5.1, 0.02, 1.6]} s={[1.8, 0.12, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.line} p={[5.1, 0.02, -1.6]} s={[1.8, 0.12, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.line} p={[6, 0.02, 0]} s={[0.12, 3.2, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.sky} p={[0, 4, -7]} s={[22, 9, 1]} sh={false} rc={false} />
      <M g={box} m={m.stand} p={[0, 0.4, -5.6]} s={[16, 0.8, 0.8]} />
      <M g={box} m={m.standB} p={[0, 1.2, -6.2]} s={[16, 1.6, 0.8]} />
      <M g={box} m={m.standC} p={[0, 2.0, -6.8]} s={[16, 2.4, 0.8]} />
      <M g={box} m={m.standB} p={[-8.6, 0.4, 0]} s={[0.8, 0.8, 10]} />
      <M g={box} m={m.standC} p={[-9.3, 1.2, 0]} s={[0.8, 1.6, 10]} />
      <M g={box} m={m.standB} p={[8.6, 0.4, 0]} s={[0.8, 0.8, 10]} />
      <M g={box} m={m.standC} p={[9.3, 1.2, 0]} s={[0.8, 1.6, 10]} />
      {far.map(([x, y, z, ci]) => <M key={`f${x},${y},${z}`} g={sph} m={crowdCols[ci]} p={[x, y, z]} s={[0.14, 0.14, 0.14]} />)}
      {side.map(([x, y, z, ci]) => <M key={`s${x},${y},${z}`} g={sph} m={crowdCols[ci]} p={[x, y, z]} s={[0.14, 0.14, 0.14]} />)}
      <M g={box} m={m.sign} p={[0, 4.6, -6.9]} s={[4.5, 1.1, 0.08]} sh={false} rc={false} />
      <Goal m={m} p={[-6, 0, 0]} ry={PI / 2} />
      <Goal m={m} p={[6, 0, 0]} ry={-PI / 2} />
      <Trophy m={m} p={[0, 0, 0]} />
      <Floodlight m={m} p={[-8.5, 0, 5.5]} />
      <Floodlight m={m} p={[8.5, 0, 5.5]} />
      <Floodlight m={m} p={[-7.8, 0, -5.0]} />
      <Floodlight m={m} p={[7.8, 0, -5.0]} />
      <Scoreboard m={m} p={[6.5, 0, -6.2]} />
      <CornerFlag m={m} p={[-6, 0, -3.5]} />
      <CornerFlag m={m} p={[6, 0, -3.5]} />
      <CornerFlag m={m} p={[-6, 0, 3.5]} />
      <CornerFlag m={m} p={[6, 0, 3.5]} />
    </group>
  );
};
