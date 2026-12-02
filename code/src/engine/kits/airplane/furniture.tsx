import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './airplane';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;

const Window: React.FC<{m: Mats}> = ({m}) => (
  <group>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[0.7, 0.8, 1]} />
    <M m={m.woodD} p={[0, 0.4, 0.02]} s={[0.8, 0.08, 0.04]} />
    <M m={m.woodD} p={[0, -0.4, 0.02]} s={[0.8, 0.08, 0.04]} />
    <M m={m.woodD} p={[-0.36, 0, 0.02]} s={[0.08, 0.8, 0.04]} />
    <M m={m.woodD} p={[0.36, 0, 0.02]} s={[0.08, 0.8, 0.04]} />
    <M m={m.cream} p={[0, 0.28, 0.03]} s={[0.7, 0.24, 0.02]} />
  </group>
);

const SeatRow: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const xs = [-2.05, -1.55, -1.05, 1.05, 1.55, 2.05];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {xs.map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <M m={m.seatBlue} p={[0, 0.45, 0]} s={[0.45, 0.08, 0.45]} />
          <M m={m.seatBlue} p={[0, 0.78, 0.22]} s={[0.45, 0.62, 0.08]} />
          <M m={Math.abs(x) === 1.05 ? m.seatRed : m.seatBlue} p={[0, 1.12, 0.22]} s={[0.3, 0.1, 0.06]} />
          <M m={m.seatBlue} p={[-0.16, 0.205, 0]} s={[0.05, 0.41, 0.05]} />
          <M m={m.seatBlue} p={[0.16, 0.205, 0]} s={[0.05, 0.41, 0.05]} />
          {Math.abs(x) === 1.05 && (
            <>
              <M m={m.woodD} p={[x < 0 ? 0.26 : -0.26, 0.62, 0]} s={[0.06, 0.05, 0.4]} />
              <M m={m.woodD} p={[x < 0 ? 0.26 : -0.26, 0.5, 0]} s={[0.05, 0.2, 0.05]} />
            </>
          )}
        </group>
      ))}
    </group>
  );
};

const OverheadBin: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry ?? 0, 0]}>
    <M m={m.cream} p={[0, 0.155, 0]} s={[0.5, 0.04, 2.0]} />
    <M m={m.cream} p={[0, -0.155, 0]} s={[0.5, 0.04, 2.0]} />
    <M m={m.cream} p={[0.23, 0, 0]} s={[0.04, 0.31, 2.0]} />
    <M m={m.woodD} p={[0.23, 0, 0]} s={[0.04, 0.31, 2.0]} />
    <M m={m.brass} p={[0.26, 0, 0]} s={[0.02, 0.03, 1.6]} />
    <M m={m.cream} p={[0, 0, -0.98]} s={[0.46, 0.31, 0.04]} />
    <M m={m.cream} p={[0, 0, 0.98]} s={[0.46, 0.31, 0.04]} />
  </group>
);

const DrinksCart: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.iron} p={[-0.15, 0.05, -0.25]} s={[0.05, 0.03, 0.05]} />
    <M g={cyl} m={m.iron} p={[0.15, 0.05, -0.25]} s={[0.05, 0.03, 0.05]} />
    <M g={cyl} m={m.iron} p={[-0.15, 0.05, 0.25]} s={[0.05, 0.03, 0.05]} />
    <M g={cyl} m={m.iron} p={[0.15, 0.05, 0.25]} s={[0.05, 0.03, 0.05]} />
    <M m={m.woodD} p={[0, 0.12, 0]} s={[0.36, 0.04, 0.66]} />
    <M m={m.cartRed} p={[-0.18, 0.55, 0]} s={[0.04, 0.7, 0.66]} />
    <M m={m.cartRed} p={[0.18, 0.55, 0]} s={[0.04, 0.7, 0.66]} />
    <M m={m.cartRed} p={[0, 0.55, -0.31]} s={[0.32, 0.7, 0.04]} />
    <M m={m.cartRed} p={[0, 0.55, 0.31]} s={[0.32, 0.7, 0.04]} />
    <M m={m.cartRed} p={[0, 0.22, 0]} s={[0.36, 0.04, 0.66]} />
    <M m={m.white} p={[0, 0.92, 0]} s={[0.4, 0.04, 0.7]} />
    <M g={cyl} m={m.white} p={[-0.1, 1.0, 0.15]} s={[0.045, 0.12, 0.045]} />
    <M g={cyl} m={m.white} p={[0.05, 1.0, -0.05]} s={[0.045, 0.12, 0.045]} />
    <M g={cyl} m={m.white} p={[0.12, 1.0, 0.2]} s={[0.045, 0.12, 0.045]} />
    <M g={cyl} m={m.bottleGreen} p={[-0.08, 1.02, -0.2]} s={[0.04, 0.2, 0.04]} />
    <M g={cyl} m={m.bottleOchre} p={[0.1, 1.0, 0]} s={[0.04, 0.16, 0.04]} />
    <M g={cyl} m={m.bottleBlue} p={[0, 1.03, 0.22]} s={[0.035, 0.22, 0.035]} />
    <Tb a={[-0.2, 0.85, 0.36]} b={[0.2, 0.85, 0.36]} r={0.015} m={m.iron} />
  </group>
);

export {Window, SeatRow, OverheadBin, DrinksCart};