import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './market';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const Stall: React.FC<{m: Mats; p: V3; ry?: number; main?: boolean}> = ({m, p, ry = 0, main = false}) => {
  const FM = [m.apple, m.orange, m.lemon, m.grape, m.melon];
  const FR: [number, number, number][] = [[-0.9,-0.25,0],[-0.45,-0.25,1],[0,-0.25,2],[0.45,-0.25,3],[0.9,-0.25,4],[-0.9,0.25,1],[-0.45,0.25,2],[0,0.25,3],[0.45,0.25,4],[0.9,0.25,0],[-0.45,0,0],[0.45,0,1]];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M m={m.wood} p={[0, 0.45, 0]} s={[2.6, 0.9, 1.0]} />
      {[[-1.25, -0.4, 2.7], [1.25, -0.4, 2.7], [-1.25, 0.4, 1.85], [1.25, 0.4, 1.85]].map(([x, z, h], k) => <M key={k} m={m.woodD} p={[x, h / 2, z]} s={[0.08, h, 0.08]} />)}
      <M g={plane} m={m.awning} p={[0, 2.3, 0.05]} s={[3.0, 1.6, 1]} r={[-0.7, 0, 0]} />
      <M g={plane} m={m.valance} p={[0, 1.56, 0.57]} s={[3.0, 0.26, 1]} />
      <M m={m.woodD} p={[0, 1.28, 0.55]} s={[1.0, 0.38, 0.02]} />
      <M m={m.cream} p={[0, 1.28, 0.57]} s={[0.9, 0.3, 0.04]} />
      {FR.slice(0, main ? 12 : 6).map(([x, z, i], k) => <M key={k} g={sph} m={FM[i]} p={[x, 1.0, z]} s={[0.1, 0.1, 0.1]} />)}
      {main && [[-0.3, 0, 2], [0.2, 0.1, 0], [0, -0.15, 4]].map(([x, z, i], k) => <M key={'t' + k} g={sph} m={FM[i]} p={[x, 1.14, z]} s={[0.1, 0.1, 0.1]} />)}
    </group>
  );
};

export const Crate: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const FM = [m.apple, m.orange, m.lemon, m.melon];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M m={m.crate} p={[0, 0.04, 0]} s={[0.6, 0.08, 0.6]} />
      {[[-0.275, 0.275], [0.275, -0.275]].flatMap(([z1, z2], k) => [
        <M key={'fb' + k} m={m.crate} p={[0, 0.19, z1]} s={[0.6, 0.22, 0.05]} />,
        <M key={'lr' + k} m={m.crate} p={[z2, 0.19, 0]} s={[0.05, 0.22, 0.6]} />,
      ])}
      {[[-0.12, -0.12, 0], [0.12, -0.12, 1], [-0.12, 0.12, 2], [0.12, 0.12, 3]].map(([x, z, i], k) => <M key={k} g={sph} m={FM[i]} p={[x, 0.24, z]} s={[0.09, 0.09, 0.09]} />)}
    </group>
  );
};

export const Well: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.stone} p={[0, 0.35, 0]} s={[0.9, 0.7, 0.9]} />
    <M g={cyl} m={m.stoneD} p={[0, 0.74, 0]} s={[1.0, 0.08, 1.0]} />
    <M g={circ} m={m.water} p={[0, 0.79, 0]} s={[0.8, 0.8, 1]} r={[-PI / 2, 0, 0]} sh={false} />
    {[-0.85, 0.85].map((x, k) => <M key={k} m={m.woodD} p={[x, 1.1, 0]} s={[0.08, 0.8, 0.08]} />)}
    <M m={m.woodD} p={[-0.45, 1.75, 0]} s={[1.15, 0.06, 1.1]} r={[0, 0, 0.5]} />
    <M m={m.woodD} p={[0.45, 1.75, 0]} s={[1.15, 0.06, 1.1]} r={[0, 0, -0.5]} />
    <M g={cyl} m={m.woodD} p={[0.7, 0.87, 0]} s={[0.12, 0.18, 0.12]} />
  </group>
);

export const Cart: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const FM = [m.apple, m.orange, m.melon];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M m={m.wood} p={[0, 0.55, 0]} s={[1.4, 0.1, 0.8]} />
      <M m={m.woodD} p={[0, 0.68, 0.375]} s={[1.4, 0.18, 0.05]} />
      <M m={m.woodD} p={[0, 0.68, -0.375]} s={[1.4, 0.18, 0.05]} />
      <M m={m.woodD} p={[0.675, 0.68, 0]} s={[0.05, 0.18, 0.8]} />
      <M m={m.woodD} p={[-0.675, 0.68, 0]} s={[0.05, 0.18, 0.8]} />
      {[[-0.4, 0, 0], [0, 0.1, 1], [0.4, -0.1, 2]].map(([x, z, i], k) => <M key={k} g={sph} m={FM[i]} p={[x, 0.72, z]} s={[0.09, 0.09, 0.09]} />)}
      {[0.45, -0.45].map((z, k) => <M key={k} g={cyl} m={m.woodD} p={[0, 0.28, z]} s={[0.28, 0.06, 0.28]} r={[PI / 2, 0, 0]} />)}
      {[0.42, -0.42].map((z, k) => <M key={k} m={m.iron} p={[0, 0.4, z]} s={[0.06, 0.3, 0.06]} />)}
      {[0.3, -0.3].map((z, k) => <M key={k} m={m.woodD} p={[0.6, 0.25, z]} s={[0.06, 0.5, 0.06]} />)}
      {[-0.3, 0.3].map(z => <Tb key={z} a={[0.7, 0.6, z]} b={[1.15, 0.85, z]} m={m.iron} />)}
    </group>
  );
};

export const Sack: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={sph} m={m.burlap} p={[0, 0.24, 0]} s={[0.32, 0.24, 0.32]} />
    <M g={sph} m={m.burlap} p={[0, 0.46, 0]} s={[0.12, 0.1, 0.12]} />
  </group>
);
