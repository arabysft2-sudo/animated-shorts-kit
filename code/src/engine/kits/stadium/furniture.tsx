import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './stadium';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const Goal: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Tb a={[-1.2, 0, 0]} b={[-1.2, 2.4, 0]} r={0.05} m={m.white} />
    <Tb a={[1.2, 0, 0]} b={[1.2, 2.4, 0]} r={0.05} m={m.white} />
    <Tb a={[-1.2, 2.4, 0]} b={[1.2, 2.4, 0]} r={0.05} m={m.white} />
    <M g={plane} m={m.net} p={[0, 1.2, -0.8]} s={[2.4, 2.4, 1]} />
    <M g={plane} m={m.net} p={[-1.2, 1.2, -0.4]} s={[0.8, 2.4, 1]} r={[0, PI / 2, 0]} />
    <M g={plane} m={m.net} p={[1.2, 1.2, -0.4]} s={[0.8, 2.4, 1]} r={[0, -PI / 2, 0]} />
    <M g={plane} m={m.net} p={[0, 2.4, -0.4]} s={[2.4, 0.8, 1]} r={[-PI / 2, 0, 0]} />
    <M p={[-1.2, 0.05, 0]} s={[0.12, 0.1, 0.12]} m={m.white} />
    <M p={[1.2, 0.05, 0]} s={[0.12, 0.1, 0.12]} m={m.white} />
    <M g={sph} m={m.white} p={[0.6, 0.22, 0.9]} s={[0.22, 0.22, 0.22]} />
    <M p={[0.6, 0.3, 1.12]} s={[0.08, 0.08, 0.02]} m={m.iron} />
  </group>
);

export const Trophy: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0, 0.25, 0]} s={[1.0, 0.5, 1.0]} />
    <M m={m.cream} p={[0, 0.55, 0]} s={[0.8, 0.1, 0.8]} />
    <M g={cyl16} m={m.gold} p={[0, 0.75, 0]} s={[0.08, 0.3, 0.08]} />
    <M g={cyl16} m={m.gold} p={[0, 1.05, 0]} s={[0.28, 0.35, 0.28]} />
    <M g={cyl16} m={m.gold} p={[0, 1.24, 0]} s={[0.32, 0.05, 0.32]} />
    <Tb a={[-0.28, 1.1, 0]} b={[-0.45, 0.95, 0]} r={0.02} m={m.gold} />
    <Tb a={[0.28, 1.1, 0]} b={[0.45, 0.95, 0]} r={0.02} m={m.gold} />
    <M g={sph} m={m.gold} p={[0, 1.35, 0]} s={[0.09, 0.09, 0.09]} />
  </group>
);

export const Floodlight: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.iron} p={[0, 0.1, 0]} s={[0.5, 0.2, 0.5]} />
    <M g={cyl} m={m.iron} p={[0, 3.5, 0]} s={[0.09, 7.0, 0.09]} />
    <M m={m.iron} p={[0, 7.0, 0]} s={[1.6, 0.15, 0.3]} />
    {[ -0.6, -0.2, 0.2, 0.6 ].map((x) => (
      <M key={x} m={m.lampGlow} p={[x, 6.9, 0.18]} s={[0.3, 0.3, 0.06]} sh={false} rc={false} />
    ))}
    <Tb a={[-0.09, 5.5, 0]} b={[0.09, 6.5, 0]} r={0.02} m={m.iron} />
    <Tb a={[0.09, 5.5, 0]} b={[-0.09, 6.5, 0]} r={0.02} m={m.iron} />
  </group>
);

export const Scoreboard: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Tb a={[-1.1, 0, 0]} b={[-1.1, 2.3, 0]} r={0.06} m={m.iron} />
    <Tb a={[1.1, 0, 0]} b={[1.1, 2.3, 0]} r={0.06} m={m.iron} />
    <M m={m.board} p={[0, 3.2, 0]} s={[3.0, 1.8, 0.12]} />
    <M g={plane} m={m.boardFace} p={[0, 3.2, 0.07]} s={[2.9, 1.7, 1]} sh={false} rc={false} />
    <M m={m.gold} p={[0, 4.15, 0]} s={[3.0, 0.1, 0.14]} />
  </group>
);

export const CornerFlag: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Tb a={[0, 0, 0]} b={[0, 1.5, 0]} r={0.02} m={m.white} />
    <M g={plane} m={m.crowdA} p={[0.22, 1.35, 0]} s={[0.44, 0.3, 1]} />
  </group>
);
