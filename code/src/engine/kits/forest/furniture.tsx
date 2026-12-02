import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './forest';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const SHROOMS: [number, number, number][] = [[0, 0, 1], [0.35, 0.2, 0.7], [-0.3, 0.25, 0.55]];

export const AncientTree: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.barkD} p={[0, 2.25, 0]} s={[0.9, 4.5, 0.9]} />
    <M g={cyl} m={m.trunk} p={[0, 0.35, 0]} s={[1.15, 0.7, 1.15]} />
    <M g={box} m={m.iron} p={[0, 1.4, 0.86]} s={[0.7, 1.4, 0.1]} />
    <M g={box} m={m.woodD} p={[-0.42, 1.4, 0.9]} s={[0.12, 1.5, 0.08]} />
    <M g={box} m={m.woodD} p={[0.42, 1.4, 0.9]} s={[0.12, 1.5, 0.08]} />
    <M g={box} m={m.woodD} p={[0, 2.15, 0.9]} s={[0.96, 0.12, 0.08]} />
    <M g={sph} m={m.glow} p={[0, 1.3, 0.88]} s={[0.05, 0.05, 0.05]} sh={false} />
    <M g={sph} m={m.leaf} p={[0, 5.2, 0]} s={[1.8, 1.2, 1.8]} />
    <M g={sph} m={m.leafB} p={[-1.2, 4.7, 0.3]} s={[1.2, 0.9, 1.2]} />
    <M g={sph} m={m.leafC} p={[1.2, 4.8, -0.2]} s={[1.1, 0.85, 1.1]} />
    <M g={cyl16} m={m.cream} p={[1.35, 0.05, 0.55]} s={[0.05, 0.1, 0.05]} />
    <M g={sph} m={m.red} p={[1.35, 0.12, 0.55]} s={[0.12, 0.07, 0.12]} />
    <M g={cyl16} m={m.cream} p={[-1.3, 0.05, 0.7]} s={[0.05, 0.1, 0.05]} />
    <M g={sph} m={m.red} p={[-1.3, 0.12, 0.7]} s={[0.12, 0.07, 0.12]} />
  </group>
);

export const FallenLog: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.trunk} p={[0, 0.5, 0]} s={[0.35, 3.0, 0.35]} r={[Math.PI / 2, 0, 0]} />
    <M g={circ} m={m.cream} p={[0, 0.5, 1.51]} s={[0.33, 0.33, 1]} />
    <M g={circ} m={m.cream} p={[0, 0.5, -1.51]} s={[0.33, 0.33, 1]} r={[0, Math.PI, 0]} />
    <M g={box} m={m.stone} p={[0, 0.15, 1.2]} s={[0.5, 0.3, 0.4]} />
    <M g={box} m={m.stone} p={[0, 0.15, -1.2]} s={[0.5, 0.3, 0.4]} />
    <M g={cyl} m={m.barkD} p={[0.3, 0.85, 0.4]} s={[0.06, 0.4, 0.06]} r={[0, 0, 0.6]} />
  </group>
);

export const Mushroom: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {SHROOMS.map(([x, z, k], i) => (
      <group key={i}>
        <M g={cyl16} m={m.cream} p={[x, 0.1 * k, z]} s={[0.09 * k, 0.2 * k, 0.09 * k]} />
        <M g={sph} m={m.red} p={[x, 0.24 * k, z]} s={[0.22 * k, 0.12 * k, 0.22 * k]} />
        <M g={sph} m={m.cream} p={[x + 0.08 * k, 0.32 * k, z + 0.05 * k]} s={[0.03, 0.03, 0.03]} />
      </group>
    ))}
  </group>
);

export const Bush: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={sph} m={m.leafB} p={[0, 0.35, 0]} s={[0.55, 0.4, 0.55]} />
    <M g={sph} m={m.leaf} p={[-0.45, 0.3, 0.1]} s={[0.4, 0.32, 0.4]} />
    <M g={sph} m={m.leafC} p={[0.45, 0.3, -0.1]} s={[0.38, 0.3, 0.38]} />
    <M g={sph} m={m.red} p={[-0.2, 0.5, 0.45]} s={[0.04, 0.04, 0.04]} />
    <M g={sph} m={m.red} p={[0.25, 0.42, 0.5]} s={[0.04, 0.04, 0.04]} />
    <M g={sph} m={m.red} p={[0.05, 0.6, 0.42]} s={[0.04, 0.04, 0.04]} />
  </group>
);
