// The Abilene Paradox: 36 phrase-level shots, 64.75 s, in the channel-shorts style.
// The machinery is the starter's (films/starter/film.ts): Shot fields, camera helpers, frame()'s motion blur and
// dissolves, the ink pass and the grade. No joins: the style cuts on every phrase (~32 cuts/min, ~90% hard cuts),
// with a single dissolve for the time jump home (S24). The narrator is off screen, so no lip sync: the cast
// reacts with faces and gestures, and walks/drives through the places (the movement lock).
import * as THREE from 'three';
import { Core, DEFAULT_GRADE, Grade } from '../../engine/core';
import { Actor, Face, Pose } from '../../engine/cast';
import { Sky } from '../../engine/sky';
import { easeInOutCubic, easeInOutSine, easeOutCubic, lerp, noise1, remap, smoothstep } from '../../engine/util';
import { Word } from '../../types';
import { buildWorld, CAR_HOME, MOON_SKY, SIGN, TABLE, World } from './world';
import { BALCONY, CAFE, EnvKind, Look, ROAD, skyLight, TRIM } from './looks';
import words from './words.json';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const D = 9 / 30; // a dissolve's length: 9 frames
/** fov is vertical, in degrees. A 9x16 frame is 0.56 as wide as it is tall: line things up in depth, not side by side. */
export interface Cam { pos: THREE.Vector3; tgt: THREE.Vector3; fov?: number; roll?: number }

// ---------------------------------------------------------------- shots
export interface Shot {
  id: string; // a name you'll recognise in the logs
  a: number; // start and end, seconds: always from W
  b: number;
  dissolve?: boolean; // comes in on a dissolve of D (else a cut): keep them for changes of place
  look: Look;
  cam: (t: number) => Cam;
  act?: (t: number, f: Film) => void; // place the cast (f.put) and move anything that moves
  blur?: number; // motion-blur subframes at quality 1 (default 2, raised on fast moves)
  shutter?: number; // in frames; unset = adaptive (blur only on fast moves)
  shutterMax?: number; // a ceiling on the adaptive shutter: a face stays readable through a fast move
  grade?: (t: number) => Partial<Grade>; // on top of the look's grade
  aperture?: number; // depth of field (0, the default, is off); the focus is where the camera aims
  hand?: number; // the handheld wobble's strength (1 = default, 0 = locked off)
  focus?: (t: number) => number; // a focus distance override, metres
  part?: (t: number) => Shot; // set by join(): the part on screen at t, for its look, action, lens and handheld
  mix?: (t: number) => { A: Shot; B: Shot; k: number } | null; // set by join(): inside the move, both parts and how far along
}

// ---------------------------------------------------------------- camera helpers
/** A straight move from p0 to p1 between times a and b. */
function move(t: number, a: number, b: number, p0: THREE.Vector3, p1: THREE.Vector3, ease = easeInOutCubic) {
  return p0.clone().lerp(p1, ease(remap(t, a, b)));
}
/** A slow gimbal drift: a little life in a camera that would otherwise sit still. */
function drift(p: THREE.Vector3, t: number, k = 1) {
  return p.clone().add(V(noise1(t * 0.6, 11) * 0.03 * k, noise1(t * 0.5, 12) * 0.02 * k, noise1(t * 0.55, 13) * 0.03 * k));
}
/** Handheld: a small aim and roll wobble at 2 to 6 Hz, the same angle near or far. renderShot applies it to every
 *  shot at the shot's `hand`. */
function handheld(c: Cam, t: number, k = 1) {
  const d = c.pos.distanceTo(c.tgt);
  const a = 0.006 * k;
  const yaw = (noise1(t * 2.4, 21) + 0.6 * noise1(t * 5.5, 22)) * a;
  const pitch = (noise1(t * 2.2, 23) + 0.6 * noise1(t * 4.7, 24)) * a * 0.8;
  const fw = c.tgt.clone().sub(c.pos).normalize();
  const r = fw.clone().cross(V(0, 1, 0)).normalize();
  const u = r.clone().cross(fw).normalize();
  c.tgt = c.tgt.clone().addScaledVector(r, yaw * d).addScaledVector(u, pitch * d);
  c.roll = (c.roll ?? 0) + noise1(t * 1.2, 25) * 0.005 * k;
  return c;
}

// ---------------------------------------------------------------- the word times we cut on
const WORDS = words as Word[];
/** When the nth saying of a word starts, in words.json. It throws if the word isn't there: after a new script or take,
 *  fix W and every shot follows (each shot's a, b and action times come from W, never from raw seconds). */
function at(w: string, n = 0) {
  const hit = WORDS.filter((x) => x.w === w)[n];
  if (!hit) throw new Error(`abilene: "${w}" (#${n}) is not in words.json: update W in film.ts`);
  return hit.s;
}
const W = {
  open: 0,
  s2: at('85'), s3: at('في'), s4: at('ومحدش'), s5: at('جيري'), s6: at('كان', 1), s7: at('40'),
  s8: at('وعاصفة'), s9: at('والكل'), s10: at('وبيشرب'), s11: at('فجأة'), s12: at('يلا'),
  s13: at('جيري', 1), s14: at('85', 1), s15: at('من'), s16: at('بس'), s17: at('فقال'),
  s18: at('وأم'), s19: at('من', 1), s20: at('أربع', 1), s21: at('حر'), s22: at('وأكل'),
  s23: at('لدوا'), s24: at('رجعوا'), s25: at('وجيري'), s26: at('ساعتها'), s27: at('أم'),
  s28: at('جيري', 2), s29: at('وآخر'), s30: at('أنا'), s31: at('وجيري', 1), s32: at('مفارقة'),
  s33a: at('أربعة'), s33b: at('ما', 2), s33c: at('عايزها'), s34: at('لأن'),
  end: WORDS[WORDS.length - 1].e + 0.45, // the film ends 0.45 s after the last word, on the held callback
};
export const DURATION = W.end;

