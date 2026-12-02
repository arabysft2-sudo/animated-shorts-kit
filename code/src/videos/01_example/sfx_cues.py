from dsp import rng, pan
import sfx_gen as G
from sfx import Cue, _cut

# 01_example sound FX cues.
# No voice track, so render_sfx.py applies the documented -15.4 LUFS default v_ref.
# Deterministic seeds; every cue time is under 5.0 s.


def _amb_day_gen():
    return (
        G.breeze(5.0, rng(7), 0.7, 0.15, 850)
        + pan(G.bird_chirps(5.0, rng(8), 0.3, "sparrow") * 0.06, -0.5),
        0.0,
    )


def cues():
    return [
        Cue(0.0, "amb_day", "quiet daytime air: soft breeze, distant sparrows (whole test)",
            _cut(_amb_day_gen, 5.0, 0.4, 0.5), -29, "bed", send=0.0),
        Cue(2.5, "whoosh_cam", "camera push to the wave shot",
            (lambda r=rng(25): (G.whoosh(0.6, r, 0.09, 330, 2000, 0.8, 0.18, 0.15), 0.09)),
            -11, send=0.12),
        Cue(2.6, "step", "footstep 1/5 (wave shot)",
            (lambda r=rng(100): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(3.1, "step", "footstep 2/5 (wave shot)",
            (lambda r=rng(101): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(3.6, "step", "footstep 3/5 (wave shot)",
            (lambda r=rng(102): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(4.1, "step", "footstep 4/5 (wave shot)",
            (lambda r=rng(103): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
        Cue(4.6, "step", "footstep 5/5 (wave shot)",
            (lambda r=rng(104): (G.stroll_step(r, 0.5), 0.0)), -9, group="steps", send=0.15),
    ]
