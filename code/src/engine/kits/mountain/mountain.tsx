import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSky, drawPlaque, drawRock} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Summit, ClimbingRope, Shelter, Boulder, Signpost} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);
const cone = new THREE.ConeGeometry(1, 1, 4), sph = new THREE.SphereGeometry(1, 10, 8);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;
const toon = lookToon;
const useMats = () => useMemo(() => {
  const wd = (c: string, o: any = {}, rx = 1, ry = 1) => { const t = drawWood(c, o); t.repeat.set(rx, ry); return toon({map: t}); };
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const rk = (c: string, seed: number) => { const t = drawRock(c, seed); t.repeat.set(2, 2); return toon({map: t}); };
  const mats = {
    ground: toon({color: '#8a7a68'}),
    slope: toon({color: '#7d7468'}),
    rock: rk('#6b6258', 7),
    rockD: rk('#4e463e', 8),
    rockL: rk('#9a938a', 9),
    snow: toon({color: '#eef4fa'}),
    sky: new THREE.MeshBasicMaterial({map: drawSky('#7fb2e0', '#f2e3c0')}),
    cloud: toon({color: '#fdfbf6'}),
    path: toon({color: '#b99a6b'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    iron: toon({color: '#2e2a33'}),
    red: toon({color: '#c8432a'}),
    cream: toon({color: '#f4ecd2'}),
    sign: plq([['SUMMIT', 2, '#f6e7b4'], ['1 200 m', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Mountain: React.FC<{m: Mats; f?: number}> = ({m}) => {
  const clouds: [number, number, number, V3][] = [[-5, 5.8, -4.0, [1.4, 0.35, 0.7]], [1, 6.2, -4.2, [1.8, 0.4, 0.8]], [6, 5.6, -4.0, [1.2, 0.3, 0.6]]];
  const smallRocks = [[6.8, 0, 3.8, 0.5], [7.6, 0, 2.2, 0.35], [-7.5, 0, 3.0, 0.45], [-7.0, 0, -1.0, 0.3], [4.8, 0, 4.8, 0.4]] as [number, number, number, number][];
  const pathStones = [[-0.6, 0.37, 1.2], [-1.2, 0.67, 0.4], [-1.7, 1.03, -0.6], [-2.0, 1.40, -1.6], [-2.0, 1.69, -2.4]] as V3[];
  return (
    <group>
      <M g={plane} m={m.ground} p={[0, 0, 0]} s={[18, 12, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.sky} p={[0, 3.4, -5.2]} s={[20, 7, 1]} sh={false} rc={false} />
      <M g={cone} m={m.rock} p={[-2, 2.5, -4.6]} s={[3, 5, 3]} />
      <M g={cone} m={m.snow} p={[-2, 4.4, -4.6]} s={[0.72, 1.2, 0.72]} />
      <M g={cone} m={m.rockD} p={[4.5, 1.6, -4.6]} s={[2.5, 3.2, 2.5]} />
      <M g={cone} m={m.snow} p={[4.5, 2.8, -4.6]} s={[0.62, 0.8, 0.62]} />
      {/* Terraced cliff face (was two flat slabs: 5x5 at [-2,2.5,-3.4] and 4x3.2 at
          [4.5,1.6,-3.4]): stepped tiers recede with height so the face reads as a
          mountain slope, not a rectangular slab. Tier fronts stay at z <= -2.9
          (behind the rope line) so the climbing rope (z=-2.8) and path stones
          stay in front of the rock. Tops match
          the old slab tops (left 5.0 = left cone apex, right 3.25 ~ right cone apex). */}
      <M g={box} m={m.rockD} p={[-2, 1.2, -3.4]} s={[5, 2.4, 1.0]} />
      <M g={box} m={m.rock} p={[-2, 2.9, -3.6]} s={[4.2, 1.5, 0.9]} />
      <M g={box} m={m.rockL} p={[-2, 3.95, -3.85]} s={[3.2, 1.1, 0.8]} />
      <M g={box} m={m.rockL} p={[-2, 4.6, -4.0]} s={[2.6, 0.7, 0.7]} r={[-0.35, 0, 0]} />
      <M g={box} m={m.rock} p={[4.5, 1.0, -3.4]} s={[4, 2.0, 1.0]} />
      <M g={box} m={m.rockD} p={[4.5, 2.4, -3.6]} s={[3.2, 1.1, 0.9]} />
      <M g={box} m={m.rockL} p={[4.5, 2.9, -3.85]} s={[2.2, 0.7, 0.8]} />
      {/* Protruding outcrops break the tier edges */}
      <M g={sph} m={m.rockL} p={[-3.9, 1.3, -2.85]} s={[0.5, 0.4, 0.3]} />
      <M g={sph} m={m.rock} p={[0.3, 2.9, -3.1]} s={[0.4, 0.35, 0.25]} />
      <M g={sph} m={m.rockD} p={[3.1, 1.1, -2.85]} s={[0.45, 0.35, 0.3]} />
      <M g={plane} m={m.slope} p={[0, 1.0, -0.6]} s={[12, 6, 1]} r={[-PI / 2 + 0.35, 0, 0]} />
      {[[-1.5, 5.2], [-0.9, 4.4], [-0.2, 3.6], [0.5, 2.8], [0.2, 2.45]].map((p) => (
        <M key={p.join(',')} g={circ} m={m.path} p={[p[0], 0.02, p[1]]} s={[0.55, 0.4, 1]} r={[-PI / 2, 0, 0]} rc={false} />
      ))}
      {pathStones.map((p) => (
        <M key={p.join(',')} m={m.path} p={p} s={[0.9, 0.06, 0.6]} r={[0.35, 0, 0]} />
      ))}
      {clouds.map((c) => (
        <M key={c[0].toString()} g={sph} m={m.cloud} p={[c[0], c[1], c[2]]} s={c[3]} sh={false} />
      ))}
      {smallRocks.map((r) => {
        const y = r[3] * 0.6;
        return <M key={r.join(',')} g={sph} m={m.rockL} p={[r[0], y, r[2]]} s={[r[3], r[3] * 0.6, r[3]]} />;
      })}
      <Summit m={m} p={[-2, 0, -4.6]} />
      <ClimbingRope m={m} p={[-2, 0, -2.8]} />
      <Shelter m={m} p={[5.5, 0, 3.6]} />
      <Boulder m={m} p={[7.5, 0, -2.0]} />
      <Boulder m={m} p={[-7.3, 0, 0.5]} ry={0.7} />
      <Boulder m={m} p={[3.0, 0, 3.8]} ry={-0.4} />
      <Signpost m={m} p={[1.8, 0, 2.6]} />
    </group>
  );
};