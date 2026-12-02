import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawTin} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {StageCurtains, Podium, GrandPiano, SeatRow} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24), sph = new THREE.SphereGeometry(1, 10, 8);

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
    floor: wd('#7a4a28', {planks: 4, seed: 1}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#5a2e1c', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    velvet: toon({color: '#8e1f2a'}),
    velvetD: toon({color: '#6b1420'}),
    carpet: toon({color: '#a31621'}),
    gold: toon({color: '#d9a441'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    seatRed: toon({color: '#7e1d28'}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    spot: new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.8, 1.2), toneMapped: true}),
    clock: toon({map: drawClock()}),
    tin: toon({map: drawTin()}),
    sign: plq([['THEATER', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#5a1420', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Theater: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0,0,0]} s={[16,12,1]} r={[-PI/2,0,0]} />
    <M g={plane} m={m.tin} p={[0,6,0]} s={[16,12,1]} r={[PI/2,0,0]} />
    <M m={m.wall} p={[0,3,-6]} s={[16,6,0.1]} />
    <M m={m.wall} p={[8,3,0]} s={[0.1,6,12]} />
    <M m={m.wall} p={[-8,3,0]} s={[0.1,6,12]} />
    <M m={m.wall} p={[-5.1,3,6]} s={[5.8,6,0.1]} />
    <M m={m.wall} p={[5.1,3,6]} s={[5.8,6,0.1]} />
    <M m={m.wall} p={[0,5.1,6]} s={[4.6,1.8,0.1]} />
    <M m={m.woodD} p={[-1.1,2.1,5.94]} s={[2.2,4.2,0.08]} />
    <M m={m.woodD} p={[1.1,2.1,5.94]} s={[2.2,4.2,0.08]} />
    <M m={m.brass} p={[-0.15,1.1,5.88]} s={[0.06,0.06,0.04]} />
    <M m={m.brass} p={[0.75,1.1,5.88]} s={[0.06,0.06,0.04]} />
    <M m={m.wood} p={[0,0.45,-4.25]} s={[12,0.9,3.5]} />
    <M m={m.gold} p={[0,0.82,-2.52]} s={[12,0.16,0.06]} />
    <M m={m.wood} p={[0,0.15,-2.05]} s={[2.4,0.3,0.5]} />
    <M m={m.wood} p={[0,0.45,-2.2]} s={[2.4,0.3,0.35]} />
    <M m={m.wood} p={[0,0.75,-2.4]} s={[2.4,0.3,0.3]} />
    <M m={m.gold} p={[6.2,2.5,-5.8]} s={[0.4,5,0.4]} />
    <M m={m.gold} p={[-6.2,2.5,-5.8]} s={[0.4,5,0.4]} />
    <M m={m.gold} p={[0,5.2,-5.8]} s={[12.8,0.5,0.4]} />
    <M m={m.carpet} p={[0,0.02,1.75]} s={[2.0,0.04,7.5]} />
    <M m={m.gold} p={[1.05,0.01,1.75]} s={[0.1,0.02,7.5]} />
    <M m={m.gold} p={[-1.05,0.01,1.75]} s={[0.1,0.02,7.5]} />
    {[-4.5,-3,-1.5,0,1.5,3,4.5].map(x => <M key={x} g={sph} m={m.lamp} p={[x,0.98,-2.7]} s={[0.09,0.09,0.09]} />)}
    <M m={m.wood} p={[0,3.4,5.0]} s={[14,0.3,2.0]} />
    <M m={m.velvet} p={[0,3.15,4.02]} s={[14,0.6,0.12]} />
    <Tb a={[-7,4.15,4.05]} b={[7,4.15,4.05]} m={m.brass} r={0.03} />
    {[-6,-4.3,-2.6,-0.9,0.9,2.6,4.3,6].map(x => <Tb key={x} a={[x,3.55,4.05]} b={[x,4.15,4.05]} m={m.brass} r={0.02} />)}
    <M m={m.iron} p={[6.8,1.7,4.1]} s={[0.3,3.4,0.3]} />
    <M m={m.iron} p={[-6.8,1.7,4.1]} s={[0.3,3.4,0.3]} />
    {[-4,0,4].map(x => (
      <group key={x}>
        <M g={cyl} m={m.iron} p={[x,5.66,-1]} s={[0.25,0.5,0.25]} r={[0.5,0,0]} />
        <M g={circ} m={m.spot} p={[x,5.42,-0.85]} s={[0.2,0.2,1]} r={[0.5,0,0]} sh={false} rc={false} />
      </group>
    ))}
    <M g={circ} m={m.clock} p={[0,4.6,-5.94]} s={[0.35,0.35,1]} sh={false} rc={false} />
    <M m={m.sign} p={[0,4.7,5.94]} s={[3.0,1.0,0.06]} sh={false} rc={false} />
    <StageCurtains m={m} p={[0,0.9,-5.85]} />
    <Podium m={m} p={[-2.5,0.9,-4.4]} />
    <GrandPiano m={m} p={[3.4,0.9,-4.4]} ry={PI/2} />
    {[-1.0,0.3,1.6,2.9].map(z => <SeatRow key={z} m={m} p={[0,0,z]} />)}
  </group>
);
