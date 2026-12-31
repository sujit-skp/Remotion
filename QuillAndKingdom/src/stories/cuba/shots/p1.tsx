// Part 1 (0:00–2:30) = chapter 1 "The Empty Box" + the opening map of chapter 2 (b0–b34).
import type { Ctx, Shot } from "../../../kit/film";
import { MISSISSIPPI, PL } from "../kit";
import {
  Cheque, Chip, Cloth, Cloud, Council, B26, Desk, Drone, F, F35, Folder, INK, Lectern, Maine, Malecon, NUM, Narrator, P, Photo, Pics, Port, ReasonFile, S, Stage, TITLE, Tag, U2, Water, Words, lerp, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b0: the strike, and the thing Cuba won't take
const hook = (c: Ctx) => {
  const boom = wf(0, "bombed"), rent = wf(0, "rent"), k = ramp(c.abs, rent - 0.35, 0.7), fly = (c.abs - boom) * 900;
  return (
    <Stage c={c} z0={1.02} z1={1.07} focus={[700, 620]} over={<>
      <Tag x={960} y={96} text="HAVANA · DECEMBER 2026" o={ramp(c.abs, wf(0, "Havana") - 0.2)} size={40} />
      <Narrator c={c} mood="smug" enter={false} />
    </>}>
      <Port />
      <g opacity={ramp(c.abs, boom, 0.25)}><Port hit /></g>
      <F35 x={900 + fly} y={300 - fly * 0.06} s={0.85} rot={-4} /><F35 x={620 + fly} y={210 - fly * 0.06} s={0.65} rot={-4} />
      <F k="canel" x={470} y={1085} s={1.38} rightArm={lerp(20, 98, ramp(c.abs, wf(0, "refuses") - 0.2, 0.5))} leftArm={osc(c.sec, 2.4, 14, 22)} nod={osc(c.sec, 1.2, -3, 3)} />
      <g opacity={k}><Cheque x={lerp(1960, 770, k)} y={640} s={0.92} rot={-4 + 2 * Math.sin(c.sec * 2)} /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b1: a wall of old photographs
const wall = (c: Ctx) => {
  const t = [0.05, 0.6, 1.2, 1.9, 2.6].map((d) => c.from + d);
  return (
    <Pics c={c} host="smug" items={[
      { n: "adams.jpg", x: 240, y: 300, w: 380, h: 480, rot: -2, cap: "J. Q. ADAMS", at: t[0], focus: "50% 25%" },
      { n: "marti.jpg", x: 680, y: 300, w: 380, h: 480, rot: 1.5, cap: "JOSÉ MARTÍ", at: t[1], focus: "50% 20%" },
      { n: "maine_entering.jpg", x: 1270, y: 300, w: 700, h: 480, rot: -1, cap: "USS MAINE, 1898", at: t[2] },
      { n: "platt.jpg", x: 420, y: 805, w: 380, h: 470, rot: 2, cap: "SENATOR PLATT", at: t[3], focus: "50% 20%" },
      { n: "cuban_soldiers.jpg", x: 1080, y: 805, w: 720, h: 470, rot: -1, cap: "THE CUBAN ARMY, 1898", at: t[4] },
    ]} />
  );
};

// ---------------------------------------------------------------- b2: the Maine
const maineIn = (c: Ctx) => <Photo c={c} n="maine_entering.jpg" cap="USS MAINE ENTERS HAVANA HARBOR" sub="January 1898 · US Navy photograph" focus={[0.45, 0.42]} zoom={1.25} />;
const maineOut = (c: Ctx) => <Photo c={c} n="maine_wreck98.jpg" cap="WHAT WAS LEFT OF HER" sub="Havana harbor, 1898 · US National Archives" focus={[0.5, 0.6]} mood="surprised" />;

// ---------------------------------------------------------------- b3: 28 December 2026
const f35 = (c: Ctx) => <Photo c={c} n="f35.jpg" cap="AN F-35 FIGHTER JET" sub="US Air Force photograph, 2013" zoom={1.18} />;
const strike = (c: Ctx) => {
  const hit = wf(3, "struck"), fly = (c.abs - hit) * 760;
  return (
    <Stage c={c} z0={1} z1={1.09} focus={[960, 640]} over={<>
      <Tag x={960} y={96} text="A MILITARY SITE AT THE PORT OF HAVANA" o={ramp(c.abs, wf(3, "military") - 0.2)} size={36} />
      <text x={1880} y={1050} textAnchor="end" fontFamily={TITLE} fontWeight={900} fontSize={24} fill="#fff" opacity={0.85}>DRAWN RECONSTRUCTION</text>
    </>}>
      <Port /><g opacity={ramp(c.abs, hit + 0.1, 0.3)}><Port hit /></g>
      <F35 x={760 + fly} y={250 - fly * 0.05} s={1} rot={-4} /><F35 x={420 + fly} y={360 - fly * 0.05} s={0.8} rot={-4} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b4–b5: two presidents, two stories
const trumpPhoto = (c: Ctx) => <Photo c={c} n="trump25.jpg" cap="PRESIDENT DONALD TRUMP" sub="taking the oath, 20 January 2025" focus={[0.13, 0.3]} w={760} />;
const washington = (c: Ctx) => {
  const d = ramp(c.abs, wf(4, "destroyed") - 0.2), q = ramp(c.abs, wf(5, "a", 0) - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[700, 560]} over={<><Chip text="WASHINGTON" o={ramp(c.abs, c.from + 0.1)} /></>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2b5aa0" />
      {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M ${-40 + i * 116} -60 Q ${-10 + i * 116} 500 ${-40 + i * 116} 900`} fill="none" stroke="#234b88" strokeWidth={26} />)}
      <rect x={-60} y={890} width={2040} height={300} fill="#7a4a34" {...S} />
      <g transform="translate(170 240)"><line x1={0} y1={0} x2={0} y2={690} {...S} strokeWidth={12} /><Cloth k="us" h={190} /></g>
      <F k="trump" x={620} y={1080} s={1.38} rightArm={osc(c.sec, 1.6, 95, 135)} leftArm={osc(c.sec, 1.6, 40, 60)} nod={osc(c.sec, 0.9, -2, 3)} />
      <Lectern x={620} y={1215} s={1.05} c="#26304a" label="USA" />
      <g opacity={1 - q} transform="translate(1360 470)">
        <rect x={-400} y={-250} width={800} height={500} rx={14} fill="#fdf8ea" {...S} />
        <text y={-180} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>A CUBAN DRONE AND</text>
        <text y={-132} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>MISSILE PROGRAM</text>
        <Drone x={-170} y={20} s={1.25} />
        <g transform="translate(190 34) rotate(-90) scale(0.74)" {...S}><path d="M -120 -24 L 90 -24 Q 140 -20 156 0 Q 140 20 90 24 L -120 24 Z" fill="#c9ccc4" /><path d="M -120 -24 L -156 -54 L -100 -24 M -120 24 L -156 54 L -100 24" fill="#b8433a" /></g>
        <g opacity={d} transform={`translate(0 170) rotate(-4) scale(${0.8 + 0.2 * d})`}><rect x={-250} y={-46} width={500} height={84} rx={10} fill="#fdf8ea" stroke={P.crimson} strokeWidth={8} /><text y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.crimson}>“DESTROYED”</text></g>
      </g>
      {q > 0 && <Words c={c} x={980} y={260} w={820} size={58} color={P.crimson} lines={["“A DIRECT THREAT", "TO OUR HOMELAND”"]} at={[wf(5, "a", 0), wf(5, "to", 0)]} who="President Trump, 28 December 2026" />}
    </Stage>
  );
};
const canelPhoto = (c: Ctx) => <Photo c={c} n="canel.jpg" cap="PRESIDENT MIGUEL DÍAZ-CANEL" sub="July 2025" focus={[0.5, 0.3]} w={800} h={840} />;
const havana = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[1200, 560]} over={<Chip text="HAVANA" o={ramp(c.abs, c.from + 0.1)} />}>
    <Malecon />
    <rect x={-60} y={940} width={2040} height={260} fill="#d9c49a" {...S} />
    <F k="canel" x={1390} y={1085} s={1.38} facing={-1} rightArm={osc(c.sec, 1.7, 90, 130)} leftArm={osc(c.sec, 1.7, 35, 55)} nod={osc(c.sec, 1, -2, 3)} />
    <Lectern x={1390} y={1215} s={1.05} c="#8a5a34" label="CUBA" />
    <g transform="translate(1590 250)"><line x1={0} y1={0} x2={0} y2={750} {...S} strokeWidth={12} /><Cloth k="cu" h={140} /></g>
    <Words c={c} x={110} y={200} w={900} size={56} lines={["“A LIMITED BUT", "COMPLETELY UNJUSTIFIED", "ATTACK”"]} at={[wf(5, "limited"), wf(5, "completely"), wf(5, "attack")]} who="President Díaz-Canel, 28 December 2026" />
    <Tag x={560} y={690} text="“NO OFFENSIVE WEAPONS”, SAYS CUBA" o={ramp(c.abs, wf(5, "offensive") - 0.3)} size={32} />
  </Stage>
);

// ---------------------------------------------------------------- b8: the news argues about tomorrow
const studio = (c: Ctx) => (
  <Stage c={c} z0={1.01} z1={1.06} focus={[960, 520]} over={<Tag x={960} y={92} text="THE STRIKE IS ONLY HOURS OLD" o={ramp(c.abs, wf(8, "strike") - 0.2)} size={38} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#1f4f7a" />
    {[-1, 0, 1].map((i) => <rect key={i} x={960 + i * 700 - 320} y={150} width={640} height={620} rx={20} fill={i ? "#2a6396" : "#18395a"} {...S} />)}
    <svg x={670} y={190} width={580} height={326} viewBox="0 0 1920 1080"><Port hit /></svg><rect x={670} y={190} width={580} height={326} fill="none" {...S} strokeWidth={8} />
    <rect x={670} y={540} width={580} height={70} rx={8} fill={P.crimson} {...S} /><text x={960} y={590} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill="#fff">WHAT NEXT?</text>
    <F k="pundit" x={420} y={1030} s={1.35} rightArm={osc(c.sec, 0.8, 80, 125)} leftArm={osc(c.sec, 0.9, 20, 70)} lean={osc(c.sec, 1.3, 0, 7)} />
    <F k="pundit2" x={1500} y={1030} s={1.35} facing={-1} rightArm={osc(c.sec, 0.7, 75, 130, 1)} leftArm={osc(c.sec, 1, 20, 70)} lean={osc(c.sec, 1.1, 0, 7)} />
    <path d="M 120 900 L 1800 900 L 1720 1140 L 200 1140 Z" fill="#e8b84a" {...S} /><rect x={90} y={870} width={1740} height={50} rx={14} fill="#fbf3dc" {...S} />
  </Stage>
);

// ---------------------------------------------------------------- b11–b12: four times
const four = (c: Ctx) => (
  <Pics c={c} title="THIS IS NOT THE FIRST TIME" items={[
    { n: "maine_wreck98.jpg", x: 495, y: 350, w: 740, h: 430, rot: -1.5, cap: "1898 · HAVANA HARBOR", at: wf(12, "1898") - 0.15 },
    { n: "pigs_landing.jpg", x: 1425, y: 350, w: 740, h: 430, rot: 1.5, cap: "1961 · THE BAY OF PIGS", at: wf(12, "1961") - 0.15 },
    { n: "u2_photo.jpg", x: 495, y: 830, w: 740, h: 430, rot: 1.2, cap: "1962 · THE MISSILES", at: wf(12, "1962") - 0.15 },
    { el: <Port hit />, x: 1425, y: 830, w: 740, h: 430, rot: -1.2, cap: "2026 · THE PORT (A DRAWING)", at: wf(12, "2026") - 0.15 },
  ]} />
);

// ---------------------------------------------------------------- b13: every time, a reason
const reasons = (c: Ctx) => {
  const o = ramp(c.abs, wf(13, "reason") - 0.25, 0.3);
  const M: [string, number, string][] = [["mckinley", 330, "1898"], ["kennedy", 960, "1962"], ["trump", 1590, "2026"]];
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8a2a34" />
      {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M ${i * 122 - 20} -60 Q ${i * 122 + 16} 480 ${i * 122 - 20} 940`} fill="none" stroke="#74212b" strokeWidth={30} />)}
      <rect x={-60} y={930} width={2040} height={260} fill="#a8693c" {...S} />
      {M.map(([k, x, y], i) => (
        <g key={k}>
          <F k={k} x={x} y={1085} s={1.24} holdR="none" rightArm={osc(c.sec, 1.5 + i * 0.2, 70, 125, i)} leftArm={osc(c.sec, 1.7, 25, 50, i)} mood="stern" />
          <Lectern x={x} y={1200} s={0.95} label={y} c={["#5a4a6a", "#26508f", "#26304a"][i]} />
          <g opacity={o} transform={`translate(${x} ${130}) scale(${0.8 + 0.2 * o})`}><path d="M -215 -68 H 215 Q 235 -68 235 -48 V 40 Q 235 60 215 60 H 40 L 0 108 L -14 60 H -215 Q -235 60 -235 40 V -48 Q -235 -68 -215 -68 Z" fill="#fdf8ea" {...S} /><text y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK}>THE REASON</text></g>
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b14–b19: the Reason File
const folders = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.06} focus={[860, 620]} over={<>
    <Tag x={860} y={110} text="THE REASON FILE" o={ramp(c.abs, wf(14, "file") - 0.2)} size={52} />
    <Narrator c={c} scale={0.62} mood="happy" />
  </>}>
    <Desk>
      {["1898", "1961", "1962", "2026"].map((y, i) => {
        const at = i ? wf(15, "four") - 0.25 + (i - 1) * 0.28 : wf(14, "open") - 0.2, k = ramp(c.abs, at, 0.35);
        return k > 0 ? <Folder key={y} x={[430, 1130, 470, 1160][i]} y={lerp(-250, [400, 410, 790, 800][i], k)} rot={[-4, 3, 3, -3][i]} s={1.22} year={y} /> : null;
      })}
    </Desk>
  </Stage>
);
const oneFile = (c: Ctx) => {
  const a = c.abs > wf(17, "Box") - 0.1, b = c.abs > wf(18, "Box") - 0.1, d = c.abs > wf(19, "box") - 0.1;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[760, 560]} over={<Narrator c={c} scale={0.62} />}>
      <Desk><ReasonFile x={90} y={110} s={1.3} year="FILE" place="THREE BOXES" lines={[a ? ["What", "Washington", "said that day"] : null, b ? ["What the", "other side", "answered"] : null, d ? ["What the", "archives", "showed later"] : null]} /></Desk>
    </Stage>
  );
};
const vault = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[900, 560]} over={<Tag x={960} y={96} text="YEARS LATER, THE ARCHIVES OPEN" o={ramp(c.abs, wf(19, "archives") - 0.6)} size={34} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#3a6a78" />
    {[0, 1, 2].map((r) => <g key={r}><rect x={-60} y={360 + r * 230} width={2040} height={26} fill="#8a5a34" {...S} />{Array.from({ length: 11 }, (_, i) => { const n = r * 11 + i, out = n === 15; return <g key={i} transform={`translate(${80 + i * 158} ${360 + r * 230})`} opacity={out ? 0 : 1}><rect y={-150} width={140} height={150} rx={5} fill={["#e2b566", "#d9a45a", "#c9d3c0", "#e9d8b0"][n % 4]} {...S} strokeWidth={4} /><rect x={22} y={-112} width={96} height={46} fill="#fdf8ea" stroke={INK} strokeWidth={3} /><text x={70} y={-78} textAnchor="middle" fontFamily={NUM} fontSize={30} fill={INK}>{1890 + ((n * 7) % 76)}</text></g>; })}</g>)}
    <rect x={-60} y={940} width={2040} height={260} fill="#6b4a3a" {...S} />
    <F k="archivist" x={760} y={1085} s={1.4} rightArm={osc(c.sec, 1.6, 84, 100)} leftArm={osc(c.sec, 1.8, 60, 80)} nod={osc(c.sec, 1.3, 0, 6)} />
  </Stage>
);

// ---------------------------------------------------------------- b21–b25: the third boxes
const thirds = (c: Ctx) => {
  const E: [string, string, React.ReactNode][] = [["1898", "AN ACCIDENT", <Maine key="m" x={0} y={60} s={0.42} wreck />], ["1961", "A LIE", <B26 key="b" x={0} y={10} s={0.8} />], ["1962", "A REAL DANGER", <U2 key="u" x={36} y={10} s={0.75} />]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 540]} over={<Tag x={960} y={96} text="THE THIRD BOXES DO NOT MATCH" o={ramp(c.abs, wf(21, "third") - 0.2)} size={42} />}>
      <Desk>
        {E.map(([y, t, el], i) => { const k = popIn(c.abs, c.from + 0.15 + i * 0.3); return (
          <g key={y} transform={`translate(${340 + i * 620} 580) rotate(${[-2, 1, -1][i]}) scale(${k})`}>
            <rect x={-262} y={-340} width={540} height={720} rx={16} fill="#000" opacity={0.2} /><rect x={-270} y={-350} width={540} height={720} rx={16} fill="#fdf8ea" {...S} /><rect x={-270} y={-350} width={540} height={110} rx={16} fill="#2f7a55" {...S} />
            <text y={-272} textAnchor="middle" fontFamily={NUM} fontSize={72} fill="#fff">{y}</text>
            <rect x={-230} y={-200} width={460} height={330} rx={8} fill="#a9dcec" {...S} />{i === 0 && <rect x={-228} y={60} width={456} height={68} fill="#1fa3b8" />}{el}
            <text y={260} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={i === 2 ? 46 : 52} fill={INK}>{t}</text>
          </g>); })}
      </Desk>
    </Stage>
  );
};
const accident = (c: Ctx) => <Photo c={c} n="maine_raising.jpg" cap="THE WRECK OF THE MAINE, UNCOVERED" sub="Havana harbor, June 1911" zoom={1.15} mood="surprised" />;
const lie = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1300, 560]} over={<><Chip text="THE UNITED NATIONS · APRIL 1961" o={ramp(c.abs, c.from + 0.1)} /></>}>
    <Council board="none" plates={false} />
    <B26 x={1735} y={515} s={0.5} />
    <F k="stevenson" x={1270} y={1085} s={1.36} rightArm={osc(c.sec, 1.8, 96, 118)} leftArm={osc(c.sec, 2, 14, 30)} />
    <F k="pundit" x={360} y={1085} s={1.2} coat="#7a5a3a" hair="western" hairColor="#c9c4ba" mood="surprised" rightArm={osc(c.sec, 1.5, 20, 40)} />
    <F k="pundit2" x={690} y={1085} s={1.2} coat="#3f6a8a" hair="bun" mood="surprised" rightArm={osc(c.sec, 1.3, 30, 60)} />
  </Stage>
);
const danger = (c: Ctx) => <Photo c={c} n="u2_photo.jpg" cap="A MISSILE SITE, SEEN FROM A U-2" sub="Cuba, October 1962 · US government photograph" zoom={1.05} focus={[0.3, 0.2]} w={985} h={838} mood="surprised" />;
const empty = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[1180, 560]} over={<Narrator c={c} scale={0.62} mood="grumpy" />}>
    <Desk><ReasonFile x={90} y={110} s={1.3} year="2026" place="PORT OF HAVANA" lines={[["Drones and", "missiles"], ["Unjustified", "attack"], null]} stamp={c.abs > wf(25, "empty") - 0.15 ? "EMPTY" : undefined} stampColor={P.crimson} /></Desk>
  </Stage>
);

