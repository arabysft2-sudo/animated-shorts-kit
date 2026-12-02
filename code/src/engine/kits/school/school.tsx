import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawClock, drawDay, drawChalkboard, drawSign} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {StudentDesk, TeacherDesk, Blackboard, Bookshelf, Globe} from './furniture';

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
    floor: wd('#a86f3e', {planks: 4, seed: 1}),
    wall: toon({map: drawWallpaper(2)}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    sheet: toon({color: '#fdf9f6'}),
    chalk: toon({map: drawChalkboard('LESSON 1', ['A B C D E', '1 + 1 = 2', '2 x 3 = 6', 'THE CAT SAT'], {w: 1024, h: 320})}),
    red: toon({color: '#c8432a'}),
    blue: toon({color: '#3a6ea5'}),
    green: toon({color: '#2f6f4f'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sign: plq([['SCHOOL', 2, '#f6e7b4'], ['CLASSROOM', 1, '#e9b64a']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    posterA: toon({map: drawSign(['A B C', '1 2 3'], {w: 512, h: 640, bg: '#f6e7b4', fg: '#c8432a', border: '#27493f'})}),
    posterB: toon({map: drawSign(['THE SUN', 'LA TERRE'], {w: 512, h: 640, bg: '#dceaf5', fg: '#27493f', border: '#c8432a'})}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

const Win: React.FC<{m: Mats; rx: number}> = ({m, rx}) => (
  <group position={[0, 1.8, 0]} rotation={[0, rx, 0]}>
    <M g={plane} m={m.glass} p={[0, 0, 0]} s={[1.2, 1.8, 1]} />
    <M m={m.woodD} p={[0, 0.9, 0.02]} s={[1.4, 0.1, 0.04]} />
    <M m={m.woodD} p={[0, -0.9, 0.02]} s={[1.4, 0.1, 0.04]} />
    <M m={m.woodD} p={[-0.65, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M m={m.woodD} p={[0.65, 0, 0.02]} s={[0.1, 1.8, 0.04]} />
    <M m={m.red} p={[-0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
    <M m={m.red} p={[0.72, 0, 0.03]} s={[0.2, 1.8, 1]} />
  </group>
);

export const School: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[10, 7, 1]} r={[-PI / 2, 0, 0]} />

    <M m={m.wall} p={[0, 1.7, -3.5]} s={[10, 3.4, 0.1]} />
    <M m={m.wall} p={[-5, 1.7, 0]} s={[0.1, 3.4, 7]} />
    <M m={m.wall} p={[5, 1.7, 0]} s={[0.1, 3.4, 7]} />
    <M m={m.wall} p={[-1.2, 1.7, 3.5]} s={[7.6, 3.4, 0.1]} />
    <M m={m.wall} p={[4.4, 1.7, 3.5]} s={[1.2, 3.4, 0.1]} />
    <M m={m.wall} p={[3.2, 2.8, 3.5]} s={[1.2, 1.2, 0.1]} />

    <M m={m.woodD} p={[3.2, 1.1, 3.44]} s={[1.1, 2.2, 0.06]} />
    <M m={m.brass} p={[2.75, 1.05, 3.4]} s={[0.06, 0.06, 0.06]} />

    <M g={plane} m={m.cream} p={[0, 3.4, 0]} s={[10, 7, 1]} r={[PI / 2, 0, 0]} />
    <M m={m.woodD} p={[-3, 3.35, 0]} s={[0.12, 0.12, 7]} />
    <M m={m.woodD} p={[0, 3.35, 0]} s={[0.12, 0.12, 7]} />
    <M m={m.woodD} p={[3, 3.35, 0]} s={[0.12, 0.12, 7]} />

    <group position={[-4.94, 0, -1.5]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[-4.94, 0, 1.5]}>
      <Win m={m} rx={PI / 2} />
    </group>
    <group position={[4.94, 0, -1.5]}>
      <Win m={m} rx={-PI / 2} />
    </group>
    <group position={[4.94, 0, 1.5]}>
      <Win m={m} rx={-PI / 2} />
    </group>

    <Blackboard m={m} p={[0, 0, -3.44]} />

    <M g={circ} m={m.clock} p={[3.6, 2.8, -3.44]} s={[0.3, 0.3, 1]} sh={false} rc={false} />

    <M g={plane} m={m.posterA} p={[-3.6, 1.9, -3.44]} s={[1.0, 1.3, 1]} />
    <M g={plane} m={m.posterB} p={[3.6, 1.8, -3.44]} s={[1.0, 1.3, 1]} />

    <M g={box} m={m.sign} p={[0, 2.6, 3.42]} s={[2.2, 0.7, 0.05]} sh={false} rc={false} />

    <TeacherDesk m={m} p={[0, 0, -2.55]} />

    {[-0.3, 1.1, 2.5].map((z, i) =>
      [-2.6, 0, 2.6].map((x, j) => (
        <StudentDesk key={i + '-' + j} m={m} p={[x, 0, z]} />
      ))
    )}

    <Bookshelf m={m} p={[-4.72, 0, -2.8]} ry={PI / 2} />
    <Globe m={m} p={[-3.9, 0, -2.9]} />
  </group>
);
