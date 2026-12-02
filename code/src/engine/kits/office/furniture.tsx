import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './office';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

export const Chair: React.FC<{m: Mats; p: V3; ry?: number; mat?: THREE.Material}> = ({m, p, ry = 0, mat = m.chairGrey}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={mat} p={[0, 0.45, 0]} s={[0.45, 0.05, 0.45]} />
    {[[-0.18,-0.18],[0.18,-0.18],[-0.18,0.18],[0.18,0.18]].map(([x,z]) => <M key={`${x},${z}`} m={m.iron} p={[x,0.225,z]} s={[0.05,0.45,0.05]} />)}
    <M m={mat} p={[0, 0.72, 0.24]} s={[0.45, 0.5, 0.05]} />
  </group>
);

export const Desk: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.wood} p={[0,0.78,0]} s={[1.6,0.08,0.9]} />
    {[[-0.74,-0.41],[0.74,-0.41],[-0.74,0.41],[0.74,0.41]].map(([x,z]) => <M key={`${x},${z}`} m={m.woodD} p={[x,0.39,z]} s={[0.08,0.78,0.08]} />)}
    <M m={m.woodD} p={[0.55,0.55,0]} s={[0.4,0.45,0.8]} />
    <M m={m.brass} p={[0.55,0.45,0.41]} s={[0.2,0.03,0.02]} />
    <M m={m.brass} p={[0.55,0.68,0.41]} s={[0.2,0.03,0.02]} />
    <M m={m.iron} p={[-0.45,0.87,-0.28]} s={[0.06,0.14,0.06]} />
    <M g={box} m={m.screen} p={[-0.45,1.06,-0.28]} s={[0.5,0.32,0.04]} />
    <M m={m.iron} p={[-0.45,0.83,0.05]} s={[0.45,0.02,0.18]} />
    <M m={m.iron} p={[0.45,0.85,-0.25]} s={[0.2,0.06,0.15]} />
    <M m={m.brass} p={[0.45,0.89,-0.25]} s={[0.16,0.03,0.06]} />
    <M m={m.paper} p={[0.15,0.83,0.1]} s={[0.3,0.01,0.22]} r={[0.05,0.15,0]} />
    <M g={cyl16} m={m.woodD} p={[0.65,0.9,0.1]} s={[0.07,0.14,0.07]} />
    <Chair m={m} p={[0,0,0.85]} />
  </group>
);

export const ConferenceTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.wood} p={[0,0.78,0]} s={[3.0,0.08,1.4]} />
    <M m={m.woodD} p={[-1.1,0.39,0]} s={[0.12,0.78,1.0]} />
    <M m={m.woodD} p={[1.1,0.39,0]} s={[0.12,0.78,1.0]} />
    <M m={m.cream} p={[0,0.83,0]} s={[2.4,0.01,0.5]} sh={false} />
    {[[-0.8,0],[0.8,-0.1]].map(([x,z]) => <M key={`${x},${z}`} m={m.paper} p={[x,0.84,z]} s={[0.3,0.01,0.22]} />)}
    <M m={m.iron} p={[0,0.85,-0.3]} s={[0.25,0.05,0.18]} />
    {[[-1,1.05],[0,1.05],[1,1.05],[-1,-1.05],[0,-1.05],[1,-1.05]].map(([x,z]) => <Chair key={`${x},${z}`} m={m} p={[x,0,z]} ry={z>0?Math.PI:0} mat={m.chairBlue} />)}
  </group>
);