// ---------------------------------------------------------------- b26–b28: the cheque
const cheque = (c: Ctx) => {
  const k = ramp(c.abs, wf(27, "cheque") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[760, 560]} over={<Narrator c={c} scale={0.62} mood="happy" />}>
      <Desk>
        <g transform={`translate(${lerp(760, 700, k)} ${lerp(560, 1000, k)}) rotate(${-3 + 2 * Math.sin(c.sec * 1.5)})`} opacity={1 - 0.99 * k}><rect x={-330} y={-190} width={660} height={390} rx={8} fill="#fdf8ea" {...S} /><path d="M -330 -190 L 0 40 L 330 -190" fill="#f3e6c4" {...S} /><rect x={196} y={70} width={104} height={104} fill="#8fbce6" {...S} strokeWidth={4} /></g>
        {k > 0 && <g opacity={k}><Cheque x={130} y={lerp(420, 230, k)} s={1.72} rot={-1.5} /></g>}
      </Desk>
    </Stage>
  );
};
const drawer = (c: Ctx) => {
  const one = popIn(c.abs, wf(28, "one") - 0.1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1000, 600]} over={<Tag x={1250} y={96} text="BY CUBA’S OWN ACCOUNT" o={ramp(c.abs, wf(28, "account") - 0.6)} size={34} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#7a9a6a" /><rect x={-60} y={900} width={2040} height={300} fill="#8a5a3a" {...S} />
      <g transform="translate(120 90)"><Cloth k="cu" h={190} /></g>
      {Array.from({ length: 9 }, (_, i) => <Cheque key={i} x={960 + (i % 3) * 14 - 20 + i * 4} y={640 - i * 34} s={0.98} rot={[-3, 2, -1.5, 3, -2, 1, -3, 2, -1][i]} year={String(1974 + i)} />)}
      <g {...S}><path d="M 870 760 L 1810 760 L 1770 1010 L 910 1010 Z" fill="#a8693c" /><rect x={840} y={730} width={1000} height={50} rx={8} fill="#c4824e" /></g>
      <F k="fidel" x={480} y={1085} s={1.34} rightArm={osc(c.sec, 1.8, 70, 92)} leftArm={osc(c.sec, 2, 20, 34)} mood="stern" nod={osc(c.sec, 1.1, -3, 3)} />
      <g transform={`translate(1340 890) rotate(-4) scale(${one})`}><rect x={-250} y={-64} width={500} height={120} rx={12} fill="#fdf8ea" stroke={P.crimson} strokeWidth={10} /><text y={18} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.crimson}>ONE CASHED</text></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b29: back before air forces
