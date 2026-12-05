// The Abilene sets: a Texas house balcony (dominoes, fan, juice), a desert road with a 1958 Buick,
// and a cafeteria in Abilene. All three live in one scene, spaced apart; the camera cuts between them.
// Units are metres, y is up, fronts face +z (the camera mostly looks towards -z).
import * as THREE from 'three';
import { boxUVs, canvasTexture, paint, planeUVs } from '../../engine/paint';
import { rng } from '../../engine/util';

const R = rng(41); // every random choice comes from a seed: each Remotion worker builds the same set
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------- the spots the shots use
/** The domino table's centre, on the balcony. */
export const TABLE = V(0, 0, 0.3);
/** Jerry's chair (west side of the table), the wife's (east), father-in-law's (north), mother-in-law's (south). */
export const SEAT_JERRY = V(-1.35, 0, 0.55);
export const SEAT_WIFE = V(1.35, 0, 0.55);
export const SEAT_FATHER = V(-0.55, 0, -0.95);
export const SEAT_MOTHER = V(0.65, 0, -0.95);
/** The standing fan, facing the table. */
export const FAN = V(2.9, 0, -1.6);
/** The road sign by the desert road. */
export const SIGN = V(8.5, 0, 11.2);
/** The Buick's home on the road (it drives along x in the road shots). */
export const CAR_HOME = V(0, 0, 14);
/** The cafeteria table the four sit at. */
export const CAFE_TABLE = V(-15, 0, 0.6);
export const CAFE_SEAT_JERRY = V(-16.35, 0, 0.85);
export const CAFE_SEAT_WIFE = V(-13.65, 0, 0.85);
export const CAFE_SEAT_FATHER = V(-15.55, 0, -0.65);
export const CAFE_SEAT_MOTHER = V(-14.45, 0, -0.65);
/** Towards the sun (the day's key light): high, front right, so the balcony front is lit and shadows fall back left. */
export const SUN_DIR = V(0.5, 0.78, 0.42).normalize();
/** Where the sun's disc hangs in the sky (the moon slot, unused by day: moon is 0 in every look). */
export const MOON_SKY = V(-0.285, 0.31, -0.905).normalize();

/** A mesh that casts and takes shadows, added to a parent at (x, y, z). */
function mesh(g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], parent: THREE.Object3D, x = 0, y = 0, z = 0, shadow = true) {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = shadow;
  o.receiveShadow = true;
  parent.add(o);
  return o;
}
/** A box with UVs in metres, so a painted surface keeps its real size on any box (paint.ts's boxUVs). */
function box(w: number, h: number, d: number, m: THREE.Material | THREE.Material[], parent: THREE.Object3D, x: number, y: number, z: number) {
  const g = new THREE.BoxGeometry(w, h, d);
  boxUVs(g, w, h, d, R);
  return mesh(g, m, parent, x, y, z);
}
/** A flat board with painted text on it (signs, menu): drawn once on a canvas, so the words are part of the set. */
function textBoard(w: number, h: number, draw: (c: CanvasRenderingContext2D, W: number, H: number) => void) {
  const tex = canvasTexture(512, Math.round((512 * h) / w), (c) => draw(c, 512, Math.round((512 * h) / w)));
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 });
}

export interface World {
  /** the cafeteria's warm pendant light (on in CAFE, off elsewhere: Look.lamp) */
  lampLight: THREE.PointLight;
  /** the pendant lamp's glass and the cafeteria window's: their glow follows Look.lamp */
  lampGlass: THREE.MeshStandardMaterial;
  windowGlass: THREE.MeshStandardMaterial;
  /** the standing fan's blades: the film spins them in the balcony shots */
  fanBlades: THREE.Group;
  /** the Buick: the film drives it along the road */
  car: THREE.Group;
  /** its four wheels: the film spins them while it drives */
  wheels: THREE.Mesh[];
  /** the dust-storm clouds: the film drifts them in the road shots */
  dust: THREE.Group;
  /** one domino tile on the table: the film slides it when Jerry plays */
  domino: THREE.Mesh;
}

