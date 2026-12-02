"""CLI to render an SFX stem for a video.

Usage:
    python3 render_sfx.py <video-id> [--voice <wav>] [--v-ref <LUFS>] [--out <path>]
"""

from __future__ import annotations

import argparse
import importlib.util
import os
import sys
import re

import numpy as np

# Audio dir is this file's own directory; kit code dir = parents[4] of it.
AUDIO_DIR = os.path.dirname(os.path.abspath(__file__))
KIT_CODE_DIR = os.path.dirname(
    os.path.dirname(os.path.dirname(os.path.dirname(AUDIO_DIR)))
)
if AUDIO_DIR not in sys.path:
    sys.path.insert(0, AUDIO_DIR)

import dsp  # noqa: E402
import kit_timeline as T  # noqa: E402
import sfx  # noqa: E402

DEFAULT_V_REF = -15.4  # LUFS, Kamal's documented voice-stem level (cues.md)


def _module_name(video_id: str) -> str:
    safe = re.sub(r"[^A-Za-z0-9]", "_", video_id)
    return f"sfx_cues_{safe}"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Render an SFX stem for a video.")
    parser.add_argument("video_id", help="Video id, e.g. 01_example")
    parser.add_argument("--voice", default=None, help="Path to voice stem wav (for v_ref).")
    parser.add_argument("--v-ref", type=float, default=None, help="Override v_ref in LUFS.")
    parser.add_argument("--out", default=None, help="Output wav path.")
    args = parser.parse_args(argv)

    video_id = args.video_id

    # Timeline.
    try:
        T.load(video_id, kit_root=KIT_CODE_DIR)
    except FileNotFoundError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1
    except ValueError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1

    # Locate / import the video's sfx_cues.py.
    cues_path = os.path.join(KIT_CODE_DIR, "src", "videos", video_id, "sfx_cues.py")
    if not os.path.isfile(cues_path):
        print(f"error: missing sfx_cues.py for video {video_id}: {cues_path}", file=sys.stderr)
        return 1

    spec = importlib.util.spec_from_file_location(_module_name(video_id), cues_path)
    if spec is None or spec.loader is None:
        print(f"error: cannot load sfx_cues module from {cues_path}", file=sys.stderr)
        return 1
    cues_mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(cues_mod)
    if not hasattr(cues_mod, "cues"):
        print(f"error: {cues_path} has no cues() function", file=sys.stderr)
        return 1
    cues_list = cues_mod.cues()
    if not cues_list:
        print(f"error: empty cue list from {cues_path}", file=sys.stderr)
        return 1

    # Resolve v_ref.
    v_ref_source = ""
    if args.v_ref is not None:
        v_ref = args.v_ref
        v_ref_source = f"command-line --v-ref {v_ref} LUFS"
    elif args.voice is not None:
        if not os.path.isfile(args.voice):
            print(f"error: --voice file not found: {args.voice}", file=sys.stderr)
            return 1
        voice, _sr = dsp.read_wav(args.voice)
        v_ref = dsp.integrated(voice)
        v_ref_source = f"--voice {args.voice} (integrated {v_ref:.2f} LUFS)"
    else:
        default_voice_path = os.path.join(KIT_CODE_DIR, "public", video_id, "voice.wav")
        if os.path.isfile(default_voice_path):
            voice, _sr = dsp.read_wav(default_voice_path)
            v_ref = dsp.integrated(voice)
            v_ref_source = f"{default_voice_path} (integrated {v_ref:.2f} LUFS)"
        else:
            v_ref = DEFAULT_V_REF
            v_ref_source = (
                "default — no voice stem; Kamal cues.md documented voice level"
            )
            print(f"v_ref: {v_ref} LUFS ({v_ref_source})")

    # Render.
    try:
        stem, measured_cues = sfx.render(v_ref, cues_list)
    except Exception as exc:  # noqa: BLE001
        print(f"error: sfx.render failed: {exc}", file=sys.stderr)
        return 1

    if stem is None or float(np.abs(stem).max()) == 0.0:
        print("error: rendered stem is silent (max abs == 0)", file=sys.stderr)
        return 1

    # Output path.
    if args.out is not None:
        out_path = args.out
    else:
        out_path = os.path.join(KIT_CODE_DIR, "public", "sfx", f"{video_id}.wav")
    out_dir = os.path.dirname(out_path)
    if out_dir and not os.path.isdir(out_dir):
        os.makedirs(out_dir, exist_ok=True)

    dsp.write_wav(out_path, stem, bits=24)

    # Report.
    stem_lufs = dsp.integrated(stem)
    peak = dsp.true_peak(stem)
    duration = stem.shape[-1] / dsp.SR

    print(f"video id: {video_id}")
    print(f"DUR: {T.DUR} s")
    print(f"cue count: {len(measured_cues)}")
    print(f"v_ref used: {v_ref:.2f} LUFS ({v_ref_source})")
    print(f"output: {out_path}")
    print(f"stem integrated: {stem_lufs:.2f} LUFS")
    print(f"true peak: {peak:.2f} dBTP")
    print(f"duration: {duration:.3f} s")
    for cue in measured_cues:
        print(f"t={cue.t:.3f} {cue.name} measured-LU-vs-voice={getattr(cue, 'measured', float('nan')):.2f}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
