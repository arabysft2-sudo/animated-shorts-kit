import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './gasstation';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const FuelPump: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.iron} p={[0, 0.05, 0]} s={[0.65, 0.1, 0.5]} />
    <M m={m.pumpRed} p={[0, 0.7, 0]} s={[0.55, 1.4, 0.4]} />
    <M m={m.pumpWhite} p={[0, 1.28, 0]} s={[0.57, 0.25, 0.42]} />
    <M g={plane} m={m.lampGlow} p={[0, 1.0, 0.21]} s={[0.35, 0.45, 1]} sh={false} rc={false} />
    <Tb a={[0.28, 1.1, 0.1]} b={[0.28, 0.55, 0.15]} r={0.02} m={m.iron} />
    <M m={m.iron} p={[0.28, 0.55, 0.15]} s={[0.08, 0.18, 0.08]} />
  </group>
);

export const CanopyLight: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.lampGlow} p={[0, 0, 0]} s={[1.6, 0.08, 0.5]} sh={false} rc={false} />
    <M m={m.iron} p={[0, 0.05, 0]} s={[1.7, 0.04, 0.6]} />
    <Tb a={[-0.6, 0.07, 0]} b={[-0.6, 0.15, 0]} r={0.015} m={m.iron} />
    <Tb a={[0.6, 0.07, 0]} b={[0.6, 0.15, 0]} r={0.015} m={m.iron} />
  </group>
);

export const ShopCounter: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.wood} p={[0, 0.95, 0]} s={[1.6, 0.08, 0.6]} />
    <M m={m.woodD} p={[-0.75, 0.45, 0]} s={[0.08, 0.9, 0.6]} />
    <M m={m.woodD} p={[0.75, 0.45, 0]} s={[0.08, 0.9, 0.6]} />
    <M m={m.woodD} p={[0, 0.45, -0.26]} s={[1.6, 0.9, 0.08]} />
    <M m={m.wood} p={[0, 0.45, 0]} s={[1.4, 0.05, 0.5]} />
    <M g={cyl16} m={m.pumpRed} p={[-0.4, 0.55, 0]} s={[0.05, 0.16, 0.05]} />
    <M g={cyl16} m={m.cream} p={[0, 0.55, 0]} s={[0.05, 0.16, 0.05]} />
    <M g={cyl16} m={m.carBlue} p={[0.4, 0.55, 0]} s={[0.05, 0.16, 0.05]} />
    <M m={m.cream} p={[-0.4, 1.02, 0]} s={[0.25, 0.1, 0.2]} />
    <M m={m.pumpRed} p={[0.3, 1.03, 0]} s={[0.3, 0.12, 0.2]} />
  </group>
);

export const ParkedCar: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.carBlue} p={[0, 0.45, 0]} s={[3.6, 0.6, 1.6]} />
    <M m={m.carGlass} p={[-0.2, 0.95, 0]} s={[1.9, 0.55, 1.4]} />
    <M m={m.carBlue} p={[-0.2, 1.24, 0]} s={[1.7, 0.08, 1.3]} />
    <M m={m.lampGlow} p={[1.82, 0.45, 0.55]} s={[0.06, 0.15, 0.25]} sh={false} rc={false} />
    <M m={m.lampGlow} p={[1.82, 0.45, -0.55]} s={[0.06, 0.15, 0.25]} sh={false} rc={false} />
    <M g={cyl16} m={m.tire} p={[-1.15, 0.15, 0.8]} s={[0.3, 0.12, 0.3]} r={[Math.PI / 2, 0, 0]} />
    <M g={cyl16} m={m.tire} p={[1.15, 0.15, 0.8]} s={[0.3, 0.12, 0.3]} r={[Math.PI / 2, 0, 0]} />
    <M g={cyl16} m={m.tire} p={[-1.15, 0.15, -0.8]} s={[0.3, 0.12, 0.3]} r={[Math.PI / 2, 0, 0]} />
    <M g={cyl16} m={m.tire} p={[1.15, 0.15, -0.8]} s={[0.3, 0.12, 0.3]} r={[Math.PI / 2, 0, 0]} />
    <M g={circ} m={m.cream} p={[-1.15, 0.15, 0.87]} s={[0.12, 0.12, 1]} />
    <M g={circ} m={m.cream} p={[1.15, 0.15, 0.87]} s={[0.12, 0.12, 1]} />
    <M g={circ} m={m.cream} p={[-1.15, 0.15, -0.87]} s={[0.12, 0.12, 1]} r={[0, Math.PI, 0]} />
    <M g={circ} m={m.cream} p={[1.15, 0.15, -0.87]} s={[0.12, 0.12, 1]} r={[0, Math.PI, 0]} />
  </group>
);

export const Bollard: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={cyl16} m={m.pumpRed} p={[0, 0.45, 0]} s={[0.09, 0.9, 0.09]} />
    <M g={sph} m={m.pumpWhite} p={[0, 0.92, 0]} s={[0.09, 0.09, 0.09]} />
    <M g={cyl16} m={m.iron} p={[0, 0.05, 0]} s={[0.12, 0.1, 0.12]} />
  </group>
);
