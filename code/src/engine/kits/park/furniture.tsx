import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './park';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const Fountain: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.stone} p={[0, 0.25, 0]} s={[1.15, 0.5, 1.15]} />
    <M g={cyl} m={m.stoneD} p={[0, 0.52, 0]} s={[1.25, 0.08, 1.25]} />
    <M g={circ} m={m.water} p={[0, 0.57, 0]} s={[1.05, 1.05, 1]} r={[-PI / 2, 0, 0]} sh={false} />
    <M g={cyl} m={m.stone} p={[0, 0.95, 0]} s={[0.18, 0.9, 0.18]} />
    <M g={cyl} m={m.stone} p={[0, 1.42, 0]} s={[0.55, 0.12, 0.55]} />
    <M g={circ} m={m.water} p={[0, 1.49, 0]} s={[0.45, 0.45, 1]} r={[-PI / 2, 0, 0]} sh={false} />
    <M g={cyl} m={m.brass} p={[0, 1.6, 0]} s={[0.05, 0.3, 0.05]} />
    <M g={sph} m={m.water} p={[0, 1.8, 0]} s={[0.09, 0.09, 0.09]} />
    {[[0.45, 0], [-0.45, 0], [0, 0.45], [0, -0.45]].map(([x, z]) => (
      <M key={`${x},${z}`} g={cyl} m={m.water} p={[x, 1.05, z]} s={[0.04, 0.9, 0.04]} />
    ))}
  </group>
);

export const Bench: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.wood} p={[0, 0.45, 0]} s={[1.8, 0.08, 0.55]} />
    {[-0.8, 0.8].map((x) => <M key={x} m={m.iron} p={[x, 0.225, 0]} s={[0.08, 0.45, 0.5]} />)}
    {[-0.8, 0.8].map((x) => <M key={`p${x}`} m={m.woodD} p={[x, 0.7, -0.26]} s={[0.07, 0.5, 0.07]} />)}
    <M m={m.wood} p={[0, 0.85, -0.26]} s={[1.8, 0.5, 0.07]} r={[-0.1, 0, 0]} />
  </group>
);

export const Tree: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.woodD} p={[0, 0.8, 0]} s={[0.14, 1.6, 0.14]} />
    <M g={sph} m={m.leaf} p={[0, 2.2, 0]} s={[1.0, 0.9, 1.0]} />
    <M g={sph} m={m.leafD} p={[0.55, 1.85, 0.2]} s={[0.7, 0.6, 0.7]} />
    <M g={sph} m={m.leaf} p={[-0.5, 1.9, -0.25]} s={[0.65, 0.55, 0.65]} />
  </group>
);

export const FlowerBed: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const FM = [m.flowerR, m.flowerY, m.flowerP];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M m={m.woodD} p={[0, 0.15, 0.41]} s={[1.8, 0.3, 0.08]} />
      <M m={m.woodD} p={[0, 0.15, -0.41]} s={[1.8, 0.3, 0.08]} />
      <M m={m.woodD} p={[0.86, 0.15, 0]} s={[0.08, 0.3, 0.74]} />
      <M m={m.woodD} p={[-0.86, 0.15, 0]} s={[0.08, 0.3, 0.74]} />
      <M m={m.soil} p={[0, 0.12, 0]} s={[1.64, 0.1, 0.74]} />
      {[
        [-0.6, -0.18], [-0.6, 0.18], [-0.2, -0.18], [-0.2, 0.18],
        [0.2, -0.18], [0.2, 0.18], [0.6, -0.18], [0.6, 0.18]
      ].map(([x, z], i) => <M key={i} g={sph} m={FM[i % 3]} p={[x, 0.26, z]} s={[0.09, 0.09, 0.09]} />)}
    </group>
  );
};

export const Lamp: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.iron} p={[0, 0.06, 0]} s={[0.16, 0.12, 0.16]} />
    <Tb a={[0, 0, 0]} b={[0, 2.6, 0]} r={0.035} m={m.iron} sq />
    <M g={cyl} m={m.brass} p={[0, 2.62, 0]} s={[0.18, 0.06, 0.18]} />
    <M g={cyl} m={m.lamp} p={[0, 2.78, 0]} s={[0.14, 0.22, 0.14]} sh={false} />
    <M g={cyl} m={m.iron} p={[0, 2.90, 0]} s={[0.2, 0.05, 0.2]} />
  </group>
);