// Story 10 sets — wide worlds (Story 03 way: the camera glides through them, no hard cuts). Each set draws its world and
// renders `children` on top; feet on y = FEET (905). Spot constants (x positions) are exported per set so scenes can place
// characters and props. Calm: 2–4 props per area, light/mid backgrounds (the host's black lines need them).
import React from "react";
import { PAL } from "../../core";
import { Bed, Books, Desk, Divider, FEET, Floor, Monitor, O, Sign, Table, Wall, WallClock, Window } from "./places";
import { Txt } from "./ui";
import { WORLD_LAND } from "./worldLand";

type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;
export type TimeOfDay = "day" | "dusk" | "night" | "dawn";
const SKY: Record<TimeOfDay, string> = { day: "#bfe6f5", dusk: "#f6b98a", night: "#3b4a7a", dawn: "#f9d7a8" };

/** Sun or moon + soft city roofs inside a window (local window coords via x, y, w, h). */
const View: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly time: TimeOfDay }> = ({ x, y, w, h, time }) => (
  <g>
    {time === "night" ? (
      <circle cx={x + w * 0.72} cy={y + h * 0.28} r={26} fill="#f6f1d3" {...O} />
    ) : (
      <circle cx={x + w * 0.3} cy={y + (time === "day" ? h * 0.25 : h * 0.62)} r={30} fill={time === "day" ? "#ffd75e" : "#ffb35e"} {...O} />
    )}
    <path d={`M ${x} ${y + h} L ${x} ${y + h * 0.72} L ${x + w * 0.22} ${y + h * 0.72} L ${x + w * 0.22} ${y + h * 0.6} L ${x + w * 0.46} ${y + h * 0.6} L ${x + w * 0.46} ${y + h * 0.78} L ${x + w * 0.7} ${y + h * 0.78} L ${x + w * 0.7} ${y + h * 0.66} L ${x + w} ${y + h * 0.66} L ${x + w} ${y + h} Z`} fill={time === "night" ? "#28325a" : "#9fb4c8"} stroke="none" />
  </g>
);

// =================================================================== 1. ETHAN'S APARTMENT (Ch 1–4, 8)
/** World 5400 wide: BEDROOM (0–1800: bed, alarm clock, window) · KITCHEN (1800–3600: counter + espresso machine, fridge,
 *  water glass) · LIVING (3600–5400: desk + laptop + wall clock, window, sofa). `time` lights all windows. */
export const APT_W = 5400;
export const APT = { bed: 760, alarm: 1240, bedWin: 1380, counter: 2500, espresso: 2380, glass: 2700, fridge: 3260, desk: 4200, laptop: 4200, clock: 4700, livWin: 3900, sofa: 5000 } as const;
export const Apartment: React.FC<Kids & { readonly time?: TimeOfDay; readonly clockH?: number; readonly clockM?: number; readonly alarmText?: string; readonly glass?: boolean }> = ({
  children,
  time = "day",
  clockH = 7,
  clockM = 0,
  alarmText = "7:00",
  glass = true,
}) => {
  const dim = time === "night" ? 0.18 : time === "dusk" ? 0.08 : 0;
  return (
    <g>
      <Wall x={0} w={1800} c="#cfe3f0" />
      <Wall x={1800} w={1800} c="#f6e3c2" />
      <Wall x={3600} w={1800} c="#dcebd6" />
      <Floor x={0} w={APT_W} c="#d9b98f" />
      <Divider x={1800} />
      <Divider x={3600} />
      {/* bedroom */}
      <Window x={APT.bedWin - 130} y={170} w={260} h={300} sky={SKY[time]}>
        <View x={APT.bedWin - 130} y={170} w={260} h={300} time={time} />
      </Window>
      <Bed x={APT.bed} y={FEET} w={820} sheet="#6c8ec9" />
      <g {...O}>
        <rect x={APT.alarm - 70} y={FEET - 300} width={140} height={300} fill={PAL.wood} />
        <rect x={APT.alarm - 56} y={FEET - 380} width={112} height={70} rx={14} fill={PAL.navy} />
        <rect x={APT.alarm - 46} y={FEET - 370} width={92} height={50} rx={8} fill="#1d2433" />
      </g>
      <Txt x={APT.alarm} y={FEET - 333} t={alarmText} size={34} color="#ffb35e" />
      {/* kitchen */}
      <g {...O}>
        <rect x={APT.counter - 520} y={FEET - 330} width={1000} height={330} fill="#f2f2ee" />
        <rect x={APT.counter - 540} y={FEET - 350} width={1040} height={30} rx={6} fill="#8d949c" />
        {[-380, -130, 120, 370].map((dx) => (
          <path key={dx} d={`M ${APT.counter + dx - 80} ${FEET - 260} L ${APT.counter + dx + 80} ${FEET - 260}`} strokeWidth={5} />
        ))}
        {/* espresso machine */}
        <rect x={APT.espresso - 70} y={FEET - 560} width={140} height={210} rx={14} fill="#c0392b" />
        <rect x={APT.espresso - 40} y={FEET - 470} width={80} height={60} rx={6} fill="#2d2f45" />
        <rect x={APT.espresso - 20} y={FEET - 400} width={40} height={46} rx={6} fill={PAL.paper} />
        {/* glass of water (scenes can hide it and draw their own, e.g. tipping over) */}
        {glass && <path d={`M ${APT.glass - 26} ${FEET - 450} L ${APT.glass - 20} ${FEET - 352} L ${APT.glass + 20} ${FEET - 352} L ${APT.glass + 26} ${FEET - 450} Z`} fill="#e3f4fb" />}
        {glass && <path d={`M ${APT.glass - 23} ${FEET - 420} L ${APT.glass + 23} ${FEET - 420}`} stroke="#7fc6e6" strokeWidth={3} />}
        {/* fridge */}
        <rect x={APT.fridge - 130} y={FEET - 640} width={260} height={640} rx={20} fill="#eef4f8" />
        <path d={`M ${APT.fridge - 130} ${FEET - 400} L ${APT.fridge + 130} ${FEET - 400} M ${APT.fridge + 90} ${FEET - 560} L ${APT.fridge + 90} ${FEET - 450} M ${APT.fridge + 90} ${FEET - 340} L ${APT.fridge + 90} ${FEET - 220}`} strokeWidth={5} />
      </g>
      {/* living / desk */}
      <Window x={APT.livWin - 150} y={170} w={300} h={320} sky={SKY[time]}>
        <View x={APT.livWin - 150} y={170} w={300} h={320} time={time} />
      </Window>
      <WallClock x={APT.clock} y={250} r={70} h={clockH} m={clockM} />
      <Desk x={APT.desk} w={600} top={FEET - 300} c="#e7ddcc" />
      <g {...O}>
        <rect x={APT.laptop - 110} y={FEET - 312} width={220} height={12} rx={4} fill="#9aa3ad" />
        <path d={`M ${APT.laptop - 100} ${FEET - 312} L ${APT.laptop - 90} ${FEET - 450} L ${APT.laptop + 90} ${FEET - 450} L ${APT.laptop + 100} ${FEET - 312} Z`} fill="#5c6672" />
        <path d={`M ${APT.laptop - 84} ${FEET - 322} L ${APT.laptop - 76} ${FEET - 438} L ${APT.laptop + 76} ${FEET - 438} L ${APT.laptop + 84} ${FEET - 322} Z`} fill={PAL.skyLight} />
      </g>
      <Books x={APT.desk + 120} y={FEET - 300} n={5} />
      <g {...O}>
        <rect x={APT.sofa - 260} y={FEET - 200} width={520} height={160} rx={30} fill={PAL.coral} />
        <rect x={APT.sofa - 260} y={FEET - 320} width={520} height={140} rx={30} fill={PAL.coral} />
        <rect x={APT.sofa - 290} y={FEET - 240} width={70} height={200} rx={24} fill="#c9634c" />
        <rect x={APT.sofa + 220} y={FEET - 240} width={70} height={200} rx={24} fill="#c9634c" />
        <rect x={APT.sofa - 250} y={FEET - 40} width={20} height={40} fill={PAL.woodDark} />
        <rect x={APT.sofa + 230} y={FEET - 40} width={20} height={40} fill={PAL.woodDark} />
      </g>
      {dim > 0 && <rect x={-80} y={-80} width={APT_W + 160} height={1240} fill="#2a3566" opacity={dim} stroke="none" />}
      {children}
    </g>
  );
};

