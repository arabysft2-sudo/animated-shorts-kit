import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './police';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);
const shade = new THREE.CylinderGeometry(0.06, 0.32, 0.26, 14);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const Chair: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0, 0.45, 0]} s={[0.45, 0.05, 0.45]} />
    <M m={m.woodD} p={[-0.19, 0.225, -0.19]} s={[0.05, 0.45, 0.05]} />
    <M m={m.woodD} p={[0.19, 0.225, -0.19]} s={[0.05, 0.45, 0.05]} />
    <M m={m.woodD} p={[-0.19, 0.225, 0.19]} s={[0.05, 0.45, 0.05]} />
    <M m={m.woodD} p={[0.19, 0.225, 0.19]} s={[0.05, 0.45, 0.05]} />
    <M m={m.woodD} p={[0, 0.72, -0.21]} s={[0.45, 0.5, 0.05]} />
  </group>
);

export const FrontDesk: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.woodD} p={[0, 0.5, 0]} s={[2.4, 1.0, 0.7]} />
    <M m={m.wood} p={[0, 1.03, 0]} s={[2.5, 0.07, 0.8]} />
    <M m={m.navy} p={[0, 0.5, 0.36]} s={[2.0, 0.6, 0.03]} />
    <Tb a={[-1.1, 0.85, 0.38]} b={[1.1, 0.85, 0.38]} r={0.015} m={m.brass} />
    <M m={m.iron} p={[-0.75, 1.1, 0]} s={[0.24, 0.07, 0.18]} />
    <M m={m.iron} p={[-0.75, 1.16, 0]} s={[0.2, 0.05, 0.07]} />
    <M m={m.sheet} p={[0.3, 1.08, 0.1]} s={[0.32, 0.012, 0.24]} r={[0, 0.15, 0]} />
    <M m={m.sheet} p={[0.33, 1.09, 0.12]} s={[0.32, 0.012, 0.24]} r={[0, 0.3, 0]} />
    <M m={m.sheet} p={[-0.1, 1.08, -0.12]} s={[0.3, 0.012, 0.22]} r={[0, -0.2, 0]} />
    <M g={cyl16} m={m.navy} p={[0.75, 1.13, -0.1]} s={[0.09, 0.12, 0.09]} />
    <M g={sph} m={m.brass} p={[0.95, 1.1, 0.12]} s={[0.05, 0.05, 0.05]} />
    <Chair m={m} p={[0, 0, -0.85]} ry={0} />
  </group>
);

export const InterrogationTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.woodD} p={[0, 0.75, 0]} s={[1.5, 0.08, 0.9]} />
    <M m={m.woodD} p={[-0.65, 0.37, -0.35]} s={[0.08, 0.74, 0.08]} />
    <M m={m.woodD} p={[0.65, 0.37, -0.35]} s={[0.08, 0.74, 0.08]} />
    <M m={m.woodD} p={[-0.65, 0.37, 0.35]} s={[0.08, 0.74, 0.08]} />
    <M m={m.woodD} p={[0.65, 0.37, 0.35]} s={[0.08, 0.74, 0.08]} />
    <M m={m.navy} p={[0.25, 0.8, 0.1]} s={[0.36, 0.02, 0.26]} r={[0, 0.2, 0]} />
    <M m={m.sheet} p={[-0.3, 0.8, -0.1]} s={[0.3, 0.012, 0.22]} r={[0, -0.15, 0]} />
    <Chair m={m} p={[0, 0, -0.85]} ry={0} />
    <Chair m={m} p={[0, 0, 0.85]} ry={Math.PI} />
    <Tb a={[0, 3.6, 0]} b={[0, 2.42, 0]} r={0.008} m={m.iron} />
    <M g={shade} m={m.navy} p={[0, 2.3, 0]} s={[1, 1, 1]} />
    <M g={sph} m={m.lamp} p={[0, 2.2, 0]} s={[0.09, 0.09, 0.09]} sh={false} rc={false} />
  </group>
);

