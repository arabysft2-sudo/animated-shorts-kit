import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './cave';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);
const cone = new THREE.ConeGeometry(1, 1, 12), cone6 = new THREE.ConeGeometry(1, 1, 6);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

const SPILL: V3[] = [[0.3, 0.05, 0.6], [-0.2, 0.05, 0.65], [0.55, 0.05, 0.45]];

export const TreasureChest: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const COINS: number[] = [-0.35, -0.18, 0, 0.18, 0.35];
  return (
    <group position={p} scale={[1, 1, 1]} rotation={[0, ry, 0]}>
      <M g={box} m={m.woodD} p={[0, 0.075, 0]} s={[1.0, 0.15, 0.6]} />
      <M g={box} m={m.woodD} p={[0, 0.35, 0.28]} s={[1.0, 0.4, 0.05]} />
      <M g={box} m={m.woodD} p={[0, 0.35, -0.28]} s={[1.0, 0.4, 0.05]} />
      <M g={box} m={m.woodD} p={[-0.475, 0.35, 0]} s={[0.05, 0.4, 0.55]} />
      <M g={box} m={m.woodD} p={[0.475, 0.35, 0]} s={[0.05, 0.4, 0.55]} />
      <M g={box} m={m.gold} p={[0, 0.45, 0]} s={[0.9, 0.2, 0.5]} />
      {COINS.map((x, i) => (
        <mesh key={i} geometry={sph} material={m.gold} position={[x, 0.56, 0]} scale={[0.09, 0.06, 0.09]} castShadow />
      ))}
      <M g={box} m={m.iron} p={[0, 0.35, 0.31]} s={[0.08, 0.42, 0.02]} />
      <group position={[0, 0.55, -0.28]} rotation={[-1.9, 0, 0]}>
        <M g={box} m={m.woodD} p={[0, 0, 0.3]} s={[1.0, 0.08, 0.6]} />
        <M g={box} m={m.iron} p={[0, 0.05, 0.3]} s={[0.1, 0.02, 0.6]} />
      </group>
      {SPILL.map((q, i) => (
        <mesh key={i} geometry={sph} material={m.gold} position={q} scale={[0.07, 0.045, 0.07]} castShadow />
      ))}
    </group>
  );
};

export const Spike: React.FC<{m: Mats; p: V3; h: number; down?: boolean}> = ({m, p, h, down = false}) => {
  return (
    <group position={p}>
      <M g={cyl} m={m.rockD} p={down ? [0, -0.05, 0] : [0, 0.05, 0]} s={[0.3, 0.1, 0.3]} />
      <M g={cone} m={m.rock} p={down ? [0, -h / 2, 0] : [0, h / 2, 0]} s={[0.22, h, 0.22]} r={down ? [PI, 0, 0] : undefined} />
    </group>
  );
};

export const Crystal: React.FC<{m: Mats; p: V3}> = ({m, p}) => {
  return (
    <group position={p}>
      <M g={cyl} m={m.rockD} p={[0, 0.04, 0]} s={[0.4, 0.08, 0.4]} />
      <M g={cone6} m={m.gem} p={[0, 0.25, 0]} s={[0.14, 0.5, 0.14]} sh={false} />
      <M g={cone6} m={m.gemB} p={[0.22, 0.175, 0.1]} s={[0.11, 0.35, 0.11]} r={[0, 0, -0.25]} sh={false} />
      <M g={cone6} m={m.gem} p={[-0.2, 0.14, -0.08]} s={[0.1, 0.28, 0.1]} r={[0, 0, 0.3]} sh={false} />
    </group>
  );
};

export const Torch: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={box} m={m.iron} p={[0, 1.5, -0.02]} s={[0.15, 0.15, 0.03]} />
      <M g={box} m={m.iron} p={[0, 1.5, 0.1]} s={[0.05, 0.05, 0.3]} />
      <M g={cyl} m={m.woodD} p={[0, 1.65, 0.28]} s={[0.04, 0.4, 0.04]} r={[0.4, 0, 0]} />
      <M g={cone} m={m.flame} p={[0, 1.95, 0.35]} s={[0.09, 0.25, 0.09]} sh={false} />
      <M g={sph} m={m.flame} p={[0, 1.88, 0.35]} s={[0.06, 0.08, 0.06]} sh={false} />
    </group>
  );
};

export const Rock: React.FC<{m: Mats; p: V3; s?: number}> = ({m, p, s = 1}) => {
  return (
    <group position={p} scale={[s, s, s]}>
      <M g={sph} m={m.rock} p={[0, 0.25, 0]} s={[0.5, 0.35, 0.45]} />
      <M g={sph} m={m.rockD} p={[0.3, 0.18, 0.15]} s={[0.3, 0.22, 0.28]} />
      <M g={sph} m={m.rockL} p={[-0.28, 0.15, -0.1]} s={[0.25, 0.18, 0.24]} />
    </group>
  );
};