const Brig: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {[-150, 40].map((m) => <g key={m}><line x1={m} y1={-60} x2={m} y2={-500} strokeWidth={13} />{[[-480, 96, 110], [-350, 124, 120], [-210, 146, 124]].map(([t, w, h]) => <path key={t} d={`M ${m - w} ${t} L ${m + w} ${t} Q ${m + w + 26} ${t + h / 2} ${m + w + 8} ${t + h} L ${m - w + 8} ${t + h} Q ${m - w + 30} ${t + h / 2} ${m - w} ${t} Z`} fill="#fdf6e2" />)}</g>)}
    <path d="M 190 -90 L 330 -170 L 60 -430 Z" fill="#f3e6c4" /><path d="M 230 -78 L 350 -178" strokeWidth={11} />
    <path d="M -300 -110 L -250 -70 L 230 -70 L 280 -96 L 230 20 L -240 20 Z" fill="#7a4a28" /><path d="M -276 -62 L 252 -52" stroke="#fdf6e2" strokeWidth={16} />
  </g>
);
const back = (c: Ctx) => {
  const a = wf(29, "go") - 0.2, k = ramp(c.abs, a, wf(29, "air") - a), y = Math.round(lerp(2026, 1823, k)), jet = (c.abs - c.from) * 330;
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[960, 620]} over={<g transform="translate(960 180)"><rect x={-200} y={-100} width={400} height={170} rx={20} fill={INK} stroke={P.goldLight} strokeWidth={6} /><text y={34} textAnchor="middle" fontFamily={NUM} fontSize={130} fill={P.goldLight}>{y}</text></g>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#5fc0ea" /><Cloud x={330 + c.sec * 8} y={330} s={1.3} /><Cloud x={1560 + c.sec * 6} y={250} s={1.1} />
      <F35 x={1250 - jet} y={430 - jet * 0.02} s={1.1} flip />
      <Water y={760} />
      <g opacity={ramp(c.abs, a + 0.9, 1)}><Brig x={lerp(1460, 1240, ramp(c.abs, a + 0.5, 5))} y={880 + 6 * Math.sin(c.sec * 1.4)} s={0.98} /></g>
      <Cheque x={180} y={790 + 10 * Math.sin(c.sec * 1.6)} s={0.62} rot={-6 + 3 * Math.sin(c.sec * 1.3)} />
    </Stage>
  );
};
// ---------------------------------------------------------------- b30: a letter about an apple
const apple = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.1} focus={[1000, 700]} over={<Tag x={1330} y={96} text="A LETTER ABOUT AN APPLE" o={ramp(c.abs, wf(30, "letter") - 0.2)} size={38} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4f7a6a" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170 - 40} y={-60} width={80} height={900} fill="#5a8876" />)}
    <g transform="translate(1390 170)" {...S}><rect width={330} height={430} fill="#bfe7f5" strokeWidth={14} stroke="#fdf6e2" /><path d="M 165 0 V 430 M 0 215 H 330" stroke="#fdf6e2" strokeWidth={11} /></g>
    <F k="adams" x={620} y={1010} s={1.42} rightArm={osc(c.sec, 0.9, 58, 70)} nod={5} />
    <rect x={-60} y={800} width={2040} height={400} fill="#8a4f2c" {...S} /><rect x={-60} y={776} width={2040} height={74} fill="#b0703e" {...S} />
    <path d="M 800 838 L 850 786 L 1230 786 L 1210 838 Z" fill="#fdf6e2" {...S} /><path d="M 880 804 H 1180 M 868 820 H 1100" stroke="#24407a" strokeWidth={4} />
    <g transform="translate(1420 822)" {...S}><path d="M 0 -170 Q -30 -200 -76 -186 Q -136 -160 -112 -76 Q -88 6 -30 0 Q 0 -10 30 0 Q 88 6 112 -76 Q 136 -160 76 -186 Q 30 -200 0 -170 Z" fill="#d8392f" /><path d="M 0 -170 Q 0 -214 22 -236" fill="none" strokeWidth={10} /><path d="M 10 -204 Q 56 -248 96 -212 Q 54 -186 10 -204 Z" fill="#6fae4a" /><path d="M -80 -140 Q -92 -110 -78 -76" fill="none" stroke="#ff9a8a" strokeWidth={12} /></g>
  </Stage>
);

