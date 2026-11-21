// Part 4 (~5:04 → ~7:22): the poker-face trap, then the third survival gear.
// A (1993 film lab): SHOW IT / HIDE IT; Gross; two volunteers sit, sensors; upsetting film (ick face on the TV); WATCH NATURALLY
//   vs HIDE IT (mask); the camcorder sees "calm" ✓; STRESS bars (B climbs), tight vessels + sweat; the boiling pot;
//   HIDDEN COSTS: memory with holes (Brain policing the face), 2003 · BUTLER partner's blood pressure; smoke in the room.
// B (dusk forest): two gears FIGHT / FLIGHT → Porges adds FREEZE; the Brain pulls the emergency brake; DORSAL VAGAL nerve;
//   the fox and the opossum playing dead.
// C (apartment): Ethan slumped on the couch: voice flat, face still, battery drains, numbness wraps his chest; DEBATED / REAL;
//   a storm cloud passes.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrYoung, Ethan, Fox, NameTag, Opossum, PAL, VolunteerA, VolunteerB } from "../lib/cast";
import { Apartment, Banner, Cam04, COUCH, DuskForest, FaceIcon, FilmLab, SEATS, Stage04 } from "../lib/places";
import { IconMask, Mark, O, RED, Tag, ease } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART3_END } from "../part3/body";

export const PART4_START = PART3_END;
export const PART4_END = (endOf("storm passes") + at("So why do some people")) / 2;

const T = {
  costsMore: at("So what costs more"),
  show: at("letting your hurt show"),
  locking: at("locking it behind"),
  A: at("In 1993"),
  ran: at("ran a clever"),
  showed: at("They showed volunteers"),
  clips: at("upsetting film clips"),
  tracking: at("tracking their hearts"),
  naturally: at("watch naturally"),
  others: at("Others got one"),
  hide: at("hide every trace"),
  clue: at("have a clue"),
  onCamera: at("On camera"),
  calm: at("remarkably calm"),
  inside: at("Inside, their bodies"),
  moreStress: at("more stress"),
  vessels: at("blood vessels tightened"),
  palms: at("palms sweated"),
  swallowing: at("Swallowing the feeling"),
  pot: at("boiling pot"),
  later: at("Later studies"),
  hiddenCosts: at("two more hidden costs"),
  first: at("First, people who hid"),
  policing: at("policing their own face"),
  second: at("And second, in a 2003"),
  butler: at("Emily Butler"),
  rise: at("blood pressure rise"),
  smoke: at("smell the smoke"),
  nobody: at("Even when nobody"),
  B: at("To understand why your body"),
  further: at("much further back"),
  twoModes: at("two survival modes"),
  fight: at("Fight or flight"),
  flight: at("flight", at("Fight or")),
  porges: at("Stephen Porges"),
  third: at("a third, much older"),
  tooBig: at("too big to fight"),
  loved: at("someone you love"),
  brake: at("emergency brake"),
  model: at("In Porges's model"),
  vagus: at("vagus nerve"),
  dorsal: at("dorsal vagal pathway"),
  wild: at("In the wild"),
  opossum: at("opossum play dead"),
  cornered: at("when it's cornered"),
  C: at("In people, it can look"),
  voiceFlat: at("Your voice goes flat"),
  faceStill: at("Your face goes still"),
  energy: at("Your energy drops"),
  numbness: at("heavy numbness"),
  argue: at("Scientists still argue"),
  real: at("real and well documented"),
  ruin: at("isn't trying to ruin"),
  circuit: at("very old circuit"),
  storm: at("storm passes"),
};
const CUTS = [T.B, T.C];

// ---------------- A: the 1993 film lab ----------------
const SC = 1.2;
const AX = SEATS[0].x;
const BX = SEATS[1].x;
const HEAD_Y = 905 - (318 - 70) * SC;

