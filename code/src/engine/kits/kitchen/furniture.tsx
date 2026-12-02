import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './kitchen';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const jars = ['cream', 'red', 'teal', 'cream', 'red', 'teal'] as const;

export const Counter: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.woodD} p={[0, 0.43, 0]} s={[2.4, 0.86, 0.6]} />
    <M g={box} m={m.cream} p={[0, 0.9, 0]} s={[2.5, 0.06, 0.68]} />
    <M g={box} m={m.wood} p={[-0.6, 0.45, 0.315]} s={[0.9, 0.6, 0.03]} />
    <M g={box} m={m.wood} p={[0.6, 0.45, 0.315]} s={[0.9, 0.6, 0.03]} />
    <M g={box} m={m.brass} p={[-0.45, 0.45, 0.34]} s={[0.05, 0.05, 0.05]} />
    <M g={box} m={m.brass} p={[0.45, 0.45, 0.34]} s={[0.05, 0.05, 0.05]} />
    <M g={box} m={m.woodD} p={[0, 1.85, -0.28]} s={[2.4, 0.7, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 2.18, -0.15]} s={[2.4, 0.05, 0.3]} />
    <M g={box} m={m.woodD} p={[0, 1.52, -0.15]} s={[2.4, 0.05, 0.3]} />
    <M g={box} m={m.woodD} p={[-1.18, 1.85, -0.15]} s={[0.05, 0.7, 0.3]} />
    <M g={box} m={m.woodD} p={[1.18, 1.85, -0.15]} s={[0.05, 0.7, 0.3]} />
    <M g={box} m={m.woodD} p={[0, 1.85, -0.15]} s={[2.3, 0.04, 0.28]} />
    {jars.map((mat, i) => <M key={i} g={cyl16} m={m[mat]} p={[i % 3 === 0 ? -0.9 : i % 3 === 1 ? 0 : 0.9, i < 3 ? 1.62 : 1.95, -0.15]} s={[0.09, 0.16, 0.09]} />)}
    <M g={box} m={m.wood} p={[-0.7, 0.94, 0]} s={[0.5, 0.02, 0.3]} />
    <M g={cyl16} m={m.cream} p={[0.5, 1.04, 0]} s={[0.07, 0.22, 0.07]} />
    <M g={cyl16} m={m.teal} p={[0.75, 1.04, 0]} s={[0.07, 0.22, 0.07]} />
  </group>
);

export const Stove: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.iron} p={[0, 0.43, 0]} s={[1.2, 0.86, 0.6]} />
    <M g={box} m={m.steel} p={[0, 0.9, 0]} s={[1.24, 0.05, 0.64]} />
    <M g={box} m={m.steel} p={[0, 0.42, 0.315]} s={[1.0, 0.55, 0.03]} />
    <Tb a={[-0.45, 0.72, 0.36]} b={[0.45, 0.72, 0.36]} r={0.02} m={m.brass} />
    {[-0.3, 0.3].flatMap((x, xi) => [-0.15, 0.15].map((z, zi) => <M key={xi + '-' + zi} g={cyl16} m={m.iron} p={[x, 0.93, z]} s={[0.16, 0.01, 0.16]} />))}
    <M g={cyl16} m={m.pot} p={[-0.3, 1.06, -0.15]} s={[0.34, 0.26, 0.34]} />
    <M g={cyl16} m={m.steel} p={[-0.3, 1.21, -0.15]} s={[0.36, 0.04, 0.36]} />
    <M g={sph} m={m.brass} p={[-0.3, 1.25, -0.15]} s={[0.04, 0.04, 0.04]} />
    <M g={box} m={m.brass} p={[-0.5, 1.08, -0.15]} s={[0.08, 0.03, 0.03]} />
    <M g={box} m={m.brass} p={[-0.1, 1.08, -0.15]} s={[0.08, 0.03, 0.03]} />
    {[[-0.3, 1.45, -0.15], [-0.26, 1.62, -0.12], [-0.33, 1.78, -0.18]].map((pos, i) => <M key={i} g={sph} m={m.steam} p={pos as V3} s={[[0.09, 0.09, 0.09], [0.07, 0.07, 0.07], [0.06, 0.06, 0.06]][i] as V3} sh={false} rc={false} />)}
    <M g={cyl16} m={m.pot} p={[0.3, 1.03, 0.15]} s={[0.26, 0.2, 0.26]} />
    <M g={cyl16} m={m.steel} p={[0.3, 1.14, 0.15]} s={[0.28, 0.03, 0.28]} />
  </group>
);

