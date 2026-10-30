"""Story 09 Shorts: final audio = VO + music (ducked under every word) + SFX cues, loudness-normalised to -14 LUFS / -1 dBTP.
The mixing engine is the Bazinga promo's (Stories/00 Bazinga Promo/scripts/mix.py): SFX from the shared level-matched
library (exp_vids/public/sfx/norm) in variant families (least-recently-used, no file twice within 30 s), every cue capped
under the voice (bells/chimes >= 18 dB, big hits >= 8 dB, others >= 10 dB, loudest 400 ms vs the speech RMS) and below the
voice peak; music -10 dB under the words; audio fades with the picture after "watching.".
    python -X utf8 "Stories/09 WhatTotalIsolationActuallyDoes/shorts/scripts/mix.py" 1     (or 2, 3; no arg = all)
-> exp_vids/public/isolation-shorts/audio/sN-mix.wav (the mix itself is media/audio/shorts/sN/mix.wav, hard-linked there)
Run build_vo.py -> music.py -> mix.py in that order after any timing change.
"""
import json, os, re, subprocess, sys, wave
import numpy as np

SHORTS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORY = os.path.dirname(SHORTS)
EXP = os.path.dirname(os.path.dirname(STORY))
LIB = os.path.join(EXP, "public", "sfx", "norm")
SR = 48000
F = 1 / 30  # one frame in seconds

FAM = {
    "whoosh": ["whoosh-synth", "whoosh-synth1", "whoosh-synth2", "whoosh", "whoosh-soft-synth2", "swipe-synth2"],
    "soft": ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
    "swipe": ["swipe-v", "swipe-v1", "swipe-v2", "swipe-v3", "swipe-synth", "swipe-synth1", "swipe-synth2", "swipe"],
    "pop": ["pop-v", "pop-v1", "pop-v2", "pop-v3", "pop-synth", "pop-synth1", "pop-synth2", "pop"],
    "tick": ["pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4", "pop-small-synth", "pop-small-synth1", "pop-small-synth2", "pop-small"],
    "click": ["click-v", "click-v1", "click-v2", "click-v3", "click-synth", "click-synth1", "click-synth2", "click"],
    "ding": ["ding-synth", "ding-synth1", "ding-synth2", "ding"],
    "sparkle": ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2", "sparkle-synth"],
    "shimmer": ["heavenly-shimmer-synth", "heavenly-shimmer-synth1", "heavenly-shimmer-synth2", "heavenly-shimmer-synth3"],
    "hit": ["boom-synth", "boom-synth1", "boom-synth2", "boom-synth3"],
    "slam": ["slam-synth", "slam-synth1", "slam-synth2"],
    "clock": ["clock-tick", "clock-tick-synth", "clock-tick-synth1", "clock-tick-synth2"],
    "crunch": ["crunch-synth", "crunch-synth1", "crunch-synth2"],
    "hiss": ["hiss-synth", "hiss-synth1", "hiss-synth2"],
    "scrub": ["scrub-synth", "scrub-synth1", "scrub-synth2", "scrub"],
    "marker": ["marker-synth", "marker-synth1", "marker-synth2", "marker"],
    "shutter": ["camera-shutter", "camera-shutter-synth", "camera-shutter-synth1", "camera-shutter-synth2"],
    "drip": ["drip", "drip1", "drip2"],
    "wind": ["wind-synth", "wind-synth1", "wind-synth2"],
    "steps": ["footsteps-synth", "footsteps-synth1", "footsteps-synth2", "footsteps"],
    "squeak": ["squeak-synth", "squeak-synth1", "squeak-synth2", "squeak", "squeak1"],
    "zap": ["neuron-zap-synth", "neuron-zap-synth1", "neuron-zap-synth2", "neuron-zap"],
    "hum": ["aura-hum-synth", "aura-hum-synth1", "aura-hum-synth2", "aura-hum"],
}
BELLS = {"ding", "shimmer", "sparkle", "cash-register", "phone-buzz"}


