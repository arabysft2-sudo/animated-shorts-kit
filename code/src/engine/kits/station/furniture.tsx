import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './station';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

const Locomotive: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.iron} p={[0, 0.45, 0]} s={[4.2, 0.15, 1.4]} />
    <M m={m.green} g={cyl} p={[0.3, 1.0, 0]} s={[0.55, 3.0, 0.55]} r={[0, 0, PI / 2]} />
    <M m={m.iron} g={cyl} p={[1.85, 1.0, 0]} s={[0.56, 0.3, 0.56]} r={[0, 0, PI / 2]} />
    <M m={m.iron} g={cyl} p={[1.5, 1.85, 0]} s={[0.12, 0.5, 0.12]} />
    <M m={m.iron} p={[1.5, 2.12, 0]} s={[0.3, 0.08, 0.3]} />
    <M m={m.brass} p={[2.02, 1.25, 0]} s={[0.1, 0.18, 0.18]} />
    <M m={m.lamp} p={[2.08, 1.25, 0]} s={[0.04, 0.12, 0.12]} />
    <M m={m.red} p={[2.0, 0.45, 0]} s={[0.15, 0.3, 1.1]} />
    <M m={m.green} p={[-1.5, 1.15, 0]} s={[1.2, 1.7, 1.5]} />
    <M m={m.woodD} p={[-1.5, 2.05, 0]} s={[1.4, 0.1, 1.7]} />
    <M m={m.glass} g={plane} p={[-1.5, 1.5, -0.76]} s={[0.7, 0.6, 1]} r={[0, PI, 0]} />
    <M m={m.woodD} p={[-1.5, 1.82, -0.76]} s={[0.9, 0.08, 0.04]} r={[0, PI, 0]} />
    <M m={m.woodD} p={[-1.5, 1.18, -0.76]} s={[0.9, 0.08, 0.04]} r={[0, PI, 0]} />
    <M m={m.woodD} p={[-1.9, 1.5, -0.76]} s={[0.08, 0.72, 0.04]} r={[0, PI, 0]} />
    <M m={m.woodD} p={[-1.1, 1.5, -0.76]} s={[0.08, 0.72, 0.04]} r={[0, PI, 0]} />
    {[-1.6, -0.4, 0.8, 1.6].flatMap(x => [-0.75, 0.75].map((z, i) => (
      <M key={`${x}-${z}`} m={m.iron} g={cyl} p={[x, 0.53, z]} s={[0.35, 0.12, 0.35]} r={[PI / 2, 0, 0]} />
    )))}
  </group>
);

const Bench: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.wood} p={[0, 0.44, 0]} s={[1.8, 0.08, 0.5]} />
    {[-0.8, 0.8].map(x => (
      <M key={x} m={m.iron} p={[x, 0.2, 0]} s={[0.08, 0.4, 0.45]} />
    ))}
    <M m={m.woodD} p={[0.8, 0.65, 0.24]} s={[0.06, 0.5, 0.06]} />
    <M m={m.woodD} p={[-0.8, 0.65, 0.24]} s={[0.06, 0.5, 0.06]} />
    <M m={m.wood} p={[0, 0.85, 0.24]} s={[1.8, 0.5, 0.06]} />
    <M m={m.iron} p={[0.88, 0.51, 0]} s={[0.06, 0.06, 0.5]} />
    <M m={m.iron} p={[-0.88, 0.51, 0]} s={[0.06, 0.06, 0.5]} />
  </group>
);

const Luggage: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.woodD} p={[0, 0.25, 0]} s={[0.8, 0.5, 0.45]} />
    <M m={m.brass} p={[0.2, 0.25, 0]} s={[0.06, 0.52, 0.47]} />
    <M m={m.brass} p={[-0.2, 0.25, 0]} s={[0.06, 0.52, 0.47]} />
    <M m={m.red} p={[0.55, 0.3, 0.1]} s={[0.14, 0.6, 0.42]} />
    <M m={m.iron} p={[0.55, 0.62, 0.1]} s={[0.1, 0.05, 0.05]} />
    <M m={m.green} p={[-0.05, 0.6, 0]} s={[0.55, 0.2, 0.4]} />
  </group>
);

const Lamp: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.iron} p={[0, 0.1, 0]} s={[0.3, 0.2, 0.3]} />
    <M m={m.iron} g={cyl} p={[0, 1.3, 0]} s={[0.06, 2.6, 0.06]} />
    <M m={m.brass} g={cyl} p={[0, 2.62, 0]} s={[0.1, 0.06, 0.1]} />
    <M m={m.lamp} g={sph} p={[0, 2.78, 0]} s={[0.14, 0.14, 0.14]} sh={false} />
  </group>
);

export {Locomotive, Bench, Luggage, Lamp};
