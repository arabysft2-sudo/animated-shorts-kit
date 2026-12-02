import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './spaceship';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const CommandChair: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.iron} p={[0, 0.15, 0]} s={[0.26, 0.3, 0.26]} />
    <M g={cyl} m={m.gold} p={[0, 0.32, 0]} s={[0.3, 0.05, 0.3]} />
    <M m={m.red} p={[0, 0.41, 0]} s={[0.7, 0.14, 0.65]} />
    <M m={m.cream} p={[0, 0.49, 0.05]} s={[0.6, 0.05, 0.5]} />
    <M m={m.red} p={[0, 0.93, -0.32]} s={[0.7, 0.9, 0.12]} />
    <M m={m.gold} p={[0, 1.34, -0.32]} s={[0.7, 0.08, 0.14]} />
    <M m={m.cream} p={[0, 0.93, -0.25]} s={[0.5, 0.6, 0.03]} />
    <M m={m.red} p={[0, 1.48, -0.32]} s={[0.4, 0.22, 0.12]} />
    <M m={m.iron} p={[0.42, 0.72, 0]} s={[0.08, 0.06, 0.5]} />
    <M m={m.iron} p={[-0.42, 0.72, 0]} s={[0.08, 0.06, 0.5]} />
    <M m={m.iron} p={[0.42, 0.6, -0.18]} s={[0.06, 0.24, 0.06]} />
    <M m={m.iron} p={[-0.42, 0.6, -0.18]} s={[0.06, 0.24, 0.06]} />
    {[-0.15, 0, 0.15].map((z, i) => <M key={i} m={m.lamp} p={[0.42, 0.76, z]} s={[0.05, 0.02, 0.05]} sh={false} />)}
  </group>
);

export const ControlPanel: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.panel} p={[0, 0.45, 0]} s={[1.7, 0.9, 0.7]} />
    <M m={m.gold} p={[0, 0.06, 0.36]} s={[1.7, 0.08, 0.03]} />
    <group position={[0, 0.95, 0.02]} rotation={[0.5, 0, 0]}>
      <M m={m.wallD} p={[0, 0, 0]} s={[1.7, 0.08, 0.85]} />
      {[-0.55, 0, 0.55].map((x, i) => <M key={i} g={plane} m={m.screen} p={[x, 0.05, 0]} s={[0.45, 0.55, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />)}
      <M g={plane} m={m.accent} p={[0, 0.05, 0.34]} s={[1.5, 0.12, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} rc={false} />
      {[-0.6, -0.36, -0.12, 0.12, 0.36, 0.6].map((x, i) => <M key={i} m={m.lamp} p={[x, 0.055, -0.36]} s={[0.09, 0.03, 0.09]} sh={false} />)}
    </group>
  </group>
);

export const WallConsole: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.panel} p={[0, 1.15, 0]} s={[1.9, 1.7, 0.15]} />
    {[-0.6, 0, 0.6].map((x, i) => <M key={i} g={plane} m={m.accent} p={[x, 1.35, 0.08]} s={[0.5, 0.6, 1]} sh={false} rc={false} />)}
    <M m={m.wallD} p={[0, 0.75, 0.28]} s={[1.9, 0.06, 0.5]} />
    <M m={m.wallD} p={[0, 0.32, 0.1]} s={[1.9, 0.64, 0.3]} />
    {[-0.6, -0.2, 0.2, 0.6].map((x, i) => <M key={i} m={m.lamp} p={[x, 0.79, 0.35]} s={[0.08, 0.03, 0.08]} sh={false} />)}
  </group>
);

export const CrewSeat: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.iron} p={[0, 0.2, 0]} s={[0.15, 0.4, 0.15]} />
    <M m={m.panel} p={[0, 0.44, 0]} s={[0.5, 0.08, 0.5]} />
    <M m={m.accent} p={[0, 0.49, 0]} s={[0.44, 0.04, 0.44]} />
    <M m={m.panel} p={[0, 0.78, -0.24]} s={[0.5, 0.62, 0.08]} />
    <M m={m.gold} p={[0, 1.07, -0.24]} s={[0.5, 0.05, 0.1]} />
  </group>
);
