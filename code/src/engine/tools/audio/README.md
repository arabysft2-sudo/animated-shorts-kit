# Audio library — kit SFX + music

## Source
All sound in `templates/audio/` is original synthesized audio built with numpy + scipy only. There are no external audio assets anywhere. Source: Kamal's `animated-3d-story-program/templates/audio/`.

## Files in this directory
| File | Contents |
|------|----------|
| `dsp.py` | Verbatim port of Kamal's DSP kit: filters, noise, envelopes, stereo, reverb impulse responses, BS.1770-4 loudness, 16/24-bit WAV IO. Sample rate 48000. |
| `sfx_gen.py` | Verbatim port of all 32 public generator functions: stick_slip, creak, clink, rattle, boot, column_stomp, deck_flex, chain_groan, bolt_strain, bolt_snap, whoosh, chain_whip, timber_tear, wood_crack, bubbles, splash_big, water_bed, vox, vowel_track, oof, whoa, babble, hurrah, applause, bird_chirps, crickets, breeze, flag_flutter, swing_squeak, push_thump, hammer_hit, stroll_step. |
| `instruments.py` | Verbatim port: brass, glock, vibes, musicbox, triangle, fife, whistle, snare, snare_roll, cymbal, timpani, brush, pluck, pad. |
| `sfx.py` | `Cue` class + `render()` + generic composite helpers. Note: the `cues()` body was NOT ported — cue lists live per video. |
| `music.py` | Band/theme/oompah/melody/chorus/render plus `THEME`/`CH` chords. `build()` is the bridge-short score and cannot run on a kit timeline — it needs bridge-only `T.FLASH`/`T.HITS`/`T.PUSH0`/`T.SWING_T`. |
| `kit_timeline.py` | NEW. Reads a video's `timeline.ts` with regexes only and exposes `FPS`, `WORDS`, `SHOT_START`, `SHOT_REAL`, `END_REAL`, `VOICE_END`, `DUR`, `TOTAL`, `SHOTS` plus `shot_t()`, `shot_at()`, `word_at()`, `fr()`. `load(video_id)` must be called first. |
| `render_sfx.py` | NEW CLI. Renders a video's SFX cue list to a stereo WAV stem. |
| `mix.py` | NOT ported. Its level conventions are reused (events at naive LU −6 dB, beds not reduced; `v_ref` default −15.4 LUFS from Kamal's `cues.md`) but its master limiter is NOT in the kit path — Remotion mixes voice/bed/sfx at render time via `<Audio>`. |

## Adding SFX to a new video
1. Write `code/src/videos/<id>/sfx_cues.py` with a `cues()` function returning a list of `Cue(t, name, desc, gen, naive, kind, p, extra, lpf, send, group, cut)`. Times are in seconds on the picture clock — shots come from `SHOT_START`/`SHOT_REAL`, words from `WORDS`. `gen` is a zero-arg callable returning `(audio, anchor_seconds)`. Use fixed `rng(seed)` seeds so the stem is deterministic.
2. Run `python3 render_sfx.py <id>` from this directory (or any cwd with the full path). This writes `code/public/sfx/<id>.wav`, stereo 48 kHz 24-bit.
3. Set `AUDIO.sfx = "sfx/<id>.wav"` in the video's `set.tsx`. TS wiring is Worker B's scope.
4. Verify with `ffprobe` (48 kHz, stereo, duration == `DUR`) and the per-cue measured levels printed by the CLI.

## Level conventions
- Events: naive LU −6 dB relative to `v_ref` (measured as max momentary loudness).
- Beds: integrated loudness, not reduced.
- Distance: gain / low-pass / reverb send per Kamal's design.
- Stem: valley reverb send, high-pass at 25 Hz, fade-out in the last 0.12 s.

## `v_ref` resolution
The CLI uses `--v-ref`, else `--voice <wav>`, else `code/public/<id>/voice.wav` if present, else the documented default −15.4 LUFS (Kamal's documented voice-stem level). It always prints which source it used.

## Worked example: `01_example`
7 cues: `amb_day` bed 0.0–5.0 s, `whoosh_cam` at 2.5 s on the cut to the wave shot, 5 footsteps at 2.6 / 3.1 / 3.6 / 4.1 / 4.6 s.
- Verified stem: 48 kHz stereo 24-bit, 5.000 s, integrated −31.69 LUFS, true peak −10.83 dBTP.
- Deterministic: identical SHA-256 on re-render.
- Cue windows measure ~10× the bed RMS at declared times.

## Git boundary
The stem `.wav` is a generated artifact — never commit it.

## Honest limits
- `music.build()` and `music.sections()` are bridge-only and raise `AttributeError` (missing `T.FLASH`) on a kit timeline — expected, not a bug. Write per-video scores with the generic `Band`/`theme`/`melody`/`chorus` API instead.
- The full on-screen proof is the first fleet-rendered Short with SFX. This README claims only the stem-level proof above.
