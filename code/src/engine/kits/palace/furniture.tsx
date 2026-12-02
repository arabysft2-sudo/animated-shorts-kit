import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../core/clock';
import type {Mats} from './palace';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const upperCandles = [{x: 0.45, z: 0}, {x: 0.225, z: 0.39}, {x: -0.225, z: 0.39}, {x: -0.45, z: 0}, {x: -0.225, z: -0.39}, {x: 0.225, z: -0.39}];
const lowerCandles = [{x: 0.212, z: 0.212}, {x: -0.212, z: 0.212}, {x: -0.212, z: -0.212}, {x: 0.212, z: -0.212}];

export const Throne: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    {[-0.45, 0.45].flatMap(x => [-0.3, 0.3].map(z => (
      <M key={`leg-${x}-${z}`} g={box} m={m.gold} p={[x, 0.125, z]} s={[0.1, 0.25, 0.1]} />
    )))}
    <M g={box} m={m.gold} p={[0, 0.32, 0]} s={[1.1, 0.14, 0.8]} />
    <M g={box} m={m.red} p={[0, 0.45, 0.02]} s={[1.0, 0.12, 0.7]} />
    <M g={box} m={m.gold} p={[0, 1.25, -0.38]} s={[1.1, 1.5, 0.08]} />
    <M g={box} m={m.red} p={[0, 1.25, -0.33]} s={[0.9, 1.3, 0.04]} />
    <M g={circ} m={m.gold} p={[0, 1.85, -0.28]} s={[0.3, 0.3, 1]} />
    {[-0.18, 0, 0.18].map((x, i) => (
      <M key={`crown-sphere-${i}`} g={sph} m={m.gold} p={[x, 2.06 + (i === 1 ? 0.08 : 0), -0.28]} s={[0.06, 0.06, 0.06]} />
    ))}
    {[-0.55, 0.55].map(x => (
      <M key={`armrest-${x}`} g={box} m={m.gold} p={[x, 0.75, 0]} s={[0.1, 0.08, 0.7]} />
    ))}
    {[-0.55, 0.55].flatMap(x => [-0.28, 0.28].map(z => (
      <M key={`arm-support-${x}-${z}`} g={box} m={m.gold} p={[x, 0.6, z]} s={[0.08, 0.3, 0.08]} />
    )))}
    <M g={box} m={m.gold} p={[0, 0.06, 0.55]} s={[0.9, 0.06, 0.25]} />
  </group>
);

export const BanquetTable: React.FC<{m: Mats; p: V3; ry?: number}> = ({m, p, ry = 0}) => {
  const gobletXs = [-1.1, -0.65, -0.2, 0.2, 0.65, 1.1];
  const plateXs = [-0.85, -0.3, 0.45, 1.0];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <M g={box} m={m.wood} p={[0, 0.78, 0]} s={[3.0, 0.08, 1.2]} />
      <M g={box} m={m.red} p={[0, 0.83, 0]} s={[3.0, 0.02, 1.2]} />
      {[-1.35, 1.35].flatMap(x => [-0.5, 0.5].map(z => (
        <M key={`leg-${x}-${z}`} g={box} m={m.woodD} p={[x, 0.37, z]} s={[0.12, 0.74, 0.12]} />
      )))}
      {gobletXs.map((x, i) => (
        <M key={`goblet-${i}`} g={cyl16} m={m.gold} p={[x, 0.9, 0.3]} s={[0.09, 0.14, 0.09]} />
      ))}
      {plateXs.map((x, i) => (
        <M key={`plate-${i}`} g={cyl16} m={m.cream} p={[x, 0.85, -0.3]} s={[0.3, 0.03, 0.3]} />
      ))}
      {[-0.9, 0.9].map(x => (
        <M key={`candlestick-${x}`} g={cyl16} m={m.brass} p={[x, 0.92, -0.25]} s={[0.05, 0.16, 0.05]} />
      ))}
      {[-0.9, 0.9].map(x => (
        <M key={`flame-${x}`} g={sph} m={m.lamp} p={[x, 1.03, -0.25]} s={[0.04, 0.05, 0.04]} />
      ))}
    </group>
  );
};

export const CrownCushion: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={cyl} m={m.marble} p={[0, 0.4, 0]} s={[0.12, 0.8, 0.12]} />
    <M g={cyl} m={m.gold} p={[0, 0.83, 0]} s={[0.45, 0.06, 0.45]} />
    <M g={box} m={m.red} p={[0, 0.92, 0]} s={[0.5, 0.12, 0.5]} />
    <M g={cyl16} m={m.gold} p={[0, 1.04, 0]} s={[0.44, 0.12, 0.44]} />
    {[-0.15, 0, 0.15].map((x, i) => (
      <M key={`crown-point-${i}`} g={sph} m={m.gold} p={[x, 1.14 + (i === 1 ? 0.01 : 0), 0]} s={[0.05, 0.05, 0.05]} />
    ))}
    <M g={sph} m={m.red} p={[0, 1.04, 0.2]} s={[0.05, 0.05, 0.05]} />
  </group>
);

export const Chandelier: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <Tb a={[0, 0, 0]} b={[0, -0.7, 0]} r={0.02} m={m.iron} />
    <M g={cyl} m={m.brass} p={[0, -0.75, 0]} s={[0.05, 0.3, 0.05]} />
    <M g={cyl} m={m.brass} p={[0, -0.9, 0]} s={[0.5, 0.06, 0.5]} />
    {upperCandles.map(({x, z}, i) => (
      <M key={`upper-candle-${i}`} g={cyl16} m={m.cream} p={[x, -0.82, z]} s={[0.06, 0.16, 0.06]} />
    ))}
    {upperCandles.map(({x, z}, i) => (
      <M key={`upper-flame-${i}`} g={sph} m={m.lamp} p={[x, -0.71, z]} s={[0.035, 0.045, 0.035]} />
    ))}
    <M g={cyl} m={m.brass} p={[0, -1.15, 0]} s={[0.35, 0.06, 0.35]} />
    {lowerCandles.map(({x, z}, i) => (
      <M key={`lower-candle-${i}`} g={cyl16} m={m.cream} p={[x, -1.07, z]} s={[0.06, 0.16, 0.06]} />
    ))}
    {lowerCandles.map(({x, z}, i) => (
      <M key={`lower-flame-${i}`} g={sph} m={m.lamp} p={[x, -0.96, z]} s={[0.035, 0.045, 0.035]} />
    ))}
    <M g={sph} m={m.gold} p={[0, -1.28, 0]} s={[0.08, 0.1, 0.08]} />
  </group>
);
