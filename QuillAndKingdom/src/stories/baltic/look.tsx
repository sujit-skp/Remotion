// 16 Baltic Fleet — look sheets for the user's OK (root rule: every character + every set as stills before any scene
// is built). BF-Cast (Russia), BF-CastB (Japan + the world), BF-CastClose, BF-Ships, BF-SetsA (sea), BF-SetsB (rooms + land).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import { CAST } from "./cast";
import { BattleSmoke, CoalHeap, Destroyer, Flag, Flare, Fog, HullSection, INK, Merchant, SeaFront, SeaSky, Searchlight, Splash, Trawler, Warship } from "./ships";
import { Bridge, Cabin, CabinDesk, Deck, HarbourHills, HullStreet, Island, PeaceRoom, PeaceTable, RadioBench, RadioRoom, Rail, Snow, WinterPalace } from "./sets";

const BG = `radial-gradient(ellipse at 50% 40%, #fbf1d8 0%, ${P.parch} 60%, ${P.parchDeep} 120%)`;
const SEC = 1.3;

const Label: React.FC<{ x: number; y: number; name: string; role: string; fs?: number }> = ({ x, y, name, role, fs = 22 }) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={fs} fill={P.ink}>
      {name}
    </text>
    <text x={x} y={y + fs + 2} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={fs - 3} fill="#5a4630">
      {role}
    </text>
  </g>
);
const Title: React.FC<{ t: string }> = ({ t }) => (
  <text x={960} y={56} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={P.ink}>
    {t}
  </text>
);
const fig = (k: string, x: number, y: number, sc: number, extra: Partial<React.ComponentProps<typeof Bean>> = {}) => {
  const { name: _n, role: _r, scale: s = 1, ...l } = CAST[k];
  return <Bean x={x} y={y} scale={sc * s} {...l} {...extra} />;
};

