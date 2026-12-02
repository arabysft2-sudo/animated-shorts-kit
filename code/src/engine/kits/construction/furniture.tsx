import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './construction';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const Crane: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.concreteD} p={[0, 0.15, 0]} s={[1.8, 0.3, 1.8]} />
    <M m={m.yellow} p={[0, 0.45, 0]} s={[1.4, 0.3, 1.4]} />
    {[[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].map(([x, z]) => (
      <Tb key={x + ',' + z} a={[x, 0.6, z]} b={[x, 7.0, z]} r={0.05} m={m.yellow} sq />
    ))}
    {[2, 4, 6].map(y => (
      <group key={y}>
        <Tb a={[-0.4, y, 0.4]} b={[0.4, y, 0.4]} r={0.03} m={m.yellowD} sq />
        <Tb a={[-0.4, y, -0.4]} b={[0.4, y, -0.4]} r={0.03} m={m.yellowD} sq />
        <Tb a={[-0.4, y, -0.4]} b={[-0.4, y, 0.4]} r={0.03} m={m.yellowD} sq />
        <Tb a={[0.4, y, -0.4]} b={[0.4, y, 0.4]} r={0.03} m={m.yellowD} sq />
      </group>
    ))}
    {[1, 3, 5].map(y => (
      <Tb key={y} a={[-0.4, y, 0.42]} b={[0.4, y + 1, 0.42]} r={0.03} m={m.yellowD} sq />
    ))}
    <M m={m.yellow} p={[0, 7.2, 0]} s={[0.9, 0.7, 0.9]} />
    <M m={m.red} p={[0, 7.6, 0]} s={[1.0, 0.1, 1.0]} />
    <Tb a={[0, 7.6, 0]} b={[4.5, 7.6, 0]} r={0.08} m={m.yellow} sq />
    <Tb a={[0, 7.6, 0]} b={[-1.6, 7.6, 0]} r={0.08} m={m.yellow} sq />
    <M m={m.concreteD} p={[-1.4, 7.3, 0]} s={[0.5, 0.6, 0.8]} />
    <Tb a={[0, 7.6, 0]} b={[0, 8.4, 0]} r={0.03} m={m.iron} />
    <Tb a={[0, 8.4, 0]} b={[4.5, 7.6, 0]} r={0.02} m={m.iron} />
    <Tb a={[4.2, 7.6, 0]} b={[4.2, 4.5, 0]} r={0.015} m={m.iron} />
    <M m={m.iron} p={[4.2, 4.35, 0]} s={[0.25, 0.3, 0.15]} />
    <M m={m.brick} p={[4.2, 3.9, 0]} s={[0.9, 0.6, 0.7]} />
  </group>
);

export const CementMixer: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.iron} p={[0, 0.35, 0]} s={[1.2, 0.15, 0.7]} />
    {[-1, 1].map(sx => [-1, 1].map(sz => (
      <Tb key={sx + ',' + sz} a={[sx * 0.45, 0.4, sz * 0.25]} b={[sx * 0.45, 0.9, sz * 0.25]} r={0.03} m={m.iron} sq />
    )))}
    <M g={cyl} m={m.yellow} p={[0, 1.05, 0]} s={[0.55, 0.75, 0.55]} r={[0, 0, 0.6]} />
    <M g={cyl} m={m.iron} p={[-0.21, 1.36, 0]} s={[0.4, 0.1, 0.4]} r={[0, 0, 0.6]} />
    <M g={cyl} m={m.iron} p={[0, 0.25, 0.38]} s={[0.25, 0.08, 0.25]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.iron} p={[0, 0.25, -0.38]} s={[0.25, 0.08, 0.25]} r={[PI / 2, 0, 0]} />
    <Tb a={[0.6, 0.9, 0]} b={[0.95, 0.45, 0]} r={0.02} m={m.iron} />
  </group>
);

export const BrickPile: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[0, 1, 2, 3].map(row => [-0.55, 0, 0.55].map(x => (
      <M key={row + '-' + x} m={m.brick} p={[x + (row % 2 ? 0.27 : 0), 0.11 + row * 0.22, 0]} s={[0.5, 0.22, 0.25]} />
    )))}
    <M m={m.brick} p={[0.95, 0.11, 0.35]} s={[0.5, 0.22, 0.25]} />
    <M m={m.brick} p={[0.95, 0.11, -0.3]} s={[0.5, 0.22, 0.25]} r={[0, 0.4, 0]} />
  </group>
);

export const Barrier: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.cream} p={[0, 0.85, 0]} s={[1.6, 0.35, 0.05]} />
    {[-0.6, -0.2, 0.2, 0.6].map((x, i) => (
      <M key={x} m={i % 2 ? m.cream : m.red} p={[x, 0.85, 0.035]} s={[0.4, 0.35, 0.02]} />
    ))}
    {[-0.6, 0.6].map(sx => (
      <group key={sx}>
        <Tb a={[sx, 0, 0.25]} b={[sx, 0.75, 0]} r={0.03} m={m.iron} sq />
        <Tb a={[sx, 0, -0.25]} b={[sx, 0.75, 0]} r={0.03} m={m.iron} sq />
      </group>
    ))}
  </group>
);
