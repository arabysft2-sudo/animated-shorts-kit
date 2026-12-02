import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './airport';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

export const CheckInCounter: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.wood} p={[0,1.05,0]} s={[2.2,0.08,0.9]} />
    <M m={m.woodD} p={[0,0.5,0.42]} s={[2.2,1.0,0.06]} />
    <M m={m.woodD} p={[-1.07,0.5,0]} s={[0.06,1.0,0.9]} />
    <M m={m.woodD} p={[1.07,0.5,0]} s={[0.06,1.0,0.9]} />
    <Tb a={[-1.05,1.12,0.45]} b={[1.05,1.12,0.45]} r={0.02} m={m.brass} />
    <M m={m.cream} p={[0,0.72,0.46]} s={[0.4,0.25,0.02]} />
    <M m={m.iron} p={[0.5,1.28,0]} s={[0.5,0.35,0.05]} />
    <M m={m.iron} p={[0.5,1.12,0]} s={[0.08,0.06,0.08]} />
    <M m={m.brass} p={[-0.6,1.11,0.1]} s={[0.5,0.04,0.4]} />
  </group>
);

export const DepartureBoard: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.woodD} p={[0,2.2,-0.05]} s={[5.2,2.4,0.08]} />
    <M g={plane} m={m.board} p={[0,2.2,0]} s={[5.0,2.2,1]} sh={false} rc={false} />
    <M m={m.woodD} p={[0,3.42,0.02]} s={[5.2,0.08,0.06]} />
    <M m={m.woodD} p={[0,0.98,0.02]} s={[5.2,0.08,0.06]} />
    <M m={m.woodD} p={[-2.58,2.2,0.02]} s={[0.08,2.4,0.06]} />
    <M m={m.woodD} p={[2.58,2.2,0.02]} s={[0.08,2.4,0.06]} />
    <M m={m.iron} p={[-2.2,0.5,-0.05]} s={[0.15,1.0,0.15]} />
    <M m={m.iron} p={[2.2,0.5,-0.05]} s={[0.15,1.0,0.15]} />
    <M m={m.lamp} p={[0,3.5,0.05]} s={[4.8,0.08,0.08]} sh={false} />
  </group>
);

export const SeatRow: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    {[-1.8, -0.6, 0.6, 1.8].map(x => (
      <group key={x}>
        <M m={m.teal} p={[x,0.45,0]} s={[1.0,0.08,0.55]} />
        <M m={m.teal} p={[x,0.85,-0.26]} s={[1.0,0.8,0.08]} />
        <M m={m.iron} p={[x-0.4,0.205,0.15]} s={[0.06,0.41,0.06]} />
        <M m={m.iron} p={[x+0.4,0.205,0.15]} s={[0.06,0.41,0.06]} />
        <M m={m.iron} p={[x-0.45,0.45,-0.26]} s={[0.06,0.9,0.06]} />
        <M m={m.iron} p={[x+0.45,0.45,-0.26]} s={[0.06,0.9,0.06]} />
      </group>
    ))}
    <M m={m.iron} p={[-2.35,0.45,0]} s={[0.08,0.9,0.55]} />
    <M m={m.iron} p={[2.35,0.45,0]} s={[0.08,0.9,0.55]} />
  </group>
);

const BAGS: {dx: number; dz: number; ry: number; w: number; h: number}[] = [
  {dx: -0.5, dz: 0, ry: 0.2, w: 0.55, h: 0.75},
  {dx: 0.25, dz: 0.15, ry: -0.15, w: 0.45, h: 0.6},
  {dx: 0.9, dz: -0.1, ry: 0.5, w: 0.4, h: 0.5}
];

export const Luggage: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry}) => {
  const COL = [m.red, m.blue, m.brown];
  return (
    <group position={p} rotation={[0, ry ?? 0, 0]}>
      {BAGS.map((b, i) => (
        <group key={i} position={[b.dx, 0, b.dz]} rotation={[0, b.ry, 0]}>
          <M m={COL[i]} p={[0, b.h / 2, 0]} s={[b.w, b.h, 0.28]} />
          <M m={COL[i]} p={[0, b.h + 0.05, 0]} s={[0.3, 0.04, 0.04]} />
          <M m={COL[i]} p={[-0.12, b.h + 0.02, 0]} s={[0.04, 0.08, 0.04]} />
          <M m={COL[i]} p={[0.12, b.h + 0.02, 0]} s={[0.04, 0.08, 0.04]} />
        </group>
      ))}
      <M g={cyl} m={m.teal} p={[0.3, 0.18, -0.55]} s={[0.18, 0.7, 0.18]} r={[0, 0, PI / 2]} />
    </group>
  );
};
