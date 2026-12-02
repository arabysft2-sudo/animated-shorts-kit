import React, { useMemo } from 'react';
import * as THREE from 'three';
import { lookToon } from '../../look/look';
import { drawWood, drawDay, drawDial, drawClock } from '../../look/draw';
import {V, type V3} from '../../core/clock';
import { FrontSeats, Dashboard, BackSeat, Console } from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
const plane = new THREE.PlaneGeometry(1, 1);
const circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;
const toon = lookToon;

const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => {
    const t = drawWood(c, o);
    t.repeat.set(rx, ry);
    return toon({map: t});
  };
  const mats = {
    floor: toon({color: '#3a3340'}),
    panel: wd('#6b4a30', {planks: 3, seed: 2}),
    woodD: wd('#4a2e1c', {planks: 3, seed: 3}),
    leather: toon({color: '#7a3b22'}),
    leatherD: toon({color: '#5a2c18'}),
    cream: toon({color: '#f4ecd2'}),
    dash: toon({color: '#2e2a33'}),
    chrome: toon({color: '#b8bec6'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    red: toon({color: '#c8432a'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    gauge: toon({map: drawDial()}),
    clock: toon({map: drawClock()}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[0.9, 0.45, 1]} sh={false} rc={false} />
    <M g={box} m={m.woodD} p={[0, 0.225, 0.02]} s={[0.92, 0.04, 0.03]} />
    <M g={box} m={m.woodD} p={[0, -0.225, 0.02]} s={[0.92, 0.04, 0.03]} />
    <M g={box} m={m.woodD} p={[-0.46, 0, 0.02]} s={[0.04, 0.45, 0.03]} />
    <M g={box} m={m.woodD} p={[0.46, 0, 0.02]} s={[0.04, 0.45, 0.03]} />
  </group>
);

export const CarInterior: React.FC<{m: Mats}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0.01, 0]} s={[2.4, 2.2, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.cream} p={[0, 1.38, 0]} s={[2.4, 0.06, 2.2]} />
    <M g={box} m={m.iron} p={[-1.14, 0.95, -1.04]} s={[0.08, 0.9, 0.08]} />
    <M g={box} m={m.iron} p={[1.14, 0.95, -1.04]} s={[0.08, 0.9, 0.08]} />
    <M g={box} m={m.iron} p={[-1.14, 0.95, 1.04]} s={[0.08, 0.9, 0.08]} />
    <M g={box} m={m.iron} p={[1.14, 0.95, 1.04]} s={[0.08, 0.9, 0.08]} />
    <M g={box} m={m.woodD} p={[-1.16, 0.38, 0]} s={[0.08, 0.76, 2.2]} />
    <M g={box} m={m.woodD} p={[1.16, 0.38, 0]} s={[0.08, 0.76, 2.2]} />
    <M g={box} m={m.chrome} p={[-1.11, 0.62, 0.3]} s={[0.03, 0.04, 0.22]} />
    <M g={box} m={m.chrome} p={[1.11, 0.62, 0.3]} s={[0.03, 0.04, 0.22]} />
    <group position={[-1.16, 0.99, 0]}><Win m={m} rx={PI / 2} /></group>
    <group position={[1.16, 0.99, 0]}><Win m={m} rx={-PI / 2} /></group>
    <M g={plane} m={m.glass} p={[0, 1.0, 1.08]} s={[2.0, 0.7, 1]} r={[0, PI, 0]} sh={false} rc={false} />
    <M g={box} m={m.woodD} p={[0, 1.36, 1.07]} s={[2.1, 0.06, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 0.64, 1.07]} s={[2.1, 0.06, 0.04]} />
    <M g={plane} m={m.glass} p={[0, 1.0, -1.08]} s={[1.8, 0.55, 1]} r={[0, 0, 0]} sh={false} rc={false} />
    <M g={box} m={m.woodD} p={[0, 1.33, -1.07]} s={[1.9, 0.06, 0.04]} />
    <M g={box} m={m.woodD} p={[0, 0.67, -1.07]} s={[1.9, 0.06, 0.04]} />
    <M g={box} m={m.dash} p={[0, 0.32, 1.06]} s={[2.4, 0.64, 0.08]} />
    <M g={box} m={m.panel} p={[0, 0.32, -1.06]} s={[2.4, 0.64, 0.08]} />
    <M g={box} m={m.iron} p={[0, 1.18, 0.98]} s={[0.34, 0.1, 0.03]} />
    <M g={plane} m={m.chrome} p={[0, 1.18, 0.96]} s={[0.3, 0.08, 1]} r={[0, PI, 0]} sh={false} rc={false} />
    <M g={box} m={m.lamp} p={[0, 1.34, 0]} s={[0.24, 0.03, 0.12]} sh={false} />
    <FrontSeats m={m} p={[0, 0, 0.3]} />
    <Dashboard m={m} p={[0, 0, 0.85]} />
    <BackSeat m={m} p={[0, 0, -0.75]} />
    <Console m={m} p={[0, 0, 0.55]} />
  </group>
);
