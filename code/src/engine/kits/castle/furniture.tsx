import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './castle';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};
const PI = Math.PI;

const FLAGS: [number, number, 'red' | 'blue'][] = [[-0.5, -0.25, 'red'], [0.1, 0.2, 'blue'], [0.55, -0.2, 'red'], [-0.1, -0.35, 'blue']];

export const WarTable: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.wood} p={[0, 0.78, 0]} s={[2.4, 0.08, 1.4]} />
    {[[-1.05, -0.6], [1.05, -0.6], [-1.05, 0.6], [1.05, 0.6]].map(([x, z]) => (
      <M key={`${x}-${z}`} m={m.woodD} p={[x, 0.37, z]} s={[0.12, 0.74, 0.12]} />
    ))}
    <M m={m.woodD} p={[0, 0.2, 0]} s={[1.9, 0.08, 0.08]} />
    <M g={plane} m={m.cream} p={[0, 0.83, 0]} s={[1.6, 0.9, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.red} p={[-0.3, 0.835, 0]} s={[0.7, 0.005, 0.03]} r={[0, 0.4, 0]} />
    <M m={m.red} p={[0.35, 0.835, 0.1]} s={[0.6, 0.005, 0.03]} r={[0, -0.5, 0]} />
    <M g={cyl16} m={m.cream} p={[0.94, 0.87, -0.45]} s={[0.09, 0.5, 0.09]} r={[0, 0, PI / 2]} />
    <M g={cyl16} m={m.gold} p={[0.69, 0.87, -0.45]} s={[0.05, 0.02, 0.05]} r={[0, 0, PI / 2]} />
    <M g={cyl16} m={m.gold} p={[1.19, 0.87, -0.45]} s={[0.05, 0.02, 0.05]} r={[0, 0, PI / 2]} />
    <M g={cyl16} m={m.cream} p={[-0.95, 0.9, -0.45]} s={[0.04, 0.16, 0.04]} />
    <M g={cyl16} m={m.cream} p={[-0.95, 0.9, 0.45]} s={[0.04, 0.16, 0.04]} />
    <M g={cyl16} m={m.brass} p={[-0.95, 0.83, -0.45]} s={[0.06, 0.02, 0.06]} />
    <M g={cyl16} m={m.brass} p={[-0.95, 0.83, 0.45]} s={[0.06, 0.02, 0.06]} />
    <M g={sph} m={m.flame} p={[-0.95, 1.02, -0.45]} s={[0.035, 0.05, 0.035]} />
    <M g={sph} m={m.flame} p={[-0.95, 1.02, 0.45]} s={[0.035, 0.05, 0.035]} />
    {FLAGS.map(([x, z, c]) => (
      <React.Fragment key={`${x}-${z}`}>
        <Tb a={[x, 0.82, z]} b={[x, 1.02, z]} r={0.008} m={m.woodD} />
        <M g={plane} m={m[c]} p={[x + 0.06, 0.98, z]} s={[0.12, 0.07, 1]} />
      </React.Fragment>
    ))}
  </group>
);

export const Armor: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.stoneD} p={[0, 0.1, 0]} s={[0.7, 0.2, 0.7]} />
    <M g={cyl} m={m.steel} p={[-0.12, 0.5, 0]} s={[0.09, 0.6, 0.09]} />
    <M g={cyl} m={m.steel} p={[0.12, 0.5, 0]} s={[0.09, 0.6, 0.09]} />
    <M m={m.steel} p={[0, 1.1, 0]} s={[0.5, 0.6, 0.3]} />
    <M g={circ} m={m.gold} p={[0, 1.15, 0.16]} s={[0.1, 0.1, 1]} sh={false} rc={false} />
    <Tb a={[-0.28, 1.3, 0]} b={[-0.34, 0.85, 0.05]} r={0.05} m={m.steel} />
    <Tb a={[0.28, 1.3, 0]} b={[0.34, 0.85, 0.05]} r={0.05} m={m.steel} />
    <M g={sph} m={m.steel} p={[0, 1.58, 0]} s={[0.16, 0.18, 0.16]} />
    <M m={m.iron} p={[0, 1.58, 0.15]} s={[0.16, 0.03, 0.02]} />
    <M m={m.red} p={[0, 1.8, 0]} s={[0.05, 0.14, 0.22]} />
    <Tb a={[0.42, 0.2, 0.1]} b={[0.42, 2.0, 0.1]} r={0.02} m={m.woodD} />
    <M g={cyl} m={m.iron} p={[0.42, 2.05, 0.1]} s={[0.03, 0.12, 0.03]} />
  </group>
);

export const Torch: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <Tb a={[0, 1.5, 0]} b={[0, 1.7, 0.12]} r={0.02} m={m.iron} />
    <M g={cyl16} m={m.iron} p={[0, 1.78, 0.14]} s={[0.09, 0.12, 0.09]} />
    <M g={sph} m={m.flame} p={[0, 1.92, 0.14]} s={[0.07, 0.11, 0.07]} />
    <M g={sph} m={m.lamp} p={[0, 1.9, 0.14]} s={[0.04, 0.06, 0.04]} />
  </group>
);

export const Shield: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.blue} p={[0, 0, 0]} s={[0.6, 0.8, 0.06]} />
    <M m={m.gold} p={[0, 0.3, 0.04]} s={[0.6, 0.12, 0.02]} />
    <M m={m.red} p={[0, -0.32, 0.04]} s={[0.3, 0.16, 0.02]} />
    <M g={circ} m={m.gold} p={[0, 0, 0.045]} s={[0.12, 0.12, 1]} sh={false} rc={false} />
  </group>
);
