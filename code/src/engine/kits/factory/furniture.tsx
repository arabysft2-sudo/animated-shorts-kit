import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './factory';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const PressMachine: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const stripeX = [-0.72, -0.36, 0, 0.36, 0.72];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={box} m={m.steelD} p={[0, 0.25, 0]} s={[1.8, 0.5, 1.2]} />
      {stripeX.map((x, i) => (
        <M key={x} g={box} m={i % 2 === 0 ? m.yellow : m.red} p={[x, 0.28, 0.61]} s={[0.32, 0.08, 0.02]} />
      ))}
      <M g={box} m={m.steel} p={[-0.7, 1.45, -0.3]} s={[0.25, 1.9, 0.3]} />
      <M g={box} m={m.steel} p={[0.7, 1.45, -0.3]} s={[0.25, 1.9, 0.3]} />
      <M g={box} m={m.steel} p={[0, 2.5, 0]} s={[1.8, 0.25, 0.9]} />
      <M g={box} m={m.yellow} p={[0, 2.125, -0.1]} s={[0.7, 0.5, 0.6]} />
      <M g={box} m={m.iron} p={[0, 0.55, 0]} s={[0.9, 0.1, 0.8]} />
      <M g={box} m={m.red} p={[0, 0.68, 0]} s={[0.5, 0.16, 0.5]} />
      <Tb a={[0.85, 2.3, -0.3]} b={[1.25, 1.7, -0.3]} r={0.04} m={m.iron} />
      <M g={cyl} m={m.red} p={[1.25, 1.66, -0.3]} s={[0.07, 0.12, 0.07]} />
      <M g={circ} m={m.dial} p={[-0.45, 2.5, 0.46]} s={[0.14, 0.14, 1]} />
      <M g={circ} m={m.dial} p={[0.45, 2.5, 0.46]} s={[0.14, 0.14, 1]} />
    </group>
  );
};

const LEGS: [number, number][] = [[-1, -0.38], [1, -0.38], [-1, 0.38], [1, 0.38]];

export const Workbench: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.wood} p={[0, 0.85, 0]} s={[2.2, 0.1, 0.9]} />
    {LEGS.map(([x, z]) => (
      <M key={`${x}-${z}`} g={box} m={m.woodD} p={[x, 0.4, z]} s={[0.1, 0.8, 0.1]} />
    ))}
    <M g={box} m={m.woodD} p={[0, 0.25, 0]} s={[2.0, 0.06, 0.8]} />
    <M g={box} m={m.iron} p={[-0.85, 0.95, 0]} s={[0.25, 0.1, 0.3]} />
    <M g={box} m={m.steel} p={[-0.85, 1.06, 0]} s={[0.08, 0.14, 0.3]} />
    <Tb a={[0.2, 0.92, 0.1]} b={[0.6, 0.92, 0.1]} r={0.02} m={m.woodD} />
    <M g={box} m={m.iron} p={[0.65, 0.92, 0.1]} s={[0.16, 0.07, 0.07]} />
    {[-0.3, 0, 0.3].map((x) => (
      <M key={x} g={box} m={m.steel} p={[x, 0.94, -0.25]} s={[0.14, 0.08, 0.14]} />
    ))}
    <M g={box} m={m.steel} p={[0.45, 0.915, 0.3]} s={[0.3, 0.03, 0.06]} />
    <M g={box} m={m.steel} p={[0.62, 0.915, 0.27]} s={[0.06, 0.03, 0.03]} />
    <M g={box} m={m.steel} p={[0.62, 0.915, 0.33]} s={[0.06, 0.03, 0.03]} />
  </group>
);

const BTNS: [number, number, string][] = [[-0.2, 1.25, 'y'], [0, 1.25, 'g'], [0.2, 1.25, 'y'], [-0.2, 1.0, 'g'], [0, 1.0, 'y'], [0.2, 1.0, 'g']];

export const ControlPanel: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.steelD} p={[0, 0.8, 0]} s={[0.9, 1.6, 0.4]} />
    <M g={box} m={m.cream} p={[0, 1.0, 0.21]} s={[0.7, 0.9, 0.02]} />
    {BTNS.map(([x, y, c]) => (
      <M key={`${x}-${y}-${c}`} g={cyl} m={c === 'y' ? m.yellow : m.steel} p={[x, y, 0.23]} s={[0.06, 0.04, 0.06]} r={[PI / 2, 0, 0]} />
    ))}
    <M g={cyl} m={m.red} p={[0, 0.72, 0.23]} s={[0.09, 0.05, 0.09]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.lamp} p={[0, 1.66, 0]} s={[0.08, 0.12, 0.08]} />
    <M g={circ} m={m.dial} p={[-0.2, 0.72, 0.225]} s={[0.08, 0.08, 1]} />
  </group>
);

export const Crate: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.crate} p={[0, 0.4, 0]} s={[0.8, 0.8, 0.8]} />
    <M g={box} m={m.woodD} p={[0, 0.15, 0]} s={[0.82, 0.08, 0.82]} />
    <M g={box} m={m.woodD} p={[0, 0.65, 0]} s={[0.82, 0.08, 0.82]} />
  </group>
);

export const ToolWall: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const ws = [-0.7, 0, 0.7];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={box} m={m.peg} p={[0, 1.7, 0]} s={[2.2, 1.4, 0.06]} />
      {ws.map((x) => (
        <React.Fragment key={x}>
          <M g={box} m={m.steel} p={[x, 1.7, 0.045]} s={[0.08, 0.5, 0.03]} />
          <M g={box} m={m.steel} p={[x, 2.0, 0.045]} s={[0.16, 0.1, 0.03]} />
        </React.Fragment>
      ))}
      <Tb a={[0.45, 1.35, 0.05]} b={[0.45, 1.75, 0.05]} r={0.02} m={m.woodD} />
      <M g={box} m={m.iron} p={[0.45, 1.78, 0.045]} s={[0.18, 0.08, 0.04]} />
    </group>
  );
};