const Bar: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly s: number; readonly label: string; readonly color: string }> = ({ x, y, v, s, label, color }) => {
  if (s < 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={-150} width={68} height={170} rx={14} fill={PAL.paper} {...O} />
      <rect x={-22} y={8 - 146 * v} width={44} height={146 * v} rx={8} fill={color} {...O} />
      <text x={0} y={52} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill={PAL.navy} stroke="none">
        {label}
      </text>
    </g>
  );
};

const SceneA: React.FC<{ readonly now: number }> = ({ now }) => {
  const choice = popAt(now, T.costsMore) * (1 - ramp(now, T.A - 0.4, T.A));
  const seatK = ease(ramp(now, T.showed - 0.6, T.showed + 1.4));
  const seated = now > T.showed + 1.4;
  const tv = now > T.clips;
  const tagsOut = 1 - ramp(now, T.swallowing - 0.3, T.swallowing);
  const bars = popAt(now, T.inside) * (1 - ramp(now, T.swallowing - 0.3, T.swallowing));
  const bv = 0.35 + 0.6 * ease(ramp(now, T.moreStress, T.moreStress + 1.4));
  const pot = popAt(now, T.swallowing + 0.3) * (1 - ramp(now, T.later - 0.3, T.later));
  const costs = popAt(now, T.hiddenCosts) * (1 - ramp(now, T.nobody - 0.2, T.nobody + 0.3));
  const smoke = ramp(now, T.nobody + 0.3, T.nobody + 1.3) * (1 - ramp(now, T.B - 0.9, T.B - 0.4));
  const cam = popAt(now, T.onCamera) * (1 - ramp(now, T.inside, T.inside + 0.4));
  return (
    <Cam04 now={now} keys={[[PART4_START, 1.0, 960, 540]]}>
      <FilmLab tv={tv ? <FaceIcon x={0} y={0} r={70} mood="ick" /> : <rect x={-110} y={-110} width={220} height={220} rx={20} fill="#1c2238" />}>
        {/* SHOW IT / HIDE IT */}
        {choice > 0.01 && (
          <g transform={`translate(960 300) scale(${choice})`}>
            {[
              { x: -190, t: "SHOW IT", at: T.show, c: PAL.sky, mask: false },
              { x: 190, t: "HIDE IT", at: T.locking, c: PAL.lavender, mask: true },
            ].map((d) => (
              <g key={d.t} transform={`translate(${d.x} 0) scale(${popAt(now, d.at)})`}>
                <rect x={-150} y={-120} width={300} height={240} rx={20} fill={d.c} {...O} strokeWidth={3} />
                <circle cx={110} cy={10} r={9} fill={PAL.mustard} {...O} />
                {d.mask ? (
                  <g transform="translate(0 -20) scale(1.4)">
                    <IconMask />
                  </g>
                ) : (
                  <g transform="translate(0 -20) scale(0.8)">
                    <FaceIcon x={0} y={0} r={60} mood="scared" />
                  </g>
                )}
                <text x={0} y={90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill={PAL.navy} stroke="none">
                  {d.t}
                </text>
              </g>
            ))}
            <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill={PAL.ink} stroke="none">
              ?
            </text>
          </g>
        )}
        <g opacity={ramp(now, T.A - 0.2, T.A + 0.3) * (1 - ramp(now, T.showed, T.showed + 0.5))}>
          <Banner x={960} y={150} text="1993 · GROSS & LEVENSON" />
        </g>
        <DrYoung x={1470} y={905} scale={1.15} facing={-1} expression="neutral" leftArm={now > T.ran && now < T.showed ? 120 : 14} />
        <g opacity={ramp(now, T.A, T.A + 0.4) * (1 - ramp(now, T.showed, T.showed + 0.5))}>
          <NameTag x={1470} y={440} name="GROSS" font={HAND_FONT} />
        </g>
        {/* volunteers walk in and sit */}
        {seated ? (
          <>
            <VolunteerA x={AX} y={905} scale={SC} sitting facing={-1} expression={now > T.naturally ? "worried" : "neutral"} />
            <VolunteerB x={BX} y={905} scale={SC} sitting facing={-1} expression="neutral" />
          </>
        ) : now > T.showed - 0.6 ? (
          <>
            <VolunteerA x={2100 - (2100 - AX) * seatK} y={905} scale={SC} facing={-1} expression="neutral" walkPhase={now * 7} />
            <VolunteerB x={2350 - (2350 - BX) * seatK} y={905} scale={SC} facing={-1} expression="neutral" walkPhase={now * 7 + 1} />
          </>
        ) : null}
        {/* sensors: little heart icons above them while tracked */}
        {seated &&
          now > T.tracking &&
          now < T.inside &&
          [AX, BX].map((x) => (
            <path key={x} transform={`translate(${x} ${HEAD_Y - 90}) scale(${0.7 * popAt(now, T.tracking)})`} d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={RED} {...O} />
          ))}
        <g opacity={tagsOut}>
          <Tag x={AX} y={HEAD_Y - 110} text="WATCH NATURALLY" s={popAt(now, T.naturally) * (1 - ramp(now, T.inside - 0.3, T.inside))} color={PAL.blue} size={28} />
          <Tag x={BX + 30} y={HEAD_Y - 110} text="HIDE IT" s={popAt(now, T.hide) * (1 - ramp(now, T.inside - 0.3, T.inside))} color={PAL.plum} size={30} />
          {now > T.clue && now < T.inside && (
            <g transform={`translate(${BX + 150} ${HEAD_Y - 10}) scale(${popAt(now, T.clue) * 1.3})`}>
              <IconMask />
            </g>
          )}
        </g>
        {/* the camcorder sees: calm */}
        {cam > 0.01 && (
          <g transform={`translate(1640 300) scale(${cam})`}>
            <path d="M -20 130 L 30 180" stroke={PAL.ink} strokeWidth={3} strokeDasharray="8 6" />
            <rect x={-130} y={-100} width={260} height={200} rx={20} fill={PAL.navy} {...O} />
            <rect x={-112} y={-82} width={224} height={164} rx={12} fill={PAL.skyLight} {...O} />
            <FaceIcon x={0} y={0} r={52} mood="calm" />
            <circle cx={-90} cy={-62} r={8} fill={RED} opacity={Math.sin(now * 8) > 0 ? 1 : 0.2} stroke="none" />
            <Mark x={98} y={-90} ok s={popAt(now, T.calm)} r={28} />
          </g>
        )}
        {/* stress bars: B climbs higher */}
        <Bar x={AX} y={HEAD_Y - 150} v={0.45} s={bars} label="STRESS" color={PAL.sky} />
        <Bar x={BX} y={HEAD_Y - 150} v={bv} s={bars} label="STRESS" color={PAL.orange} />
        {/* tight vessels + sweat */}
        {now > T.vessels && now < T.swallowing && (
          <g transform={`translate(1700 330) scale(${popAt(now, T.vessels)})`}>
            <rect x={-80} y={-40} width={160} height={80} rx={18} fill={PAL.paper} {...O} />
            <path d="M -60 -12 Q -20 -12 0 -4 Q 20 -12 60 -12 M -60 12 Q -20 12 0 4 Q 20 12 60 12" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />
          </g>
        )}
        {now > T.palms && now < T.swallowing && (
          <path transform={`translate(${BX + 120} ${905 - 150}) scale(${popAt(now, T.palms) * 1.4})`} d="M 0 -26 Q 18 4 0 14 Q -18 4 0 -26 Z" fill={PAL.sky} {...O} />
        )}
        {/* the boiling pot */}
        {pot > 0.01 && (
          <g transform={`translate(960 300) scale(${pot})`}>
            <rect x={-200} y={-150} width={400} height={300} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
            <path d="M -110 -10 L 110 -10 L 96 110 Q 0 130 -96 110 Z" fill="#8d99ae" {...O} />
            <g transform={`translate(0 ${-14 - Math.abs(Math.sin(now * 14)) * 10}) rotate(${Math.sin(now * 9) * 5})`}>
              <path d="M -124 0 Q 0 -40 124 0 Z" fill="#b8b3be" {...O} />
              <circle cx={0} cy={-26} r={10} fill={PAL.ink} />
            </g>
            {[-70, 70].map((sx, i) => (
              <path key={sx} d={`M ${sx} -30 q ${12} -30 0 -60 q -12 -30 0 -60`} fill="none" stroke="#c9ced8" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(now * 5 + i)} />
            ))}
          </g>
        )}
        {/* hidden costs */}
        {costs > 0.01 && (
          <g transform={`translate(960 290) scale(${costs})`}>
            <rect x={-480} y={-200} width={960} height={400} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
            <text x={0} y={-150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.navy} stroke="none">
              HIDDEN COSTS
            </text>
            {/* 1: memory with holes + a Brain cop watching the face */}
            <g transform={`translate(-230 20) scale(${popAt(now, T.first)})`}>
              <rect x={-190} y={-110} width={380} height={250} rx={20} fill={PAL.skyLight} {...O} />
              <rect x={-150} y={-80} width={150} height={110} rx={10} fill={PAL.paper} {...O} />
              {[-120, -60].map((hx) => (
                <circle key={hx} cx={hx + 30} cy={-30 + (hx % 3)} r={16} fill={PAL.skyLight} {...O} />
              ))}
              <text x={-75} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.navy} stroke="none">
                MEMORY ↓
              </text>
              <g opacity={ramp(now, T.policing, T.policing + 0.4)}>
                <Brain x={90} y={110} scale={0.42} mood="worried" leftArm={30} rightArm={120} />
                <path d="M 50 -6 L 130 -6 L 120 -24 L 60 -24 Z" fill={PAL.navy} {...O} />
                <FaceIcon x={150} y={-70} r={26} mood="calm" />
              </g>
            </g>
            {/* 2: 2003 · Butler — both blood pressures climb */}
            <g transform={`translate(230 20) scale(${popAt(now, T.second)})`}>
              <rect x={-190} y={-110} width={380} height={250} rx={20} fill="#fde3dc" {...O} />
              <text x={0} y={-74} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.navy} stroke="none">
                2003 · BUTLER
              </text>
              {[-80, 80].map((px, i) => {
                const v = 0.3 + 0.55 * ease(ramp(now, T.rise - (i ? 0 : 0.6), T.rise + 1));
                return (
                  <g key={px} transform={`translate(${px} 30)`}>
                    <rect x={-22} y={-60} width={44} height={110} rx={10} fill={PAL.paper} {...O} />
                    <rect x={-14} y={44 - 100 * v} width={28} height={100 * v} rx={6} fill={RED} stroke="none" />
                    <text x={0} y={84} textAnchor="middle" fontFamily={HAND_FONT} fontSize={22} fill={PAL.ink} stroke="none">
                      {i ? "partner" : "hider"}
                    </text>
                  </g>
                );
              })}
            </g>
          </g>
        )}
        {/* smoke between the two */}
        {smoke > 0 &&
          [0, 1, 2].map((i) => {
            const k = (now * 0.35 + i / 3) % 1;
            return (
              <path
                key={i}
                d={`M ${(AX + BX) / 2 - 40 + i * 30} ${700 - k * 360} q 30 -30 0 -60 q -30 -30 0 -60`}
                fill="none"
                stroke="#9aa3ad"
                strokeWidth={14}
                strokeLinecap="round"
                opacity={smoke * (1 - k) * 0.8}
              />
            );
          })}
      </FilmLab>
    </Cam04>
  );
};

