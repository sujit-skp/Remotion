# bells.py <part.mp4> <voice.wav> <part start s> <cue s>... : residual (mix - voice) RMS over 400 ms from each cue vs the voice RMS (speech level) → dB under
import subprocess, sys, numpy as np
mp4, voice, start = sys.argv[1], sys.argv[2], float(sys.argv[3]); cues = [float(x) for x in sys.argv[4:]]
def rd(args):
    raw = subprocess.run(["ffmpeg", "-v", "error", *args, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32)
mix = rd(["-i", mp4]); n = len(mix)
vo_full = rd(["-ss", str(max(0, start - 0.1)), "-t", str(n / 48000 + 1.2), "-i", voice])
pad = int(min(0.1, start) * 48000)
# best sample lag (±40 ms) on the first 20 s, by least residual energy
seg = mix[48000:48000 * 21]
best = min(range(-1920, 1921, 1), key=lambda L: float(np.sum((seg - vo_full[pad + L + 48000:pad + L + 48000 + len(seg)]) ** 2)) if L % 8 == 0 else 1e18)
best = min(range(best - 8, best + 9), key=lambda L: float(np.sum((seg - vo_full[pad + L + 48000:pad + L + 48000 + len(seg)]) ** 2)))
vo = vo_full[pad + best:pad + best + n]
vo = np.pad(vo, (0, n - len(vo)))  # the last part runs past the end of the voice (fade tail)
print(f"lag {best} samples ({best / 48:.2f} ms)")
res = mix - vo
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
# speech level: median RMS of 400 ms voice windows that hold speech
w = 19200; vw = [db(vo[i:i + w]) for i in range(0, n - w, w)]; sp = np.median([v for v in vw if v > -45])
for c in cues:
    i = int((c - start) * 48000); best = max(db(res[j:j + w]) for j in range(max(0, i - 4800), i + 24000, 2400))
    print(f"cue {c:8.3f}: residual {best:6.1f} dBFS, speech {sp:6.1f} → {sp - best:5.1f} dB under {'OK' if sp - best >= 18 else 'TOO LOUD'}")
