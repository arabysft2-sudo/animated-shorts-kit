import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type { Mats } from './car';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const FrontSeats: React.FC<{m: Mats; p: V3}> = ({m, p}) =>
  <group position={p}>
    {[-0.55, 0.55].map(x => (
      <React.Fragment key={x}>
        <M m={m.leatherD} p={[x, 0.1, 0]} s={[0.4, 0.2, 0.4]} />
        <M m={m.leather} p={[x, 0.28, 0]} s={[0.5, 0.14, 0.5]} />
        <M m={m.leatherD} p={[x, 0.36, 0.02]} s={[0.44, 0.04, 0.44]} />
        <M m={m.leather} p={[x, 0.62, -0.24]} s={[0.5, 0.55, 0.12]} />
        <M m={m.leatherD} p={[x, 0.98, -0.24]} s={[0.3, 0.14, 0.1]} />
      </React.Fragment>
    ))}
  </group>;

export const Dashboard: React.FC<{m: Mats; p: V3}> = ({m, p}) =>
  <group position={p}>
    <M m={m.dash} p={[0, 0.72, 0]} s={[2.2, 0.28, 0.3]} />
    <M m={m.leatherD} p={[0, 0.88, 0]} s={[2.2, 0.06, 0.32]} />
    <Tb a={[-0.55, 0.66, 0.05]} b={[-0.55, 0.78, -0.12]} r={0.03} m={m.iron} />
    <M g={cyl} m={m.iron} p={[-0.55, 0.82, -0.16]} s={[0.21, 0.03, 0.21]} r={[1.05, 0, 0]} />
    <M g={cyl} m={m.brass} p={[-0.55, 0.82, -0.16]} s={[0.06, 0.05, 0.06]} r={[1.05, 0, 0]} />
    <M g={circ} m={m.gauge} p={[-0.72, 0.74, -0.16]} s={[0.09, 0.09, 1]} r={[0, Math.PI, 0]} sh={false} rc={false} />
    <M g={circ} m={m.gauge} p={[-0.38, 0.74, -0.16]} s={[0.09, 0.09, 1]} r={[0, Math.PI, 0]} sh={false} rc={false} />
    <M m={m.brass} p={[0, 0.72, -0.16]} s={[0.4, 0.16, 0.02]} />
    <M m={m.lamp} p={[0, 0.72, -0.175]} s={[0.34, 0.1, 0.01]} sh={false} />
    <M m={m.chrome} p={[-0.12, 0.68, -0.185]} s={[0.04, 0.04, 0.02]} />
    <M m={m.chrome} p={[0.12, 0.68, -0.185]} s={[0.04, 0.04, 0.02]} />
    <M m={m.woodD} p={[0.55, 0.64, 0]} s={[0.5, 0.28, 0.02]} />
    <M m={m.dash} p={[0.55, 0.78, -0.1]} s={[0.5, 0.04, 0.2]} />
    <M m={m.dash} p={[0.55, 0.5, -0.1]} s={[0.5, 0.04, 0.2]} />
    <M m={m.dash} p={[0.32, 0.64, -0.1]} s={[0.04, 0.28, 0.2]} />
    <M m={m.dash} p={[0.78, 0.64, -0.1]} s={[0.04, 0.28, 0.2]} />
    <M m={m.cream} p={[0.55, 0.54, -0.08]} s={[0.36, 0.02, 0.14]} r={[0, 0.2, 0]} />
  </group>;

export const BackSeat: React.FC<{m: Mats; p: V3}> = ({m, p}) =>
  <group position={p}>
    <M m={m.leather} p={[0, 0.28, 0]} s={[2.0, 0.16, 0.5]} />
    <M m={m.leatherD} p={[-0.5, 0.37, 0]} s={[0.9, 0.04, 0.44]} />
    <M m={m.leatherD} p={[0.5, 0.37, 0]} s={[0.9, 0.04, 0.44]} />
    <M m={m.leather} p={[0, 0.62, -0.2]} s={[2.0, 0.55, 0.12]} />
    {[-0.55, 0.55].map(x => (
      <M key={x} m={m.leatherD} p={[x, 0.98, -0.2]} s={[0.3, 0.12, 0.08]} />
    ))}
  </group>;

export const Console: React.FC<{m: Mats; p: V3}> = ({m, p}) =>
  <group position={p}>
    <M m={m.dash} p={[0, 0.18, 0]} s={[0.24, 0.36, 0.5]} />
    <Tb a={[0, 0.36, 0.05]} b={[0, 0.55, 0.1]} r={0.015} m={m.iron} />
    <M g={sph} m={m.red} p={[0, 0.56, 0.1]} s={[0.04, 0.04, 0.04]} />
    <Tb a={[0.08, 0.36, -0.1]} b={[0.08, 0.48, -0.18]} r={0.012} m={m.iron} />
    <M g={cyl} m={m.chrome} p={[0, 0.37, -0.15]} s={[0.05, 0.01, 0.05]} />
  </group>;