// =================================================================== 2. OFFICE (Ch 1–2)
/** World 3800: whiteboard (Trump's easel spot), Ethan's desk + monitor, coworker desk, vending machine, city window. */
export const OFFICE_W = 3800;
export const OFFICE = { board: 600, desk: 1500, coworker: 2350, vending: 3250, win: 1900 } as const;
export const Office: React.FC<Kids & { readonly board?: string }> = ({ children, board = "" }) => (
  <g>
    <Wall x={0} w={OFFICE_W} c="#e6eef7" />
    <rect x={-80} y={700} width={OFFICE_W + 160} height={80} fill="#d3dfec" stroke="none" />
    <Floor x={0} w={OFFICE_W} c="#b9c4cf" />
    <Window x={OFFICE.win - 260} y={150} w={520} h={300} sky={SKY.day}>
      <View x={OFFICE.win - 260} y={150} w={520} h={300} time="day" />
    </Window>
    <g {...O}>
      <rect x={OFFICE.board - 300} y={170} width={600} height={380} rx={10} fill="#fbfbf8" strokeWidth={4} />
      <path d={`M ${OFFICE.board - 260} ${570} L ${OFFICE.board + 260} ${570}`} strokeWidth={10} stroke="#9aa3ad" />
    </g>
    {board && <Txt x={OFFICE.board} y={380} t={board} size={46} />}
    <Desk x={OFFICE.desk} w={560} />
    <Monitor x={OFFICE.desk} y={FEET - 300} w={260} h={160} screen={PAL.skyLight} />
    <Desk x={OFFICE.coworker} w={560} />
    <Monitor x={OFFICE.coworker} y={FEET - 300} w={260} h={160} screen="#d7eef0" />
    <g {...O}>
      <rect x={OFFICE.vending - 170} y={FEET - 720} width={340} height={720} rx={18} fill={PAL.blue} />
      <rect x={OFFICE.vending - 140} y={FEET - 680} width={210} height={500} rx={8} fill="#e8f3fa" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={OFFICE.vending - 128 + c * 66} y={FEET - 664 + r * 120} width={56} height={84} rx={8} fill={[PAL.coral, PAL.mustard, PAL.sage, PAL.orange][(r + c) % 4]} />
        )),
      )}
      <rect x={OFFICE.vending + 90} y={FEET - 640} width={56} height={120} rx={8} fill="#2d2f45" />
      <rect x={OFFICE.vending - 140} y={FEET - 140} width={210} height={60} rx={8} fill="#2d2f45" />
    </g>
    {children}
  </g>
);

// =================================================================== 3. THE HEAD ROOM (inside Ethan's head; Ch 1–8)
/** World 5400, warm pink-cream: FURNACE area (0–1800: furnace + chimney, adenosine tank + SLEEP PRESSURE gauge, keyhole
 *  ceiling with lamps) · BRAKE area (1800–3600: control desk behind the forehead, cable to the AMYGDALA alarm, brainstem box)
 *  · SWITCH area (3600–5400: breaker panel with labelled switches, the STRESS tap). `tank` 0–1 fill, `lamps` 0–1 brightness,
 *  `cable` 1 = taut, 0 = slack/frayed, `tap` 0–1 open. */
