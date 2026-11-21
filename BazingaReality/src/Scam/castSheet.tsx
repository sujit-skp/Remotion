// Story 11 look sheet (the approval stop). From BazingaReality/:
//   npx remotion bundle src/Scam/castSheet.tsx --out-dir=<tmp>
//   npx remotion still <tmp> SC-Cast "<story>/media/images/preview/cast-sheet.png" --frame=15
//   SC-Sets: one set per 15 frames, stills at frames 7, 22, 37, … (9 sets)
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Host, Toon } from "../core";
import { PinkBrain } from "./lib/PinkBrain";
import { Caller, Cowles, Dealer, Employee, Ethan, Friend, Guard, Hanes, INK, Lustig, NameTag, Neighbour, Poisson, Teller, Worker } from "./lib/cast";
import { BankBranch, Compound, DuskStreet, Flat, HeadRoom, HKOffice, HostOffice, Paris1925, SmallTown } from "./lib/sets";

const Card: React.FC<{ x: number; y: number; name: string; role: string; color: string; w?: number; children: React.ReactNode }> = ({ x, y, name, role, color, w = 300, children }) => (
  <g>
    <rect x={x - w / 2} y={y - 400} width={w} height={460} rx={26} fill={color} stroke={INK} strokeWidth={2.2} />
    {children}
    <text x={x} y={y + 2} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={INK} stroke="none">
      {name}
    </text>
    <text x={x} y={y + 36} textAnchor="middle" fontFamily={HAND_FONT} fontSize={22} fill={INK} stroke="none">
      {role}
    </text>
  </g>
);
const BG = "linear-gradient(135deg, #e3f1ff 0%, #fff7dc 50%, #f6e0ec 100%)";
const Svg: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = BG }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);

export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1010;
  const S = 0.74;
  const f = (r: number) => r - 66;
  return (
    <Svg>
      <Card x={165} y={r1} name="ETHAN" role="you · new look" color="#dcefff">
        <Ethan x={165} y={f(r1)} scale={S} expression="happy" leftArm={20} rightArm={40} />
      </Card>
      <Card x={480} y={r1} name="PINK BRAIN" role="your ref style" color="#ffd6ea">
        <PinkBrain x={480} y={f(r1) - 10} scale={0.85} mood="happy" rightArm={150} />
      </Card>
      <Card x={795} y={r1} name="TRUMP" role="your host" color="#fff1c9">
        <Host x={795} y={f(r1)} scale={0.54} pose="rest" mood="happy" />
      </Card>
      <Card x={1110} y={r1} w={300} name="LUSTIG + POISSON" role="Paris, 1925" color="#f3e3c4">
        <Lustig x={1055} y={f(r1)} scale={0.6} expression="smug" leftArm={14} rightArm={40} />
        <Poisson x={1170} y={f(r1)} scale={0.6} expression="worried" facing={-1} />
      </Card>
      <Card x={1425} y={r1} name="CHARLOTTE COWLES" role="money columnist" color="#fde2d6">
        <Cowles x={1425} y={f(r1)} scale={S} expression="worried" leftArm={14} rightArm={60} />
      </Card>
      <Card x={1745} y={r1} w={300} name="SHAN HANES" role="bank CEO, Kansas" color="#dde4f0">
        <Hanes x={1690} y={f(r1)} scale={0.6} expression="neutral" />
        <Neighbour x={1805} y={f(r1)} scale={0.6} expression="neutral" facing={-1} />
      </Card>

      <Card x={165} y={r2} name="THE CALLERS" role="headsets, no masks" color="#e3e6ec">
        <Caller x={110} y={f(r2)} scale={0.55} n={0} expression="smug" />
        <Caller x={220} y={f(r2)} scale={0.55} n={1} expression="happy" facing={-1} />
      </Card>
      <Card x={480} y={r2} name="THE TELLER" role="bank branch" color="#eadff3">
        <Teller x={480} y={f(r2)} scale={S} expression="happy" leftArm={30} rightArm={30} />
      </Card>
      <Card x={795} y={r2} name="THE EMPLOYEE" role="Arup, Hong Kong" color="#e6e1f5">
        <Employee x={795} y={f(r2)} scale={S} expression="worried" leftArm={14} rightArm={30} />
      </Card>
      <Card x={1110} y={r2} w={300} name="COMPOUND" role="workers + a guard" color="#dfe5ec">
        <Worker x={1050} y={f(r2)} scale={0.55} n={0} expression="sad" />
        <Guard x={1170} y={f(r2)} scale={0.55} expression="neutral" />
      </Card>
      <Card x={1425} y={r2} name="DEALERS" role="scrap metal, 1925" color="#f1e6d2">
        <Dealer x={1370} y={f(r2)} scale={0.55} n={0} expression="neutral" />
        <Dealer x={1480} y={f(r2)} scale={0.55} n={1} expression="happy" facing={-1} />
      </Card>
      <Card x={1745} y={r2} w={300} name="THE FRIEND" role="second pair of eyes" color="#d7efe9">
        <Friend x={1745} y={f(r2)} scale={S} expression="neutral" leftArm={40} rightArm={14} />
      </Card>
    </Svg>
  );
};

/** Ethan close-up (rule: fingers + thumb, neck visible) + Pink Brain beside him. */
export const CloseSheet: React.FC = () => (
  <Svg>
    <Ethan x={600} y={1040} scale={2.3} expression="worried" leftArm={30} rightArm={56} sweat={2} />
    <PinkBrain x={1420} y={920} scale={1.6} mood="worried" leftArm={30} rightArm={60} />
    <text x={960} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={INK} stroke="none">
      close-up: hands (4 fingers + thumb) · neck · Pink Brain at size
    </text>
  </Svg>
);