// ---------------------------------------------------------------- the cast's spots (standing at the table, in front of their chairs)
const JERRY = V(-1.35, 0, 0.9);
const WIFE = V(1.35, 0, 0.9);
const FATHER = V(-0.55, 0, -0.5);
const MOTHER = V(0.65, 0, -0.5);
const JERRY_HEAD = V(-1.35, 1.27, 0.9);
const WIFE_HEAD = V(1.35, 1.19, 0.9);
const FATHER_HEAD = V(-0.55, 1.23, -0.5);
const MOTHER_HEAD = V(0.65, 1.16, -0.5);
const C_JERRY = V(-16.35, 0, 1.2);
const C_WIFE = V(-13.65, 0, 1.2);
const C_FATHER = V(-15.55, 0, -0.3);
const C_MOTHER = V(-14.45, 0, -0.3);
const C_JERRY_HEAD = V(-16.35, 1.27, 1.2);
const C_WIFE_HEAD = V(-13.65, 1.19, 1.2);
const C_FATHER_HEAD = V(-15.55, 1.23, -0.3);
const C_MOTHER_HEAD = V(-14.45, 1.16, -0.3);
/** The standing fan spins in every balcony shot. */
function fan(f: Film, t: number) {
  f.world.fanBlades.rotation.z = t * 14;
}
/** The Buick's x at t while it drives from x0 to x1 across a shot. */
function drive(f: Film, t: number, a: number, b: number, x0: number, x1: number) {
  f.world.car.position.x = lerp(x0, x1, easeInOutSine(remap(t, a, b)));
}
/** The dust clouds drift +x while a road shot runs. */
function driftDust(f: Film, t: number, a: number) {
  f.world.dust.position.x = (t - a) * 0.9;
}
/** The four, seated inside the Buick: their heads show through the car's open sides. The car drives along x,
 *  so the cast rides with it — their world x follows the car's x. Seated low (feet at y -0.12) so every head
 *  stays under the roof and inside the window band. `skip` leaves one out (Jerry, when he stands by the car). */
function inCar(f: Film, t: number, skip?: Who) {
  const cx = f.world.car.position.x;
  const cz = f.world.car.position.z; // 14, the road
  const seat: Record<Who, [number, number, Face]> = {
    jerry: [0.35, -0.42, 'worried'],
    wife: [0.35, 0.42, 'worried'],
    father: [-0.85, -0.42, 'neutral'],
    mother: [-0.85, 0.42, 'worried'],
  };
  for (const w of ['jerry', 'wife', 'father', 'mother'] as Who[]) {
    if (w === skip) continue;
    const [dx, dz, face] = seat[w];
    f.put(w, V(cx + dx, -0.12, cz + dz), { face, arms: 'down', turn: 0 });
  }
}

