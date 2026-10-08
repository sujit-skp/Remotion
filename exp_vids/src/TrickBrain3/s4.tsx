// S4 · 116.600–167.533 · The science (HQ → EYE-OUT office → HEAD-DIVE → HQ)
// 116.6  HANDOFF.s3s4 (negotiation table); the table sinks, "THE SCIENCE" tag, the big screen flips to a brain cross-section
// 123.6  BOREDOM / ANXIETY / DREAD cards drift in; 127.9 salience network lights; 130.7 pan to the amygdala
// 131.8  alarm; 132.7 THREAT! flag; 134.7 he runs to the ESCAPE lever and yanks it; EYE-OUT through the right eye
// 137.1  Hero swivels to TikTok, RELIEF meter fills; 144.6 TEMPORARY, drains; 147.0 GUILT / 147.8 STRESS weights drop
// 149.2  the task tower grows ("LOOMS LARGER"); 152.0 the vicious cycle loop spins; 155.9 HEAD-DIVE
// 156.0  HQ screen: GOOD NEWS → empty WILLPOWER battery → BETTER SYSTEM blueprint; 162.6 mini-Hero walks in,
// 163.5  handshake with the Brain, gears mesh; ends on HANDOFF.s4s5.
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { ChapterTag, Stage } from "../ExtremeWealth/lib/draw";
import { Battery, Weight } from "../ExtremeWealth/lib/props2";
import { Gears } from "../ExtremeWealth/lib/props4";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, GOLD, GREEN, PURPLE, RED, SceneProps, TITLE_FONT, WHITE, ramp, shakeAt, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { RedX, TaskTower } from "../TrickBrain/part1/props";
import { AMYG, Amygdala, BigBrain } from "../TrickBrain/part2/props";
import { BlueprintSheet } from "../TrickBrain/part4/props";
import { CamRef, Lbl, Loop, Meter, NegotiationTable, TokPhone, ek, lerp, showAt } from "./props-b/kit";
import { HANDOFF, SEQS } from "./seqs";
import { APT_W, Apartment, OFFICE } from "./sets/Apartment";
import { DefaultEyeView, HQ, HQ_EYES, HQ_W, HQ_X } from "./sets/HQ";
import { EyeOut, HeadDive } from "./transitions";
import { at } from "./words";
import { SafeShot as SafeShotLocal, circleOnScreen, headOf, walk } from "./view";

const S = SEQS[3];
const H34 = HANDOFF.s3s4;
const H45 = HANDOFF.s4s5;
// The S4 -> S5 join (both sides built here). HANDOFF.s4s5's [1.3, 760, 600] crops the neon title at the top edge and
// packs the Brain and the mini-Hero into each other, so this join uses a wider framing (the neon fully inside) and a
// little more room between the two. S5 imports S45 and starts on exactly this frame.
export const S45 = {
  cam: [1.15, 800, 520] as const,
  brain: { x: 930, scale: 0.95 },
  miniHero: { x: 1235, scale: 1.05 },
} as const;

// ---------- beat times ----------
const tTag = S.from + 0.3;
const tFlip = at("made simple", 116);
const tBored = at("boredom", 119);
const tAnx = at("anxiety", 119);
const tDread = at("dread", 119);
const tSal = at("salience network", 119);
const tAmyg = at("amygdala", 128);
const tFlags = at("flags it", 128);
const tThreat = at("threat to be", 128);
const tReg = at("registering", 134);
const tShove = at("shoving you", 134);
const tRelief = at("relief", 138);
const tFade = at("sweet sweet relief", 140);
const tTemp = at("temporary", 140);
const tGuilt = at("guilt and more", 140);
const tStress = at("stress which", 140);
const tLoom = at("loom even larger", 140);
const tLarger = at("larger next", 140);
const tCycle = at("a truly vicious", 150);
const tGood = at("the good news", 155);
const tWill = at("more willpower", 155) + 0.3;
const tExh = at("exhausting", 155);
const tSystem = at("better system", 155);
const tWork = at("were going to work", 162);
const tWith = at("with your brains", 162);
const tProg = at("programming", 162);
const tHacks = at("hacks", 165);

// transitions
const EYE_T = 136.75;
const EYE_D = 1.2;
const DIVE_T = at("the good news", 155) - 0.05;
const DIVE_D = 1.4;

