import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './courtroom';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

const Chair: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.leather} p={[0, 0.45, 0]} s={[0.45, 0.05, 0.45]} />
    <M g={box} m={m.leather} p={[0, 0.75, -0.2]} s={[0.45, 0.5, 0.05]} />
    <M g={box} m={m.woodD} p={[-0.2, 0.225, -0.2]} s={[0.06, 0.45, 0.06]} />
    <M g={box} m={m.woodD} p={[0.2, 0.225, -0.2]} s={[0.06, 0.45, 0.06]} />
    <M g={box} m={m.woodD} p={[-0.2, 0.225, 0.2]} s={[0.06, 0.45, 0.06]} />
    <M g={box} m={m.woodD} p={[0.2, 0.225, 0.2]} s={[0.06, 0.45, 0.06]} />
  </group>
);

const JudgeBench: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.woodD} p={[0, 0.175, 0]} s={[3.6, 0.35, 1.6]} />
    <M g={box} m={m.wood} p={[0, 0.925, 0.65]} s={[3.4, 1.15, 0.15]} />
    <M g={box} m={m.woodD} p={[0, 1.5, 0]} s={[3.4, 0.08, 1.3]} />
    <M g={box} m={m.wood} p={[-1.625, 0.925, 0]} s={[0.15, 1.15, 1.3]} />
    <M g={box} m={m.wood} p={[1.625, 0.925, 0]} s={[0.15, 1.15, 1.3]} />
    <M g={box} m={m.woodD} p={[0, 0.925, -0.6]} s={[3.4, 1.15, 0.1]} />
    <M g={box} m={m.leather} p={[0, 0.9, -0.25]} s={[0.55, 0.08, 0.5]} />
    <M g={box} m={m.leather} p={[0, 1.35, -0.48]} s={[0.55, 0.9, 0.08]} />
    <Tb a={[0, 0.35, -0.25]} b={[0, 0.9, -0.25]} r={0.03} m={m.iron} />
    <M g={cyl16} m={m.woodD} p={[1.1, 1.56, 0.25]} s={[0.18, 0.04, 0.18]} />
    <M g={box} m={m.gold} p={[1.1, 1.615, 0.25]} s={[0.16, 0.07, 0.07]} />
    <M g={cyl} m={m.wood} p={[1.1, 1.615, 0.38]} s={[0.02, 0.22, 0.02]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.gold} p={[0, 1.25, 0.73]} s={[0.5, 0.12, 0.02]} />
    <M g={box} m={m.paper} p={[-0.8, 1.55, 0.15]} s={[0.3, 0.01, 0.22]} r={[0, 0.05, 0.03]} />
    <M g={box} m={m.paper} p={[-0.75, 1.56, 0.2]} s={[0.3, 0.01, 0.22]} r={[0, -0.04, 0.06]} />
  </group>
);

const WitnessStand: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.55, 0.44]} s={[1.2, 1.1, 0.12]} />
    <M g={box} m={m.woodD} p={[-0.54, 0.55, 0]} s={[0.12, 1.1, 1.0]} />
    <M g={box} m={m.woodD} p={[0.54, 0.55, 0]} s={[0.12, 1.1, 1.0]} />
    <M g={box} m={m.woodD} p={[0, 1.13, 0]} s={[1.2, 0.06, 1.0]} />
    <M g={box} m={m.leather} p={[0, 0.5, -0.1]} s={[0.5, 0.06, 0.4]} />
    <M g={box} m={m.leather} p={[0, 0.75, -0.32]} s={[0.5, 0.4, 0.06]} />
    <M g={box} m={m.woodD} p={[-0.18, 0.235, -0.1]} s={[0.06, 0.47, 0.06]} />
    <M g={box} m={m.woodD} p={[0.18, 0.235, -0.1]} s={[0.06, 0.47, 0.06]} />
    <Tb a={[0.3, 1.16, 0.2]} b={[0.3, 1.45, 0.1]} r={0.008} m={m.iron} />
    <M g={sph} m={m.iron} p={[0.3, 1.47, 0.1]} s={[0.03, 0.03, 0.03]} />
  </group>
);

const JuryBox: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.woodD} p={[0, 0.15, 0]} s={[1.7, 0.3, 3.4]} />
    <M g={box} m={m.wood} p={[-0.8, 0.65, 0]} s={[0.1, 0.7, 3.4]} />
    <M g={box} m={m.woodD} p={[-0.8, 1.02, 0]} s={[0.12, 0.06, 3.4]} />
    <M g={box} m={m.woodD} p={[0.45, 0.45, 0]} s={[0.9, 0.3, 3.4]} />
    {[-1.2, -0.4, 0.4, 1.2].map(z => <Chair key={'f' + z} m={m} p={[-0.35, 0.3, z]} ry={-PI / 2} />)}
    {[-1.2, -0.4, 0.4, 1.2].map(z => <Chair key={'b' + z} m={m} p={[0.35, 0.6, z]} ry={-PI / 2} />)}
  </group>
);