export const BossDesk: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.wood} p={[0,0.8,0]} s={[2.2,0.1,1.1]} />
    <M m={m.woodD} p={[-0.95,0.4,0]} s={[0.3,0.8,1.0]} />
    <M m={m.woodD} p={[0.95,0.4,0]} s={[0.3,0.8,1.0]} />
    <M m={m.woodD} p={[0,0.45,-0.5]} s={[1.6,0.7,0.05]} />
    <M m={m.brass} p={[0,0.87,0.45]} s={[0.4,0.05,0.12]} />
    <Tb a={[-0.7,0.85,-0.3]} b={[-0.7,1.05,-0.3]} m={m.brass} />
    <M g={sph} m={m.lamp} p={[-0.7,1.08,-0.3]} s={[0.12,0.07,0.12]} sh={false} />
    <M g={cyl16} m={m.brass} p={[-0.7,0.86,-0.3]} s={[0.1,0.02,0.1]} />
    <M m={m.paper} p={[0.3,0.86,0.1]} s={[0.3,0.01,0.22]} r={[0.05,0.1,0]} />
    <M m={m.paper} p={[0.33,0.87,0.12]} s={[0.3,0.01,0.22]} r={[0.05,0.1,0]} />
    <M m={m.red} p={[0.75,0.88,-0.3]} s={[0.3,0.05,0.22]} />
    <M m={m.iron} p={[-0.35,0.87,0.3]} s={[0.22,0.06,0.16]} />
    <M m={m.leather} p={[0,0.45,0.95]} s={[0.55,0.08,0.5]} />
    <M m={m.leather} p={[0,0.85,1.18]} s={[0.55,0.7,0.08]} />
    <M m={m.leather} p={[-0.3,0.62,0.95]} s={[0.06,0.06,0.45]} />
    <M m={m.leather} p={[0.3,0.62,0.95]} s={[0.06,0.06,0.45]} />
    <M g={cyl16} m={m.iron} p={[0,0.22,0.95]} s={[0.08,0.44,0.08]} />
    <M m={m.iron} p={[0,0.03,0.95]} s={[0.5,0.05,0.5]} />
  </group>
);

export const Bookshelf: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0,1.0,-0.13]} s={[1.2,2.0,0.04]} />
    <M m={m.woodD} p={[0,1.98,0]} s={[1.2,0.06,0.3]} />
    <M m={m.woodD} p={[0,0.03,0]} s={[1.2,0.06,0.3]} />
    <M m={m.woodD} p={[-0.57,1.0,0]} s={[0.06,2.0,0.3]} />
    <M m={m.woodD} p={[0.57,1.0,0]} s={[0.06,2.0,0.3]} />
    {[0.55,1.05,1.55].map((y) => <M key={String(y)} m={m.wood} p={[0,y,0]} s={[1.08,0.04,0.26]} />)}
    {([[-0.45,0.695,'red'],[-0.33,0.695,'cream'],[-0.21,0.695,'chairBlue'],[-0.09,0.695,'wood'],[-0.4,1.195,'cream'],[-0.28,1.195,'red'],[-0.16,1.195,'wood'],[-0.3,1.695,'chairBlue'],[-0.18,1.695,'red']] as [number,number,string][]).map(([x,y,mk]) => <M key={`${x},${y}`} g={box} m={m[mk as keyof Mats]} p={[x,y,0]} s={[0.1,0.25,0.18]} />)}
    <M g={cyl16} m={m.plantPot} p={[0.35,2.08,0]} s={[0.14,0.12,0.14]} />
    <M g={sph} m={m.plantGreen} p={[0.35,2.2,0]} s={[0.12,0.12,0.12]} />
  </group>
);

export const Plant: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl16} m={m.plantPot} p={[0,0.15,0]} s={[0.36,0.3,0.36]} />
    <M g={cyl16} m={m.iron} p={[0,0.3,0]} s={[0.32,0.03,0.32]} />
    {[[0,0.55,0.28],[-0.15,0.75,0.2],[0.15,0.8,0.18]].map(([x,y,r], i) => <M key={i} g={sph} m={m.plantGreen} p={[x,y,0]} s={[r,r,r]} />)}
    <Tb a={[0,0.3,0]} b={[0,0.55,0]} r={0.02} m={m.plantGreen} />
  </group>
);