export const HEAD_W = 5400;
export const HEAD = { furnace: 520, tank: 1240, keys: 900, desk: 2300, alarm: 3200, stem: 3200, panel: 4300, tap: 5000 } as const;
export const HeadRoom: React.FC<Kids & { readonly tank?: number; readonly lamps?: number; readonly cable?: number; readonly tap?: number; readonly alarmGlow?: number; readonly breakers?: readonly boolean[] }> = ({
  children,
  tank = 0.25,
  lamps = 1,
  cable = 1,
  tap = 0,
  alarmGlow = 0,
  breakers = [true, true, true, true],
}) => {
  const sag = (1 - cable) * 160;
  return (
    <g>
      <Wall x={0} w={HEAD_W} c="#fbe4ea" />
      <Floor x={0} w={HEAD_W} c="#f2c7d2" />
      {/* soft brain-fold ceiling */}
      <path d={`M -80 70 ${Array.from({ length: 28 }, (_, k) => `Q ${k * 200 + 20} 140 ${k * 200 + 120} 70`).join(" ")} L ${HEAD_W + 80} -80 L -80 -80 Z`} fill="#f2a7b8" {...O} />
      {/* keyhole ceiling (receptors) + lamps */}
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const x = 220 + k * 230;
        return (
          <g key={k} {...O}>
            <rect x={x - 34} y={150} width={68} height={60} rx={10} fill={PAL.paper} />
            <circle cx={x} cy={172} r={9} fill={INK} />
            <path d={`M ${x - 5} ${176} L ${x + 5} ${176} L ${x + 3} ${196} L ${x - 3} ${196} Z`} fill={INK} />
            <path d={`M ${x} ${210} L ${x} ${250}`} />
            <circle cx={x} cy={268} r={40} fill="#fff3b0" opacity={0.5 * lamps} stroke="none" />
            <circle cx={x} cy={268} r={18} fill={lamps > 0.5 ? "#ffe58a" : lamps > 0.15 ? "#e9d9a0" : "#bdb7a6"} />
          </g>
        );
      })}
      {/* furnace + chimney */}
      <g {...O}>
        <rect x={HEAD.furnace - 170} y={FEET - 360} width={340} height={360} rx={30} fill="#8d949c" />
        <rect x={HEAD.furnace - 90} y={FEET - 250} width={180} height={140} rx={20} fill="#2d2f45" />
        <path d={`M ${HEAD.furnace - 70} ${FEET - 120} Q ${HEAD.furnace} ${FEET - 230} ${HEAD.furnace + 70} ${FEET - 120} Z`} fill={PAL.orange} />
        <rect x={HEAD.furnace + 70} y={FEET - 640} width={70} height={290} fill="#9aa3ad" />
      </g>
      {/* adenosine tank + gauge */}
      <g {...O}>
        <rect x={HEAD.tank - 150} y={FEET - 560} width={300} height={500} rx={30} fill="#eef6fa" />
        <rect x={HEAD.tank - 146} y={FEET - 60 - 496 * tank} width={292} height={496 * tank} rx={26} fill="#b9a7e0" stroke="none" opacity={0.9} />
        <rect x={HEAD.tank - 150} y={FEET - 560} width={300} height={500} rx={30} fill="none" />
        <rect x={HEAD.tank - 170} y={FEET - 60} width={340} height={60} rx={10} fill="#9aa3ad" />
      </g>
      <Sign x={HEAD.tank} y={FEET - 470} t="ADENOSINE" size={30} />
      {/* BRAKE area: desk + lever + cable to the alarm */}
      <g {...O}>
        <rect x={HEAD.desk - 260} y={FEET - 320} width={520} height={320} rx={20} fill="#7a8fb3" />
        <rect x={HEAD.desk - 230} y={FEET - 300} width={460} height={110} rx={12} fill="#dfe8f5" />
        {[-150, -50, 50, 150].map((dx, i) => (
          <circle key={dx} cx={HEAD.desk + dx} cy={FEET - 245} r={18} fill={[PAL.blue, PAL.mustard, PAL.sage, PAL.coral][i]} />
        ))}
        <path d={`M ${HEAD.desk + 200} ${FEET - 320} L ${HEAD.desk + 260} ${FEET - 470}`} strokeWidth={14} stroke={INK} />
        <path d={`M ${HEAD.desk + 200} ${FEET - 320} L ${HEAD.desk + 260} ${FEET - 470}`} strokeWidth={9} stroke="#c9ced6" />
        <circle cx={HEAD.desk + 262} cy={FEET - 476} r={20} fill={PAL.coral} />
      </g>
      <path d={`M ${HEAD.desk + 262} ${FEET - 476} Q ${(HEAD.desk + HEAD.alarm) / 2 + 100} ${FEET - 560 + sag} ${HEAD.alarm - 120} ${FEET - 560}`} fill="none" stroke={INK} strokeWidth={14} />
      <path d={`M ${HEAD.desk + 262} ${FEET - 476} Q ${(HEAD.desk + HEAD.alarm) / 2 + 100} ${FEET - 560 + sag} ${HEAD.alarm - 120} ${FEET - 560}`} fill="none" stroke={cable > 0.5 ? PAL.blue : "#9fb4c8"} strokeWidth={9} strokeDasharray={cable > 0.5 ? undefined : "26 14"} />
      {/* amygdala alarm: two almonds in a smoke-alarm dome */}
      <g {...O}>
        {alarmGlow > 0 && <circle cx={HEAD.alarm} cy={FEET - 560} r={150 + 60 * alarmGlow} fill={PAL.orange} opacity={0.25 * alarmGlow} stroke="none" />}
        <ellipse cx={HEAD.alarm} cy={FEET - 560} rx={130} ry={96} fill={PAL.paper} />
        <ellipse cx={HEAD.alarm - 44} cy={FEET - 560} rx={34} ry={52} fill={alarmGlow > 0.3 ? PAL.orange : "#f0b48a"} transform={`rotate(-18 ${HEAD.alarm - 44} ${FEET - 560})`} />
        <ellipse cx={HEAD.alarm + 44} cy={FEET - 560} rx={34} ry={52} fill={alarmGlow > 0.3 ? PAL.orange : "#f0b48a"} transform={`rotate(18 ${HEAD.alarm + 44} ${FEET - 560})`} />
        {/* brainstem box (fight or flight) */}
        <path d={`M ${HEAD.stem} ${FEET - 464} L ${HEAD.stem} ${FEET - 300}`} strokeWidth={8} />
        <rect x={HEAD.stem - 150} y={FEET - 300} width={300} height={170} rx={16} fill="#d9c2a8" />
      </g>
      <Sign x={HEAD.alarm} y={FEET - 720} t="AMYGDALA" size={28} />
      <Txt x={HEAD.stem} y={FEET - 205} t="FIGHT OR FLIGHT" size={26} />
      {/* SWITCH area: breaker panel + stress tap */}
      <g {...O}>
        <rect x={HEAD.panel - 330} y={200} width={660} height={460} rx={20} fill="#c9ced6" />
        {["TALK", "MOVE", "LEFT LEG", "MEMORY"].map((t, i) => {
          const x = HEAD.panel - 240 + i * 160;
          const on = breakers[i] ?? true;
          return (
            <g key={t}>
              <rect x={x - 40} y={280} width={80} height={170} rx={12} fill="#2d2f45" />
              <rect x={x - 28} y={on ? 292 : 380} width={56} height={58} rx={8} fill={on ? PAL.blue : PAL.orange} />
            </g>
          );
        })}
      </g>
      {["TALK", "MOVE", "LEFT LEG", "MEMORY"].map((t, i) => (
        <Txt key={t} x={HEAD.panel - 240 + i * 160} y={500} t={t} size={22} />
      ))}
      <g {...O}>
        <path d={`M ${HEAD.tap - 260} 380 L ${HEAD.tap} 380 L ${HEAD.tap} 470`} fill="none" strokeWidth={30} stroke={INK} />
        <path d={`M ${HEAD.tap - 260} 380 L ${HEAD.tap} 380 L ${HEAD.tap} 470`} fill="none" strokeWidth={24} stroke="#9aa3ad" />
        <rect x={HEAD.tap - 40} y={330} width={80} height={24} rx={8} fill={PAL.coral} transform={`rotate(${tap * 80} ${HEAD.tap} 342)`} />
        {tap > 0 && <path d={`M ${HEAD.tap - 10} 480 Q ${HEAD.tap} ${480 + 300 * tap} ${HEAD.tap + 10} 480 Z`} fill={PAL.orange} opacity={0.85} />}
      </g>
      <Sign x={HEAD.tap - 130} y={300} t="STRESS CHEMICAL" size={24} />
      {children}
    </g>
  );
};

