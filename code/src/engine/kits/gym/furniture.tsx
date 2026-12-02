import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './gym';

const PI = Math.PI;
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const BoxingRing: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.blue} p={[0, 0.25, 0]} s={[4.4, 0.5, 4.4]} />
    <M g={plane} m={m.canvas} p={[0, 0.51, 0]} s={[4.2, 4.2, 1]} r={[-PI / 2, 0, 0]} />
    <M g={circ} m={m.red} p={[0, 0.52, 0]} s={[0.7, 0.7, 1]} r={[-PI / 2, 0, 0]} sh={false} rc={false} />
    {[[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]].map(([x, z]) => (
      <React.Fragment key={`${x},${z}`}>
        <M g={box} m={m.red} p={[x, 1.0, z]} s={[0.12, 1.0, 0.12]} />
        <M g={sph} m={m.brass} p={[x, 1.55, z]} s={[0.09, 0.09, 0.09]} />
      </React.Fragment>
    ))}
    {[0.95, 1.2, 1.45].map(y => (
      <React.Fragment key={y}>
        <Tb a={[-2.1, y, -2.1]} b={[2.1, y, -2.1]} r={0.03} m={m.red} />
        <Tb a={[2.1, y, -2.1]} b={[2.1, y, 2.1]} r={0.03} m={m.red} />
        <Tb a={[2.1, y, 2.1]} b={[-2.1, y, 2.1]} r={0.03} m={m.red} />
        <Tb a={[-2.1, y, 2.1]} b={[-2.1, y, -2.1]} r={0.03} m={m.red} />
      </React.Fragment>
    ))}
  </group>
);

export const PunchingBag: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Tb a={[0, 4, 0]} b={[0, 3.15, 0]} r={0.015} m={m.iron} />
    <M g={cyl} m={m.bagRed} p={[0, 2.5, 0]} s={[0.22, 1.3, 0.22]} />
    <M g={sph} m={m.bagRed} p={[0, 3.15, 0]} s={[0.22, 0.12, 0.22]} />
    <M g={sph} m={m.bagRed} p={[0, 1.85, 0]} s={[0.22, 0.12, 0.22]} />
    <M g={cyl} m={m.rubber} p={[0, 2.9, 0]} s={[0.23, 0.08, 0.23]} />
  </group>
);

export const Weights: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.iron} p={[-0.8, 0.45, 0]} s={[0.06, 0.9, 0.06]} />
    <M g={box} m={m.iron} p={[0.8, 0.45, 0]} s={[0.06, 0.9, 0.06]} />
    <M g={box} m={m.iron} p={[0, 0.35, 0]} s={[1.7, 0.05, 0.3]} />
    <M g={box} m={m.iron} p={[0, 0.75, 0]} s={[1.7, 0.05, 0.3]} />
    {[-0.6, 0, 0.6].map(x => (
      <group key={x} position={[x, 0, 0.55]}>
        <M g={cyl} m={m.iron} p={[0, 0.09, 0]} s={[0.025, 0.5, 0.025]} r={[0, 0, PI / 2]} />
        <M g={cyl} m={m.rubber} p={[-0.2, 0.09, 0]} s={[0.09, 0.05, 0.09]} r={[0, 0, PI / 2]} />
        <M g={cyl} m={m.rubber} p={[0.2, 0.09, 0]} s={[0.09, 0.05, 0.09]} r={[0, 0, PI / 2]} />
      </group>
    ))}
    <M g={cyl} m={m.iron} p={[0, 0.16, -0.5]} s={[0.03, 1.8, 0.03]} r={[0, 0, PI / 2]} />
    <M g={cyl} m={m.rubber} p={[-0.7, 0.16, -0.5]} s={[0.16, 0.06, 0.16]} r={[0, 0, PI / 2]} />
    <M g={cyl} m={m.rubber} p={[0.7, 0.16, -0.5]} s={[0.16, 0.06, 0.16]} r={[0, 0, PI / 2]} />
  </group>
);

export const Bench: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.woodD} p={[0, 0.45, 0]} s={[1.8, 0.08, 0.5]} />
    <M g={box} m={m.red} p={[0, 0.51, 0]} s={[1.7, 0.05, 0.44]} />
    {[[0.8, 0.18], [-0.8, 0.18], [0.8, -0.18], [-0.8, -0.18]].map(([x, z]) => (
      <M key={`${x},${z}`} g={box} m={m.iron} p={[x, 0.225, z]} s={[0.06, 0.45, 0.06]} />
    ))}
    <M g={cyl} m={m.iron} p={[0, 0.56, 0]} s={[0.025, 1.2, 0.025]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.rubber} p={[0, 0.56, -0.45]} s={[0.14, 0.05, 0.14]} r={[PI / 2, 0, 0]} />
    <M g={cyl} m={m.rubber} p={[0, 0.56, 0.45]} s={[0.14, 0.05, 0.14]} r={[PI / 2, 0, 0]} />
  </group>
);