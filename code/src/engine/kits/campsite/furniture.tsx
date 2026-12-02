import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './campsite';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const Tent: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.tent} p={[-0.65, 0.95, 0]} s={[2.25, 0.06, 2.6]} r={[0, 0, 0.95]} />
    <M g={box} m={m.tent} p={[0.65, 0.95, 0]} s={[2.25, 0.06, 2.6]} r={[0, 0, -0.95]} />
    <M g={box} m={m.tentStripe} p={[-0.67, 0.96, 0]} s={[0.4, 0.07, 2.6]} r={[0, 0, 0.95]} />
    <M g={box} m={m.tentStripe} p={[0.67, 0.96, 0]} s={[0.4, 0.07, 2.6]} r={[0, 0, -0.95]} />
    <M g={box} m={m.tent} p={[0, 0.6, -1.28]} s={[2.6, 1.2, 0.06]} />
    <M g={box} m={m.tent} p={[-0.85, 0.6, 1.28]} s={[0.8, 1.2, 0.06]} />
    <M g={box} m={m.tent} p={[0.85, 0.6, 1.28]} s={[0.8, 1.2, 0.06]} />
    <M g={box} m={m.tent} p={[0, 1.5, 1.28]} s={[1.1, 0.6, 0.06]} />
    <Tb a={[0, 1.88, -1.35]} b={[0, 1.88, 1.35]} r={0.04} m={m.woodD} />
    {[-0.5, 0.5].map(x => (
      <Tb key={x} a={[x, 0, 1.32]} b={[x, 1.2, 1.32]} r={0.035} m={m.woodD} />
    ))}
    <M g={plane} m={m.tentGlow} p={[0, 0.6, 1.1]} s={[0.9, 1.2, 1]} sh={false} />
    <M g={plane} m={m.cream} p={[0, 0.02, 0]} s={[2.0, 2.2, 1]} r={[-PI / 2, 0, 0]} />
  </group>
);

export const Campfire: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
      const a = i * PI / 4;
      const x = 0.5 * Math.cos(a), z = 0.5 * Math.sin(a);
      return <M key={i} g={sph} m={m.stone} p={[x, 0.07, z]} s={[0.14, 0.12, 0.14]} />;
    })}
    <Tb a={[0.35, 0, 0.2]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <Tb a={[-0.35, 0, 0.15]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <Tb a={[0, 0, -0.38]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <M g={sph} m={m.fire} p={[0, 0.45, 0]} s={[0.22, 0.42, 0.22]} sh={false} />
    <M g={sph} m={m.ember} p={[0, 0.3, 0]} s={[0.14, 0.2, 0.14]} sh={false} />
  </group>
);

export const SleepingBag: React.FC<{m: Mats; p: V3; ry?: number; red?: boolean}> = ({m, p, ry = 0, red = false}) => {
  const bag = red ? m.bagRed : m.bagBlue;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={sph} m={bag} p={[0, 0.16, 0]} s={[0.35, 0.16, 0.95]} />
      <M g={box} m={m.cream} p={[0, 0.08, -0.8]} s={[0.5, 0.12, 0.3]} />
      <M g={box} m={m.cream} p={[0, 0.24, 0.7]} s={[0.6, 0.08, 0.5]} />
    </group>
  );
};

export const Lantern: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Tb a={[0, 0, 0]} b={[0, 1.6, 0]} r={0.05} m={m.woodD} />
    <Tb a={[0, 1.6, 0]} b={[0.35, 1.6, 0]} r={0.03} m={m.woodD} />
    <Tb a={[0.35, 1.6, 0]} b={[0.35, 1.35, 0]} r={0.015} m={m.iron} />
    <M g={box} m={m.lanternGlass} p={[0.35, 1.2, 0]} s={[0.16, 0.24, 0.16]} sh={false} />
    <M g={cyl} m={m.iron} p={[0.35, 1.34, 0]} s={[0.11, 0.04, 0.11]} />
    <M g={cyl} m={m.iron} p={[0.35, 1.06, 0]} s={[0.11, 0.03, 0.11]} />
  </group>
);

export const LogSeat: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Tb a={[-0.7, 0.25, 0]} b={[0.7, 0.25, 0]} r={0.25} m={m.wood} />
    <M g={box} m={m.woodD} p={[-0.5, 0.12, 0]} s={[0.15, 0.24, 0.3]} />
    <M g={box} m={m.woodD} p={[0.5, 0.12, 0]} s={[0.15, 0.24, 0.3]} />
  </group>
);