// =================================================================== 4. THE LAB (Ch 1–3, 5, 8)
/** World 5400: TEST room (0–1800: two tracking monitors) · SCANNER (1800–3600: a big ring scanner + bed) · SLEEP LAB
 *  (3600–5400: bed, EEG cart with paper pen trace, night window). */
export const LAB_W = 5400;
export const LAB = { monA: 600, monB: 1200, scanner: 2700, sleepBed: 4400, eeg: 5000 } as const;
export const Lab: React.FC<Kids & { readonly penWaves?: number }> = ({ children, penWaves = 9 }) => (
  <g>
    <Wall x={0} w={LAB_W} c="#e3f0ee" />
    <Wall x={3600} w={1800} c="#d9def0" />
    <Floor x={0} w={LAB_W} c="#c4d3d0" />
    <Divider x={1800} c="#d6e6e2" />
    <Divider x={3600} c="#d6e6e2" />
    {[LAB.monA, LAB.monB].map((x, i) => (
      <g key={x}>
        <Desk x={x} w={440} />
        <Monitor x={x} y={FEET - 300} w={300} h={190} screen="#1f2b3a">
          <circle cx={150} cy={95} r={34} fill="none" stroke={PAL.orange} strokeWidth={4} />
          <circle cx={150 + (i ? 18 : -10)} cy={95 + (i ? -12 : 8)} r={7} fill={PAL.skyLight} />
        </Monitor>
      </g>
    ))}
    {/* scanner ring + sliding bed */}
    <g {...O}>
      <rect x={LAB.scanner - 330} y={FEET - 720} width={660} height={640} rx={120} fill="#eef2f6" strokeWidth={3} />
      <circle cx={LAB.scanner} cy={FEET - 400} r={180} fill="#9fb4c8" />
      <circle cx={LAB.scanner} cy={FEET - 400} r={140} fill="#2d2f45" />
      <rect x={LAB.scanner - 700} y={FEET - 300} width={700} height={50} rx={18} fill={PAL.paper} />
      <rect x={LAB.scanner - 600} y={FEET - 250} width={60} height={250} fill="#9aa3ad" />
    </g>
    {/* sleep lab */}
    <Window x={LAB.sleepBed - 150} y={160} w={300} h={260} sky={SKY.night}>
      <View x={LAB.sleepBed - 150} y={160} w={300} h={260} time="night" />
    </Window>
    <Bed x={LAB.sleepBed} y={FEET} w={760} sheet="#8fa6c9" />
    <g {...O}>
      <rect x={LAB.eeg - 150} y={FEET - 420} width={300} height={420} rx={14} fill="#c9ced6" />
      <rect x={LAB.eeg - 130} y={FEET - 400} width={260} height={160} fill={PAL.paper} />
    </g>
    <g transform={`translate(${LAB.eeg - 130} ${FEET - 400})`}>
      <path d={`M 0 50 ${Array.from({ length: penWaves * 2 }, (_, k) => `L ${(k + 1) * (260 / (penWaves * 2))} ${k % 2 ? 50 : 30}`).join(" ")}`} fill="none" stroke={PAL.blue} strokeWidth={3} />
      <path d={`M 0 110 ${Array.from({ length: penWaves * 2 }, (_, k) => `L ${(k + 1) * (260 / (penWaves * 2))} ${k % 2 ? 110 : 94}`).join(" ")}`} fill="none" stroke={PAL.coral} strokeWidth={3} />
    </g>
    {children}
  </g>
);

