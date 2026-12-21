// Part 9 (20:00–22:30): the British Legation and the Hanlin Academy fire (23 June); the Yongle Encyclopedia; siege life —
// barricade shifts, silk sandbags, pony for dinner, wells and heat; the weapons problem; Old Betsy (b178–b201).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Chip, Desk, Fig, Flames, Hall, Interior, Legation, Narrator, OldBetsy, Paving, Photo, Sandbags, Sky, Smoke, Stage, Tag, Well,
  INK, CJK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// a pale wall between the two compounds
const Wall: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 260 }) => (
  <g stroke={INK} strokeWidth={5}>
    <rect x={x - 26} y={y - h} width={52} height={h} fill="#b8aa90" />
    <rect x={x - 40} y={y - h - 20} width={80} height={24} fill="#7a3a2a" />
  </g>
);

// ---------------------------------------------------------------- b178: the British Legation shares a wall with the Hanlin Academy
const neighbours = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Tag x={500} y={150} text="THE BRITISH LEGATION" o={ramp(c.abs, wf(178, "British") - 0.3)} size={26} dark={false} />
      <Tag x={1440} y={150} text="THE HANLIN ACADEMY" o={ramp(c.abs, wf(178, "Hanlin") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <Legation x={500} y={860} s={0.8} flag={["#2a3a7a", "#c0392b", "#2a3a7a"]} />
      <Wall x={960} y={880} />
      <Hall x={1440} y={860} s={0.6} w={760} doors />
      <text x={1440} y={560} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={52} fill={P.cream} stroke={INK} strokeWidth={3} paintOrder="stroke">翰林院</text>
      <Fig x={360} y={1010} scale={0.48} {...look("lady")} holdR="none" leftArm={osc(s, 1.8, 30, 60)} />
      <Fig x={520} y={1020} scale={0.36} {...look("convertW")} coat="#e0a040" leftArm={osc(s, 1.3, 40, 90)} />
      <Fig x={660} y={1010} scale={0.48} {...look("convertW")} rightArm={osc(s, 2, 30, 50)} />
      <Fig x={1300} y={1010} scale={0.5} {...look("moderate")} coat="#4a5a3a" holdR="book" rightArm={40} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b179–b180: 23 June — wind from the north, the Hanlin set on fire
const hanlinFire = (c: Ctx) => {
  const s = c.sec;
  const fire = ramp(c.abs, wf(180, "fire") - 0.4, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1100, 620]} over={<>
      <Chip text="23 JUNE 1900" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="THE WIND PUSHES THE FIRE TOWARD THE BRITISH COMPOUND" o={ramp(c.abs, wf(180, "wind") - 0.3)} size={24} />
    </>}>
      <Sky id="cxSmoke" />
      <Paving y={880} />
      <Legation x={420} y={860} s={0.7} flag={["#2a3a7a", "#c0392b", "#2a3a7a"]} />
      <Wall x={820} y={880} />
      <Hall x={1360} y={860} s={0.6} w={760} doors />
      {fire > 0 && <Flames x={1360} y={640} s={1.4 * fire} sec={s} />}
      <Smoke x={1300} y={420} s={1.2 + fire} sec={s} c="#4a4448" />
      {[0, 1, 2].map((i) => {
        const x = 1700 - (((s * 260) + i * 360) % 1100);
        return <path key={i} d={`M ${x} ${300 + i * 90} l -120 0 m 0 0 l 30 -20 m -30 20 l 30 20`} fill="none" stroke={P.cream} strokeWidth={8} strokeLinecap="round" opacity={0.85} />;
      })}
      <text x={1720} y={260} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream} stroke={INK} strokeWidth={4} paintOrder="stroke">WIND</text>
      <Fig x={620} y={1010} scale={0.48} {...look("brSailor")} holdR="none" rightArm={osc(s, 1, 120, 160)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b181: defenders rush into the burning halls
const intoHalls = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="A SCENE THAT BROKE SCHOLARS' HEARTS" o={ramp(c.abs, wf(181, "scene") - 0.3)} size={30} />}>
      <Interior lamp={false} dim={0.25} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${300 + i * 420} 400)`} stroke={INK} strokeWidth={4}>
          <rect x={-150} y={0} width={300} height={420} fill="#6a3a22" />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <line x1={-150} y1={r * 105 + 100} x2={150} y2={r * 105 + 100} strokeWidth={6} />
              {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-140 + k * 47} y={r * 105 + 30} width={38} height={70} fill={["#f2e6c8", "#e8d8a8", "#f6d65a"][(k + r + i) % 3]} strokeWidth={2} />)}
            </g>
          ))}
        </g>
      ))}
      <Flames x={1560} y={520} s={0.9} sec={s} />
      <Flames x={300} y={560} s={0.6} sec={s + 0.4} />
      {[0, 1].map((i) => (
        <Fig key={i} x={lerp(-100 + i * 140, 700 + i * 260, Math.min(1, s / 3.5))} y={1010} scale={0.5} {...look(i ? "usMarine" : "brSailor")} walk={s < 3.5 ? s * 7 : undefined} holdR="book" rightArm={60} leftArm={osc(s, 1, 60, 120)} mood="worried" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b182: the Yongle Encyclopedia (archive)
const yonglePhoto = (c: Ctx) => (
  <Photo c={c} img="yongle.jpg" cap="THE YONGLE ENCYCLOPEDIA" sub="a surviving volume, now in the Bodleian Library, Oxford · Commons" w={620} h={820} x={700} focus={[0.5, 0.5]} mood="grumpy">
    {(() => {
      const k = popIn(c.abs, wf(182, "eleven") - 0.2);
      return k > 0 ? (
        <g transform={`translate(1330 330) scale(${k})`}>
          <rect x={-240} y={-90} width={480} height={190} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
          <text x={0} y={-6} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill={P.crimson}>11,000+</text>
          <text x={0} y={52} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>HANDWRITTEN VOLUMES · MING</text>
        </g>
      ) : null;
    })()}
  </Photo>
);

// ---------------------------------------------------------------- b183: volumes tossed into ponds, stuffed into barricades, carried off
const volumes = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={380} y={150} text="INTO PONDS" o={ramp(c.abs, wf(183, "ponds") - 0.2)} size={26} dark={false} />
      <Tag x={960} y={150} text="INTO BARRICADES" o={ramp(c.abs, wf(183, "barricades") - 0.2)} size={26} dark={false} />
      <Tag x={1540} y={150} text="CARRIED OFF AS SOUVENIRS" o={ramp(c.abs, wf(183, "souvenirs") - 0.2)} size={26} dark={false} />
    </>}>
      <Sky id="cxSmoke" />
      <Paving y={880} />
      <ellipse cx={380} cy={940} rx={260} ry={60} fill="#5f8aa8" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => {
        const t = ((s + i * 0.7) % 2.1) / 2.1;
        return <rect key={i} x={lerp(560, 360 + i * 40, t)} y={lerp(800, 930, t) - Math.sin(t * Math.PI) * 120} width={40} height={54} fill="#f2e6c8" stroke={INK} strokeWidth={3} transform={`rotate(${t * 300} ${lerp(580, 380, t)} ${lerp(820, 950, t)})`} opacity={1 - t * 0.6} />;
      })}
      <Fig x={640} y={1010} scale={0.48} {...look("brSailor")} facing={-1} holdR="book" rightArm={osc(s, 0.7, 60, 150)} />
      <g stroke={INK} strokeWidth={3}>
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={820 + (i % 5) * 64} y={930 - Math.floor(i / 5) * 46} width={60} height={44} fill={["#f2e6c8", "#e8d8a8", "#f6d65a", "#c0392b", "#5a8ac8"][i % 5]} />)}
      </g>
      <Fig x={1200} y={1010} scale={0.48} {...look("frSailor")} facing={-1} holdR="book" rightArm={osc(s, 1, 50, 100)} lean={6} />
      <Fig x={lerp(1500, 1820, Math.min(1, s / 6))} y={1010} scale={0.48} {...look("diplomat")} walk={s * 4} holdR="book" rightArm={40} mood="sly" />
      <Flames x={1700} y={600} s={0.7} sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b186–b187: Victorian etiquette and trench warfare
const etiquette = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="VICTORIAN ETIQUETTE + TRENCH WARFARE" o={ramp(c.abs, wf(186, "Victorian") - 0.3)} size={30} />
          </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <g transform="translate(560 900)" stroke={INK} strokeWidth={4}>
        <rect x={-180} y={-110} width={360} height={20} fill="#fbfaf6" />
        <line x1={-150} y1={-90} x2={-150} y2={0} /><line x1={150} y1={-90} x2={150} y2={0} />
        <path d="M -40 -110 q 0 -50 40 -50 q 40 0 40 50 Z" fill="#fbfaf6" />
        <path d="M 40 -140 q 30 -10 30 20" fill="none" />
        {[-120, 100].map((x) => <rect key={x} x={x} y={-130} width={30} height={20} fill="#fbfaf6" />)}
      </g>
      <Fig x={340} y={1010} scale={0.5} {...look("lady")} holdR="none" rightArm={osc(s, 1.6, 60, 90)} mood="calm" />
      <Fig x={780} y={1010} scale={0.5} {...look("diplomat")} facing={-1} holdR="none" rightArm={osc(s, 2, 50, 70)} mood="calm" />
      <Sandbags x0={1100} x1={1900} y={940} rows={3} />
      <Fig x={1280} y={900} scale={0.44} {...look("diplomat")} beard="moustache" coat="#5a4a3a" holdR="rifle" rightArm={85} />
      <Fig x={1560} y={900} scale={0.44} {...look("priest")} holdR="rifle" rightArm={85} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b187: every able-bodied man on the barricades (archive)
const defendersPhoto = (c: Ctx) => (
  <Photo c={c} img="legation_defenders.jpg" cap="DEFENDERS OF THE BRITISH LEGATION · 1900" sub="R. H. Chandless · Commons, public domain" w={1060} h={720} x={760} focus={[0.5, 0.5]} mood="smug" />
);

// ---------------------------------------------------------------- b188–b189: sandbags sewn from curtains, carpets and silks
const sewing = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="THOUSANDS OF SANDBAGS · CURTAINS, CARPETS, SILKS" o={ramp(c.abs, wf(188, "sandbags") - 0.3)} size={28} />
      <Tag x={960} y={1035} text="FEW FORTRESSES HAVE BEEN DEFENDED BEHIND FINER FABRIC" o={ramp(c.abs, wf(189, "finer") - 0.3)} size={24} />
    </>}>
      <Interior lamp />
      <Desk x={960} y={800} w={760} />
      {[["#c0392b", 660], ["#f2c41f", 860], ["#5a8ac8", 1060], ["#e0567a", 1260]].map(([col, x], i) => (
        <rect key={i} x={(x as number) - 60} y={700 + osc(s, 1.4, 0, 6, i)} width={120} height={60} rx={18} fill={col as string} stroke={INK} strokeWidth={3} />
      ))}
      <Fig x={420} y={1010} scale={0.5} {...look("lady")} pose="sit" holdR="none" rightArm={osc(s, 0.6, 60, 100)} />
      <Fig x={780} y={1010} scale={0.5} {...look("convertW")} pose="sit" rightArm={osc(s, 0.7, 60, 100, 0.3)} />
      <Fig x={1140} y={1010} scale={0.5} {...look("convertW")} coat="#3f6fa8" pose="sit" rightArm={osc(s, 0.65, 60, 100, 0.6)} />
      <Fig x={1500} y={1010} scale={0.5} {...look("lady")} coat="#3a5a4a" pose="sit" holdR="none" rightArm={osc(s, 0.55, 60, 100, 0.9)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b190–b191: pony for breakfast, pony for dinner
const ponyMenu = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={760} y={150} text="THE FRESH MEAT RAN OUT" o={ramp(c.abs, c.from + 0.4)} size={28} />
      {(() => {
        const k = popIn(c.abs, wf(191, "Pony") - 0.2);
        return k > 0 ? (
          <g transform={`translate(1480 420) scale(${k})`}>
            <rect x={-220} y={-200} width={440} height={400} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={-130} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.crimson}>MENU</text>
            {["BREAKFAST · PONY", "LUNCH · PONY", "DINNER · PONY"].map((t, i) => (
              <text key={t} x={0} y={-40 + i * 80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK} opacity={ramp(c.abs, wf(191, "Pony") + i * 0.5, 0.3)}>{t}</text>
            ))}
          </g>
        ) : null;
      })()}
      <Narrator c={c} mood="happy" side="l" />
    </>}>
      <Interior lamp />
      <g transform="translate(860 900)" stroke={INK} strokeWidth={5}>
        <path d="M -150 -160 L 150 -160 L 120 0 L -120 0 Z" fill="#3a3a3a" />
        {[0, 1, 2].map((k) => <circle key={k} cx={-60 + k * 60} cy={-200 - ((s * 40 + k * 30) % 90)} r={24} fill="#d8d0c0" stroke="none" opacity={0.6} />)}
      </g>
      <Fig x={1100} y={1010} scale={0.52} {...look("lady")} holdR="none" facing={-1} rightArm={osc(s, 0.8, 70, 120)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b192: wells inside the compounds; the heat climbs
const heat = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, c.t * 1.1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={760} y={150} text="WATER FROM THE COMPOUND WELLS" o={ramp(c.abs, wf(192, "wells") - 0.3)} size={28} />
      <g transform="translate(1600 260)" stroke={INK} strokeWidth={5}>
        <rect x={-30} y={0} width={60} height={360} rx={30} fill={P.cream} />
        <rect x={-14} y={330 - 300 * k} width={28} height={300 * k + 20} fill={P.crimson} stroke="none" />
        <circle cx={0} cy={380} r={50} fill={P.crimson} />
        <text x={0} y={-30} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream} stroke={INK} strokeWidth={4} paintOrder="stroke">HEAT</text>
      </g>
    </>}>
      <Sky id="cxDusk" />
      <circle cx={1200} cy={260} r={90} fill="#fff2c0" />
      <Paving y={880} />
      <Well x={760} y={900} s={1.1} />
      <Fig x={540} y={1010} scale={0.5} {...look("convert")} holdR="none" rightArm={osc(s, 1.2, 110, 150)} lean={4} />
      <Fig x={1000} y={1010} scale={0.5} {...look("usMarine")} facing={-1} holdR="none" rightArm={osc(s, 2, 120, 150)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b195: the Russians' shells — and no gun
const noGun = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, c.from + 0.8, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={150} text="SHELLS … AND THE GUN LEFT BEHIND IN TIANJIN" o={ramp(c.abs, wf(195, "left") - 0.3)} size={28} />}>
      <Interior lamp />
      <g transform="translate(960 900)" stroke={INK} strokeWidth={5}>
        <rect x={-220} y={-160} width={440} height={160} fill="#8a6a4a" />
        <rect x={-230} y={-180 - open * 120} width={460} height={30} fill="#9a7a5a" transform={`rotate(${-open * 20} -230 -170)`} />
        {[-150, -75, 0, 75, 150].map((x) => <path key={x} d={`M ${x - 22} -150 L ${x - 22} -210 Q ${x} -250 ${x + 22} -210 L ${x + 22} -150 Z`} fill="#c9a23a" opacity={open} />)}
      </g>
      <Fig x={560} y={1010} scale={0.54} {...look("ruSailor")} holdR="none" rightArm={osc(s, 1.4, 140, 165)} leftArm={20} mood="surprised" />
      <Fig x={1360} y={1010} scale={0.52} {...look("ruSailor")} beard="moustache" facing={-1} holdR="none" leftArm={osc(s, 1.6, 80, 120)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b196–b197: Chinese Christians dig up an old barrel — dated 1860
const digBarrel = (c: Ctx) => {
  const s = c.sec;
  const up = ramp(c.abs, wf(197, "barrel") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="SO THE DEFENDERS IMPROVISED A LEGEND" o={ramp(c.abs, c.from + 0.3)} size={30} />
      <Tag x={1400} y={1035} text="DATED 1860 · POSSIBLY FROM THE SECOND OPIUM WAR" o={ramp(c.abs, wf(197, "1860") - 0.3)} size={22} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={860} width={2040} height={300} fill="#9a7a5a" stroke={INK} strokeWidth={5} />
      <ellipse cx={960} cy={900} rx={300} ry={50} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      <g transform={`translate(960 ${lerp(940, 820, up)}) rotate(${lerp(8, -4, up)})`} stroke={INK} strokeWidth={5}>
        <path d="M -260 -34 L 240 -26 L 240 26 L -260 34 Z" fill="#5a5e5a" />
        <rect x={232} y={-34} width={26} height={68} fill="#4a4e4a" />
        <text x={-20} y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.goldLight} stroke="none">1860</text>
      </g>
      <Fig x={580} y={1010} scale={0.52} {...look("convert")} holdR="shovel" rightArm={osc(s, 0.9, 90, 150)} lean={6} />
      <Fig x={1340} y={1010} scale={0.52} {...look("farmer")} facing={-1} holdR="shovel" rightArm={osc(s, 1, 90, 150, 0.4)} lean={6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b198: Italian carriage + Russian shells; Joseph Mitchell fires it
const assemble = (c: Ctx) => {
  const s = c.sec;
  const fire = c.abs >= wf(198, "fired") - 0.1;
  const f = fire ? Math.max(0, 1 - (c.abs - wf(198, "fired")) * 1.6) : 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 640]} over={<>
      <Tag x={420} y={150} text="1860 BARREL" o={ramp(c.abs, c.from + 0.3)} size={24} dark={false} />
      <Tag x={860} y={150} text="+ ITALIAN CARRIAGE" o={ramp(c.abs, wf(198, "Italian") - 0.2)} size={24} dark={false} />
      <Tag x={1340} y={150} text="+ RUSSIAN SHELLS" o={ramp(c.abs, wf(198, "Russian") - 0.2)} size={24} dark={false} />
      <Tag x={860} y={1035} text="GUNNER'S MATE JOSEPH MITCHELL, US NAVY" o={ramp(c.abs, wf(198, "Joseph") - 0.3)} size={24} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} />
      <Sandbags x0={1300} x1={1980} y={900} rows={3} />
      <OldBetsy x={880} y={940} s={0.95} kick={f} flash={f} />
      <Fig x={420} y={1010} scale={0.52} {...look("mitchell")} holdR="none" rightArm={fire ? 100 : osc(s, 1.2, 50, 80)} leftArm={fire ? 150 : 40} mood={fire ? "happy" : "stern"} />
      <Fig x={180} y={1010} scale={0.48} {...look("olivieri")} holdR="none" rightArm={osc(s, 1.5, 40, 80)} />
      <Fig x={1180} y={1010} scale={0.48} {...look("ruSailor")} facing={-1} holdR="none" rightArm={osc(s, 1.3, 60, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b200–b201: Betsy kicks like a mule and roars across the quarter
const betsyRoars = (c: Ctx) => {
  const shots = [wf(200, "fired"), wf(201, "booming")];
  const f = Math.max(0, ...shots.map((t) => (c.abs >= t ? 1 - (c.abs - t) * 1.4 : 0)));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 640]} over={<>
      {f > 0.3 && <text x={1300} y={420} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={110} fill={P.goldLight} stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={f}>BOOM</text>}
      <Tag x={760} y={1035} text="NOT ACCURATE — BUT IT TOLD THE ATTACKERS: ARTILLERY" o={ramp(c.abs, wf(201, "booming") - 0.3)} size={24} />
      <Narrator c={c} mood="happy" />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} />
      <Sandbags x0={1000} x1={1500} y={900} rows={3} />
      <OldBetsy x={640} y={940} s={0.95} kick={f} flash={f} />
      <Fig x={260} y={1010} scale={0.52} {...look("mitchell")} holdR="none" leftArm={f > 0 ? 160 : 60} rightArm={f > 0 ? 160 : 40} mood="happy" />
      <Fig x={1160} y={880} scale={0.42} {...look("usMarine")} facing={1} holdR="rifle" rightArm={85} />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 9)
export const p9: Shot[] = [
  { b: 178, kind: "draw", note: "The British Legation (women and children inside) and, over one shared wall, the Hanlin Academy (翰林院) — a scholar with a book; THE BRITISH LEGATION · THE HANLIN ACADEMY", draw: neighbours },
  { b: 179, kind: "draw", note: "23 June: north wind arrows (WIND) blow smoke over the shared wall; the Hanlin hall catches fire; a British sailor waves; THE WIND PUSHES THE FIRE TOWARD THE BRITISH COMPOUND", draw: hanlinFire },
  { b: 181, kind: "draw", note: "Inside the burning library halls: shelves of books, flames; two defenders run in and grab volumes; A SCENE THAT BROKE SCHOLARS' HEARTS", draw: intoHalls },
  { b: 182, kind: "draw", note: "Archive: a surviving Yongle Encyclopedia volume (Bodleian, Commons), framed; 11,000+ HANDWRITTEN VOLUMES · MING pops; host", draw: yonglePhoto, sfx: [[0.02, "archive"], [0.6, "card"]] },
  { b: 183, kind: "draw", note: "Volumes thrown into a pond, stacked into a barricade, one carried off by a sly diplomat; INTO PONDS · INTO BARRICADES · CARRIED OFF AS SOUVENIRS", draw: volumes },
  { b: 184, kind: "card", note: "Host card: by evening — the British Legation survived; much of the Hanlin library did not", title: "BY EVENING", host: "r", mood: "grumpy", body: { vs: [{ h: "THE LEGATION", lines: ["survived"], c: P.royal }, { h: "THE HANLIN LIBRARY", lines: ["much of it lost"], c: P.crimson }] } },
  { b: 186, kind: "draw", note: "A tea table with a white cloth, a lady pours, a diplomat sips — beside a sandbag barricade where two volunteers keep watch with rifles; VICTORIAN ETIQUETTE + TRENCH WARFARE; EVERY ABLE-BODIED MAN ON SHIFTS", draw: etiquette },
  { b: 187, kind: "draw", note: "Archive: defenders of the British Legation, 1900 (Chandless, Commons PD), framed; host", draw: defendersPhoto, sfx: [[0.02, "archive"]] },
  { b: 188, kind: "draw", note: "Women and Chinese Christian refugees sit sewing bright sandbags from red, gold, blue and pink silks; THOUSANDS OF SANDBAGS · CURTAINS, CARPETS, SILKS; FEW FORTRESSES … FINER FABRIC", draw: sewing },
  { b: 190, kind: "draw", note: "A steaming pot; a worried lady stirs; MENU: BREAKFAST · PONY / LUNCH · PONY / DINNER · PONY pops line by line; host (left); THE FRESH MEAT RAN OUT", draw: ponyMenu, sfx: [[0.55, "card"]] },
  { b: 192, kind: "draw", note: "A compound well; a man draws water, a marine wipes his brow; a thermometer climbs (HEAT) under a blazing sun; WATER FROM THE COMPOUND WELLS", draw: heat },
  { b: 193, kind: "close", note: "Host: and then there was the weapons problem", heading: "THE WEAPONS PROBLEM", mood: "grumpy" },
  { b: 194, kind: "card", note: "Host card: the arsenal — one American Colt, one Austrian Maxim, one British Nordenfelt (reportedly jammed), one tiny Italian one-pounder", title: "THE WHOLE ARSENAL", host: "r", mood: "grumpy", body: { list: ["an American Colt machine gun", "an Austrian Maxim", "a British Nordenfelt (reportedly jammed)", "one tiny Italian one-pounder"] } },
  { b: 195, kind: "draw", note: "Two Russian sailors open a crate full of shells — and look around: no gun; SHELLS … AND THE GUN LEFT BEHIND IN TIANJIN", draw: noGun },
  { b: 196, kind: "draw", note: "Chinese Christians dig in the ground; an old cannon barrel stamped 1860 rises from the pit; SO THE DEFENDERS IMPROVISED A LEGEND; DATED 1860 · POSSIBLY FROM THE SECOND OPIUM WAR", draw: digBarrel },
  { b: 198, kind: "draw", note: "Old Betsy assembled: 1860 BARREL + ITALIAN CARRIAGE + RUSSIAN SHELLS; an Italian and a Russian sailor help; Joseph Mitchell fires it (flash, kick); GUNNER'S MATE JOSEPH MITCHELL, US NAVY", draw: assemble },
  { b: 199, kind: "card", note: "Host card: OLD BETSY — also called the International Gun", title: "THEY NICKNAMED IT", host: "r", mood: "happy", body: { num: "OLD BETSY", caption: "ALSO CALLED 'THE INTERNATIONAL GUN'" } },
  { b: 200, kind: "draw", note: "Old Betsy fires twice, kicking back; BOOM; Mitchell cheers; a marine behind the sandbags; host; NOT ACCURATE — BUT IT TOLD THE ATTACKERS: ARTILLERY", draw: betsyRoars },
];

void Smoke;
