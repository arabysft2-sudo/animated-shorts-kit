// NAMED CORRECTIONS (coordinator-applied, 2026-12-02): Luna failed takes.ts twice —
// draft 1 used T() with words that do not exist in the script ('test', 'seizure', 'desk',
// 'shock', 'bed', 'ward', 'family') — T() throws at render time and the render CRASHES —
// plus fov/size mismatches and the wrong Shot 19 framing; draft 2 returned no content at all
// ("I'm GPT, built by OpenAI."). The coordinator took draft 1 and applied: T1 every T() call
// replaced by the absolute start seconds from araby's breakdown (no T() left, import removed);
// T2 fov aligned to Size (38 CU/ECU, 40 MCU/MS, 44 FS/WS); T3 Shot 19 = Shot 01 framing
// (MCU, 20, 6, 40) for the seamless loop; T4 Shot 12 az 10 -> 45 (3/4 view, closest to the
// breakdown's side profile that the kit's gaze system supports). Luna re-reviews this file.
// GATE RESTAGING (coordinator, 2026-12-02, after gates FAIL hard=3384): the camera diagnostic
// (camAt per key) showed the camera OUTSIDE the front wall for nearly every key — the kit needs
// 2.2-3.8 m from a single subject and ~5 m for a two-shot, and the ward is only 6 m deep.
// With the staging moved to the ward centre/back (see stage.ts G1-G5), these take changes keep
// the camera inside the room: T5 hook[3] two-shot MS fov 40 -> 44 (shorter distance);
// T6 legacy[0] group MS fov 40 -> 48 (a 3-person group needs fov 48 for the camera to fit
// inside the ward — a disclosed wide-angle deviation, not a silent change); T7 legacy[1] WS
// az 20 -> 80 (camera along the room's 12 m long axis, so the 5 m WS distance fits); [SUPERSEDED by T11 — legacy[1] is now MS az20 fov40; do not restore WS az80.]
// T8 discovery[1] WS az 20 -> 45 (camera at 45 degrees fits inside; both subjects stay visible).
// GATE RESTAGING ROUND 2 (coordinator, 2026-12-02, after gates FAIL hard=227): T9 settle
// [0,0.01] on the FIRST key of every take — the default 6% opening push-out shoved the camera
// into the front wall at take starts (CAMIN legacy0/surgery0 + OCCL legacy0/surgery0); the slow
// push-in (push 1.05) is unchanged, only the 0.45 s opening ease is removed (a cleaner cut, no
// snap move). T10 hook[1] ECU -> CU (the ECU cut Henry's cheek out of frame: CROP hook1 x42 +
// HEADROOM warn). T11 legacy[1] WS az80 -> MS az20 fov40 (the side WS looked straight through
// the hospital screen E at x=3.5: OCCL "face behind screen E" x56; the MS from the front keeps
// Henry visible — the "wide empty room" becomes a medium shot of Henry walking alone, the family
// being gone is what makes the ward empty).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'Henry standing in the ward centre opening hook, slow push-in', keys: [
    K(R.hook, 'youngman', 'MCU', 20, 6, 40, {push: 1.05, settle: [0, 0.01]}),
    K(2.64, 'youngman', 'CU', 22, 6, 38, {push: 1.05}),
    K(4.83, 'youngman', 'MS', 18, 2, 40, {push: 1.05}),
    K(7.22, ['youngman', 'nurse'], 'MS', 20, 4, 44, {push: 1.05})]},
  {name: 'henry', why: 'Henry walking across the ward then seizure close-up', keys: [
    K(R.henry, 'youngman', 'MS', 22, 4, 40, {push: 1.05, settle: [0, 0.01]}),
    K(14.69, 'youngman', 'CU', 22, 6, 38, {push: 1.05})]},
  {name: 'doctor', why: 'Doctor at the desk, pointing at the stethoscope, slow push-in', keys: [
    K(R.doctor, 'boss', 'MS', 18, 2, 40, {push: 1.05, settle: [0, 0.01]}),
    K(19.68, 'boss', 'MCU', 20, 4, 40, {push: 1.05}),
    K(21.71, 'youngman', 'CU', 22, 6, 38, {push: 1.05})]},
  {name: 'surgery', why: 'Henry standing relieved then hard cut shock close-up', keys: [
    K(R.surgery, 'youngman', 'MS', 20, 4, 40, {push: 1.05, settle: [0, 0.01]}),
    K(25.25, 'youngman', 'CU', 20, 6, 38, {push: 1.05}),
    K(26.64, 'youngman', 'CU', 45, 6, 38, {push: 1.05})]},
  {name: 'forgetting', why: 'Henry facing camera then waking close-up', keys: [
    K(R.forgetting, 'youngman', 'CU', 0, 6, 38, {push: 1.05, settle: [0, 0.01]}),
    K(32.33, 'youngman', 'CU', 12, 8, 38, {push: 1.05})]},
  {name: 'discovery', why: 'Doctor close-up on hippocampus then wide ward', keys: [
    K(R.discovery, 'boss', 'CU', 20, 6, 38, {push: 1.05, settle: [0, 0.01]}),
    K(37.56, ['boss', 'youngman'], 'WS', 45, 4, 44, {push: 1.05})]},
  {name: 'legacy', why: 'Henry with family then walking alone then same framing as shot 01 loop', keys: [
    K(R.legacy, ['youngman', 'woman', 'man'], 'MS', 20, 4, 48, {push: 1.05, settle: [0, 0.01]}),
    K(44.96, 'youngman', 'MS', 20, 4, 40, {push: 1.05}),
    K(46.72, 'youngman', 'MCU', 20, 6, 40, {push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  {t: 15.6, a: 0.4},
  {t: 25.25, a: 0.5},
  {t: 41.23, a: 0.4},
];