// =================================================================== 5. BRAIN-CELL CITY (Ch 4 clean-up crew, Ch 8 night wash)
/** World 3600: nerve cells as tall rounded towers joined by wire "synapses"; canals of fluid between them at street level.
 *  `wash` 0–1 widens the canals and sends a blue tide through; `dim` 0–1 darkens the street lamps. */
export const CITY_W = 3600;
export const CITY = { street: 760, t1: 450, t2: 1150, t3: 1850, t4: 2550, t5: 3250 } as const;
export const CellCity: React.FC<Kids & { readonly wash?: number; readonly dim?: number }> = ({ children, wash = 0, dim = 0 }) => {
  const towers = [CITY.t1, CITY.t2, CITY.t3, CITY.t4, CITY.t5];
  const cols = ["#f5c6a5", "#f2b8c6", "#f7d58c", "#c8d9f2", "#cfe8d4"];
  const half = 170 - wash * 50; // towers shrink a little when the space opens
  return (
    <g>
      <Wall x={0} w={CITY_W} c="#f3e8f8" y={CITY.street} />
      <Floor x={0} w={CITY_W} y={CITY.street} c="#e7d6ee" />
      {towers.map((x, i) => (
        <g key={x} {...O}>
          <rect x={x - half} y={180 + (i % 2) * 60} width={half * 2} height={CITY.street - 180 - (i % 2) * 60} rx={60} fill={cols[i]} />
          {[0, 1, 2].map((r) => (
            <circle key={r} cx={x} cy={300 + (i % 2) * 60 + r * 140} r={22} fill={PAL.paper} />
          ))}
        </g>
      ))}
      {towers.slice(0, -1).map((x, i) => (
        <path key={x} d={`M ${x + half} ${320 + (i % 2) * 40} Q ${x + 350} ${250} ${towers[i + 1] - half} ${330 + ((i + 1) % 2) * 40}`} fill="none" stroke={INK} strokeWidth={6} />
      ))}
      {/* canals between towers */}
      {towers.slice(0, -1).map((x) => {
        const cx = x + 350;
        const w = 120 + wash * 120;
        return (
          <g key={`c${x}`}>
            <rect x={cx - w / 2} y={CITY.street} width={w} height={300} fill={wash > 0 ? "#9fd3ef" : "#c9def0"} {...O} />
            {wash > 0 && <path d={`M ${cx - w / 2 + 10} ${CITY.street + 60} q ${w / 4} -20 ${w / 2 - 10} 0 t ${w / 2 - 10} 0`} fill="none" stroke="#ffffff" strokeWidth={4} opacity={wash} />}
          </g>
        );
      })}
      {/* street lamps */}
      {[800, 1500, 2200, 2900].map((x) => (
        <g key={x} {...O}>
          <path d={`M ${x} ${CITY.street} L ${x} ${CITY.street - 230}`} strokeWidth={6} />
          <circle cx={x} cy={CITY.street - 250} r={50} fill="#fff3b0" opacity={0.5 * (1 - dim)} stroke="none" />
          <circle cx={x} cy={CITY.street - 250} r={20} fill={dim > 0.5 ? "#bdb7a6" : "#ffe58a"} />
        </g>
      ))}
      {children}
    </g>
  );
};

// =================================================================== 6. TIMES SQUARE, 1959 (Ch 5) — night, but bright signs
/** World 3600: generic lit buildings (no real brands), the glass booth in the middle (desk, mic, a turntable, counter on
 *  the booth roof), a rope line for the crowd. `hours` = the counter on the booth. */