const DefendantDock: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0.65, 0.55, 0]} s={[0.12, 1.1, 1.5]} />
    <M g={box} m={m.woodD} p={[0, 0.55, 0.69]} s={[1.4, 1.1, 0.12]} />
    <M g={box} m={m.woodD} p={[0, 0.55, -0.69]} s={[1.4, 1.1, 0.12]} />
    <M g={box} m={m.woodD} p={[-0.65, 0.55, 0]} s={[0.12, 1.1, 1.5]} />
    <M g={box} m={m.woodD} p={[0.65, 1.13, 0]} s={[0.16, 0.06, 1.5]} />
    <M g={box} m={m.leather} p={[-0.2, 0.45, 0]} s={[0.5, 0.08, 1.2]} />
    <M g={box} m={m.woodD} p={[-0.45, 0.29, -0.5]} s={[0.08, 0.58, 0.08]} />
    <M g={box} m={m.woodD} p={[0.05, 0.29, -0.5]} s={[0.08, 0.58, 0.08]} />
    <M g={box} m={m.woodD} p={[-0.45, 0.29, 0.5]} s={[0.08, 0.58, 0.08]} />
    <M g={box} m={m.woodD} p={[0.05, 0.29, 0.5]} s={[0.08, 0.58, 0.08]} />
  </group>
);

const LawyerTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.75, 0]} s={[1.8, 0.08, 0.9]} />
    <M g={box} m={m.woodD} p={[0, 0.45, -0.4]} s={[1.8, 0.5, 0.06]} />
    <M g={box} m={m.woodD} p={[-0.8, 0.355, -0.35]} s={[0.08, 0.71, 0.08]} />
    <M g={box} m={m.woodD} p={[0.8, 0.355, -0.35]} s={[0.08, 0.71, 0.08]} />
    <M g={box} m={m.woodD} p={[-0.8, 0.355, 0.35]} s={[0.08, 0.71, 0.08]} />
    <M g={box} m={m.woodD} p={[0.8, 0.355, 0.35]} s={[0.08, 0.71, 0.08]} />
    <Chair m={m} p={[-0.45, 0, 0.75]} ry={PI} />
    <Chair m={m} p={[0.45, 0, 0.75]} ry={PI} />
    <M g={box} m={m.paper} p={[-0.5, 0.8, 0.1]} s={[0.3, 0.01, 0.22]} r={[0, 0.03, 0.02]} />
    <M g={box} m={m.paper} p={[0, 0.8, 0.1]} s={[0.3, 0.01, 0.22]} r={[0, -0.04, 0.05]} />
    <M g={box} m={m.paper} p={[0.5, 0.8, 0.1]} s={[0.3, 0.01, 0.22]} r={[0, 0.06, -0.03]} />
    <M g={cyl16} m={m.iron} p={[0.7, 0.82, -0.2]} s={[0.05, 0.06, 0.05]} />
  </group>
);

const GalleryBench: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.wood} p={[0, 0.45, 0]} s={[4.4, 0.08, 0.5]} />
    <M g={box} m={m.woodD} p={[0, 0.75, 0.24]} s={[4.4, 0.55, 0.08]} />
    <M g={box} m={m.woodD} p={[-2.0, 0.205, -0.18]} s={[0.08, 0.41, 0.08]} />
    <M g={box} m={m.woodD} p={[2.0, 0.205, -0.18]} s={[0.08, 0.41, 0.08]} />
    <M g={box} m={m.woodD} p={[-2.0, 0.205, 0.18]} s={[0.08, 0.41, 0.08]} />
    <M g={box} m={m.woodD} p={[2.0, 0.205, 0.18]} s={[0.08, 0.41, 0.08]} />
  </group>
);

const Rail: React.FC<{m: Mats; p: V3; len: number}> = ({m, p, len}) => (
  <group position={p}>
    <Tb a={[-len / 2, 1.0, 0]} b={[len / 2, 1.0, 0]} r={0.04} m={m.woodD} sq />
    <Tb a={[-len / 2, 0.55, 0]} b={[len / 2, 0.55, 0]} r={0.025} m={m.woodD} sq />
    {[-len / 2, -len / 6, len / 6, len / 2].map((x, i) => <M key={i} g={box} m={m.woodD} p={[x, 0.5, 0]} s={[0.08, 1.0, 0.08]} />)}
  </group>
);

export {JudgeBench, WitnessStand, JuryBox, DefendantDock, LawyerTable, GalleryBench, Rail};
