// Families of interchangeable sound files (user, 2026-10-20: the same shimmer 35 times was irritating).
// rotateCues() walks every cue of the film in time order and hands each family's members out in turn, so the
// same file never plays twice in a row and a sound only comes back after the whole family has played.
// Names are the library file names (after SFX_ALIAS in Katha.tsx). Variants: tools/synth.py --variants.

const fam = (...names: string[]) => names;
const seq = (base: string, n: number, first = base) => [first, ...Array.from({ length: n - 1 }, (_, i) => `${base}${i + 1}`)];

export const SFX_FAMILIES: string[][] = [
  fam("heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2", ...seq("heavenly-shimmer-synth", 6)),
  fam("bell-synth", ...seq("temple-bell", 4)),
  fam("bowl-synth", ...seq("singing-bowl", 3)),
  fam("boom", ...seq("boom-synth", 4)),
  fam("sparkle-synth", ...seq("sparkle-twinkle", 3)),
  fam("aura-hum", ...seq("aura-hum-synth", 3)),
  fam("hiss", ...seq("hiss-synth", 3)),
  fam("tunnel-wind", ...seq("wind-synth", 3)),
  fam("poison-smoke", ...seq("poison-smoke-synth", 3)),
  fam("rumble-synth", ...seq("rumble-low", 3)),
  fam("stone-grind", ...seq("stone-grind-synth", 3)),
  fam("churn", ...seq("churn-synth", 3)),
  fam("heartbeat", ...seq("heartbeat-synth", 3)),
  fam("shankh", ...seq("shankh-synth", 2)),
  fam("war-drums", ...seq("war-drums-synth", 2)),
  fam("tension-riser", ...seq("riser-synth", 2)),
  fam("gong", "gong1", ...seq("gong-synth", 2)),
  fam("divine-hit", "divine-hit1", ...seq("divine-hit-synth", 3)),
  fam("thunder", "thunder1"),
  fam("sea-waves", ...seq("sea-waves-synth", 2)),
  fam("whoosh", "whoosh-synth", "whoosh-synth1", "whoosh-synth2"),
  fam("whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"),
];

const familyOf = new Map<string, string[]>();
for (const f of SFX_FAMILIES) for (const n of f) familyOf.set(n, f);

export type Cue = { key: string; at: number; name: string };

// key -> the file to play. Cues may name any family member; only files that exist (`have`) are handed out.
export const rotateCues = (cues: Cue[], have: (name: string) => boolean): Map<string, string> => {
  const next = new Map<string[], number>();
  const out = new Map<string, string>();
  for (const c of [...cues].sort((a, b) => a.at - b.at || a.key.localeCompare(b.key))) {
    const f = familyOf.get(c.name)?.filter(have);
    if (!f || f.length < 2) {
      out.set(c.key, c.name);
      continue;
    }
    const i = next.get(familyOf.get(c.name)!) ?? 0;
    out.set(c.key, f[i % f.length]);
    next.set(familyOf.get(c.name)!, i + 1);
  }
  return out;
};
