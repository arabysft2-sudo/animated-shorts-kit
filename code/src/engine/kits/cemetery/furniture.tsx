import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './cemetery';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8), cone = new THREE.ConeGeometry(1, 1, 14);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const AngelStatue: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.stoneDark} p={[0, 0.125, 0]} s={[1.2, 0.25, 1.2]} />
    <M m={m.marble} p={[0, 0.375, 0]} s={[1.0, 0.25, 1.0]} />
    <M g={cone} m={m.marble} p={[0, 1.05, 0]} s={[0.42, 1.1, 0.42]} />
    <M g={cyl} m={m.marble} p={[0, 1.7, 0]} s={[0.22, 0.35, 0.22]} />
    <M g={sph} m={m.marble} p={[0, 2.0, 0]} s={[0.13, 0.13, 0.13]} />
    <M m={m.marble} p={[-0.35, 1.75, -0.12]} s={[0.55, 0.7, 0.06]} r={[0, 0, 0.5]} />
    <M m={m.marble} p={[0.35, 1.75, -0.12]} s={[0.55, 0.7, 0.06]} r={[0, 0, -0.5]} />
    <Tb m={m.marble} r={0.05} a={[-0.18, 1.85, 0.1]} b={[-0.05, 1.55, 0.35]} />
    <Tb m={m.marble} r={0.05} a={[0.18, 1.85, 0.1]} b={[0.05, 1.55, 0.35]} />
    <M g={circ} m={m.lanternGlow} p={[0, 2.22, 0]} s={[0.16, 0.16, 1]} sh={false} rc={false} />
  </group>
);

export const Tombstone: React.FC<{m: Mats; p: V3; ry?: number; cross?: boolean}> = ({m, p, ry = 0, cross = false}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.stoneDark} p={[0, 0.075, 0]} s={[0.7, 0.15, 0.4]} />
    <M m={m.stone} p={[0, 0.525, 0]} s={[0.55, 0.75, 0.12]} />
    <M g={cyl} m={m.stone} p={[0, 0.9, 0]} s={[0.275, 0.55, 0.06]} r={[0, 0, PI / 2]} />
    <M g={plane} m={m.stoneDark} p={[0, 0.55, 0.065]} s={[0.35, 0.25, 1]} />
    {cross && (
      <>
        <M m={m.stoneDark} p={[0, 0.62, 0.07]} s={[0.05, 0.28, 0.03]} />
        <M m={m.stoneDark} p={[0, 0.68, 0.07]} s={[0.18, 0.05, 0.03]} />
      </>
    )}
  </group>
);

export const Lantern: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.iron} p={[0, 0.05, 0]} s={[0.18, 0.1, 0.18]} />
    <Tb m={m.iron} r={0.035} a={[0, 0, 0]} b={[0, 1.5, 0]} />
    <M m={m.iron} p={[0, 1.48, 0]} s={[0.26, 0.04, 0.26]} />
    <M m={m.lanternGlow} p={[0, 1.65, 0]} s={[0.22, 0.3, 0.22]} />
    <M m={m.iron} p={[0, 1.82, 0]} s={[0.26, 0.04, 0.26]} />
    <M g={cone} m={m.iron} p={[0, 1.88, 0]} s={[0.2, 0.15, 0.2]} />
    <M g={sph} m={m.iron} p={[0, 1.98, 0]} s={[0.04, 0.04, 0.04]} />
  </group>
);

export const Mausoleum: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.stoneDark} p={[0, 0.075, 0]} s={[3.4, 0.15, 2.8]} />
    <M m={m.stone} p={[-1.525, 1.45, 0]} s={[0.15, 2.6, 2.6]} />
    <M m={m.stone} p={[1.525, 1.45, 0]} s={[0.15, 2.6, 2.6]} />
    <M m={m.stone} p={[0, 1.45, -1.225]} s={[3.2, 2.6, 0.15]} />
    <M m={m.stone} p={[-1.1, 1.45, 1.225]} s={[1.0, 2.6, 0.15]} />
    <M m={m.stone} p={[1.1, 1.45, 1.225]} s={[1.0, 2.6, 0.15]} />
    <M m={m.stone} p={[0, 2.3, 1.225]} s={[1.2, 0.6, 0.15]} />
    <M m={m.stoneDark} p={[0, 2.69, 0]} s={[3.5, 0.18, 2.9]} />
    <M m={m.stoneDark} p={[0, 2.98, 1.0]} s={[0.06, 0.4, 0.06]} />
    <M m={m.stoneDark} p={[0, 3.05, 1.0]} s={[0.24, 0.06, 0.06]} />
    <M m={m.stoneDark} p={[0, 0.975, 0.9]} s={[1.18, 1.95, 0.08]} />
    <M m={m.marble} p={[0, 2.3, 1.31]} s={[0.8, 0.3, 0.03]} />
    <M g={cyl} m={m.stone} p={[-0.85, 1.0, 1.35]} s={[0.12, 2.0, 0.12]} />
    <M g={cyl} m={m.stone} p={[0.85, 1.0, 1.35]} s={[0.12, 2.0, 0.12]} />
    <M m={m.stoneDark} p={[0, 0.05, 1.55]} s={[1.6, 0.1, 0.4]} />
  </group>
);
