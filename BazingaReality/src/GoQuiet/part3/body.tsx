// Part 3 (~3:23 → ~5:04): why the words won't come.
// A (apartment): Ethan's empty speech bubble; "THAT HURT" bounces off it; padlock on "impossible".
// B (1996 PET room): van der Kolk & Rauch; a volunteer slides into the scanner; trauma survivors, recordings;
//   the amygdala lights up (smoke detector), Broca's area goes grey; feelings → words machine.
// C (word factory): "talking can wait" (BACK LATER sign); the Brain trips the WORDS breaker; SPEECHLESS TERROR;
//   TRAUMA → EVERYDAY HURT dial; the thought "I'm scared you'll leave" rides the belt, the drawbridge rises, it drops into "…".
// D (apartment): "What's wrong? Why won't you say anything?" / "I don't know"; WORDS: BARELY ONLINE.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrOld, DrYoung, Ethan, Maya, NameTag, PAL, Toon } from "../lib/cast";
import { Apartment, Banner, BREAKER, Cam04, PetRoom, Stage04, WordFactory } from "../lib/places";
import { BrickWall, ChapterBanner, O, Padlock, RED, Speech, Tag, ease } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART2_END } from "../part2/body";

export const PART3_START = PART2_END;
export const PART3_END = (endOf("barely online") + at("So what costs more")) / 2;

const T = {
  question: at("Which raises a frustrating"),
  justSay: at("why not just say"),
  hurt: at("that really hurt"),
  impossible: at("physically impossible"),
  B: at("In 1996"),
  vdk: at("Bessel van der Kolk"),
  rauch: at("Scott Rauch"),
  pet: at("PET scanner"),
  maps: at("maps where blood"),
  survivors: at("trauma survivors"),
  lay: at("While they lay inside"),
  recordings: at("listened to recordings"),
  painful: at("most painful memories"),
  scans: at("On the scans"),
  amygdala: at("First, the amygdala"),
  smoke: at("smoke detector"),
  litUp: at("lit up", at("smoke detector")),
  second: at("Second, a region"),
  broca: at("called Broca's area"),
  lost: at("lost blood flow"),
  wentQuiet: at("went quiet", at("lost blood flow")),
  speechCenters: at("main speech centers"),
  turns: at("It turns what you feel"),
  C: at("When pain crosses"),
  canWait: at("talking can wait"),
  trips: at("trips the breaker"),
  power: at("power to your voice"),
  name: at("Van der Kolk had a name"),
  terror: at("Speechless terror"),
  extreme: at("Those were extreme"),
  milder: at("milder version"),
  everyday: at("everyday hurt"),
  know: at("You know what you feel"),
  knot: at("heavy knot"),
  bridge: at("But the bridge"),
  raised: at("has been raised"),
  D: at("So when someone asks"),
  whatsWrong: at("What's wrong"),
  whyWont: at("Why won't you say"),
  whisper: at("you whisper"),
  dontKnow: at("I don't know"),
  lying: at("usually aren't lying"),
  barely: at("barely online"),
};
const CUTS = [T.B, T.C, T.D];

