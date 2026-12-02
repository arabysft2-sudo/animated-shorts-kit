import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawAsphalt, drawPlaque, drawSign} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {ParkedCar, TicketMachine, Pillar} from './furniture';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 14), plane = new THREE.PlaneGeometry(1, 1), circ = new THREE.CircleGeometry(1, 24);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({g = box, m, p, s, r, sh = true, rc = true}) =>
  <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;
const Tb: React.FC<{a: V3; b: V3; r?: number; m: THREE.Material; sq?: boolean}> = ({a, b, r = 0.012, m, sq}) => {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
  return <mesh geometry={sq ? box : cyl} material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={sq ? [r * 2, len, r * 2] : [r, len, r]} castShadow />;
};

const PI = Math.PI;
const toon = lookToon;

export function useMats() {
  return useMemo(() => {
    const t = drawAsphalt('#55575f');
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(5, 3);
    return {
      floor: toon({map: t}),
      wall: toon({color: '#8f8b84'}),
      wallD: toon({color: '#6e6a63'}),
      conc: toon({color: '#9a968e'}),
      yellow: toon({color: '#e9b64a'}),
      white: toon({color: '#e8e4d8'}),
      lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.8, 1.4), toneMapped: true}),
      iron: toon({color: '#2e2a33'}),
      steel: toon({color: '#7d838a'}),
      doorG: toon({color: '#3f6f5a'}),
      oil: toon({color: '#1c1a22'}),
      rampM: (() => { const rt = drawAsphalt('#4a4c55'); rt.wrapS = THREE.RepeatWrapping; rt.wrapT = THREE.RepeatWrapping; rt.repeat.set(1, 1); return toon({map: rt}); })(),
      signPark: toon({map: drawPlaque([['PARKING', 2, '#f6e7b4'], ['LEVEL B1', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'})}),
      signExit: toon({map: drawSign(['EXIT'], {w: 512, h: 192, bg: '#1d6b34', fg: '#f6f1e4'})}),
      signElev: toon({map: drawPlaque([['ELEVATOR', 1, '#f6e7b4']], {w: 512, h: 192, bg: '#2e2a33', border: '#e9b64a'})}),
      signStair: toon({map: drawPlaque([['STAIRS', 1, '#f6e7b4']], {w: 512, h: 192, bg: '#2e2a33', border: '#e9b64a'})}),
      heroRed: toon({color: '#c8432a'}),
      carBlue: toon({color: '#3a5a7d'}),
      carGrey: toon({color: '#6a6a72'}),
      carTeal: toon({color: '#2f6f73'}),
      glass: toon({color: '#20242e'}),
      tyre: toon({color: '#17161c'}),
      cream: toon({color: '#f4ecd2'}),
    } as const;
  }, []);
}
export type Mats = ReturnType<typeof useMats>;

export const Garage: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[20, 12, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.wallD} p={[0, 3, 0]} s={[20, 12, 1]} r={[PI / 2, 0, 0]} />
    <M g={box} m={m.wall} p={[0, 1.5, -6]} s={[20, 3, 0.1]} />
    <M g={box} m={m.wall} p={[-10, 1.5, 0]} s={[0.1, 3, 12]} />
    <M g={box} m={m.wall} p={[10, 1.5, 0]} s={[0.1, 3, 12]} />
    <M g={box} m={m.wall} p={[-5.75, 1.5, 6]} s={[8.5, 3, 0.1]} />
    <M g={box} m={m.wall} p={[5.75, 1.5, 6]} s={[8.5, 3, 0.1]} />
    <M g={box} m={m.wall} p={[0, 2.7, 6]} s={[3, 0.6, 0.1]} />
    {[-7.5, -2.5, 2.5, 7.5].map((x) => (
      <M key={x} g={box} m={m.wallD} p={[x, 2.9, 0]} s={[0.25, 0.2, 12]} />
    ))}
    {[-5, 0, 5].flatMap((x) => [-4, 0, 4].map((z) => (
      <M key={x + ':' + z} g={box} m={m.iron} p={[x, 2.94, z]} s={[1.2, 0.06, 0.3]} />
    )))}
    {[-5, 0, 5].flatMap((x) => [-4, 0, 4].map((z) => (
      <M key={x + ':' + z} g={box} m={m.lamp} p={[x, 2.90, z]} s={[1.1, 0.04, 0.22]} />
    )))}
    {[-4, 0, 4].map((z) => (
      <M key={'l' + z} g={box} m={m.white} p={[-9.5, 0.01, z]} s={[0.08, 0.01, 3.9]} />
    ))}
    {[-4, 0, 4].map((z) => (
      <M key={'l2' + z} g={box} m={m.white} p={[-7.7, 0.01, z]} s={[0.08, 0.01, 3.9]} />
    ))}
    {[-4, 0].map((z) => (
      <M key={'r' + z} g={box} m={m.yellow} p={[7.7, 0.01, z]} s={[0.08, 0.01, 3.9]} />
    ))}
    {[-4, 0].map((z) => (
      <M key={'r2' + z} g={box} m={m.yellow} p={[9.5, 0.01, z]} s={[0.08, 0.01, 3.9]} />
    ))}
    <M g={box} m={m.rampM} p={[8.4, 0.62, 4.0]} s={[3, 0.15, 4]} r={[-0.3, 0, 0]} />
    <M g={box} m={m.yellow} p={[6.95, 0.62, 4.0]} s={[0.15, 0.3, 4]} r={[-0.3, 0, 0]} />
    <M g={box} m={m.yellow} p={[9.85, 0.62, 4.0]} s={[0.15, 0.3, 4]} r={[-0.3, 0, 0]} />
    <M g={box} m={m.iron} p={[-6, 1.1, -5.93]} s={[1.7, 2.2, 0.12]} />
    <M g={box} m={m.steel} p={[-6.35, 1.0, -5.86]} s={[0.68, 2.0, 0.06]} />
    <M g={box} m={m.steel} p={[-5.65, 1.0, -5.86]} s={[0.68, 2.0, 0.06]} />
    <M g={box} m={m.heroRed} p={[-5.0, 1.2, -5.9]} s={[0.12, 0.18, 0.05]} />
    <M g={box} m={m.signElev} p={[-6, 2.45, -5.92]} s={[1.4, 0.5, 0.05]} />
    <M g={box} m={m.doorG} p={[6, 1.05, -5.93]} s={[1.0, 2.1, 0.08]} />
    <M g={box} m={m.yellow} p={[6.35, 1.05, -5.86]} s={[0.05, 0.25, 0.06]} />
    <M g={box} m={m.signStair} p={[6, 2.45, -5.92]} s={[1.2, 0.45, 0.05]} />
    <M g={box} m={m.signPark} p={[0, 2.5, -5.92]} s={[2.6, 0.95, 0.05]} />
    <M g={box} m={m.signExit} p={[0, 2.7, 5.92]} s={[1.6, 0.6, 0.05]} />
    {[[ -8.6, 0.2, 0.5 ], [ -8.6, 4.2, 0.35 ], [ 8.6, -4.2, 0.4 ]].map(([x, z, r]) => (
      <M key={[x, z].join(',')} g={circ} m={m.oil} p={[x, 0.006, z]} s={[r, r, 1]} r={[-PI / 2, 0, 0]} sh={false} rc={false} />
    ))}
    {[-4, 4].flatMap((x) => [-4, 0, 4].map((z) => (
      <Pillar key={[x, z].join(',')} m={m} p={[x, 0, z]} />
    )))}
    <ParkedCar m={m} p={[-8.6, 0, 0]} hero />
    <ParkedCar m={m} p={[-8.6, 0, -4]} color={m.carBlue} />
    <ParkedCar m={m} p={[-8.6, 0, 4]} color={m.carTeal} />
    <ParkedCar m={m} p={[8.6, 0, -4]} color={m.carGrey} />
    <ParkedCar m={m} p={[8.6, 0, 0]} color={m.carBlue} />
    <TicketMachine m={m} p={[-4.5, 0, -5.2]} />
  </group>
);