// ---------------- B: the dusk forest ----------------
const GearSlot: React.FC<{ readonly x: number; readonly s: number; readonly label: string; readonly color: string; readonly children: React.ReactNode; readonly on?: boolean }> = ({ x, s, label, color, children, on }) => {
  if (s < 0.01) return null;
  return (
    <g transform={`translate(${x} 0) scale(${s})`}>
      <rect x={-130} y={-90} width={260} height={180} rx={20} fill={on ? color : PAL.paper} {...O} strokeWidth={on ? 4 : 2.2} />
      <g transform="translate(0 -20)">{children}</g>
      <text x={0} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={on ? PAL.paper : PAL.navy} stroke="none">
        {label}
      </text>
    </g>
  );
};

const SceneB: React.FC<{ readonly now: number }> = ({ now }) => {
  const gears = popAt(now, T.twoModes) * (1 - ramp(now, T.model - 0.4, T.model));
  const lever = ease(ramp(now, T.brake, T.brake + 0.6));
  const nerve = popAt(now, T.model) * (1 - ramp(now, T.wild - 0.3, T.wild + 0.2));
  const glow = ramp(now, T.dorsal, T.dorsal + 1.2);
  // the fox walks up to the opossum; it flops; the fox sniffs and wanders off; the opossum peeks
  const foxIn = ease(ramp(now, T.wild, T.opossum + 0.4));
  const flop = now > T.opossum + 0.5;
  const foxOut = ease(ramp(now, T.cornered + 0.6, T.C - 0.3));
  const foxX = 1900 - 1050 * foxIn + 1300 * foxOut;
  const brainPhase = now < T.porges ? "fightflight" : "brake";
  const brainOut = 1 - ramp(now, T.wild - 0.4, T.wild);
  const fistPose = now > T.fight && now < T.flight;
  const run = now > T.flight && now < T.porges;
  return (
    <Cam04 now={now} keys={[[T.B, 1.0, 960, 540]]}>
      <DuskForest>
        {/* the gearbox card */}
        {gears > 0.01 && (
          <g transform={`translate(960 250) scale(${gears})`}>
            <rect x={-470} y={-150} width={940} height={300} rx={30} fill={PAL.cream} {...O} strokeWidth={3} />
            <GearSlot x={-300} s={popAt(now, T.fight)} label="FIGHT" color={PAL.orange} on={now > T.fight && now < T.flight}>
              <path d="M -26 -20 L 26 -20 L 30 20 L -30 20 Z M -26 -20 Q -26 -40 -10 -40 L 20 -40 Q 30 -40 26 -20" fill={PAL.orange} {...O} />
            </GearSlot>
            <GearSlot x={0} s={popAt(now, T.flight)} label="FLIGHT" color={PAL.blue} on={now > T.flight && now < T.third}>
              <path d="M -36 10 L -20 -20 L 10 -10 L 36 10 Z" fill={PAL.sky} {...O} />
            </GearSlot>
            <GearSlot x={300} s={popAt(now, T.third)} label="FREEZE" color={PAL.navy} on={now > T.brake}>
              <g stroke={PAL.sky} strokeWidth={7} strokeLinecap="round">
                {[0, 60, 120].map((a) => (
                  <path key={a} d="M -28 0 L 28 0" transform={`rotate(${a})`} />
                ))}
              </g>
            </GearSlot>
            <g opacity={ramp(now, T.porges, T.porges + 0.4)}>
              <rect x={-250} y={-196} width={500} height={56} rx={16} fill={PAL.paper} {...O} />
              <text x={0} y={-158} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={PAL.navy} stroke="none">
                STEPHEN PORGES · POLYVAGAL THEORY
              </text>
            </g>
          </g>
        )}
        {/* the emergency-brake lever */}
        {now > T.tooBig - 0.3 && brainOut > 0 && (
          <g opacity={brainOut * ramp(now, T.tooBig - 0.3, T.tooBig + 0.2)}>
            <rect x={1250} y={760} width={90} height={145} rx={10} fill="#5c677d" {...O} />
            <g transform={`rotate(${-35 + 95 * lever} 1295 770)`}>
              <rect x={1287} y={600} width={16} height={170} rx={8} fill="#b8b3be" {...O} />
              <circle cx={1295} cy={600} r={22} fill={RED} {...O} />
            </g>
            <Tag x={1295} y={540} text="GEAR 3" s={popAt(now, T.brake + 0.4)} color={PAL.navy} size={28} />
          </g>
        )}
        {/* the Brain: fists, then runs, then pulls the brake */}
        {brainOut > 0 && now > T.further - 0.6 && (
          <g opacity={brainOut}>
            <Brain
              x={brainPhase === "brake" ? 1110 : run ? 960 + Math.sin((now - T.flight) * 3) * 260 : now < T.twoModes ? -150 + 1110 * ease(ramp(now, T.further - 0.6, T.twoModes - 0.3)) : 960}
              y={905}
              scale={1.0}
              mood={fistPose ? "shock" : now > T.brake ? "scared" : "worried"}
              leftArm={fistPose ? 100 : 20}
              rightArm={fistPose ? 100 : brainPhase === "brake" ? 70 + 40 * lever : 20}
              walkPhase={run ? now * 10 : now < T.twoModes - 0.3 ? now * 8 : undefined}
            />
          </g>
        )}
        {/* the dorsal vagal nerve */}
        {nerve > 0.01 && (
          <g transform={`translate(640 340) scale(${nerve})`}>
            <rect x={-260} y={-250} width={520} height={500} rx={30} fill={PAL.cream} {...O} strokeWidth={3} />
            <circle cx={0} cy={-150} r={58} fill={PAL.paper} {...O} />
            <path d="M -40 -90 L 40 -90 L 60 120 L -60 120 Z" fill={PAL.paper} {...O} />
            <path d="M 0 -120 C -30 -60 30 -20 -10 30 C -40 70 30 90 0 130" fill="none" stroke={PAL.navy} strokeWidth={10} strokeLinecap="round" opacity={0.3 + 0.7 * glow} />
            <path d="M 0 -120 C -30 -60 30 -20 -10 30 C -40 70 30 90 0 130" fill="none" stroke={PAL.sky} strokeWidth={5} strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - glow)} />
            <text x={0} y={200} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
              {now > T.dorsal ? "DORSAL VAGAL" : "VAGUS NERVE"}
            </text>
          </g>
        )}
        {/* fox + opossum */}
        {now > T.wild - 0.2 && (
          <>
            <Opossum x={560} y={905} scale={1.4} dead={flop ? 1 : 0} peek={now > T.C - 1.0} />
            <Fox x={foxX} y={905} scale={1.4} facing={foxOut > 0 ? 1 : -1} sniff={now > T.opossum + 0.8 && foxOut === 0 ? 0.5 + 0.5 * Math.sin(now * 6) : 0} />
            <Tag x={560} y={640} text="PLAYING DEAD" s={popAt(now, T.opossum + 0.6)} color={PAL.plum} size={30} />
          </>
        )}
      </DuskForest>
    </Cam04>
  );
};