/** The shot list. One shot per spoken phrase; the cut falls on the picturable noun, number or verb. */
function shots(): Shot[] {
  return [
    {
      // frame 1 is the strange act itself: four people sweating on the balcony in the noon heat, camera already pushing in
      id: 'wide: four people sweating on the balcony (push-in)',
      a: W.open, b: W.s2, look: BALCONY, hand: 0.6,
      cam: (t) => {
        const k = easeInOutSine(remap(t, W.open, W.s2));
        return { pos: drift(V(5.5, 3.0, 9.0).lerp(V(3.5, 1.8, 6.5), k), t), tgt: V(0, 1.3, 0), fov: lerp(54, 46, k) };
      },
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'worried', arms: 'fan', phase: t * 0.8, turn: 0.2 });
        f.put('wife', WIFE, { face: 'worried', arms: 'down', turn: -0.2 });
        f.put('father', FATHER, { face: 'neutral', arms: 'down', turn: 0.1 });
        f.put('mother', MOTHER, { face: 'sleepy', arms: 'down', turn: -0.1 });
      },
    },
    {
      // macro on the number: the road sign, 85 km to Abilene
      id: 'macro: the road sign, 85 km',
      a: W.s2, b: W.s3, look: ROAD,
      cam: (t) => ({ pos: move(t, W.s2, W.s3, V(9.5, 2.2, 13.8), V(8.9, 2.25, 12.9), easeInOutSine), tgt: SIGN.clone().add(V(0, 2.3, 0)), fov: 40 }),
      act: (t, f) => driftDust(f, t, W.s2),
    },
    {
      // the road stretching into the heat haze, the Buick parked on it in the distance, the four inside it
      id: 'wide: the road into the heat haze',
      a: W.s3, b: W.s4, look: ROAD, hand: 0.6,
      cam: (t) => ({ pos: move(t, W.s3, W.s4, V(6, 2.5, 19), V(4.5, 2.0, 17), easeInOutSine), tgt: V(0, 1.0, 14), fov: 50 }),
      act: (t, f) => {
        driftDust(f, t, W.s3);
        inCar(f, t);
      },
    },
    {
      // nobody wanted to go: Jerry's reluctant face, a small head shake
      id: 'ecu: Jerry, nobody wanted to go',
      a: W.s4, b: W.s5, look: BALCONY, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: move(t, W.s4, W.s5, JERRY_HEAD.clone().add(V(1.35, 0.1, 1.35)), JERRY_HEAD.clone().add(V(1.15, 0.05, 1.15)), easeInOutSine), tgt: JERRY_HEAD.clone().add(V(0, -0.1, 0)), fov: 40 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'worried', arms: 'down', turn: Math.sin(t * 3) * 0.25 });
      },
    },
    {
      // Jerry the professor: he stands at the table, confident, arms on hips
      id: 'medium: Jerry, the management professor',
      a: W.s5, b: W.s6, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s5, W.s6, V(0.5, 1.5, 4.5), V(0.2, 1.4, 4.0), easeInOutSine), tgt: JERRY_HEAD, fov: 44 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'smug', arms: 'hips', armsFrom: 'down', armsK: smoothstep(W.s5, W.s5 + 0.4, t), turn: 0.2 });
      },
    },
    {
      // the whole family on the balcony, Texas: a wide that names the place
      id: 'wide: the family on the balcony, Texas',
      a: W.s6, b: W.s7, look: BALCONY, hand: 0.6,
      cam: (t) => ({ pos: move(t, W.s6, W.s7, V(-4.5, 2.2, 7.5), V(-3.5, 1.8, 6.5), easeInOutSine), tgt: V(0, 1.2, 0), fov: 52 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'neutral', arms: 'down', turn: 0.2 });
        f.put('wife', WIFE, { face: 'neutral', arms: 'down', turn: -0.2 });
        f.put('father', FATHER, { face: 'neutral', arms: 'down', turn: 0.1 });
        f.put('mother', MOTHER, { face: 'neutral', arms: 'down', turn: -0.1 });
      },
    },
    {
      // macro on the number: the thermometer reads 40
      id: 'macro: the thermometer, 40 degrees',
      a: W.s7, b: W.s8, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s7, W.s8, V(-3.6, 1.9, -0.4), V(-3.9, 1.9, -1.1), easeInOutSine), tgt: V(-4.6, 1.9, -2.96), fov: 38 }),
      act: (t, f) => fan(f, t),
    },
    {
      // the dust storm rolls in: the four on the balcony, worried, watching it come
      id: 'wide: the four watch the dust storm roll in',
      a: W.s8, b: W.s9, look: BALCONY, hand: 0.8,
      cam: (t) => ({ pos: move(t, W.s8, W.s9, V(4.5, 2.0, 7.0), V(3.5, 1.7, 6.0), easeInOutSine), tgt: V(0, 1.2, 0), fov: 52 }),
      act: (t, f) => {
        fan(f, t);
        driftDust(f, t, W.s8);
        f.put('jerry', JERRY, { face: 'worried', arms: 'down', turn: 0.2 });
        f.put('wife', WIFE, { face: 'worried', arms: 'down', turn: -0.2 });
        f.put('father', FATHER, { face: 'worried', arms: 'down', turn: 0.1 });
        f.put('mother', MOTHER, { face: 'worried', arms: 'down', turn: -0.1 });
      },
    },
    {
      // everyone at the domino table: Jerry leans in and plays a tile
      id: 'medium: dominoes on the balcony',
      a: W.s9, b: W.s10, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s9, W.s10, V(-2.2, 1.6, 3.8), V(-1.8, 1.4, 3.4), easeInOutSine), tgt: TABLE.clone().add(V(0, 0.8, 0)), fov: 46 }),
      act: (t, f) => {
        fan(f, t);
        const k = smoothstep(W.s9 + 0.5, W.s9 + 1.4, t);
        f.world.domino.position.x = TABLE.x - 0.3 + k * 0.25;
        f.put('jerry', JERRY, { face: 'determined', arms: 'point', armsFrom: 'down', armsK: k, lean: 0.12 * k, turn: 0.3 });
        f.put('wife', WIFE, { face: 'neutral', arms: 'down', turn: -0.2 });
        f.put('father', FATHER, { face: 'smug', arms: 'down', turn: 0.1 });
        f.put('mother', MOTHER, { face: 'neutral', arms: 'down', turn: -0.1 });
      },
    },
    {
      // juice in front of the fan: the wife sips, the blades spin
      id: 'medium: juice in front of the fan',
      a: W.s10, b: W.s11, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s10, W.s11, V(2.8, 1.5, 2.5), V(2.4, 1.4, 2.2), easeInOutSine), tgt: V(1.0, 1.2, 0), fov: 46 }),
      act: (t, f) => {
        fan(f, t);
        f.put('wife', WIFE, { face: 'smug', arms: 'down', turn: -0.3 });
        f.put('jerry', JERRY, { face: 'neutral', arms: 'fan', phase: t * 0.8, turn: 0.2 });
      },
    },
    {
      // suddenly: the father-in-law leans forward with the idea, the camera pushes in
      id: 'push-in: the father-in-law speaks up',
      a: W.s11, b: W.s12, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s11, W.s12, V(-2.0, 1.6, 2.8), V(-1.4, 1.5, 2.0), easeInOutSine), tgt: FATHER_HEAD, fov: 44 }),
      act: (t, f) => {
        fan(f, t);
        f.put('father', FATHER, { face: 'smug', arms: 'raise', armsFrom: 'down', armsK: smoothstep(W.s11, W.s11 + 0.4, t), turn: 0.2 });
      },
    },
    {
      // "let's go to Abilene": he points down the road, grinning
      id: 'medium: he points to Abilene',
      a: W.s12, b: W.s13, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s12, W.s13, V(-1.5, 1.5, 3.5), V(-1.2, 1.45, 3.1), easeInOutSine), tgt: FATHER_HEAD.clone().add(V(0.3, 0, 0)), fov: 46 }),
      act: (t, f) => {
        fan(f, t);
        f.put('father', FATHER, { face: 'laugh', arms: 'point', armsFrom: 'raise', armsK: smoothstep(W.s12, W.s12 + 0.4, t), turn: 0.4 });
        f.put('jerry', JERRY, { face: 'worried', arms: 'down', turn: 0.2 });
      },
    },
    {
      // Jerry thinks: a close worried face, a beat of silence
      id: 'ecu: Jerry thinks',
      a: W.s13, b: W.s14, look: BALCONY, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: JERRY_HEAD.clone().add(V(1.2, 0.05, 1.2)), tgt: JERRY_HEAD.clone().add(V(0, -0.1, 0)), fov: 40 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'worried', arms: 'down', lean: 0.06, turn: 0.2 });
      },
    },
    {
      // the Buick drives: a low tracking shot along the desert road, 1958, no AC, the four inside it
      id: 'ground track: the Buick drives',
      a: W.s14, b: W.s15, look: ROAD, hand: 1.2, blur: 3,
      cam: (t) => {
        const x = lerp(-16, 14, easeInOutSine(remap(t, W.s14, W.s15)));
        return { pos: V(x - 4, 1.1, 19.2), tgt: V(x, 0.9, 14), fov: 50 };
      },
      act: (t, f) => {
        drive(f, t, W.s14, W.s15, -16, 14);
        driftDust(f, t, W.s14);
        inCar(f, t);
      },
    },
    {
      // no air conditioning: Jerry leans out by the car, fanning himself in the heat
      id: 'ecu: Jerry by the car, no AC',
      a: W.s15, b: W.s16, look: ROAD, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: V(13.2, 1.5, 17.2), tgt: V(13.2, 1.27, 15.0), fov: 40 }),
      act: (t, f) => {
        f.world.car.position.x = 14;
        f.put('jerry', V(13.2, 0, 15.0), { face: 'blow', arms: 'fan', phase: t * 1.2, turn: 0.1 });
        inCar(f, t, 'jerry');
      },
    },
    {
      // the wife thinks it's a good idea: a bright, nodding smile
      id: 'ecu: the wife, a good idea',
      a: W.s16, b: W.s17, look: BALCONY, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: move(t, W.s16, W.s17, WIFE_HEAD.clone().add(V(1.25, 0.05, 1.25)), WIFE_HEAD.clone().add(V(1.1, 0.02, 1.1)), easeInOutSine), tgt: WIFE_HEAD.clone().add(V(0, -0.1, 0)), fov: 40 }),
      act: (t, f) => {
        fan(f, t);
        f.put('wife', WIFE, { face: 'laugh', arms: 'up', armsFrom: 'down', armsK: smoothstep(W.s16, W.s16 + 0.4, t), tilt: Math.sin(t * 4) * 0.06, turn: -0.2 });
      },
    },
    {
      // "okay": Jerry gives in with a shrug
      id: 'ecu: Jerry, okay',
      a: W.s17, b: W.s18, look: BALCONY, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: JERRY_HEAD.clone().add(V(1.2, 0.05, 1.2)), tgt: JERRY_HEAD.clone().add(V(0, -0.1, 0)), fov: 40 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'smirk', arms: 'shrug', armsFrom: 'down', armsK: smoothstep(W.s17, W.s17 + 0.35, t), turn: 0.2 });
      },
    },
    {
      // the mother-in-law is delighted: hands up, laughing
      id: 'medium: the mother-in-law, of course I want to go',
      a: W.s18, b: W.s19, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s18, W.s19, V(2.2, 1.5, 3.2), V(1.8, 1.45, 2.8), easeInOutSine), tgt: MOTHER_HEAD, fov: 46 }),
      act: (t, f) => {
        fan(f, t);
        f.put('mother', MOTHER, { face: 'laugh', arms: 'up', armsFrom: 'down', armsK: smoothstep(W.s18, W.s18 + 0.4, t), bob: 4, turn: -0.2 });
        f.put('father', FATHER, { face: 'smug', arms: 'down', turn: 0.1 });
      },
    },
    {
      // she hasn't been to Abilene in ages: she looks down the road, wistful, the camera pushes in
      id: 'push-in: she looks down the road',
      a: W.s19, b: W.s20, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s19, W.s20, V(2.4, 1.6, 3.4), V(1.7, 1.5, 2.6), easeInOutSine), tgt: MOTHER_HEAD, fov: 44 }),
      act: (t, f) => {
        fan(f, t);
        f.put('mother', MOTHER, { face: 'smirk', arms: 'down', turn: 0.5 });
      },
    },
    {
      // four hours there and back: the Buick drives the other way, the sun high, the four inside it
      id: 'ground track: four hours on the road',
      a: W.s20, b: W.s21, look: ROAD, hand: 1.2, blur: 3,
      cam: (t) => {
        const x = lerp(14, -16, easeInOutSine(remap(t, W.s20, W.s21)));
        return { pos: V(x + 5, 1.0, 9.0), tgt: V(x, 1.0, 14), fov: 50 };
      },
      act: (t, f) => {
        drive(f, t, W.s20, W.s21, 14, -16);
        driftDust(f, t, W.s20);
        inCar(f, t);
      },
    },
    {
      // heat and dust: the car crawls through the storm, the four inside it
      id: 'wide: heat and dust around the car',
      a: W.s21, b: W.s22, look: ROAD, hand: 1.0,
      cam: (t) => {
        const x = lerp(-16, -8, easeInOutSine(remap(t, W.s21, W.s22)));
        return { pos: V(x - 8, 2.5, 20), tgt: V(x, 1.5, 15), fov: 55 };
      },
      act: (t, f) => {
        drive(f, t, W.s21, W.s22, -16, -8);
        driftDust(f, t, W.s21);
        inCar(f, t);
      },
    },
    {
      // the food: the four at the cafeteria table, disgusted, Jerry holding his stomach
      id: 'medium: the bad food in the cafeteria',
      a: W.s22, b: W.s23, look: CAFE,
      cam: (t) => ({ pos: move(t, W.s22, W.s23, V(-15, 1.7, 5.5), V(-15, 1.6, 4.8), easeInOutSine), tgt: V(-15, 1.0, 0.6), fov: 48 }),
      act: (t, f) => {
        f.put('jerry', C_JERRY, { face: 'worried', arms: 'belly', turn: 0.2 });
        f.put('wife', C_WIFE, { face: 'worried', arms: 'down', turn: -0.2 });
        f.put('father', C_FATHER, { face: 'neutral', arms: 'down', turn: 0.1 });
        f.put('mother', C_MOTHER, { face: 'worried', arms: 'down', turn: -0.1 });
      },
    },
    {
      // macro on the prop that holds the joke: the antacid bottle
      id: 'macro: the antacid bottle',
      a: W.s23, b: W.s24, look: CAFE,
      cam: (t) => ({ pos: V(-14.45, 1.4, 2.6), tgt: V(-14.45, 0.9, 0.95), fov: 38 }),
      act: () => {},
    },
    {
      // the time jump home: a dissolve back to the balcony, the four walking in silently
      id: 'wide: back on the balcony, silent (dissolve)',
      a: W.s24, b: W.s25, look: BALCONY, dissolve: true, hand: 0.6,
      cam: (t) => ({ pos: move(t, W.s24, W.s25, V(4.5, 2.5, 8.5), V(3.5, 1.8, 6.5), easeInOutSine), tgt: V(0, 1.2, 0), fov: 52 }),
      act: (t, f) => {
        fan(f, t);
        const k = easeInOutSine(remap(t, W.s24, W.s25));
        const walking = k > 0 && k < 1;
        const spot = (from: THREE.Vector3, to: THREE.Vector3) => from.clone().lerp(to, k);
        f.put('jerry', spot(V(-1.35, 0, 5.5), JERRY), { face: 'sleepy', arms: 'down', turn: 0.1, walk: walking ? t * 1.7 : undefined });
        f.put('wife', spot(V(1.35, 0, 5.5), WIFE), { face: 'sleepy', arms: 'down', turn: -0.1, walk: walking ? t * 1.7 : undefined });
        f.put('father', spot(V(-0.55, 0, 5.5), FATHER), { face: 'sleepy', arms: 'down', turn: 0, walk: walking ? t * 1.7 : undefined });
        f.put('mother', spot(V(0.65, 0, 5.5), MOTHER), { face: 'sleepy', arms: 'down', turn: 0, walk: walking ? t * 1.7 : undefined });
      },
    },
    {
      // Jerry asks: was it a nice trip, right? An awkward hopeful smile
      id: 'ecu: Jerry, was it a nice trip',
      a: W.s25, b: W.s26, look: BALCONY, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: move(t, W.s25, W.s26, JERRY_HEAD.clone().add(V(1.3, 0.08, 1.3)), JERRY_HEAD.clone().add(V(1.15, 0.05, 1.15)), easeInOutSine), tgt: JERRY_HEAD.clone().add(V(0, -0.1, 0)), fov: 40 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'smirk', arms: 'shrug', armsFrom: 'down', armsK: smoothstep(W.s25 + 0.3, W.s25 + 0.7, t), turn: 0.2 });
      },
    },
    {
      // the confessions begin: the camera pushes in on the tense group
      id: 'push-in: the confessions begin',
      a: W.s26, b: W.s27, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s26, W.s27, V(0, 1.8, 6.0), V(0, 1.6, 5.0), easeInOutSine), tgt: V(0, 1.2, 0), fov: 48 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'worried', arms: 'down', turn: 0.2 });
        f.put('wife', WIFE, { face: 'worried', arms: 'down', turn: -0.2 });
        f.put('father', FATHER, { face: 'worried', arms: 'down', turn: 0.1 });
        f.put('mother', MOTHER, { face: 'worried', arms: 'down', turn: -0.1 });
      },
    },
    {
      // the mother-in-law confesses: she wanted to stay home, looking down
      id: 'ecu: the mother-in-law confesses',
      a: W.s27, b: W.s28, look: BALCONY, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: move(t, W.s27, W.s28, MOTHER_HEAD.clone().add(V(1.25, 0.05, 1.25)), MOTHER_HEAD.clone().add(V(1.1, 0.02, 1.1)), easeInOutSine), tgt: MOTHER_HEAD.clone().add(V(0, -0.12, 0)), fov: 40 }),
      act: (t, f) => {
        fan(f, t);
        f.put('mother', MOTHER, { face: 'worried', arms: 'down', tilt: 0.15, turn: -0.2 });
      },
    },
    {
      // Jerry and the wife: we only went for the others' sake, sheepish, pointing at each other
      // (the camera sits back far enough that both of them, either side of the table, stay in frame)
      id: 'medium: Jerry and the wife, for the others',
      a: W.s28, b: W.s29, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s28, W.s29, V(0, 1.7, 6.8), V(0, 1.6, 6.3), easeInOutSine), tgt: V(0, 1.2, 0.6), fov: 50 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'smirk', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.s28, W.s28 + 0.4, t), turn: 0.4 });
        f.put('wife', WIFE, { face: 'smirk', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.s28 + 0.2, W.s28 + 0.6, t), turn: -0.4 });
      },
    },
    {
      // the last to confess is the one who proposed it: the camera pushes in on the father-in-law
      id: 'push-in: the last to confess',
      a: W.s29, b: W.s30, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s29, W.s30, V(-1.5, 1.7, 4.5), V(-1.0, 1.5, 3.2), easeInOutSine), tgt: FATHER_HEAD, fov: 44 }),
      act: (t, f) => {
        fan(f, t);
        f.put('father', FATHER, { face: 'shock', arms: 'down', turn: 0.2 });
        f.put('jerry', JERRY, { face: 'smirk', arms: 'down', turn: 0.3 });
        f.put('wife', WIFE, { face: 'smirk', arms: 'down', turn: -0.3 });
      },
    },
    {
      // "I didn't want to, I thought you were bored": the father-in-law, sheepish, shrugging
      id: 'ecu: the father-in-law, I did not want to',
      a: W.s30, b: W.s31, look: BALCONY, aperture: 4, shutterMax: 0.25,
      cam: (t) => ({ pos: move(t, W.s30, W.s31, FATHER_HEAD.clone().add(V(1.3, 0.08, 1.3)), FATHER_HEAD.clone().add(V(1.15, 0.05, 1.15)), easeInOutSine), tgt: FATHER_HEAD.clone().add(V(0, -0.1, 0)), fov: 40 }),
      act: (t, f) => {
        fan(f, t);
        f.put('father', FATHER, { face: 'worried', arms: 'shrug', armsFrom: 'down', armsK: smoothstep(W.s30, W.s30 + 0.4, t), tilt: 0.1, turn: 0.2 });
      },
    },
    {
      // macro on the proof: the newspaper, Jerry Harvey, 1974
      id: 'macro: the newspaper, 1974',
      a: W.s31, b: W.s32, look: BALCONY,
      cam: (t) => ({ pos: V(0.8, 1.6, 2.2), tgt: TABLE.clone().add(V(0.35, 0.48, -0.35)), fov: 38 }),
      act: (t, f) => fan(f, t),
    },
    {
      // the paradox, named: Jerry presents it, hand raised
      id: 'medium: Jerry names the paradox',
      a: W.s32, b: W.s33a, look: BALCONY,
      cam: (t) => ({ pos: move(t, W.s32, W.s33a, V(0.5, 1.6, 4.5), V(0.2, 1.5, 4.0), easeInOutSine), tgt: JERRY_HEAD, fov: 44 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'determined', arms: 'raise', armsFrom: 'down', armsK: smoothstep(W.s32, W.s32 + 0.4, t), turn: 0.2 });
      },
    },
    {
      // the fast montage: the car, the plate, the balcony, one image a phrase
      id: 'montage: the car',
      a: W.s33a, b: W.s33b, look: ROAD, hand: 1.0,
      cam: (t) => ({ pos: V(-14, 1.5, 19.5), tgt: V(-8, 1.0, 14), fov: 50 }),
      act: (t, f) => {
        f.world.car.position.x = -8;
        driftDust(f, t, W.s33a);
        inCar(f, t);
      },
    },
    {
      // the montage's plate: Jerry at the cafeteria table, holding his stomach over the bad food
      // (framed on Jerry + the plates, not a tight plate-only macro: a person stays in the shot)
      id: 'montage: the plate',
      a: W.s33b, b: W.s33c, look: CAFE,
      cam: (t) => ({ pos: V(-15.6, 1.6, 5.0), tgt: V(-15.6, 1.0, 0.8), fov: 48 }),
      act: (t, f) => {
        f.put('jerry', C_JERRY, { face: 'worried', arms: 'belly', turn: 0.2 });
        f.put('wife', C_WIFE, { face: 'worried', arms: 'down', turn: -0.2 });
      },
    },
    {
      id: 'montage: the balcony',
      a: W.s33c, b: W.s34, look: BALCONY,
      cam: (t) => ({ pos: V(3.0, 1.8, 6.0), tgt: V(0, 1.2, 0), fov: 50 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'worried', arms: 'down', turn: 0.2 });
        f.put('wife', WIFE, { face: 'worried', arms: 'down', turn: -0.2 });
        f.put('father', FATHER, { face: 'worried', arms: 'down', turn: 0.1 });
        f.put('mother', MOTHER, { face: 'worried', arms: 'down', turn: -0.1 });
      },
    },
    {
      // the callback, held: back on the balcony in front of the fan, each pointing at the next, looking at the camera
      id: 'end: the callback, each thought the other wanted it (held)',
      a: W.s34, b: W.end, look: BALCONY, hand: 0.5,
      cam: (t) => ({ pos: move(t, W.s34, W.end + 0.4, V(4.2, 2.2, 7.5), V(5.0, 2.6, 9.0), easeOutCubic), tgt: move(t, W.s34, W.end + 0.4, V(0, 1.3, 0), V(0, 1.4, 0), easeOutCubic), fov: 50 }),
      act: (t, f) => {
        fan(f, t);
        f.put('jerry', JERRY, { face: 'smirk', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.s34, W.s34 + 0.4, t), turn: 0.4 });
        f.put('wife', WIFE, { face: 'smirk', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.s34 + 0.1, W.s34 + 0.5, t), turn: -0.4 });
        f.put('father', FATHER, { face: 'smirk', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.s34 + 0.2, W.s34 + 0.6, t), turn: 0.4 });
        f.put('mother', MOTHER, { face: 'smirk', arms: 'point', armsFrom: 'down', armsK: smoothstep(W.s34 + 0.3, W.s34 + 0.7, t), turn: -0.4 });
      },
    },
  ];
}

