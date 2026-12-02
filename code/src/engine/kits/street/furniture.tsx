import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './street';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const House: React.FC<{m: Mats; p: V3; brick: THREE.Material; roof: THREE.Material; lit?: boolean; door: THREE.Material}> = ({m, p, brick, roof, lit, door}) => (
  <group position={p}>
    <M g={box} m={brick} p={[0, 1.5, 0]} s={[4.2, 3.0, 1.8]} />
    <M g={box} m={roof} p={[0, 3.35, 0.5]} s={[4.5, 0.12, 1.3]} r={[0.5, 0, 0]} />
    <M g={box} m={roof} p={[0, 3.35, -0.5]} s={[4.5, 0.12, 1.3]} r={[-0.5, 0, 0]} />
    <M g={box} m={roof} p={[0, 3.68, 0]} s={[4.5, 0.1, 0.15]} />
    <M g={box} m={brick} p={[1.4, 3.6, -0.4]} s={[0.4, 0.9, 0.4]} />
    <M g={box} m={door} p={[-1.2, 0.95, 0.92]} s={[0.9, 1.9, 0.08]} />
    <M g={sph} m={m.brass} p={[-0.85, 0.95, 0.98]} s={[0.05, 0.05, 0.05]} />
    <M g={plane} m={lit ? m.glassWarm : m.glassDay} p={[1.15, 1.5, 0.93]} s={[1.2, 1.2, 1]} rc />
    <M g={box} m={m.woodD} p={[1.15, 2.12, 0.94]} s={[1.4, 0.1, 0.04]} rc />
    <M g={box} m={m.woodD} p={[1.15, 0.88, 0.94]} s={[1.4, 0.1, 0.04]} rc />
    <M g={box} m={m.woodD} p={[0.5, 1.5, 0.94]} s={[0.1, 1.3, 0.04]} rc />
    <M g={box} m={m.woodD} p={[1.8, 1.5, 0.94]} s={[0.1, 1.3, 0.04]} rc />
    <M g={box} m={m.woodD} p={[1.15, 1.5, 0.94]} s={[0.06, 1.2, 0.04]} rc />
    <M g={box} m={m.woodD} p={[1.15, 1.5, 0.94]} s={[1.2, 0.06, 0.04]} rc />
    <M g={plane} m={m.glassDay} p={[0.3, 2.35, 0.93]} s={[0.9, 0.8, 1]} rc />
    <M g={box} m={m.woodD} p={[0.3, 2.77, 0.94]} s={[1.1, 0.08, 0.04]} rc />
    <M g={box} m={m.woodD} p={[0.3, 1.93, 0.94]} s={[1.1, 0.08, 0.04]} rc />
    <M g={box} m={m.woodD} p={[-0.2, 2.35, 0.94]} s={[0.08, 0.9, 0.04]} rc />
    <M g={box} m={m.woodD} p={[0.8, 2.35, 0.94]} s={[0.08, 0.9, 0.04]} rc />
  </group>
);

export const Tree: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl16} m={m.trunk} p={[0, 0.8, 0]} s={[0.24, 1.6, 0.24]} />
    <M g={sph} m={m.leaf} p={[0, 2.1, 0]} s={[0.9, 0.9, 0.9]} />
    <M g={sph} m={m.leaf} p={[0.5, 1.8, 0.2]} s={[0.6, 0.6, 0.6]} />
    <M g={sph} m={m.leaf} p={[-0.45, 1.85, -0.15]} s={[0.55, 0.55, 0.55]} />
  </group>
);

export const Lamp: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.iron} p={[0, 0.075, 0]} s={[0.3, 0.15, 0.3]} />
    <Tb a={[0, 0.15, 0]} b={[0, 2.6, 0]} r={0.04} m={m.iron} />
    <Tb a={[0, 2.6, 0]} b={[0, 2.75, 0.45]} r={0.03} m={m.iron} />
    <M g={box} m={m.iron} p={[0, 2.7, 0.5]} s={[0.3, 0.12, 0.3]} />
    <M g={sph} m={m.lampGlow} p={[0, 2.62, 0.5]} s={[0.09, 0.09, 0.09]} />
  </group>
);

export const Bicycle: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.iron} p={[-0.45, 0.35, 0]} s={[0.35, 0.05, 0.35]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.iron} p={[0.45, 0.35, 0]} s={[0.35, 0.05, 0.35]} r={[PI / 2, 0, 0]} />
    <Tb a={[-0.45, 0.35, 0]} b={[-0.05, 0.85, 0]} r={0.02} m={m.red} />
    <Tb a={[-0.05, 0.85, 0]} b={[0.35, 0.9, 0]} r={0.02} m={m.red} />
    <Tb a={[0.35, 0.9, 0]} b={[0.45, 0.35, 0]} r={0.02} m={m.red} />
    <Tb a={[0.05, 0.35, 0]} b={[-0.05, 0.85, 0]} r={0.02} m={m.red} />
    <M g={box} m={m.woodD} p={[-0.05, 0.875, 0]} s={[0.25, 0.05, 0.08]} />
    <Tb a={[0.35, 0.92, -0.15]} b={[0.35, 0.92, 0.15]} r={0.02} m={m.iron} />
  </group>
);

export const Mailbox: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.woodD} p={[0, 0.45, 0]} s={[0.08, 0.9, 0.08]} />
    <M g={box} m={m.iron} p={[0, 1.05, 0]} s={[0.45, 0.3, 0.25]} />
    <M g={box} m={m.red} p={[0.2, 1.25, 0]} s={[0.05, 0.2, 0.05]} />
    <M g={box} m={m.cream} p={[0, 1.05, 0.14]} s={[0.35, 0.2, 0.02]} />
  </group>
);
