import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawAsphalt, drawSky, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Dumpster, FireEscape, TrashCan, WallLamp, Crate} from './furniture';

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
  const floor = toon({map: drawAsphalt('#4a4c58')});
  floor.map!.wrapS = floor.map!.wrapT = THREE.RepeatWrapping;
  floor.map!.repeat.set(2, 7);
  const wall = toon({map: drawBrick('#7a3b2a', '#3d2b26')});
  wall.map!.wrapS = wall.map!.wrapT = THREE.RepeatWrapping;
  wall.map!.repeat.set(1, 3);
  const wallD = toon({map: drawBrick('#5d2f24', '#33241f')});
  wallD.map!.wrapS = wallD.map!.wrapT = THREE.RepeatWrapping;
  wallD.map!.repeat.set(1, 3);
  const sky = new THREE.MeshBasicMaterial({map: drawSky('#0b1226', '#3a2f4a'), toneMapped: false});
  const rust = toon({color: '#8a4a26'});
  const rustD = toon({color: '#5e3018'});
  const iron = toon({color: '#2e2a33'});
  const puddle = new THREE.MeshBasicMaterial({color: '#7d9bb5', toneMapped: false});
  const wood = toon({map: drawWood('#8a6a3e', {planks: 3, seed: 5})});
  const dumpster = toon({color: '#2e8b57'});
  const dumpsterD = toon({color: '#1d5c39'});
  const lampGlow = new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.8), toneMapped: true});
  const trash = toon({color: '#6a6f75'});
  const trashD = toon({color: '#4a4e54'});
  const cat = toon({color: '#14101a'});
  const brass = toon({color: '#b8864e'});
  const sign = toon({map: drawPlaque([['RUELLE', 2, '#f6e7b4'], ['SOMBRE', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#1c2438', border: '#e9b64a'})});
  const mats = {floor, wall, wallD, sky, rust, rustD, iron, puddle, wood, dumpster, dumpsterD, lampGlow, trash, trashD, cat, brass, sign};
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Cat: React.FC<{m: Mats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <M g={box} m={m.cat} p={[0, 0.18, 0]} s={[0.18, 0.36, 0.22]} />
    <M g={cyl} m={m.cat} p={[0, 0.44, 0]} s={[0.11, 0.12, 0.11]} />
    <M g={box} m={m.cat} p={[-0.05, 0.54, 0]} s={[0.04, 0.06, 0.04]} />
    <M g={box} m={m.cat} p={[0.05, 0.54, 0]} s={[0.04, 0.06, 0.04]} />
    <M g={cyl} m={m.cat} p={[0.12, 0.15, 0.08]} s={[0.03, 0.3, 0.03]} r={[0.3, 0, 0]} />
  </group>
);

export const Alley: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[4, 14, 1]} r={[-PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[-2.15, 2.5, 0]} s={[0.3, 5, 14]} />
    <M g={box} m={m.wall} p={[2.15, 2.5, 0]} s={[0.3, 5, 14]} />
    <M g={box} m={m.wallD} p={[0, 2.5, -7.15]} s={[4.6, 5, 0.3]} />
    <M g={plane} m={m.sky} p={[0, 5.6, 0]} s={[4, 1.4, 1]} sh={false} rc={false} />

    <M g={box} m={m.rust} p={[-1.97, 1.1, -4]} s={[0.06, 2.2, 1.0]} />
    <M g={box} m={m.rustD} p={[-1.96, 1.1, -4.55]} s={[0.08, 2.3, 0.08]} />
    <M g={box} m={m.rustD} p={[-1.96, 1.1, -3.45]} s={[0.08, 2.3, 0.08]} />
    <M g={box} m={m.rustD} p={[-1.96, 2.22, -4]} s={[0.08, 0.1, 1.2]} />
    <M g={box} m={m.brass} p={[-1.92, 1.05, -3.65]} s={[0.05, 0.05, 0.12]} />

    <M g={cyl} m={m.iron} p={[1.93, 2.25, 3]} s={[0.07, 4.5, 0.07]} />
    <M g={box} m={m.iron} p={[1.94, 1.2, 3]} s={[0.12, 0.08, 0.08]} />
    <M g={box} m={m.iron} p={[1.94, 3.4, 3]} s={[0.12, 0.08, 0.08]} />

    <M g={circ} m={m.puddle} p={[0.6, 0.01, -1.5]} s={[0.7, 0.5, 1]} r={[-PI / 2, 0, 0]} sh={false} />
    <M g={circ} m={m.puddle} p={[-0.9, 0.01, 1.2]} s={[0.5, 0.35, 1]} r={[-PI / 2, 0, 0]} sh={false} />
    <M g={circ} m={m.puddle} p={[0.2, 0.01, 4.5]} s={[0.9, 0.6, 1]} r={[-PI / 2, 0, 0]} sh={false} />

    <Cat m={m} p={[-1.35, 0, -5.6]} />
    <Cat m={m} p={[1.0, 0, -6.3]} />

    <Dumpster m={m} p={[1.25, 0, -5.5]} />
    <FireEscape m={m} p={[-1.85, 0, 2.0]} />
    <TrashCan m={m} p={[-1.6, 0, -1.2]} />
    <TrashCan m={m} p={[-1.55, 0, -0.4]} ry={0.6} />
    <WallLamp m={m} p={[2.0, 0, -2.0]} />
    <Crate m={m} p={[-1.45, 0, -6.2]} />
    <Crate m={m} p={[-0.75, 0, -6.35]} ry={0.4} />

    <M g={box} m={m.sign} p={[0, 3.4, -6.98]} s={[2.2, 0.8, 0.05]} sh={false} rc={false} />
  </group>
);