// ---------------- C: Ethan on the couch, frozen ----------------
const SceneC: React.FC<{ readonly now: number }> = ({ now }) => {
  const sc = 1.4;
  const chestY = 905 + sc * (-230 + 70);
  const wrap = ramp(now, T.numbness, T.numbness + 1.2);
  const cards = 1 - ramp(now, T.argue - 0.4, T.argue);
  const battery = 1 - ease(ramp(now, T.energy, T.energy + 1.6)) * 0.85;
  const cloudK = ramp(now, T.ruin, T.storm + 0.6);
  return (
    <Cam04 now={now} keys={[[T.C, 1.05, 960, 560]]} worldW={1920}>
      <Apartment>
        <Ethan x={COUCH.x} y={905} scale={sc} sitting facing={1} expression={now > T.storm ? "neutral" : "sad"} />
        {/* bubble wrap around his chest */}
        {wrap > 0 && (
          <g opacity={wrap * (1 - ramp(now, T.storm, T.storm + 0.6))}>
            <rect x={COUCH.x - 70} y={chestY - 30} width={150 * wrap + 2} height={66} rx={14} fill={PAL.skyLight} fillOpacity={0.75} {...O} />
            {Array.from({ length: Math.floor(6 * wrap) }, (_, i) => (
              <circle key={i} cx={COUCH.x - 52 + i * 24} cy={chestY + 3 + (i % 2 ? 12 : -12)} r={8} fill={PAL.paper} {...O} strokeWidth={1.6} />
            ))}
          </g>
        )}
        <g opacity={cards}>
          {/* voice goes flat */}
          {now > T.voiceFlat && (
            <g transform={`translate(1450 260) scale(${popAt(now, T.voiceFlat)})`}>
              <rect x={-170} y={-60} width={340} height={120} rx={24} fill={PAL.paper} {...O} />
              <path d="M -130 0 L -100 0" stroke={PAL.navy} strokeWidth={6} />
              {(() => {
                const flat = ramp(now, T.voiceFlat, T.voiceFlat + 1);
                let d = "M -100 0";
                for (let i = 0; i <= 20; i++) d += ` L ${-100 + i * 11} ${Math.sin(i * 1.3) * 34 * (1 - flat)}`;
                return <path d={d} fill="none" stroke={PAL.navy} strokeWidth={6} strokeLinejoin="round" />;
              })()}
            </g>
          )}
          <Tag x={1450} y={400} text="FACE: STILL" s={popAt(now, T.faceStill)} color={PAL.blue} size={34} />
          {/* battery */}
          {now > T.energy && (
            <g transform={`translate(1450 530) scale(${popAt(now, T.energy)})`}>
              <rect x={-110} y={-50} width={210} height={100} rx={16} fill={PAL.paper} {...O} strokeWidth={3} />
              <rect x={100} y={-18} width={18} height={36} rx={5} fill={PAL.ink} />
              <rect x={-96} y={-36} width={182 * battery} height={72} rx={10} fill={battery > 0.4 ? PAL.sky : PAL.bad} stroke="none" />
            </g>
          )}
          <Tag x={530} y={330} text="NUMB" s={popAt(now, T.numbness + 0.5)} color={PAL.plum} size={40} />
        </g>
        {/* debated / real */}
        {now > T.argue - 0.2 && now < T.ruin + 0.4 && (
          <g opacity={1 - ramp(now, T.ruin - 0.2, T.ruin + 0.4)}>
            <g transform={`translate(1450 270) rotate(-4) scale(${popAt(now, T.argue)})`}>
              <rect x={-170} y={-70} width={340} height={140} rx={10} fill={PAL.mustard} {...O} />
              <text x={0} y={-8} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.ink} stroke="none">
                THEORY:
              </text>
              <text x={0} y={36} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.ink} stroke="none">
                DEBATED
              </text>
            </g>
            <g transform={`translate(1450 500) scale(${popAt(now, T.real)})`}>
              <rect x={-200} y={-60} width={400} height={120} rx={22} fill={PAL.paper} {...O} />
              <text x={30} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
                FREEZE: REAL
              </text>
            </g>
            <Mark x={1290} y={500} ok s={popAt(now, T.real + 0.2)} r={30} />
          </g>
        )}
        {/* the storm cloud passes over him */}
        {cloudK > 0 && cloudK < 1 && (
          <g transform={`translate(${-300 + cloudK * 2500} 250) scale(1.6)`}>
            <path d="M -150 30 Q -170 -30 -100 -36 Q -80 -96 -10 -80 Q 60 -110 100 -50 Q 170 -50 160 30 Z" fill="#8d99ae" {...O} />
            {[-90, -40, 10, 60, 110].map((rx, i) => (
              <path key={rx} d={`M ${rx} ${50 + ((now * 300 + i * 40) % 60)} l -10 26`} stroke={PAL.sky} strokeWidth={5} strokeLinecap="round" />
            ))}
          </g>
        )}
        {now > T.storm && (
          <g transform={`translate(1600 200) scale(${popAt(now, T.storm + 0.2)})`}>
            <circle r={130} fill={PAL.mustard} opacity={0.25} stroke="none" />
            <circle r={80} fill={PAL.mustard} {...O} />
          </g>
        )}
      </Apartment>
    </Cam04>
  );
};

