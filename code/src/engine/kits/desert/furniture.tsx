import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './desert';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 12, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};
const PI = Math.PI;

const Camel: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={cyl} m={m.camelD} p={[-0.28, 0.45, 0.55]} s={[0.09, 0.9, 0.09]} />
    <M g={cyl} m={m.camelD} p={[0.28, 0.45, 0.55]} s={[0.09, 0.9, 0.09]} />
    <M g={cyl} m={m.camelD} p={[-0.28, 0.45, -0.55]} s={[0.09, 0.9, 0.09]} />
    <M g={cyl} m={m.camelD} p={[0.28, 0.45, -0.55]} s={[0.09, 0.9, 0.09]} />
    <M g={sph} m={m.camel} p={[0, 1.15, 0]} s={[0.55, 0.5, 1.0]} />
    <M g={sph} m={m.camel} p={[0, 1.6, -0.1]} s={[0.38, 0.42, 0.5]} />
    <Tb a={[0, 1.35, 0.85]} b={[0, 1.95, 1.15]} r={0.16} m={m.camel} />
    <M g={box} m={m.camel} p={[0, 2.05, 1.25]} s={[0.28, 0.3, 0.55]} />
    <M g={box} m={m.camelD} p={[0, 1.98, 1.55]} s={[0.2, 0.18, 0.2]} />
    {[-0.12, 0.12].map((x, i) => (
      <M key={i} g={box} m={m.camelD} p={[x, 2.25, 1.15]} s={[0.06, 0.14, 0.06]} />
    ))}
    <Tb a={[0, 1.3, -0.95]} b={[0, 0.85, -1.15]} r={0.05} m={m.camelD} />
    <M g={sph} m={m.camelD} p={[0, 0.8, -1.16]} s={[0.09, 0.12, 0.09]} />
    <M g={box} m={m.blanket} p={[0, 2.0, -0.1]} s={[0.8, 0.08, 0.9]} />
    <M g={box} m={m.saddle} p={[0, 2.08, -0.1]} s={[0.55, 0.12, 0.6]} />
    <M g={cyl} m={m.woodD} p={[0, 2.2, 0.18]} s={[0.05, 0.14, 0.05]} />
    <Tb a={[0, 1.95, 1.45]} b={[0, 1.75, 0.35]} r={0.015} m={m.iron} />
  </group>
);

const Palm: React.FC<{m: Mats; p: V3; lean?: number}> = ({m, p, lean = 0}) => (
  <group position={p}>
    <Tb a={[0, 0, 0]} b={[lean, 2.4, 0]} r={0.12} m={m.trunk} />
    <M g={sph} m={m.palmD} p={[lean, 2.5, 0]} s={[0.3, 0.2, 0.3]} />
    {[0, 1, 2, 3, 4, 5].map(i => {
      const a = i * PI / 3;
      const tip: V3 = [lean + Math.cos(a), 2.0, Math.sin(a)];
      return <Tb key={i} a={[lean, 2.5, 0]} b={tip} r={0.035} m={m.palm} />;
    })}
    <M g={sph} m={m.camelD} p={[lean - 0.15, 2.35, 0.15]} s={[0.09, 0.09, 0.09]} />
    <M g={sph} m={m.camelD} p={[lean + 0.15, 2.35, 0.15]} s={[0.09, 0.09, 0.09]} />
  </group>
);

const Oasis: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={plane} m={m.water} p={[0, 0.02, 0]} s={[2.4, 1.7, 1]} r={[-PI / 2, 0, 0]} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => {
      const a = i * PI / 5;
      const x = 1.3 * Math.cos(a), z = 0.95 * Math.sin(a);
      return <M key={i} g={sph} m={m.rock} p={[x, 0.08, z]} s={[0.18, 0.14, 0.18]} />;
    })}
    <Palm m={m} p={[-1.6, 0, -0.9]} lean={0.3} />
    <Palm m={m} p={[1.7, 0, 0.8]} lean={-0.25} />
  </group>
);

const Tent: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.tent} p={[-0.65, 0.95, 0]} s={[2.25, 0.06, 2.6]} r={[0, 0, 0.95]} />
    <M g={box} m={m.tent} p={[0.65, 0.95, 0]} s={[2.25, 0.06, 2.6]} r={[0, 0, -0.95]} />
    <M g={box} m={m.tentStripe} p={[-0.67, 0.96, 0]} s={[0.4, 0.07, 2.6]} r={[0, 0, 0.95]} />
    <M g={box} m={m.tentStripe} p={[0.67, 0.96, 0]} s={[0.4, 0.07, 2.6]} r={[0, 0, -0.95]} />
    <M g={box} m={m.tent} p={[0, 0.6, -1.28]} s={[2.6, 1.2, 0.06]} />
    <M g={box} m={m.tent} p={[-0.85, 0.6, 1.28]} s={[0.8, 1.2, 0.06]} />
    <M g={box} m={m.tent} p={[0.85, 0.6, 1.28]} s={[0.8, 1.2, 0.06]} />
    <M g={box} m={m.tent} p={[0, 1.5, 1.28]} s={[1.1, 0.6, 0.06]} />
    <Tb a={[0, 1.88, -1.35]} b={[0, 1.88, 1.35]} r={0.04} m={m.woodD} />
    {[-0.5, 0.5].map(x => (
      <Tb key={x} a={[x, 0, 1.32]} b={[x, 1.2, 1.32]} r={0.035} m={m.woodD} />
    ))}
    <M g={plane} m={m.cream} p={[0, 0.02, 0]} s={[2.0, 2.2, 1]} r={[-PI / 2, 0, 0]} />
  </group>
);

const Campfire: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
      const a = i * PI / 4;
      const x = 0.5 * Math.cos(a), z = 0.5 * Math.sin(a);
      return <M key={i} g={sph} m={m.rock} p={[x, 0.07, z]} s={[0.14, 0.12, 0.14]} />;
    })}
    <Tb a={[0.35, 0, 0.2]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <Tb a={[-0.35, 0, 0.15]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <Tb a={[0, 0, -0.38]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <M g={sph} m={m.fire} p={[0, 0.45, 0]} s={[0.22, 0.42, 0.22]} sh={false} />
    <M g={sph} m={m.ember} p={[0, 0.3, 0]} s={[0.14, 0.2, 0.14]} sh={false} />
  </group>
);

export {Camel, Oasis, Tent, Campfire};
