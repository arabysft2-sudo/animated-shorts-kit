import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawAsphalt, drawSidewalk, drawSkyBack, drawDay, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {House, Tree, Lamp, Bicycle, Mailbox} from './furniture';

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
  const br = (c: string, rx = 1, ry = 1) => { const t = drawBrick(c); t.repeat.set(rx, ry); return toon({map: t}); };
  const mats = {
    asphalt: toon({map: drawAsphalt()}),
    sidewalk: toon({map: drawSidewalk()}),
    sky: new THREE.MeshBasicMaterial({map: drawSkyBack()}),
    brick: br('#b9552f', 4, 3),
    brickB: br('#8a4a3a', 4, 3),
    brickC: br('#a86f3e', 4, 3),
    roof: toon({color: '#5a3a2e'}),
    roofB: toon({color: '#3f4a5a'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    door: toon({color: '#27493f'}),
    doorB: toon({color: '#7a2e2e'}),
    glassWarm: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.4, 0.7), toneMapped: true}),
    glassDay: new THREE.MeshBasicMaterial({map: drawDay(), color: new THREE.Color(1.1, 1.05, 1.0)}),
    lampGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    iron: toon({color: '#2e2a33'}),
    leaf: toon({color: '#4d8f5a'}),
    trunk: wd('#6e4a2a', {planks: 2, seed: 3}),
    stone: toon({color: '#9a938a'}),
    brass: toon({color: '#b8864e'}),
    red: toon({color: '#c8432a'}),
    sign: toon({map: drawPlaque([['MAPLE STREET', 2, '#f6e7b4']], {w: 1024, h: 256, bg: '#27493f', border: '#e9b64a'}), emissive: '#3a2410'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const ResidentialStreet: React.FC<{m: Mats; f?: number}> = ({m}) => {
  const fencePosts = (start: number) => Array.from({length: 6}, (_, i) => start + i * 0.8);
  const railLen = 4.0;
  return (
    <group>
      <M g={plane} m={m.asphalt} p={[0, 0, 0]} s={[16, 8, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.sidewalk} p={[0, 0.01, -1.4]} s={[16, 1.6, 1]} r={[-PI / 2, 0, 0]} />
      <M g={plane} m={m.sky} p={[0, 3.4, -5.2]} s={[20, 7, 1]} sh={false} rc={false} />

      <House m={m} p={[0, 0, -3.1]} brick={m.brick} roof={m.roof} lit door={m.door} />
      <House m={m} p={[-5.2, 0, -3.1]} brick={m.brickB} roof={m.roofB} door={m.doorB} />
      <House m={m} p={[5.2, 0, -3.1]} brick={m.brickC} roof={m.roof} door={m.door} />

      {[
        ...fencePosts(-7.4),
        ...fencePosts(3.4),
      ].map((x) => (
        <group key={x}>
          <M g={box} m={m.woodD} p={[x, 0.45, -2.1]} s={[0.08, 0.9, 0.08]} />
        </group>
      ))}
      <M g={box} m={m.wood} p={[-5.4, 0.35, -2.1]} s={[railLen, 0.06, 0.08]} />
      <M g={box} m={m.wood} p={[-5.4, 0.70, -2.1]} s={[railLen, 0.06, 0.08]} />
      <M g={box} m={m.wood} p={[5.4, 0.35, -2.1]} s={[railLen, 0.06, 0.08]} />
      <M g={box} m={m.wood} p={[5.4, 0.70, -2.1]} s={[railLen, 0.06, 0.08]} />

      <M g={box} m={m.stone} p={[-1.15, 0.25, -1.5]} s={[1.3, 0.5, 0.3]} />
      <M g={box} m={m.stone} p={[1.15, 0.25, -1.5]} s={[1.3, 0.5, 0.3]} />
      <M g={plane} m={m.sidewalk} p={[0, 0.02, -1.85]} s={[1.0, 0.7, 1]} r={[-PI / 2, 0, 0]} />

      <M g={box} m={m.sign} p={[7.0, 2.6, -0.6]} s={[1.6, 0.4, 0.05]} />
      <Tb a={[7.0, 0, -0.6]} b={[7.0, 2.4, -0.6]} r={0.03} m={m.iron} />

      <Tree m={m} p={[-6.9, 0, -1.3]} />
      <Tree m={m} p={[6.9, 0, -1.6]} />
      <Lamp m={m} p={[3.4, 0, -0.4]} />
      <Lamp m={m} p={[-3.4, 0, -0.4]} />
      <Bicycle m={m} p={[-1.7, 0, -1.9]} ry={0.15} />
      <Mailbox m={m} p={[1.9, 0, -1.5]} />
    </group>
  );
};