export const SQUARE_W = 3600;
export const SQUARE = { booth: 1800, boothW: 760, rope: 1000, crowdL: 900, crowdR: 2700 } as const;
export const TimesSquare: React.FC<Kids & { readonly hours?: string; readonly fog?: number }> = ({ children, hours = "0 / 200 H", fog = 0 }) => {
  const b = SQUARE.booth;
  const hw = SQUARE.boothW / 2;
  return (
    <g>
      <rect x={-80} y={-80} width={SQUARE_W + 160} height={1240} fill="#4a5a8c" stroke="none" />
      {[
        [80, 140, 520, "#f2b8c6"],
        [640, 60, 460, "#f7d58c"],
        [1140, 200, 300, "#c8d9f2"],
        [2360, 120, 360, "#cfe8d4"],
        [2760, 40, 420, "#f5c6a5"],
        [3220, 180, 380, "#e3d4f2"],
      ].map(([x, y, w, c]) => (
        <g key={x as number} {...O}>
          <rect x={x as number} y={y as number} width={w as number} height={780 - (y as number)} fill="#6d7aa8" />
          <rect x={(x as number) + 30} y={(y as number) + 40} width={(w as number) - 60} height={110} rx={14} fill={c as string} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((k) => (
              <rect key={`${r}${k}`} x={(x as number) + 40 + k * (((w as number) - 80) / 3)} y={(y as number) + 200 + r * 140} width={((w as number) - 80) / 3 - 30} height={80} rx={6} fill="#ffe8a8" opacity={0.85} />
            )),
          )}
        </g>
      ))}
      <Floor x={0} w={SQUARE_W} c="#8a92b0" />
      {/* booth */}
      <g {...O}>
        <rect x={b - hw} y={FEET - 560} width={hw * 2} height={560} fill="#dff3fb" opacity={0.75} strokeWidth={4} />
        <rect x={b - hw - 20} y={FEET - 600} width={hw * 2 + 40} height={50} rx={10} fill={PAL.coral} />
        <rect x={b - 190} y={FEET - 690} width={380} height={80} rx={12} fill={PAL.navy} />
        <Desk x={b + 40} w={420} top={FEET - 260} c={PAL.wood} />
        <rect x={b + 120} y={FEET - 310} width={140} height={50} rx={6} fill="#2d2f45" />
        <ellipse cx={b + 190} cy={FEET - 312} rx={56} ry={10} fill="#1d1d1f" />
        <path d={`M ${b - 60} ${FEET - 260} L ${b - 60} ${FEET - 380}`} strokeWidth={5} />
        <rect x={b - 76} y={FEET - 420} width={32} height={50} rx={14} fill="#9aa3ad" />
        {[-hw / 3, hw / 3].map((dx) => (
          <path key={dx} d={`M ${b + dx} ${FEET - 560} L ${b + dx} ${FEET}`} strokeWidth={2} />
        ))}
      </g>
      <Txt x={b} y={FEET - 638} t={hours} size={40} color="#ffe58a" />
      <Txt x={b} y={FEET - 566} t="WAKE-A-THON · MARCH OF DIMES" size={24} />
      {/* rope line */}
      {[SQUARE.booth - 600, SQUARE.booth + 600].map((x) => (
        <g key={x} {...O}>
          <rect x={x - 10} y={FEET - 130} width={20} height={130} fill="#c9a46a" />
          <circle cx={x} cy={FEET - 136} r={14} fill="#c9a46a" />
        </g>
      ))}
      {fog > 0 && <rect x={b - hw} y={FEET - 560} width={hw * 2} height={560} fill="#ffffff" opacity={0.8 * fog} stroke="none" />}
      {children}
    </g>
  );
};

// =================================================================== 7. SAN DIEGO DEN, 1964 (Ch 6)
/** World 3600: living room — science-fair board, sofa, pinball machine, big window onto a sunny street with a palm tree and
 *  a lamppost (the day-5 "lamppost person"). */
export const DEN_W = 3600;
export const DEN = { board: 520, sofa: 1300, win: 2050, pinball: 3000 } as const;
export const Den: React.FC<Kids & { readonly time?: TimeOfDay; readonly score?: string }> = ({ children, time = "day", score = "RANDY 0 · DEMENT 0" }) => (
  <g>
    <Wall x={0} w={DEN_W} c="#f7e7c8" />
    <rect x={-80} y={560} width={DEN_W + 160} height={220} fill="#e7cfa3" stroke="none" />
    <Floor x={0} w={DEN_W} c="#b98a5a" />
    <g {...O}>
      <rect x={DEN.board - 260} y={240} width={520} height={360} rx={10} fill={PAL.paper} strokeWidth={3} />
      <rect x={DEN.board - 280} y={240} width={40} height={360} fill={PAL.sky} />
      <rect x={DEN.board + 240} y={240} width={40} height={360} fill={PAL.sky} />
      <path d={`M ${DEN.board - 260} ${600} L ${DEN.board - 300} ${FEET} M ${DEN.board + 260} ${600} L ${DEN.board + 300} ${FEET}`} strokeWidth={6} />
    </g>
    <Txt x={DEN.board} y={320} t="HOW LONG CAN A" size={30} />
    <Txt x={DEN.board} y={366} t="HUMAN STAY AWAKE?" size={30} />
    <Txt x={DEN.board} y={460} t="science fair · 1964" size={26} color={PAL.blue} />
    <g {...O}>
      <rect x={DEN.sofa - 300} y={FEET - 220} width={600} height={180} rx={30} fill={PAL.teal} />
      <rect x={DEN.sofa - 300} y={FEET - 340} width={600} height={140} rx={30} fill={PAL.teal} />
      <rect x={DEN.sofa - 330} y={FEET - 260} width={70} height={220} rx={24} fill="#22867a" />
      <rect x={DEN.sofa + 260} y={FEET - 260} width={70} height={220} rx={24} fill="#22867a" />
    </g>
    <Window x={DEN.win - 280} y={150} w={560} h={380} sky={SKY[time]}>
      <g {...O}>
        <rect x={DEN.win - 280} y={150 + 300} width={560} height={80} fill="#d9c7a0" stroke="none" />
        <path d={`M ${DEN.win + 140} ${530} L ${DEN.win + 150} ${260}`} strokeWidth={10} stroke="#8a6a3a" />
        {[-60, -20, 20, 60, 100].map((a) => (
          <path key={a} d={`M ${DEN.win + 150} ${260} q ${a} -30 ${a * 1.6} 20`} fill="none" stroke="#4f9d69" strokeWidth={10} />
        ))}
        <path d={`M ${DEN.win - 160} ${530} L ${DEN.win - 160} ${300}`} strokeWidth={6} />
        <circle cx={DEN.win - 160} cy={292} r={14} fill="#ffe58a" />
      </g>
    </Window>
    <g {...O}>
      <path d={`M ${DEN.pinball - 220} ${FEET - 420} L ${DEN.pinball + 220} ${FEET - 360} L ${DEN.pinball + 220} ${FEET - 300} L ${DEN.pinball - 220} ${FEET - 300} Z`} fill="#c0392b" />
      <rect x={DEN.pinball + 150} y={FEET - 760} width={110} height={400} rx={12} fill="#2d2f45" />
      <rect x={DEN.pinball + 164} y={FEET - 740} width={82} height={150} rx={8} fill="#ffe58a" />
      {[-180, 180].map((dx) => (
        <rect key={dx} x={DEN.pinball + dx - 10} y={FEET - 300} width={20} height={300} fill="#2d2f45" />
      ))}
      <circle cx={DEN.pinball - 40} cy={FEET - 386} r={12} fill="#c9ced6" />
    </g>
    <Sign x={DEN.pinball + 40} y={FEET - 820} t={score} size={26} />
    {children}
  </g>
);

