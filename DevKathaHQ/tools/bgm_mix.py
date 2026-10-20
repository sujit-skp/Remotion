"""Build a story's music.mp3 from the user's own BGM tracks (DevKathaHQ/bgm/), following music-plan.json.

    py -3.11 DevKathaHQ/tools/bgm_mix.py "DevKathaHQ/Stories/<story>"

Reads <story>/bgm.json:
    { "lufs": -24,                                   # level of the music bed (the old procedural music sat at -24 LUFS)
      "tracks": { "cello": "bgm/cello bgm.mp3", ... },  # paths relative to DevKathaHQ/
      "moods":  { "mystery": "cello", "calm": "temple", ... } }   # mood (from music-plan.json) -> track
and <story>/music-plan.json (tools/music_plan.py --plan-only): segment starts in video time, each 1.5 s before its cut.

- Every track is gain-matched to the same loudness (linear gain, dynamics untouched).
- A track that is shorter than its stretch loops: its fade-out tail and leading silence are cut and the loop joins with a
  2.5 s equal-power crossfade.
- Consecutive segments on the same track play straight through; a track that comes back later continues where it
  stopped (so the favourite isn't heard from its first bar every time).
- Segment changes crossfade over 3 s starting at the segment start (= centred on the scene cut).
- 3 s fade-out at the end. Output: <story>/media/audio/music.mp3 (stereo 48 kHz, 256k).
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48000
ROOT = Path(__file__).resolve().parents[1]  # DevKathaHQ/
XFADE = 3.0
LOOP_XFADE = 2.5


def decode(path: Path) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()


def lufs(path: Path) -> float:
    out = subprocess.run(["ffmpeg", "-v", "info", "-i", str(path), "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
                         capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    line = [l for l in out.splitlines() if l.strip().startswith("I:")][-1]
    return float(line.split()[1])


def loop_region(a: np.ndarray) -> tuple[int, int]:
    """Cut leading silence and the closing fade: keep up to the last 0.5 s window still within 6 dB of the median level."""
    win = SR // 2
    n = len(a) // win
    rms = np.sqrt((a[: n * win].reshape(n, win, 2) ** 2).mean(axis=(1, 2)) + 1e-12)
    db = 20 * np.log10(rms)
    med = np.median(db)
    loud = np.where(db > med - 6)[0]
    start = int(np.where(db > med - 20)[0][0]) * win
    end = (int(loud[-1]) + 1) * win
    return start, end


class Track:
    def __init__(self, path: Path, gain_db: float):
        a = decode(path) * (10 ** (gain_db / 20))
        s, e = loop_region(a)
        self.a = a[s:e]
        self.pos = 0  # playhead, so a track that returns continues where it stopped

    def take(self, n: int) -> np.ndarray:
        """n samples from the playhead, looping with an equal-power crossfade."""
        x = int(LOOP_XFADE * SR)
        out = np.zeros((n, 2), dtype=np.float32)
        got = 0
        while got < n:
            left = len(self.a) - self.pos
            if left > x and got + left - x >= n:  # the rest fits without reaching the loop seam
                out[got:] = self.a[self.pos : self.pos + n - got]
                self.pos += n - got
                return out
            # play up to the seam, then crossfade the tail into the track start
            body = max(0, left - x)
            k = min(body, n - got)
            out[got : got + k] = self.a[self.pos : self.pos + k]
            got += k
            self.pos += k
            if got >= n:
                return out
            t = np.linspace(0, np.pi / 2, x, dtype=np.float32)[:, None]
            tail = self.a[self.pos : self.pos + x]
            seam = tail * np.cos(t)[: len(tail)] + self.a[: len(tail)] * np.sin(t)[: len(tail)]
            k = min(len(seam), n - got)
            out[got : got + k] = seam[:k]
            got += k
            self.pos = len(seam)
        return out


def main():
    story = Path(sys.argv[1]).resolve()
    cfg = json.loads((story / "bgm.json").read_text(encoding="utf-8"))
    plan = json.loads((story / "music-plan.json").read_text(encoding="utf-8"))
    target = cfg.get("lufs", -24)

    tracks = {}
    for key, rel in cfg["tracks"].items():
        p = ROOT / rel
        g = target - lufs(p)
        tracks[key] = Track(p, g)
        print(f"  {key:8s} {rel}  gain {g:+.1f} dB, loop {len(tracks[key].a) / SR:.1f} s")

    total = int(plan["duration"] * SR)
    segs = plan["segments"]
    # merge consecutive segments that use the same track
    runs = []
    for i, s in enumerate(segs):
        key = cfg["moods"][s["mood"]]
        start = int(s["start"] * SR)
        if runs and runs[-1][0] == key:
            continue
        runs.append([key, start])
    xf = int(XFADE * SR)
    mix = np.zeros((total + xf, 2), dtype=np.float32)
    for i, (key, start) in enumerate(runs):
        end = runs[i + 1][1] + xf if i + 1 < len(runs) else total
        piece = tracks[key].take(end - start)
        # equal-power fade in (except the first) and fade out into the next run
        if i > 0:
            t = np.linspace(0, np.pi / 2, xf, dtype=np.float32)[:, None]
            piece[:xf] *= np.sin(t)
        if i + 1 < len(runs):
            t = np.linspace(0, np.pi / 2, xf, dtype=np.float32)[:, None]
            piece[-xf:] *= np.cos(t)
        mix[start : start + len(piece)] += piece
        print(f"  {start / SR:7.1f}s  {key}")
    mix = mix[:total]
    fo = int(3.0 * SR)
    mix[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)[:, None]
    peak = float(np.abs(mix).max())
    if peak > 0.98:
        mix *= 0.98 / peak

    out = story / "media" / "audio" / "music.mp3"
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                    "-c:a", "libmp3lame", "-b:a", "256k", str(out)], input=mix.tobytes(), check=True)
    print(f"music.mp3: {total / SR:.1f} s, {len(runs)} runs, peak {20 * np.log10(peak + 1e-9):.1f} dBFS, {lufs(out):.1f} LUFS")


if __name__ == "__main__":
    main()