// ---------------------------------------------------------------- people
const CastSheet: React.FC<{ title: string; rows: string[][] }> = ({ title, rows }) => (
  <AbsoluteFill style={{ background: BG }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Title t={title} />
      {rows.map((row, r) =>
        row.map((k, i) => {
          const step = 1880 / row.length;
          const x = 20 + step * (i + 0.5);
          const y = r === 0 ? 500 : 985;
          return (
            <g key={k}>
              <ellipse cx={x} cy={y} rx={88} ry={12} fill="#000" opacity={0.12} />
              {fig(k, x - (r ? 18 : 8), y, r ? 0.74 : 0.82)}
              <Label x={x} y={y + 40} name={CAST[k].name} role={CAST[k].role} fs={17.5} />
            </g>
          );
        }),
      )}
    </svg>
  </AbsoluteFill>
);
export const BfCast: React.FC = () => (
  <CastSheet
    title="16 BALTIC FLEET — THE CAST: RUSSIA"
    rows={[
      ["rozh", "politovsky", "folk", "nebogatov", "makarov", "vitgeft", "nicholas"],
      ["ruSailor", "gunner", "priboy", "mutineer", "stoker", "worker", "guard", "wife"],
    ]}
  />
);
export const BfCastB: React.FC = () => (
  <CastSheet
    title="16 BALTIC FLEET — THE CAST: JAPAN AND THE WORLD"
    rows={[
      ["togo", "narukawa", "operator", "kimura", "jpSailor", "jpSoldier", "nogi"],
      ["fisher", "fisher2", "hullWife", "ballin", "kaiser", "roosevelt", "witte", "komura"],
    ]}
  />
);

export const BfCastClose: React.FC = () => {
  const keys = ["rozh", "togo", "politovsky", "nebogatov", "fisher"];
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Title t="16 BALTIC FLEET — THE LEADS, WITH THE HOST FOR SCALE" />
        {keys.map((k, i) => {
          const x = 172 + i * 300;
          return (
            <g key={k}>
              <ellipse cx={x} cy={920} rx={126} ry={16} fill="#000" opacity={0.12} />
              {fig(k, x, 920, 1.18)}
              <Label x={x} y={972} name={CAST[k].name} role={CAST[k].role} fs={19} />
            </g>
          );
        })}
        <Host x={1735} y={920} scale={0.66} mood="smug" />
        <Label x={1750} y={972} name="Your host" role="v4, unchanged" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ships
export const BfShips: React.FC = () => {
  const row = (y: number, items: { x: number; el: React.ReactNode; name: string; role: string }[]) => (
    <g>
      <rect x={20} y={y - 14} width={1880} height={38} fill="#5fb4ef" rx={8} />
      {items.map((it) => <g key={it.name}>{it.el}</g>)}
      <rect x={20} y={y + 2} width={1880} height={22} fill="#2f7fc1" opacity={0.9} rx={6} />
      {items.map((it) => <Label key={it.name} x={it.x} y={y + 44} name={it.name} role={it.role} fs={17} />)}
    </g>
  );
  const w = (x: number, y: number, p: Partial<React.ComponentProps<typeof Warship>>) => <Warship x={x} y={y} s={0.36} sec={SEC} smoke={0.8} {...p} />;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Title t="16 BALTIC FLEET — THE SHIPS (RUSSIA: BLACK HULLS, YELLOW FUNNELS · JAPAN: GREY)" />
        {row(258, [
          { x: 260, el: w(260, 258, { kind: "borodino" }), name: "Knyaz Suvorov", role: "Rozhestvensky's flagship · Borodino class" },
          { x: 740, el: w(740, 258, { kind: "oslyabya" }), name: "Oslyabya", role: "older battleship · three funnels" },
          { x: 1210, el: w(1210, 258, { kind: "aurora" }), name: "Aurora", role: "cruiser · hit by her own side at Dogger Bank" },
          { x: 1680, el: w(1680, 258, { kind: "borodino", damage: 0.7, roll: 4 }), name: "Suvorov at Tsushima", role: "burning from end to end" },
        ])}
        {row(508, [
          { x: 220, el: w(220, 508, { kind: "oldbb" }), name: "Navarin / Sissoi Veliky", role: "old battleships" },
          { x: 620, el: w(620, 508, { kind: "coastal" }), name: "Admiral Ushakov", role: "coastal defence ship" },
          { x: 1010, el: w(1010, 508, { kind: "repair" }), name: "Kamchatka", role: "the repair ship" },
          { x: 1370, el: <Destroyer x={1370} y={508} s={0.55} navy="ru" sec={SEC} />, name: "Russian destroyer", role: "took the wounded admiral off" },
          { x: 1720, el: w(1720, 508, { kind: "oldbb", flag: "white", smoke: 0.3 }), name: "Imperator Nikolai", role: "the surrender · 28 May 1905" },
        ])}
        {row(758, [
          { x: 260, el: w(260, 758, { kind: "mikasa", navy: "jp", fire: 0.8 }), name: "Mikasa", role: "Togo's flagship · firing" },
          { x: 760, el: w(760, 758, { kind: "jcruiser", navy: "jp" }), name: "Japanese armoured cruiser", role: "Kamimura's squadron" },
          { x: 1220, el: <Destroyer x={1220} y={758} s={0.55} sec={SEC} />, name: "Japanese destroyer", role: "the Port Arthur raid" },
          { x: 1640, el: <Destroyer x={1640} y={758} s={0.6} tb sec={SEC} />, name: "Torpedo boat", role: "the night attacks" },
        ])}
        {row(1008, [
          { x: 230, el: <Trawler x={230} y={1008} s={0.46} sec={SEC} />, name: "Hull trawler", role: "Gamecock fleet · such as the Crane" },
          { x: 700, el: <Merchant x={700} y={1008} s={0.42} sec={SEC} />, name: "German collier", role: "chartered by Hamburg-America" },
          { x: 1190, el: <Merchant x={1190} y={1008} s={0.4} kind="hospital" lights sec={SEC} />, name: "Hospital ship", role: "the lights in the fog" },
          { x: 1670, el: <Merchant x={1670} y={1008} s={0.4} kind="liner" sec={SEC} />, name: "Shinano Maru", role: "armed liner · sends the wireless report" },
        ])}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- sets (mini scenes, 640×360 each; render at --scale=2)
const Cell: React.FC<{ i: number; label: string; children: React.ReactNode }> = ({ i, label, children }) => {
  const w = 640, h = 360;
  const x = (i % 3) * w;
  const y = Math.floor(i / 3) * h;
  return (
    <g>
      <svg x={x} y={y} width={w} height={h} viewBox="0 0 1920 1080">
        {children}
      </svg>
      <rect x={x + 10} y={y + 10} width={label.length * 10.5 + 28} height={30} rx={6} fill={P.cream} stroke={INK} strokeWidth={2.5} />
      <text x={x + 10 + (label.length * 10.5 + 28) / 2} y={y + 31} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={15.5} fill={INK}>
        {label}
      </text>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
};
const Tag: React.FC<{ x: number; y: number; t: string; c?: string; size?: number }> = ({ x, y, t, c = INK, size = 46 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={c}>
    {t}
  </text>
);

export const BfSetsA: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      {/* the hospital ship TRAILS the fleet; Shinano Maru comes up on it from astern */}
      <Cell i={0} label="SQUARE 203 · DAWN FOG · 27 MAY 1905">
        <SeaSky mood="fog" hy={560} />
        {[1000, 1330, 1660].map((x, k) => <Warship key={x} x={x} y={585} s={0.34} kind={k === 1 ? "oslyabya" : "borodino"} night sec={SEC + k} smoke={0.5} />)}
        <Fog k={0.85} sec={SEC} y={430} />
        <Merchant x={390} y={650} s={0.62} kind="hospital" lights sec={SEC} />
        <Fog k={0.4} sec={SEC + 9} y={690} />
        <Merchant x={1180} y={940} s={0.86} kind="liner" sec={SEC} />
        <SeaFront mood="fog" y0={950} sec={SEC} />
      </Cell>
      <Cell i={1} label="PORT ARTHUR · NIGHT RAID · 8 FEB 1904">
        <SeaSky mood="night" hy={600} sec={SEC} />
        <HarbourHills y={600} night />
        {[330, 960, 1590].map((x, k) => <Warship key={x} x={x} y={660} s={0.46} kind={k === 1 ? "borodino" : "oldbb"} night sec={SEC + k} smoke={0} />)}
        <path d="M 760 900 Q 860 790 950 700 M 1500 930 Q 1560 820 1590 700" fill="none" stroke="#dff2ff" strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" />
        <Destroyer x={520} y={920} s={1} night sec={SEC} />
        <Destroyer x={1330} y={950} s={0.8} night sec={SEC + 2} />
        <SeaFront mood="night" y0={960} sec={SEC} />
      </Cell>
      <Cell i={2} label="DEPARTURE · LIBAU · 15 OCT 1904">
        <SeaSky mood="north" hy={560} />
        {([[190, 590, 0.25], [520, 620, 0.36], [960, 670, 0.46], [1580, 750, 0.6]] as const).map(([x, y, s], k) => <Warship key={x} x={x} y={y} s={s} kind={k === 0 ? "oslyabya" : "borodino"} sec={SEC + k} />)}
        <SeaFront mood="north" y0={775} sec={SEC} rows={2} />
        <rect x={-20} y={900} width={1960} height={200} fill="#8f8a84" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <line key={k} x1={k * 270 + 60} y1={904} x2={k * 270 + 40} y2={1080} stroke="#77726c" strokeWidth={5} />)}
        {fig("worker", 330, 1050, 0.82, { holdR: "none", rightArm: 150 })}
        {fig("hullWife", 590, 1055, 0.8, { holdR: "none", rightArm: 142, coat: "#7a3f5a", hatColor: "#e3b54a" })}
        {fig("worker", 850, 1050, 0.8, { holdR: "none", leftArm: 150, coat: "#3f5a4a", hatColor: "#2f4438" })}
      </Cell>
      <Cell i={3} label="DOGGER BANK · 22 OCT 1904 · 00:55">
        <SeaSky mood="night" hy={560} sec={SEC} />
        <Fog k={0.3} sec={SEC} y={470} c="#7a8ab0" />
        <Searchlight x={684} y={584} a={12} len={1700} />
        <Warship x={520} y={780} s={0.72} kind="borodino" night fire={1} elev={2} sec={SEC} smoke={0.6} />
        <Trawler x={1700} y={640} s={0.55} sec={SEC + 1} lit facing={-1} />
        <Splash x={1130} y={850} t={0.8} s={0.7} />
        <Trawler x={1400} y={830} s={1} sec={SEC} hit={0.6} lit facing={-1} />
        <Splash x={1730} y={880} t={0.7} s={0.6} />
        <Flare x={1690} y={420} t={1.2} />
        <SeaFront mood="night" y0={860} sec={SEC} />
      </Cell>
      <Cell i={4} label="COALING AT DAKAR · NOV 1904">
        <SeaSky mood="tropic" hy={520} />
        <Merchant x={1290} y={790} s={1.1} sec={SEC} />
        <Rail y={890} />
        <Deck y={890} />
        <CoalHeap x={1560} y={1050} w={540} />
        {fig("stoker", 260, 1050, 0.92, { walk: 0.9 })}
        {fig("stoker", 620, 1055, 0.92, { walk: 2.4 })}
        {fig("ruSailor", 1150, 1050, 0.92, { lean: 10, rightArm: 58 })}
      </Cell>
      <Cell i={5} label="NOSY BE · HELL-VILLE · JAN–MAR 1905">
        <SeaSky mood="tropic" hy={560} />
        <Island x={1300} y={565} s={1.08} town sec={SEC} />
        <Warship x={400} y={690} s={0.56} kind="borodino" sec={SEC} smoke={0.25} />
        <Warship x={1000} y={770} s={0.56} kind="oslyabya" sec={SEC + 1} smoke={0.25} />
        <Merchant x={1630} y={850} s={0.6} sec={SEC} />
        <SeaFront mood="tropic" y0={865} sec={SEC} />
      </Cell>
      <Cell i={6} label="TSUSHIMA · 27 MAY 1905">
        <SeaSky mood="battle" hy={560} />
        <BattleSmoke k={0.7} sec={SEC} y={380} />
        {[960, 1310, 1660].map((x, k) => <Warship key={x} x={x} y={590} s={0.33} kind={k === 2 ? "mikasa" : "jcruiser"} navy="jp" fire={0.9} sec={SEC + k} smoke={0.7} />)}
        
        <Warship x={500} y={820} s={0.78} kind="borodino" damage={0.7} sec={SEC} fire={0.5} />
        <Splash x={1100} y={875} t={0.8} s={0.72} />
        <Splash x={1500} y={870} t={0.6} s={0.55} />
        <SeaFront mood="battle" y0={880} sec={SEC} />
      </Cell>
      <Cell i={7} label="NIGHT TORPEDO ATTACKS · 27–28 MAY">
        <SeaSky mood="night" hy={560} sec={SEC} />
        <Searchlight x={650} y={606} a={15} len={1700} />
        <Warship x={480} y={780} s={0.72} kind="oldbb" night damage={0.35} roll={5} sec={SEC} />
        <Destroyer x={1700} y={680} s={0.8} tb sec={SEC + 1} facing={-1} night />
        <Destroyer x={1330} y={860} s={1.15} tb sec={SEC} facing={-1} night />
        <path d="M 1130 890 Q 980 870 800 820" fill="none" stroke="#dff2ff" strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" />
        <SeaFront mood="night" y0={890} sec={SEC} />
      </Cell>
      <Cell i={8} label="DIAGRAM · THE ARMOUR BELT GOES UNDER">
        <rect width={1920} height={1080} fill={P.parch} />
        {[0, 1].map((k) => (
          <g key={k}>
            <HullSection x={500 + k * 920} y={708} s={0.98} load={k} sec={SEC} />
            <Tag x={500 + k * 920} y={1040} t={k ? "DOUBLE THE COAL" : "AS DESIGNED"} c={k ? P.crimson : INK} size={54} />
          </g>
        ))}
        <Tag x={500} y={182} t="belt above the water" size={40} />
        <Tag x={1420} y={182} t="belt under water" c={P.crimson} size={40} />
        <path d="M 170 205 Q 130 440 196 668" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M 176 640 L 197 672 L 214 636" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 1780 205 Q 1860 480 1722 752" fill="none" stroke={P.crimson} strokeWidth={7} strokeLinecap="round" />
        <path d="M 1728 712 L 1720 754 L 1758 736" fill="none" stroke={P.crimson} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </Cell>
    </svg>
  </AbsoluteFill>
);

export const BfSetsB: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Cell i={0} label="SUVOROV'S BRIDGE · NIGHT">
        <SeaSky mood="night" hy={700} sec={SEC} />
        <Searchlight x={1700} y={330} a={176} len={2400} />
        <Bridge />
        {fig("rozh", 900, 1055, 1, { glass: "eyes" })}
        {fig("gunner", 1180, 1060, 0.95, { facing: -1, leftArm: 20, rightArm: 100 })}
      </Cell>
      <Cell i={1} label="POLITOVSKY'S CABIN · THE LETTERS">
        <Cabin sec={SEC} />
        {fig("politovsky", 760, 878, 1.12, { holdR: "pen", rightArm: 65, leftArm: 62, nod: 5 })}
        <CabinDesk sec={SEC} />
      </Cell>
      <Cell i={2} label="SHINANO MARU · THE WIRELESS ROOM">
        <RadioRoom sec={SEC} />
        {fig("narukawa", 1050, 925, 1.06, { glass: "chest", holdR: "papers", rightArm: 104 })}
        {fig("operator", 795, 905, 1.05, { leftArm: 60, rightArm: 50 })}
        <RadioBench sec={SEC} spark={1} />
      </Cell>
      <Cell i={3} label="HULL · HESSLE ROAD · THE MEMORIAL">
        <HullStreet />
        <g style={{ filter: "grayscale(1) sepia(0.25) brightness(0.92)" }}>{fig("fisher", 960, 694, 0.95, { mood: "calm", holdR: "none", rightArm: 24, coat: "#c9c2b0", hatColor: "#c9c2b0", trim: "#a8a294", beardColor: "#a8a294" })}</g>
        {fig("fisher2", 420, 1040, 0.9)}
        {fig("hullWife", 1480, 1040, 0.88, { facing: -1, holdR: "none", rightArm: 60 })}
      </Cell>
      <Cell i={4} label="ST PETERSBURG · BLOODY SUNDAY · 22 JAN 1905">
        <WinterPalace sec={SEC} y={720} />
        {[220, 490, 760].map((x, k) => <g key={x}>{fig("worker", x, 1040 + (k % 2) * 12, 0.86, { walk: SEC * 4 + k, coat: ["#5a4a3a", "#3f5a4a", "#6a3f3a"][k], hatColor: ["#3a3026", "#2f4438", "#4a2c28"][k] })}</g>)}
        {[1210, 1450, 1690].map((x) => <g key={x}>{fig("guard", x, 1040, 0.86, { facing: -1 })}</g>)}
        <Snow sec={SEC} />
      </Cell>
      <Cell i={5} label="THE PEACE TALKS · PORTSMOUTH · 1905">
        <PeaceRoom />
        {fig("witte", 480, 935, 1.08, { holdR: "pen", rightArm: 65, leftArm: 60 })}
        {fig("komura", 1440, 925, 1.02, { facing: -1, holdR: "pen", rightArm: 65, leftArm: 60 })}
        <PeaceTable />
      </Cell>
      <Cell i={6} label="THE TSAR'S REVIEW · REVAL · OCT 1904">
        <SeaSky mood="north" hy={600} />
        <Warship x={1330} y={650} s={0.56} kind="borodino" sec={SEC} />
        <SeaFront mood="north" y0={665} sec={SEC} rows={3} />
        <Rail y={890} />
        <Deck y={890} />
        {fig("nicholas", 330, 1050, 0.95, { holdR: "none", rightArm: 84 })}
        {fig("rozh", 680, 1050, 0.95)}
        {[1080, 1340, 1600].map((x) => <g key={x}>{fig("ruSailor", x, 1050, 0.9, { facing: -1, holdR: "none", mood: "stern", rightArm: 12, leftArm: 12 })}</g>)}
      </Cell>
      <Cell i={7} label="MIKASA'S BRIDGE · TOGO">
        <SeaSky mood="battle" hy={700} />
        <BattleSmoke k={0.55} sec={SEC} y={470} />
        <line x1={1690} y1={-20} x2={1690} y2={960} stroke={INK} strokeWidth={14} />
        <Flag x={1684} y={210} kind="z" w={300} dir={-1} sec={SEC} />
        <Bridge night={false} />
        {fig("togo", 900, 1055, 1.04)}
        {fig("jpSailor", 1190, 1060, 0.95, { facing: -1, holdR: "none", glass: "eyes" })}
      </Cell>
      <Cell i={8} label="THE SURRENDER · 28 MAY 1905">
        <SeaSky mood="day" hy={560} />
        {[250, 1120, 1680].map((x, k) => <Warship key={x} x={x} y={585} s={0.32} kind={k === 1 ? "mikasa" : "jcruiser"} navy="jp" sec={SEC + k} smoke={0.6} />)}
        <Warship x={680} y={860} s={0.8} kind="oldbb" flag="white" smoke={0.35} sec={SEC} />
        <Warship x={1450} y={820} s={0.5} kind="coastal" flag="white" smoke={0.35} sec={SEC + 1} />
        <SeaFront mood="day" y0={890} sec={SEC} />
      </Cell>
    </svg>
  </AbsoluteFill>
);