// =================================================================== 8. OCEAN (Ch 3 animals)
/** World 3600: bright sky with a spiral of rising warm air (frigatebird thermal), sea from y 640 down. */
export const OCEAN_W = 3600;
export const OCEAN = { sea: 640, thermal: 2600, dolphin: 1100 } as const;
export const Ocean: React.FC<Kids & { readonly t?: number }> = ({ children, t = 0 }) => (
  <g>
    <rect x={-80} y={-80} width={OCEAN_W + 160} height={OCEAN.sea + 80} fill="#bfe6f5" stroke="none" />
    <circle cx={3200} cy={170} r={70} fill="#ffd75e" {...O} />
    {[0, 1, 2, 3].map((k) => (
      <ellipse key={k} cx={OCEAN.thermal} cy={520 - k * 110} rx={240 - k * 30} ry={34} fill="none" stroke="#f6b98a" strokeWidth={4} strokeDasharray="18 14" opacity={0.8} />
    ))}
    <rect x={-80} y={OCEAN.sea} width={OCEAN_W + 160} height={1160 - OCEAN.sea} fill="#5aa9d6" stroke="none" />
    <path d={`M -80 ${OCEAN.sea} ${Array.from({ length: 40 }, (_, k) => `q 50 ${k % 2 ? 16 : -16} 100 0`).join(" ")}`} fill="none" {...O} transform={`translate(${-(t * 40) % 200} 0)`} />
    <rect x={-80} y={880} width={OCEAN_W + 160} height={300} fill="#4a96c4" stroke="none" />
    {children}
  </g>
);

// =================================================================== 9. NIGHT ROAD (Ch 3 microsleeps)
/** World 3600: a calm night highway (side view), dashed centre line, a few roadside lamps, the moon. */
export const ROAD_W = 3600;
export const ROAD = { road: 720, car: 900 } as const;
/** `dawn`: the same road at sunrise (Ch 1 Tuesday 7 AM): bright peach sky, sun instead of moon, green hills, lamps off. */
export const NightRoad: React.FC<Kids & { readonly dawn?: boolean }> = ({ children, dawn = false }) => (
  <g>
    <rect x={-80} y={-80} width={ROAD_W + 160} height={ROAD.road + 80} fill={dawn ? "#ffd9a8" : "#5a6aa0"} stroke="none" />
    {dawn && <rect x={-80} y={-80} width={ROAD_W + 160} height={360} fill="#bfe6f5" opacity={0.7} stroke="none" />}
    <circle cx={2900} cy={dawn ? 330 : 200} r={70} fill={dawn ? "#ffd75e" : "#f6f1d3"} {...O} />
    {!dawn &&
      [300, 900, 1600, 2300, 3100].map((x, i) => (
        <circle key={x} cx={x} cy={120 + (i % 3) * 70} r={4} fill="#f6f1d3" />
      ))}
    <path d={`M -80 ${ROAD.road} Q 900 ${ROAD.road - 180} 1800 ${ROAD.road - 40} T ${ROAD_W + 80} ${ROAD.road - 60} L ${ROAD_W + 80} ${ROAD.road} Z`} fill={dawn ? "#8fc59a" : "#46558a"} stroke="none" />
    <rect x={-80} y={ROAD.road} width={ROAD_W + 160} height={260} fill="#6b7280" {...O} />
    <path d={`M -80 ${ROAD.road + 130} L ${ROAD_W + 80} ${ROAD.road + 130}`} stroke="#ffe58a" strokeWidth={8} strokeDasharray="60 50" />
    <rect x={-80} y={ROAD.road + 260} width={ROAD_W + 160} height={200} fill="#5c7a5a" stroke="none" />
    {[500, 1500, 2500, 3400].map((x) => (
      <g key={x} {...O}>
        <path d={`M ${x} ${ROAD.road} L ${x} ${ROAD.road - 300} L ${x + 60} ${ROAD.road - 300}`} fill="none" strokeWidth={6} />
        {!dawn && <circle cx={x + 60} cy={ROAD.road - 290} r={40} fill="#fff3b0" opacity={0.45} stroke="none" />}
        <circle cx={x + 60} cy={ROAD.road - 290} r={14} fill={dawn ? "#e9e4d0" : "#ffe58a"} />
      </g>
    ))}
    {children}
  </g>
);
/** A small car, side view; wheels on y. */
export const Car: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string; readonly facing?: 1 | -1 }> = ({ x, y, s = 1, c = PAL.blue, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O}>
    <path d="M -200 -40 L -200 -110 L -120 -120 L -60 -190 L 80 -190 L 140 -120 L 200 -110 L 210 -40 Z" fill={c} />
    <path d="M -50 -176 L 70 -176 L 118 -124 L -100 -124 Z" fill={PAL.skyLight} />
    <path d="M 10 -176 L 10 -124" />
    <circle cx={-120} cy={-30} r={38} fill="#2d2f45" />
    <circle cx={120} cy={-30} r={38} fill="#2d2f45" />
    <circle cx={-120} cy={-30} r={14} fill="#c9ced6" />
    <circle cx={120} cy={-30} r={14} fill="#c9ced6" />
    <path d="M 206 -96 L 260 -110 L 260 -70 Z" fill="#fff3b0" opacity={0.7} stroke="none" />
  </g>
);

// =================================================================== 10. BOLOGNA CLINIC, 1986 (Ch 7) — gentle, warm
/** World 3200: a calm clinic room at night (bed, a simple monitor, a chair) + a window onto an arcaded street with a
 *  lantern; a family-tree paper on the wall. */
