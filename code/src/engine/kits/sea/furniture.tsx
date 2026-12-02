import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './sea';

const PI = Math.PI;
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Mast: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.woodD} p={[0, 2.8, 0]} s={[0.09, 5.6, 0.09]} />
    <M g={sph} m={m.brass} p={[0, 5.65, 0]} s={[0.09, 0.09, 0.09]} />
    <Tb a={[-1.4, 4.9, 0]} b={[1.4, 4.9, 0]} r={0.05} m={m.woodD} />
    <M g={plane} m={m.sail} p={[0, 3.4, 0.08]} s={[2.6, 3.0, 1]} />
    <M g={plane} m={m.cream} p={[0, 3.4, 0.09]} s={[2.6, 0.08, 1]} />
    <M g={plane} m={m.red} p={[0.44, 5.35, 0.08]} s={[0.7, 0.4, 1]} />
    <Tb a={[0, 5.4, 0]} b={[4.9, 1.0, 0]} r={0.015} m={m.rope} />
    <Tb a={[0, 5.4, 0]} b={[-4.9, 1.0, 0]} r={0.015} m={m.rope} />
    <Tb a={[0, 5.4, 0]} b={[0, 0.9, -1.7]} r={0.015} m={m.rope} />
    <Tb a={[0.9, 4.9, 0]} b={[0.9, 4.62, 0]} r={0.012} m={m.rope} />
    <M m={m.iron} p={[0.9, 4.6, 0]} s={[0.18, 0.04, 0.18]} />
    <M m={m.lamp} p={[0.9, 4.48, 0]} s={[0.12, 0.18, 0.12]} />
    <M m={m.iron} p={[0.9, 4.37, 0]} s={[0.18, 0.04, 0.18]} />
  </group>
);

export const Helm: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0, 0.475, 0]} s={[0.16, 0.95, 0.16]} />
    <M g={cyl} m={m.wood} p={[0, 1.15, 0]} s={[0.45, 0.06, 0.45]} r={[PI / 2, 0, 0]} />
    <Tb a={[-0.4, 1.15, 0.04]} b={[0.4, 1.15, 0.04]} r={0.025} m={m.woodD} />
    <Tb a={[0, 0.75, 0.04]} b={[0, 1.55, 0.04]} r={0.025} m={m.woodD} />
    <M g={sph} m={m.brass} p={[0, 1.15, 0.05]} s={[0.09, 0.09, 0.09]} />
    <Tb a={[0, 0.5, -0.08]} b={[0, 0.78, -0.02]} r={0.03} m={m.woodD} />
  </group>
);

export const Crate: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.crate} p={[0, 0.3, 0]} s={[0.6, 0.6, 0.6]} />
    <M m={m.wood} p={[0, 0.62, 0]} s={[0.62, 0.05, 0.62]} />
    <M m={m.rope} p={[-0.15, 0.655, 0]} s={[0.06, 0.02, 0.62]} />
    <M m={m.rope} p={[0.15, 0.655, 0]} s={[0.06, 0.02, 0.62]} />
  </group>
);

export const Barrel: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl16} m={m.barrel} p={[0, 0.425, 0]} s={[0.64, 0.85, 0.64]} />
    <M g={cyl16} m={m.iron} p={[0, 0.2, 0]} s={[0.66, 0.05, 0.66]} />
    <M g={cyl16} m={m.iron} p={[0, 0.65, 0]} s={[0.66, 0.05, 0.66]} />
    <M g={cyl16} m={m.wood} p={[0, 0.86, 0]} s={[0.6, 0.02, 0.6]} />
  </group>
);

export const RopeCoil: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.rope} p={[0, 0.03, 0]} s={[0.28, 0.06, 0.28]} />
    <M g={cyl} m={m.rope} p={[0, 0.09, 0]} s={[0.24, 0.06, 0.24]} />
    <M g={cyl} m={m.rope} p={[0, 0.15, 0]} s={[0.19, 0.06, 0.19]} />
  </group>
);