export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "Night port of Havana, two F-35s, the four sheds burn at 'bombed'; Díaz-Canel, big, holds up his hand to a rent cheque; host", draw: hook, sfx: [[0.55, "boom"], [0.9, "paper"]] },
  { b: 1, kind: "draw", note: "Archive wall: Adams, Martí, the Maine, Platt, Cuban soldiers, each with its year; host", draw: wall, sfx: [[0.02, "archive"], [0.2, "archive"], [0.4, "archive"], [0.55, "archive"], [0.7, "archive"]] },
  { b: 2, kind: "draw", note: "Archive: USS Maine enters Havana harbour, January 1898; host", draw: maineIn, sfx: [[0.02, "archive"]] },
  { b: 2, at: wf(2, "blew") - 0.25, kind: "draw", note: "Archive: the wreck of the Maine, 1898; host", draw: maineOut, sfx: [[0.02, "archive"], [0.1, "boom"]] },
  {
    b: 3, kind: "map", map: "carib", note: "Map: Florida and Cuba, pin on Havana; 28 December 2026, early hours", c0: [-81.4, 24.4], z0: 2, c1: [-81.8, 23.9], z1: 2.3, date: "28 Dec 2026 · early hours",
    layers: [{ text: [-81.2, 26.35], label: "FLORIDA", size: 46, at: 0.05 }, { text: [-79.3, 22.0], label: "CUBA", size: 56, at: 0.05 }, { pulse: PL.havana, color: P.crimson, at: 0.3 }, { city: PL.havana, label: "Havana", dx: -170, dy: -18, at: 0.3 }],
  },
  { b: 3, at: wf(3, "American") - 0.2, kind: "draw", note: "Archive: an F-35 in flight; host", draw: f35, sfx: [[0.02, "archive"]] },
  { b: 3, at: wf(3, "struck") - 0.9, kind: "draw", note: "Two F-35s cross the port, the four sheds are hit; A MILITARY SITE AT THE PORT OF HAVANA; marked as a drawing", draw: strike, sfx: [[0.2, "jet"], [0.32, "boom"]] },
  { b: 4, kind: "draw", note: "Archive: Donald Trump takes the oath, January 2025; host", draw: trumpPhoto, sfx: [[0.02, "archive"]] },
  { b: 4, at: wf(4, "bombs") - 0.35, kind: "draw", note: "Trump at a lectern: a board with a drone and a missile, stamped “DESTROYED”; then his words: A DIRECT THREAT TO OUR HOMELAND", draw: washington, sfx: [[0.35, "stamp"], [0.62, "card"]] },
  { b: 5, at: wf(5, "In") - 0.25, kind: "draw", note: "Archive: Miguel Díaz-Canel, July 2025; host", draw: canelPhoto, sfx: [[0.02, "archive"]] },
  { b: 5, at: wf(5, "called", 1) - 0.25, kind: "draw", note: "Díaz-Canel at a lectern on the Malecón, his words on a card; “NO OFFENSIVE WEAPONS”, SAYS CUBA", draw: havana, sfx: [[0.1, "card"], [0.75, "card"]] },
  {
    b: 6, kind: "map", map: "carib", note: "Map: the straits; a line from Key West to Cuba, 90 miles; host", c0: [-81.2, 24.0], z0: 2.3, c1: [-81.4, 23.9], z1: 2.55, host: "r", mood: "surprised",
    layers: [{ text: [-81.1, 26.2], label: "WASHINGTON'S STORY", size: 48, t: wf(7, "stories") - 0.6 }, { text: [-81.2, 22.55], label: "HAVANA'S STORY", size: 48, t: wf(7, "stories") - 0.3 }, { city: PL.keywest, label: "Key West", dx: -190, dy: -14, at: 0.05 }, { city: PL.havana, label: "Havana", dx: -170, dy: 40, at: 0.05 }, { line: [PL.keywest, PL.nearest], color: P.gold, w: 8, t: wf(6, "Ninety") - 0.2, dur: 0.8 }, { text: [-80.55, 23.85], label: "90 MILES", size: 60, color: P.goldLight, t: wf(6, "miles") - 0.2 }],
  },
  { b: 8, kind: "draw", note: "A news studio: two guests argue over a screen with the burning port; WHAT NEXT?; THE STRIKE IS ONLY HOURS OLD", draw: studio },
  { b: 9, kind: "close", note: "Host close-up: WHY DOES THIS KEEP HAPPENING?", heading: "WHY DOES THIS KEEP HAPPENING?", mood: "surprised" },
  { b: 11, kind: "draw", note: "Archive wall: 1898 the wreck, 1961 the Bay of Pigs, 1962 the missiles, 2026 the port (a drawing)", draw: four, sfx: [[0.18, "archive"], [0.36, "archive"], [0.5, "archive"], [0.62, "archive"]] },
  { b: 13, kind: "draw", note: "McKinley, Kennedy and Trump at three lecterns (1898, 1962, 2026), each with a bubble: THE REASON", draw: reasons, sfx: [[0.8, "card"]] },
  { b: 14, kind: "draw", note: "Four folders land on the desk: 1898, 1961, 1962, 2026; THE REASON FILE; host", draw: folders, sfx: [[0.1, "paper"], [0.6, "paper"], [0.7, "paper"], [0.78, "paper"]] },
  { b: 16, kind: "draw", note: "One open file with three dashed boxes; box one, two and three fill as they are named; host", draw: oneFile, sfx: [[0.2, "card"], [0.52, "card"], [0.8, "card"]] },
  { b: 19, at: wf(19, "once") - 0.25, kind: "draw", note: "An archivist reads a paper in front of shelves of dated boxes; YEARS LATER, THE ARCHIVES OPEN", draw: vault, sfx: [[0.3, "paper"]] },
  { b: 20, kind: "close", note: "Host close-up: WORTH FORTY MINUTES OF YOUR LIFE", heading: "WORTH FORTY MINUTES OF YOUR LIFE", mood: "smug" },
  { b: 21, kind: "draw", note: "Three third boxes: 1898 AN ACCIDENT (wreck), 1961 A LIE (B-26), 1962 A REAL DANGER (U-2)", draw: thirds, sfx: [[0.08, "card"], [0.2, "card"], [0.32, "card"]] },
  { b: 22, kind: "draw", note: "Archive: the wreck of the Maine uncovered in 1911; host", draw: accident, sfx: [[0.02, "archive"]] },
  { b: 23, kind: "draw", note: "Stevenson at the UN, April 1961, shows a picture of a B-26 to two startled delegates", draw: lie },
  { b: 24, kind: "draw", note: "Archive: a missile site photographed from a U-2, October 1962; host", draw: danger, sfx: [[0.02, "archive"]] },
  { b: 25, kind: "draw", note: "The 2026 file: two boxes filled, the third dashed and stamped EMPTY; host", draw: empty, sfx: [[0.85, "stamp"]] },
  { b: 26, kind: "draw", note: "An envelope on the desk opens: the rent cheque for $4,085; host", draw: cheque, sfx: [[0.45, "paper"]] },
  { b: 28, kind: "draw", note: "Fidel Castro beside a drawer stuffed with cheques; ONE CASHED; BY CUBA'S OWN ACCOUNT", draw: drawer, sfx: [[0.62, "stamp"]] },
  { b: 29, kind: "draw", note: "The year runs back from 2026 to 1823; a jet leaves, a sailing ship comes in, the cheque floats", draw: back, sfx: [[0.4, "pin"], [0.52, "sea"]] },
  { b: 30, kind: "draw", note: "Adams writes at his desk, a red apple beside him; A LETTER ABOUT AN APPLE", draw: apple, sfx: [[0.3, "paper"]] },
  {
    b: 31, kind: "map", map: "carib", note: "Map without flags: Florida, the Gulf, Cuba; host", c0: [-83, 24], z0: 1.15, c1: [-83, 24], z1: 1.35, host: "r", mood: "happy",
    layers: [{ text: [-87.6, 26.4], label: "GULF OF MEXICO", size: 40, italic: true, t: wf(32, "water") - 0.5 }, { text: [-73.6, 27.2], label: "ATLANTIC OCEAN", size: 40, italic: true, t: wf(32, "water") - 0.2 }, { text: [-81.0, 18.6], label: "CARIBBEAN SEA", size: 40, italic: true, t: wf(32, "water") + 0.1 }],
  },
  {
    b: 33, kind: "map", map: "na", note: "Map: the Mississippi draws itself down to New Orleans and the Gulf", c0: [-90, 37], z0: 2, c1: [-89, 32], z1: 2.3,
    layers: [{ route: MISSISSIPPI, color: P.goldLight, t: wf(33, "Mississippi") - 0.2, dur: 3 }, { text: [-84.0, 38.4], label: "MISSISSIPPI RIVER", size: 34, italic: true, t: wf(33, "River") }, { city: PL.neworleans, label: "New Orleans", dx: 24, dy: -6, t: wf(34, "New") - 0.2 }, { text: [-89.5, 26.0], label: "GULF OF MEXICO", size: 38, italic: true, t: wf(33, "Gulf") - 0.2 }],
  },
];
