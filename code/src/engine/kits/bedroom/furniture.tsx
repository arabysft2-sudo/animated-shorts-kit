import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../core/clock';
import type {Mats} from './bedroom';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);
const cone = new THREE.CylinderGeometry(0.3, 1, 1, 18, 1, true);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

export const Bed: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0, 0.75, -1.02]} s={[1.6, 1.5, 0.08]} />
    <M m={m.woodD} p={[0, 0.35, 1.02]} s={[1.6, 0.7, 0.08]} />
    {[[-0.76], [0.76]].map(([x]) => <M key={x} m={m.woodD} p={[x, 0.25, 0]} s={[0.08, 0.5, 2.1]} />)}
    {[[-0.72, -0.95], [0.72, -0.95], [-0.72, 0.95], [0.72, 0.95]].map(([x, z]) => <M key={x + z} m={m.woodD} p={[x, 0.1, z]} s={[0.1, 0.2, 0.1]} />)}
    <M g={box} m={m.sheet} p={[0, 0.55, 0]} s={[1.5, 0.22, 2.0]} />
    <M g={box} m={m.cream} p={[0, 0.72, -0.8]} s={[1.2, 0.14, 0.45]} />
    <M g={box} m={m.blanket} p={[0, 0.66, 0.35]} s={[1.52, 0.08, 1.25]} />
    <M g={box} m={m.red} p={[0, 0.71, 0.35]} s={[1.52, 0.02, 0.18]} />
  </group>
);

export const Nightstand: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.wood} p={[0, 0.275, 0]} s={[0.55, 0.55, 0.45]} />
    <M m={m.woodD} p={[0, 0.57, 0]} s={[0.6, 0.04, 0.5]} />
    <M m={m.woodD} p={[0, 0.38, 0.23]} s={[0.45, 0.18, 0.02]} />
    <M g={cyl16} m={m.brass} p={[0, 0.38, 0.25]} s={[0.05, 0.05, 0.03]} />
    <M g={cyl16} m={m.brass} p={[-0.15, 0.61, 0]} s={[0.09, 0.04, 0.09]} />
    <M m={m.iron} p={[-0.15, 0.73, 0]} s={[0.016, 0.18, 0.016]} />
    <M g={cone} m={m.shade} p={[-0.15, 0.88, 0]} s={[0.34, 0.18, 0.34]} />
    <M g={sph} m={m.lamp} p={[-0.15, 0.82, 0]} s={[0.05, 0.05, 0.05]} />
    <M m={m.iron} p={[0.15, 0.66, -0.05]} s={[0.16, 0.12, 0.06]} />
    <M g={circ} m={m.clock} p={[0.15, 0.66, -0.015]} s={[0.09, 0.09, 1]} sh={false} rc={false} />
    <M g={sph} m={m.brass} p={[0.1, 0.74, -0.05]} s={[0.03, 0.03, 0.03]} />
    <M g={sph} m={m.brass} p={[0.2, 0.74, -0.05]} s={[0.03, 0.03, 0.03]} />
    <M m={m.bookB} p={[0.12, 0.61, 0.12]} s={[0.22, 0.04, 0.16]} r={[0, 0.3, 0]} />
  </group>
);

export const Sofa: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.sofa} p={[0, 0.3, 0]} s={[2.2, 0.35, 0.95]} />
    <M m={m.sofa} p={[0, 0.75, -0.42]} s={[2.2, 0.7, 0.18]} />
    {[[-1.02], [1.02]].map(([x]) => <M key={x} m={m.sofa} p={[x, 0.55, 0]} s={[0.16, 0.5, 0.95]} />)}
    {[[-0.5], [0.5]].map(([x]) => <M key={x} m={m.cushion} p={[x, 0.52, 0.05]} s={[0.95, 0.14, 0.75]} />)}
    {[[-0.5], [0.5]].map(([x]) => <M key={x} m={m.cushion} p={[x, 0.85, -0.28]} s={[0.95, 0.5, 0.14]} r={[-0.12, 0, 0]} />)}
    {[[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]].map(([x, z]) => <M key={x + z} m={m.woodD} p={[x, 0.05, z]} s={[0.08, 0.1, 0.08]} />)}
    <M m={m.red} p={[-1.02, 0.85, 0.1]} s={[0.2, 0.06, 0.6]} />
  </group>
);

