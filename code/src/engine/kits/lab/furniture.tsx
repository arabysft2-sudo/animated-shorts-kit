
import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './lab';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const BENCH_LEGS: V3[] = [[1.1, 0.43, 0.38], [-1.1, 0.43, 0.38], [1.1, 0.43, -0.38], [-1.1, 0.43, -0.38]];
const TABLE_LEGS: V3[] = [[0.35, 0.36, 0.25], [-0.35, 0.36, 0.25], [0.35, 0.36, -0.25], [-0.35, 0.36, -0.25]];

export const LabBench: React.FC<{m: Mats; p: V3; ry?: number; story?: boolean}> = ({m, p, ry, story}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.wood} p={[0, 0.9, 0]} s={[2.4, 0.08, 0.9]} />
    {BENCH_LEGS.map(([x, y, z], i) => <M key={i} m={m.woodD} p={[x, y, z]} s={[0.08, 0.86, 0.08]} />)}
    <M m={m.woodD} p={[0, 0.25, 0]} s={[2.2, 0.05, 0.8]} />
    <M m={m.cream} p={[0.9, 0.95, 0]} s={[0.4, 0.06, 0.5]} />
    <Tb a={[0.9, 0.94, -0.2]} b={[0.9, 1.15, -0.2]} r={0.015} m={m.iron} />
    <Tb a={[0.9, 1.15, -0.2]} b={[0.9, 1.15, 0.05]} r={0.015} m={m.iron} />
    <M m={m.woodD} p={[-0.9, 0.99, 0]} s={[0.5, 0.1, 0.2]} />
    {[-1.08, -0.96, -0.84, -0.72].map((x, i) => <M key={i} g={cyl16} m={i < 2 ? m.bottleBlue : m.bottleWhite} p={[x, 1.09, 0]} s={[0.05, 0.2, 0.05]} />)}
    {([[-0.3, m.bottleGreen], [0.0, m.bottleOchre], [0.3, m.bottleRed]] as [number, THREE.Material][]).map(([x, mat], i) => <M key={i} g={cyl16} m={mat} p={[x, 1.04, 0.1]} s={[0.12, 0.2, 0.12]} />)}
    <M g={cyl16} m={m.iron} p={[0.55, 0.97, -0.15]} s={[0.08, 0.06, 0.08]} />
    <M g={cyl} m={m.flame} p={[0.55, 1.06, -0.15]} s={[0.03, 0.12, 0.03]} />
    {story && <>
      <M g={sph} m={m.greenLiq} p={[-0.55, 1.08, -0.1]} s={[0.16, 0.16, 0.16]} />
      <M g={cyl16} m={m.bottleWhite} p={[-0.55, 1.28, -0.1]} s={[0.06, 0.16, 0.06]} />
      <M g={sph} m={m.steam} p={[-0.6, 1.05, -0.08]} s={[0.03, 0.03, 0.03]} />
      <M g={sph} m={m.steam} p={[-0.5, 1.12, -0.12]} s={[0.03, 0.03, 0.03]} />
      <M g={sph} m={m.steam} p={[-0.55, 1.18, -0.06]} s={[0.03, 0.03, 0.03]} />
      <M g={sph} m={m.steam} p={[-0.55, 1.42, -0.1]} s={[0.05, 0.05, 0.05]} />
      <M g={sph} m={m.steam} p={[-0.52, 1.52, -0.1]} s={[0.04, 0.04, 0.04]} />
    </>}
  </group>
);

