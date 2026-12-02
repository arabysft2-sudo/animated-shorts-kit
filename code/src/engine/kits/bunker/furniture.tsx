import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './bunker';

const PI = Math.PI;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const MapTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.woodD} p={[0, 0.82, 0]} s={[2.2, 0.08, 0.95]} />
    <M m={m.woodD} p={[-1.0, 0.39, -0.4]} s={[0.09, 0.78, 0.09]} />
    <M m={m.woodD} p={[1.0, 0.39, -0.4]} s={[0.09, 0.78, 0.09]} />
    <M m={m.woodD} p={[-1.0, 0.39, 0.4]} s={[0.09, 0.78, 0.09]} />
    <M m={m.woodD} p={[1.0, 0.39, 0.4]} s={[0.09, 0.78, 0.09]} />
    <M m={m.woodD} p={[0, 0.18, -0.4]} s={[2.0, 0.06, 0.06]} />
    <M m={m.woodD} p={[0, 0.18, 0.4]} s={[2.0, 0.06, 0.06]} />
    <M g={plane} m={m.mapCream} p={[0, 0.865, 0]} s={[2.0, 0.8, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.red} p={[-0.3, 0.872, 0]} s={[0.7, 0.006, 0.025]} r={[0, 0.5, 0]} />
    <M m={m.blue} p={[0.45, 0.872, -0.1]} s={[0.6, 0.006, 0.025]} r={[0, -0.4, 0]} />
    {[[-0.6, -0.2], [-0.2, 0.15], [0.3, -0.25], [0.6, 0.2], [0.1, 0.05]].map(([x, z], i) => (
      <M key={i} g={sph} m={[m.red, m.blue, m.green][i % 3]} p={[x, 0.88, z]} s={[0.035, 0.035, 0.035]} />
    ))}
    {[[-0.45, 0.25, m.red], [0.15, -0.3, m.blue], [0.7, -0.05, m.green]].map(([x, z, fm], i) => (
      <group key={i}>
        <Tb a={[x as number, 0.87, z as number]} b={[x as number, 1.03, z as number]} r={0.006} m={m.brass} />
        <M m={fm as THREE.Material} p={[(x as number) + 0.05, 1.0, z as number]} s={[0.1, 0.06, 0.01]} />
      </group>
    ))}
    <M m={m.paper} p={[-0.85, 0.865, 0.32]} s={[0.22, 0.006, 0.3]} r={[0, 0.2, 0]} />
    <M m={m.paper} p={[0.85, 0.865, 0.3]} s={[0.22, 0.006, 0.3]} r={[0, -0.3, 0]} />
    <M g={cyl16} m={m.brass} p={[-0.95, 0.88, -0.32]} s={[0.09, 0.03, 0.09]} />
    <Tb a={[-0.95, 0.89, -0.32]} b={[-0.95, 1.12, -0.32]} r={0.012} m={m.brass} />
    <M g={cyl} m={m.lamp} p={[-0.95, 1.16, -0.32]} s={[0.09, 0.07, 0.09]} sh={false} rc={false} />
  </group>
);

export const Radio: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0, 0.72, 0]} s={[0.95, 0.06, 0.55]} />
    <M m={m.woodD} p={[-0.42, 0.345, -0.22]} s={[0.07, 0.69, 0.07]} />
    <M m={m.woodD} p={[0.42, 0.345, -0.22]} s={[0.07, 0.69, 0.07]} />
    <M m={m.woodD} p={[-0.42, 0.345, 0.22]} s={[0.07, 0.69, 0.07]} />
    <M m={m.woodD} p={[0.42, 0.345, 0.22]} s={[0.07, 0.69, 0.07]} />
    <M m={m.wood} p={[0, 0.92, 0]} s={[0.75, 0.34, 0.32]} />
    <M g={circ} m={m.cream} p={[-0.18, 1.0, 0.165]} s={[0.09, 0.09, 1]} sh={false} rc={false} />
    <M m={m.red} p={[-0.18, 1.0, 0.17]} s={[0.012, 0.07, 0.008]} r={[0, 0, 0.6]} />
    {[-0.05, 0, 0.05].map((dy, i) => (<M key={i} m={m.iron} p={[0.18, 0.95 + dy, 0.165]} s={[0.2, 0.015, 0.008]} />))}
    <M g={cyl16} m={m.brass} p={[-0.28, 0.86, 0.17]} s={[0.05, 0.04, 0.05]} r={[PI / 2, 0, 0]} />
    <M g={cyl16} m={m.brass} p={[0.28, 0.86, 0.17]} s={[0.05, 0.04, 0.05]} r={[PI / 2, 0, 0]} />
    <Tb a={[0.3, 1.09, -0.1]} b={[0.55, 1.75, -0.28]} r={0.008} m={m.iron} />
    <M g={sph} m={m.brass} p={[0.55, 1.75, -0.28]} s={[0.02, 0.02, 0.02]} />
  </group>
);

export const Safe: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.steel} p={[0, 0.78, 0]} s={[0.9, 1.5, 0.7]} />
    <M m={m.iron} p={[-0.38, 0.015, -0.28]} s={[0.1, 0.03, 0.1]} />
    <M m={m.iron} p={[0.38, 0.015, -0.28]} s={[0.1, 0.03, 0.1]} />
    <M m={m.iron} p={[-0.38, 0.015, 0.28]} s={[0.1, 0.03, 0.1]} />
    <M m={m.iron} p={[0.38, 0.015, 0.28]} s={[0.1, 0.03, 0.1]} />
    <M m={m.iron} p={[0, 0.78, 0.355]} s={[0.78, 1.38, 0.02]} />
    <M g={cyl} m={m.brass} p={[0, 0.95, 0.375]} s={[0.14, 0.04, 0.14]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.iron} p={[0, 0.95, 0.4]} s={[0.04, 0.03, 0.04]} r={[PI / 2, 0, 0]} />
    <Tb a={[-0.18, 0.62, 0.38]} b={[0.18, 0.62, 0.38]} r={0.02} m={m.brass} />
    {[[-0.34, 1.4], [0.34, 1.4], [-0.34, 0.16], [0.34, 0.16]].map(([x, y], i) => (
      <M key={i} g={sph} m={m.brass} p={[x, y, 0.37]} s={[0.025, 0.025, 0.025]} />
    ))}
  </group>
);

export const Crate: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.wood} p={[0, 0.31, 0]} s={[0.62, 0.62, 0.62]} />
    <M m={m.woodD} p={[0, 0.55, 0.315]} s={[0.62, 0.07, 0.02]} />
    <M m={m.woodD} p={[0, 0.07, 0.315]} s={[0.62, 0.07, 0.02]} />
    <M m={m.woodD} p={[0, 0.61, 0]} s={[0.62, 0.02, 0.1]} />
  </group>
);