// ---------------- A: apartment, the stuck sentence ----------------
const SceneA: React.FC<{ readonly now: number }> = ({ now }) => {
  const bubble = popAt(now, T.justSay - 0.4);
  const word = popAt(now, T.hurt);
  // "THAT HURT" floats toward the bubble and keeps bouncing off it
  const bounce = Math.abs(Math.sin((now - T.hurt) * 3.2));
  const wx = 760 + 120 * (1 - bounce);
  return (
    <Cam04 now={now} keys={[[PART3_START, 1.05, 960, 560], [T.impossible + 1, 1.12, 1000, 560]]} worldW={1920}>
      <Apartment>
        <Maya x={560} y={905} scale={1.4} facing={1} expression="worried" leftArm={20} rightArm={30} />
        <Ethan x={1240} y={905} scale={1.4} facing={-1} expression="worried" />
        <BrickWall x0={1070} x1={1420} y0={420} y1={905} build={1} />
        {/* Ethan's empty speech bubble */}
        {bubble > 0.01 && (
          <g transform={`translate(1060 290) scale(${bubble})`}>
            <path d="M 60 70 L 150 150 L 110 70 Z" fill={PAL.paper} {...O} />
            <rect x={-150} y={-80} width={300} height={160} rx={50} fill={PAL.paper} {...O} strokeWidth={3} />
            <path d="M 64 78 L 108 78" stroke={PAL.paper} strokeWidth={6} />
          </g>
        )}
        {word > 0.01 && (
          <g transform={`translate(${wx} ${300 + Math.sin(now * 2) * 8}) scale(${word})`}>
            <Tag x={0} y={0} text="THAT HURT" color={RED} size={36} />
          </g>
        )}
        <Padlock x={1060} y={300} s={popAt(now, T.impossible)} />
        <Tag x={1060} y={180} text="IMPOSSIBLE?" s={popAt(now, T.impossible + 0.3)} color={PAL.navy} size={34} />
      </Apartment>
    </Cam04>
  );
};

// ---------------- B: the 1996 PET room ----------------
// A volunteer lying on the scanner bed (Toon rotated -90° around the feet: head to the left).
const Lying: React.FC<{ readonly fx: number; readonly fy: number }> = ({ fx, fy }) => (
  <g transform={`translate(${fx} ${fy}) rotate(-90) translate(${-fx} ${-fy})`}>
    <Toon x={fx} y={fy} scale={0.9} body="shirt" color={PAL.orange} trousers="#5a4e7a" hair="short" hairColor="#2b1d14" expression="asleep" />
  </g>
);

