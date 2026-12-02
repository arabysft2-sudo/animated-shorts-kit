import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './mall';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Escalator: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.iron} p={[0, 1.5, -1.2]} s={[1.0, 0.45, 7.07]} r={[0.44, 0, 0]} />
    {[...Array(10)].map((_, i) => {
      const t = i / 9;
      const z = 1.9 - t * 6.1;
      const y = 0.36 + t * 2.86;
      return <M key={i} g={box} m={m.marble} p={[0, y, z]} s={[0.9, 0.12, 0.55]} />;
    })}
    {[-0.52, 0.52].map((sx) => (
      <Tb key={sx} a={[sx, 1.05, 2.0]} b={[sx, 4.05, -4.4]} r={0.035} m={m.brass} />
    ))}
    {[-0.52, 0.52].flatMap((sx) =>
      [...Array(5)].map((_, i) => {
        const t = i / 4;
        const z = 1.9 - t * 6.1;
        const y = 0.71 + t * 2.86;
        return <M key={`${sx}-${i}`} g={box} m={m.brass} p={[sx, y, z]} s={[0.04, 0.75, 0.04]} />;
      })
    )}
    <M g={box} m={m.marble} p={[0, 0.04, 2.3]} s={[1.2, 0.08, 0.7]} />
    <M g={box} m={m.marble} p={[0, 3.115, -4.55]} s={[1.2, 0.08, 0.6]} />
    <M g={box} m={m.gold} p={[0, 3.17, -4.7]} s={[0.9, 0.04, 0.12]} />
  </group>
);

export const Fountain: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.marble} p={[0, 0.275, 0]} s={[1.0, 0.55, 1.0]} />
    <M g={cyl} m={m.water} p={[0, 0.57, 0]} s={[0.88, 0.04, 0.88]} />
    <M g={cyl16} m={m.marble} p={[0, 0.75, 0]} s={[0.12, 0.4, 0.12]} />
    <M g={cyl} m={m.marble} p={[0, 0.97, 0]} s={[0.3, 0.08, 0.3]} />
    <M g={cyl} m={m.water} p={[0, 1.02, 0]} s={[0.26, 0.03, 0.26]} />
    <Tb a={[0, 0.95, 0]} b={[0, 1.25, 0]} r={0.02} m={m.water} />
    <M g={sph} m={m.water} p={[0, 1.28, 0]} s={[0.05, 0.05, 0.05]} />
    {[[0.5, 0.5], [0.5, -0.5], [-0.5, 0.5], [-0.5, -0.5]].map(([dx, dz], i) => (
      <Tb key={i} a={[0, 1.0, 0]} b={[dx, 0.62, dz]} r={0.015} m={m.water} />
    ))}
  </group>
);

export const ShopFront: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.wall} p={[0, 1.4, -0.25]} s={[2.4, 2.8, 0.08]} />
    <M g={box} m={m.brass} p={[-1.15, 1.4, 0]} s={[0.1, 2.8, 0.6]} />
    <M g={box} m={m.brass} p={[1.15, 1.4, 0]} s={[0.1, 2.8, 0.6]} />
    <M g={box} m={m.teal} p={[0, 2.55, 0]} s={[2.4, 0.5, 0.6]} />
    <M g={box} m={m.gold} p={[0, 2.55, 0.32]} s={[1.8, 0.35, 0.04]} />
    <M g={box} m={m.brass} p={[0, 0.15, 0]} s={[2.4, 0.3, 0.6]} />
    <M g={plane} m={m.glass} p={[0, 1.5, 0.28]} s={[2.0, 1.6, 1]} />
    <M g={box} m={m.wood} p={[0, 1.0, -0.05]} s={[1.9, 0.05, 0.3]} />
    <M g={box} m={m.wood} p={[0, 1.5, -0.05]} s={[1.9, 0.05, 0.3]} />
    {[-0.6, 0, 0.6].map((x, i) => (
      <React.Fragment key={i}>
        <M g={box} m={[m.red, m.gold, m.teal][i]} p={[x, 1.17, -0.05]} s={[0.25, 0.3, 0.2]} />
        <M g={box} m={[m.red, m.gold, m.teal][i]} p={[x, 1.67, -0.05]} s={[0.25, 0.3, 0.2]} />
      </React.Fragment>
    ))}
  </group>
);

export const Bench: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.iron} p={[-0.7, 0.2, 0]} s={[0.08, 0.4, 0.45]} />
    <M g={box} m={m.iron} p={[0.7, 0.2, 0]} s={[0.08, 0.4, 0.45]} />
    <M g={box} m={m.wood} p={[0, 0.45, 0]} s={[1.8, 0.08, 0.5]} />
    <M g={box} m={m.wood} p={[0, 0.83, -0.2]} s={[1.8, 0.7, 0.07]} r={[-0.12, 0, 0]} />
    <M g={box} m={m.brass} p={[-0.85, 0.65, 0]} s={[0.06, 0.06, 0.5]} />
    <M g={box} m={m.brass} p={[0.85, 0.65, 0]} s={[0.06, 0.06, 0.5]} />
  </group>
);