def read_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return x.reshape(-1, w.getnchannels()).T


def read_mp3(name):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(LIB, name + ".mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).T.copy()


def cues_for(n, Wd):
    words = Wd["words"]
    T = [w["start"] for w in words]
    LS = Wd["lineStarts"]
    clean = lambda s: re.sub(r"[^a-z0-9 -]", "", s.lower())

    def wi(prefix, frm=0):
        return next(i for i, w in enumerate(words) if i >= frm and clean(w["word"]).startswith(prefix.lower()))

    cut = lambda k: T[LS[k]] - 8 * F               # scene cut (same as common.tsx cutAt)
    sweep = lambda k: (cut(k) - 0.25, "whoosh", -11, 0)
    # the shared CTA end card (common.tsx EndCard): drop on "Follow", IG click 14 frames after "Instagram",
    # YT click on "YouTube" (at least 18 frames after the IG click), thank-you card
    fol = LS[-1]
    ig = T[wi("instagram", fol)]
    igp = ig + 14 * F
    ytp = max(T[wi("youtube", fol)] + 4 * F, igp + 18 * F)
    th = T[len(words) - 6]
    cta = [
        (T[fol], "hit", -7, 0), (T[fol] + 0.1, "sparkle", -15, 0), (T[fol + 1], "swipe", -14, -0.2),
        (ig - 4 * F, "pop", -13, 0.2), (igp, "click", -10, 0), (igp + 0.07, "ding", -15, 0),
        (T[wi("subscribe", fol)] - 4 * F, "pop", -13, -0.2), (ytp, "click", -10, 0), (ytp + 0.07, "ding", -14, 0.1), (ytp + 0.2, "sparkle", -15, 0),
        (T[wi("full", fol)], "tick", -15, 0), (th - 0.2, "soft", -14, 0), (th + 0.07, "sparkle", -15, 0), (T[len(words) - 3], "pop", -13, 0),
    ]
    if n == 1:
        lose, why = T[wi("lose")], T[wi("why")]
        c = [
            (0.0, "whoosh", -13, 0), (0.35, "drip", -15, -0.3), (1.6, "drip", -16, 0.4),
            (T[wi("two")], "tick", -15, -0.2), (T[wi("cave")], "tick", -15, 0.2),
            (lose, "crunch", -12, 0), (lose + 0.05, "scrub", -14, 0.2), (lose + 0.6, "scrub", -15, -0.2), (lose + 1.2, "scrub", -15, 0.2),
            (why, "slam", -11, 0), (why + 0.05, "glitch", -13, 0), (T[wi("steal")], "hiss", -18, 0), sweep(1),
            (T[LS[1]], "wind", -17, 0), (T[wi("siffre")] - 2 * F, "shutter", -13, 0.3), (T[wi("glacier")], "soft", -15, 0),
            (T[wi("clock")] - 4 * F, "pop", -12, -0.4), (T[wi("clock")] + 6 * F, "swipe", -14, -0.4),
            (T[wi("sunlight")] - 4 * F, "pop", -12, 0.4), (T[wi("sunlight")] + 6 * F, "swipe", -14, 0.4), sweep(2),
            (T[wi("phone")], "tick", -15, 0), (T[wi("rang")], "phone-buzz", -12, 0), (T[wi("over")] - 2 * F, "slam", -12, 0), sweep(3),
            (T[wi("august")] - 2 * F, "pop", -12, -0.3), (T[wi("september")] - F, "slam", -10, 0.3), (T[wi("september")] + 4 * F, "marker", -12, -0.3),
            (T[wi("fourteenth")], "tick", -15, 0.3), sweep(4),
            (T[wi("twenty", LS[4])], "crunch", -12, 0), (T[wi("twenty", LS[4])] + 0.05, "shimmer", -16, 0), (T[wi("twenty", LS[4])] + 0.3, "scrub", -14, 0),
            sweep(5),
        ]
    elif n == 2:
        pay, quit_, why = T[3], T[13], T[17]
        c = [
            (0.0, "whoosh", -13, 0), (pay - 2 * F, "cash-register", -12, -0.2), (pay, "scrub", -14, -0.3),
            (T[10], "pop", -13, 0.3), (T[14] + 5 * F, "clock", -14, 0.3), (T[14] + 10 * F, "clock", -14, 0.3),
            (quit_, "slam", -11, 0.3), (why, "slam", -12, 0), (why + 0.05, "glitch", -13, 0),
            (T[25] - 2 * F, "squeak", -13, 0.5), (T[22], "tick", -15, -0.2), sweep(1),
            (T[29], "hum", -19, 0), (T[31] - 3 * F, "pop", -13, 0), (T[44], "pop", -12, -0.3), (T[46], "pop", -12, 0.3), (T[46] + 3 * F, "tick", -14, 0.3),
            (T[43], "tick", -15, 0), sweep(2),
            (T[56], "tick", -14, -0.3), (T[56] + 0.12, "tick", -15, 0.3), (T[56] + 0.24, "tick", -15, 0), (T[57], "swipe", -14, 0),
            (T[60] - 4 * F, "steps", -14, 0), (T[60], "shimmer", -17, 0), (T[62], "squeak", -14, -0.3), (T[64], "squeak", -15, 0.4), sweep(3),
            (T[72] - 4 * F, "power-down", -15, 0), (T[75] - 4 * F, "sparkle", -15, 0.2), (T[79], "pop", -12, 0), sweep(4),
        ]
    else:
        why = T[16]
        c = [
            (0.0, "wind", -15, 0), (0.1, "whoosh", -13, 0), (T[1], "steps", -14, 0),
            (T[12] - 3 * F, "tick", -14, -0.3), (T[12], "tick", -14, -0.1), (T[12] + 3 * F, "tick", -14, 0.1),
            (T[13], "slam", -12, 0.3), (T[13] + 0.05, "hiss", -17, 0.3), (why, "slam", -12, 0), (why + 0.05, "glitch", -13, 0),
            (T[21], "soft", -14, 0), sweep(1),
            (T[25], "pop", -13, 0), (T[27] - 2 * F, "shutter", -13, 0.3), (T[33] - 4 * F, "marker", -13, 0), (T[33], "steps", -15, 0), sweep(2),
            (T[40], "swipe", -14, 0), (T[42], "marker", -14, 0), (T[46], "marker", -14, 0.2), (T[49], "pop", -11, -0.2), (T[52], "pop", -12, 0.2), sweep(3),
            (T[53], "pop", -13, 0), (T[59] - 4 * F, "zap", -13, -0.3), (T[66] - 4 * F, "soft", -13, 0.3), (T[66], "hiss", -18, 0.3),
            (T[73], "shimmer", -16, 0), (T[73] + 6 * F, "pop", -12, 0.3), (T[76], "tick", -15, 0), sweep(5),
        ]
    return c + cta


def mix(n):
    WORDS = os.path.join(EXP, "src", "IsolationShorts", f"s{n}-words.json")
    Wd = json.load(open(WORDS, encoding="utf8"))
    adir = os.path.join(STORY, "media", "audio", "shorts", f"s{n}")
    vo = read_wav(os.path.join(adir, "vo-timed.wav"))[0]
    music = read_wav(os.path.join(adir, "music.wav"))
    N = len(vo)
    music = music[:, :N] if music.shape[1] >= N else np.pad(music, ((0, 0), (0, N - music.shape[1])))
    last = {}

    def pick(fam, t):
        if fam not in FAM: return fam
        name = min(FAM[fam], key=lambda k: last.get(k, -1e9))
        if t - last.get(name, -1e9) < 30: print(f"  note: {name} repeats within 30 s at {t:.2f}s (family {fam} exhausted)")
        last[name] = t
        return name

    sfx = np.zeros((2, N), np.float32)
    vo_peak = np.abs(vo).max()
    sp = np.concatenate([vo[int(w["start"] * SR):int(w["end"] * SR)] for w in Wd["words"]])
    VO_RMS = 10 * np.log10(np.mean(sp ** 2))
    LOG, cache = [], {}
    for t, fam, db, pan in sorted(cues_for(n, Wd)):
        name = pick(fam, t)
        if name not in cache: cache[name] = read_mp3(name)
        s = cache[name] * 10 ** ((db + 4) / 20)
        s = s * (np.array([[np.cos((pan + 1) * np.pi / 4)], [np.sin((pan + 1) * np.pi / 4)]]) * 1.414)
        pk = np.abs(s).max()
        if pk > vo_peak * 0.7:
            s *= vo_peak * 0.7 / pk
        win = int(0.4 * SR)
        mono = s.mean(axis=0)
        cs = np.concatenate([[0], np.cumsum(mono.astype(np.float64) ** 2)])
        pw = (cs[win:] - cs[:-win]) / win if len(mono) > win else np.array([np.mean(mono ** 2)])
        loud = 10 * np.log10(pw.max() + 1e-12)
        cap = VO_RMS - (18 if fam in BELLS else 8 if fam == "hit" else 10)
        if loud > cap:
            s *= 10 ** ((cap - loud) / 20)
            LOG.append((loud - VO_RMS, cap - loud, name, t))
        i = max(0, int(t * SR))
        k = min(s.shape[1], N - i)
        if k > 0: sfx[:, i:i + k] += s[:, :k]
    for rel, c, name, t in sorted(LOG, reverse=True):
        print(f"  tamed {name:22s} at {t:5.2f}s: was {rel:+.1f} dB vs voice, cut {c:.1f} dB")
    # music -10 dB under every word (80 ms before to 250 ms after, 60 ms ramps), as the promo
    talk = np.zeros(N)
    for wd in Wd["words"]:
        talk[max(0, int((wd["start"] - 0.08) * SR)):int((wd["end"] + 0.25) * SR)] = 1
    k = int(0.06 * SR)
    talk = np.convolve(talk, np.ones(k) / k, "same")
    mus = music * 10 ** (-12 / 20) * (1 - 0.68 * talk)
    out = np.stack([vo, vo]) + mus + sfx
    end = Wd["words"][-1]["end"] + 0.5
    fi = int(end * SR)
    if fi < N: out[:, fi:] *= np.linspace(1, 0, N - fi) ** 1.5
    speech = talk > 0.99
    rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
    print(f"s{n} under speech: voice {rms(vo[speech]):.1f} dB, music {rms(mus[0][speech]):.1f} dB, sfx {rms(sfx[0][speech]):.1f} dB; "
          f"sfx peak {20*np.log10(np.abs(sfx).max()):.1f} vs voice peak {20*np.log10(vo_peak):.1f} dB")
    pre = os.path.join(adir, "mix-pre.wav")
    out = out / max(np.abs(out).max(), 1e-9) * 0.9
    with wave.open(pre, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((out.T * 32767).astype(np.int16).tobytes())
    first = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(first[first.rindex("{"):first.rindex("}") + 1])
    af = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    # the mix lives in the story's media/ (one copy); public/ gets a hard link for staticFile()
    dst = os.path.join(adir, "mix.wav")
    subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s24le", dst], check=True)
    os.remove(pre)
    link = os.path.join(EXP, "public", "isolation-shorts", "audio", f"s{n}-mix.wav")
    os.makedirs(os.path.dirname(link), exist_ok=True)
    if os.path.exists(link): os.remove(link)
    os.link(dst, link)
    meas = subprocess.run(["ffmpeg", "-hide_banner", "-i", dst, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    il = re.findall(r"I:\s+(-?[\d.]+) LUFS", meas)[-1]
    pk2 = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", meas)[-1]
    print(f"s{n}: {dst}  {N / SR:.2f}s  {il} LUFS  peak {pk2} dBFS")


for n in ([int(sys.argv[1])] if len(sys.argv) > 1 else [1, 2, 3]):
    mix(n)
