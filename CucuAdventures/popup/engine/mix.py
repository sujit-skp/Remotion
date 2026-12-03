# Voice + music + sound effects for a paper-popup film → one WAV.
# Paper foley is synthesised (after the lemo-opuscar paper-popup demo's mix.py, MIT); animal/character sounds come from
# the shared library (BazingaReality/public/sfx). House rules: every effect ≥ 10 dB under the voice (400 ms RMS), bells and
# sparkles ≥ 18 dB under; music ducked under speech; the last 2 s fade out (picture fades in hud.js on the same curve).
#   python -X utf8 mix.py <events.json> <voice.wav> <music.mp3> <out.wav> [--report]
import json, sys, os, subprocess, tempfile, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
EVJ, VOICE, MUSIC, OUT = sys.argv[1:5]
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.normpath(os.path.join(HERE, '../../../BazingaReality/public/sfx'))
SR = 48000
rng = np.random.default_rng(5)

def load(path):
    if path.lower().endswith('.wav'):
        sr, x = wavfile.read(path)
        if sr != SR: path2 = tempfile.mktemp(suffix='.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ar', str(SR), '-ac', '2', path2], check=True); sr, x = wavfile.read(path2); os.remove(path2)
    else:
        tmp = tempfile.mktemp(suffix='.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ar', str(SR), '-ac', '2', tmp], check=True); sr, x = wavfile.read(tmp); os.remove(tmp)
    x = x.astype(np.float32) / (32768.0 if x.dtype == np.int16 else 1.0)
    return np.stack([x, x], 1) if x.ndim == 1 else x[:, :2]

