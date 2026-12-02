import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {SeatRow, OverheadBin, DrinksCart, Window} from './furniture';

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
    floor: wd('#7a5a3a', {planks: 4, seed: 1}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    seatBlue: toon({color: '#2f5d8a'}),
    seatRed: toon({color: '#a03a2c'}),
    carpet: toon({color: '#7a2e3a'}),
    iron: toon({color: '#2e2a33'}),
    brass: toon({color: '#b8864e'}),
    glass: new THREE.MeshBasicMaterial({map: drawSkyBack(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['AIRLINE', 2, '#f6e7b4'], ['FASTEN SEAT BELTS', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    white: toon({color: '#fdf9f6'}),
    cartRed: toon({color: '#c8432a'}),
    bottleGreen: toon({color: '#4d8f5a'}),
    bottleOchre: toon({color: '#b8742a'}),
    bottleBlue: toon({color: '#5b8fb5'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Airplane: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[5, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 2.4, 0]} s={[5, 12, 1]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[2.5, 1.2, 0]} s={[0.1, 2.4, 12]} />
    <M g={box} m={m.wall} p={[-2.5, 1.2, 0]} s={[0.1, 2.4, 12]} />
    <M g={box} m={m.wall} p={[-1.6, 1.2, -6]} s={[1.8, 2.4, 0.1]} />
    <M g={box} m={m.wall} p={[1.6, 1.2, -6]} s={[1.8, 2.4, 0.1]} />
    <M g={box} m={m.woodD} p={[0, 2.2, -6]} s={[1.4, 0.4, 0.1]} />
    <M g={box} m={m.wall} p={[-1.8, 1.2, 6]} s={[1.4, 2.4, 0.1]} />
    <M g={box} m={m.wall} p={[1.8, 1.2, 6]} s={[1.4, 2.4, 0.1]} />
    <M g={box} m={m.woodD} p={[0, 2.2, 6]} s={[2.2, 0.4, 0.1]} />
    <M g={box} m={m.woodD} p={[0, 1.05, -5.95]} s={[1.3, 2.1, 0.08]} />
    <M g={box} m={m.brass} p={[0.45, 1.05, -5.9]} s={[0.05, 0.25, 0.05]} />
    <M g={circ} m={m.glass} p={[0, 1.6, -5.9]} s={[0.18, 0.18, 1]} sh={false} rc={false} />
    <M g={circ} m={m.clock} p={[0, 2.0, 5.93]} s={[0.22, 0.22, 1]} r={[0, PI, 0]} sh={false} rc={false} />
    <M g={box} m={m.sign} p={[0, 2.2, -5.93]} s={[1.3, 0.35, 0.05]} sh={false} rc={false} />
    <M g={plane} m={m.carpet} p={[0, 0.01, 0]} s={[1.1, 11.6, 1]} r={[-PI / 2, 0, 0]} />
    {[-3, 0, 3].map((z) => (
      <M key={z} g={box} m={m.lamp} p={[0, 2.38, z]} s={[0.5, 0.02, 2.0]} />
    ))}
    <M g={box} m={m.cream} p={[-1.2, 2.36, 0]} s={[0.12, 0.08, 12]} />
    <M g={box} m={m.cream} p={[1.2, 2.36, 0]} s={[0.12, 0.08, 12]} />
    {[-4.2, -1.4, 1.4, 4.2].map((z) => (
      <group key={`r-${z}`} position={[2.44, 1.5, z]} rotation={[0, -PI / 2, 0]}>
        <Window m={m} />
      </group>
    ))}
    {[-4.2, -1.4, 1.4, 4.2].map((z) => (
      <group key={`l-${z}`} position={[-2.44, 1.5, z]} rotation={[0, PI / 2, 0]}>
        <Window m={m} />
      </group>
    ))}
    <SeatRow m={m} p={[0, 0, -3.6]} />
    <SeatRow m={m} p={[0, 0, -1.2]} />
    <SeatRow m={m} p={[0, 0, 1.2]} />
    <SeatRow m={m} p={[0, 0, 3.6]} />
    <OverheadBin m={m} p={[-2.0, 2.05, -1.2]} />
    <OverheadBin m={m} p={[2.0, 2.05, -1.2]} ry={PI} />
    <OverheadBin m={m} p={[-2.0, 2.05, 1.2]} />
    <OverheadBin m={m} p={[2.0, 2.05, 1.2]} ry={PI} />
    <DrinksCart m={m} p={[0, 0, 0.1]} />
  </group>
);