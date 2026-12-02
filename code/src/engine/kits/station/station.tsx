import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawPlaque, drawClock, drawDay, drawAsphalt, drawSidewalk, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Locomotive, Bench, Luggage, Lamp} from './furniture';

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
    ground: toon({map: drawAsphalt()}),
    platform: toon({map: drawSidewalk()}),
    brick: toon({map: drawBrick()}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    iron: toon({color: '#2e2a33'}),
    steel: toon({color: '#9aa0a8'}),
    cream: toon({color: '#f4ecd2'}),
    white: toon({color: '#fdf9f6'}),
    red: toon({color: '#c8432a'}),
    green: toon({color: '#2f4f3a'}),
    brass: toon({color: '#b8864e'}),
    glass: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.25, 1.2, 1.1)}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    clock: toon({map: drawClock()}),
    sky: toon({map: drawSkyBack()}),
    sign: plq([['STATION', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Station: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.ground} p={[0, 0, 0]} s={[18, 10, 1]} r={[-PI / 2, 0, 0]} />
    <M m={m.brick} p={[0, 0.45, 1]} s={[18, 0.9, 6]} />
    <M m={m.platform} p={[0, 0.92, 1]} s={[18, 0.04, 6]} />
    <M m={m.cream} p={[0, 0.95, -1.7]} s={[18, 0.02, 0.18]} />
    {[-3.1, -4.0].map((cz) => {
      const rails = [[cz - 0.72], [cz + 0.72]].map(([z]) => <M key={z} m={m.steel} p={[0, 0.12, z]} s={[18, 0.12, 0.08]} />);
      const sleepers = Array.from({length: 30}, (_, i) => -8.7 + i * 0.6).map((x, i) => <M key={i} m={m.woodD} p={[x, 0.03, cz]} s={[0.24, 0.06, 2.0]} />);
      return <group key={cz}>{rails}{sleepers}</group>;
    })}
    <M g={plane} m={m.sky} p={[0, 3.2, 5]} s={[26, 7, 1]} r={[0, PI, 0]} />
    <M m={m.brick} p={[5.5, 2.3, 3]} s={[5, 2.8, 2]} />
    <M m={m.woodD} p={[5.5, 3.775, 3]} s={[5.6, 0.15, 2.6]} />
    <M m={m.sign} p={[5.5, 3.35, 1.96]} s={[2.6, 0.7, 0.08]} r={[0, PI, 0]} />
    <M g={plane} m={m.glass} p={[4.6, 2.3, 1.97]} s={[1.2, 1.0, 1]} r={[0, PI, 0]} />
    <M m={m.woodD} p={[4.6, 2.85, 1.97]} s={[1.4, 0.1, 0.06]} />
    <M m={m.woodD} p={[4.6, 1.75, 1.97]} s={[1.4, 0.1, 0.06]} />
    <M m={m.woodD} p={[3.95, 2.3, 1.97]} s={[0.1, 1.2, 0.06]} />
    <M m={m.woodD} p={[5.25, 2.3, 1.97]} s={[0.1, 1.2, 0.06]} />
    <M m={m.woodD} p={[6.9, 1.8, 1.97]} s={[0.9, 1.8, 0.06]} />
    <M m={m.brass} p={[7.2, 1.8, 1.92]} s={[0.08, 0.08, 0.08]} />
    <M g={cyl} m={m.iron} p={[-3, 1.9, 1.5]} s={[0.09, 2.0, 0.09]} />
    <M m={m.brass} p={[-3, 1.0, 1.5]} s={[0.4, 0.2, 0.4]} />
    <M g={cyl} m={m.brass} p={[-3, 3.3, 1.5]} s={[0.62, 0.1, 0.62]} r={[PI / 2, 0, 0]} />
    <M g={circ} m={m.clock} p={[-3, 3.3, 1.44]} s={[0.55, 0.55, 1]} r={[0, PI, 0]} sh={false} rc={false} />
    <Locomotive m={m} p={[-5, 0, -3.1]} ry={0} />
    <Bench m={m} p={[0, 0.9, 0.8]} ry={0} />
    <Bench m={m} p={[2.2, 0.9, 0.8]} ry={0} />
    <Luggage m={m} p={[1.1, 0.9, 0.3]} />
    <Luggage m={m} p={[-1.4, 0.9, 0.2]} />
    <Lamp m={m} p={[-6, 0.9, -1.2]} />
    <Lamp m={m} p={[0, 0.9, -1.2]} />
    <Lamp m={m} p={[6, 0.9, -1.2]} />
  </group>
);
