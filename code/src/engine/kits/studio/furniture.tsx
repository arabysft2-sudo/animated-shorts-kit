import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './studio';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const NewsDesk: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.wood} p={[0, 0.78, 0]} s={[2.4, 0.08, 0.9]} />
    <M g={box} m={m.woodD} p={[0, 0.4, 0.42]} s={[2.4, 0.72, 0.06]} />
    <M g={box} m={m.red} p={[0, 0.62, 0.46]} s={[2.4, 0.1, 0.02]} />
    <M g={box} m={m.woodD} p={[-1.15, 0.39, 0]} s={[0.06, 0.78, 0.84]} />
    <M g={box} m={m.woodD} p={[1.15, 0.39, 0]} s={[0.06, 0.78, 0.84]} />
    {[-0.6, 0.6].map(x => (
      <React.Fragment key={x}>
        <M g={cyl16} m={m.iron} p={[x, 0.835, 0.1]} s={[0.05, 0.03, 0.05]} />
        <Tb a={[x, 0.85, 0.1]} b={[x, 1.05, 0.25]} r={0.012} m={m.iron} />
        <M g={sph} m={m.iron} p={[x, 1.08, 0.27]} s={[0.05, 0.05, 0.05]} />
      </React.Fragment>
    ))}
    <M g={box} m={m.sheet} p={[0.1, 0.825, -0.1]} s={[0.3, 0.01, 0.22]} r={[0.02, 0.1, 0]} />
    <M g={box} m={m.sheet} p={[0.13, 0.83, -0.08]} s={[0.3, 0.01, 0.22]} r={[0.03, 0.14, 0]} />
    <M g={box} m={m.sheet} p={[-0.35, 0.825, 0.15]} s={[0.28, 0.01, 0.2]} r={[0.01, -0.12, 0]} />
    <M g={cyl16} m={m.brass} p={[0.95, 0.89, -0.2]} s={[0.04, 0.16, 0.04]} />
    <Tb a={[0.95, 0.95, -0.2]} b={[0.93, 1.08, -0.18]} r={0.006} m={m.cream} />
    <Tb a={[0.97, 0.95, -0.22]} b={[0.99, 1.07, -0.24]} r={0.006} m={m.red} />
    <M g={sph} m={m.redGlow} p={[-0.95, 0.86, -0.2]} s={[0.04, 0.04, 0.04]} sh={false} />
    <Tb a={[-0.95, 0.82, -0.2]} b={[-0.95, 0.84, -0.2]} r={0.008} m={m.iron} />
  </group>
);

export const StudioCamera: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[0, 2.094, 4.189].map(a => {
      const foot: V3 = [Math.sin(a) * 0.45, 0, Math.cos(a) * 0.45];
      return <Tb key={a} a={[0, 0.9, 0]} b={foot} r={0.02} m={m.iron} />;
    })}
    <Tb a={[0, 0.9, 0]} b={[0, 1.35, 0]} r={0.025} m={m.iron} />
    <M g={box} m={m.iron} p={[0, 1.45, 0]} s={[0.5, 0.3, 0.7]} />
    <M g={cyl} m={m.glass} p={[0, 1.45, -0.45]} s={[0.09, 0.2, 0.09]} r={[PI / 2, 0, 0]} />
    <M g={circ} m={m.glass} p={[0, 1.45, -0.56]} s={[0.07, 0.07, 1]} r={[0, PI, 0]} sh={false} />
    <M g={box} m={m.iron} p={[0, 1.65, 0.15]} s={[0.2, 0.1, 0.25]} />
    <M g={sph} m={m.redGlow} p={[0, 1.62, -0.1]} s={[0.03, 0.03, 0.03]} sh={false} />
  </group>
);

export const StudioLight: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[0, 2.094, 4.189].map(a => {
      const foot: V3 = [Math.sin(a) * 0.4, 0, Math.cos(a) * 0.4];
      return <Tb key={a} a={[0, 0.7, 0]} b={foot} r={0.02} m={m.iron} />;
    })}
    <Tb a={[0, 0.7, 0]} b={[0, 2.2, 0]} r={0.03} m={m.iron} />
    <group position={[0, 2.3, 0]} rotation={[-0.4, 0, 0]}>
      <M g={box} m={m.iron} p={[0, 0, 0]} s={[0.5, 0.4, 0.12]} />
      <M g={plane} m={m.lamp} p={[0, 0, -0.07]} s={[0.42, 0.32, 1]} r={[0, PI, 0]} sh={false} rc={false} />
      <M g={box} m={m.iron} p={[0, 0.18, -0.065]} s={[0.5, 0.04, 0.02]} />
      <M g={box} m={m.iron} p={[0, -0.18, -0.065]} s={[0.5, 0.04, 0.02]} />
      <M g={box} m={m.iron} p={[-0.24, 0, -0.065]} s={[0.04, 0.36, 0.02]} />
      <M g={box} m={m.iron} p={[0.24, 0, -0.065]} s={[0.04, 0.36, 0.02]} />
    </group>
  </group>
);

export const GuestChair: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.wood} p={[0, 0.45, 0]} s={[0.5, 0.06, 0.5]} />
    <M g={box} m={m.red} p={[0, 0.49, 0]} s={[0.44, 0.05, 0.44]} />
    <M g={box} m={m.woodD} p={[0, 0.85, -0.24]} s={[0.5, 0.8, 0.06]} />
    {([[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] as [number, number][]).map(([x, z]) => (
      <M g={box} m={m.woodD} p={[x, 0.22, z]} s={[0.05, 0.44, 0.05]} key={`${x},${z}`} />
    ))}
  </group>
);
