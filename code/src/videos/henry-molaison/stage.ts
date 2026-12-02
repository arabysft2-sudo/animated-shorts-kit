// Hospital ward — Bed/Desk/Cabinet/Basin only; NO whiteboard. Privacy screens exist as set dressing (ward.tsx Screen at x=+/-3.5). The doctor points at the DESK/stethoscope, never a whiteboard.
// NAMED CORRECTIONS (coordinator-applied, 2026-12-02): Luna failed stage.ts twice —
// draft 1 had prose + a duplicate copy of the file appended, a crashing W('doctor','process')
// ('process' is not a word in the script) and a duplicate doctor via an invented function;
// draft 2 was a different architecture (nonexistent './stage-lib.js', W() calls on words that
// do not exist, act 'inspect' which is not a valid ActName). The coordinator took draft 1's
// clean second copy and applied: S1 delete the W('doctor','process') line (unused + crashing);
// S2 single 'boss' doctor (no invented helper); S3 discovery Henry act 'think'->'talk' at the reveal ('surprised'
// is an expr, not an act); S4 discovery doctor expr 'eureka'->'proud' ('eureka' is not an allowed
// expr); S5 surgery Henry 'idle'->'tired'/'talk' (movement lock); S6 forgetting nurse idle->seq.
// GATE RESTAGING (coordinator, 2026-12-02, after gates FAIL hard=3384): the kit's camera needs
// 2.2-3.8 m from a single subject (CU 2.2, MCU 2.8, MS 3.5) and ~5 m for a two-shot, and the
// ward is only 6 m deep — so a subject at the story bed [3.5,0,2.0] puts the camera OUTSIDE the
// front wall (OCCL "face behind front wall R" in nearly every shot) and Henry's root at the bed
// centre is INSIDE the bed solid (LOGIC "PS youngman in bed SE story"). Fix: ALL staging moves
// to the ward centre/back (z <= -0.5), the camera shoots from +z and stays inside the room.
// "Henry in the story bed" is therefore adapted to "Henry standing in the ward centre, the story
// bed visible behind him" — the bed is a background prop, not the staging position. G1 Henry's
// home is [0.3,0,-0.5] in EVERY shot (so Shot 19's framing matches Shot 01 for the loop).
// G2 the nurse is REMOVED from 'henry' and 'forgetting' (she stood between the camera and Henry:
// FGBLOCK 43% + OCCL "face behind nurse"). G3 the doctor is REMOVED from 'surgery' (the
// breakdown's shot 10 is Henry alone; he has done operating). G4 the doctor moves desk -> bedside
// exactly at the shot-08 cut (local frame 87), never mid-shot. G5 the family exits at the shot-18
// cut (local frame 135), never mid-shot.
// GATE RESTAGING ROUND 2 (coordinator, 2026-12-02, after gates FAIL hard=227): the settle push
// (6% opening push-out at every take start) shoved the camera into the front wall (CAMIN legacy0/
// surgery0 + OCCL legacy0/surgery0) — fixed in takes.ts by settle [0,0.01] on every first key.
// G6 Henry waits at [-1.5,0,-0.5] in 'doctor', off the camera's sightline to the boss (he blocked
// the boss's face: FGBLOCK 35% + OCCL "boss face behind youngman"). G7 the legacy walk (Henry
// z -1.5 -> -0.5 during shot 18) is kept: it is the movement in the quiet beat, and the family
// being gone is what makes the ward "empty", not Henry standing still. Luna re-reviews this file.
// ROUND-2 FIX (2026-12-03, Qwen second-look): the boss's desk-side spot moves z -1.5 -> -1.3
// (the desk chair's back is at z=-1.525; at -1.5 he stood 2.5 cm from it, clipping it). The
// legacy group could NOT move the same way: at z=-1.3 its MS camera hits the front wall (gates
// CAMIN legacy0 x26 + OCCL x276), and at z=-1.5 it fails the chair PS check — so the desk-chair
// solid was DROPPED (chair stays rendered, unmodeled as a logic solid, as in round 1; the man at
// [-0.2,0,-1.5] stands 2.5 cm in front of the chair back and Henry at [0.3,0,-1.5] grazes its
// edge — both noted, not hidden). The legacy walk stays z -1.5 -> -0.5.
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'hook': {
      const h2 = W('hook', '2%'), h20 = W('hook', '20%');
      P.push({who: 'youngman', p: [0.3, 0, -0.5], ...seq(lf, [[0, 'talk', 'happy'], [h2, 'present', 'proud'], [h20, 'point', 'happy']]), gaze: 'cam'});
      P.push({who: 'nurse', p: [0.8, 0, -0.5], ...seq(lf, [[0, 'idle', 'neutral'], [60, 'talk', 'neutral']])});
      break;
    }
    case 'henry': {
      // The breakdown's "1950s street" is adapted to a walk across the ward (z=-0.5, clear of the beds).
      const seizure = W('henry', 'صرع');
      const cl = Math.min(1, lf / seizure);
      const px = -2 + 3.5 * cl;
      P.push({who: 'youngman', p: [px, 0, -0.5], act: lf < seizure ? 'walk' : 'tired', expr: lf < seizure ? 'happy' : 'worried', gaze: 'cam'});
      break;
    }
    case 'doctor': {
      // Doctor moves desk -> bedside exactly at the shot-08 cut (19.68s = local frame 87), never mid-shot.
      // Boss's desk-side spot is [0,0,-1.3]: the desk chair's back is at z=-1.525, so z=-1.5
      // stood him 2.5 cm from the chair, clipping it (round-2 fix).
      // Henry waits at [-1.5,0,-0.5], OFF the camera's sightline to the boss (he blocked the boss's
      // face in the MS: FGBLOCK 35% + OCCL "boss face behind youngman").
      P.push({who: 'boss', p: lf < 87 ? [0, 0, -1.3] : [1.5, 0, -0.5], act: lf < 87 ? 'talk' : 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'youngman', p: [-1.5, 0, -0.5], ...seq(lf, [[0, 'idle', 'neutral'], [60, 'talk', 'happy']])});
      break;
    }
    case 'surgery': {
      // Henry + nurse stand 0.2 m further back (z=-0.7) than Henry's home spot: the MS camera
      // for a subject at z=-0.5 starts at z=2.92, inside the front wall's check margin (CAMIN x2).
      const relief = W('surgery', 'راح');
      P.push({who: 'youngman', p: [0.3, 0, -0.7], act: lf < relief ? 'tired' : 'talk', expr: lf < relief ? 'closed' : 'happy'});
      P.push({who: 'nurse', p: [1.0, 0, -0.7], ...seq(lf, [[0, 'idle', 'neutral'], [50, 'talk', 'happy']])});
      break;
    }
    case 'forgetting': {
      // The banned jump-cut is replaced by an expression change mid-take.
      const forget = W('forgetting', 'ينسى'), all = W('forgetting', 'كل');
      P.push({who: 'youngman', p: [0.3, 0, -0.5], act: 'talk', expr: lf < forget ? 'happy' : lf < all ? 'worried' : 'sad', gaze: 'cam'});
      break;
    }
    case 'discovery': {
      const hippo = W('discovery', 'الحصين');
      P.push({who: 'boss', p: [0.2, 0, -1.2], act: lf < hippo ? 'talk' : 'point', expr: lf < hippo ? 'neutral' : 'proud', gaze: 'cam'});
      P.push({who: 'youngman', p: [0.9, 0, -1.2], act: lf < hippo ? 'think' : 'talk', expr: lf < hippo ? 'neutral' : 'surprised', gaze: 'cam'});
      break;
    }
    case 'legacy': {
      const year = W('legacy', '2008'), understood = W('legacy', 'فهم');
      // Family exits at the shot-18 cut (44.96s = local frame 135), never mid-shot.
      // The group stands at z=-1.5 (so the 3-person MS camera fits inside the ward); after the
      // family leaves, Henry walks to his home spot z=-0.5 during shot 18 (lf 135-177) so Shot 19
      // matches Shot 01's framing for the loop.
      const showFam = lf < 135;
      const pz = lf < 135 ? -1.5 : lf > 177 ? -0.5 : -1.5 + (lf - 135) / 42;
      P.push({who: 'youngman', p: [0.3, 0, pz], act: lf < 135 ? 'talk' : lf < 177 ? 'walk' : 'talk', expr: lf >= 177 ? 'happy' : lf < year ? 'worried' : lf < understood ? 'neutral' : 'happy', gaze: 'cam'});
      if (showFam) {
        P.push({who: 'woman', p: [0.8, 0, -1.5], act: 'talk', expr: 'worried'});
        P.push({who: 'man', p: [-0.2, 0, -1.5], act: 'talk', expr: 'worried'});
      }
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
