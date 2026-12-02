import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './bank';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const TellerCounter: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.woodD} p={[0, 0.55, 0]} s={[8, 1.1, 0.7]} />
    <M g={box} m={m.marble} p={[0, 1.14, 0]} s={[8.2, 0.08, 0.9]} />
    <Tb a={[-3.9, 0.16, 0.38]} b={[3.9, 0.16, 0.38]} r={0.018} m={m.brass} />
    {[-3, -1, 1, 3].map((x, i) => <M key={i} g={box} m={m.wood} p={[x, 0.55, 0.36]} s={[1.7, 0.7, 0.03]} />)}
    <M g={box} m={m.brass} p={[0, 0.95, 0.37]} s={[8, 0.06, 0.02]} />
    {[-4, -2, 0, 2, 4].map((x, i) => <M key={i} g={cyl} m={m.brass} p={[x, 1.55, -0.1]} s={[0.03, 0.75, 0.03]} />)}
    <Tb a={[-4, 1.95, -0.1]} b={[4, 1.95, -0.1]} r={0.02} m={m.brass} />
    {[-3.6,-3.2,-2.8,-2.4,-1.6,-1.2,-0.8,-0.4,0.4,0.8,1.2,1.6,2.4,2.8,3.2,3.6].map((x, i) => (
      <Tb key={i} a={[x, 1.18, -0.1]} b={[x, 1.95, -0.1]} r={0.012} m={m.brass} />
    ))}
    <M g={sph} m={m.brass} p={[-1.5, 1.22, 0.1]} s={[0.06, 0.06, 0.06]} />
    <M g={box} m={m.sheet} p={[1.2, 1.19, 0.05]} s={[0.3, 0.01, 0.22]} r={[0, 0.2, 0]} />
    <M g={box} m={m.sheet} p={[1.5, 1.2, 0.1]} s={[0.3, 0.01, 0.22]} r={[0, -0.15, 0]} />
    <M g={cyl} m={m.iron} p={[2.2, 1.22, 0]} s={[0.04, 0.08, 0.04]} />
  </group>
);

export const VaultDoor: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.steel} p={[0, 1.4, 0]} s={[2.6, 2.9, 0.3]} />
    <M g={cyl} m={m.brass} p={[0, 1.4, 0.18]} s={[1.1, 0.06, 1.1]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.steel} p={[0, 1.4, 0.2]} s={[0.95, 0.08, 0.95]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.brass} p={[0, 1.4, 0.3]} s={[0.16, 0.1, 0.16]} r={[PI / 2, 0, 0]} />
    {[0, 1, 2, 3, 4, 5].map((i, k) => {
      const a = (i * PI) / 3;
      const x = 0.62 * Math.cos(a);
      const y = 1.4 + 0.62 * Math.sin(a);
      return <Tb key={k} a={[0, 1.4, 0.3]} b={[x, y, 0.3]} r={0.03} m={m.brass} />;
    })}
    <M g={cyl} m={m.gold} p={[0.55, 1.95, 0.3]} s={[0.14, 0.06, 0.14]} r={[PI / 2, 0, 0]} />
    <Tb a={[0.55, 1.4, 0.32]} b={[0.95, 1.15, 0.32]} r={0.03} m={m.brass} />
    {[-1.15, 1.15].flatMap((xx) =>
      [0.25, 2.55].map((yy) => <M key={xx + '-' + yy} g={sph} m={m.gold} p={[xx, yy, 0.18]} s={[0.05, 0.05, 0.05]} />)
    )}
  </group>
);

export const ManagerDesk: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.wood} p={[0, 0.78, 0]} s={[1.6, 0.08, 0.9]} />
    {[[0.74, 0.41], [-0.74, 0.41], [0.74, -0.41], [-0.74, -0.41]].map(([x, z], i) => (
      <M key={i} g={box} m={m.woodD} p={[x, 0.39, z]} s={[0.08, 0.78, 0.08]} />
    ))}
    <M g={box} m={m.woodD} p={[0.4, 0.6, 0.42]} s={[0.5, 0.25, 0.05]} />
    <M g={box} m={m.woodD} p={[0, 0.45, -0.85]} s={[0.45, 0.05, 0.45]} />
    {[[-0.18, -1.03], [0.18, -1.03], [-0.18, -0.67], [0.18, -0.67]].map(([x, z], i) => (
      <M key={i} g={box} m={m.woodD} p={[x, 0.225, z]} s={[0.05, 0.45, 0.05]} />
    ))}
    <M g={box} m={m.woodD} p={[0, 0.72, -1.05]} s={[0.45, 0.5, 0.05]} />
    <Tb a={[-0.5, 0.82, -0.2]} b={[-0.5, 1.0, -0.2]} r={0.008} m={m.brass} />
    <M g={box} m={m.green} p={[-0.5, 1.05, -0.2]} s={[0.3, 0.08, 0.14]} />
    <M g={sph} m={m.lamp} p={[-0.5, 1.0, -0.2]} s={[0.05, 0.05, 0.05]} />
    <M g={box} m={m.sheet} p={[0.1, 0.83, 0.1]} s={[0.3, 0.01, 0.22]} r={[0.05, 0.1, 0]} />
    <M g={box} m={m.sheet} p={[0.13, 0.835, 0.13]} s={[0.3, 0.01, 0.22]} r={[0.02, -0.08, 0.05]} />
    <M g={box} m={m.sheet} p={[0.07, 0.825, 0.07]} s={[0.3, 0.01, 0.22]} r={[-0.03, 0.12, 0]} />
    <M g={cyl} m={m.iron} p={[0.45, 0.86, -0.15]} s={[0.05, 0.08, 0.05]} />
  </group>
);

export const QueueRope: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[-0.8, 0.8].map((x, i) => (
      <React.Fragment key={i}>
        <M g={cyl} m={m.brass} p={[x, 0.475, 0]} s={[0.03, 0.95, 0.03]} />
        <M g={cyl} m={m.brass} p={[x, 0.02, 0]} s={[0.16, 0.04, 0.16]} />
        <M g={sph} m={m.brass} p={[x, 0.98, 0]} s={[0.05, 0.05, 0.05]} />
      </React.Fragment>
    ))}
    <Tb a={[-0.8, 0.92, 0]} b={[0, 0.72, 0]} r={0.02} m={m.red} />
    <Tb a={[0, 0.72, 0]} b={[0.8, 0.92, 0]} r={0.02} m={m.red} />
  </group>
);