/** Blend two looks (or grades) k of the way from a to b: numbers, number arrays, '#rrggbb' colours and Vector3s blend,
 *  plain objects (the sky) blend field by field, everything else (envKind, the shadow box) switches at halfway. */
function blendObj(a: object, b: object, k: number): object {
  const A = a as Record<string, unknown>;
  const B = b as Record<string, unknown>;
  const o: Record<string, unknown> = { ...(k < 0.5 ? A : B) };
  for (const key of Object.keys(B)) {
    const x = A[key];
    const y = B[key];
    if (typeof x === 'number' && typeof y === 'number') o[key] = lerp(x, y, k);
    else if (Array.isArray(x) && Array.isArray(y) && key !== 'shadow') o[key] = y.map((v: number, i: number) => lerp(x[i] as number, v, k));
    else if (typeof x === 'string' && typeof y === 'string' && /^#[0-9a-f]{6}$/i.test(x) && /^#[0-9a-f]{6}$/i.test(y)) o[key] = '#' + new THREE.Color(x).lerp(new THREE.Color(y), k).getHexString();
    else if (x instanceof THREE.Vector3 && y instanceof THREE.Vector3) o[key] = x.clone().lerp(y, k).normalize();
    else if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !(x instanceof THREE.Vector3)) o[key] = blendObj(x, y, k);
  }
  return o;
}

