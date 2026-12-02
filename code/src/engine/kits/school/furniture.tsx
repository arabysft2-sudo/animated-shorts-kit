import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './school';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const StudentDesk: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.72, 0]} s={[0.7, 0.06, 0.5]} />
    {([
      [-0.3, 0.36, -0.2], [0.3, 0.36, -0.2],
      [-0.3, 0.36, 0.2], [0.3, 0.36, 0.2],
    ] as V3[]).map(pos => <M g={box} m={m.woodD} p={pos} s={[0.06, 0.72, 0.06]} key={pos.join(',')} />)}
    <M g={box} m={m.sheet} p={[-0.12, 0.765, 0]} s={[0.24, 0.03, 0.18]} r={[0, 0.15, 0]} />
    <M g={box} m={m.red} p={[0.15, 0.7625, -0.05]} s={[0.2, 0.025, 0.16]} r={[0, -0.1, 0]} />
    <Tb a={[0.05, 0.756, 0.12]} b={[0.2, 0.756, 0.12]} r={0.006} m={m.iron} />
    <M g={box} m={m.wood} p={[0, 0.45, 0.5]} s={[0.4, 0.05, 0.4]} />
    {([
      [-0.16, 0.225, 0.34], [0.16, 0.225, 0.34],
      [-0.16, 0.225, 0.66], [0.16, 0.225, 0.66],
    ] as V3[]).map(pos => <M g={box} m={m.woodD} p={pos} s={[0.05, 0.45, 0.05]} key={pos.join(',')} />)}
    <M g={box} m={m.wood} p={[0, 0.75, 0.68]} s={[0.4, 0.55, 0.05]} />
  </group>
);

export const TeacherDesk: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.78, 0]} s={[1.8, 0.08, 0.9]} />
    <M g={box} m={m.woodD} p={[0, 0.4, -0.42]} s={[1.7, 0.8, 0.05]} />
    <M g={box} m={m.woodD} p={[-0.85, 0.39, 0]} s={[0.06, 0.78, 0.85]} />
    <M g={box} m={m.woodD} p={[0.85, 0.39, 0]} s={[0.06, 0.78, 0.85]} />
    <M g={box} m={m.woodD} p={[0.55, 0.62, 0.44]} s={[0.5, 0.22, 0.04]} />
    <M g={box} m={m.brass} p={[0.55, 0.62, 0.47]} s={[0.05, 0.05, 0.03]} />
    <M g={box} m={m.sheet} p={[-0.55, 0.84, 0.1]} s={[0.3, 0.04, 0.22]} />
    <M g={box} m={m.red} p={[-0.55, 0.88, 0.1]} s={[0.28, 0.04, 0.2]} />
    <M g={cyl} m={m.brass} p={[0.35, 0.83, -0.15]} s={[0.09, 0.02, 0.09]} />
    <M g={sph} m={m.brass} p={[0.35, 0.87, -0.15]} s={[0.05, 0.04, 0.05]} />
    <M g={box} m={m.wood} p={[0, 0.48, 0.75]} s={[0.5, 0.06, 0.45]} />
    {([
      [-0.2, 0.24, 0.58], [0.2, 0.24, 0.58],
      [-0.2, 0.24, 0.92], [0.2, 0.24, 0.92],
    ] as V3[]).map(pos => <M g={box} m={m.woodD} p={pos} s={[0.05, 0.48, 0.05]} key={pos.join(',')} />)}
    <M g={box} m={m.wood} p={[0, 0.8, 0.95]} s={[0.5, 0.6, 0.05]} />
  </group>
);

export const Blackboard: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.chalk} p={[0, 1.7, 0.03]} s={[4.4, 1.4, 0.06]} />
    <M g={box} m={m.woodD} p={[0, 2.44, 0.03]} s={[4.6, 0.08, 0.08]} />
    <M g={box} m={m.woodD} p={[0, 0.96, 0.03]} s={[4.6, 0.08, 0.08]} />
    <M g={box} m={m.woodD} p={[-2.26, 1.7, 0.03]} s={[0.08, 1.56, 0.08]} />
    <M g={box} m={m.woodD} p={[2.26, 1.7, 0.03]} s={[0.08, 1.56, 0.08]} />
    <M g={box} m={m.wood} p={[0, 0.9, 0.1]} s={[4.4, 0.05, 0.14]} />
    <M g={cyl} m={m.sheet} p={[-1.2, 0.937, 0.1]} s={[0.012, 0.12, 0.012]} r={[0, 0, Math.PI / 2]} />
    <M g={cyl} m={m.sheet} p={[-1.0, 0.937, 0.1]} s={[0.012, 0.12, 0.012]} r={[0, 0, Math.PI / 2]} />
    <M g={box} m={m.woodD} p={[1.3, 0.955, 0.1]} s={[0.16, 0.06, 0.07]} />
  </group>
);

export const Bookshelf: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.woodD} p={[0, 1.0, -0.16]} s={[1.2, 2.0, 0.03]} />
    <M g={box} m={m.woodD} p={[-0.585, 1.0, 0]} s={[0.03, 2.0, 0.35]} />
    <M g={box} m={m.woodD} p={[0.585, 1.0, 0]} s={[0.03, 2.0, 0.35]} />
    <M g={box} m={m.woodD} p={[0, 1.985, 0]} s={[1.2, 0.03, 0.35]} />
    <M g={box} m={m.woodD} p={[0, 0.06, 0]} s={[1.2, 0.12, 0.35]} />
    <M g={box} m={m.wood} p={[0, 0.7, 0]} s={[1.14, 0.04, 0.3]} />
    <M g={box} m={m.wood} p={[0, 1.35, 0]} s={[1.14, 0.04, 0.3]} />
    {([
      [0.05, 0.28, m.green], [0.25, 0.32, m.blue], [0.45, 0.24, m.red],
    ] as [number, number, THREE.Material][]).map(([x, h, mat]) => (
      <M key={x} g={box} m={mat} p={[x, 0.72 + h / 2, 0]} s={[0.09, h, 0.2]} />
    ))}
    {([
      [-0.25, 0.26, m.blue], [-0.05, 0.3, m.green], [0.15, 0.28, m.sheet], [0.35, 0.22, m.red],
    ] as [number, number, THREE.Material][]).map(([x, h, mat], i) => (
      <M key={i + 100} g={box} m={mat} p={[x, 1.37 + h / 2, 0]} s={[0.09, h, 0.2]} r={i === 1 ? [0, 0, 0.25] : undefined} />
    ))}
    <M g={box} m={m.sheet} p={[-0.35, 0.74, 0]} s={[0.3, 0.04, 0.22]} />
    <M g={box} m={m.red} p={[-0.35, 0.78, 0]} s={[0.28, 0.04, 0.2]} />
  </group>
);

export const Globe: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.woodD} p={[0, 0.03, 0]} s={[0.16, 0.06, 0.16]} />
    <Tb a={[0, 0.06, 0]} b={[0, 0.62, 0]} r={0.015} m={m.iron} />
    <M g={sph} m={m.blue} p={[0, 0.84, 0]} s={[0.22, 0.22, 0.22]} />
    <M g={cyl} m={m.brass} p={[0, 1.08, 0]} s={[0.02, 0.05, 0.02]} />
  </group>
);
