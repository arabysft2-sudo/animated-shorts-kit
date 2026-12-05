// The Abilene looks: one hot Texas day, three places. All day; the cafeteria is a warm interior.
// The film is a single look set (no day/night pair): each shot names its look directly.
import * as THREE from 'three';
import { Grade } from '../../engine/core';
import { SUN_DIR } from './world';

export type EnvKind = 'day' | 'warm';

/** The sky dome (engine/sky.ts's uniforms). */
export interface SkyLook { top: string; horizon: string; bottom: string; clouds: number; cloudCol: string; stars: number; moon: number; bands: number }
export interface Look {
  hemiSky: string; hemiGround: string; hemi: number;
  envKind: EnvKind; env: number;
  key: number; keyColor: string; keyDir: THREE.Vector3;
  fog: string; fogDensity: number; clear: string;
  tint: [number, number, number];
  ink: number; bloom: number; bloomThreshold: number;
  grade: Partial<Grade>;
  shadow: [number, number, number];
  sky: SkyLook;
  lamp: number;
}
/** The balcony at noon: a blazing sun, pale blue haze, the cast in full light. */
export const BALCONY: Look = {
  hemiSky: '#cfe8f4', hemiGround: '#8a7a5a', hemi: 1.2, envKind: 'day', env: 0.9,
  key: 3.0, keyColor: '#fff2d8', keyDir: SUN_DIR,
  fog: '#cfe0ea', fogDensity: 0.004, clear: '#a8d0e8', tint: [1, 1, 1],
  ink: 0.5, bloom: 0.15, bloomThreshold: 1.2,
  grade: { exposure: 1.05, lift: 0.06, gain: 1.0, sat: 1.1, contrast: 1.02 },
  shadow: [0, 0, 14],
  sky: { top: '#2a7fd0', horizon: '#a8d4ea', bottom: '#cfe0ea', clouds: 0.35, cloudCol: '#ffffff', stars: 0, moon: 0, bands: 0 },
  lamp: 0,
};
/** The desert road: the same sun through a dust haze, everything warmer and paler. */
export const ROAD: Look = {
  hemiSky: '#e8d8b0', hemiGround: '#8a7048', hemi: 1.15, envKind: 'day', env: 0.85,
  key: 2.8, keyColor: '#ffe8c0', keyDir: SUN_DIR,
  fog: '#e0d0a8', fogDensity: 0.011, clear: '#e8d8b0', tint: [1.02, 0.98, 0.92],
  ink: 0.5, bloom: 0.15, bloomThreshold: 1.2,
  grade: { exposure: 1.02, lift: 0.07, gain: 1.0, sat: 1.05, contrast: 1.0 },
  shadow: [0, 14, 20],
  sky: { top: '#3a8ad0', horizon: '#e8d8a8', bottom: '#e0d0a8', clouds: 0.25, cloudCol: '#fff8e8', stars: 0, moon: 0, bands: 0 },
  lamp: 0,
};
/** The cafeteria interior by day: sun through the window, warm pendant lamps, plum shadows. */
export const CAFE: Look = {
  hemiSky: '#7a5a42', hemiGround: '#2a1e16', hemi: 0.5, envKind: 'warm', env: 0.5,
  key: 1.2, keyColor: '#ffe0b0', keyDir: SUN_DIR,
  fog: '#4a3226', fogDensity: 0.01, clear: '#4a3226', tint: [1.03, 0.97, 0.9],
  ink: 0.8, bloom: 0.3, bloomThreshold: 1.1,
  grade: { exposure: 1.0, lift: 0.1, gain: 1.0, sat: 1.05, contrast: 1.0 },
  shadow: [-15, 0, 10],
  sky: { top: '#2a7fd0', horizon: '#a8d4ea', bottom: '#cfe0ea', clouds: 0.35, cloudCol: '#ffffff', stars: 0, moon: 0, bands: 0 },
  lamp: 1,
};

/** The film-wide trim, multiplied onto every shot's grade in frame(). */
export const TRIM: Partial<Grade> = { exposure: 1, gamma: 1, lift: 1, contrast: 1, sat: 1 };

/** The image-based light (soft fill and gloss on every surface): a gradient sky with a glow where the sun is. */
export function skyLight(renderer: THREE.WebGLRenderer) {
  const env = (top: string, horizon: string, ground: string, glows: [THREE.Vector3, string, number, number][]) => {
    const s = new THREE.Scene();
    const dome = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { uTop: { value: new THREE.Color(top) }, uHor: { value: new THREE.Color(horizon) }, uGround: { value: new THREE.Color(ground) } },
      vertexShader: /* glsl */ `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `uniform vec3 uTop, uHor, uGround; varying vec3 vDir;
        void main(){ float y = normalize(vDir).y;
          vec3 c = y > 0.0 ? mix(uHor, uTop, pow(y, 0.55)) : mix(uHor, uGround, smoothstep(0.0, 0.12, -y));
          gl_FragColor = vec4(c, 1.0); }`,
    });
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), dome));
    for (const [dir, color, size, i] of glows) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(i) }));
      m.position.copy(dir).setLength(40);
      s.add(m);
    }
    const pm = new THREE.PMREMGenerator(renderer);
    const tex = pm.fromScene(s, 0.02).texture;
    pm.dispose();
    return tex;
  };
  return {
    day: env('#4a9ad8', '#e2f0f8', '#6a7458', [[SUN_DIR, '#fff2d8', 4, 3.0]]),
    warm: env('#3a2418', '#7a4a28', '#20140e', [[new THREE.Vector3(0, 0.6, 0), '#ffb066', 6, 3.0], [new THREE.Vector3(1, 0.3, 0.3), '#ffc27a', 4, 2.0], [new THREE.Vector3(-1, 0.3, -0.4), '#ffb066', 4, 2.0]]),
  };
}