export const CoffeeTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.wood} p={[0, 0.42, 0]} s={[1.1, 0.06, 0.6]} />
    <M m={m.woodD} p={[0, 0.12, 0]} s={[1.0, 0.04, 0.5]} />
    {[[-0.48, -0.23], [0.48, -0.23], [-0.48, 0.23], [0.48, 0.23]].map(([x, z]) => <M key={x + z} m={m.woodD} p={[x, 0.2, z]} s={[0.07, 0.4, 0.07]} />)}
    <M m={m.bookR} p={[-0.25, 0.47, 0]} s={[0.3, 0.05, 0.22]} />
    <M g={cyl16} m={m.cream} p={[0.3, 0.5, 0.05]} s={[0.07, 0.12, 0.07]} />
  </group>
);

export const Bookshelf: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const bk: [number, number, number][] = [[-0.5, 0.57, 0.28], [-0.38, 0.57, 0.3], [-0.26, 0.57, 0.26], [0.3, 0.57, 0.29], [-0.5, 1.07, 0.27], [-0.38, 1.07, 0.31], [0.05, 1.07, 0.28], [0.2, 1.07, 0.26], [-0.45, 1.57, 0.28], [-0.3, 1.57, 0.3]];
  return (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0, 1.0, -0.15]} s={[1.4, 2.0, 0.04]} />
    {[[-0.67], [0.67]].map(([x]) => <M key={x} m={m.wood} p={[x, 1.0, 0]} s={[0.06, 2.0, 0.35]} />)}
    <M m={m.wood} p={[0, 1.97, 0]} s={[1.4, 0.06, 0.35]} />
    <M m={m.wood} p={[0, 0.03, 0]} s={[1.4, 0.06, 0.35]} />
    {[0.55, 1.05, 1.55].map((y) => <M key={y} m={m.wood} p={[0, y, 0]} s={[1.28, 0.04, 0.32]} />)}
    {bk.map(([x, y, h], i) => <M key={i} m={[m.bookR, m.bookB, m.bookG, m.bookO][i % 4]} p={[x, y + h / 2, 0]} s={[0.09, h, 0.22]} r={i === 9 ? [0, 0, 0.12] : undefined} />)}
    <M m={m.iron} p={[0.45, 1.65, 0]} s={[0.28, 0.16, 0.16]} />
  </group>
  );
};

export const TvStand: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <M m={m.woodD} p={[0, 0.3, 0]} s={[1.4, 0.6, 0.45]} />
    <M m={m.wood} p={[0, 0.62, 0]} s={[1.5, 0.05, 0.5]} />
    {[[-0.33], [0.33]].map(([x]) => <M key={x} m={m.wood} p={[x, 0.3, 0.23]} s={[0.6, 0.45, 0.02]} />)}
    {[[-0.08], [0.08]].map(([x]) => <M key={x} g={cyl16} m={m.brass} p={[x, 0.3, 0.25]} s={[0.04, 0.04, 0.03]} />)}
    {[[-0.65, -0.18], [0.65, -0.18], [-0.65, 0.18], [0.65, 0.18]].map(([x, z]) => <M key={x + z} m={m.woodD} p={[x, 0.05, z]} s={[0.08, 0.1, 0.08]} />)}
    <M m={m.iron} p={[0, 1.02, 0]} s={[1.2, 0.75, 0.08]} />
    <M g={plane} m={m.screen} p={[0, 1.02, 0.045]} s={[1.05, 0.6, 1]} sh={false} rc={false} />
  </group>
);

export const SideTable: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M m={m.wood} p={[0, 0.58, 0]} s={[0.5, 0.05, 0.5]} />
    <M m={m.woodD} p={[0, 0.15, 0]} s={[0.42, 0.04, 0.42]} />
    {[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].map(([x, z], i) => <M key={i} m={m.woodD} p={[x, 0.29, z]} s={[0.06, 0.58, 0.06]} />)}
    <M m={m.phone} p={[0, 0.62, 0.05]} s={[0.16, 0.015, 0.3]} r={[0, 0.4, 0]} />
    <M g={plane} m={m.screen} p={[0, 0.63, 0.05]} s={[0.13, 0.25, 1]} r={[-Math.PI / 2, 0, 0.4]} sh={false} rc={false} />
    <M g={cyl16} m={m.cream} p={[-0.15, 0.65, -0.12]} s={[0.06, 0.1, 0.06]} />
  </group>
);