export const Microscope: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.wood} p={[0, 0.75, 0]} s={[0.8, 0.06, 0.6]} />
    {TABLE_LEGS.map(([x, y, z], i) => <M key={i} m={m.woodD} p={[x, y, z]} s={[0.06, 0.72, 0.06]} />)}
    <M m={m.iron} p={[0, 0.81, 0]} s={[0.3, 0.06, 0.2]} />
    <Tb a={[0, 0.84, -0.06]} b={[0, 1.25, -0.06]} r={0.02} m={m.iron} />
    <M m={m.brass} p={[0, 1.0, 0.05]} s={[0.22, 0.03, 0.16]} />
    <Tb a={[0, 1.25, -0.06]} b={[0.12, 1.5, 0.08]} r={0.035} m={m.brass} />
    <M g={cyl16} m={m.iron} p={[0.13, 1.53, 0.09]} s={[0.05, 0.06, 0.05]} />
    <M g={cyl16} m={m.iron} p={[0.02, 1.06, 0.06]} s={[0.04, 0.08, 0.04]} />
    <M m={m.cream} p={[0, 1.02, 0.05]} s={[0.14, 0.01, 0.08]} />
  </group>
);

export const Skeleton: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.iron} p={[0, 0.03, 0]} s={[0.5, 0.06, 0.5]} />
    <Tb a={[0, 0.06, 0]} b={[0, 1.55, 0]} r={0.02} m={m.iron} />
    <M g={sph} m={m.bone} p={[0, 1.62, 0]} s={[0.11, 0.12, 0.11]} />
    <M m={m.bone} p={[0, 1.52, 0.06]} s={[0.12, 0.05, 0.08]} />
    <Tb a={[0, 1.5, 0]} b={[0, 0.95, 0]} r={0.025} m={m.bone} />
    {[1.42, 1.32, 1.22, 1.12].map((y, i) => <M key={i} m={m.bone} p={[0, y, 0]} s={[0.34, 0.03, 0.2]} />)}
    <M m={m.bone} p={[0, 0.88, 0]} s={[0.3, 0.12, 0.18]} />
    <Tb a={[0, 1.45, 0]} b={[-0.22, 1.05, 0]} r={0.015} m={m.bone} />
    <Tb a={[0, 1.45, 0]} b={[0.22, 1.05, 0]} r={0.015} m={m.bone} />
    <Tb a={[-0.1, 0.82, 0]} b={[-0.1, 0.08, 0]} r={0.02} m={m.bone} />
    <Tb a={[0.1, 0.82, 0]} b={[0.1, 0.08, 0]} r={0.02} m={m.bone} />
    <M m={m.bone} p={[-0.1, 0.075, 0.05]} s={[0.08, 0.03, 0.16]} />
    <M m={m.bone} p={[0.1, 0.075, 0.05]} s={[0.08, 0.03, 0.16]} />
  </group>
);

export const BottleShelf: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.woodD} p={[0, 1.0, -0.16]} s={[1.6, 2.0, 0.04]} />
    <M m={m.woodD} p={[-0.78, 1.0, 0]} s={[0.06, 2.0, 0.35]} />
    <M m={m.woodD} p={[0.78, 1.0, 0]} s={[0.06, 2.0, 0.35]} />
    <M m={m.woodD} p={[0, 1.97, 0]} s={[1.6, 0.06, 0.35]} />
    <M m={m.woodD} p={[0, 0.03, 0]} s={[1.6, 0.06, 0.35]} />
    {[0.55, 1.05, 1.55].map((y, i) => <M key={i} m={m.wood} p={[0, y, 0]} s={[1.5, 0.04, 0.3]} />)}
    {([[-0.6, 0.69, m.bottleGreen], [-0.3, 0.69, m.bottleOchre], [0.0, 0.69, m.bottleBlue], [0.3, 0.69, m.bottleRed], [0.6, 0.69, m.bottleBrown], [-0.45, 1.19, m.bottleWhite], [-0.15, 1.19, m.bottleGreen], [0.15, 1.19, m.bottleBlue], [0.45, 1.19, m.bottleOchre], [-0.3, 1.69, m.bottleRed], [0.0, 1.69, m.bottleWhite], [0.3, 1.69, m.bottleBrown]] as [number, number, THREE.Material][]).map(([x, y, mat], i) => <React.Fragment key={i}><M g={cyl16} m={mat} p={[x, y, 0]} s={[0.09, 0.24, 0.09]} /><M g={cyl16} m={mat} p={[x, y + 0.14, 0]} s={[0.04, 0.08, 0.04]} /></React.Fragment>)}
  </group>
);