export const CLINIC_W = 3200;
export const CLINIC = { tree: 600, bed: 1500, mon: 2050, win: 2650 } as const;
export const Clinic: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall x={0} w={CLINIC_W} c="#f4ead8" />
    <Floor x={0} w={CLINIC_W} c="#d8c6a6" />
    <g {...O}>
      <rect x={CLINIC.tree - 230} y={200} width={460} height={380} rx={10} fill={PAL.paper} />
      <path d={`M ${CLINIC.tree} 260 L ${CLINIC.tree} 330 M ${CLINIC.tree - 140} 330 L ${CLINIC.tree + 140} 330 M ${CLINIC.tree - 140} 330 L ${CLINIC.tree - 140} 400 M ${CLINIC.tree} 330 L ${CLINIC.tree} 400 M ${CLINIC.tree + 140} 330 L ${CLINIC.tree + 140} 400 M ${CLINIC.tree - 140} 450 L ${CLINIC.tree - 140} 500 M ${CLINIC.tree + 140} 450 L ${CLINIC.tree + 140} 500`} strokeWidth={3} />
      {[
        [CLINIC.tree, 250],
        [CLINIC.tree - 140, 425],
        [CLINIC.tree, 425],
        [CLINIC.tree + 140, 425],
        [CLINIC.tree - 140, 525],
        [CLINIC.tree + 140, 525],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={22} fill={i === 2 || i === 4 ? "#c9ced6" : PAL.sky} />
      ))}
    </g>
    <Bed x={CLINIC.bed} y={FEET} w={780} sheet="#cfe0ea" frame="#9aa3ad" />
    <Monitor x={CLINIC.mon} y={FEET - 260} w={220} h={140} screen="#1f2b3a">
      <path d="M 10 70 L 70 70 L 85 40 L 100 100 L 115 70 L 210 70" fill="none" stroke="#7fe0b0" strokeWidth={4} />
    </Monitor>
    <Table x={CLINIC.mon} top={FEET - 260} w={300} c="#c9ced6" />
    <Window x={CLINIC.win - 230} y={170} w={460} h={360} sky={SKY.night}>
      <g {...O}>
        <rect x={CLINIC.win - 230} y={330} width={460} height={200} fill="#c9754f" stroke="none" />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M ${CLINIC.win - 200 + k * 150} 530 L ${CLINIC.win - 200 + k * 150} 420 Q ${CLINIC.win - 130 + k * 150} 360 ${CLINIC.win - 60 + k * 150} 420 L ${CLINIC.win - 60 + k * 150} 530`} fill="#8a4f35" />
        ))}
        <circle cx={CLINIC.win + 160} cy={300} r={16} fill="#ffe58a" />
      </g>
    </Window>
    <WallClock x={CLINIC.bed + 300} y={240} r={56} h={3} m={10} />
    {children}
  </g>
);

// =================================================================== 11. PAPER WORLD MAP (turn)
/** 1920 × 1080 paper map, real Natural Earth land (worldLand.ts, 10 px/deg, 3600 × 1700) scaled to fit. `pins` in lon/lat. */
export const mapPx = (lon: number, lat: number) => ({ x: 60 + ((lon + 180) * 10) * (1800 / 3600), y: 110 + ((85 - lat) * 10) * (1800 / 3600) });
export const WorldMap: React.FC<Kids & { readonly pins?: readonly { readonly lon: number; readonly lat: number; readonly label: string; readonly on?: number; readonly dx?: number; readonly dy?: number }[] }> = ({ children, pins = [] }) => (
  <g>
    <rect x={-80} y={-80} width={2080} height={1240} fill="#f6efdc" stroke="none" />
    <rect x={40} y={90} width={1840} height={900} rx={24} fill="#d9eef3" {...O} />
    <g transform="translate(60 110) scale(0.5)">
      {WORLD_LAND.map((d, i) => (
        <path key={i} d={d} fill="#f2dfb4" stroke="#b39b6b" strokeWidth={2.4} />
      ))}
    </g>
    {pins.map((p) => {
      const { x, y } = mapPx(p.lon, p.lat);
      const o = p.on ?? 1;
      const lx = x + 16 + (p.dx ?? 0);
      const ly = y - 70 + (p.dy ?? 0);
      return (
        <g key={p.label} opacity={o}>
          {(p.dx || p.dy) && <path d={`M ${x} ${y - 40} L ${lx + (p.dx && p.dx < 0 ? p.label.length * 15 + 24 : 0)} ${ly + 20}`} {...O} strokeWidth={1.6} />}
          <path d={`M ${x} ${y} L ${x - 14} ${y - 34} A 16 16 0 1 1 ${x + 14} ${y - 34} Z`} fill={PAL.coral} {...O} />
          <circle cx={x} cy={y - 40} r={6} fill={PAL.paper} {...O} />
          <rect x={lx} y={ly} width={p.label.length * 15 + 24} height={40} rx={8} fill={PAL.paper} {...O} />
          <Txt x={lx + 12} y={ly + 29} t={p.label} size={22} anchor="start" />
        </g>
      );
    })}
    {children}
  </g>
);

/** Inflatable swim ring (the host floats on it in the ocean set); centre at (x, y). */
export const FloatRing: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <ellipse cx={0} cy={0} rx={120} ry={34} fill={PAL.coral} />
    <ellipse cx={0} cy={-4} rx={62} ry={14} fill="#5aa9d6" />
    {[-90, 0, 90].map((dx) => (
      <path key={dx} d={`M ${dx - 14} ${dx === 0 ? 26 : 16} L ${dx + 14} ${dx === 0 ? 26 : 16}`} stroke={PAL.paper} strokeWidth={12} />
    ))}
  </g>
);
