import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './alley';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const Dumpster: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    {/* Wheels facing sideways: r=[0,0,PI/2] makes them discs */}
    {([[-0.45, 0.09, 0.32], [0.45, 0.09, 0.32], [-0.45, 0.09, -0.32], [0.45, 0.09, -0.32]] as V3[]).map(w => (
      <M key={w.join(',')} g={cyl} m={m.iron} p={w} s={[0.09, 0.05, 0.09]} r={[0, 0, PI / 2]} />
    ))}
    <M g={box} m={m.dumpster} p={[0, 0.55, 0]} s={[1.2, 0.8, 0.9]} />
    <M g={box} m={m.dumpsterD} p={[0, 0.99, 0]} s={[1.24, 0.08, 0.94]} />
    {([[-0.4, 0.55, 0.46], [0, 0.55, 0.46], [0.4, 0.55, 0.46]] as V3[]).map(p => (
      <M key={p.join(',')} g={box} m={m.dumpsterD} p={p} s={[0.08, 0.7, 0.03]} />
    ))}
    <M g={sph} m={m.cat} p={[-0.3, 1.1, 0.1]} s={[0.16, 0.1, 0.16]} />
    <M g={sph} m={m.cat} p={[0.32, 1.09, -0.15]} s={[0.14, 0.09, 0.14]} />
  </group>
);

export const FireEscape: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={box} m={m.iron} p={[0.45, 2.56, 0]} s={[0.9, 0.08, 2.2]} />
    {([[0.88, 3.05, -1.0], [0.88, 3.05, 0], [0.88, 3.05, 1.0]] as V3[]).map(p => (
      <M key={p.join(',')} g={box} m={m.iron} p={p} s={[0.05, 0.9, 0.05]} />
    ))}
    <Tb a={[0.88, 3.5, -1.05]} b={[0.88, 3.5, 1.05]} r={0.03} m={m.iron} />
    {[0, 1, 2, 3, 4, 5].map(i => (
      <M key={i} g={box} m={m.iron} p={[0.45, 2.38 - i * 0.44, 3.31 + i * 0.42]} s={[0.8, 0.44, 0.42]} />
    ))}
    <Tb a={[0.85, 3.45, 3.2]} b={[0.85, 0.85, 5.75]} r={0.03} m={m.iron} />
  </group>
);

export const TrashCan: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={cyl} m={m.trash} p={[0, 0.4, 0]} s={[0.3, 0.8, 0.3]} />
    <M g={cyl} m={m.trashD} p={[0, 0.83, 0]} s={[0.32, 0.06, 0.32]} />
    <M g={box} m={m.iron} p={[0, 0.875, 0]} s={[0.12, 0.03, 0.04]} />
    <M g={sph} m={m.trashD} p={[0.42, 0.06, 0.2]} s={[0.06, 0.06, 0.06]} />
  </group>
);

export const WallLamp: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={box} m={m.iron} p={[-0.08, 2.75, 0]} s={[0.16, 0.05, 0.05]} />
    <M g={cyl} m={m.iron} p={[-0.16, 2.68, 0]} s={[0.16, 0.12, 0.16]} />
    <M g={sph} m={m.lampGlow} p={[-0.16, 2.6, 0]} s={[0.07, 0.07, 0.07]} sh={false} />
    <M g={box} m={m.iron} p={[-0.01, 2.75, 0]} s={[0.03, 0.2, 0.12]} />
  </group>
);

export const Crate: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={box} m={m.wood} p={[0, 0.03, 0]} s={[0.6, 0.06, 0.6]} />
    <M g={box} m={m.wood} p={[0, 0.26, 0.28]} s={[0.6, 0.4, 0.04]} />
    <M g={box} m={m.wood} p={[0, 0.26, -0.28]} s={[0.6, 0.4, 0.04]} />
    <M g={box} m={m.wood} p={[-0.28, 0.26, 0]} s={[0.04, 0.4, 0.52]} />
    <M g={box} m={m.wood} p={[0.28, 0.26, 0]} s={[0.04, 0.4, 0.52]} />
    <M g={cyl} m={m.trashD} p={[-0.12, 0.31, 0]} s={[0.06, 0.5, 0.06]} />
    <M g={cyl} m={m.rust} p={[0.12, 0.28, 0.05]} s={[0.05, 0.44, 0.05]} />
  </group>
);