ev = json.load(open(EVJ, encoding='utf8')); DUR = ev['dur']; N = int(DUR * SR)
voice = load(VOICE)[:N]; voice = np.pad(voice, ((0, N - len(voice)), (0, 0)))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def noise(n): return rng.standard_normal(n)
def tt(d): return np.arange(int(d * SR)) / SR
def ex(t, a, r): return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / max(r, 1e-4))
def sweep(f0, f1, t): d = t[-1] if len(t) else 1; f = f0 + (f1 - f0) * (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def st(x, pan=0.): l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4); return np.stack([x * l * 1.414, x * r * 1.414], 1)
IRn = int(1.2 * SR); IR = np.stack([noise(IRn), noise(IRn)], 1) * np.exp(-np.arange(IRn) / SR * 5)[:, None]; IR /= np.sqrt((IR ** 2).sum(0))
def verb(x2, wet=.25): return x2 * (1 - wet) + np.stack([fftconvolve(x2[:, 0], IR[:, 0])[:len(x2)], fftconvolve(x2[:, 1], IR[:, 1])[:len(x2)]], 1) * wet
def bell(f, d=.6, g=1.): t = tt(d); return sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (4 + k * 3)) / k ** 1.6 for k in (1, 2, 3, 4.2)) * ex(t, .002, d) * g
def boing(f0=300, f1=900, d=.26): t = tt(d); f = f0 + (f1 - f0) * (1 - np.exp(-t * 14)); f *= 1 + .06 * np.sin(2 * np.pi * 28 * t); return (np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * ex(t, .005, d * .45)
def tap(f=900): t = tt(.12); return bp(noise(len(t)), f * .6, f * 2.2) * ex(t, .001, .018) + np.sin(2 * np.pi * f * .35 * t) * ex(t, .001, .03) * .6
def crinkle(d, dens=180, lo=1800, hi=9000):
    n = int(d * SR); x = np.zeros(n)
    for _ in range(int(dens * d)): i = rng.integers(0, max(1, n - 400)); L = int(rng.integers(40, 300)); x[i:i + L] += noise(L)[:len(x[i:i + L])] * np.exp(-np.arange(len(x[i:i + L])) / (L / 4)) * rng.uniform(.3, 1)
    return bp(x, lo, hi)
def swish(d, f0=500, f1=3500):
    t = tt(d); n = len(t); x = noise(n); y = np.zeros(n)
    for k in range(8): a, b = k * n // 8, (k + 1) * n // 8; fc = f0 + (f1 - f0) * (k + .5) / 8; y[a:b] = bp(x, fc * .6, min(fc * 1.6, 20000))[a:b]
    return y * np.clip(np.sin(np.pi * t / t[-1]), 0, 1) ** 1.5
def pop(f=700): t = tt(.16); return sweep(f, f * .45, t) * ex(t, .001, .04) + bp(noise(len(t)), 1200, 5000) * ex(t, .004, .025) * .5
def seq(parts):   # [(offset s, clip)] → one buffer
    L = max(int(o * SR) + len(c) for o, c in parts); b = np.zeros(L)
    for o, c in parts: i = int(o * SR); b[i:i + len(c)] += c
    return b
def lib(name): return load(os.path.join(LIB, name + '.mp3'))
def libn(name): return load(os.path.join(LIB, 'norm', name + '.mp3'))   # level-matched copy (-14 dB peak, tools/sfxnorm.py)
def trim(x, d):   # cut a clip to d seconds with an 80 ms fade-out
    n = min(len(x), int(d * SR)); y = x[:n].copy(); f = min(n, int(.08 * SR)); y[n - f:] *= np.linspace(1, 0, f)[:, None] if y.ndim == 2 else np.linspace(1, 0, f); return y
VAR = {}
def rot(names):   # rotate variants so the same file never plays twice in a row
    k = names[0]; i = VAR.get(k, 0); VAR[k] = i + 1; return names[i % len(names)]

# reference speech level: median 400 ms RMS over voiced windows
win = int(.4 * SR); mono = voice.mean(1)
r = np.array([np.sqrt(np.mean(mono[i:i + win] ** 2)) for i in range(0, N - win, win // 2)]); ref = np.median(r[r > np.max(r) * .1])
def rms400(x): m = x.mean(1) if x.ndim == 2 else x; return max(np.sqrt(np.mean(m[i:i + win] ** 2)) for i in range(0, max(1, len(m) - win + 1), max(1, win // 4))) if len(m) >= win else np.sqrt(np.mean(m ** 2))
sfx = np.zeros((N, 2), np.float32); REPORT = []
import os; SFX_UNDER = float(os.environ.get('SFX_UNDER', '0'))
def put(t, x, under=12, kind='', exact=False):
    x = np.asarray(x, np.float32); x = st(x) if x.ndim == 1 else x
    under += SFX_UNDER
    lvl = rms400(x); target = ref * 10 ** (-under / 20)
    if lvl > target or exact: x = x * (target / max(lvl, 1e-9))
    i = int(t * SR); j = min(N, i + len(x))
    if j > i >= 0: sfx[i:j] += x[:j - i]
    REPORT.append((t, kind, 20 * np.log10(rms400(x) / ref + 1e-9)))

# SFX_UNDER (env, dB, default 0): push every effect this much further under the voice (Story 13: a busy film, QC wants >= 18 dB)
CHIME = 19; lastpop = -9; DIPS = []
for e in ev['ev']:
    t, ty = e['t'], e['type']
    if ty == 'pop' and t - lastpop < .07: continue
    if ty == 'pop': lastpop = t; put(t + rng.uniform(-.02, .02), st(pop(rng.uniform(500, 1100)) + np.pad(crinkle(.12, 60), (0, int(.04 * SR))), rng.uniform(-.4, .4)), 13 if e.get('big') else 17, 'pop')
    elif ty == 'fold': d = e['d']; put(t, seq([(k * d / 4, crinkle(.09, 500, 2500, 10000) * ex(tt(.09), .002, .03)) for k in range(4)]), 15, 'fold')
    elif ty == 'creak':
        d = e.get('d', 1.6); tq = tt(d); rate = 25 + 60 * (tq / d); clk = (np.sin(2 * np.pi * np.cumsum(rate) / SR) > .97).astype(float)
        put(t, verb(st(bp(clk + noise(len(tq)) * .05, 250, 900, 3) * np.sin(np.pi * tq / d) ** .6), .3), 15, 'creak')
    elif ty == 'thump': tq = tt(.8); put(t, verb(st(np.sin(2 * np.pi * 70 * tq) * ex(tq, .003, .12) + lp(noise(len(tq)), 600) * ex(tq, .002, .05) * .5), .2), 12, 'thump')
    elif ty == 'puff': tq = tt(.7); put(t, verb(st(lp(noise(len(tq)), 1800) * ex(tq, .01, .18)), .35), 15, 'puff')
    elif ty == 'sparkle':
        d = e['d']; buf = np.zeros((int((d + .6) * SR), 2))
        for k in range(int(d * 12)): b = st(bell(rng.choice([2093, 2637, 3136, 4186]), .5, rng.uniform(.4, 1)), rng.uniform(-.7, .7)); i = int(rng.uniform(0, d) * SR); buf[i:i + len(b)] += b[:len(buf) - i]
        put(t, verb(buf, .45), CHIME, 'sparkle')
    elif ty == 'tink': put(t, verb(st(bell(2637, .9)), .4), CHIME, 'tink')
    elif ty == 'sniff': put(t, st(bp(noise(int(.3 * SR)), 1500, 6000) * np.sin(np.pi * tt(.3) / .3) ** 2), 16, 'sniff')
    elif ty == 'sneeze': put(t, lib(rot(['sneeze-synth', 'sneeze-synth1', 'sneeze-synth2'])), 10, 'sneeze')
    elif ty == 'boing': put(t, verb(st(boing(280, 820, .3)), .15), 13, 'boing')
    elif ty == 'whoosh': x = swish(.7, 300, 2000); put(t, np.stack([x * np.linspace(1.3, .3, len(x)), x * np.linspace(.3, 1.3, len(x))], 1), 14, 'whoosh')
    elif ty == 'roar': put(t, lib(rot(['roar-synth', 'roar-synth1'])), 10, 'roar')
    elif ty == 'flap': put(t + .15, seq([(k * .09, bp(noise(int(.08 * SR)), 300, 2500) * ex(tt(.08), .003, .025)) for k in range(6)]), 16, 'flap')
    elif ty == 'monkey': put(t, seq([(k * .16, boing(500 + k * 90, 1300 + k * 120, .14)) for k in range(3)]), 15, 'monkey')
    elif ty == 'tap': put(t, st(tap(1300)), 16, 'tap')
    elif ty == 'tweet': put(t, lib('tweet'), 15, 'tweet', True)
    elif ty == 'snore': put(t, lib(rot(['snore-synth', 'ollie-snore'])), 14, 'snore', True)
    elif ty == 'rustle': put(t, st(crinkle(.6, 260, 800, 6000) * np.linspace(1, .3, int(.6 * SR)), -.4), 15, 'rustle')
    elif ty == 'page': d = e['d']; x = swish(d, 400, 2600) * .35 + crinkle(d, 60) * .12 * np.sin(np.pi * tt(d) / d); put(t, verb(st(x), .25), 13, 'page')
    elif ty == 'door': tq = tt(.5); put(t, st(bp(np.sin(2 * np.pi * np.cumsum(420 + 180 * np.sin(2 * np.pi * 3 * tq)) / SR) * (1 + noise(len(tq)) * .3), 300, 2500) * np.sin(np.pi * tq / .5), -.4), 17, 'door')
    elif ty == 'land': put(t, st(tap(700)), 15, 'land')
    elif ty == 'hop': put(t, verb(st(boing(480, 1150, .18)), .12), 16, 'hop')
    elif ty == 'flutter': d = e['d']; put(t, seq([(k * .07, bp(noise(int(.04 * SR)), 600, 3000) * ex(tt(.04), .003, .012)) for k in range(int(d / .07))]), 19, 'flutter')
    elif ty == 'swish': put(t, st(swish(.4, 500, 2500)), 16, 'swish')
    elif ty == 'clack': put(t, seq([(k * .08, np.sin(2 * np.pi * 1300 * tt(.12)) * ex(tt(.12), .001, .02) + bp(noise(int(.12 * SR)), 1500, 6000) * ex(tt(.12), .001, .01) * .5) for k in range(4)]), 16, 'clack')
    elif ty == 'snap': tq = tt(.25); put(t, verb(st(bp(noise(len(tq)), 800, 7000) * ex(tq, .001, .03) + np.sin(2 * np.pi * np.cumsum(900 * np.exp(-tq * 30) + 200) / SR) * ex(tq, .001, .05) * .6), .15), 11, 'snap')
    elif ty == 'nibble': put(t, seq([(k * .09, bp(noise(int(.05 * SR)), 1500, 8000) * ex(tt(.05), .002, .012)) for k in range(7)]), 15, 'nibble')
    elif ty == 'cheer': put(t, lib(rot(['cheer', 'cheer1'])), 12, 'cheer')
    elif ty == 'musicdip': DIPS.append((t, e['d']))
    elif ty == 'yawn': pass   # the narrator says it; no sound on top
    elif ty == 'cut': pass
    # --- Story 11 (Pip and Mum's footprints) ---
    elif ty == 'step': put(t, st(tap(1100) * .8, rng.uniform(-.2, .2)), 19, 'step')
    elif ty == 'stomp': tq = tt(.4); put(t, st(np.sin(2 * np.pi * 55 * tq) * ex(tq, .003, .09) + lp(noise(len(tq)), 400) * ex(tq, .002, .04) * .4), 16, 'stomp')
    elif ty == 'pat': put(t, st(tap(1700) * .6), 21, 'pat')
    elif ty == 'trumpet':
        if e.get('low') or e.get('half'):
            x = libn(rot(['trumpet-low-synth', 'trumpet-low-synth1', 'trumpet-low-synth2']))
            if e.get('half'): x = trim(x, .42)
        else: x = libn(rot(['trumpet-synth', 'trumpet-synth1', 'trumpet-synth2']))
        put(t, x, 11, 'trumpet')
    elif ty == 'clonk': put(t, verb(st(seq([(0, tap(450)), (0, bell(330, .35, .5))])), .15), 17 if e.get('soft') else 13, 'clonk')
    elif ty == 'pebble': put(t + rng.uniform(0, .03), st(tap(2300) * .7, rng.uniform(-.3, .3)), 18, 'pebble')
    elif ty == 'scrub': put(t, trim(libn(rot(['scrub', 'scrub-synth', 'scrub-synth1'])), e.get('d', 1.5)), 16, 'scrub')
    elif ty == 'water': put(t, trim(libn('pour'), e.get('d', 3)), 19, 'water')
    elif ty == 'breeze': put(t, trim(libn(rot(['wind-synth', 'wind-synth1'])), e.get('d', 2.4)), 16, 'breeze')
    elif ty == 'splash': put(t, libn(rot(['splash', 'splash1'])), 15, 'splash')
    elif ty == 'peep': put(t, libn(rot(['peep-synth', 'peep-synth1', 'peep-synth2'])), 15, 'peep')
    elif ty == 'quack': put(t, libn(rot(['quack-synth', 'quack-synth1', 'quack-synth2'])), 13, 'quack')
    elif ty == 'croak': put(t, libn(rot(['croak-synth', 'croak-synth1', 'croak-synth2'])), 13, 'croak')
    elif ty == 'croak-small': put(t, libn(rot(['croak-small-synth', 'croak-small-synth1', 'croak-small-synth2'])), 15, 'croak-small')
    elif ty == 'strain': d = .6; tq = tt(d); rate = 30 + 40 * (tq / d); clk = (np.sin(2 * np.pi * np.cumsum(rate) / SR) > .97).astype(float); put(t, st(bp(clk + noise(len(tq)) * .05, 250, 900, 3) * np.sin(np.pi * tq / d) ** .6), 17, 'strain')
    elif ty == 'roll': d = e.get('d', 1.5); tq = tt(d); x = bp(noise(len(tq)), 150, 700) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 4 * tq))) * np.minimum(1, (d - tq) / .2); put(t, st(x), 16, 'roll')
    elif ty == 'plonk': put(t, libn(rot(['bonk', 'thud-synth'])), 12, 'plonk')
    elif ty == 'wobble': put(t, verb(st(boing(180, 300, .5)), .15), 15, 'wobble')
    elif ty == 'spray': put(t, trim(libn('spray'), e.get('d', 3)), 18, 'spray')
    elif ty == 'slide': x = swish(.9, 600, 2600); put(t, verb(st(x * .8 + np.pad(boing(400, 1100, .3), (0, len(x) - int(.3 * SR)))), .15), 14, 'slide')
    # --- Story 12 (Nella and the bridge) ---
    elif ty == 'woodstep': put(t, st(tap(700) * .8 + np.sin(2 * np.pi * 180 * tt(.12)) * ex(tt(.12), .001, .04) * .5, rng.uniform(-.2, .2)), 18, 'woodstep')
    elif ty == 'wade': put(t + rng.uniform(0, .03), trim(libn(rot(['splash', 'splash1'])), .35), 21, 'wade')
    elif ty == 'patter': put(t, seq([(k * .045, tap(2600) * .5) for k in range(4)]), 22, 'patter')
    elif ty == 'plip': tq = tt(.25); put(t, verb(st(sweep(1700, 900, tq) * ex(tq, .002, .05)), .3), 17, 'plip')
    elif ty == 'plop': tq = tt(.4); put(t, verb(st(sweep(650, 240, tq) * ex(tq, .003, .09) + bp(noise(len(tq)), 400, 2500) * ex(tq, .002, .03) * .4), .25), 15, 'plop')
    elif ty == 'bump': tq = tt(.3); tp = tap(500); x = np.sin(2 * np.pi * 120 * tq) * ex(tq, .002, .08) + np.pad(tp, (0, max(0, len(tq) - len(tp))))[:len(tq)] * .6; put(t, verb(st(x), .15), 15, 'bump')
    elif ty == 'woodtap': put(t, verb(st(tap(1000) + np.pad(np.sin(2 * np.pi * 420 * tt(.08)) * ex(tt(.08), .001, .02), (0, len(tap(1000)) - int(.08 * SR))) * .5), .12), 16, 'woodtap')
    elif ty == 'clunk': tq = tt(.5); put(t, verb(st(np.sin(2 * np.pi * 95 * tq) * ex(tq, .002, .12) + lp(noise(len(tq)), 700) * ex(tq, .001, .04) * .7), .18), 13, 'clunk')
    elif ty == 'tick': put(t, trim(libn(rot(['clock-tick-synth', 'clock-tick-synth1', 'clock-tick-synth2'])), .9), 20, 'tick')
    elif ty == 'nail': put(t, verb(st(bell(3300, .5, .6) + np.pad(bell(2200, .4, .4), (0, int(.1 * SR)))), .3), CHIME, 'nail')
    elif ty == 'row': put(t, trim(libn(rot(['splash', 'splash1'])), .6), 18, 'row')
    elif ty == 'hammer': put(t, st(tap(1500) + np.pad(bell(1250, .1, .3), (0, max(0, len(tap(1500)) - int(.1 * SR))))[:len(tap(1500))]), 18, 'hammer')
    elif ty == 'stamp':
        tq = tt(.5); x = np.sin(2 * np.pi * 70 * tq) * ex(tq, .002, .1) + lp(noise(len(tq)), 900) * ex(tq, .001, .04) * .6
        put(t, verb(st(x), .55 if e.get('echo') else .15), 19 if e.get('echo') else 13, 'stamp-echo' if e.get('echo') else 'stamp')
    elif ty == 'knock': put(t, verb(st(seq([(0, tap(1400)), (.16, tap(1400)), (.5, tap(1250) * .7), (.66, tap(1250) * .7)])), .5), 18, 'knock')
    elif ty == 'jingle': put(t, verb(st(seq([(k * .07, bell([3520, 4186, 3951, 4699][k], .35, .7)) for k in range(4)])), .35), CHIME, 'jingle')
    elif ty == 'drum':
        # Story 18: parade drum (two soft tom beats); far=True = distant (darker, quieter, more room)
        tq = tt(.6); x = np.sin(2 * np.pi * np.cumsum(110 * np.exp(-tq * 3) + 70) / SR) * ex(tq, .002, .16) + lp(noise(len(tq)), 900) * ex(tq, .001, .03) * .5
        x = seq([(0, x), (.32, x * .8)]); put(t, verb(st(lp(x, 500) if e.get('far') else x), .5 if e.get('far') else .2), 22 if e.get('far') else 15, 'drum-far' if e.get('far') else 'drum')
    elif ty == 'ding': put(t, libn(rot(['ding-synth', 'ding-synth1', 'ding-synth2'])), CHIME, 'ding')
    elif ty == 'musicbox':
        # Story 14: the clockwork lullaby. Notes of a small original tune, tempo moving from bpm0 to bpm1 across d seconds
        d = e['d']; b0, b1 = e.get('bpm0', 120), e.get('bpm1', 120); mel = [67, 71, 74, 71, 72, 69, 71, 67, 69, 71, 72, 74, 71, 69, 67, 62]
        buf = np.zeros((int((d + 1.2) * SR), 2)); u, k = 0., 0
        while u < d:
            f = 440 * 2 ** ((mel[k % len(mel)] + 12 - 69) / 12); b = st(bell(f, .9, .8), .2 * np.sin(k)); i = int(u * SR); buf[i:i + len(b)] += b[:len(buf) - i]
            u += 60 / (b0 + (b1 - b0) * min(1, u / max(d, .01))) / 2; k += 1
        put(t, verb(buf, .3), 25, 'musicbox')
    elif ty == 'note':
        d = e['d']; tq = tt(d + .25); f = e['f']; vib = 1 + .008 * np.sin(2 * np.pi * 5.5 * tq) * np.minimum(1, tq / .2)
        ph = np.cumsum(f * vib) / SR; saw = sum(np.sin(2 * np.pi * k * ph) / k for k in range(1, 9))
        env = np.minimum(1, tq / .03) * np.minimum(1, np.maximum(0, (d + .2 - tq) / .2)); x = lp(saw * env, 3000 if not e.get('echo') else 1600)
        if e.get('echo'): put(t, verb(st(x, .6), .6), 20, 'tune-echo')
        else: put(t, verb(st(x, -.2), .18), 12, 'tune')

# effects bus limiter: where several effects overlap, hold their summed 400 ms level at least 10.5 dB under the voice
_lim = ref * 10 ** (-12.2 / 20); _hop = win // 4; _g = np.ones(N // _hop + 2)
for j, i in enumerate(range(0, N, _hop)):
    seg_ = sfx[i:i + win]; rr = np.sqrt(np.mean(seg_.mean(1) ** 2)) if len(seg_) else 0
    if rr > _lim: _g[j] = _lim / rr
for j in range(len(_g) - 2, -1, -1): _g[j] = min(_g[j], _g[j + 1] if _g[j + 1] < 1 else 1)   # a window's gain also covers the window that starts inside it
_gs = np.repeat(_g, _hop)[:N]; _gs = np.minimum(_gs, np.concatenate([_gs[_hop * 3:], np.ones(_hop * 3)]))
_kk = _hop; _cc = np.concatenate([[0], np.cumsum(_gs)]); _ii = np.arange(N); _gs = (_cc[np.minimum(N, _ii + _kk)] - _cc[_ii]) / np.minimum(_kk, N - _ii)
sfx *= _gs[:, None]
music =load(MUSIC)[:N]; music = np.pad(music, ((0, max(0, N - len(music))), (0, 0)))
_v = (np.abs(mono) > ref * .25).astype(float); _k = int(.3 * SR); _c = np.concatenate([[0], np.cumsum(_v)]); _i = np.arange(N); env = (_c[np.minimum(N, _i + _k // 2)] - _c[np.maximum(0, _i - _k // 2)]) / _k
duck = 1 - .6 * np.clip(env * 3, 0, 1)   # under speech the music drops a further 8 dB
for t0, d in DIPS:   # near-silences: the book shut, the quiet jungle
    i0, i1 = int(t0 * SR), int((t0 + d) * SR); r = int(.35 * SR)
    g = np.ones(N); g[i0:i1] = .08; g[max(0, i0 - r):i0] = np.linspace(1, .08, i0 - max(0, i0 - r)); g[i1:i1 + r] = np.linspace(.08, 1, len(g[i1:i1 + r])); duck *= g
MUSIC_GAIN = float(os.environ.get('MUSIC_GAIN', '.1'))   # env override (Story 13: .08, many short pauses); user 2026-11-18: .55 far too loud, .2 still loud → .1: music ≈ 27 dB under the voice in speech, ≈ 20 dB between lines
mix = voice * 1.0 + music * duck[:, None] * MUSIC_GAIN + sfx
_sp = env > .3; _bed = music * duck[:, None] * MUSIC_GAIN
_db = lambda a, m: 20 * np.log10(np.sqrt(np.mean(a[m] ** 2)) + 1e-9)
print(f'music vs voice: during speech {_db(_bed, _sp) - _db(voice, _sp):.1f} dB; between lines music {_db(_bed, ~_sp) - _db(voice, _sp):.1f} dB vs speech level')
f = np.ones(N); nf = int(2.0 * SR); f[-nf:] = np.linspace(1, 0, nf) ** 1.5; mix *= f[:, None]
mix /= max(1, np.abs(mix).max() / .95)
wavfile.write(OUT, SR, (mix * 32767).astype(np.int16))
tot = max(rms400(sfx[i:i + win]) for i in range(0, N - win, win // 4))
print(f'mix {DUR:.1f} s, {len(REPORT)} effects; loudest single effect vs voice: {max(r[2] for r in REPORT):.1f} dB; loudest 400 ms of all effects together: {20 * np.log10(tot / ref):.1f} dB')
if '--report' in sys.argv:
    for t, k, d in REPORT: print(f'  {t:6.2f}  {k:8s} {d:6.1f} dB')