const SceneB: React.FC<{ readonly now: number }> = ({ now }) => {
  const slide = ease(ramp(now, T.lay - 0.4, T.lay + 1.6));
  const fx = 1000 - 290 * slide;
  const amyg = ramp(now, T.litUp - 0.3, T.litUp + 0.4);
  const broca = 1 - ramp(now, T.lost, T.wentQuiet + 0.4);
  const screen = ramp(now, T.maps - 0.2, T.maps + 0.4);
  const flow = now > T.maps && now < T.scans;
  const machine = popAt(now, T.speechCenters) * (1 - ramp(now, T.C - 0.4, T.C));
  return (
    <Cam04 now={now} keys={[[T.B, 1.0, 960, 540]]}>
      <PetRoom amygdala={amyg} broca={broca} screen={screen}>
        <Banner x={760} y={110} text="1996 · HARVARD / MGH" />
        {/* volunteer on the bed, sliding into the ring */}
        {now > T.survivors - 0.6 && (
          <g opacity={ramp(now, T.survivors - 0.6, T.survivors - 0.1)}>
            <Lying fx={fx} fy={622} />
            <circle cx={380} cy={600} r={118} fill="none" stroke={PAL.lavender} strokeWidth={44} opacity={slide} />
            <circle cx={380} cy={600} r={140} fill="none" stroke={PAL.ink} strokeWidth={2.2} opacity={slide} />
          </g>
        )}
        <DrOld x={1010} y={905} scale={1.2} facing={1} expression="neutral" rightArm={now > T.scans ? 120 : 14} />
        <NameTag x={1010} y={420} name="VAN DER KOLK" font={HAND_FONT} />
        <DrYoung x={1830} y={905} scale={1.15} facing={-1} expression="neutral" />
        <NameTag x={1790} y={440} name="RAUCH" font={HAND_FONT} />
        {/* "maps where blood flows": dots drifting across the brain */}
        {flow &&
          Array.from({ length: 8 }, (_, i) => {
            const k = ((now - T.maps) * 0.6 + i / 8) % 1;
            return <circle key={i} cx={1300 + k * 340} cy={360 + Math.sin(k * 6 + i) * 60} r={7} fill={PAL.coral} stroke="none" opacity={0.8} />;
          })}
        <Tag x={560} y={215} text="TRAUMA SURVIVORS" s={popAt(now, T.survivors) * (1 - ramp(now, T.scans - 0.4, T.scans))} color={PAL.plum} size={34} />
        {/* headphones + tape: recordings of their own memories */}
        {now > T.recordings && now < T.scans && (
          <g transform={`translate(700 330) scale(${popAt(now, T.recordings)})`}>
            <rect x={-110} y={-50} width={220} height={100} rx={20} fill={PAL.paper} {...O} />
            <path d="M -70 10 Q -70 -36 -36 -36 Q -2 -36 -2 10" fill="none" stroke={PAL.ink} strokeWidth={6} />
            <rect x={-82} y={2} width={20} height={30} rx={8} fill={PAL.coral} {...O} />
            <rect x={-12} y={2} width={20} height={30} rx={8} fill={PAL.coral} {...O} />
            <rect x={20} y={-26} width={74} height={50} rx={8} fill={PAL.navy} {...O} />
            <circle cx={42} cy={0} r={9} fill={PAL.paper} />
            <circle cx={72} cy={0} r={9} fill={PAL.paper} />
          </g>
        )}
        {/* labels on the scan */}
        {now > T.amygdala - 0.2 && (
          <g opacity={1 - ramp(now, T.speechCenters - 0.4, T.speechCenters)}>
            <path d="M 1456 432 L 1560 650" stroke={PAL.ink} strokeWidth={3} opacity={popAt(now, T.amygdala)} />
            <Tag x={1560} y={665} text="AMYGDALA · ALARM" s={popAt(now, T.amygdala)} color={RED} size={32} />
            {/* smoke detector */}
            <g transform={`translate(1560 760) scale(${popAt(now, T.smoke)})`}>
              <ellipse cx={0} cy={0} rx={60} ry={22} fill={PAL.paper} {...O} />
              <circle cx={0} cy={-2} r={8} fill={now > T.litUp && Math.sin(now * 14) > 0 ? RED : PAL.sand} {...O} />
            </g>
          </g>
        )}
        {now > T.broca - 0.2 && (
          <g opacity={1 - ramp(now, T.speechCenters - 0.4, T.speechCenters)}>
            <path d="M 1323 404 L 1250 700" stroke={PAL.ink} strokeWidth={3} opacity={popAt(now, T.broca)} />
            <Tag x={1250} y={715} text="BROCA'S AREA · SPEECH" s={popAt(now, T.broca)} color={PAL.navy} size={30} />
            <Tag x={1250} y={790} text="POWER ↓" s={popAt(now, T.lost)} color={PAL.blue} size={30} />
          </g>
        )}
        {/* the feelings → words machine */}
        {machine > 0.01 && (
          <g transform={`translate(1460 760) scale(${machine})`}>
            <rect x={-300} y={-110} width={600} height={220} rx={26} fill={PAL.paper} {...O} strokeWidth={3} />
            <text x={0} y={-70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
              BROCA'S AREA
            </text>
            <rect x={-70} y={-40} width={140} height={110} rx={14} fill={PAL.mustard} {...O} />
            <path d="M -40 -40 L -40 -64 L -10 -64 L -10 -40" fill="#8d99ae" {...O} />
            {[0, 1, 2].map((i) => {
              const k = ((now - T.speechCenters) * 0.7 + i / 3) % 1;
              return (
                <g key={i}>
                  <path transform={`translate(${-250 + k * 180} 14) scale(0.6)`} d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={RED} {...O} />
                  <g transform={`translate(${90 + k * 180} 14)`}>
                    <rect x={-34} y={-18} width={68} height={36} rx={8} fill={PAL.sky} {...O} />
                    <text x={0} y={9} textAnchor="middle" fontFamily={HAND_FONT} fontSize={22} fill={PAL.ink} stroke="none">
                      word
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        )}
      </PetRoom>
    </Cam04>
  );
};

// ---------------- C: the word factory ----------------
const SceneC: React.FC<{ readonly now: number }> = ({ now }) => {
  const power = 1 - ease(ramp(now, T.trips + 0.2, T.trips + 0.7));
  const dim = ramp(now, T.power, T.power + 0.8);
  const bridge = ease(ramp(now, T.bridge + 0.6, T.raised + 0.3));
  const sign = popAt(now, T.canWait) * (1 - ramp(now, T.name - 0.3, T.name));
  const title = popAt(now, T.terror) * (1 - ramp(now, T.extreme + 0.2, T.extreme + 0.7));
  const dial = popAt(now, T.extreme + 0.4) * (1 - ramp(now, T.know - 0.4, T.know));
  const needle = ease(ramp(now, T.milder, T.milder + 1.6));
  // the thought rides the belt; once the bridge is up it drops into the "…" bin
  const ride = ease(ramp(now, T.bridge, T.raised + 1.4));
  const drop = ease(ramp(now, T.raised + 1.4, T.raised + 2.1));
  const tx = 860 + 580 * ride;
  const ty = 650 + 210 * drop;
  const brainAtLever = now > T.trips - 1.4 && now < T.name;
  return (
    <Cam04 now={now} keys={[[T.C, 1.0, 960, 540]]}>
      <WordFactory power={power} bridge={bridge} belt={power}>
        {/* BACK LATER sign hung on the mouth gate */}
        {sign > 0.01 && (
          <g transform={`translate(1710 640) rotate(${Math.sin(now * 3) * 3}) scale(${sign})`}>
            <path d="M -60 -80 L 0 -120 L 60 -80" fill="none" stroke={PAL.ink} strokeWidth={3} />
            <rect x={-110} y={-80} width={220} height={80} rx={12} fill={PAL.mustard} {...O} />
            <text x={0} y={-28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.ink} stroke="none">
              BACK LATER
            </text>
          </g>
        )}
        {/* hearts → words on the belt while the power is on */}
        {power > 0.3 &&
          [0, 1, 2, 3].map((i) => {
            const k = ((now - T.C) * 0.25 + i / 4) % 1;
            const x = 660 + k * 840;
            return k < 0.5 ? (
              <path key={i} transform={`translate(${x} 690) scale(0.8)`} d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={RED} {...O} opacity={power} />
            ) : (
              <g key={i} transform={`translate(${x} 690)`} opacity={power}>
                <rect x={-40} y={-22} width={80} height={44} rx={8} fill={PAL.sky} {...O} />
                <text x={0} y={9} textAnchor="middle" fontFamily={HAND_FONT} fontSize={24} fill={PAL.ink} stroke="none">
                  word
                </text>
              </g>
            );
          })}
        {/* the Brain walks to the breaker and pulls it */}
        {/* a little crate under the breaker */}
        <rect x={BREAKER.x + 100} y={760} width={180} height={145} rx={10} fill={PAL.wood} {...O} />
        <path d={`M ${BREAKER.x + 100} 832 L ${BREAKER.x + 280} 832`} stroke={PAL.woodDark} strokeWidth={4} />
        <Brain
          x={brainAtLever ? BREAKER.x + 190 : now >= T.name ? BREAKER.x + 190 : 1100 - (1100 - BREAKER.x - 190) * ease(ramp(now, T.C, T.trips - 1.4))}
          y={brainAtLever || now >= T.name ? 760 : 905 - 145 * ramp(now, T.trips - 1.6, T.trips - 1.4)}
          scale={1.1}
          mood={now > T.trips ? "worried" : "neutral"}
          leftArm={brainAtLever ? 155 - 70 * ease(ramp(now, T.trips, T.trips + 0.6)) : 20}
          rightArm={20}
          walkPhase={now > T.C && now < T.trips - 1.6 ? now * 8 : undefined}
        />
        {now > T.trips && now < T.trips + 0.5 && (
          <g transform={`translate(${BREAKER.x + 60} ${BREAKER.y - 40})`}>
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M 0 0 L ${Math.cos(i * 1.6) * 40} ${Math.sin(i * 1.6) * 40}`} stroke={PAL.mustard} strokeWidth={5} strokeLinecap="round" />
            ))}
          </g>
        )}
        {dim > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#1d1d2f" opacity={0.28 * dim} stroke="none" />}
        {/* SPEECHLESS TERROR */}
        <ChapterBanner text="SPEECHLESS TERROR" s={title} y={230} color={PAL.plum} />
        {/* TRAUMA → EVERYDAY HURT dial */}
        {dial > 0.01 && (
          <g transform={`translate(960 260) scale(${dial})`}>
            <rect x={-330} y={-150} width={660} height={300} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
            <path d="M -200 70 A 200 200 0 0 1 200 70" fill="none" stroke={PAL.sky} strokeWidth={26} />
            <path d={`M ${-200 * Math.cos(0.25)} ${70 - 200 * Math.sin(0.25)} A 200 200 0 0 1 -200 70`} fill="none" stroke={PAL.mustard} strokeWidth={26} />
            <path d={`M 200 70 A 200 200 0 0 0 ${200 * Math.cos(0.5)} ${70 - 200 * Math.sin(0.5)}`} fill="none" stroke={RED} strokeWidth={26} />
            {(() => {
              const a = Math.PI * (0.1 + 0.42 * needle);
              return <path d={`M 0 70 L ${Math.cos(a) * 170} ${70 - Math.sin(a) * 170}`} stroke={PAL.ink} strokeWidth={8} strokeLinecap="round" />;
            })()}
            <circle cx={0} cy={70} r={14} fill={PAL.ink} />
            <text x={-210} y={130} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={PAL.navy} stroke="none">
              CALM
            </text>
            <text x={210} y={130} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={RED} stroke="none">
              TRAUMA
            </text>
            <text x={0} y={-104} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
              {now > T.milder ? "EVERYDAY HURT: MILDER" : "DEEP TRAUMA"}
            </text>
          </g>
        )}
        {/* the thought and the heavy knot */}
        {now > T.know && (
          <g opacity={1 - ramp(now, T.D - 0.4, T.D)}>
            <g transform={`translate(${tx} ${ty}) scale(${popAt(now, T.know)})`}>
              <rect x={-170} y={-44} width={340} height={88} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
              <text x={0} y={10} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">
                {"I'm scared you'll leave"}
              </text>
            </g>
            {/* knot */}
            <g transform={`translate(1000 400) scale(${popAt(now, T.knot) * (1 - ramp(now, T.raised, T.raised + 0.4))})`}>
              <circle r={70} fill={PAL.paper} {...O} />
              <path d="M -36 -10 C -10 -50 30 30 36 -10 C 40 -40 -30 40 -36 -10 Z" fill="none" stroke={PAL.wood} strokeWidth={12} strokeLinecap="round" />
              <text x={0} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={PAL.navy} stroke="none">
                HEAVY KNOT
              </text>
            </g>
            {/* the "…" bin */}
            <g opacity={ramp(now, T.bridge, T.bridge + 0.5)}>
              <rect x={1360} y={840} width={180} height={66} rx={10} fill="#8d99ae" {...O} />
              <text x={1450} y={884} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill={PAL.paper} stroke="none">
                …
              </text>
            </g>
          </g>
        )}
        <Tag x={1450} y={400} text="BRIDGE RAISED" s={popAt(now, T.raised)} color={PAL.navy} size={32} />
      </WordFactory>
    </Cam04>
  );
};

// ---------------- D: apartment, "I don't know" ----------------
const SceneD: React.FC<{ readonly now: number }> = ({ now }) => {
  const head = 905 - 318 * 1.4;
  const soft = now > T.lying;
  return (
    <Cam04 now={now} keys={[[T.D, 1.08, 960, 560]]} worldW={1920}>
      <Apartment>
        <Maya x={600} y={905} scale={1.4} facing={1} expression={soft ? "sad" : "worried"} leftArm={soft ? 14 : 40} rightArm={soft ? 14 : 70} />
        <Ethan x={1240} y={905} scale={1.4} facing={-1} expression="sad" />
        <Speech x={600} y={260} text="What's wrong?" tx={620} ty={head - 20} s={popAt(now, T.whatsWrong) * (1 - ramp(now, T.whyWont - 0.2, T.whyWont))} size={42} />
        <Speech x={620} y={260} text="Why won't you say anything?" tx={620} ty={head - 20} s={popAt(now, T.whyWont) * (1 - ramp(now, T.lying, T.lying + 0.4))} size={40} />
        <Speech x={1000} y={520} text="I don't know" tx={1185} ty={head + 30} s={popAt(now, T.dontKnow)} size={36} />
        {/* WORDS: BARELY ONLINE, flickering */}
        {now > T.barely - 0.3 && (
          <g opacity={Math.sin(now * 22) > -0.3 ? 1 : 0.35}>
            <Tag x={960} y={160} text="WORDS: BARELY ONLINE" s={popAt(now, T.barely - 0.3)} color={PAL.blue} size={40} />
          </g>
        )}
      </Apartment>
    </Cam04>
  );
};

export const Body3: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dip = Math.max(...CUTS.map((c) => ramp(now, c - 0.45, c - 0.1) * (1 - ramp(now, c - 0.1, c + 0.3))));
  return (
    <Stage04>
      {now < T.B - 0.1 ? <SceneA now={now} /> : now < T.C - 0.1 ? <SceneB now={now} /> : now < T.D - 0.1 ? <SceneC now={now} /> : <SceneD now={now} />}
      {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill={PAL.cream} opacity={dip} stroke="none" />}
    </Stage04>
  );
};

export const BODY3_SFX: SfxCue[] = [
  { at: PART3_START + 0.2, name: "whoosh-soft" },
  { at: T.justSay - 0.4, name: "pop" },
  { at: T.hurt, name: "pop-small" },
  { at: T.hurt + 0.5, name: "boing", gain: 0.5 },
  { at: T.impossible, name: "click" },
  { at: T.impossible + 0.3, name: "pop-small" },
  { at: T.B - 0.4, name: "whoosh" },
  { at: T.pet, name: "thermostat", len: 1.2 },
  { at: T.maps, name: "sparkle-synth", len: 1 },
  { at: T.survivors, name: "pop-small" },
  { at: T.lay, name: "swipe" },
  { at: T.recordings, name: "click" },
  { at: T.amygdala, name: "pop" },
  { at: T.litUp, name: "beep-monitor", len: 0.9, gain: 0.6 },
  { at: T.broca, name: "pop" },
  { at: T.lost, name: "power-down", len: 1.2 },
  { at: T.speechCenters, name: "pop" },
  { at: T.turns, name: "ding" },
  { at: T.C - 0.4, name: "whoosh" },
  { at: T.canWait, name: "pop" },
  { at: T.trips - 1.3, name: "footsteps", len: 1.2 },
  { at: T.trips + 0.2, name: "click" },
  { at: T.trips + 0.3, name: "neuron-zap", len: 0.6 },
  { at: T.power, name: "power-down", len: 1 },
  { at: T.terror, name: "ding" },
  { at: T.extreme + 0.4, name: "pop" },
  { at: T.milder, name: "swipe" },
  { at: T.know, name: "pop" },
  { at: T.knot, name: "pop-small" },
  { at: T.bridge + 0.6, name: "creak", len: 1.2 },
  { at: T.raised, name: "pop-small" },
  { at: T.raised + 1.5, name: "thud-synth" },
  { at: T.D - 0.4, name: "whoosh-soft" },
  { at: T.whatsWrong, name: "pop" },
  { at: T.whyWont, name: "pop" },
  { at: T.dontKnow, name: "pop-small" },
  { at: T.barely - 0.3, name: "glitch", len: 0.6 },
];