// ---------------------------------------------------------------- the film
type Who = 'jerry' | 'wife' | 'father' | 'mother';

export class Film {
  core: Core;
  scene = new THREE.Scene();
  world: World;
  sky = new Sky();
  cast: Record<Who, Actor>;
  hemi = new THREE.HemisphereLight();
  key = new THREE.DirectionalLight('#ffffff', 1);
  fog = new THREE.FogExp2('#000000', 0.01);
  env: Record<EnvKind, THREE.Texture>;
  readonly shots: Shot[];
  private trim: Partial<Grade>;
  private placed = new Set<Who>();
  private redraw = true;
  private curT = 0;
  private probeCams = [new THREE.PerspectiveCamera(), new THREE.PerspectiveCamera()];

  static create(canvas: HTMLCanvasElement, o: { width: number; height: number; scale: number }) {
    return new Film(canvas, o);
  }

  private constructor(canvas: HTMLCanvasElement, o: { width: number; height: number; scale: number }) {
    this.core = new Core(canvas, o);
    this.shots = shots();
    this.trim = TRIM;
    this.env = skyLight(this.core.renderer);
    const s = this.scene;
    s.fog = this.fog;
    s.add(this.hemi, this.key, this.key.target, this.sky.mesh);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(4096, 4096);
    this.key.shadow.bias = -0.0003;
    this.key.shadow.normalBias = 0.025;
    this.key.shadow.camera.near = 1;
    this.key.shadow.camera.far = 140;
    this.sky.mat.uniforms.uMoonDir.value.copy(MOON_SKY);
    this.world = buildWorld(s);
    // the cast: big round white heads, dot eyes, thin stick limbs, costume-colour bodies
    this.cast = {
      jerry: new Actor({ body: '#3f6a8a', shirt: '#f3efe6', hat: 'flatcap', hatColor: '#5a5a5a', hair: '#3a2a1a', waistcoat: true, height: 1.55, seed: 11 }),
      wife: new Actor({ body: '#c65a7a', shirt: '#f3efe6', hat: 'none', hatColor: '#c65a7a', hair: '#4a2e1e', blush: true, height: 1.45, seed: 23 }),
      father: new Actor({ body: '#6a5a3a', shirt: '#f3efe6', hat: 'cap', hatColor: '#8a6a3a', hair: '#b8b0a8', mustache: true, belly: 0.4, height: 1.5, seed: 37 }),
      mother: new Actor({ body: '#7a5a9a', shirt: '#f3efe6', hat: 'none', hatColor: '#7a5a9a', hair: '#c8c0b8', blush: true, belly: 0.3, height: 1.42, seed: 41 }),
    };
    for (const a of Object.values(this.cast)) {
      s.add(a.mesh, a.blob);
      a.hide();
    }
    this.core.collect(s); // last: every mesh built so far gets its normal material for the ink pass
  }

