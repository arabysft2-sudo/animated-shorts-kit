import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './prison';

const PI = Math.PI;

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const CellDoor: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.iron} p={[-0.66, 1.15, 0]} s={[0.08, 2.3, 0.08]} />
    <M g={box} m={m.iron} p={[0.66, 1.15, 0]} s={[0.08, 2.3, 0.08]} />
    <M g={box} m={m.iron} p={[0, 2.26, 0]} s={[1.4, 0.08, 0.08]} />
    <M g={box} m={m.iron} p={[0, 0.04, 0]} s={[1.4, 0.08, 0.08]} />
    <M g={box} m={m.iron} p={[0, 1.15, 0]} s={[1.4, 0.06, 0.06]} />
    {[-0.525, -0.35, -0.175, 0, 0.175, 0.35, 0.525].map((x, i) => (
      <M key={i} g={box} m={m.iron} p={[x, 1.15, 0]} s={[0.05, 2.3, 0.05]} />
    ))}
    <M g={box} m={m.brass} p={[0.45, 1.15, 0.06]} s={[0.18, 0.24, 0.08]} />
    <M g={cyl} m={m.ironD} p={[0.45, 1.15, 0.11]} s={[0.02, 0.02, 0.02]} />
    <Tb a={[0.45, 1.45, 0.05]} b={[0.45, 1.45, 0.18]} r={0.015} m={m.iron} />
  </group>
);

export const BunkBed: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[-0.42, 0.42].flatMap(x => [-0.95, 0.95].map((z, i) => (
      <M key={`${x}-${z}-${i}`} g={box} m={m.iron} p={[x, 0.85, z]} s={[0.07, 1.7, 0.07]} />
    )))}
    {[-0.42, 0.42].map((x, i) => (
      <M key={`lower-x-${i}`} g={box} m={m.iron} p={[x, 0.35, 0]} s={[0.07, 0.08, 2.0]} />
    ))}
    {[-0.95, 0.95].map((z, i) => (
      <M key={`lower-z-${i}`} g={box} m={m.iron} p={[0, 0.35, z]} s={[0.9, 0.08, 0.07]} />
    ))}
    {[-0.42, 0.42].map((x, i) => (
      <M key={`upper-x-${i}`} g={box} m={m.iron} p={[x, 1.35, 0]} s={[0.07, 0.08, 2.0]} />
    ))}
    {[-0.95, 0.95].map((z, i) => (
      <M key={`upper-z-${i}`} g={box} m={m.iron} p={[0, 1.35, z]} s={[0.9, 0.08, 0.07]} />
    ))}
    <M g={box} m={m.sheet} p={[0, 0.45, 0]} s={[0.84, 0.12, 1.9]} />
    <M g={box} m={m.blanket} p={[0, 0.5, 0.45]} s={[0.84, 0.05, 0.9]} />
    <M g={box} m={m.sheet} p={[0, 1.45, 0]} s={[0.84, 0.12, 1.9]} />
    <M g={box} m={m.blanket} p={[0, 1.5, 0.45]} s={[0.84, 0.05, 0.9]} />
    <M g={box} m={m.cream} p={[0, 0.55, -0.75]} s={[0.6, 0.08, 0.3]} />
    <M g={box} m={m.cream} p={[0, 1.55, -0.75]} s={[0.6, 0.08, 0.3]} />
    {[0.3, 0.6, 0.9, 1.2].map((y, i) => (
      <Tb key={i} a={[-0.42, y, 1.0]} b={[0.42, y, 1.0]} r={0.02} m={m.iron} />
    ))}
  </group>
);

export const CellTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.75, 0]} s={[1.0, 0.06, 0.7]} />
    {[-0.44, 0.44].flatMap(x => [-0.29, 0.29].map((z, i) => (
      <M key={`leg-${x}-${z}-${i}`} g={box} m={m.woodD} p={[x, 0.36, z]} s={[0.07, 0.72, 0.07]} />
    )))}
    <M g={cyl16} m={m.tin} p={[-0.25, 0.86, 0.1]} s={[0.07, 0.16, 0.07]} />
    <M g={cyl16} m={m.cream} p={[0.25, 0.79, -0.1]} s={[0.22, 0.02, 0.22]} />
    <M g={box} m={m.wood} p={[0, 0.42, 0.75]} s={[0.35, 0.05, 0.35]} />
    {[-0.13, 0.13].flatMap(x => [-0.13, 0.13].map((z, i) => (
      <M key={`stool-${x}-${z}-${i}`} g={box} m={m.woodD} p={[x, 0.2, 0.75 + z]} s={[0.05, 0.4, 0.05]} />
    )))}
  </group>
);

export const Bucket: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl16} m={m.tin} p={[0, 0.2, 0]} s={[0.56, 0.4, 0.56]} />
    <M g={cyl16} m={m.ironD} p={[0, 0.4, 0]} s={[0.6, 0.03, 0.6]} />
    <M g={circ} m={m.glass} p={[0, 0.38, 0]} r={[-PI / 2, 0, 0]} s={[0.24, 0.24, 1]} sh={false} rc={false} />
  </group>
);
