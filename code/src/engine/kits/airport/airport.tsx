import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawTiles, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {CheckInCounter, DepartureBoard, SeatRow, Luggage} from './furniture';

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
    sheet: toon({color: '#fdf9f6'}),
    red: toon({color: '#c8432a'}),
    blue: toon({color: '#2f5d8a'}),
    teal: toon({color: '#2f6f73'}),
    green: toon({color: '#4d8f5a'}),
    brown: toon({color: '#8a4a3a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    ink: toon({color: '#241726'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack(), color: new THREE.Color(1.2, 1.15, 1.05)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['AIRPORT', 2, '#f6e7b4'], ['DEPARTURES', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    board: toon({map: drawPlaque([['DEPARTURES', 2, '#f6e7b4'], ['PARIS 10:15 ON TIME', 1, '#7fd08a'], ['LONDON 10:40 BOARDING', 1, '#e9b64a'], ['ROME 11:05 DELAYED', 1, '#e07a5a'], ['CAIRO 11:30 ON TIME', 1, '#7fd08a']], {w: 1024, h: 512, bg: '#1c2a4a', border: '#e9b64a'}), emissive: '#2a4a7a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[2.2, 2.4, 1]} r={[0, 0, 0]} />
    <M g={box} m={m.woodD} p={[0, 1.2, 0.02]} s={[2.2, 0.1, 0.04]} />
    <M g={box} m={m.woodD} p={[0, -1.2, 0.02]} s={[2.2, 0.1, 0.04]} />
    <M g={box} m={m.woodD} p={[-1.1, 0, 0.02]} s={[0.1, 2.4, 0.04]} />
    <M g={box} m={m.woodD} p={[1.1, 0, 0.02]} s={[0.1, 2.4, 0.04]} />
    <M g={cyl} m={m.ink} p={[0, 0, 0.1]} s={[0.09, 1.2, 0.09]} r={[0, 0, PI / 2]} />
    <M g={box} m={m.ink} p={[0, -0.05, 0.15]} s={[0.4, 0.03, 0.3]} />
    <M g={box} m={m.ink} p={[-0.5, 0.15, 0.1]} s={[0.25, 0.35, 0.03]} />
  </group>
);

export const Airport: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[16, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 4, 0]} s={[16, 10, 1]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 2, -5]} s={[16, 4, 0.1]} />
    <M g={box} m={m.wall} p={[-5.2, 2, 5]} s={[5.6, 4, 0.1]} />
    <M g={box} m={m.wall} p={[5.2, 2, 5]} s={[5.6, 4, 0.1]} />
    <M g={box} m={m.wall} p={[0, 3.4, 5]} s={[4.8, 1.2, 0.1]} />
    <M g={box} m={m.wall} p={[8, 2, 0]} s={[0.1, 4, 10]} />
    <M g={box} m={m.wall} p={[-8, 2, 0]} s={[0.1, 4, 10]} />
    {[-2.5, 0, 2.5].map((z) => (
      <M key={String(z)} g={box} m={m.woodD} p={[0, 3.9, z]} s={[16, 0.2, 0.2]} />
    ))}
    {[-2.5, 0, 2.5].map((z) => (
      <group key={String(z)} position={[7.94, 2.0, z]}>
        <Win m={m} rx={-PI / 2} />
      </group>
    ))}
    {[-2.5, 0, 2.5].map((z) => (
      <group key={String(z)} position={[-7.94, 2.0, z]}>
        <Win m={m} rx={PI / 2} />
      </group>
    ))}
    <M g={circ} m={m.clock} p={[0, 3.3, -4.94]} s={[0.35, 0.35, 1]} sh={false} rc={false} />
    <M g={box} m={m.sign} p={[0, 3.4, 4.94]} s={[3.6, 0.8, 0.05]} sh={false} rc={false} />
    {[-4, -1.3, 1.3, 4].map((x) => (
      <React.Fragment key={String(x)}>
        <M g={box} m={m.lamp} p={[x, 3.95, 0]} s={[1.2, 0.06, 0.6]} />
        <M g={box} m={m.iron} p={[x, 3.98, 0]} s={[1.3, 0.04, 0.7]} />
      </React.Fragment>
    ))}
    <DepartureBoard m={m} p={[0, 0, -4.6]} />
    {[-6, -3.5, 3.5, 6].map((x) => (
      <CheckInCounter key={String(x)} m={m} p={[x, 0, -4.0]} />
    ))}
    <SeatRow m={m} p={[-4, 0, 1.5]} ry={PI} />
    <SeatRow m={m} p={[4, 0, 1.5]} ry={PI} />
    <Luggage m={m} p={[-5.5, 0, 0.5]} />
    <Luggage m={m} p={[5.5, 0, 0.2]} />
    <Luggage m={m} p={[-2, 0, 2.6]} />
  </group>
);
