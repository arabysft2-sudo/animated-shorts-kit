"""Picture-clock adapter for a video's timeline.ts.

Reads ``code/src/videos/<video_id>/timeline.ts`` (regex-only parse, no TS
execution) and exposes the picture clock in Kamal's shape:

    FPS, WORDS, SHOT_START, SHOT_REAL, END_REAL, VOICE_END, DUR, TOTAL,
    SHOTS, VIDEO_ID

``DUR``/``TOTAL`` initialise to ``None`` and must be populated by
``load(video_id)`` before any ``sfx.render()`` / ``music`` use.
"""

from __future__ import annotations

import os
import re
from typing import Any, Dict, List, Tuple

# Defaults before load() is called.
FPS: int = 30
WORDS: List[Tuple[str, float, float]] = []
SHOT_START: Dict[str, int] = {}
SHOT_REAL: Dict[str, float] = {}
END_REAL: float | None = None
VOICE_END: float | None = None
DUR: float | None = None
TOTAL: int | None = None
SHOTS: Dict[str, Tuple[int, int]] = {}
VIDEO_ID: str | None = None


def _parse_number(text: str) -> float:
    return float(text.strip())


def _parse_words(text: str) -> List[Tuple[str, float, float]]:
    entries: List[Tuple[str, float, float]] = []
    for m in re.finditer(r"\[\s*'([^']*)'\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\]", text):
        entries.append((m.group(1), float(m.group(2)), float(m.group(3))))
    return entries


def _parse_pairs(text: str) -> List[Tuple[float, float]]:
    pairs: List[Tuple[float, float]] = []
    for m in re.finditer(r"\[\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\]", text):
        pairs.append((float(m.group(1)), float(m.group(2))))
    return pairs


def _parse_dict(text: str) -> Dict[str, Any]:
    # Kit timeline.ts dicts use UNQUOTED keys: {intro: 0, wave: 75}.
    result: Dict[str, Any] = {}
    for m in re.finditer(r"([A-Za-z0-9_]+)\s*:\s*(\[[^\]]*\]|{[^}]*}|[0-9.]+)", text):
        key = m.group(1)
        value = m.group(2)
        if value.startswith("["):
            result[key] = _parse_pairs(value)[0] if _parse_pairs(value) else None
        elif value.startswith("{"):
            inner: Dict[str, int] = {}
            for mm in re.finditer(r"([A-Za-z0-9_]+)\s*:\s*([0-9]+)", value):
                inner[mm.group(1)] = int(mm.group(2))
            result[key] = inner
        else:
            try:
                result[key] = int(value)
            except ValueError:
                result[key] = float(value)
    return result