  /** Place a character with its feet at p, facing the camera, in a Pose (engine/cast.ts: face, arms, turn, walk, talk). */
  put(who: Who, p: THREE.Vector3, pose: Pose, flip = false) {
    const a = this.cast[who];
    a.place(p.x, p.y, p.z, this.core.camera, flip);
    if (this.redraw) a.draw(this.alive(who, pose)); // drawn once a frame, not per motion-blur subframe
    this.placed.add(who);
  }

  /** Nobody is ever still: a slow sway, breathing and a blink every 3.2 s, each actor on his own phase. */
  private alive(who: Who, pose: Pose): Pose {
    const T = this.curT;
    const ph = 1.7 * (Object.keys(this.cast).indexOf(who) + 1);
    const closed = pose.face === 'laugh' || pose.face === 'sleepy' || pose.face === 'blow';
    return {
      ...pose,
      tilt: (pose.tilt ?? 0) + 0.05 * Math.sin(T * 1.6 + ph) + 0.02 * Math.sin(T * 3.3 + 2 * ph),
      lean: (pose.lean ?? 0) + 0.02 * Math.sin(T * 1.05 + 3 * ph),
      bob: (pose.bob ?? 0) + 2.5 * Math.sin(T * 2.3 + ph),
      blink: pose.blink || (!closed && (T + ph * 0.61) % 3.2 < 0.09),
    };
  }

