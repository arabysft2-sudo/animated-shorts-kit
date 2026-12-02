import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawBrick, drawAsphalt, drawSidewalk, drawSky, drawPlaque} from '../../look/draw';
import {V, type V3} from '../../core/clock';
import {FuelPump, CanopyLight, ShopCounter, ParkedCar, Bollard} from './furniture';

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
    concrete: toon({map: drawSidewalk()}),
    asphalt: toon({map: drawAsphalt()}),
    sky: new THREE.MeshBasicMaterial({map: drawSky('#0a1030', '#27406e')}),
    canopy: toon({color: '#c8432a'}),
    canopyUnder: toon({color: '#f4ecd2'}),
    column: toon({color: '#2e2a33'}),
    brick: br('#8a4a3a', 3, 2),
    roof: toon({color: '#3f4a5a'}),
    wood: wd('#a86f3e', {planks: 4, seed: 1}),
    woodD: wd('#6e3b22', {planks: 3, seed: 2}),
    cream: toon({color: '#f4ecd2'}),
    glassWarm: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.4, 0.7), toneMapped: true}),
    lampGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.5, 0.9), toneMapped: true}),
    iron: toon({color: '#2e2a33'}),
    pumpRed: toon({color: '#c8432a'}),
    pumpWhite: toon({color: '#f2efe6'}),
    carBlue: toon({color: '#2f5d8a'}),
    carGlass: toon({color: '#1c2a3a'}),
    tire: toon({color: '#1a1a1e'}),
    sign: toon({map: drawPlaque([['GAS STATION', 2, '#f6e7b4'], ['24 HOURS', 1, '#e9b64a']], {w: 1024, h: 768, bg: '#27493f', border: '#e9b64a'}), emissive: '#3a2410'}),
    shopSign: toon({map: drawPlaque([['SHOP', 2, '#f6e7b4']], {w: 512, h: 256, bg: '#7a2e2e', border: '#e9b64a'}), emissive: '#3a2410'}),
  };
  return mats;
}, []);
type Mats = ReturnType<typeof useMats>;
export {useMats};
export type {Mats};

export const GasStation: React.FC<{m: Mats; f?: number}> = ({m}) => {
  const stars: [number, number][] = [[-6,7],[4,8],[-4,7.5],[6,7.2],[-5.5,6.8],[5.5,6.6],[-3.5,8.2],[3.5,7.8],[-6.5,8.2],[6.5,7.4]];
  const cols: [number, number][] = [[-4.5,-4],[4.5,-4],[-4.5,0],[4.5,0]];
  const Frame: React.FC<{p: V3; s: V3}> = ({p, s}) => <M g={box} m={m.woodD} p={p} s={s} sh={false} rc={false} />;
  return (
    <group>
      <M g={plane} m={m.concrete} p={[0,0,0]} s={[16,12,1]} r={[-PI/2,0,0]} />
      <M g={plane} m={m.asphalt} p={[0,0.01,5]} s={[16,2,1]} r={[-PI/2,0,0]} />
      <M g={plane} m={m.sky} p={[0,4,-6.2]} s={[22,9,1]} sh={false} rc={false} />
      <M g={circ} m={m.lampGlow} p={[6,6.5,-6.1]} s={[0.5,0.5,1]} sh={false} rc={false} />
      {stars.map(([x,y]) => <M key={`${x},${y}`} g={circ} m={m.lampGlow} p={[x,y,-6.1]} s={[0.05,0.05,1]} sh={false} rc={false} />)}
      <M g={box} m={m.canopy} p={[0,4.6,-2]} s={[10,0.25,5]} />
      <M g={box} m={m.pumpRed} p={[0,4.42,0.52]} s={[10,0.3,0.08]} />
      <M g={plane} m={m.canopyUnder} p={[0,4.47,-2]} s={[9.6,4.6,1]} r={[PI/2,0,0]} />
      {cols.map(([x,z]) => <M key={`${x},${z}`} g={cyl} m={m.column} p={[x,2.25,z]} s={[0.12,4.5,0.12]} />)}
      <M g={box} m={m.concrete} p={[-2.5,0.1,-2]} s={[2.2,0.2,1.0]} />
      <M g={box} m={m.concrete} p={[2.5,0.1,-2]} s={[2.2,0.2,1.0]} />
      <FuelPump m={m} p={[-3.1,0.2,-2]} />
      <FuelPump m={m} p={[-1.9,0.2,-2]} />
      <FuelPump m={m} p={[1.9,0.2,-2]} />
      <FuelPump m={m} p={[3.1,0.2,-2]} />
      <CanopyLight m={m} p={[-2.5,4.45,-2]} />
      <CanopyLight m={m} p={[2.5,4.45,-2]} />
      <Bollard m={m} p={[-3.8,0,-1.4]} />
      <Bollard m={m} p={[-1.2,0,-1.4]} />
      <Bollard m={m} p={[1.2,0,-1.4]} />
      <Bollard m={m} p={[3.8,0,-1.4]} />
      <M g={box} m={m.brick} p={[6,1.5,-6]} s={[3,3,0.1]} />
      <M g={box} m={m.brick} p={[4.5,1.5,-4.8]} s={[0.1,3,2.4]} />
      <M g={box} m={m.brick} p={[7.5,1.5,-4.8]} s={[0.1,3,2.4]} />
      <M g={box} m={m.brick} p={[5.35,1.5,-3.6]} s={[1.7,3,0.1]} />
      <M g={plane} m={m.glassWarm} p={[5.35,1.6,-3.54]} s={[1.2,1.2,1]} sh={false} rc={false} />
      <Frame p={[5.35,2.2,-3.53]} s={[1.2,0.1,0.08]} />
      <Frame p={[5.35,1.0,-3.53]} s={[1.2,0.1,0.08]} />
      <Frame p={[4.75,1.6,-3.53]} s={[0.1,1.2,0.08]} />
      <Frame p={[5.95,1.6,-3.53]} s={[0.1,1.2,0.08]} />
      <M g={box} m={m.brick} p={[7.2,1.5,-3.6]} s={[0.6,3,0.1]} />
      <M g={box} m={m.brick} p={[6.55,2.6,-3.6]} s={[0.7,0.8,0.1]} />
      <M g={plane} m={m.glassWarm} p={[6.55,1.1,-3.54]} s={[0.6,2.1,1]} sh={false} rc={false} />
      <M g={box} m={m.roof} p={[6,3.1,-4.8]} s={[3.4,0.2,2.8]} />
      <M g={box} m={m.shopSign} p={[6,3.45,-3.5]} s={[1.6,0.4,0.05]} />
      <ShopCounter m={m} p={[5.35,0,-4.6]} />
      <M g={cyl} m={m.iron} p={[-6.8,3.7,-4.5]} s={[0.09,7.4,0.09]} />
      <M g={box} m={m.sign} p={[-6.8,6.2,-4.5]} s={[1.8,2.4,0.12]} />
      <ParkedCar m={m} p={[0.5,0,2.8]} ry={0.25} />
    </group>
  );
};
