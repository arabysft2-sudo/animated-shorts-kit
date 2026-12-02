import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './ward';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Bed: React.FC<{m: Mats; p: V3; ry?: number; story?: boolean}> = ({m, p, ry = 0, story = false}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.woodD} p={[0, 0.5, -0.965]} s={[0.95, 1.0, 0.07]} />
    <M g={box} m={m.woodD} p={[0, 0.375, 0.965]} s={[0.95, 0.5, 0.07]} />
    <M g={box} m={m.woodD} p={[-0.44, 0.21, -0.965]} s={[0.07, 0.42, 0.07]} />
    <M g={box} m={m.woodD} p={[0.44, 0.21, -0.965]} s={[0.07, 0.42, 0.07]} />
    <M g={box} m={m.woodD} p={[-0.44, 0.21, 0.965]} s={[0.07, 0.42, 0.07]} />
    <M g={box} m={m.woodD} p={[0.44, 0.21, 0.965]} s={[0.07, 0.42, 0.07]} />
    <M g={box} m={m.woodD} p={[-0.44, 0.42, 0]} s={[0.07, 0.12, 2.0]} />
    <M g={box} m={m.woodD} p={[0.44, 0.42, 0]} s={[0.07, 0.12, 2.0]} />
    <M g={box} m={m.sheet} p={[0, 0.57, 0]} s={[0.9, 0.14, 1.8]} />
    <M g={box} m={m.sheet} p={[0, 0.68, -0.75]} s={[0.85, 0.12, 0.3]} />
    <M g={box} m={m.blanket} p={[0, 0.62, 0.45]} s={[0.9, 0.06, 0.9]} />
    {story && <M g={box} m={m.red} p={[0, 0.66, 0.45]} s={[0.9, 0.02, 0.12]} />}
    <group position={[-0.65, 0, -0.35]}>
      <M g={box} m={m.woodD} p={[0, 0.14, 0]} s={[0.28, 0.28, 0.28]} />
      <M g={cyl16} m={m.cream} p={[0, 0.34, 0]} s={[0.06, 0.12, 0.06]} />
      <M g={cyl16} m={m.cream} p={[0.09, 0.31, 0.05]} s={[0.04, 0.06, 0.04]} />
    </group>
  </group>
);

export const Desk: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.78, 0]} s={[1.6, 0.08, 0.9]} />
    <M g={box} m={m.woodD} p={[-0.74, 0.39, -0.41]} s={[0.08, 0.78, 0.08]} />
    <M g={box} m={m.woodD} p={[0.74, 0.39, -0.41]} s={[0.08, 0.78, 0.08]} />
    <M g={box} m={m.woodD} p={[-0.74, 0.39, 0.41]} s={[0.08, 0.78, 0.08]} />
    <M g={box} m={m.woodD} p={[0.74, 0.39, 0.41]} s={[0.08, 0.78, 0.08]} />
    <M g={box} m={m.woodD} p={[0.4, 0.6, 0.46]} s={[0.5, 0.25, 0.05]} />
    <M g={box} m={m.woodD} p={[0, 0.45, 0.75]} s={[0.45, 0.05, 0.45]} />
    <M g={box} m={m.woodD} p={[0, 0.72, 0.95]} s={[0.45, 0.5, 0.05]} />
    <M g={box} m={m.woodD} p={[-0.2, 0.225, 0.72]} s={[0.08, 0.45, 0.08]} />
    <M g={box} m={m.woodD} p={[0.2, 0.225, 0.72]} s={[0.08, 0.45, 0.08]} />
    <M g={box} m={m.woodD} p={[-0.2, 0.225, 0.78]} s={[0.08, 0.45, 0.08]} />
    <M g={box} m={m.woodD} p={[0.2, 0.225, 0.78]} s={[0.08, 0.45, 0.08]} />
    <M g={sph} m={m.lamp} p={[-0.5, 0.9, -0.2]} s={[0.07, 0.07, 0.07]} />
    <Tb a={[-0.5, 0.82, -0.2]} b={[-0.5, 0.86, -0.2]} r={0.008} m={m.iron} />
    <M g={box} m={m.sheet} p={[0.1, 0.83, 0.1]} s={[0.3, 0.01, 0.22]} r={[0.05, 0.1, 0]} />
    <M g={box} m={m.sheet} p={[0.13, 0.835, 0.13]} s={[0.3, 0.01, 0.22]} r={[0.08, 0.12, 0]} />
    <M g={box} m={m.sheet} p={[0.07, 0.825, 0.07]} s={[0.3, 0.01, 0.22]} r={[0.02, 0.08, 0]} />
    <M g={cyl16} m={m.wood} p={[0.45, 0.95, -0.15]} s={[0.03, 0.25, 0.03]} />
    <M g={cyl16} m={m.brass} p={[0.45, 0.83, -0.15]} s={[0.05, 0.02, 0.05]} />
    <M g={cyl16} m={m.brass} p={[0.45, 0.86, -0.15]} s={[0.035, 0.02, 0.035]} />
  </group>
);

