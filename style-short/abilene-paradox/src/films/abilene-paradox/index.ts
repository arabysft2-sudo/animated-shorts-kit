// The Abilene Paradox: 156 words, 64.59 s of narration, 36 phrase-level shots, EM Clips.
// Captions: Cairo Black (the house style's Arabic caption font), one word at a time, centred at 70% of the height,
// white with a thin black outline, no box — changing on every spoken word, independent of the cuts.
import { FilmDef, Word } from '../../types';
import { DURATION, Film } from './film';
import words from './words.json';

export const abileneParadox: FilmDef = {
  id: 'AbileneParadox',
  duration: DURATION,
  words: words as Word[],
  captions: { words: 1, y: 0.7, lead: 0.13, font: 'CairoBlack', weight: 900, size: 74 },
  voice: 'abilene-paradox/voice.wav',
  create: (canvas, o) => Film.create(canvas, o),
};