def load(video_id: str, kit_root: str | None = None) -> Dict[str, Any]:
    """Load timeline.ts for ``video_id`` and populate module globals.

    Returns a dict of the parsed values and sets ``FPS``, ``WORDS``,
    ``SHOT_START``, ``SHOT_REAL``, ``END_REAL``, ``VOICE_END``, ``DUR``,
    ``TOTAL``, ``SHOTS`` and ``VIDEO_ID`` on the module.
    """
    global FPS, WORDS, SHOT_START, SHOT_REAL, END_REAL, VOICE_END
    global DUR, TOTAL, SHOTS, VIDEO_ID

    if kit_root is None:
        kit_root = os.path.dirname(
            os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
        )
    timeline_path = os.path.join(kit_root, "src", "videos", video_id, "timeline.ts")
    if not os.path.isfile(timeline_path):
        raise FileNotFoundError(f"timeline.ts not found: {timeline_path}")

    with open(timeline_path, "r", encoding="utf-8") as fh:
        source = fh.read()

    def required(pattern: str, name: str) -> str:
        m = re.search(pattern, source)
        if not m:
            raise ValueError(f"could not parse {name} from {timeline_path}")
        return m.group(1)

    # NOTE: generated timeline.ts lines carry a TS type annotation between the
    # name and `=` (e.g. `export const WORDS: [string, number, number][] = ...`),
    # so the patterns allow `[^=]*` there. Values are single-line in generated
    # files, but the patterns tolerate multi-line values too.
    fps_text = required(r"export\s+const\s+FPS\s*=\s*([0-9]+)", "FPS")
    fps = int(fps_text)
    words_text = required(r"export\s+const\s+WORDS[^=]*=\s*(\[[\s\S]*?\]);", "WORDS")
    shot_start_text = required(r"export\s+const\s+SHOT_START[^=]*=\s*(\{[\s\S]*?\});", "SHOT_START")
    shot_real_text = required(r"export\s+const\s+SHOT_REAL[^=]*=\s*(\{[\s\S]*?\});", "SHOT_REAL")
    end_real_text = required(r"export\s+const\s+END_REAL\s*=\s*([0-9.]+)", "END_REAL")
    voice_end_text = required(r"export\s+const\s+VOICE_END\s*=\s*([0-9.]+)", "VOICE_END")

    FPS = fps
    WORDS = _parse_words(words_text)
    SHOT_START = {k: int(v) for k, v in _parse_dict(shot_start_text).items()}
    raw_shot_real = _parse_dict(shot_real_text)
    SHOT_REAL = {k: float(v) for k, v in raw_shot_real.items()}
    END_REAL = float(end_real_text)
    VOICE_END = float(voice_end_text)
    if FPS <= 0:
        raise ValueError(f"FPS must be positive, got {FPS} in {timeline_path}")
    if END_REAL <= 0 or VOICE_END <= 0:
        raise ValueError(f"END_REAL/VOICE_END must be positive in {timeline_path}")

    # DUR is the PICTURE length (END_REAL), not the voice length: a tail
    # beyond the voice (music/ambience) must still be in the stem.
    DUR = END_REAL
    TOTAL = round(DUR * FPS)
    VIDEO_ID = video_id

    # Build ordered SHOTS: (start_frame, end_frame); end = next shot start or TOTAL.
    ordered = sorted(SHOT_START.items(), key=lambda kv: kv[1])
    shots: Dict[str, Tuple[int, int]] = {}
    for i, (name, start_frame) in enumerate(ordered):
        if i + 1 < len(ordered):
            end_frame = ordered[i + 1][1]
        else:
            end_frame = TOTAL
        shots[name] = (start_frame, end_frame)
    SHOTS = shots

    return {
        "FPS": FPS,
        "WORDS": WORDS,
        "SHOT_START": SHOT_START,
        "SHOT_REAL": SHOT_REAL,
        "END_REAL": END_REAL,
        "VOICE_END": VOICE_END,
        "DUR": DUR,
        "TOTAL": TOTAL,
        "SHOTS": SHOTS,
        "VIDEO_ID": VIDEO_ID,
        "timeline_path": timeline_path,
    }


def fr(f: float) -> float:
    """Convert frame count to seconds."""
    return f / FPS


def shot_t(name: str) -> Tuple[float, float]:
    """Return ``(start_s, end_s)`` for a shot name."""
    start_frame, end_frame = SHOTS[name]
    return (start_frame / FPS, end_frame / FPS)


def shot_at(t: float) -> str | None:
    """Return the name of the shot containing time ``t`` (last shot if >= DUR)."""
    if not SHOTS:
        return None
    ordered = sorted(SHOTS.items(), key=lambda kv: kv[1][0])
    chosen = ordered[-1][0]
    for name, (start_frame, end_frame) in ordered:
        start_s = start_frame / FPS
        end_s = end_frame / FPS
        if start_s <= t < end_s:
            chosen = name
            break
    return chosen


def word_at(t: float) -> str | None:
    """Return the word active at ``t``, or None (kit-only helper)."""
    for word, start, end in WORDS:
        if start <= t < end:
            return word
    return None


__all__ = [
    "load",
    "fr",
    "shot_t",
    "shot_at",
    "word_at",
    "FPS",
    "WORDS",
    "SHOT_START",
    "SHOT_REAL",
    "END_REAL",
    "VOICE_END",
    "DUR",
    "TOTAL",
    "SHOTS",
    "VIDEO_ID",
]