export const DiningTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.75, 0]} s={[1.6, 0.06, 1.0]} />
    {[-0.72, 0.72].flatMap((x, xi) => [-0.42, 0.42].map((z, zi) => <M key={xi + '-' + zi} g={box} m={m.woodD} p={[x, 0.36, z]} s={[0.08, 0.72, 0.08]} />))}
    <M g={box} m={m.red} p={[0, 0.79, 0]} s={[1.66, 0.02, 1.06]} />
    <M g={box} m={m.cream} p={[-0.45, 0.81, 0]} s={[0.22, 0.02, 0.22]} />
    <M g={box} m={m.cream} p={[0.45, 0.81, 0]} s={[0.22, 0.02, 0.22]} />
    <M g={cyl16} m={m.teal} p={[-0.45, 0.86, 0.3]} s={[0.07, 0.1, 0.07]} />
    <M g={cyl16} m={m.red} p={[0.45, 0.86, 0.3]} s={[0.07, 0.1, 0.07]} />
    <M g={box} m={m.wood} p={[0, 0.85, 0]} s={[0.3, 0.1, 0.16]} />
    {[[-0.9, 0, 0], [0.9, 0, 0], [0, 0, -0.75], [0, 0, 0.75]].map((pos, i) => (
      <group key={i} position={pos} rotation={[0, [Math.PI / 2, -Math.PI / 2, 0, Math.PI][i], 0]}>
        <M g={box} m={m.wood} p={[0, 0.45, 0]} s={[0.42, 0.05, 0.42]} />
        <M g={box} m={m.woodD} p={[0, 0.72, -0.19]} s={[0.42, 0.5, 0.05]} />
        {[-0.18, 0.18].flatMap((x, xi) => [-0.18, 0.18].map((z, zi) => <M key={xi + '-' + zi} g={box} m={m.woodD} p={[x, 0.225, z]} s={[0.05, 0.45, 0.05]} />))}
      </group>
    ))}
  </group>
);

export const Fridge: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.steel} p={[0, 0.95, 0]} s={[0.7, 1.9, 0.9]} />
    <M g={box} m={m.cream} p={[-0.36, 0.95, 0]} s={[0.04, 1.8, 0.84]} />
    <M g={box} m={m.iron} p={[-0.365, 1.35, 0]} s={[0.045, 0.03, 0.84]} />
    <Tb a={[-0.39, 1.5, 0.3]} b={[-0.39, 1.8, 0.3]} r={0.015} m={m.brass} />
    <Tb a={[-0.39, 0.6, 0.3]} b={[-0.39, 1.0, 0.3]} r={0.015} m={m.brass} />
    <M g={box} m={m.red} p={[-0.39, 1.1, -0.2]} s={[0.05, 0.08, 0.08]} />
    <M g={box} m={m.cream} p={[-0.39, 0.9, -0.2]} s={[0.05, 0.12, 0.1]} />
  </group>
);

export const Sink: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.woodD} p={[0, 0.43, 0]} s={[1.6, 0.86, 0.6]} />
    <M g={box} m={m.cream} p={[0, 0.9, 0]} s={[1.7, 0.06, 0.68]} />
    <M g={box} m={m.steel} p={[0, 0.87, 0]} s={[0.9, 0.12, 0.45]} />
    <M g={box} m={m.iron} p={[0, 0.92, 0]} s={[0.8, 0.02, 0.35]} />
    <Tb a={[0, 0.93, -0.25]} b={[0, 1.35, -0.25]} r={0.02} m={m.iron} />
    <Tb a={[0, 1.35, -0.25]} b={[0, 1.35, 0.05]} r={0.02} m={m.iron} />
    <M g={cyl16} m={m.iron} p={[0, 1.31, 0.05]} s={[0.05, 0.08, 0.05]} />
    {[0.45, 0.55, 0.65].map(x => <M key={x} g={cyl16} m={m.cream} p={[x, 1.03, 0.1]} r={[Math.PI / 2, 0, 0]} s={[0.2, 0.02, 0.2]} />)}
    <M g={cyl16} m={m.teal} p={[-0.6, 1.0, 0.1]} s={[0.06, 0.14, 0.06]} />
  </group>
);