  /** The shots on screen at t and their weights (two during a dissolve). */
  private shotsAt(t: number): [Shot, number][] {
    const out: [Shot, number][] = [];
    const S = this.shots;
    for (let i = 0; i < S.length; i++) {
      const s = S[i];
      const inD = s.dissolve ? D / 2 : 0;
      const outD = S[i + 1]?.dissolve ? D / 2 : 0;
      if (t < s.a - inD || t >= s.b + outD) continue;
      let w = 1;
      if (inD > 0 && t < s.a + inD) w = remap(t, s.a - inD, s.a + inD);
      if (outD > 0 && t > s.b - outD) w = Math.min(w, 1 - remap(t, s.b - outD, s.b + outD));
      if (w > 0.001) out.push([s, w]);
    }
    if (!out.length) out.push([S[S.length - 1], 1]);
    return out;
  }

  private setLook(look: Look, cam: Cam) {
    const s = this.scene;
    this.hemi.color.set(look.hemiSky);
    this.hemi.groundColor.set(look.hemiGround);
    this.hemi.intensity = look.hemi;
    s.environment = this.env[look.envKind];
    s.environmentIntensity = look.env;
    this.key.color.set(look.keyColor);
    this.key.intensity = look.key;
    const [cx, cz, half] = look.shadow;
    this.key.target.position.set(cx, 0, cz);
    this.key.position.set(cx, 0, cz).addScaledVector(look.keyDir, 60);
    const sc = this.key.shadow.camera;
    if (sc.right !== half) {
      sc.left = sc.bottom = -half;
      sc.right = sc.top = half;
      sc.updateProjectionMatrix();
    }
    this.fog.color.set(look.fog);
    this.fog.density = look.fogDensity;
    const u = this.sky.mat.uniforms;
    const k = look.sky;
    u.uTop.value.set(k.top);
    u.uHorizon.value.set(k.horizon);
    u.uBottom.value.set(k.bottom);
    u.uCloudCol.value.set(k.cloudCol);
    [u.uClouds.value, u.uStars.value, u.uMoon.value, u.uBands.value, u.uRanges.value] = [k.clouds, k.stars, k.moon, k.bands, 0];
    this.sky.mesh.position.copy(cam.pos); // the dome follows the camera: it's at infinity
    // the set's practicals: the cafeteria's pendant lamp and window
    const w = this.world;
    w.lampLight.intensity = 10 * look.lamp; // decay 2 (world.ts): it pools on the table, the rest stays warm
    w.lampGlass.emissiveIntensity = 3.2 * look.lamp;
    w.windowGlass.emissiveIntensity = 1.3 * look.lamp;
    w.windowGlass.color.set(look.lamp > 0 ? '#2a2420' : '#6a7480'); // in the cafeteria the room glows; on the balcony it's dim glass
    for (const a of Object.values(this.cast)) {
      (a.colorMat.uniforms.uTint.value as THREE.Color).setRGB(...look.tint);
      (a.colorMat.uniforms.uRim.value as THREE.Color).setRGB(0, 0, 0);
    }
  }

  /** Point a camera along a Cam (the film's camera, or a probe for the shutter). */
  private aim(q: THREE.PerspectiveCamera, c: Cam) {
    q.fov = c.fov ?? 50;
    q.updateProjectionMatrix();
    q.position.copy(c.pos);
    q.up.set(0, 1, 0);
    q.lookAt(c.tgt);
    if (c.roll) q.rotateZ(c.roll);
    q.updateMatrixWorld();
  }

