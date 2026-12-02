import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './island';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 12, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};
const PI = Math.PI;

const PalmTree: React.FC<{m: Mats; p: V3; lean?: number}> = ({m, p, lean = 0.35}) => (
  <group position={p}>
    <Tb a={[0,0,0]} b={[lean,2.4,0]} r={0.12} m={m.trunk} />
    <M g={sph} m={m.palmD} p={[lean,2.5,0]} s={[0.3,0.2,0.3]} />
    {[0,1,2,3,4,5].map((i) => {
      const a = i * PI / 3;
      return <Tb key={i} a={[lean,2.5,0]} b={[lean + Math.cos(a), 2.0, Math.sin(a)]} r={0.035} m={m.palm} />;
    })}
    <M g={sph} m={m.woodD} p={[lean - 0.15, 2.35, 0.15]} s={[0.09, 0.09, 0.09]} />
    <M g={sph} m={m.woodD} p={[lean + 0.15, 2.35, 0.15]} s={[0.09, 0.09, 0.09]} />
  </group>
);

const Raft: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {[-0.4, -0.2, 0, 0.2, 0.4].map((x) => (
      <M key={x} g={cyl} m={m.wood} p={[x, -0.06, 0]} s={[0.09, 1.8, 0.09]} r={[PI / 2, 0, 0]} />
    ))}
    <M m={m.woodD} p={[0, 0.05, -0.6]} s={[1.1, 0.05, 0.15]} />
    <M m={m.woodD} p={[0, 0.05, 0.6]} s={[1.1, 0.05, 0.15]} />
    <Tb a={[0, 0.05, 0]} b={[0, 1.6, 0]} r={0.04} m={m.woodD} />
    <M g={plane} m={m.cream} p={[0, 0.9, 0.02]} s={[0.9, 1.0, 1]} />
  </group>
);

const Campfire: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {[0,1,2,3,4,5,6,7].map((i) => {
      const a = i * PI / 4;
      return <M key={i} g={sph} m={m.rock} p={[0.5 * Math.cos(a), 0.07, 0.5 * Math.sin(a)]} s={[0.14, 0.12, 0.14]} />;
    })}
    <Tb a={[0.35, 0, 0.2]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <Tb a={[-0.35, 0, 0.15]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <Tb a={[0, 0, -0.38]} b={[0, 0.5, 0]} r={0.06} m={m.woodD} />
    <M g={sph} m={m.fire} p={[0, 0.45, 0]} s={[0.22, 0.42, 0.22]} sh={false} />
    <M g={sph} m={m.ember} p={[0, 0.3, 0]} s={[0.14, 0.2, 0.14]} sh={false} />
  </group>
);

const TreasureChest: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={sph} m={m.sandD} p={[0, -0.05, 0]} s={[0.85, 0.18, 0.75]} />
    <M m={m.woodD} p={[0, 0.15, 0]} s={[0.9, 0.3, 0.6]} />
    <M m={m.wood} p={[0, 0.45, 0.28]} s={[0.9, 0.3, 0.05]} />
    <M m={m.wood} p={[0, 0.45, -0.28]} s={[0.9, 0.3, 0.05]} />
    <M m={m.wood} p={[-0.43, 0.45, 0]} s={[0.05, 0.3, 0.55]} />
    <M m={m.wood} p={[0.43, 0.45, 0]} s={[0.05, 0.3, 0.55]} />
    <M g={sph} m={m.gold} p={[0, 0.35, 0]} s={[0.3, 0.15, 0.2]} />
    <M g={cyl16} m={m.gold} p={[-0.15, 0.48, 0.05]} s={[0.16, 0.05, 0.16]} />
    <M g={cyl16} m={m.gold} p={[0.1, 0.48, -0.05]} s={[0.16, 0.05, 0.16]} />
    <M g={cyl16} m={m.gold} p={[0, 0.5, 0.12]} s={[0.16, 0.05, 0.16]} />
    <M m={m.woodD} p={[0, 0.78, -0.45]} s={[0.9, 0.06, 0.6]} r={[-0.9, 0, 0]} />
  </group>
);

const Bottle: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl16} m={m.bottleGreen} p={[0, 0.14, 0]} s={[0.18, 0.28, 0.18]} />
    <M g={cyl16} m={m.bottleGreen} p={[0, 0.32, 0]} s={[0.08, 0.12, 0.08]} />
    <M g={cyl16} m={m.wood} p={[0, 0.38, 0]} s={[0.09, 0.06, 0.09]} />
    <M m={m.paper} p={[0.05, 0.44, 0]} s={[0.05, 0.12, 0.01]} r={[0, 0, 0.3]} />
  </group>
);

export {PalmTree, Raft, Campfire, TreasureChest, Bottle};
