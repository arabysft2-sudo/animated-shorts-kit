import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './museum';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Painting: React.FC<{m: Mats; p: V3; ry?: number; kind?: 'portrait' | 'landscape'; famous?: boolean}> = ({m, p, ry = 0, kind = 'portrait', famous = false}) => {
  const f = famous ? m.gold : m.woodD;
  const w = famous ? 1.6 : 1.2, h = famous ? 2.0 : 1.5;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={plane} m={kind === 'portrait' ? m.portrait : m.landscape} p={[0, 0, 0.04]} s={[w, h, 1]} sh={false} rc={false} />
      <M g={box} m={f} p={[0, h / 2 + 0.05, 0.01]} s={[w + 0.2, 0.1, 0.06]} />
      <M g={box} m={f} p={[0, -(h / 2 + 0.05), 0.01]} s={[w + 0.2, 0.1, 0.06]} />
      <M g={box} m={f} p={[w / 2 + 0.05, 0, 0.01]} s={[0.1, h + 0.2, 0.06]} />
      <M g={box} m={f} p={[-(w / 2 + 0.05), 0, 0.01]} s={[0.1, h + 0.2, 0.06]} />
      {famous && <M g={box} m={m.plaqueSmall} p={[0, -(h / 2 + 0.35), 0.03]} s={[0.9, 0.45, 0.04]} sh={false} rc={false} />}
    </group>
  );
};

export const DisplayCase: React.FC<{m: Mats; p: V3; artifact?: 'vase' | 'scroll'}> = ({m, p, artifact}) => {
  return (
    <group position={p}>
      <M g={box} m={m.woodD} p={[0, 0.45, 0]} s={[1.2, 0.9, 0.7]} />
      <M g={box} m={m.marble} p={[0, 0.93, 0]} s={[1.3, 0.06, 0.8]} />
      {[-0.58, 0.58].flatMap(x => [-0.33, 0.33].map(z => (
        <M key={`${x},${z}`} g={box} m={m.brass} p={[x, 1.30, z]} s={[0.04, 0.68, 0.04]} />
      )))}
      <M g={box} m={m.woodD} p={[0, 1.66, 0]} s={[1.2, 0.04, 0.7]} />
      <M g={plane} m={m.glassClear} p={[0, 1.30, 0.35]} s={[1.12, 0.64, 1]} sh={false} rc={false} />
      <M g={plane} m={m.glassClear} p={[0, 1.30, -0.35]} s={[1.12, 0.64, 1]} r={[0, Math.PI, 0]} sh={false} rc={false} />
      <M g={plane} m={m.glassClear} p={[-0.6, 1.30, 0]} s={[0.62, 0.64, 1]} r={[0, Math.PI / 2, 0]} sh={false} rc={false} />
      <M g={plane} m={m.glassClear} p={[0.6, 1.30, 0]} s={[0.62, 0.64, 1]} r={[0, -Math.PI / 2, 0]} sh={false} rc={false} />
      {artifact === 'vase' && <>
        <M g={cyl16} m={m.gold} p={[0, 1.14, 0]} s={[0.22, 0.35, 0.22]} />
        <M g={cyl16} m={m.gold} p={[0, 1.36, 0]} s={[0.09, 0.12, 0.09]} />
        <M g={sph} m={m.gold} p={[0, 1.43, 0]} s={[0.06, 0.03, 0.06]} />
      </>}
      {artifact === 'scroll' && <>
        <M g={box} m={m.woodD} p={[-0.15, 1.0, 0]} s={[0.06, 0.08, 0.14]} />
        <M g={box} m={m.woodD} p={[0.15, 1.0, 0]} s={[0.06, 0.08, 0.14]} />
        <M g={cyl16} m={m.cream} p={[0, 1.09, 0]} s={[0.09, 0.5, 0.09]} r={[0, 0, Math.PI / 2]} />
        <M g={box} m={m.cream} p={[0, 0.97, 0.12]} s={[0.3, 0.01, 0.18]} r={[0.15, 0, 0]} sh={false} rc={false} />
      </>}
    </group>
  );
};

export const Statue: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={box} m={m.marble} p={[0, 0.45, 0]} s={[1.0, 0.9, 1.0]} />
      <M g={box} m={m.marble} p={[0, 0.94, 0]} s={[1.1, 0.08, 1.1]} />
      <M g={cyl16} m={m.marble} p={[0, 1.3, 0]} s={[0.32, 0.65, 0.32]} />
      <M g={box} m={m.marble} p={[0, 1.85, 0]} s={[0.5, 0.55, 0.3]} />
      <Tb a={[-0.24, 2.05, 0]} b={[-0.34, 1.65, 0.08]} m={m.marble} r={0.035} />
      <Tb a={[0.24, 2.05, 0]} b={[0.34, 1.65, 0.08]} m={m.marble} r={0.035} />
      <M g={sph} m={m.marble} p={[0, 2.24, 0]} s={[0.11, 0.13, 0.11]} />
      <M g={box} m={m.gold} p={[0, 2.30, 0.10]} s={[0.24, 0.03, 0.03]} sh={false} rc={false} />
    </group>
  );
};

export const RopeBarrier: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {[-1.2, 0, 1.2].map(x => (
      <React.Fragment key={x}>
        <M g={cyl16} m={m.iron} p={[x, 0.02, 0]} s={[0.16, 0.04, 0.16]} />
        <M g={cyl16} m={m.brass} p={[x, 0.47, 0]} s={[0.05, 0.9, 0.05]} />
        <M g={sph} m={m.gold} p={[x, 0.95, 0]} s={[0.05, 0.05, 0.05]} />
      </React.Fragment>
    ))}
    <Tb a={[-1.2, 0.9, 0]} b={[0, 0.78, 0]} m={m.velvet} r={0.02} />
    <Tb a={[0, 0.78, 0]} b={[1.2, 0.9, 0]} m={m.velvet} r={0.02} />
  </group>
);

export const Bench: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M g={box} m={m.wood} p={[0, 0.45, 0]} s={[1.8, 0.08, 0.5]} />
    <M g={box} m={m.velvet} p={[0, 0.52, 0]} s={[1.7, 0.06, 0.45]} sh={false} rc={false} />
    {[-0.8, 0.8].flatMap(x => [-0.2, 0.2].map(z => (
      <M key={`${x},${z}`} g={box} m={m.woodD} p={[x, 0.225, z]} s={[0.08, 0.45, 0.08]} />
    )))}
    <M g={box} m={m.woodD} p={[0, 0.75, -0.22]} s={[1.8, 0.5, 0.06]} />
    <M g={box} m={m.woodD} p={[-0.8, 0.5, -0.22]} s={[0.06, 0.55, 0.06]} />
    <M g={box} m={m.woodD} p={[0.8, 0.5, -0.22]} s={[0.06, 0.55, 0.06]} />
  </group>
);
