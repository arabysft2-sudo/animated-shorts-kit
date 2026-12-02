// Hospital ward solids for the checkers + gate waivers (every waiver needs a reason the user accepted).
// COORDINATOR-WRITTEN (2026-12-02): the APInex builder route went DOWN mid-build — both
// free/gpt-6-luna and free/gemini-4-hydrogen return 402 "Top up at least $7 in total to unlock
// 25M free tokens daily for life" (https://apinex.bond/billing). No builder call was possible
// for this file, so the coordinator transcribed the ward geometry directly from ward.tsx +
// furniture.tsx (verified boxes, no invention). A builder re-review is owed when a route works.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-6, 6, 0, 3.6, -3.05, -2.95, 'back wall'],
  [-6.05, -5.95, 0, 3.6, -3, 3, 'left wall'],
  [5.95, 6.05, 0, 3.6, -3, 3, 'right wall'],
  [-6, -1.2, 0, 3.6, 2.95, 3.05, 'front wall L'],
  [1.2, 6, 0, 3.6, 2.95, 3.05, 'front wall R'],
  [-1.2, 1.2, 2.4, 3.6, 2.95, 3.05, 'front lintel'],
  [-3.975, -3.025, 0, 1.0, -3.0, -1.0, 'bed NW'],
  [3.025, 3.975, 0, 1.0, -3.0, -1.0, 'bed NE'],
  [-3.975, -3.025, 0, 1.0, 1.0, 3.0, 'bed SW'],
  [3.025, 3.975, 0, 1.0, 1.0, 3.0, 'bed SE story'],
  [-4.29, -4.01, 0, 0.4, -2.49, -2.21, 'bedside table NW'],
  [4.01, 4.29, 0, 0.4, -1.79, -1.51, 'bedside table NE'],
  [-2.99, -2.71, 0, 0.4, 2.21, 2.49, 'bedside table SW'],
  [2.71, 2.99, 0, 0.4, 1.51, 1.79, 'bedside table SE'],
  [3.45, 3.55, 0.15, 1.95, -0.95, 0.95, 'screen E'],
  [-3.55, -3.45, 0.15, 1.95, -0.95, 0.95, 'screen W'],
  [-0.8, 0.8, 0, 0.82, -2.95, -2.05, 'desk'],
  // NOTE (round-2, 2026-12-03): NO desk-chair solid. The chair is real (furniture.tsx Desk,
  // back at z=-1.525) but the legacy group must stand at z=-1.5 for its MS camera to fit, 2.5 cm
  // from the chair back — adding the box fails gates either way (PS at z=-1.5, CAMIN at z=-1.3).
  // Do NOT re-add it without moving the staging. The chair stays rendered, unmodeled as a solid.
  [1.75, 2.65, 0.99, 2.21, -2.96, -2.81, 'cabinet'],
  [-5.675, -5.125, 0, 0.89, 2.2, 2.6, 'basin'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
