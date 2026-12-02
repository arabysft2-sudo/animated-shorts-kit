import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './theater';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const SEATS: number[] = [-6, -4.6, -3.2, -1.8, 1.8, 3.2, 4.6, 6];
const LEGS: [number, number][] = [[-0.9, -0.55], [-0.9, 0.55], [0.9, 0]];

export const StageCurtains: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.velvet} p={[0, 3.6, 0]} s={[11.6, 0.9, 0.25]} />
    <M g={box} m={m.gold} p={[0, 3.18, 0.14]} s={[11.6, 0.08, 0.04]} />
    <M g={box} m={m.velvet} p={[-3.9, 1.6, 0]} s={[3.8, 3.2, 0.25]} />
    <M g={box} m={m.velvet} p={[3.9, 1.6, 0]} s={[3.8, 3.2, 0.25]} />
    <M g={box} m={m.velvet} p={[-1.2, 1.6, 0.05]} s={[2.0, 3.2, 0.25]} />
    <M g={box} m={m.velvet} p={[1.2, 1.6, 0.05]} s={[2.0, 3.2, 0.25]} />
    <M g={box} m={m.velvetD} p={[0, 1.6, -0.15]} s={[11.6, 3.2, 0.1]} />
    <M g={box} m={m.gold} p={[-2.3, 1.2, 0.145]} s={[0.5, 0.12, 0.04]} />
    <M g={box} m={m.gold} p={[2.3, 1.2, 0.145]} s={[0.5, 0.12, 0.04]} />
    {[-5.3, -4.6, -3.9, -3.2, -2.5, 5.3, 4.6, 3.9, 3.2, 2.5].map((x, i) => (
      <M key={i} g={box} m={m.velvetD} p={[x, 1.6, 0.14]} s={[0.12, 3.2, 0.04]} />
    ))}
  </group>
);

export const Podium: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.woodD} p={[0, 0.1, 0]} s={[0.7, 0.2, 0.6]} />
    <M g={box} m={m.wood} p={[0, 0.65, 0]} s={[0.5, 0.9, 0.45]} />
    <M g={box} m={m.wood} p={[0, 1.18, 0.05]} s={[0.8, 0.08, 0.6]} r={[-0.35, 0, 0]} />
    <M g={box} m={m.gold} p={[0, 1.24, 0.33]} s={[0.8, 0.05, 0.04]} />
    <Tb a={[0, 1.22, 0.1]} b={[0, 1.55, 0.28]} m={m.iron} r={0.015} />
    <M g={sph} m={m.iron} p={[0, 1.58, 0.3]} s={[0.05, 0.05, 0.05]} />
    <M g={box} m={m.cream} p={[-0.15, 1.27, 0.05]} s={[0.3, 0.02, 0.22]} r={[-0.35, 0.1, 0]} />
  </group>
);

export const GrandPiano: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.iron} p={[0, 0.75, 0]} s={[2.2, 0.18, 1.4]} />
    <M g={box} m={m.gold} p={[0, 0.85, 0]} s={[2.24, 0.02, 1.44]} />
    <M g={box} m={m.iron} p={[0.3, 1.25, -0.1]} s={[1.9, 0.05, 1.2]} r={[0, 0, 0.5]} />
    <Tb a={[0.9, 0.85, 0.3]} b={[1.05, 1.62, 0.3]} m={m.gold} r={0.015} />
    <M g={box} m={m.cream} p={[-1.15, 0.72, 0]} s={[0.1, 0.08, 1.2]} />
    {[-0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45].map((z, i) => (
      <M key={i} g={box} m={m.iron} p={[-1.21, 0.77, z]} s={[0.04, 0.02, 0.08]} />
    ))}
    {LEGS.map(([x, zz], i) => (
      <M key={i} g={cyl} m={m.iron} p={[x, 0.33, zz]} s={[0.06, 0.66, 0.06]} />
    ))}
    <M g={box} m={m.iron} p={[-0.6, 1.05, 0]} s={[0.5, 0.35, 0.03]} r={[0, 0, -0.15]} />
    <Tb a={[-0.6, 0.84, 0]} b={[-0.6, 1.0, 0]} m={m.iron} r={0.015} />
    <M g={box} m={m.cream} p={[-0.6, 1.08, 0.02]} s={[0.4, 0.28, 0.01]} />
  </group>
);

export const SeatRow: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.iron} p={[0, 0.05, 0]} s={[13.4, 0.1, 0.1]} />
    {SEATS.map((x, i) => (
      <group key={i} position={[x, 0, 0]}>
        <M g={box} m={m.seatRed} p={[0, 0.45, 0]} s={[1.1, 0.12, 0.55]} />
        <M g={box} m={m.seatRed} p={[0, 0.85, 0.28]} s={[1.1, 0.8, 0.12]} />
        <M g={box} m={m.iron} p={[-0.45, 0.2, 0]} s={[0.08, 0.4, 0.08]} />
        <M g={box} m={m.iron} p={[0.45, 0.2, 0]} s={[0.08, 0.4, 0.08]} />
        <M g={box} m={m.wood} p={[-0.58, 0.62, 0]} s={[0.08, 0.06, 0.5]} />
        <M g={box} m={m.wood} p={[0.58, 0.62, 0]} s={[0.08, 0.06, 0.5]} />
        <M g={box} m={m.iron} p={[-0.58, 0.3, 0.2]} s={[0.06, 0.6, 0.06]} />
        <M g={box} m={m.iron} p={[0.58, 0.3, 0.2]} s={[0.06, 0.6, 0.06]} />
      </group>
    ))}
  </group>
);