export function buildWorld(scene: THREE.Scene): World {
  const root = new THREE.Group();
  scene.add(root);

  // ---------------- the ground: sand to the horizon, a dirt road, a wooden balcony floor
  const sandG = new THREE.PlaneGeometry(400, 400);
  planeUVs(sandG, 400, 400);
  sandG.rotateX(-Math.PI / 2);
  mesh(sandG, paint('slabs', { base: '#d9b878', seed: 3, grime: 0.25 }), root, 0, 0, 0, false);
  // the dirt road: a long packed strip along x at z = 14, with darker wheel ruts
  const roadG = new THREE.PlaneGeometry(80, 4.2);
  planeUVs(roadG, 80, 4.2);
  roadG.rotateX(-Math.PI / 2);
  mesh(roadG, paint('slabs', { base: '#a8875a', seed: 4, grime: 0.4 }), root, 0, 0.02, 14, false);
  const rutM = new THREE.MeshStandardMaterial({ color: '#8a6a44', roughness: 1 });
  for (const z of [13.3, 14.7]) {
    const rut = mesh(new THREE.PlaneGeometry(80, 0.35), rutM, root, 0, 0.035, z, false);
    rut.rotation.x = -Math.PI / 2;
  }

  // ---------------- far mesas, low and flat-topped, so the horizon is Texas, not a bare line
  const mesaM = paint('stone', { base: '#c08a5e', seed: 21, grime: 0.2 });
  const mesaM2 = paint('stone', { base: '#a86a48', seed: 22, grime: 0.2 });
  for (const [x, z, w, h, d, m] of [[-55, -70, 34, 9, 10, mesaM], [25, -85, 46, 13, 12, mesaM2], [80, -55, 26, 7, 9, mesaM], [-110, -40, 30, 8, 10, mesaM2], [110, -90, 40, 11, 11, mesaM]] as [number, number, number, number, number, THREE.Material][]) {
    box(w, h, d, m, root, x, h / 2 - 0.5, z);
  }

  // ---------------- the house + balcony: plaster wall, door, window, wooden floor, railing, roof
  const house = new THREE.Group();
  root.add(house);
  const plaster = paint('plaster', { base: '#f0e0c0', seed: 7, grime: 0.2 });
  const wood = paint('wood', { base: '#8a5f38', seed: 10, grime: 0.1 });
  const woodDark = paint('wood', { base: '#5f4126', seed: 11, grime: 0 });
  const trim = new THREE.MeshStandardMaterial({ color: '#2f6a4a', roughness: 0.6 }); // green painted frames
  box(11, 3.6, 0.4, plaster, house, 0, 1.8, -3.2); // the back wall
  box(11, 0.5, 0.5, paint('brick', { base: '#9a5040', seed: 8, grime: 0.2 }), house, 0, 0.25, -3.2); // plinth
  // the balcony floor: wooden planks, proud of the wall
  const floorG = new THREE.PlaneGeometry(11, 6.4);
  planeUVs(floorG, 11, 6.4);
  floorG.rotateX(-Math.PI / 2);
  mesh(floorG, paint('wood', { base: '#a8764a', seed: 12, grime: 0.15 }), root, 0, 0.04, 0, false);
  // the roof over the balcony, on four posts
  const roof = box(11.6, 0.18, 7.2, paint('tiles', { base: '#8a4a3a', seed: 9, grime: 0, rotate: true }), house, 0, 3.7, 0);
  roof.rotation.x = 0.08;
  for (const [x, z] of [[-5.2, 2.9], [5.2, 2.9], [-5.2, -2.9], [5.2, -2.9]] as [number, number][]) {
    box(0.22, 3.7, 0.22, woodDark, house, x, 1.85, z);
  }
  // the railing along the front and sides
  const railM = woodDark;
  box(11, 0.09, 0.09, railM, house, 0, 1.05, 3.15);
  box(0.09, 0.09, 6.3, railM, house, -5.45, 1.05, 0);
  box(0.09, 0.09, 6.3, railM, house, 5.45, 1.05, 0);
  for (let x = -5.2; x <= 5.21; x += 0.65) box(0.07, 1.0, 0.07, railM, house, x, 0.52, 3.15);
  // the door (planks in a stone frame) and the window (bright room behind)
  const stone = paint('stone', { base: '#b9b2a6', seed: 13, grime: 0.3 });
  box(1.5, 2.5, 0.14, stone, house, -3.4, 1.25, -2.98);
  box(1.14, 2.2, 0.12, wood, house, -3.4, 1.1, -2.92);
  box(1.7, 0.16, 0.6, stone, house, -3.4, 0.08, -2.7);
  const roomTex = canvasTexture(256, 256, (c) => {
    const g = c.createRadialGradient(90, 80, 8, 110, 120, 220);
    g.addColorStop(0, '#fff1d0');
    g.addColorStop(0.35, '#e8b878');
    g.addColorStop(1, '#5a3a2a');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
    c.fillStyle = '#4a3226';
    c.fillRect(0, 150, 256, 10);
    for (let i = 0; i < 5; i++) c.fillRect(30 + i * 42, 118 + (i % 2) * 8, 18, 32 - (i % 2) * 8);
  });
  const windowGlass = new THREE.MeshStandardMaterial({ map: roomTex, emissiveMap: roomTex, emissive: '#ffffff', emissiveIntensity: 0, roughness: 0.18, color: '#6a7480' });
  mesh(new THREE.PlaneGeometry(1.3, 1.2), windowGlass, house, 2.6, 1.8, -2.98, false);
  for (const [bw, bh, x, y] of [[1.52, 0.11, 2.6, 2.46], [1.52, 0.11, 2.6, 1.14], [0.11, 1.43, 1.9, 1.8], [0.11, 1.43, 3.3, 1.8], [0.06, 1.2, 2.6, 1.8], [1.3, 0.06, 2.6, 1.8]] as [number, number, number, number][])
    box(bw, bh, 0.1, trim, house, x, y, -2.94);
  box(1.7, 0.08, 0.26, stone, house, 2.6, 1.06, -2.86);
  // the thermometer on the wall (for the "40 درجة" macro): a white board, a red column, a big 40
  const thermo = textBoard(0.7, 1.1, (c, W, H) => {
    c.fillStyle = '#fdfaf2';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#141016';
    c.lineWidth = 10;
    c.strokeRect(6, 6, W - 12, H - 12);
    c.fillStyle = '#c8342a';
    c.fillRect(W / 2 - 22, H * 0.28, 44, H * 0.62);
    c.beginPath();
    c.arc(W / 2, H * 0.9, 52, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#141016';
    c.font = '900 150px CairoBlack, sans-serif';
    c.textAlign = 'center';
    c.fillText('40', W / 2, H * 0.22);
  });
  mesh(new THREE.PlaneGeometry(0.7, 1.1), thermo, house, -4.6, 1.9, -2.96, false);

  // ---------------- the domino table, four chairs, juice glasses, the fan
  const tableTop = new THREE.MeshStandardMaterial({ color: '#7a4e2c', roughness: 0.7 });
  mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.07, 24), tableTop, root, TABLE.x, 0.72, TABLE.z);
  mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.72, 12), woodDark, root, TABLE.x, 0.36, TABLE.z);
  const chairM = paint('wood', { base: '#6a4526', seed: 14, grime: 0 });
  for (const [x, z, ry] of [[SEAT_JERRY.x, SEAT_JERRY.z, Math.PI / 2], [SEAT_WIFE.x, SEAT_WIFE.z, -Math.PI / 2], [SEAT_FATHER.x, SEAT_FATHER.z, 0], [SEAT_MOTHER.x, SEAT_MOTHER.z, Math.PI]] as [number, number, number][]) {
    const ch = new THREE.Group();
    ch.position.set(x, 0, z);
    ch.rotation.y = ry;
    root.add(ch);
    box(0.5, 0.06, 0.5, chairM, ch, 0, 0.45, 0);
    box(0.5, 0.7, 0.06, chairM, ch, 0, 0.8, -0.24);
    for (const [lx, lz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] as [number, number][]) box(0.06, 0.45, 0.06, chairM, ch, lx, 0.225, lz);
  }
  // domino tiles on the table: a scattered line of white tiles, one of them the film's sliding tile
  const tileM = new THREE.MeshStandardMaterial({ color: '#fdfaf2', roughness: 0.35 });
  const dotM = new THREE.MeshStandardMaterial({ color: '#141016', roughness: 0.5 });
  const tilePositions: [number, number, number][] = [[-0.3, 0.28, 0.2], [-0.1, 0.42, -0.5], [0.15, 0.1, 0.9], [0.35, 0.35, -0.2], [0.0, 0.55, 1.2], [-0.45, 0.5, 1.0]];
  let domino: THREE.Mesh | null = null;
  tilePositions.forEach(([x, z, ry], i) => {
    const t = box(0.16, 0.025, 0.32, tileM, root, TABLE.x + x, 0.77, TABLE.z + z);
    t.rotation.y = ry;
    const line = mesh(new THREE.BoxGeometry(0.16, 0.008, 0.02), dotM, root, TABLE.x + x, 0.785, TABLE.z + z, false);
    line.rotation.y = ry;
    if (i === 0) domino = t;
  });
  // juice glasses: orange juice in small glasses, two on the table
  const juiceM = new THREE.MeshStandardMaterial({ color: '#f08a20', roughness: 0.2, transparent: true, opacity: 0.9 });
  const glassM = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.1, transparent: true, opacity: 0.35 });
  for (const [x, z] of [[-0.55, -0.25], [0.55, -0.15]] as [number, number][]) {
    mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.14, 12), glassM, root, TABLE.x + x, 0.83, TABLE.z + z, false);
    mesh(new THREE.CylinderGeometry(0.048, 0.04, 0.09, 12), juiceM, root, TABLE.x + x, 0.81, TABLE.z + z, false);
  }
  // a newspaper on the table (for the "1974" macro): Jerry Harvey's article
  const paper = textBoard(0.55, 0.4, (c, W, H) => {
    c.fillStyle = '#fdfaf2';
    c.fillRect(0, 0, W, H);
    c.fillStyle = '#141016';
    c.font = '900 64px CairoBlack, sans-serif';
    c.textAlign = 'center';
    c.fillText('مفارقة أبيلين', W / 2, H * 0.32);
    c.font = '900 52px CairoBlack, sans-serif';
    c.fillText('جيري هارفي • 1974', W / 2, H * 0.62);
    c.fillStyle = '#8a8078';
    for (let y = 0; y < 4; y++) c.fillRect(W * 0.08, H * (0.74 + y * 0.06), W * 0.84, 5);
  });
  const paperMesh = mesh(new THREE.PlaneGeometry(0.55, 0.4), paper, root, TABLE.x + 0.35, 0.765, TABLE.z - 0.35, false);
  paperMesh.rotation.x = -Math.PI / 2;
  paperMesh.rotation.z = 0.3;
  // the standing fan: a pole, a round cage, three blades the film spins
  const fanIron = new THREE.MeshStandardMaterial({ color: '#3a6a8a', roughness: 0.4, metalness: 0.4 });
  const fanG = new THREE.Group();
  fanG.position.copy(FAN);
  fanG.rotation.y = -Math.PI / 2 - 0.5; // facing the table
  root.add(fanG);
  mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.08, 16), fanIron, fanG, 0, 0.04, 0);
  mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 10), fanIron, fanG, 0, 0.6, 0);
  mesh(new THREE.SphereGeometry(0.09, 12, 8), fanIron, fanG, 0, 1.18, 0);
  const cage = mesh(new THREE.TorusGeometry(0.42, 0.02, 8, 32), fanIron, fanG, 0, 1.35, 0, false);
  cage.rotation.x = Math.PI / 2;
  const fanBlades = new THREE.Group();
  fanBlades.position.set(0, 1.35, 0.03);
  fanG.add(fanBlades);
  const bladeM = new THREE.MeshStandardMaterial({ color: '#e8e0d0', roughness: 0.5, side: THREE.DoubleSide });
  for (let i = 0; i < 3; i++) {
    const b = mesh(new THREE.BoxGeometry(0.16, 0.34, 0.015), bladeM, fanBlades, 0, 0.2, 0, false);
    b.rotation.z = (i * Math.PI * 2) / 3;
    b.position.set(Math.sin((i * Math.PI * 2) / 3) * 0.2, Math.cos((i * Math.PI * 2) / 3) * 0.2, 0);
    b.rotation.y = 0.5;
  }
  // a second small fan on a crate by the door, for the wide shots
  mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), chairM, root, -4.6, 0.25, -2.4);

  // ---------------- the road sign: "أبيلين" with an arrow, "85 كم" below
  const signTex = textBoard(1.6, 1.0, (c, W, H) => {
    c.fillStyle = '#2f6a3a';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#fdfaf2';
    c.lineWidth = 12;
    c.strokeRect(14, 14, W - 28, H - 28);
    c.fillStyle = '#fdfaf2';
    c.font = '900 130px CairoBlack, sans-serif';
    c.textAlign = 'center';
    c.fillText('أبيلين', W / 2, H * 0.42);
    c.font = '900 92px CairoBlack, sans-serif';
    c.fillText('85 كم ←', W / 2, H * 0.82);
  });
  const signG = new THREE.Group();
  signG.position.copy(SIGN);
  root.add(signG);
  mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 10), woodDark, signG, 0, 1.1, 0);
  mesh(new THREE.PlaneGeometry(1.6, 1.0), signTex, signG, 0, 2.3, 0, false);
  mesh(new THREE.BoxGeometry(1.7, 0.06, 0.06), woodDark, signG, 0, 2.82, 0);

  // ---------------- the dust storm: big soft clouds drifting at the far side of the road
  const dust = new THREE.Group();
  root.add(dust);
  const dustM = new THREE.MeshBasicMaterial({ color: '#d8c090', transparent: true, opacity: 0.28, depthWrite: false });
  const dustSeeds: [number, number, number, number][] = [[-18, 3, 26, 7], [-6, 4, 30, 9], [6, 2.5, 24, 6], [16, 4.5, 30, 8], [26, 3, 25, 7], [-26, 5, 32, 9]];
  for (const [x, y, z, r] of dustSeeds) {
    const d = mesh(new THREE.SphereGeometry(r, 16, 12), dustM, dust, x, y, z, false);
    d.scale.y = 0.45;
  }

  // ---------------- the 1958 Buick: a long teal sedan with chrome, fins and whitewalls
  const car = new THREE.Group();
  car.position.copy(CAR_HOME);
  root.add(car);
  const teal = new THREE.MeshStandardMaterial({ color: '#2a7a8a', roughness: 0.35, metalness: 0.25 });
  const tealDark = new THREE.MeshStandardMaterial({ color: '#1e5a6a', roughness: 0.4, metalness: 0.25 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#e8e8e8', roughness: 0.15, metalness: 0.9 });
  const glassDark = new THREE.MeshStandardMaterial({ color: '#1a2a33', roughness: 0.1, metalness: 0.4, transparent: true, opacity: 0.22 });
  const tyreM = new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.9 });
  const whitewallM = new THREE.MeshStandardMaterial({ color: '#f0ead8', roughness: 0.6 });
  // the body: a long low slab, a hood and a trunk with fins
  box(4.9, 0.62, 1.9, teal, car, 0, 0.62, 0);
  // the cabin is an OPEN glasshouse, not a solid box: a roof on four pillars, so the four inside are
  // visible through the open sides. (The old solid cabin + solid glass hid them completely — every
  // drive shot was an empty car.) The windshield and rear window are thin transparent panes.
  box(2.5, 0.08, 1.75, teal, car, -0.3, 1.52, 0); // the roof
  for (const [px, pz] of [[0.85, 0.8], [0.85, -0.8], [-1.45, 0.8], [-1.45, -0.8]] as [number, number][]) {
    box(0.09, 0.6, 0.09, teal, car, px, 1.2, pz); // the pillars
  }
  const shield = box(0.04, 0.55, 1.6, glassDark, car, 0.88, 1.2, 0); // the windshield
  shield.rotation.z = -0.12;
  const rear = box(0.04, 0.55, 1.6, glassDark, car, -1.48, 1.2, 0); // the rear window
  rear.rotation.z = 0.12;
  box(1.1, 0.35, 1.8, tealDark, car, 1.95, 0.85, 0); // the hood, lower than the cabin
  box(1.0, 0.4, 1.85, teal, car, -2.0, 0.9, 0); // the trunk
  for (const s of [-1, 1]) {
    const fin = box(0.9, 0.55, 0.08, teal, car, -2.25, 1.15, s * 0.85); // the tail fins
    fin.rotation.z = -0.25;
    mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: '#ff5a3a', roughness: 0.3, emissive: '#801a08', emissiveIntensity: 0.6 }), car, -2.6, 1.05, s * 0.85, false); // tail lights
  }
  box(0.18, 0.5, 1.7, chrome, car, 2.5, 0.6, 0); // the front bumper
  box(0.18, 0.5, 1.7, chrome, car, -2.5, 0.6, 0); // the rear bumper
  box(0.1, 0.28, 1.5, chrome, car, 2.48, 0.85, 0); // the grille
  for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.13, 12, 8), new THREE.MeshStandardMaterial({ color: '#fff8d8', roughness: 0.2, emissive: '#ffedb0', emissiveIntensity: 0.8 }), car, 2.45, 0.95, s * 0.6, false); // headlights
  // the wheels: black tyres with whitewall rings
  const wheels: THREE.Mesh[] = [];
  for (const [x, z] of [[1.55, 0.95], [1.55, -0.95], [-1.55, 0.95], [-1.55, -0.95]] as [number, number][]) {
    const w = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 20), tyreM, car, x, 0.36, z);
    w.rotation.x = Math.PI / 2;
    const ring = mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20), whitewallM, car, x, 0.36, z + (z > 0 ? 0.13 : -0.13), false);
    ring.rotation.x = 0;
    wheels.push(w);
  }

  // ---------------- the cafeteria: a room open to the camera, counter, tables, menu board, pendant lamps
  const cafe = new THREE.Group();
  root.add(cafe);
  const cafePlaster = paint('plaster', { base: '#f0e0b8', seed: 15, grime: 0.15 });
  const cafeTile = paint('tiles', { base: '#e8e0d0', seed: 16, grime: 0.1 });
  box(10.4, 3.4, 0.3, cafePlaster, cafe, -15, 1.7, -3.15); // the back wall
  box(0.3, 3.4, 7.4, cafePlaster, cafe, -20.15, 1.7, 0.4); // the west wall
  box(0.3, 3.4, 7.4, cafePlaster, cafe, -9.85, 1.7, 0.4); // the east wall
  const cafeFloorG = new THREE.PlaneGeometry(10.4, 7.4);
  planeUVs(cafeFloorG, 10.4, 7.4);
  cafeFloorG.rotateX(-Math.PI / 2);
  mesh(cafeFloorG, cafeTile, cafe, -15, 0.03, 0.4, false);
  box(10.4, 0.18, 7.4, paint('wood', { base: '#6a4a30', seed: 17, grime: 0 }), cafe, -15, 3.45, 0.4); // the ceiling
  // the window on the back wall: bright desert outside
  const cafeWindow = new THREE.MeshStandardMaterial({ color: '#cfe8f4', emissive: '#bfe0f4', emissiveIntensity: 0.6, roughness: 0.2 });
  mesh(new THREE.PlaneGeometry(2.2, 1.4), cafeWindow, cafe, -18, 1.9, -2.98, false);
  for (const [bw, bh, x, y] of [[2.42, 0.1, -18, 2.66], [2.42, 0.1, -18, 1.14], [0.1, 1.62, -19.16, 1.9], [0.1, 1.62, -16.84, 1.9], [0.06, 1.4, -18, 1.9], [2.2, 0.06, -18, 1.9]] as [number, number, number, number][])
    box(bw, bh, 0.08, trim, cafe, x, y, -2.94);
  // the menu board: a dark board with the cafeteria's name and dishes
  const menu = textBoard(2.6, 1.4, (c, W, H) => {
    c.fillStyle = '#2a2018';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#e8c35a';
    c.lineWidth = 8;
    c.strokeRect(10, 10, W - 20, H - 20);
    c.fillStyle = '#f2e6cc';
    c.font = '900 84px CairoBlack, sans-serif';
    c.textAlign = 'center';
    c.fillText('كافيتيريا', W / 2, H * 0.3);
    c.font = '900 56px CairoBlack, sans-serif';
    c.fillStyle = '#e8c35a';
    c.fillText('أكل • عصير • قهوة', W / 2, H * 0.62);
    c.fillText('أبيلين', W / 2, H * 0.86);
  });
  mesh(new THREE.PlaneGeometry(2.6, 1.4), menu, cafe, -12.2, 2.1, -2.98, false);
  // the counter along the back wall, with stools
  box(5.5, 1.05, 0.7, paint('wood', { base: '#7a4e2c', seed: 18, grime: 0 }), cafe, -16.5, 0.52, -2.4);
  box(5.7, 0.08, 0.9, new THREE.MeshStandardMaterial({ color: '#e8e0d0', roughness: 0.3 }), cafe, -16.5, 1.08, -2.4);
  const stoolM = new THREE.MeshStandardMaterial({ color: '#a8342a', roughness: 0.5 });
  for (const x of [-18.2, -17.0, -15.8, -14.6]) {
    mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 14), stoolM, cafe, x, 0.62, -1.55);
    mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.6, 10), chrome, cafe, x, 0.3, -1.55);
  }
  // the tables: the four sit at the big one, two more dressed in the back
  const cafeTable = (x: number, z: number, story: boolean) => {
    mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.07, 20), tableTop, cafe, x, 0.72, z);
    mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.72, 12), woodDark, cafe, x, 0.36, z);
    if (story) {
      // plates of bad food and the antacid bottle (for the "دوا حموضة" macro)
      const plateM = new THREE.MeshStandardMaterial({ color: '#fdfaf2', roughness: 0.3 });
      const foodM = new THREE.MeshStandardMaterial({ color: '#8a7a4a', roughness: 0.9 });
      for (const [px, pz] of [[-0.4, 0.2], [0.4, -0.1], [0.0, 0.45]] as [number, number][]) {
        mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.04, 16), plateM, cafe, x + px, 0.78, z + pz, false);
        mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 12), foodM, cafe, x + px, 0.8, z + pz, false);
      }
      const bottleM = new THREE.MeshStandardMaterial({ color: '#fdfaf2', roughness: 0.3 });
      mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 12), bottleM, cafe, x + 0.55, 0.87, z + 0.35, false);
      mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 12), new THREE.MeshStandardMaterial({ color: '#2a6ab0', roughness: 0.4 }), cafe, x + 0.55, 0.99, z + 0.35, false);
    }
  };
  cafeTable(CAFE_TABLE.x, CAFE_TABLE.z, true);
  cafeTable(-18.2, 1.8, false);
  cafeTable(-11.8, 2.2, false);
  for (const [x, z, ry] of [[CAFE_SEAT_JERRY.x, CAFE_SEAT_JERRY.z, Math.PI / 2], [CAFE_SEAT_WIFE.x, CAFE_SEAT_WIFE.z, -Math.PI / 2], [CAFE_SEAT_FATHER.x, CAFE_SEAT_FATHER.z, 0], [CAFE_SEAT_MOTHER.x, CAFE_SEAT_MOTHER.z, Math.PI], [-18.2, 1.0, 0], [-11.8, 1.4, 0]] as [number, number, number][]) {
    const ch = new THREE.Group();
    ch.position.set(x, 0, z);
    ch.rotation.y = ry;
    cafe.add(ch);
    box(0.5, 0.06, 0.5, chairM, ch, 0, 0.45, 0);
    box(0.5, 0.7, 0.06, chairM, ch, 0, 0.8, -0.24);
    for (const [lx, lz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] as [number, number][]) box(0.06, 0.45, 0.06, chairM, ch, lx, 0.225, lz);
  }
  // the pendant lamps: two warm lamps hanging over the story table
  const lampGlass = new THREE.MeshStandardMaterial({ color: '#f2e6cc', emissive: '#ffb860', emissiveIntensity: 0, roughness: 0.25 });
  for (const x of [-16.2, -13.8]) {
    mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7, 8), woodDark, cafe, x, 3.1, 0.6, false);
    mesh(new THREE.ConeGeometry(0.28, 0.22, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#2f6a4a', roughness: 0.5, side: THREE.DoubleSide }), cafe, x, 2.72, 0.6, false);
    mesh(new THREE.SphereGeometry(0.11, 12, 8), lampGlass, cafe, x, 2.6, 0.6, false);
  }
  const lampLight = new THREE.PointLight('#ffb366', 0, 0, 2);
  lampLight.position.set(-15, 2.5, 0.6);
  scene.add(lampLight);

  return { lampLight, lampGlass, windowGlass, fanBlades, car, wheels, dust, domino: domino! };
}
