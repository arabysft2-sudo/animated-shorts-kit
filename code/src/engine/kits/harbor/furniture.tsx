import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './harbor';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Ship: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={box} m={m.hull} p={[0, 0.4, 0]} s={[2.4, 1.0, 7]} />
    <M g={box} m={m.hull} p={[0, 0.94, 0]} s={[2.2, 0.08, 6.6]} />
    <M g={box} m={m.hull} p={[1.12, 1.05, 0]} s={[0.08, 0.25, 6.6]} />
    <M g={box} m={m.hull} p={[-1.12, 1.05, 0]} s={[0.08, 0.25, 6.6]} />
    <M g={box} m={m.hullRed} p={[0, 1.3, -2.8]} s={[1.8, 0.8, 1.2]} />
    <M g={cyl} m={m.hull} p={[0, 3.5, 0]} s={[0.09, 5.2, 0.09]} />
    <M g={cyl} m={m.hull} p={[0, 5.0, 0]} s={[0.35, 0.15, 0.35]} />
    <M g={plane} m={m.sail} p={[0, 3.4, 0.15]} s={[1.8, 2.6, 1]} />
    <M g={plane} m={m.sail} p={[0, 5.1, 0.15]} s={[1.4, 1.6, 1]} />
    <M g={plane} m={m.flag} p={[0.3, 6.0, 0]} s={[0.5, 0.3, 1]} />
    <Tb a={[0, 6.0, 0]} b={[0, 1.0, 3.4]} r={0.01} m={m.iron} />
    <Tb a={[0, 6.0, 0]} b={[0, 1.0, -3.4]} r={0.01} m={m.iron} />
  </group>
);

export const Crane: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={box} m={m.woodD} p={[0, 0.2, 0]} s={[1.2, 0.4, 1.2]} />
    <M g={box} m={m.woodD} p={[0, 2.0, 0]} s={[0.25, 3.2, 0.25]} />
    <M g={box} m={m.woodD} p={[0.8, 3.5, 0]} s={[2.6, 0.2, 0.2]} />
    <M g={box} m={m.woodD} p={[-0.9, 3.5, 0]} s={[1.0, 0.2, 0.2]} />
    <M g={box} m={m.iron} p={[-1.2, 3.2, 0]} s={[0.5, 0.5, 0.5]} />
    <Tb a={[2.0, 3.4, 0]} b={[2.0, 2.2, 0]} r={0.012} m={m.iron} />
    <M g={box} m={m.iron} p={[2.0, 2.1, 0]} s={[0.18, 0.25, 0.18]} />
  </group>
);

export const Crate: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={box} m={m.crate} p={[-0.36, 0.35, 0]} s={[0.7, 0.7, 0.7]} />
    <M g={box} m={m.crate} p={[0.36, 0.35, 0]} s={[0.7, 0.7, 0.7]} />
    <group position={[0, 1.05, 0.1]} rotation={[0, 0.2, 0]}>
      <M g={box} m={m.crate} p={[0, 0, 0]} s={[0.7, 0.7, 0.7]} />
    </group>
  </group>
);

export const Barrel: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={cyl} m={m.woodD} p={[0, 0.4, 0]} s={[0.32, 0.8, 0.32]} />
    <M g={cyl} m={m.iron} p={[0, 0.15, 0]} s={[0.33, 0.06, 0.33]} />
    <M g={cyl} m={m.iron} p={[0, 0.65, 0]} s={[0.33, 0.06, 0.33]} />
  </group>
);

export const RopeCoil: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={cyl} m={m.rope} p={[0, 0.04, 0]} s={[0.45, 0.08, 0.45]} />
    <M g={cyl} m={m.rope} p={[0, 0.12, 0]} s={[0.45, 0.08, 0.45]} />
    <M g={cyl} m={m.rope} p={[0, 0.20, 0]} s={[0.45, 0.08, 0.45]} />
    <Tb a={[0.4, 0.2, 0]} b={[0.9, 0.02, 0.3]} r={0.02} m={m.rope} />
  </group>
);
