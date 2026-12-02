import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './mountain';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Summit: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p}) => (
  <group position={p}>
    <Tb a={[0, 4.9, 0]} b={[0, 6.3, 0]} r={0.03} m={m.iron} />
    <M g={plane} m={m.red} p={[0.36, 6.05, 0]} s={[0.72, 0.42, 1]} />
    <M g={sph} m={m.iron} p={[0, 6.32, 0]} s={[0.05, 0.05, 0.05]} />
    <M g={sph} m={m.rockL} p={[0, 5.09, 0]} s={[0.28, 0.18, 0.28]} />
    <M g={sph} m={m.rockL} p={[0, 5.26, 0]} s={[0.20, 0.14, 0.20]} />
    <M g={sph} m={m.rockL} p={[0, 5.38, 0]} s={[0.13, 0.10, 0.13]} />
  </group>
);

export const ClimbingRope: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p}) => (
  <group position={p}>
    <M m={m.iron} p={[0, 4.92, -0.06]} s={[0.22, 0.14, 0.08]} />
    <Tb a={[0, 4.9, 0]} b={[0, 2.0, 0]} r={0.022} m={m.red} />
    {[4.0, 3.1, 2.3].map((y) => (
      <M key={y} g={sph} m={m.red} p={[0, y, 0]} s={[0.05, 0.05, 0.05]} />
    ))}
    <M g={cyl} m={m.red} p={[0, 1.84, 0]} s={[0.28, 0.07, 0.28]} r={[0.35, 0, 0]} />
    <M g={cyl} m={m.red} p={[0, 1.90, 0]} s={[0.20, 0.05, 0.20]} r={[0.35, 0, 0]} />
  </group>
);

export const Shelter: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.rockL} p={[0, 0.8, -0.65]} s={[1.8, 1.6, 0.15]} />
    <M g={box} m={m.rockL} p={[-0.825, 0.8, 0]} s={[0.15, 1.6, 1.3]} />
    <M g={box} m={m.rockL} p={[0.825, 0.8, 0]} s={[0.15, 1.6, 1.3]} />
    <M g={box} m={m.rockL} p={[-0.7, 0.8, 0.65]} s={[0.4, 1.6, 0.15]} />
    <M g={box} m={m.rockL} p={[0.7, 0.8, 0.65]} s={[0.4, 1.6, 0.15]} />
    <M g={box} m={m.rockD} p={[0, 1.45, 0.65]} s={[1.8, 0.3, 0.15]} />
    <M g={box} m={m.rockD} p={[0, 1.66, 0]} s={[2.0, 0.12, 1.6]} />
    <M g={box} m={m.rockD} p={[0, 0.03, 0]} s={[1.5, 0.06, 1.1]} />
    <Tb a={[-0.5, 1.28, 0.65]} b={[0.5, 1.28, 0.65]} r={0.04} m={m.woodD} sq />
  </group>
);

export const Boulder: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={sph} m={m.rock} p={[0, 0.3, 0]} s={[0.9, 0.6, 0.8]} />
    <M g={sph} m={m.rockD} p={[0.7, 0.2, 0.3]} s={[0.55, 0.4, 0.5]} />
    <M g={sph} m={m.rockL} p={[-0.6, 0.125, 0.4]} s={[0.35, 0.25, 0.3]} />
  </group>
);

export const Signpost: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p}) => (
  <group position={p}>
    <Tb a={[0, 0, 0]} b={[0, 1.5, 0]} r={0.04} m={m.woodD} />
    <M g={box} m={m.sign} p={[0, 1.62, 0]} s={[1.1, 0.45, 0.05]} />
    <M g={box} m={m.woodD} p={[0, 1.88, 0]} s={[1.2, 0.06, 0.08]} />
  </group>
);