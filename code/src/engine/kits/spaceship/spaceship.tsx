import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawPlaque, drawTin} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {CommandChair, ControlPanel, WallConsole, CrewSeat} from './furniture';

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
  const plq = (l: [string, number, string?][], o: any = {}) => toon({map: drawPlaque(l, o), emissive: '#3a2410'});
  const mats = {
    floor: toon({color: '#3a3f4a'}),
    walk: toon({color: '#2f6f73'}),
    wall: toon({color: '#4a5160'}),
    wallD: toon({color: '#2e3340'}),
    panel: toon({color: '#5b6478'}),
    accent: toon({color: '#2f8f9e'}),
    gold: toon({color: '#d9a84a'}),
    red: toon({color: '#c8432a'}),
    iron: toon({color: '#2e2a33'}),
    cream: toon({color: '#f4ecd2'}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    screen: new THREE.MeshBasicMaterial({color: '#0b1030', toneMapped: false}),
    star: new THREE.MeshBasicMaterial({color: '#ffffff', toneMapped: false}),
    planet: toon({color: '#7fb069'}),
    planetRing: toon({color: '#d9a84a'}),
    tin: toon({map: drawTin()}),
    sign: plq([['SPACE STATION', 2, '#f6e7b4'], ['BRIDGE — DECK 1', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#1a2440', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Spaceship: React.FC<{m: Mats; f?: number}> = ({m}) => {
  const stars = [
    [-3.0, 3.0, 0.04], [-2.1, 2.7, 0.05], [-1.0, 3.1, 0.03], [0.2, 2.8, 0.06], [1.1, 3.0, 0.04],
    [3.0, 1.2, 0.05], [3.2, 2.9, 0.03], [-3.2, 1.9, 0.05], [-2.0, 1.3, 0.04], [-0.5, 1.7, 0.06],
    [0.9, 1.1, 0.03], [2.0, 1.5, 0.05],
  ];

  return (
    <group>
      <M g={plane} m={m.floor} p={[0, 0, 0]} s={[12, 8, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.walk} p={[0, 0.01, 0.5]} s={[2.2, 7, 1]} r={[-PI / 2, 0, 0]} />
      <M g={box} m={m.wall} p={[0, 1.75, -4]} s={[12, 3.5, 0.1]} />
      <M g={box} m={m.wall} p={[-6, 1.75, 0]} s={[0.1, 3.5, 8]} />
      <M g={box} m={m.wall} p={[6, 1.75, 0]} s={[0.1, 3.5, 8]} />
      <M g={box} m={m.wall} p={[-4.2, 1.75, 4]} s={[3.6, 3.5, 0.1]} />
      <M g={box} m={m.wall} p={[4.2, 1.75, 4]} s={[3.6, 3.5, 0.1]} />
      <M g={box} m={m.wall} p={[0, 2.9, 4]} s={[2.4, 1.2, 0.1]} />
      <M g={plane} m={m.tin} p={[0, 3.5, 0]} s={[12, 8, 1]} r={[PI / 2, 0, 0]} />
      {[-2.5, 0, 2.5].map((z) => (
        <M key={z} g={box} m={m.lamp} p={[0, 3.44, z]} s={[3, 0.06, 0.5]} />
      ))}
      <M g={plane} m={m.screen} p={[0, 2.0, -3.93]} s={[7, 2.6, 1]} sh={false} rc={false} />
      <M g={box} m={m.gold} p={[0, 3.35, -3.92]} s={[7.3, 0.12, 0.06]} />
      <M g={box} m={m.gold} p={[0, 0.65, -3.92]} s={[7.3, 0.12, 0.06]} />
      <M g={box} m={m.gold} p={[-3.6, 2.0, -3.92]} s={[0.12, 2.8, 0.06]} />
      <M g={box} m={m.gold} p={[3.6, 2.0, -3.92]} s={[0.12, 2.8, 0.06]} />
      {stars.map(([x, y, r], i) => (
        <M key={i} g={circ} m={m.star} p={[x, y, -3.92]} s={[r, r, 1]} sh={false} rc={false} />
      ))}
      <M g={circ} m={m.planet} p={[2.2, 2.4, -3.92]} s={[0.55, 0.55, 1]} sh={false} rc={false} />
      <M g={box} m={m.planetRing} p={[2.2, 2.4, -3.91]} s={[1.3, 0.06, 0.02]} r={[0, 0, 0.4]} sh={false} rc={false} />
      <M g={box} m={m.wallD} p={[0, 0.15, -1.5]} s={[3.2, 0.3, 2.6]} />
      <M g={box} m={m.gold} p={[0, 0.3, -0.22]} s={[3.2, 0.04, 0.06]} />
      <M g={box} m={m.sign} p={[0, 2.9, 3.94]} s={[2.6, 0.95, 0.05]} sh={false} rc={false} />
      <CommandChair m={m} p={[0, 0.3, -1.5]} ry={PI} />
      <ControlPanel m={m} p={[-3.2, 0, -3.2]} ry={0.5} />
      <ControlPanel m={m} p={[3.2, 0, -3.2]} ry={-0.5} />
      <WallConsole m={m} p={[-5.875, 0, 0.5]} ry={PI / 2} />
      <WallConsole m={m} p={[5.875, 0, 0.5]} ry={-PI / 2} />
      <CrewSeat m={m} p={[-1.6, 0, 0.8]} ry={0.3} />
      <CrewSeat m={m} p={[1.6, 0, 0.8]} ry={-0.3} />
    </group>
  );
};
