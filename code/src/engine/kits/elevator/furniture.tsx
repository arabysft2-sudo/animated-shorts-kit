import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './elevator';

const PI = Math.PI;
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const FLOORS: [number, number][] = [[-0.08, 1.45], [0.08, 1.45], [-0.08, 1.3], [0.08, 1.3], [-0.08, 1.15], [0.08, 1.15]];

const ButtonPanel: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.steelD} p={[0, 1.1, 0]} s={[0.35, 1.0, 0.06]} />
    <M m={m.lamp} p={[0, 1.55, 0.035]} s={[0.05, 0.03, 0.01]} />
    <M m={m.iron} p={[0, 0.68, 0.032]} s={[0.2, 0.05, 0.01]} />
    {FLOORS.map(([x, y], i) => (
      <M key={i} m={m.brass} g={cyl} p={[x, y, 0.035]} s={[0.03, 0.02, 0.03]} r={[PI / 2, 0, 0]} />
    ))}
    <M m={m.red} g={cyl} p={[0, 0.85, 0.04]} s={[0.045, 0.025, 0.045]} r={[PI / 2, 0, 0]} />
    <M m={m.iron} g={cyl} p={[0, 0.85, 0.032]} s={[0.055, 0.01, 0.055]} r={[PI / 2, 0, 0]} />
  </group>
);

const Handrail: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <Tb a={[-0.8, 0.95, 0]} b={[0.8, 0.95, 0]} r={0.02} m={m.brass} />
    <Tb a={[-0.6, 0.95, -0.06]} b={[-0.6, 0.95, 0]} r={0.012} m={m.iron} />
    <Tb a={[0.6, 0.95, -0.06]} b={[0.6, 0.95, 0]} r={0.012} m={m.iron} />
  </group>
);

const Mirror: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <group rotation={[0, PI / 2, 0]}>
      <M m={m.mirror} g={plane} p={[0, 1.3, 0.02]} s={[1.0, 1.4, 1]} />
      <M m={m.brass} p={[0, 2.02, 0.02]} s={[1.08, 0.04, 0.02]} />
      <M m={m.brass} p={[0, 0.58, 0.02]} s={[1.08, 0.04, 0.02]} />
      <M m={m.brass} p={[-0.52, 1.3, 0.02]} s={[0.04, 1.48, 0.02]} />
      <M m={m.brass} p={[0.52, 1.3, 0.02]} s={[0.04, 1.48, 0.02]} />
    </group>
  </group>
);

const Bench: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.wood} p={[0, 0.45, 0]} s={[0.7, 0.06, 0.35]} />
    <M m={m.woodD} p={[0.3, 0.21, 0.13]} s={[0.05, 0.42, 0.05]} />
    <M m={m.woodD} p={[-0.3, 0.21, 0.13]} s={[0.05, 0.42, 0.05]} />
    <M m={m.woodD} p={[0.3, 0.21, -0.13]} s={[0.05, 0.42, 0.05]} />
    <M m={m.woodD} p={[-0.3, 0.21, -0.13]} s={[0.05, 0.42, 0.05]} />
    <M m={m.wood} p={[0, 0.75, -0.16]} s={[0.7, 0.5, 0.04]} />
    <M m={m.red} p={[0, 0.505, 0]} s={[0.62, 0.05, 0.3]} />
  </group>
);

export {ButtonPanel, Handrail, Mirror, Bench};
