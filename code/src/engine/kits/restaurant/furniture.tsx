import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './restaurant';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);
const cone = new THREE.CylinderGeometry(0.3, 1, 1, 18, 1, true);
const PI = Math.PI;

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const DiningTable: React.FC<{m: Mats; p: V3; ry?: number; story?: boolean}> = ({m, p, ry = 0, story = false}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.wood} p={[0, 0.74, 0]} s={[1.2, 0.06, 0.8]} />
    <M m={m.cloth} p={[0, 0.755, 0]} s={[1.26, 0.03, 0.86]} />
    {[[-0.52, -0.32], [0.52, -0.32], [-0.52, 0.32], [0.52, 0.32]].map(([x, z], i) => <M key={i} m={m.woodD} p={[x, 0.37, z]} s={[0.07, 0.74, 0.07]} />)}
    {[-1, 1].map(sd => (
      <group key={sd} position={[0, 0, sd * 0.78]}>
        <M m={m.wood} p={[0, 0.45, 0]} s={[0.42, 0.05, 0.42]} />
        <M m={m.woodD} p={[0, 0.72, sd * 0.19]} s={[0.42, 0.55, 0.05]} />
        {[[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].map(([x, z], i) => <M key={i} m={m.woodD} p={[x, 0.225, z]} s={[0.04, 0.45, 0.04]} />)}
      </group>
    ))}
    <M g={cyl} m={m.plate} p={[-0.3, 0.78, 0]} s={[0.13, 0.015, 0.13]} />
    <M g={cyl} m={m.plate} p={[0.3, 0.78, 0]} s={[0.13, 0.015, 0.13]} />
    <M g={cyl} m={m.cream} p={[-0.15, 0.83, 0]} s={[0.04, 0.12, 0.04]} />
    <M g={cyl} m={m.cream} p={[0.15, 0.83, 0]} s={[0.04, 0.12, 0.04]} />
    <M g={sph} m={m.lamp} p={[-0.15, 0.91, 0]} s={[0.025, 0.04, 0.025]} sh={false} rc={false} />
    <M g={sph} m={m.lamp} p={[0.15, 0.91, 0]} s={[0.025, 0.04, 0.025]} sh={false} rc={false} />
    {story && <><M g={cyl} m={m.green} p={[0, 0.82, 0.25]} s={[0.05, 0.1, 0.05]} />
      <M g={sph} m={m.red} p={[0, 0.92, 0.25]} s={[0.04, 0.04, 0.04]} sh={false} />
      <M g={sph} m={m.leaf} p={[-0.05, 0.9, 0.25]} s={[0.03, 0.03, 0.03]} sh={false} />
      <M g={sph} m={m.leaf} p={[0.05, 0.9, 0.25]} s={[0.03, 0.03, 0.03]} sh={false} /></>}
  </group>
);

export const Counter: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.woodD} p={[0, 0.5, 0]} s={[0.7, 1.0, 3.0]} />
    <M m={m.wood} p={[0, 1.06, 0]} s={[0.8, 0.06, 3.1]} />
    <Tb a={[-0.38, 0.15, -1.4]} b={[-0.38, 0.15, 1.4]} r={0.015} m={m.brass} />
    {[-1, 0, 1].map(z => <M key={z} m={m.wood} p={[-0.36, 0.5, z]} s={[0.03, 0.7, 0.8]} />)}
    <group position={[0, 1.09, 0.9]}>
      <M m={m.brass} p={[0, 0.12, 0]} s={[0.4, 0.24, 0.35]} />
      <M m={m.cream} p={[0, 0.08, 0.18]} s={[0.32, 0.1, 0.02]} />
      <M m={m.brass} p={[0, 0.26, 0]} s={[0.34, 0.04, 0.3]} />
      <Tb a={[0.18, 0.28, 0]} b={[0.26, 0.36, 0]} r={0.012} m={m.brass} />
      <M g={sph} m={m.red} p={[0.26, 0.37, 0]} s={[0.025, 0.025, 0.025]} sh={false} />
    </group>
    <M g={cyl} m={m.green} p={[0.1, 1.18, -0.6]} s={[0.04, 0.18, 0.04]} />
    <M g={cyl} m={m.leaf} p={[0.1, 1.18, -0.35]} s={[0.04, 0.18, 0.04]} />
    <M g={cyl} m={m.red} p={[0.1, 1.18, -0.1]} s={[0.04, 0.18, 0.04]} />
    {[-0.9, 0, 0.9].map(z => (
      <group key={z} position={[-0.95, 0, z]}>
        <M g={cyl} m={m.iron} p={[0, 0.02, 0]} s={[0.16, 0.04, 0.16]} />
        <M g={cyl} m={m.iron} p={[0, 0.31, 0]} s={[0.03, 0.62, 0.03]} />
        <M g={cyl} m={m.wood} p={[0, 0.62, 0]} s={[0.19, 0.05, 0.19]} />
      </group>
    ))}
  </group>
);

export const PendantLamp: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.iron} p={[0, 0.325, 0]} s={[0.008, 0.65, 0.008]} sh={false} rc={false} />
    <M g={cyl} m={m.iron} p={[0, 0.6, 0]} s={[0.05, 0.03, 0.05]} sh={false} rc={false} />
    <M g={cone} m={m.cloth} p={[0, 0.1, 0]} s={[0.46, 0.2, 0.46]} sh={false} rc={false} />
    <M g={sph} m={m.lamp} p={[0, -0.02, 0]} s={[0.07, 0.07, 0.07]} sh={false} rc={false} />
  </group>
);

export const MenuBoard: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.woodD} p={[0, 1.9, 0]} s={[1.5, 1.2, 0.05]} />
    <M g={plane} m={m.chalk} p={[0, 1.9, 0.03]} s={[1.36, 1.06, 1]} sh={false} rc={false} />
    <M m={m.wood} p={[0, 1.28, 0.06]} s={[1.4, 0.04, 0.08]} />
    <M g={cyl} m={m.cream} p={[-0.3, 1.32, 0.06]} s={[0.01, 0.06, 0.01]} r={[0, 0, PI / 2]} sh={false} />
    <M g={cyl} m={m.cream} p={[0.3, 1.32, 0.06]} s={[0.01, 0.06, 0.01]} r={[0, 0, PI / 2]} sh={false} />
  </group>
);

export const Plant: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.cloth} p={[0, 0.2, 0]} s={[0.18, 0.4, 0.18]} />
    <M g={cyl} m={m.iron} p={[0, 0.39, 0]} s={[0.16, 0.02, 0.16]} />
    <Tb a={[0, 0.4, 0]} b={[0, 0.9, 0]} r={0.02} m={m.woodD} />
    <M g={sph} m={m.leaf} p={[0, 1.0, 0]} s={[0.28, 0.28, 0.28]} />
    <M g={sph} m={m.green} p={[0.2, 0.85, 0.1]} s={[0.2, 0.2, 0.2]} />
    <M g={sph} m={m.leaf} p={[-0.18, 0.88, -0.08]} s={[0.22, 0.22, 0.22]} />
  </group>
);
