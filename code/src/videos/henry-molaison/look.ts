// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop' | 'indoor'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const INTERIOR = {shots: ['hook', 'henry', 'doctor', 'surgery', 'forgetting', 'discovery', 'legacy'] as string[], centre: [3.5, 2.0] as [number, number], pool: [3.5, 0, 2.0] as [number, number, number],
  lamp: [3.5, 2.3, 2.0] as [number, number, number], lampPt: [3.5, 2.25, 2.0] as [number, number, number], cool: [3.5, 2.2, 2.0] as [number, number, number], warm: [3.5, 2.7, 2.0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