export const Cell: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {[-0.9, -0.675, -0.45, -0.225, 0, 0.225, 0.45, 0.675, 0.9].map((x, i) => (
      <Tb key={i} a={[x, 0, 1.35]} b={[x, 2.2, 1.35]} r={0.02} m={m.iron} />
    ))}
    <Tb a={[-0.95, 2.2, 1.35]} b={[0.95, 2.2, 1.35]} r={0.03} m={m.iron} sq />
    <Tb a={[-0.95, 0.15, 1.35]} b={[0.95, 0.15, 1.35]} r={0.03} m={m.iron} sq />
    {[-1.3, -1.04, -0.78, -0.52, -0.26, 0, 0.26, 0.52, 0.78, 1.04, 1.3].map((z, i) => (
      <Tb key={i} a={[-0.95, 0, z]} b={[-0.95, 2.2, z]} r={0.02} m={m.iron} />
    ))}
    <Tb a={[-0.95, 2.2, -1.35]} b={[-0.95, 2.2, 1.35]} r={0.03} m={m.iron} sq />
    <Tb a={[-0.95, 0.15, -1.35]} b={[-0.95, 0.15, 1.35]} r={0.03} m={m.iron} sq />
    <M m={m.iron} p={[-0.95, 1.1, 1.35]} s={[0.08, 2.2, 0.08]} />
    <M m={m.iron} p={[0.95, 1.1, 1.35]} s={[0.08, 2.2, 0.08]} />
    <M m={m.woodD} p={[0.2, 0.45, -1.15]} s={[1.3, 0.08, 0.4]} />
    <M m={m.woodD} p={[-0.35, 0.21, -1.15]} s={[0.08, 0.42, 0.36]} />
    <M m={m.woodD} p={[0.75, 0.21, -1.15]} s={[0.08, 0.42, 0.36]} />
    <M m={m.grey} p={[0.5, 0.52, -1.15]} s={[0.4, 0.06, 0.3]} />
  </group>
);

export const EvidenceLocker: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.woodD} p={[0, 1.1, -0.16]} s={[1.6, 2.2, 0.04]} />
    <M m={m.woodD} p={[0, 2.18, 0]} s={[1.6, 0.06, 0.36]} />
    <M m={m.woodD} p={[0, 0.03, 0]} s={[1.6, 0.06, 0.36]} />
    <M m={m.woodD} p={[-0.77, 1.1, 0]} s={[0.06, 2.2, 0.36]} />
    <M m={m.woodD} p={[0.77, 1.1, 0]} s={[0.06, 2.2, 0.36]} />
    <M m={m.wood} p={[0, 0.75, 0]} s={[1.5, 0.04, 0.3]} />
    <M m={m.wood} p={[0, 1.45, 0]} s={[1.5, 0.04, 0.3]} />
    <M m={m.paper} p={[-0.5, 0.88, 0]} s={[0.32, 0.22, 0.26]} />
    <M m={m.red} p={[0, 0.88, 0]} s={[0.3, 0.22, 0.26]} />
    <M m={m.navy} p={[0.5, 0.88, 0]} s={[0.32, 0.22, 0.26]} />
    <M m={m.paper} p={[-0.45, 1.58, 0]} s={[0.3, 0.22, 0.26]} />
    <M m={m.grey} p={[0.15, 1.58, 0]} s={[0.3, 0.22, 0.26]} />
    <M m={m.paper} p={[0.6, 1.62, 0]} s={[0.04, 0.3, 0.24]} r={[0, 0, 0.08]} />
    <M m={m.paper} p={[0.68, 1.62, 0]} s={[0.04, 0.3, 0.24]} r={[0, 0, -0.06]} />
    <M m={m.brass} p={[0, 1.95, 0.19]} s={[0.5, 0.12, 0.02]} />
  </group>
);
