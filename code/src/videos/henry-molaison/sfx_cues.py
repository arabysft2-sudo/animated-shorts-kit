from dsp import rng
import sfx_gen as G
from sfx import Cue, _cut

# Henry Molaison Short (49.600 s, hook->legacy loop). Voice is present (araby's 49.600 s narration).
# The assemble step calls render_sfx.py WITHOUT --voice, so the SFX stem uses the documented
# -15.4 LUFS default v_ref and voice + SFX are mixed later with amix normalize=0.
# Deterministic seeds (different rng n per cue); every cue time is under 49.6 s.
# Levels: bed -29 dB, events -9 to -11 dB so SFX never drowns the voice.


def _amb_ward_gen():
    return (
        G.breeze(49.6, rng(7), 0.5, 0.15, 850),
        0.0,
    )


def cues():
    return [
        Cue(0.0, "amb_ward", "quiet hospital room tone for the whole video",
            _cut(_amb_ward_gen, 49.6, 0.4, 0.5), -29, "bed", send=0.0),
        Cue(10.58, "whoosh_hook_henry", "soft scene-transition whoosh",
            (lambda r=rng(20): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)), -11, send=0.12),
        Cue(16.77, "whoosh_henry_doctor", "soft scene-transition whoosh",
            (lambda r=rng(21): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)), -11, send=0.12),
        Cue(23.33, "whoosh_doctor_surgery", "soft scene-transition whoosh",
            (lambda r=rng(22): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)), -11, send=0.12),
        Cue(29.26, "whoosh_surgery_forgetting", "soft scene-transition whoosh",
            (lambda r=rng(23): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)), -11, send=0.12),
        Cue(34.80, "whoosh_forgetting_discovery", "soft scene-transition whoosh",
            (lambda r=rng(24): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)), -11, send=0.12),
        Cue(40.45, "whoosh_discovery_legacy", "soft scene-transition whoosh",
            (lambda r=rng(25): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)), -11, send=0.12),
        Cue(11.0, "step_1", "Henry's footstep 1/9 crossing the ward",
            (lambda r=rng(100): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(11.5, "step_2", "Henry's footstep 2/9",
            (lambda r=rng(101): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(12.0, "step_3", "Henry's footstep 3/9",
            (lambda r=rng(102): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(12.5, "step_4", "Henry's footstep 4/9",
            (lambda r=rng(103): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(13.0, "step_5", "Henry's footstep 5/9",
            (lambda r=rng(104): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(13.5, "step_6", "Henry's footstep 6/9",
            (lambda r=rng(105): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(14.0, "step_7", "Henry's footstep 7/9",
            (lambda r=rng(106): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(14.5, "step_8", "Henry's footstep 8/9",
            (lambda r=rng(107): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(15.0, "step_9", "Henry's footstep 9/9",
            (lambda r=rng(108): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(15.6, "seizure_gasp", "gasp when the seizure hits",
            (lambda r=rng(120): (G.oof(r, kind="oof"), 0.0)), -9, send=0.15),
        Cue(23.5, "instrument_clink", "instrument set down after the operation (post-op beat; no surgeon on screen)",
            (lambda r=rng(130): (G.clink(r), 0.0)), -11, send=0.15),
        Cue(24.5, "bed_creak", "bed creak nearby as Henry stands in relief (he is standing, not in bed)",
            (lambda r=rng(140): (G.creak(0.8, r), 0.0)), -11, send=0.15),
        Cue(41.0, "family_murmurs", "low-level room murmur bed for family scene (babble base not available; substituted with soft breeze)",
            (lambda r=rng(150): (G.breeze(4.0, r, 0.3, 0.15, 850), 0.0)), -29, "bed", send=0.0),
        Cue(46.72, "whoosh_loop", "soft whoosh for final loop back to Shot 01",
            (lambda r=rng(26): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)), -11, send=0.12),
    ]
