import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './farm';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const CORNERS: [number, number][] = [[-2.48, 1.98], [2.48, 1.98], [-2.48, -1.98], [2.48, -1.98]];

export const Barn = ({m, p}: {m: Mats; p: V3}) => (
  <group position={p}>
    <M g={box} m={m.barnRed} p={[-2.45, 1.8, 0]} s={[0.1, 3.6, 4.0]} />
    <M g={box} m={m.barnRed} p={[2.45, 1.8, 0]} s={[0.1, 3.6, 4.0]} />
    <M g={box} m={m.barnRed} p={[0, 1.8, -1.95]} s={[5.0, 3.6, 0.1]} />
    <M g={box} m={m.barnRed} p={[-1.7, 1.8, 1.95]} s={[1.6, 3.6, 0.1]} />
    <M g={box} m={m.barnRed} p={[1.7, 1.8, 1.95]} s={[1.6, 3.6, 0.1]} />
    <M g={box} m={m.barnRed} p={[0, 2.9, 1.95]} s={[1.8, 1.4, 0.1]} />
    <M g={box} m={m.roof} p={[-1.28, 4.35, 0]} s={[2.9, 0.12, 4.2]} r={[0, 0, 0.55]} />
    <M g={box} m={m.roof} p={[1.28, 4.35, 0]} s={[2.9, 0.12, 4.2]} r={[0, 0, -0.55]} />
    <Tb a={[0, 5.0, -2]} b={[0, 5.0, 2]} r={0.05} m={m.woodD} />
    {CORNERS.map(([x, z], i) => <M key={i} g={box} m={m.trim} p={[x, 1.8, z]} s={[0.08, 3.6, 0.08]} />)}
    <M g={box} m={m.trim} p={[-0.93, 1.1, 1.98]} s={[0.08, 2.2, 0.06]} />
    <M g={box} m={m.trim} p={[0.93, 1.1, 1.98]} s={[0.08, 2.2, 0.06]} />
    <M g={box} m={m.trim} p={[0, 2.23, 1.98]} s={[1.94, 0.08, 0.06]} />
    <M g={box} m={m.trim} p={[-1.7, 2.2, 1.99]} s={[0.7, 0.7, 0.04]} />
    <M g={box} m={m.iron} p={[-1.7, 2.2, 2.0]} s={[0.56, 0.56, 0.02]} />
    <group position={[-0.9, 0, 1.95]} rotation={[0, -1.1, 0]}>
      <M g={box} m={m.woodD} p={[0.45, 1.1, 0]} s={[0.9, 2.2, 0.06]} />
      <M g={box} m={m.trim} p={[0.45, 1.1, 0.04]} s={[1.1, 0.08, 0.02]} r={[0, 0, 0.7]} />
      <M g={box} m={m.trim} p={[0.45, 1.1, 0.04]} s={[1.1, 0.08, 0.02]} r={[0, 0, -0.7]} />
    </group>
    <M g={cyl} m={m.hay} p={[0.6, 0.55, -0.8]} s={[0.55, 1.2, 0.55]} r={[0, 0, Math.PI / 2]} />
  </group>
);

export const Windmill = ({m, p}: {m: Mats; p: V3}) => (
  <group position={p}>
    <Tb a={[-0.7, 0, -0.7]} b={[-0.25, 3.2, -0.25]} r={0.05} m={m.woodD} />
    <Tb a={[0.7, 0, -0.7]} b={[0.25, 3.2, -0.25]} r={0.05} m={m.woodD} />
    <Tb a={[-0.7, 0, 0.7]} b={[-0.25, 3.2, 0.25]} r={0.05} m={m.woodD} />
    <Tb a={[0.7, 0, 0.7]} b={[0.25, 3.2, 0.25]} r={0.05} m={m.woodD} />
    <Tb a={[-0.55, 1.6, 0.55]} b={[0.55, 1.6, -0.55]} r={0.03} m={m.woodD} />
    <Tb a={[0.55, 1.6, 0.55]} b={[-0.55, 1.6, -0.55]} r={0.03} m={m.woodD} />
    <M g={box} m={m.woodD} p={[0, 3.35, 0]} s={[0.6, 0.4, 0.6]} />
    <M g={box} m={m.iron} p={[0, 3.5, 0.35]} s={[0.18, 0.18, 0.18]} />
    <group position={[0, 3.5, 0.45]}>
      {[0, 1, 2, 3].map(i => (
        <group key={i} rotation={[0, 0, i * (Math.PI / 2)]}>
          <M g={box} m={m.trim} p={[0, 0.95, 0]} s={[0.28, 1.6, 0.03]} />
          <M g={box} m={m.barnRed} p={[0, 1.65, 0]} s={[0.28, 0.2, 0.03]} />
        </group>
      ))}
    </group>
  </group>
);

