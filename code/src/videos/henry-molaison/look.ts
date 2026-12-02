// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop' | 'indoor'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
// INTERIOR rig recentered (round-2 fix, 2026-12-03): the action is at the ward centre/back
// (x -2..1.5, z -1.5..-0.5), not the story-bed corner. centre/pool sit on Henry's home spot
// [0.3,-0.5]; lamp/lampPt sit on the real desk-lamp fixture (desk at [0,0,-2.5], lamp sphere
// local [-0.5,0.9,-0.2] -> world [-0.5,0.9,-2.7]); cool/warm fills stay over the action.
export const INTERIOR = {shots: ['hook', 'henry', 'doctor', 'surgery', 'forgetting', 'discovery', 'legacy'] as string[], centre: [0.3, -0.5] as [number, number], pool: [0.3, 0, -0.5] as [number, number, number],
  lamp: [-0.5, 0.9, -2.7] as [number, number, number], lampPt: [-0.5, 0.85, -2.7] as [number, number, number], cool: [0.3, 2.2, -0.5] as [number, number, number], warm: [0.3, 2.7, -0.5] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
