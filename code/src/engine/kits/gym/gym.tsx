import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawTiles} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {BoxingRing, PunchingBag, Weights, Bench} from './furniture';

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
    floor: toon({map: drawTiles()}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    red: toon({color: '#c8432a'}),
    blue: toon({color: '#2f5f8f'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    rubber: toon({color: '#3a3a40'}),
    mirror: new THREE.MeshBasicMaterial({color: new THREE.Color(0.75, 0.82, 0.85)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['GYM', 3, '#f6e7b4'], ['BOXING CLUB', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    canvas: toon({color: '#e8e2d0'}),
    bagRed: toon({color: '#a83226'}),
    bagBlue: toon({color: '#2f5f8f'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Gym: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[14, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 4, 0]} s={[14, 10, 1]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 2, -5]} s={[14, 4, 0.1]} />
    <M g={box} m={m.wall} p={[7, 2, 0]} s={[0.1, 4, 10]} />
    <M g={box} m={m.wall} p={[-7, 2, 0]} s={[0.1, 4, 10]} />
    <M g={box} m={m.wall} p={[-4.1, 2, 5]} s={[5.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[4.1, 2, 5]} s={[5.8, 4, 0.1]} />
    <M g={box} m={m.wall} p={[0, 3.3, 5]} s={[2.4, 1.4, 0.1]} />
    <M g={box} m={m.woodD} p={[-3.5, 3.9, 0]} s={[0.15, 0.15, 10]} />
    <M g={box} m={m.woodD} p={[0, 3.9, 0]} s={[0.15, 0.15, 10]} />
    <M g={box} m={m.woodD} p={[3.5, 3.9, 0]} s={[0.15, 0.15, 10]} />
    <M g={box} m={m.lamp} p={[-2.5, 3.9, -2]} s={[1.2, 0.08, 0.4]} sh={false} />
    <M g={box} m={m.lamp} p={[2.5, 3.9, -2]} s={[1.2, 0.08, 0.4]} sh={false} />
    <M g={box} m={m.lamp} p={[-2.5, 3.9, 2]} s={[1.2, 0.08, 0.4]} sh={false} />
    <M g={box} m={m.lamp} p={[2.5, 3.9, 2]} s={[1.2, 0.08, 0.4]} sh={false} />
    <M g={plane} m={m.mirror} p={[6.94, 1.7, -2]} s={[2.2, 1.6, 1]} r={[0, -PI / 2, 0]} />
    <M g={plane} m={m.mirror} p={[6.94, 1.7, 1]} s={[2.2, 1.6, 1]} r={[0, -PI / 2, 0]} />
    <M g={plane} m={m.mirror} p={[-6.94, 1.7, 0]} s={[2.2, 1.6, 1]} r={[0, PI / 2, 0]} />
    <M g={box} m={m.woodD} p={[6.92, 2.55, -2]} s={[0.04, 0.08, 2.4]} />
    <M g={box} m={m.woodD} p={[6.92, 0.85, -2]} s={[0.04, 0.08, 2.4]} />
    <M g={box} m={m.woodD} p={[6.92, 2.55, 1]} s={[0.04, 0.08, 2.4]} />
    <M g={box} m={m.woodD} p={[6.92, 0.85, 1]} s={[0.04, 0.08, 2.4]} />
    <M g={box} m={m.woodD} p={[-6.92, 2.55, 0]} s={[0.04, 0.08, 2.4]} />
    <M g={box} m={m.woodD} p={[-6.92, 0.85, 0]} s={[0.04, 0.08, 2.4]} />
    <M g={circ} m={m.clock} p={[0, 3.2, -4.94]} s={[0.3, 0.3, 1]} sh={false} rc={false} />
    <M g={box} m={m.sign} p={[0, 3.2, 4.94]} s={[2.4, 0.9, 0.05]} sh={false} rc={false} />
    <BoxingRing m={m} p={[0, 0, -2]} />
    <PunchingBag m={m} p={[5.9, 0, -1.5]} />
    <PunchingBag m={m} p={[5.9, 0, 0]} />
    <PunchingBag m={m} p={[5.9, 0, 1.5]} />
    <Weights m={m} p={[-5.5, 0, -3.5]} />
    <Weights m={m} p={[-5.5, 0, 3.5]} ry={PI} />
    <Bench m={m} p={[3.5, 0, 3.5]} ry={-PI / 2} />
    <Bench m={m} p={[-3.5, 0, 3.5]} ry={PI / 2} />
  </group>
);