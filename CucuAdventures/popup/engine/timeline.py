# Film timeline from a cast.mjs voiceover: each line moved to its film time (holds inserted before chosen lines),
# then the film's voice track is rebuilt from the per-line slices so picture holds (book closing, page turns) never cut a word.
#   python -X utf8 timeline.py <voiceover.json> <voiceover.wav> <holds.json> <out timeline.json> <out voice.wav> [--until <line id>]
import json, sys, numpy as np
from scipy.io import wavfile
vo, wav, holds, out_json, out_wav = sys.argv[1:6]
until = int(sys.argv[sys.argv.index('--until') + 1]) if '--until' in sys.argv else None
d = json.load(open(vo, encoding='utf8')); HJ = json.load(open(holds, encoding='utf8'))
FIX = {int(k): v for k, v in HJ.pop('words', {}).items()}   # measured word times for lines Azure mis-timed: id -> [[s, e], ...]
H = {int(k): v for k, v in HJ.items()}
for l in d['lines']:
    if l['id'] in FIX: l['words'] = [{**w, 's': se[0], 'e': se[1]} for w, se in zip(l['words'], FIX[l['id']])]
sr, x = wavfile.read(wav); x = x.astype(np.float32) / (32768.0 if x.dtype == np.int16 else 1.0)
lines, off = [], 0.0
TIGHT = '--tight' in sys.argv   # gaps: 0.2 s between lines, 0.45 s between sections, join-in pauses x0.62 (1.0-1.5 s)
TAIL = float(sys.argv[sys.argv.index('--tail') + 1]) if '--tail' in sys.argv else 2.6
# --gap LINE,SECTION: open short gaps to at least these seconds (a brisk voice gets breathing room without changing its speed)
GAP = [float(v) for v in sys.argv[sys.argv.index('--gap') + 1].split(',')] if '--gap' in sys.argv else None
prev = None
for l in d['lines']:
    if until is not None and l['id'] > until: break
    if GAP and prev is not None:
        g = l['start'] - prev['end']; want = GAP[1] if l['section'] != prev['section'] else GAP[0]
        if g < want: off += want - g
    if TIGHT and prev is not None:
        g = l['start'] - prev['end']
        want = min(1.3, max(.9, g * .55)) if g >= 1.2 and l['section'] == prev['section'] else (.45 if l['section'] != prev['section'] else .2)
        if l['section'] != prev['section'] and g >= 1.2 + 1.0: want = min(1.3, max(.9, (g - 1.0) * .55))
        off += want - g
    prev = l
    off += H.get(l['id'], 0.0)
    lines.append({**l, 'src': [l['start'], l['end']], 'start': round(l['start'] + off, 3), 'end': round(l['end'] + off, 3),
                  'words': [{'w': w['w'], 's': round(w['s'] + off, 3), 'e': round(w['e'] + off, 3)} for w in l['words']]})
dur = lines[-1]['end'] + TAIL
y = np.zeros((int(dur * sr),) + x.shape[1:], np.float32)
for l in lines:
    a, b = int((l['src'][0] - .08) * sr), int((l['src'][1] + .15) * sr); seg = x[max(0, a):b].copy()
    f = int(.01 * sr); seg[:f] *= np.linspace(0, 1, f)[:, None] if seg.ndim == 2 else np.linspace(0, 1, f); seg[-f:] *= (np.linspace(1, 0, f)[:, None] if seg.ndim == 2 else np.linspace(1, 0, f))
    i = int((l['start'] - .08) * sr); y[i:i + len(seg)] += seg[:len(y) - i]
wavfile.write(out_wav, sr, (np.clip(y, -1, 1) * 32767).astype(np.int16))
json.dump({'duration': round(dur, 3), 'lines': lines}, open(out_json, 'w', encoding='utf8'), ensure_ascii=False)
print(f'{len(lines)} lines, film voice {dur:.2f} s, holds {sum(H.get(l["id"], 0) for l in lines):.1f} s')