/** Beard check: Poisson large + the chin beard on every head shape (it must follow the jaw). */
export const BeardSheet: React.FC = () => (
  <Svg>
    <Poisson x={420} y={1500} scale={4} expression="worried" />
    {(["round", "oval", "wide", "square"] as const).map((h, i) => (
      <g key={h}>
        <Toon x={1000 + i * 240} y={1460} scale={3} body="shirt" color="#7a6a58" trousers="#4e4438" hair="short" hairColor="#6b5a4a" headShape={h} beard expression="neutral" />
        <text x={1000 + i * 240} y={1040} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
          {h}
        </text>
      </g>
    ))}
  </Svg>
);

const SETS: readonly { name: string; el: React.ReactNode }[] = [
  {
    name: "1 · Trump's office + the PLAYBOOK",
    el: (
      <HostOffice>
        <Host x={1120} y={860} scale={0.7} pose="rest" mood="happy" />
        <Ethan x={200} y={860} scale={1.25} expression="happy" leftArm={14} rightArm={30} />
      </HostOffice>
    ),
  },
  {
    name: "2 · Ethan's flat: sofa + bills",
    el: (
      <Flat>
        <Ethan x={1180} y={860} scale={1.25} sitting expression="worried" leftArm={8} rightArm={68} />
        <Host x={900} y={860} scale={0.66} pose="rest" mood="happy" />
      </Flat>
    ),
  },
  {
    name: "3 · Inside the head: the levers",
    el: (
      <HeadRoom down={[1]} red={0.6}>
        <PinkBrain x={260} y={880} scale={0.95} mood="panic" rightArm={140} leftArm={40} />
        <Host x={1700} y={880} scale={0.64} pose="rest" mood="worried" />
      </HeadRoom>
    ),
  },
  {
    name: "4 · Paris, 1925: the hotel room",
    el: (
      <Paris1925>
        <Lustig x={460} y={860} scale={1.15} expression="smug" leftArm={14} rightArm={70} />
        <Poisson x={1030} y={860} scale={1.15} expression="worried" facing={-1} />
        <NameTag x={460} y={930} name="VICTOR LUSTIG" sub="con man" />
        <NameTag x={1030} y={930} name="ANDRÉ POISSON" sub="scrap dealer" />
        <Host x={1750} y={860} scale={0.64} pose="rest" mood="happy" />
      </Paris1925>
    ),
  },
  {
    name: "5 · The bank branch",
    el: (
      <BankBranch back={<Teller x={1320} y={860} scale={1.2} expression="worried" facing={-1} leftArm={30} rightArm={30} />}>
        <Ethan x={560} y={860} scale={1.25} expression="worried" leftArm={14} rightArm={40} />
        <Host x={200} y={860} scale={0.64} pose="rest" mood="happy" />
      </BankBranch>
    ),
  },
  {
    name: "6 · The street at dusk: the hand-over",
    el: (
      <DuskStreet>
        <Cowles x={1000} y={940} scale={1.2} expression="worried" leftArm={14} rightArm={70} />
        <g transform="translate(1150 640)">
          <rect x={0} y={0} width={110} height={64} rx={6} fill="#f2ede4" stroke={INK} strokeWidth={2.4} />
          <rect x={-6} y={-12} width={122} height={18} rx={4} fill="#e2d9c8" stroke={INK} strokeWidth={2.4} />
        </g>
        <NameTag x={1000} y={1010} name="CHARLOTTE COWLES" sub="31 October 2023" />
        <Host x={700} y={940} scale={0.6} pose="rest" mood="worried" />
      </DuskStreet>
    ),
  },
  {
    name: "7 · Elkhart, Kansas: the bank",
    el: (
      <SmallTown>
        <Hanes x={1180} y={880} scale={1.2} expression="worried" leftArm={14} rightArm={50} />
        <NameTag x={1180} y={950} name="SHAN HANES" sub="CEO, Heartland Tri-State Bank" />
        <Host x={220} y={880} scale={0.64} pose="rest" mood="happy" />
      </SmallTown>
    ),
  },
  {
    name: "8 · The compound",
    el: (
      <Compound>
        <Worker x={222} y={880} scale={1.0} n={0} expression="sad" sitting />
        <Worker x={692} y={880} scale={1.0} n={1} expression="worried" sitting />
        <Guard x={1700} y={880} scale={1.1} expression="neutral" />
        <Host x={1260} y={880} scale={0.62} pose="rest" mood="worried" />
      </Compound>
    ),
  },
  {
    name: "9 · Hong Kong office: the video call",
    el: (
      <HKOffice glitch={0.6}>
        <Employee x={460} y={860} scale={1.2} expression="shock" leftArm={30} rightArm={40} />
        <Host x={1620} y={860} scale={0.64} pose="rest" mood="worried" />
      </HKOffice>
    ),
  },
];

export const SetSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const s = SETS[Math.min(SETS.length - 1, Math.floor(frame / 15))];
  return (
    <AbsoluteFill style={{ background: "#ffffff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {s.el}
        </g>
        <rect x={20} y={20} width={s.name.length * 17 + 40} height={56} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={2.2} opacity={0.92} />
        <text x={40} y={58} fontFamily={TITLE_FONT} fontSize={30} fill={INK} stroke="none">
          {s.name}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="SC-Cast" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="SC-Beard" component={BeardSheet} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="SC-Close" component={CloseSheet} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="SC-Sets" component={SetSheet} width={1920} height={1080} fps={30} durationInFrames={SETS.length * 15} />
  </>
);
registerRoot(Root);
