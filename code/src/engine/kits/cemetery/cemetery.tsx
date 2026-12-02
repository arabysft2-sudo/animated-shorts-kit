import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawAsphalt, drawSky, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {AngelStatue, Tombstone, Lantern, Mausoleum} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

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
  const mats = {
    grass: toon({color: '#4d6338'}),
    dirt: toon({map: drawAsphalt('#6b5a44')}),
    sky: new THREE.MeshBasicMaterial({map: drawSky('#2e2a52', '#c96a42')}),
    moon: new THREE.MeshBasicMaterial({color: new THREE.Color(1.6, 1.5, 1.2), toneMapped: true}),
    star: new THREE.MeshBasicMaterial({color: new THREE.Color(1.4, 1.4, 1.2), toneMapped: true}),
    iron: toon({color: '#2e2a33'}),
    stone: toon({color: '#8a8578'}),
    stoneDark: toon({color: '#5f5a52'}),
    marble: toon({color: '#e8e2d2'}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    trunk: wd('#4a3220', {planks: 2, seed: 3}),
    lanternGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.4, 0.7), toneMapped: true}),
    sign: toon({map: drawPlaque([['CEMETERY', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#2e2a33', border: '#e9b64a'}), emissive: '#3a2410'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Cemetery: React.FC<{m: Mats; f?: number}> = ({m}) => {
  const frontX = [-7.6,-6.8,-6.0,-5.2,-4.4,-3.6,-2.8,-2.0,-1.2, 1.2,2.0,2.8,3.6,4.4,5.2,6.0,6.8,7.6];
  const sideZ = [-5.6,-4.8,-4.0,-3.2,-2.4,-1.6,-0.8,0,0.8,1.6,2.4,3.2,4.0,4.8,5.5];
  const stars = [[-6,5.5],[-4,6.2],[-2,5.8],[0,6.4],[2,5.6],[4,6.1]];
  const backT = [-6,-4,-2,2,4,6];
  const midT = [-6.5,-4.5,-2.5,2.5,4.5,6.5];
  const frontT = [-5,-3,3,5];
  return (
    <group>
      <M g={plane} m={m.grass} p={[0, 0, 0]} s={[16, 12, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.dirt} p={[0, 0.01, 1.5]} s={[1.6, 9, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.sky} p={[0, 3.4, -6]} s={[20, 7, 1]} sh={false} rc={false} />
      <M g={circ} m={m.moon} p={[5.5, 5.2, -5.95]} s={[0.45, 0.45, 1]} sh={false} rc={false} />
      {stars.map(([x, y]) => (
        <M key={`${x},${y}`} g={circ} m={m.star} p={[x, y, -5.95]} s={[0.05, 0.05, 1]} sh={false} rc={false} />
      ))}
      {frontX.map(x => (
        <M key={x} m={m.iron} p={[x, 0.55, 5.5]} s={[0.07, 1.1, 0.07]} />
      ))}
      {[-4.4, 4.4].map(cx => (
        <group key={cx}>
          <M m={m.iron} p={[cx, 0.5, 5.5]} s={[6.4, 0.05, 0.05]} />
          <M m={m.iron} p={[cx, 0.9, 5.5]} s={[6.4, 0.05, 0.05]} />
        </group>
      ))}
      {[-7.9, 7.9].map(fx => (
        <group key={fx} position={[fx, 0, 0]}>
          {sideZ.map(z => <M key={z} m={m.iron} p={[0, 0.55, z]} s={[0.07, 1.1, 0.07]} />)}
          <M m={m.iron} p={[0, 0.5, -0.05]} s={[0.05, 0.05, 11.1]} />
          <M m={m.iron} p={[0, 0.9, -0.05]} s={[0.05, 0.05, 11.1]} />
        </group>
      ))}
      <Tb m={m.trunk} r={0.09} a={[-5.5, 0, -3.0]} b={[-5.5, 1.7, -3.0]} />
      <Tb m={m.trunk} r={0.04} a={[-5.5, 1.2, -3.0]} b={[-6.3, 2.1, -3.1]} />
      <Tb m={m.trunk} r={0.04} a={[-5.5, 1.4, -3.0]} b={[-4.8, 2.3, -2.9]} />
      <Tb m={m.trunk} r={0.04} a={[-5.5, 1.7, -3.0]} b={[-5.5, 2.6, -3.2]} />
      <Tb m={m.trunk} r={0.04} a={[-5.5, 1.0, -3.0]} b={[-6.1, 1.7, -2.4]} />
      <Tb m={m.iron} r={0.04} a={[2.6, 0, 4.8]} b={[2.6, 1.6, 4.8]} />
      <Tb m={m.iron} r={0.04} a={[3.8, 0, 4.8]} b={[3.8, 1.6, 4.8]} />
      <M m={m.sign} p={[3.2, 1.9, 4.8]} s={[1.8, 0.6, 0.05]} />
      <AngelStatue m={m} p={[0, 0, -3.8]} />
      <Mausoleum m={m} p={[5.8, 0, -4.5]} />
      {backT.map((x, i) => <Tombstone key={x} m={m} p={[x, 0, -1.5]} ry={i % 2 ? 0.12 : 0} cross={i % 2 === 0} />)}
      {midT.map((x, i) => <Tombstone key={x} m={m} p={[x, 0, 0.5]} ry={i % 2 ? -0.1 : 0.08} cross={i % 3 === 0} />)}
      {frontT.map((x, i) => <Tombstone key={x} m={m} p={[x, 0, 2.5]} ry={i % 2 ? 0.15 : -0.08} cross={false} />)}
      <Lantern m={m} p={[1.2, 0, 2.5]} />
      <Lantern m={m} p={[-1.2, 0, 2.5]} />
      <Lantern m={m} p={[1.2, 0, -0.5]} />
      <Lantern m={m} p={[-1.2, 0, -0.5]} />
    </group>
  );
};
