import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './garage';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

const WHEELS: [number, number][] = [[-0.85, 1.2], [0.85, 1.2], [-0.85, -1.2], [0.85, -1.2]];

export const ParkedCar: React.FC<{m: Mats; p: V3; hero?: boolean; color?: THREE.Material}> = ({m, p, hero, color}) => {
  const body = hero ? m.heroRed : (color ?? m.carGrey);
  return (
    <group position={p}>
      <M g={box} m={body} p={[0, 0.55, 0]} s={[1.8, 0.55, 3.8]} />
      <M g={box} m={body} p={[0, 1.05, -0.2]} s={[1.6, 0.5, 2.0]} />
      <M g={box} m={m.glass} p={[0, 1.05, 0.82]} s={[1.5, 0.5, 0.04]} r={[-0.3, 0, 0]} />
      <M g={box} m={m.glass} p={[0, 1.05, -1.22]} s={[1.5, 0.5, 0.04]} r={[0.3, 0, 0]} />
      <M g={box} m={m.glass} p={[-0.81, 1.05, -0.2]} s={[0.04, 0.4, 1.8]} />
      <M g={box} m={m.glass} p={[0.81, 1.05, -0.2]} s={[0.04, 0.4, 1.8]} />
      {WHEELS.map(([x, z]) => (
        <M key={x + ':' + z} g={cyl} m={m.tyre} p={[x, 0.32, z]} s={[0.32, 0.25, 0.32]} r={[0, 0, PI / 2]} />
      ))}
      {WHEELS.map(([x, z]) => (
        <M key={x + ':' + z + 'h'} g={cyl} m={m.steel} p={[x > 0 ? x + 0.13 : x - 0.13, 0.32, z]} s={[0.14, 0.02, 0.14]} r={[0, 0, PI / 2]} />
      ))}
      <M g={box} m={m.lamp} p={[-0.6, 0.62, 1.92]} s={[0.3, 0.15, 0.05]} />
      <M g={box} m={m.lamp} p={[0.6, 0.62, 1.92]} s={[0.3, 0.15, 0.05]} />
      <M g={box} m={m.iron} p={[0, 0.35, 1.93]} s={[1.8, 0.15, 0.1]} />
      <M g={box} m={m.iron} p={[0, 0.35, -1.93]} s={[1.8, 0.15, 0.1]} />
      <M g={box} m={body} p={[-0.95, 1.0, 0.7]} s={[0.15, 0.1, 0.08]} />
      <M g={box} m={body} p={[0.95, 1.0, 0.7]} s={[0.15, 0.1, 0.08]} />
      {hero && (
        <>
          <Tb a={[0, 1.3, -0.9]} b={[0, 1.6, -0.9]} r={0.01} m={m.iron} />
          <M g={box} m={m.white} p={[0, 0.35, 1.99]} s={[0.5, 0.15, 0.03]} />
          <M g={box} m={m.steel} p={[0, 0.55, 1.92]} s={[0.8, 0.12, 0.04]} />
        </>
      )}
    </group>
  );
};

export const TicketMachine: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.iron} p={[0, 0.1, 0]} s={[0.8, 0.2, 0.6]} />
    <M g={box} m={m.steel} p={[0, 0.85, 0]} s={[0.7, 1.5, 0.5]} />
    <M g={box} m={m.lamp} p={[0, 1.3, 0.26]} s={[0.4, 0.3, 0.03]} />
    <M g={box} m={m.iron} p={[0, 0.95, 0.26]} s={[0.3, 0.06, 0.03]} />
    <M g={box} m={m.iron} p={[0.2, 1.05, 0.26]} s={[0.06, 0.12, 0.03]} />
    <M g={box} m={m.cream} p={[0, 1.67, 0]} s={[0.6, 0.15, 0.4]} />
  </group>
);

export const Pillar: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.conc} p={[0, 1.5, 0]} s={[0.5, 3, 0.5]} />
    <M g={box} m={m.yellow} p={[0, 0.15, 0]} s={[0.54, 0.3, 0.54]} />
    <M g={box} m={m.conc} p={[0, 2.925, 0]} s={[0.6, 0.15, 0.6]} />
  </group>
);
