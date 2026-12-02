import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawWallpaper, drawPlaque, drawTiles, drawPerson, drawSkyBack} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {Painting, DisplayCase, Statue, RopeBarrier, Bench} from './furniture';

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
    marble: toon({color: '#e8e2d4'}),
    gold: toon({color: '#d8a84a'}),
    brass: toon({color: '#b8864e'}),
    iron: toon({color: '#2e2a33'}),
    velvet: toon({color: '#8a1f2a'}),
    glassClear: new THREE.MeshBasicMaterial({color: '#cfe8f0', transparent: true, opacity: 0.25, depthWrite: false}),
    lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    portrait: toon({map: drawPerson('woman')}),
    landscape: toon({map: drawSkyBack()}),
    sign: plq([['MUSEUM', 2, '#f6e7b4']], {w: 1024, h: 384, bg: '#27493f', border: '#e9b64a'}),
    plaqueSmall: plq([['LA GIOCONDA', 2, '#241726'], ['c. 1503', 1, '#5a4636']], {w: 512, h: 256, bg: '#f2e3c0', border: '#8a5a14'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const Museum: React.FC<{m: Mats; f?: number}> = ({m}) => (
  <group>
    <M g={plane} m={m.floor} p={[0, 0, 0]} s={[14, 9, 1]} r={[-PI / 2, 0, 0]} />
    <M g={plane} m={m.cream} p={[0, 4, 0]} s={[14, 9, 1]} r={[PI / 2, 0, 0]} />
    <M m={m.wall} p={[0, 2, -4.5]} s={[14, 4, 0.1]} />
    <M m={m.wall} p={[-7, 2, 0]} s={[0.1, 4, 9]} />
    <M m={m.wall} p={[7, 2, 0]} s={[0.1, 4, 9]} />
    <M m={m.wall} p={[-4.1, 2, 4.5]} s={[5.8, 4, 0.1]} />
    <M m={m.wall} p={[4.1, 2, 4.5]} s={[5.8, 4, 0.1]} />
    <M m={m.wall} p={[0, 3.5, 4.5]} s={[2.4, 1, 0.1]} />
    <M g={box} m={m.woodD} p={[-3.5, 3.94, 0]} s={[0.12, 0.12, 9]} />
    <M g={box} m={m.woodD} p={[3.5, 3.94, 0]} s={[0.12, 0.12, 9]} />
    <M g={box} m={m.sign} p={[0, 3.5, 4.44]} s={[2.2, 0.8, 0.05]} sh={false} rc={false} />
    <M m={m.woodD} p={[0, 1.0, -4.44]} s={[14, 0.08, 0.04]} />
    <M g={cyl} m={m.brass} p={[0, 3.88, -3.6]} s={[0.12, 0.18, 0.12]} />
    <M g={circ} m={m.lamp} p={[0, 3.78, -3.6]} s={[0.1, 0.1, 1]} r={[PI / 2, 0, 0]} sh={false} />
    <M g={cyl} m={m.brass} p={[4.5, 3.88, -1.5]} s={[0.12, 0.18, 0.12]} />
    <M g={circ} m={m.lamp} p={[4.5, 3.78, -1.5]} s={[0.1, 0.1, 1]} r={[PI / 2, 0, 0]} sh={false} />
    <M g={cyl} m={m.brass} p={[-4.5, 3.88, -1.5]} s={[0.12, 0.18, 0.12]} />
    <M g={circ} m={m.lamp} p={[-4.5, 3.78, -1.5]} s={[0.1, 0.1, 1]} r={[PI / 2, 0, 0]} sh={false} />
    <Painting m={m} p={[0, 2.1, -4.42]} ry={0} kind="portrait" famous />
    <Painting m={m} p={[-6.92, 2.1, -1.5]} ry={PI / 2} kind="landscape" />
    <Painting m={m} p={[-6.92, 2.1, 1.5]} ry={PI / 2} kind="portrait" />
    <Painting m={m} p={[6.92, 2.1, -1.5]} ry={-PI / 2} kind="landscape" />
    <Painting m={m} p={[6.92, 2.1, 1.5]} ry={-PI / 2} kind="portrait" />
    <DisplayCase m={m} p={[-4.5, 0, -1.5]} artifact="vase" />
    <DisplayCase m={m} p={[-4.5, 0, 1.5]} artifact="scroll" />
    <Statue m={m} p={[4.5, 0, -1.5]} />
    <RopeBarrier m={m} p={[0, 0, -3.2]} />
    <Bench m={m} p={[0, 0, -1.8]} ry={PI} />
    <Bench m={m} p={[4.5, 0, 1.2]} ry={PI} />
  </group>
);
