import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawPlaque, drawClock, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {NewsDesk, StudioCamera, StudioLight, GuestChair} from './furniture';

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
    floor: wd('#3a2c22', {planks: 4, seed: 1}),
    wall: toon({color: '#2f3a44'}),
    wallD: toon({color: '#232c34'}),
    ceil: toon({color: '#1e242a'}),
    wood: wd('#6e4a2c', {planks: 4, seed: 1}),
    woodD: wd('#4a2c18', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    sheet: toon({color: '#fdf9f6'}),
    red: toon({color: '#c8432a'}),
    redGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 0.35, 0.25), toneMapped: true}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: toon({color: '#3a4a5a'}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    screen: new THREE.MeshBasicMaterial({map: drawSkyBack(), color: new THREE.Color(1.05, 1.0, 0.95)}),
    onair: plq([['ON AIR', 1, '#fdf6e0']], {w: 1024, h: 256, bg: '#b2391f', border: '#fdf6e0', rivets: true}),
    sign: plq([['STUDIO', 2, '#f6e7b4'], ['RADIO · TELEVISION', 0.8, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Studio: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M m={m.wall} p={[0, 2, -4.5]} s={[12, 4, 0.1]} />
    <M m={m.wall} p={[-3.6, 2, 4.5]} s={[4.8, 4, 0.1]} />
    <M m={m.wall} p={[3.6, 2, 4.5]} s={[4.8, 4, 0.1]} />
    <M m={m.wall} p={[0, 3.6, 4.5]} s={[2.4, 0.8, 0.1]} sh={false} />
    <M m={m.wallD} p={[-6, 2, 0]} s={[0.1, 4, 9]} />
    <M m={m.wallD} p={[6, 2, 0]} s={[0.1, 4, 9]} />
    <M g={plane} m={m.ceil} p={[0, 4, 0]} s={[12, 9, 1]} r={[PI / 2, 0, 0]} sh={false} rc={false} />
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[12, 9, 1]} r={[-PI / 2, 0, 0]} sh={false} />
    {[-3, 0, 3].map(x => (
      <group key={x}>
        <M m={m.iron} p={[x, 3.99, 0]} s={[1.8, 0.08, 1.1]} sh={false} rc={false} />
        <M g={plane} m={m.lamp} p={[x, 3.94, 0]} s={[1.6, 0.9, 1]} r={[PI / 2, 0, 0]} sh={false} rc={false} />
      </group>
    ))}
    {[-4.5, -1.5, 1.5, 4.5].map(x => <M key={x} m={m.woodD} p={[x, 3.9, 0]} s={[0.14, 0.2, 9]} sh={false} rc={false} />)}
    <M g={plane} m={m.screen} p={[0, 2.1, -4.44]} s={[7, 2.6, 1]} sh={false} rc={false} />
    <M m={m.onair} p={[0, 3.55, -4.4]} s={[2.2, 0.5, 0.04]} sh={false} rc={false} />
    <M m={m.sign} p={[0, 3.0, 4.42]} s={[2.4, 0.8, 0.04]} sh={false} rc={false} />
    <M g={circ} m={m.clock} p={[-5.94, 2.9, 0]} s={[0.3, 0.3, 1]} r={[0, PI / 2, 0]} sh={false} rc={false} />
    <NewsDesk m={m} p={[0, 0, -3.0]} />
    <StudioCamera m={m} p={[-2.2, 0, 0.6]} ry={0.35} />
    <StudioCamera m={m} p={[2.2, 0, 0.6]} ry={-0.35} />
    <StudioLight m={m} p={[-4.5, 0, -1.5]} />
    <StudioLight m={m} p={[4.5, 0, -1.5]} />
    <GuestChair m={m} p={[-1.6, 0, -2.2]} />
    <GuestChair m={m} p={[1.6, 0, -2.2]} />
  </group>
);