export const Cabinet: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.woodD} p={[0, 1.6, -0.04]} s={[0.9, 1.2, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 2.18, 0.02]} s={[0.9, 0.06, 0.12]} />
    <M g={box} m={m.woodD} p={[0, 1.02, 0.02]} s={[0.9, 0.06, 0.12]} />
    <M g={box} m={m.woodD} p={[-0.42, 1.6, 0.02]} s={[0.06, 1.2, 0.12]} />
    <M g={box} m={m.woodD} p={[0.42, 1.6, 0.02]} s={[0.06, 1.2, 0.12]} />
    <M g={plane} m={m.glass} p={[0, 1.6, 0.09]} s={[0.8, 1.1, 1]} />
    <M g={box} m={m.wood} p={[0, 1.35, 0.02]} s={[0.8, 0.03, 0.08]} />
    <M g={box} m={m.wood} p={[0, 1.75, 0.02]} s={[0.8, 0.03, 0.08]} />
    <M g={cyl16} m={m.bottleGreen} p={[-0.25, 1.42, 0]} s={[0.04, 0.12, 0.04]} />
    <M g={cyl16} m={m.bottleOchre} p={[0, 1.42, 0]} s={[0.04, 0.12, 0.04]} />
    <M g={cyl16} m={m.bottleBlue} p={[0.25, 1.42, 0]} s={[0.04, 0.12, 0.04]} />
    <M g={cyl16} m={m.bottleRed} p={[-0.25, 1.82, 0]} s={[0.04, 0.12, 0.04]} />
    <M g={cyl16} m={m.bottleBrown} p={[0, 1.82, 0]} s={[0.04, 0.12, 0.04]} />
    <M g={cyl16} m={m.bottleWhite} p={[0.25, 1.82, 0]} s={[0.04, 0.12, 0.04]} />
  </group>
);

export const Basin: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <Tb a={[-0.2, 0, -0.15]} b={[-0.2, 0.7, -0.15]} r={0.015} m={m.iron} />
    <Tb a={[0.2, 0, -0.15]} b={[0.2, 0.7, -0.15]} r={0.015} m={m.iron} />
    <Tb a={[-0.2, 0, 0.15]} b={[-0.2, 0.7, 0.15]} r={0.015} m={m.iron} />
    <Tb a={[0.2, 0, 0.15]} b={[0.2, 0.7, 0.15]} r={0.015} m={m.iron} />
    <M g={box} m={m.wood} p={[0, 0.72, 0]} s={[0.55, 0.05, 0.4]} />
    <M g={cyl16} m={m.cream} p={[0, 0.8, 0]} s={[0.16, 0.12, 0.16]} />
    <M g={cyl16} m={m.cream} p={[0.18, 0.82, -0.08]} s={[0.06, 0.14, 0.06]} />
    <M g={box} m={m.sheet} p={[-0.15, 0.76, 0.18]} s={[0.2, 0.02, 0.3]} />
  </group>
);
