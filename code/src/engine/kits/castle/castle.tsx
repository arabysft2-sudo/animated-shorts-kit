import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawSidewalk, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {WarTable, Armor, Torch, Shield} from './furniture';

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
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const mats = {
    floor: toon({map: drawSidewalk('#9a938a')}),
    wall: toon({map: drawBrick('#8a8078', '#5c564e')}),
    stone: toon({color: '#8a8078'}),
    stoneD: toon({color: '#6b625a'}),
    wood: wd('#6e4a26', {planks: 4, seed: 3}),
    woodD: wd('#4a2e16', {planks: 3, seed: 4}),
    cream: toon({color: '#e8dcc0'}),
    red: toon({color: '#a83226'}),
    gold: toon({color: '#d9a84a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    steel: toon({color: '#9aa0a8'}),
    flame: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.1, 0.25), toneMapped: true}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    blue: toon({color: '#2f4d7a'}),
    sign: plq([['CASTLE', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#3a2e22', border: '#d9a84a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Castle: React.FC<{m: Mats; f?: number}> = ({m}) => {
  return (
    <>
      <M g={plane} m={m.floor} p={[0, 0, 0]} s={[14, 9, 1]} r={[-PI / 2, 0, 0]} />
      <M m={m.wall} p={[0, 2.5, -4.5]} s={[14, 5, 0.1]} />
      <M m={m.wall} p={[-7, 2.5, 0]} s={[0.1, 5, 9]} />
      <M m={m.wall} p={[7, 2.5, 0]} s={[0.1, 5, 9]} />
      <M m={m.wall} p={[-4.1, 2.5, 4.5]} s={[5.8, 5, 0.1]} />
      <M m={m.wall} p={[4.1, 2.5, 4.5]} s={[5.8, 5, 0.1]} />
      <M m={m.wall} p={[0, 4.0, 4.5]} s={[2.4, 2, 0.1]} />
      <M g={plane} m={m.woodD} p={[0, 5, 0]} s={[14, 9, 1]} r={[PI / 2, 0, 0]} />
      {[-3, -1, 1, 3].map((z, i) => <M key={i} m={m.woodD} p={[0, 4.85, z]} s={[14, 0.3, 0.25]} />)}
      {[[-5, -2], [5, -2], [-5, 2], [5, 2]].map(([x, z], i) => (
        <group key={`${x}-${z}`}>
          <M g={cyl} m={m.stone} p={[x, 2.5, z]} s={[0.35, 5, 0.35]} />
          <M m={m.stoneD} p={[x, 0.25, z]} s={[0.9, 0.5, 0.9]} />
          <M m={m.stoneD} p={[x, 4.75, z]} s={[0.9, 0.5, 0.9]} />
        </group>
      ))}
      <M m={m.stoneD} p={[-4.4, 0.9, -4.35]} s={[0.3, 1.8, 0.3]} />
      <M m={m.stoneD} p={[-2.6, 0.9, -4.35]} s={[0.3, 1.8, 0.3]} />
      <M m={m.stoneD} p={[-3.5, 1.95, -4.35]} s={[2.1, 0.3, 0.3]} />
      <M m={m.iron} p={[-3.5, 0.9, -4.42]} s={[1.5, 1.8, 0.1]} />
      <M g={cyl} m={m.flame} p={[-3.7, 0.5, -4.3]} s={[0.18, 0.7, 0.18]} />
      <M g={cyl} m={m.flame} p={[-3.3, 0.45, -4.3]} s={[0.14, 0.55, 0.14]} />
      <Tb a={[-3.9, 0.15, -4.3]} b={[-3.1, 0.15, -4.3]} r={0.05} m={m.woodD} />
      <Tb a={[-3.85, 0.28, -4.35]} b={[-3.15, 0.28, -4.25]} r={0.04} m={m.woodD} />
      <M m={m.sign} p={[0, 4.0, 4.44]} s={[2.0, 0.75, 0.05]} sh={false} rc={false} />
      {[-5.5, 5.5].map((x) => (
        <group key={x} position={[x, 3.0, -4.44]}>
          <M g={plane} m={m.red} p={[0, 0, 0]} s={[1.0, 2.0, 1]} />
          <M g={circ} m={m.gold} p={[0, 0.3, 0.01]} s={[0.28, 0.28, 1]} sh={false} rc={false} />
        </group>
      ))}
      {[[-6.94, PI / 2], [6.94, -PI / 2]].map(([x, ry], i) => (
        <group key={i} position={[x, 3.0, 0]} rotation={[0, ry, 0]}>
          <M g={plane} m={m.red} p={[0, 0, 0.01]} s={[1.0, 2.0, 1]} />
          <M g={circ} m={m.gold} p={[0, 0.3, 0.02]} s={[0.28, 0.28, 1]} sh={false} rc={false} />
        </group>
      ))}
      <WarTable m={m} p={[0, 0, -1.5]} />
      <Armor m={m} p={[-5.8, 0, -3.2]} ry={PI / 6} />
      <Armor m={m} p={[5.8, 0, -3.2]} ry={-PI / 6} />
      {[-3, 0, 3].map((z) => (
        <React.Fragment key={z}>
          <Torch m={m} p={[-6.94, 0, z]} ry={PI / 2} />
          <Torch m={m} p={[6.94, 0, z]} ry={-PI / 2} />
        </React.Fragment>
      ))}
      {[-1.5, 0.5, 2.5].map((x) => <Shield key={x} m={m} p={[x, 2.2, -4.42]} />)}
    </>
  );
};