export const Body4: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dip = Math.max(...CUTS.map((c) => ramp(now, c - 0.45, c - 0.1) * (1 - ramp(now, c - 0.1, c + 0.3))));
  return (
    <Stage04>
      {now < T.B - 0.1 ? <SceneA now={now} /> : now < T.C - 0.1 ? <SceneB now={now} /> : <SceneC now={now} />}
      {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill={PAL.cream} opacity={dip} stroke="none" />}
    </Stage04>
  );
};

export const BODY4_SFX: SfxCue[] = [
  { at: PART4_START + 0.2, name: "whoosh-soft" },
  { at: T.show, name: "pop" },
  { at: T.locking, name: "pop" },
  { at: T.A - 0.3, name: "swipe" },
  { at: T.showed - 0.5, name: "footsteps", len: 1.8 },
  { at: T.clips, name: "click" },
  { at: T.clips + 0.2, name: "glitch", len: 0.4, gain: 0.6 },
  { at: T.tracking, name: "pop-small" },
  { at: T.naturally, name: "pop-small" },
  { at: T.hide, name: "pop-small" },
  { at: T.clue, name: "whoosh-soft" },
  { at: T.onCamera, name: "camera-shutter" },
  { at: T.calm, name: "ding" },
  { at: T.inside, name: "pop" },
  { at: T.moreStress, name: "swipe" },
  { at: T.vessels, name: "squeak" },
  { at: T.palms, name: "drip" },
  { at: T.swallowing + 0.3, name: "pop" },
  { at: T.pot, name: "boil", len: 2 },
  { at: T.hiddenCosts, name: "pop" },
  { at: T.first, name: "pop-small" },
  { at: T.policing, name: "click" },
  { at: T.second, name: "pop-small" },
  { at: T.rise, name: "swipe" },
  { at: T.smoke, name: "poison-smoke", len: 1.6, gain: 0.5 },
  { at: T.B - 0.4, name: "whoosh" },
  { at: T.B + 0.3, name: "owl-synth", len: 1.4, gain: 0.6 },
  { at: T.twoModes, name: "pop" },
  { at: T.fight, name: "pop-small" },
  { at: T.flight, name: "whoosh-soft" },
  { at: T.third, name: "ding" },
  { at: T.tooBig, name: "pop-small" },
  { at: T.brake, name: "clank" },
  { at: T.brake + 0.4, name: "pop-small" },
  { at: T.model, name: "whoosh-soft" },
  { at: T.dorsal, name: "sparkle-synth", len: 1.2 },
  { at: T.wild, name: "footsteps", len: 1.4 },
  { at: T.opossum + 0.5, name: "thud-synth" },
  { at: T.opossum + 0.6, name: "pop-small" },
  { at: T.cornered + 0.6, name: "footsteps", len: 1.2 },
  { at: T.C - 0.4, name: "whoosh" },
  { at: T.voiceFlat, name: "pop" },
  { at: T.faceStill, name: "pop-small" },
  { at: T.energy, name: "power-down", len: 1.4 },
  { at: T.numbness, name: "squeak" },
  { at: T.argue, name: "pop" },
  { at: T.real + 0.2, name: "ding" },
  { at: T.ruin, name: "rain", len: 3 },
  { at: T.storm + 0.2, name: "heavenly-shimmer" },
];
