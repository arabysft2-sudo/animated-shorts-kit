import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './snow';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 4), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Igloo = ({m: {snow, snowShade, ice, glow}, p}: {m: Mats; p: V3}) =>
  <group position={p}>
    <M g={sph} m={snow} p={[0, 0, 0]} s={[1.4, 1.05, 1.4]} />
    {[0.28, 0.58, 0.84].map(y => (
      <M key={y} g={cyl} m={snowShade} p={[0, y, 0]} s={[y === 0.28 ? 1.37 : y === 0.58 ? 1.19 : 0.86, 0.07, y === 0.28 ? 1.37 : y === 0.58 ? 1.19 : 0.86]} />
    ))}
    <M m={snow} p={[-0.42, 0.35, 1.45]} s={[0.18, 0.7, 0.7]} />
    <M m={snow} p={[0.42, 0.35, 1.45]} s={[0.18, 0.7, 0.7]} />
    <M m={snow} p={[0, 0.72, 1.45]} s={[1.02, 0.14, 0.7]} />
    <M g={plane} m={glow} p={[0, 0.35, 1.45]} s={[0.66, 0.7, 1]} sh={false} rc={false} />
    <M m={ice} p={[0.85, 0.12, 1.5]} s={[0.3, 0.24, 0.24]} r={[0, 0.3, 0]} />
  </group>;

export const Campfire = ({m: {stone, woodD, flame, flameIn}, p}: {m: Mats; p: V3}) =>
  <group position={p}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
      const a = i * Math.PI / 4;
      return <M key={i} g={box} m={stone} p={[0.32 * Math.cos(a), 0.09, 0.32 * Math.sin(a)]} s={[0.16, 0.18, 0.14]} r={[0, a, 0]} />;
    })}
    {[0, 1, 2].map(i => <M key={i} g={cyl} m={woodD} p={[0, i === 2 ? 0.16 : 0.07, 0]} s={[0.06, 0.7, 0.06]} r={i === 1 ? [0.5, 0, Math.PI / 2] : [0, 0, Math.PI / 2]} />)}
    <M g={cone} m={flame} p={[0, 0.42, 0]} s={[0.16, 0.55, 0.16]} />
    <M g={cone} m={flameIn} p={[0, 0.32, 0]} s={[0.09, 0.35, 0.09]} />
    <Tb a={[-0.3, 0, -0.25]} b={[0.3, 0.55, 0.25]} r={0.015} m={woodD} />
    <Tb a={[0.3, 0, -0.25]} b={[-0.3, 0.55, 0.25]} r={0.015} m={woodD} />
  </group>;

export const Sled = ({m: {wood, woodD}, p, ry = 0}: {m: Mats; p: V3; ry?: number}) =>
  <group position={p} rotation={[0, ry, 0]}>
    {[-0.28, 0.28].map(x => <M key={x} m={woodD} p={[x, 0.09, 0]} s={[0.08, 0.18, 1.8]} />)}
    {[-0.7, -0.23, 0.23, 0.7].map(z => <M key={z} m={wood} p={[0, 0.22, z]} s={[0.64, 0.05, 0.18]} />)}
    {[-0.28, 0.28].map(x => <M key={x} m={woodD} p={[x, 0.3, 0]} s={[0.06, 0.12, 1.6]} />)}
    <M m={woodD} p={[0, 0.18, 0.95]} s={[0.64, 0.05, 0.1]} r={[0.5, 0, 0]} />
    <Tb a={[0, 0.18, 0.95]} b={[0, 0.05, 1.35]} r={0.012} m={woodD} />
  </group>;

export const PineTree = ({m: {trunk, pine, snow}, p}: {m: Mats; p: V3}) =>
  <group position={p}>
    <M g={cyl} m={trunk} p={[0, 0.3, 0]} s={[0.09, 0.6, 0.09]} />
    {[0.9, 1.4, 1.85].map((y, i) => <M key={i} g={cone} m={pine} p={[0, y, 0]} s={[y === 0.9 ? 0.85 : y === 1.4 ? 0.65 : 0.45, y === 0.9 ? 0.9 : y === 1.4 ? 0.8 : 0.7, y === 0.9 ? 0.85 : y === 1.4 ? 0.65 : 0.45]} />)}
    {[1.2, 1.65, 2.05].map((y, i) => <M key={i} g={cone} m={snow} p={[0, y, 0]} s={[y === 1.2 ? 0.3 : y === 1.65 ? 0.22 : 0.15, y === 1.2 ? 0.3 : y === 1.65 ? 0.25 : 0.2, y === 1.2 ? 0.3 : y === 1.65 ? 0.22 : 0.15]} />)}
  </group>;