  /** How far the picture moves over the shutter, in output pixels: the most-moving of 27 probe points 2.5, 5 and 15 m
   *  out along the frame's rays. Drives the adaptive shutter and the number of subframes. */
  private shutterPx(shot: Shot, t0: number, t1: number) {
    const { W: w, H } = this.core;
    const [a, b] = this.probeCams;
    for (const [q, tt] of [[a, t0], [b, t1]] as [THREE.PerspectiveCamera, number][]) {
      q.aspect = w / H;
      this.aim(q, handheld(shot.cam(tt), tt, shot.hand ?? 1));
    }
    let px = 0;
    for (const nx of [-0.8, 0, 0.8])
      for (const ny of [-0.8, 0, 0.8])
        for (const d of [2.5, 5, 15]) {
          const v = V(nx, ny, 0.5).unproject(a).sub(a.position).normalize().multiplyScalar(d).add(a.position);
          const p0 = v.clone().project(a);
          const p1 = v.clone().project(b);
          if (Math.abs(p1.z) <= 1) px = Math.max(px, Math.hypot(((p1.x - p0.x) * w) / 2, ((p1.y - p0.y) * H) / 2));
        }
    return px;
  }

  private renderShot(shot: Shot, t: number, weight: number) {
    // a thumbnail can set its own fixed camera (Film.tsx's `thumbCam` prop); unset for the film
    const tc = (globalThis as { __thumbCam?: { pos: number[]; tgt: number[]; fov: number } | null }).__thumbCam;
    // a joined shot: the part on screen for the action, lens and handheld; inside the move, the two looks blended
    const bl = this.blendAt(shot, t);
    const p: Shot = { ...(shot.part ? shot.part(t) : shot), look: bl.look, aperture: bl.aperture };
    const cam = tc ? { pos: V(tc.pos[0], tc.pos[1], tc.pos[2]), tgt: V(tc.tgt[0], tc.tgt[1], tc.tgt[2]), fov: tc.fov } : handheld(shot.cam(t), t, p.hand ?? 1);
    this.aim(this.core.camera, cam); // before act: put() turns the cast to face this camera
    this.placed.clear();
    this.curT = t;
    p.act?.(t, this);
    for (const k of Object.keys(this.cast) as Who[]) if (!this.placed.has(k)) this.cast[k].hide();
    this.sky.mat.uniforms.uTime.value = t; // the clouds drift
    this.setLook(p.look, cam);
    this.scene.updateMatrixWorld();
    this.core.view(this.scene, weight, {
      clear: new THREE.Color(p.look.clear),
      ink: p.look.ink,
      inkFar: 60,
      bloom: p.look.bloom,
      bloomThreshold: p.look.bloomThreshold,
      focus: p.focus ? p.focus(t) : cam.pos.distanceTo(cam.tgt),
      aperture: p.aperture ?? 0,
    });
  }

  /** The look at t: a plain shot's own; inside a join's move, the two parts' looks blended. */
  private blendAt(s0: Shot, t: number): { look: Look; aperture: number } {
    const m = s0.mix ? s0.mix(t) : null;
    if (!m) {
      const x = s0.part ? s0.part(t) : s0;
      return { look: x.look, aperture: x.aperture ?? 0 };
    }
    const a = this.blendAt(m.A, t);
    const b = this.blendAt(m.B, t);
    return { look: blendObj(a.look, b.look, m.k) as Look, aperture: lerp(a.aperture, b.aperture, m.k) };
  }

  /** Draw the frame at t seconds. quality 0: one subframe (stills, previews); 1: each shot's motion blur. */
  frame(t: number, fps: number, quality: number) {
    const shots = this.shotsAt(t);
    // a dissolve's two shots go into two accumulators, are graded on their own and mixed on screen
    const two = shots.length === 2;
    this.core.begin();
    shots.forEach(([shot, w], li) => {
      this.core.setLayer(two ? li : 0);
      let n = quality > 0 ? shot.blur ?? 2 : 1;
      // the adaptive shutter: 0.15 of a frame on slow moves rising to 0.3 on fast ones (25 to
      // 70 px a frame), so drifts stay crisp and whips streak; enough subframes to sit at most 5 px apart (up to 24)
      const fast = shot.shutter === undefined && quality > 0 ? smoothstep(25, 70, this.shutterPx(shot, t - 0.5 / fps, t + 0.5 / fps)) : 0;
      const shutter = Math.min(shot.shutterMax ?? 1, shot.shutter ?? lerp(0.15, 0.3, fast)) / fps;
      if (n > 1) n = Math.max(n, Math.min(24, Math.ceil(this.shutterPx(shot, t - shutter / 2, t + shutter / 2) / 5)));
      for (let s = 0; s < n; s++) {
        this.redraw = s === 0;
        this.renderShot(shot, n > 1 ? t + ((s + 0.5) / n - 0.5) * shutter : t, (two ? 1 : w) / n);
      }
    });
    this.core.setLayer(0);
    const gradeOf = (s0: Shot): Grade => {
      const m = s0.mix ? s0.mix(t) : null;
      if (m) return blendObj(gradeOf(m.A), gradeOf(m.B), m.k) as Grade; // inside a join's move the grade travels too
      const s = s0.part ? s0.part(t) : s0;
      const g: Grade = { ...DEFAULT_GRADE, ...s.look.grade, ...(s.grade ? s.grade(t) : {}) };
      for (const k of ['exposure', 'gamma', 'lift', 'contrast', 'sat'] as const) g[k] = (g[k] ?? 1) * (this.trim[k] ?? 1);
      return g;
    };
    if (two) {
      const [[s0, w0], [s1, w1]] = shots;
      this.core.finish(gradeOf(s0), gradeOf(s1), w1 / Math.max(1e-6, w0 + w1));
    } else this.core.finish(gradeOf(shots[0][0]));
  }

  dispose() {
    this.core.dispose();
  }
}