export const HayBale = ({m, p, ry}: {m: Mats; p: V3; ry?: number}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={cyl} m={m.hay} p={[0, 0.55, 0]} s={[0.55, 1.2, 0.55]} r={[0, 0, Math.PI / 2]} />
    <M g={cyl} m={m.iron} p={[-0.4, 0.55, 0]} s={[0.56, 0.06, 0.56]} r={[0, 0, Math.PI / 2]} />
    <M g={cyl} m={m.iron} p={[0.4, 0.55, 0]} s={[0.56, 0.06, 0.56]} r={[0, 0, Math.PI / 2]} />
  </group>
);

export const Cow = ({m, p, ry}: {m: Mats; p: V3; ry?: number}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={box} m={m.cowWhite} p={[0, 0.95, 0]} s={[0.7, 0.7, 1.5]} />
    <M g={box} m={m.cowBlack} p={[0.36, 1.0, -0.2]} s={[0.02, 0.4, 0.6]} />
    <M g={box} m={m.cowBlack} p={[-0.36, 1.0, 0.3]} s={[0.02, 0.4, 0.5]} />
    <M g={box} m={m.cowWhite} p={[0, 1.35, 0.85]} s={[0.45, 0.45, 0.5]} />
    <M g={box} m={m.cream} p={[0, 1.22, 1.12]} s={[0.35, 0.2, 0.08]} />
    <M g={cyl} m={m.cream} p={[-0.2, 1.62, 0.8]} s={[0.03, 0.18, 0.03]} />
    <M g={cyl} m={m.cream} p={[0.2, 1.62, 0.8]} s={[0.03, 0.18, 0.03]} />
    <M g={box} m={m.cowWhite} p={[-0.28, 1.4, 0.8]} s={[0.14, 0.08, 0.05]} />
    <M g={box} m={m.cowWhite} p={[0.28, 1.4, 0.8]} s={[0.14, 0.08, 0.05]} />
    <M g={box} m={m.cowWhite} p={[-0.25, 0.35, -0.55]} s={[0.12, 0.7, 0.12]} />
    <M g={box} m={m.cowWhite} p={[0.25, 0.35, -0.55]} s={[0.12, 0.7, 0.12]} />
    <M g={box} m={m.cowWhite} p={[-0.25, 0.35, 0.55]} s={[0.12, 0.7, 0.12]} />
    <M g={box} m={m.cowWhite} p={[0.25, 0.35, 0.55]} s={[0.12, 0.7, 0.12]} />
    <M g={box} m={m.cream} p={[0, 0.55, -0.3]} s={[0.3, 0.15, 0.4]} />
    <Tb a={[0, 1.2, -0.75]} b={[0.15, 0.5, -0.85]} r={0.03} m={m.cowWhite} />
  </group>
);

export const Chicken = ({m, p, ry}: {m: Mats; p: V3; ry?: number}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={sph} m={m.cream} p={[0, 0.2, 0]} s={[0.16, 0.18, 0.22]} />
    <M g={sph} m={m.cream} p={[0, 0.38, 0.18]} s={[0.09, 0.09, 0.09]} />
    <M g={box} m={m.orange} p={[0, 0.37, 0.28]} s={[0.05, 0.04, 0.06]} />
    <M g={box} m={m.red} p={[0, 0.47, 0.18]} s={[0.04, 0.06, 0.08]} />
    <M g={box} m={m.cowWhite} p={[0, 0.3, -0.22]} s={[0.14, 0.1, 0.08]} r={[-0.5, 0, 0]} />
    <Tb a={[-0.05, 0.12, 0]} b={[-0.05, 0, 0]} r={0.012} m={m.orange} />
    <Tb a={[0.05, 0.12, 0]} b={[0.05, 0, 0]} r={0.012} m={m.orange} />
  </group>
);
