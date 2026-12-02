import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './library';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const Bookshelf: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => {
  const Y0 = [0.1, 0.875, 1.725, 2.575];
  const books = [0, 1, 2, 3].flatMap(l => [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
    const x = -1.02 + i * 0.26;
    const h = 0.28 + ((i * 7 + l * 3) % 4) * 0.03;
    const mat = [m.bookRed, m.bookGreen, m.bookBlue, m.bookGold, m.bookBrown][(i + l) % 5];
    return <M key={'b' + l + '-' + i} m={mat} p={[x, Y0[l] + h / 2, 0]} s={[0.09, h, 0.22]} />;
  }));
  return (
    <group position={p} rotation={[0, ry ?? 0, 0]}>
      <M m={m.woodD} p={[0, 3.35, 0]} s={[2.4, 0.1, 0.35]} />
      <M m={m.woodD} p={[0, 0.05, 0]} s={[2.4, 0.1, 0.35]} />
      <M m={m.woodD} p={[-1.17, 1.7, 0]} s={[0.06, 3.4, 0.35]} />
      <M m={m.woodD} p={[1.17, 1.7, 0]} s={[0.06, 3.4, 0.35]} />
      <M m={m.wood} p={[0, 1.7, -0.16]} s={[2.4, 3.4, 0.03]} />
      <M m={m.wood} p={[0, 0.85, 0]} s={[2.28, 0.05, 0.32]} />
      <M m={m.wood} p={[0, 1.7, 0]} s={[2.28, 0.05, 0.32]} />
      <M m={m.wood} p={[0, 2.55, 0]} s={[2.28, 0.05, 0.32]} />
      {books}
    </group>
  );
};

export const ReadingTable: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.wood} p={[0, 0.78, 0]} s={[2.0, 0.08, 0.9]} />
    <M m={m.woodD} p={[-0.9, 0.37, -0.38]} s={[0.09, 0.74, 0.09]} />
    <M m={m.woodD} p={[0.9, 0.37, -0.38]} s={[0.09, 0.74, 0.09]} />
    <M m={m.woodD} p={[-0.9, 0.37, 0.38]} s={[0.09, 0.74, 0.09]} />
    <M m={m.woodD} p={[0.9, 0.37, 0.38]} s={[0.09, 0.74, 0.09]} />
    <M m={m.brass} p={[-0.7, 0.84, -0.25]} s={[0.1, 0.04, 0.1]} g={cyl16} />
    <Tb a={[-0.7, 0.86, -0.25]} b={[-0.7, 1.08, -0.25]} r={0.012} m={m.brass} />
    <M m={m.brass} p={[-0.7, 1.1, -0.25]} s={[0.24, 0.08, 0.24]} g={cyl16} />
    <M m={m.lamp} p={[-0.7, 1.04, -0.25]} s={[0.05, 0.05, 0.05]} g={sph} sh={false} rc={false} />
    <M m={m.bookRed} p={[0, 0.83, 0.15]} s={[0.8, 0.03, 0.34]} />
    <M m={m.page} p={[-0.19, 0.86, 0.15]} s={[0.36, 0.28, 1]} r={[-PI / 2 + 0.18, 0, 0.12]} g={plane} />
    <M m={m.page} p={[0.19, 0.86, 0.15]} s={[0.36, 0.28, 1]} r={[-PI / 2 - 0.18, 0, -0.12]} g={plane} />
    <M m={m.bookGreen} p={[0.65, 0.84, -0.2]} s={[0.4, 0.06, 0.3]} />
    <M m={m.bookBlue} p={[0.63, 0.9, -0.2]} s={[0.36, 0.06, 0.28]} r={[0, 0.15, 0]} />
    <M m={m.dark} p={[0.65, 0.87, 0.25]} s={[0.08, 0.1, 0.08]} g={cyl16} />
  </group>
);

export const Ladder: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => {
  const rungs = [0.4, 0.77, 1.14, 1.51, 1.88, 2.25, 2.62, 2.99].map(y => {
    const z = 0.35 - (y / 3.2) * 0.35;
    return <Tb key={'r' + y} a={[-0.18, y, z]} b={[0.18, y, z]} r={0.015} m={m.wood} />;
  });
  return (
    <group position={p} rotation={[0, ry ?? 0, 0]}>
      <Tb a={[-0.18, 0, 0.35]} b={[-0.18, 3.2, 0]} r={0.03} m={m.woodD} />
      <Tb a={[0.18, 0, 0.35]} b={[0.18, 3.2, 0]} r={0.03} m={m.woodD} />
      {rungs}
      <M m={m.brass} p={[-0.18, 3.25, 0.02]} s={[0.05, 0.1, 0.05]} />
      <M m={m.brass} p={[0.18, 3.25, 0.02]} s={[0.05, 0.1, 0.05]} />
    </group>
  );
};

export const Globe: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.woodD} p={[0, 0.02, 0]} s={[0.3, 0.04, 0.3]} g={cyl16} />
    <Tb a={[0, 0.04, 0]} b={[0, 0.78, 0]} r={0.02} m={m.brass} />
    <Tb a={[-0.08, 0.78, 0]} b={[0.08, 1.32, 0]} r={0.012} m={m.brass} />
    <M m={m.bookBlue} p={[0, 1.05, 0]} s={[0.28, 0.28, 0.28]} g={sph} />
    <M m={m.gold} p={[0, 1.05, 0]} s={[0.58, 0.02, 0.58]} g={cyl16} />
  </group>
);
