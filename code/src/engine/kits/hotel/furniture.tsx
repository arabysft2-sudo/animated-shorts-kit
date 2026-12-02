import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './hotel';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const ReceptionDesk: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.wood} p={[0, 1.12, 0]} s={[3.0, 0.08, 0.9]} />
    <M m={m.woodD} p={[0, 0.55, 0.38]} s={[3.0, 1.1, 0.06]} />
    <M m={m.woodD} p={[-1.47, 0.55, 0]} s={[0.06, 1.1, 0.8]} />
    <M m={m.woodD} p={[1.47, 0.55, 0]} s={[0.06, 1.1, 0.8]} />
    <M m={m.woodD} p={[0, 0.55, -0.38]} s={[3.0, 1.1, 0.06]} />
    <M m={m.brass} p={[0, 0.05, 0.42]} s={[3.0, 0.1, 0.04]} />
    <M m={m.marble} p={[0, 1.17, 0]} s={[2.8, 0.02, 0.7]} />
    <M g={cyl16} m={m.brass} p={[-0.9, 1.18, 0.1]} s={[0.09, 0.03, 0.09]} />
    <M g={sph} m={m.brass} p={[-0.9, 1.24, 0.1]} s={[0.07, 0.05, 0.07]} />
    <M g={sph} m={m.gold} p={[-0.9, 1.29, 0.1]} s={[0.015, 0.015, 0.015]} />
    {[-0.6, -0.3, 0, 0.3, 0.6].map((x) => (
      <React.Fragment key={x}>
        <M m={m.gold} p={[x, 0.85, 0.42]} s={[0.05, 0.12, 0.02]} />
        <M g={sph} m={m.gold} p={[x, 0.93, 0.42]} s={[0.03, 0.03, 0.01]} />
      </React.Fragment>
    ))}
    <M g={cyl16} m={m.brass} p={[0.9, 1.18, -0.15]} s={[0.08, 0.03, 0.08]} />
    <Tb a={[0.9, 1.19, -0.15]} b={[0.9, 1.45, -0.15]} r={0.01} m={m.brass} />
    <M g={sph} m={m.lamp} p={[0.9, 1.5, -0.15]} s={[0.09, 0.09, 0.09]} />
    <M m={m.cream} p={[0.3, 1.185, 0.15]} s={[0.3, 0.01, 0.22]} />
    <M m={m.cream} p={[0.32, 1.195, 0.16]} s={[0.3, 0.01, 0.22]} r={[0, 0.1, 0]} />
    <M m={m.cream} p={[0.28, 1.205, 0.14]} s={[0.3, 0.01, 0.22]} r={[0, -0.08, 0]} />
  </group>
);

export const Armchair: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.red} p={[0, 0.42, 0]} s={[0.8, 0.18, 0.7]} />
    <M m={m.red} p={[0, 0.72, -0.32]} s={[0.8, 0.6, 0.16]} />
    <M m={m.woodD} p={[-0.42, 0.62, 0]} s={[0.08, 0.22, 0.7]} />
    <M m={m.woodD} p={[0.42, 0.62, 0]} s={[0.08, 0.22, 0.7]} />
    {[
      [-0.34, -0.28], [-0.34, 0.28], [0.34, -0.28], [0.34, 0.28]
    ].map(([x, z]) => (
      <M key={`${x},${z}`} m={m.woodD} p={[x, 0.165, z]} s={[0.08, 0.33, 0.08]} />
    ))}
    <M g={sph} m={m.gold} p={[0, 0.52, 0]} s={[0.02, 0.02, 0.02]} />
  </group>
);

export const LuggageCart: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.iron} p={[0, 0.12, 0]} s={[0.9, 0.06, 0.6]} />
    <M m={m.iron} p={[-0.42, 0.55, -0.27]} s={[0.05, 0.85, 0.05]} />
    <M m={m.iron} p={[0.42, 0.55, -0.27]} s={[0.05, 0.85, 0.05]} />
    <M m={m.iron} p={[-0.42, 0.55, 0.27]} s={[0.05, 0.85, 0.05]} />
    <M m={m.iron} p={[0.42, 0.55, 0.27]} s={[0.05, 0.85, 0.05]} />
    <M m={m.iron} p={[-0.42, 0.98, 0]} s={[0.05, 0.05, 0.6]} />
    <M m={m.iron} p={[0.42, 0.98, 0]} s={[0.05, 0.05, 0.6]} />
    <M m={m.iron} p={[0, 0.98, -0.27]} s={[0.9, 0.05, 0.05]} />
    <M m={m.iron} p={[0, 0.98, 0.27]} s={[0.9, 0.05, 0.05]} />
    <Tb a={[0.45, 0.9, 0.2]} b={[0.75, 0.9, 0.2]} r={0.02} m={m.brass} />
    <M g={cyl16} m={m.iron} p={[-0.35, 0.09, -0.22]} s={[0.18, 0.05, 0.18]} r={[0, 0, Math.PI / 2]} />
    <M g={cyl16} m={m.iron} p={[0.35, 0.09, -0.22]} s={[0.18, 0.05, 0.18]} r={[0, 0, Math.PI / 2]} />
    <M g={cyl16} m={m.iron} p={[-0.35, 0.09, 0.22]} s={[0.18, 0.05, 0.18]} r={[0, 0, Math.PI / 2]} />
    <M g={cyl16} m={m.iron} p={[0.35, 0.09, 0.22]} s={[0.18, 0.05, 0.18]} r={[0, 0, Math.PI / 2]} />
    <M m={m.red} p={[0, 0.40, 0]} s={[0.7, 0.5, 0.45]} />
    <M m={m.cream} p={[0.1, 0.76, 0]} s={[0.5, 0.22, 0.35]} />
    <M m={m.gold} p={[0, 0.66, 0.23]} s={[0.2, 0.04, 0.03]} />
  </group>
);

export const Plant: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M g={cyl16} m={m.red} p={[0, 0.2, 0]} s={[0.5, 0.4, 0.5]} />
    <M g={cyl16} m={m.iron} p={[0, 0.41, 0]} s={[0.44, 0.02, 0.44]} />
    <Tb a={[0, 0.4, 0]} b={[0, 0.8, 0]} r={0.03} m={m.woodD} />
    <M g={sph} m={m.green} p={[0, 0.95, 0]} s={[0.3, 0.3, 0.3]} />
    <M g={sph} m={m.green} p={[-0.18, 0.8, 0.1]} s={[0.2, 0.2, 0.2]} />
    <M g={sph} m={m.green} p={[0.18, 0.82, -0.08]} s={[0.22, 0.22, 0.22]} />
  </group>
);