// ---------- cameras ----------
const KA: CamKey[] = [
  [S.from, ...H34.cam],
  [S.from + 0.35, ...H34.cam],
  [tFlip + 1.3, 1.45, 1300, 590],
  [tBored - 0.8, 1.38, 1220, 590],
  [tBored + 0.2, 1.35, 1150, 590],
  [tAmyg - 0.4, 1.33, 1120, 600],
  [tAmyg + 0.8, 1.35, 1760, 590],
  [tReg - 0.9, 1.4, 1850, 600],
  [tReg + 0.2, 1.42, 1930, 600],
  [EYE_T - 0.85, 1.42, 1930, 600],
  [EYE_T - 0.05, 1.45, 1560, 410],
];
const KB: CamKey[] = [
  [EYE_T, 1.35, 3300, 560],
  [tRelief - 0.4, 1.4, 3200, 570],
  [tFade + 1, 1.4, 3180, 570],
  [tGuilt - 0.4, 1.25, 3150, 560],
  [tLoom - 0.2, 1.25, 3330, 560],
  [tCycle - 0.3, 1.0, 3360, 540],
  [DIVE_T - 1.2, 1.0, 3360, 540],
  [DIVE_T - 0.2, 1.3, 3260, 590],
];
const KC: CamKey[] = [
  [DIVE_T, 1.38, 1300, 610],
  [tSystem - 0.3, 1.46, 1300, 590],
  [tWork + 0.2, 1.42, 1240, 600],
  [tProg, 1.3, 900, 600],
  [H45.at - 0.6, ...S45.cam],
  [H45.at, ...S45.cam],
];
const camA: CamRef = { keys: KA, worldW: HQ_W };
const camB: CamRef = { keys: KB, worldW: APT_W };
const camC: CamRef = { keys: KC, worldW: HQ_W };

const HQ_PLAN = H34.hq;

// ---------- the S4 -> S5 handshake (also the first frames of S5) ----------
export const HANDSHAKE_AT = at("with your brains", 162) + 0.25;
export const Handshake: React.FC<{ readonly now: number; readonly gears: number }> = ({ now, gears }) => {
  const shake = now > HANDSHAKE_AT ? Math.sin((now - HANDSHAKE_AT) * 14) * 7 * ramp(now, HANDSHAKE_AT, HANDSHAKE_AT + 0.3) * (1 - ramp(now, HANDSHAKE_AT + 1.6, HANDSHAKE_AT + 2.2)) : 0;
  const reach = ramp(now, HANDSHAKE_AT - 0.5, HANDSHAKE_AT);
  return (
    <g>
      {gears > 0.01 && (
        <g opacity={Math.min(1, gears)}>
          <Gears x={1085} y={520} now={now} s={0.36 * Math.min(1, gears)} speed={1.4} color="#ffd43b" />
        </g>
      )}
      <Brain x={S45.brain.x} y={FLOOR_Y} scale={S45.brain.scale} mood="happy" rightArm={lerp(35, 80, reach) + shake} leftArm={35} lookX={0.6} />
      <Hero x={S45.miniHero.x} y={FLOOR_Y} scale={S45.miniHero.scale} facing={-1} expression="happy" leftArm={lerp(10, 58, reach) - shake} rightArm={12} />
    </g>
  );
};

// ---------- screen contents (1920x1080 coords) ----------
const OsScreen: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Brain x={960} y={720} scale={1.1} mood="happy" />
    <text x={960} y={900} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#7ff5e6" stroke="none" opacity={0.9 + 0.1 * Math.sin(now * 3)}>
      BRAIN OS
    </text>
  </g>
);

