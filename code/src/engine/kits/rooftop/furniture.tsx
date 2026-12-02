import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './rooftop';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const WaterTank = ({m, p, ry}: {m: Mats; p: V3; ry?: number}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    {[
      [-0.45, 0.25, -0.45],
      [0.45, 0.25, -0.45],
      [-0.45, 0.25, 0.45],
      [0.45, 0.25, 0.45]
    ].map(([x, y, z]) => (
      <M key={`${x},${y},${z}`} g={box} m={m.iron} p={[x, y, z]} s={[0.08, 0.5, 0.08]} />
    ))}
    <M g={cyl} m={m.tankRed} p={[0, 1.25, 0]} s={[0.7, 1.5, 0.7]} />
    <M g={cyl} m={m.tankWhite} p={[0, 2.05, 0]} s={[0.72, 0.1, 0.72]} />
    {[0.9, 1.6].map((y) => (
      <M key={y} g={cyl} m={m.iron} p={[0, y, 0]} s={[0.71, 0.06, 0.71]} />
    ))}
    <M g={cyl} m={m.iron} p={[0.85, 0.7, 0]} s={[0.06, 0.5, 0.06]} r={[0, 0, Math.PI / 2]} />
    <M g={cyl} m={m.brass} p={[1.05, 0.6, 0]} s={[0.09, 0.12, 0.09]} />
    <Tb a={[-0.72, 0, -0.25]} b={[-0.72, 2.0, -0.25]} m={m.iron} sq r={0.015} />
    <Tb a={[-0.72, 0, 0.25]} b={[-0.72, 2.0, 0.25]} m={m.iron} sq r={0.015} />
    {[0.5, 1.0, 1.5, 2.0].map((y) => (
      <Tb key={y} a={[-0.72, y, -0.25]} b={[-0.72, y, 0.25]} m={m.iron} sq r={0.015} />
    ))}
  </group>
);

export const AcUnit = ({m, p}: {m: Mats; p: V3}) => (
  <group position={p}>
    <M g={box} m={m.acGrey} p={[0, 0.45, 0]} s={[0.9, 0.6, 0.5]} />
    {[
      [-0.35, 0.075, -0.18],
      [0.35, 0.075, -0.18],
      [-0.35, 0.075, 0.18],
      [0.35, 0.075, 0.18]
    ].map(([x, y, z]) => (
      <M key={`${x},${y},${z}`} g={box} m={m.iron} p={[x, y, z]} s={[0.08, 0.15, 0.08]} />
    ))}
    <M g={circ} m={m.iron} p={[0, 0.45, 0.26]} s={[0.2, 0.2, 1]} />
    <M g={cyl} m={m.brass} p={[0, 0.45, 0.27]} s={[0.05, 0.02, 0.05]} r={[Math.PI / 2, 0, 0]} />
    <M g={box} m={m.cream} p={[0, 0.77, 0]} s={[0.7, 0.04, 0.4]} />
    <Tb a={[0.35, 0.3, -0.25]} b={[0.35, 0.0, -0.45]} m={m.brass} r={0.02} />
  </group>
);

export const Antenna = ({m, p}: {m: Mats; p: V3}) => (
  <group position={p}>
    <M g={box} m={m.iron} p={[0, 0.06, 0]} s={[0.3, 0.12, 0.3]} />
    <M g={cyl} m={m.iron} p={[0, 1.5, 0]} s={[0.035, 3.0, 0.035]} />
    <Tb a={[-0.5, 2.5, 0]} b={[0.5, 2.5, 0]} m={m.iron} r={0.02} />
    <M g={circ} m={m.cream} p={[0.2, 2.9, 0.15]} s={[0.45, 0.45, 1]} r={[-Math.PI / 4, 0, 0]} />
    <Tb a={[0, 2.7, 0]} b={[0.2, 2.85, 0.15]} m={m.iron} r={0.015} />
    <M g={sph} m={m.tankRed} p={[0, 3.05, 0]} s={[0.05, 0.05, 0.05]} />
  </group>
);

export const Bench = ({m, p, ry}: {m: Mats; p: V3; ry?: number}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    {[-0.14, 0, 0.14].map((z) => (
      <M key={z} g={box} m={m.wood} p={[0, 0.45, z]} s={[1.6, 0.05, 0.14]} />
    ))}
    <M g={box} m={m.woodD} p={[0, 0.75, -0.24]} s={[1.6, 0.12, 0.05]} />
    <M g={box} m={m.woodD} p={[0, 0.92, -0.24]} s={[1.6, 0.12, 0.05]} />
    {[-0.7, 0.7].map((x) => (
      <M key={x} g={box} m={m.iron} p={[x, 0.7, -0.24]} s={[0.06, 0.55, 0.06]} />
    ))}
    {[
      [-0.7, 0.225, -0.14],
      [0.7, 0.225, -0.14],
      [-0.7, 0.225, 0.14],
      [0.7, 0.225, 0.14]
    ].map(([x, y, z]) => (
      <M key={`${x},${y},${z}`} g={box} m={m.iron} p={[x, y, z]} s={[0.06, 0.45, 0.06]} />
    ))}
    <M g={box} m={m.iron} p={[0, 0.42, 0]} s={[1.4, 0.05, 0.05]} />
  </group>
);

export const Clothesline = ({m, p}: {m: Mats; p: V3}) => {
  const laundry: [number, THREE.Material][] = [
    [-0.75, m.laundryBlue],
    [-0.25, m.laundryWhite],
    [0.25, m.laundryYellow],
    [0.75, m.laundryRed],
  ];
  return (
  <group position={p}>
    {[-1.1, 1.1].map((x) => (
      <M key={x} g={cyl} m={m.woodD} p={[x, 0.95, 0]} s={[0.04, 1.9, 0.04]} />
    ))}
    <Tb a={[-1.1, 1.85, 0]} b={[1.1, 1.85, 0]} m={m.iron} r={0.008} />
    {laundry.map(([x, mat], i) => (
      <M key={i} g={box} m={mat} p={[x, 1.5, 0]} s={[0.45, 0.7, 0.02]} />
    ))}
  </group>
  );
};