const ScienceScreen: React.FC<{ readonly now: number }> = ({ now }) => {
  const lit = ramp(now, tSal, tSal + 0.8);
  const alarm = ramp(now, tFlags, tFlags + 0.3);
  const amy = showAt(now, tAmyg);
  const sal = showAt(now, tSal + 0.3);
  const ax = 960 + AMYG[0] * 3.1;
  const ay = 600 + AMYG[1] * 3.1;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={alarm > 0 ? "#3a1030" : "#1c2350"} stroke="none" />
      <text x={960} y={135} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={104} fill="#7ff5e6" stroke="none">
        YOUR BRAIN
      </text>
      <BigBrain x={960} y={600} s={3.1} lit={lit} alarm={alarm} now={now} />
      {sal > 0.01 && (
        <g transform={`translate(520 970) scale(${sal})`}>
          <rect x={-420} y={-75} width={840} height={140} rx={30} fill={GOLD} strokeWidth={10} />
          <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill="#1b1b1b" stroke="none">
            SALIENCE NETWORK
          </text>
        </g>
      )}
      {amy > 0.01 && (
        <g>
          <circle cx={ax} cy={ay} r={95 + 10 * Math.sin(now * 8)} fill="none" stroke={RED} strokeWidth={12} opacity={amy} />
          <g transform={`translate(1500 970) scale(${amy})`}>
            <rect x={-320} y={-75} width={640} height={140} rx={30} fill={RED} strokeWidth={10} />
            <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill={WHITE} stroke="none">
              AMYGDALA
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

const flipWrap = (now: number, t: number, a: React.ReactNode, b: React.ReactNode, dur = 0.5) => {
  const k = ramp(now, t - dur / 2, t + dur / 2);
  const sy = Math.max(0.02, Math.abs(Math.cos(k * Math.PI)));
  return <g transform={`translate(960 540) scale(1 ${sy}) translate(-960 -540)`}>{k < 0.5 ? a : b}</g>;
};

export const ScreenC: React.FC<{ readonly now: number }> = ({ now }) => {
  const good = (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#14804f" stroke="none" />
      <text x={960} y={600} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={230} fill={WHITE} stroke="#1b1b1b" strokeWidth={14} paintOrder="stroke" transform={`rotate(${Math.sin(now * 3) * 2} 960 540)`}>
        GOOD NEWS!
      </text>
    </g>
  );
  const bat = showAt(now, tWill);
  const blink = Math.floor(now * 4) % 2 === 0;
  const battery = (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a2f5a" stroke="none" />
      <g transform={`translate(960 470) scale(${2.4 * bat}) translate(${shakeAt(now, tExh, 6, 0.8)} 0)`}>
        <Battery x={0} y={0} level={blink ? 0.06 : 0.02} />
      </g>
      <text x={960} y={900} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={130} fill={GOLD} stroke="none" opacity={ramp(now, tWill, tWill + 0.3)}>
        WILLPOWER
      </text>
      {now > tWill + 0.6 && <RedX x={960} y={470} r={330} progress={ramp(now, tWill + 0.6, tWill + 1.0)} />}
    </g>
  );
  const blue = (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#1f5fb8" stroke="none" />
      <BlueprintSheet x={960} y={560} s={2.3} draw={ramp(now, tSystem, tSystem + 1.4)} title="BETTER SYSTEM" />
      <g opacity={ramp(now, tSystem + 1.2, tSystem + 1.6)}>
        <Gears x={1560} y={300} now={now} s={0.9} color="#ffd43b" />
      </g>
    </g>
  );
  return flipWrap(now, tSystem, flipWrap(now, tWill, good, battery, 0.4), blue, 0.5);
};

// ---------- small pieces ----------
const EMO = [
  { text: "BOREDOM", t: tBored, x: 700, y: 400, c: "#5c7cfa" },
  { text: "ANXIETY", t: tAnx, x: 740, y: 505, c: "#ff922b" },
  { text: "DREAD", t: tDread, x: 690, y: 610, c: "#9c36b5" },
] as const;

const EmotionCards: React.FC<{ readonly now: number }> = ({ now }) => {
  const red = 0;
  return (
    <g>
      {EMO.map((e, i) => {
        const k = ek(now, e.t, e.t + 0.8);
        if (now < e.t) {
          return null;
        }
        const suck = ek(now, tSal + 0.2 + i * 0.15, tSal + 1.1 + i * 0.15);
        if (suck >= 1) {
          return null;
        }
        const x = lerp(lerp(e.x - 520, e.x, k) + Math.sin(now * 1.6 + i) * 10, 1300, suck);
        const y = lerp(e.y + Math.sin(now * 2 + i * 2) * 8, 600, suck);
        const w = e.text.length * 34 + 110;
        return (
          <g key={e.text} transform={`translate(${x} ${y}) rotate(${Math.sin(now + i) * 3 + suck * 200}) scale(${1 - suck})`}>
            <rect x={-w / 2 + 6} y={-38} width={w} height={84} rx={22} fill="#1b1b1b" stroke="none" opacity={0.85} />
            <rect x={-w / 2} y={-44} width={w} height={84} rx={22} fill={red > 0.5 ? RED : e.c} strokeWidth={6} />
            <circle cx={-w / 2 + 44} cy={-2} r={24} fill={WHITE} strokeWidth={4} />
            <path d={`M ${-w / 2 + 34} 10 Q ${-w / 2 + 44} 2 ${-w / 2 + 54} 10`} strokeWidth={4} />
            <circle cx={-w / 2 + 36} cy={-8} r={3.5} fill="#1b1b1b" stroke="none" />
            <circle cx={-w / 2 + 52} cy={-8} r={3.5} fill="#1b1b1b" stroke="none" />
            <text x={24} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={WHITE} stroke="#1b1b1b" strokeWidth={6} paintOrder="stroke">
              {e.text}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ---------- scenes ----------
const amyRun = (now: number) => walk(now, tReg, tReg + 0.55, HQ_X.amygdala, HQ_X.escapeLever - 70);

const hqA = (now: number, eyeView?: React.ReactNode) => {
  const alarm = ramp(now, tFlags, tFlags + 0.3);
  const lever = ramp(now, tReg + 0.55, tReg + 0.8);
  const am = amyRun(now);
  const pulling = now > tReg + 0.45;
  const brainWalk = walk(now, S.from + 0.4, S.from + 1.6, H34.brain.x, 860);
  const screen = flipWrap(now, tFlip, <OsScreen now={now} />, <ScienceScreen now={now} />, 0.5);
  return (
    <HQ now={now} {...HQ_PLAN} screen={screen} alarm={alarm} amygdala={false} escapeLever={lever} eyeView={eyeView} eyeBlur={4}>
      <NegotiationTable x={H34.table.x} top={H34.table.top} w={H34.table.w} now={now} sink={ek(now, S.from + 0.4, S.from + 1.3)} />
      <Brain
        x={brainWalk.x}
        y={FLOOR_Y}
        scale={H34.brain.scale}
        mood={alarm > 0.3 ? "scared" : now > tFlip ? "neutral" : "worried"}
        walkPhase={brainWalk.walkPhase}
        lookX={now > S.from + 1.6 ? 0.8 : 0}
        leftArm={alarm > 0.3 ? 150 : 35}
        rightArm={alarm > 0.3 ? 150 : 35}
      />
      <EmotionCards now={now} />
      <Amygdala
        x={am.x}
        y={FLOOR_Y}
        s={0.95}
        now={now}
        siren={alarm > 0.05}
        walkPhase={am.walkPhase}
        flag={pulling ? 0 : showAt(now, tThreat)}
        rightArm={pulling ? 120 + 40 * lever : alarm > 0.05 ? 160 : 30}
        leftArm={pulling ? 110 : alarm > 0.05 ? 160 : 25}
        lookX={alarm > 0.05 ? 1 : 0}
      />
      <Lbl now={now} cam={camA} x={1700} y={470} text="THREAT!" at={tThreat} until={EYE_T - 0.9} bg={RED} color={WHITE} size={64} />
      <Lbl now={now} cam={camA} x={2200} y={380} text="ESCAPE!" at={tReg + 0.6} until={EYE_T - 0.35} bg={GOLD} size={56} rot={4} />
    </HQ>
  );
};
const sceneA = (now: number) => {
  const eye =
    now < 133
      ? undefined
      : now < 135
        ? (
            <g>
              <DefaultEyeView />
              <g opacity={(now - 133) / 2}>{officeB(now, true)}</g>
            </g>
          )
        : officeB(now, true);
  return (
    <SafeShotHQ now={now} keys={KA}>
      {hqA(now, eye)}
    </SafeShotHQ>
  );
};

// Office (OUTSIDE)
const HERO_X = OFFICE.heroX;
const office = (now: number) => {
  const swivel = now > tShove && now < tLoom - 0.3;
  const phone = now > tShove + 0.15 && now < tGuilt - 0.4;
  const relief = ramp(now, tRelief, tRelief + 0.9) * (1 - ramp(now, tFade + 1, tTemp + 0.6) * 0.92);
  const meterS = showAt(now, tRelief - 0.6, tGuilt - 0.5);
  const exp =
    now < tShove
      ? "worried"
      : now < tRelief
        ? "happy"
        : now < tFade + 1
          ? "blissful"
          : now < tTemp
            ? "neutral"
            : now < tGuilt
              ? "worried"
              : now < tLoom
                ? "shock"
                : now < tCycle
                  ? "shock"
                  : "worried";
  const drop = (t: number) => {
    const k = Math.min(1, Math.max(0, (now - t) / 0.35));
    return lerp(-260, FLOOR_Y, k * k);
  };
  const sheets = lerp(4, 16, ek(now, tLoom - 0.1, tLarger + 0.4));
  const loopS = showAt(now, tCycle - 0.1, DIVE_T - 0.6);
  return (
    <Apartment now={now} clock={11.25}>
      <TaskTower x={3900} y={OFFICE.deskTop} sheets={sheets} sway={Math.sin(now * 2) * ek(now, tLoom, tLarger)} />
      <Meter x={2830} y={800} level={relief} label="RELIEF" color={GREEN} s={0.8 * meterS} now={now} />
      {now > tGuilt && (
        <g transform={`translate(0 ${shakeAt(now, tGuilt + 0.35, 8, 0.4)})`}>
          <Weight x={2930} y={drop(tGuilt)} s={0.85} label="GUILT" />
        </g>
      )}
      {now > tStress && (
        <g transform={`translate(0 ${shakeAt(now, tStress + 0.35, 8, 0.4)})`}>
          <Weight x={2730} y={drop(tStress)} s={0.85} label="STRESS" />
        </g>
      )}
      <Hero
        x={HERO_X}
        y={FLOOR_Y}
        scale={1.6}
        sitting
        facing={swivel ? -1 : 1}
        expression={exp}
        rightArm={phone ? 100 : 25}
        leftArm={now > tGuilt && now < tLoom ? 40 : 20}
        rightItem={phone ? <TokPhone now={now} s={1.1} glow={relief} /> : undefined}
      />
      <Lbl now={now} cam={camB} x={2830} y={430} text="TEMPORARY" at={tTemp} until={tGuilt - 0.5} bg={RED} color={WHITE} size={50} />
      <Lbl now={now} cam={camB} x={3560} y={250} text="LOOMS LARGER" at={tLarger} until={tCycle - 0.2} bg={GOLD} size={52} />
      <Loop x={2900} y={330} r={150} labels={["TASK", "BAD FEELING", "ESCAPE", "GUILT"]} colors={["#1f63c6", RED, "#ff922b", PURPLE]} drawn={ramp(now, tCycle, tCycle + 2.4)} now={now} s={loopS} />
    </Apartment>
  );
};
// `forEye`: drawn into the HQ eye windows (before the EYE-OUT) with the office camera at EYE_T
const officeB = (now: number, forEye = false) => (
  <SafeShotApt now={forEye ? Math.max(now, EYE_T) : now} keys={KB}>
    {office(forEye ? Math.max(now, EYE_T) : now)}
  </SafeShotApt>
);

const hqC = (now: number) => {
  const brainWalk = walk(now, tWork - 0.2, HANDSHAKE_AT - 0.6, 860, S45.brain.x);
  const heroWalk = walk(now, tWork - 0.3, HANDSHAKE_AT - 0.5, 1720, S45.miniHero.x);
  const gears = ramp(now, tProg - 0.1, tProg + 0.5);
  const before = now < HANDSHAKE_AT - 0.5;
  return (
    <HQ now={now} {...HQ_PLAN} screen={<ScreenC now={now} />}>
      {before ? (
        <g>
          <Brain x={brainWalk.x} y={FLOOR_Y} scale={S45.brain.scale} mood={now < tWill ? "happy" : now < tSystem ? "worried" : "happy"} walkPhase={brainWalk.walkPhase} lookX={0.8} />
          {now > tWork - 0.3 && <Hero x={heroWalk.x} y={FLOOR_Y} scale={S45.miniHero.scale} facing={-1} expression="happy" walkPhase={heroWalk.walkPhase} />}
        </g>
      ) : (
        <Handshake now={now} gears={gears} />
      )}
      <Lbl now={now} cam={camC} x={1085} y={410} text="TEAM UP!" at={tWith} until={tHacks - 0.2} bg={GREEN} color={WHITE} size={56} />
    </HQ>
  );
};

const SafeShotHQ: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly children: React.ReactNode }> = ({ now, keys, children }) => (
  <SafeShotLocal now={now} keys={keys} worldW={HQ_W}>
    {children}
  </SafeShotLocal>
);
const SafeShotApt: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly children: React.ReactNode }> = ({ now, keys, children }) => (
  <SafeShotLocal now={now} keys={keys} worldW={APT_W}>
    {children}
  </SafeShotLocal>
);

export const S4: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  let body: React.ReactNode;
  if (now < EYE_T) {
    body = sceneA(now);
  } else if (now < EYE_T + EYE_D) {
    body = <EyeOut now={now} start={EYE_T} dur={EYE_D} eye={circleOnScreen(KA, now, HQ_EYES.right, HQ_W)} inside={sceneA(now)} outside={officeB(now)} />;
  } else if (now < DIVE_T) {
    body = officeB(now);
  } else if (now < DIVE_T + DIVE_D) {
    const head = circleOnScreen(KB, now, headOf({ x: HERO_X, y: FLOOR_Y, scale: 1.6, sitting: true }), APT_W);
    body = (
      <HeadDive
        now={now}
        start={DIVE_T}
        dur={DIVE_D}
        head={head}
        outside={officeB(now)}
        inside={
          <SafeShotHQ now={now} keys={KC}>
            {hqC(now)}
          </SafeShotHQ>
        }
      />
    );
  } else {
    body = (
      <SafeShotHQ now={now} keys={KC}>
        {hqC(now)}
      </SafeShotHQ>
    );
  }
  return (
    <Stage>
      {body}
      <ChapterTag now={now} at={tTag} label="THE SCIENCE" color={PURPLE} hold={3.2} />
    </Stage>
  );
};

export const S4_SFX: SfxCue[] = [
  { at: S.from + 0.45, name: "swipe" },
  { at: tFlip - 0.2, name: "click" },
  { at: tFlip + 0.35, name: "ding" },
  { at: 120.3, name: "whoosh-soft" },
  { at: tBored + 0.1, name: "pop" },
  { at: tAnx + 0.1, name: "pop" },
  { at: tDread + 0.1, name: "pop" },
  { at: tSal, name: "neuron-zap" },
  { at: tSal + 0.35, name: "pop-small" },
  { at: tAmyg - 0.2, name: "whoosh" },
  { at: tAmyg + 0.2, name: "pop-small" },
  { at: tFlags, name: "siren-synth", len: 2.6 },
  { at: tThreat + 0.05, name: "slam" },
  { at: tReg, name: "whoosh-soft" },
  { at: tReg + 0.6, name: "clank" },
  { at: EYE_T, name: "whoosh-soft" },
  { at: tShove + 0.1, name: "swipe" },
  { at: tShove + 0.6, name: "notification" },
  { at: tRelief, name: "heavenly-shimmer" },
  { at: tFade + 1.2, name: "power-down" },
  { at: tTemp + 0.05, name: "pop" },
  { at: tGuilt + 0.33, name: "thud-synth" },
  { at: tStress + 0.33, name: "thud-synth" },
  { at: tLoom, name: "rumble-synth", len: 1.6 },
  { at: tLarger, name: "pop" },
  { at: tCycle - 0.3, name: "whoosh-soft" },
  { at: tCycle + 0.3, name: "pop-small" },
  { at: tCycle + 0.9, name: "pop-small" },
  { at: tCycle + 1.5, name: "pop-small" },
  { at: tCycle + 2.1, name: "pop-small" },
  { at: DIVE_T, name: "whoosh" },
  { at: DIVE_T + 0.3, name: "neuron-zap" },
  { at: tGood + 0.6, name: "ding" },
  { at: tWill + 0.05, name: "power-down" },
  { at: tWill + 0.6, name: "slam" },
  { at: tSystem - 0.2, name: "swipe" },
  { at: tSystem + 0.3, name: "marker", len: 1.2 },
  { at: tWork - 0.2, name: "footsteps", len: 1.2 },
  { at: tWith + 0.05, name: "pop" },
  { at: HANDSHAKE_AT, name: "click" },
  { at: tProg, name: "clank" },
  { at: tHacks - 0.2, name: "sparkle-synth" },
];

