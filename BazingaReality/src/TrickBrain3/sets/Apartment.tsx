// THE APARTMENT — one wide side-view cutaway home (world APT_W = 7800 x 1080, floor at FLOOR_Y = 950).
//
// Left -> right:  PARK 0–1280 (outdoors: trees, bench, path) · brick front wall 1280–1640 with the FRONT DOOR at 1460 ·
// HALL 1640–2400 (coat hooks, shoe rack, chest of drawers) · OFFICE 2400–4320 (the v1/v2 HomeOffice desk, monitor,
// wall clock, bookshelf, window) · KITCHEN 4320–5500 (coffee machine, cookie jar, dishwasher, fridge) ·
// LIVING ROOM 5500–6800 (sofa, TV, wall socket + plug, floor lamp) · BEDROOM 6800–7800 (bed with pillow, nightstand).
// Each room has its own bright wall colour; cut-through walls with open doorways sit between rooms, so a GLIDE
// (a SafeShot pan along x) reads as moving through one home.
//
// GLIDE / camera limits (camera-inside-set rule; use SafeShot from ../view with worldW = APT_W, which clamps for you):
//   zoom 1.0 -> fx 880..6920, fy 460..620      zoom 1.3 -> fx 658..7142, fy 335..745
//   zoom 1.5 -> fx 560..7240, fy 280..800      zoom 1.8 -> fx 453..7347
// So the park and the bedroom are only fully centred at zoom >= ~1.5; at zoom 1 their views include the neighbour room.
// Never use zoom < 1. A glide across the whole home at zoom 1 takes ~2.5–4 s per room to read smoothly.
// Ready framings: APT_VIEW.<room> (already inside the limits).
//
// Children are drawn in front, in world coordinates (Hero's feet on FLOOR_Y; Hero scale ~1.6–1.9).
import React from "react";
import { Bench } from "../../ExtremeWealth/lib/props";
import { Bush } from "../../ExtremeWealth/lib/props5";
import { Steam } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, H, INK, RED, TITLE_FONT, W, WHITE } from "../../ExtremeWealth/lib/theme";
import { ease } from "../../WhenYouDie/lib/camera";
import { CHAIR_X, DESK_TOP, DESK_X, HomeOffice, MON_S, MON_X } from "../../TrickBrain/lib/sets";
import { BigBed, Cookie, Drawers, Socket, Sofa } from "../../TrickBrain/part4/props";
import { BRICK, SKY, WALL_BEDROOM, WALL_CUT, WALL_HALL, WALL_KITCHEN, WALL_LIVING, WALL_OFFICE } from "../palette";
import { camLimits, useSid } from "../view";

export const APT_W = 7800;
export const CEILING_Y = 60;
export const DOOR_TOP = 380; // top of the open doorways between rooms

export type RoomId = "park" | "hall" | "office" | "kitchen" | "living" | "bedroom";
export const ROOMS: Record<RoomId, { readonly x0: number; readonly x1: number; readonly cx: number }> = {
  park: { x0: 0, x1: 1280, cx: 640 },
  hall: { x0: 1640, x1: 2400, cx: 2020 },
  office: { x0: 2400, x1: 4320, cx: 3360 },
  kitchen: { x0: 4320, x1: 5500, cx: 4910 },
  living: { x0: 5500, x1: 6800, cx: 6150 },
  bedroom: { x0: 6800, x1: 7800, cx: 7300 },
};
// Cut walls between rooms (centre x); the front wall is 1280–1640 with the door centred at FRONT_DOOR_X
export const WALLS = [2400, 4320, 5500, 6800] as const;
export const FRONT_DOOR_X = 1460;
export const FRONT_DOOR = { x0: 1330, x1: 1590, top: 450 } as const;

const OX = ROOMS.office.x0;
export const OFFICE = {
  x0: OX,
  deskX: OX + DESK_X, // 3580; desk top at deskTop
  deskTop: DESK_TOP, // 650
  chairX: OX + CHAIR_X, // 3160
  // Hero sitting at the desk: <Hero x={OFFICE.heroX} y={FLOOR_Y} scale={1.6} sitting facing={1} />
  heroX: OX + 800,
  monitor: { x: OX + MON_X, y: DESK_TOP - 190, s: MON_S },
  // the monitor's screen in world coordinates (for ScreenThrough via rectOnScreen)
  screen: { x: OX + MON_X - 380 * MON_S, y: DESK_TOP - 190 - 245 * MON_S, w: 760 * MON_S, h: 440 * MON_S, rx: 16 * MON_S },
  clock: { x: OX + 980, y: 220, r: 70 },
  window: { x: OX + 360, y: 310 },
  shelf: { x: OX + 1680, y: 200 },
} as const;

export const HALL = { hooksX: 1800, shoeRackX: 1820, drawersX: 2250, drawersTop: FLOOR_Y - 330, pictureX: 2120 } as const;
export const KITCHEN = { counterTop: 630, coffeeX: 4470, cookieJarX: 4985, dishwasherX: 4860, fridgeX: 5290, cabinetsY: 170 } as const;
export const LIVING = {
  sofaX: 5950,
  sofaSeatY: FLOOR_Y - 170,
  lampX: 5620,
  tvX: 6420,
  // TV screen in world coordinates (16:9); `tvScreen` children are 1920x1080 frame coordinates scaled into it
  tvScreen: { x: 6256, y: 536, w: 328, h: 184.5, rx: 6 },
  socket: { x: 6690, y: 872 },
} as const;
const BED_S = 0.75;
export const BEDROOM = { bedX: 7420, bedS: BED_S, pillow: { x: 7420 - 325 * BED_S, y: FLOOR_Y - 230 * BED_S }, nightstandX: 6920, windowX: 7420 } as const;
export const PARK = { benchX: 640, trees: [250, 1070], pathY: FLOOR_Y, sunX: 330 } as const;

// Ready camera framings [zoom, fx, fy] per room, clamped inside the set
const view = (z: number, fx: number, fy: number) => {
  const l = camLimits(z, APT_W);
  return [z, Math.min(l.maxX, Math.max(l.minX, fx)), Math.min(l.maxY, Math.max(l.minY, fy))] as const;
};
export const APT_VIEW = {
  park: view(1.5, 640, 600),
  parkWide: view(1, 880, 540),
  door: view(1.4, FRONT_DOOR_X, 600),
  hall: view(1.3, 2020, 580),
  office: view(1, 3360, 540),
  officeDesk: view(1.35, 3380, 560),
  monitor: view(2.2, OFFICE.monitor.x, OFFICE.monitor.y - 20),
  kitchen: view(1.1, 4910, 540),
  living: view(1.1, 6150, 540),
  tv: view(1.6, LIVING.tvX - 120, 640),
  bedroom: view(1.5, 7300, 600),
} as const;

export interface ApartmentProps {
  readonly now: number;
  // FRONT DOOR 0 closed .. 1 open
  readonly frontDoor?: number;
  // OFFICE: monitor content in monitor-local coordinates (x -380..380, y -245..195; default desktop icons),
  // or `officeScreenFrame` in 1920x1080 frame coordinates (cover-fitted + clipped; matches ScreenThrough)
  readonly officeScreen?: React.ReactNode;
  readonly officeScreenFrame?: React.ReactNode;
  readonly screenColor?: string;
  readonly iconsOrder?: number;
  // wall clock in hours (9.5 = 9:30)
  readonly clock?: number;
  readonly deskLamp?: boolean;
  readonly chair?: boolean;
  // HALL chest of drawers: top drawer open 0..1 and what is in it (drawer-local coords, drawer centre ~ (0, -268))
  readonly hallDrawer?: number;
  readonly hallDrawerChildren?: React.ReactNode;
  // KITCHEN
  readonly dishwasherOpen?: number;
  readonly cookieJarOpen?: number;
  readonly coffee?: boolean;
  // LIVING ROOM: TV brightness 0..1 and content (1920x1080 coords), plug pulled 0..1, golden sofa glow 0..1
  readonly tvOn?: number;
  readonly tvScreen?: React.ReactNode;
  readonly unplug?: number;
  readonly sofaGlow?: number;
  // 0..1 slides furniture to new spots (S6 teaser "the rooms rearrange"): sofa, floor lamp, shoe rack, nightstand
  readonly rearrange?: number;
  // drawn on the walls behind the furniture (posters, signs), world coordinates
  readonly back?: React.ReactNode;
  readonly children?: React.ReactNode;
}

const RoomWall: React.FC<{ readonly x0: number; readonly x1: number; readonly c: readonly [string, string]; readonly id: string }> = ({ x0, x1, c, id }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={c[0]} />
        <stop offset="100%" stopColor={c[1]} />
      </linearGradient>
    </defs>
    <rect x={x0} y={-200} width={x1 - x0} height={FLOOR_Y + 200} fill={`url(#${id})`} stroke="none" />
    {/* skirting board */}
    <rect x={x0} y={FLOOR_Y - 24} width={x1 - x0} height={24} fill={WHITE} stroke="none" opacity={0.75} />
  </g>
);

const RoomFloor: React.FC<{ readonly x0: number; readonly x1: number; readonly color: string; readonly stripe: string; readonly tiles?: boolean }> = ({ x0, x1, color, stripe, tiles }) => (
  <g>
    <rect x={x0} y={FLOOR_Y} width={x1 - x0} height={H - FLOOR_Y + 200} fill={color} stroke="none" />
    {tiles
      ? new Array(Math.ceil((x1 - x0) / 70)).fill(true).map((_, i) => (
          <rect key={i} x={x0 + i * 70} y={FLOOR_Y + (i % 2) * 45} width={70} height={45} fill={stripe} stroke="none" />
        ))
      : [34, 96].map((dy) => <rect key={dy} x={x0} y={FLOOR_Y + dy} width={x1 - x0} height={9} fill={stripe} stroke="none" />)}
  </g>
);

const PendantLamp: React.FC<{ readonly x: number; readonly color?: string }> = ({ x, color = GOLD }) => (
  <g>
    <path d={`M ${x} ${CEILING_Y} L ${x} 130`} strokeWidth={5} />
    <path d={`M ${x - 46} 170 Q ${x} 100 ${x + 46} 170 Z`} fill={color} strokeWidth={6} />
    <circle cx={x} cy={176} r={10} fill="#fff8c2" strokeWidth={4} />
  </g>
);

// Cut wall between two rooms, with an open doorway below DOOR_TOP
const CutWall: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <rect x={x - 26} y={-200} width={52} height={DOOR_TOP + 200} fill={WALL_CUT} strokeWidth={6} />
    <rect x={x - 40} y={DOOR_TOP - 6} width={80} height={22} rx={5} fill="#a1887f" strokeWidth={5} />
    <path d={`M ${x - 26} ${DOOR_TOP + 16} L ${x - 26} ${FLOOR_Y} M ${x + 26} ${DOOR_TOP + 16} L ${x + 26} ${FLOOR_Y}`} strokeWidth={8} stroke="#a1887f" />
  </g>
);

const Shoe: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly flip?: boolean }> = ({ x, y, c, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M -40 0 L -40 -30 Q -30 -42 -10 -36 L 10 -22 Q 40 -20 44 0 Z" fill={c} strokeWidth={5} />
    <path d="M -44 0 L 46 0" strokeWidth={8} stroke={WHITE} />
  </g>
);

export const Apartment: React.FC<ApartmentProps> = ({
  now,
  frontDoor = 0,
  officeScreen,
  officeScreenFrame,
  screenColor,
  iconsOrder = 0,
  clock = 9,
  deskLamp = true,
  chair = true,
  hallDrawer = 0,
  hallDrawerChildren,
  dishwasherOpen = 0,
  cookieJarOpen = 0,
  coffee = false,
  tvOn = 0,
  tvScreen,
  unplug = 0,
  sofaGlow = 0,
  rearrange = 0,
  back,
  children,
}) => {
  const id = useSid();
  const r = ease(Math.min(1, Math.max(0, rearrange)));
  const O = ROOMS.office;
  const tv = LIVING.tvScreen;
  const monFrameScale = Math.max(760 / W, 440 / H);
  const officeContent =
    officeScreenFrame !== undefined ? (
      <g>
        <defs>
          <clipPath id={`${id}mon`}>
            <rect x={-380} y={-245} width={760} height={440} rx={16} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id}mon)`}>
          <g transform={`translate(0 -25) scale(${monFrameScale}) translate(${-W / 2} ${-H / 2})`}>{officeScreenFrame}</g>
        </g>
      </g>
    ) : (
      officeScreen
    );
  return (
    <g>
      <defs>
        <clipPath id={`${id}office`}>
          <rect x={O.x0} y={-200} width={O.x1 - O.x0} height={H + 400} />
        </clipPath>
        <clipPath id={`${id}tv`}>
          <rect x={tv.x} y={tv.y} width={tv.w} height={tv.h} rx={tv.rx} />
        </clipPath>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKY[0]} />
          <stop offset="100%" stopColor={SKY[1]} />
        </linearGradient>
      </defs>

      {/* ---------- PARK ---------- */}
      <rect x={-200} y={-200} width={1700} height={FLOOR_Y + 200} fill={`url(#${id}sky)`} stroke="none" />
      <circle cx={PARK.sunX} cy={170} r={72} fill="#fff1a8" stroke="none" />
      <circle cx={PARK.sunX} cy={170} r={100} fill="#fff1a8" stroke="none" opacity={0.35} />
      {[0, 1, 2].map((i) => {
        const cx = ((now * 14 + i * 520) % 1700) - 150;
        return (
          <g key={i} transform={`translate(${cx} ${110 + (i % 2) * 80})`}>
            <ellipse rx={100} ry={34} fill={WHITE} stroke="none" opacity={0.95} />
            <ellipse cx={44} cy={-22} rx={56} ry={32} fill={WHITE} stroke="none" opacity={0.95} />
          </g>
        );
      })}
      <path d={`M -200 780 Q 300 650 700 760 T 1500 740 L 1500 ${FLOOR_Y} L -200 ${FLOOR_Y} Z`} fill="#a8e08c" stroke="none" />
      {PARK.trees.map((tx, i) => (
        <g key={tx}>
          <rect x={tx - 24} y={560} width={48} height={FLOOR_Y - 560} fill="#8a5a3c" strokeWidth={6} />
          <circle cx={tx} cy={500 - i * 20} r={140} fill="#4caf50" strokeWidth={7} />
          <circle cx={tx - 85} cy={570 - i * 20} r={85} fill="#43a047" strokeWidth={6} />
          <circle cx={tx + 90} cy={575 - i * 20} r={80} fill="#43a047" strokeWidth={6} />
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={tx - 50 + k * 50} cy={470 + (k % 2) * 60 - i * 20} r={11} fill={RED} strokeWidth={3} />
          ))}
        </g>
      ))}
      <Bush x={880} s={0.8} />
      <Bench x={PARK.benchX} />
      <rect x={-200} y={FLOOR_Y} width={1500} height={H - FLOOR_Y + 200} fill="#7cc36a" stroke="none" />
      <rect x={-200} y={FLOOR_Y} width={1500} height={36} fill="#f3d9a4" stroke="none" />
      {[80, 420, 980, 1180].map((fx, i) => (
        <g key={fx}>
          <path d={`M ${fx} ${FLOOR_Y} L ${fx} ${FLOOR_Y - 40}`} stroke="#2f9e44" strokeWidth={5} />
          <circle cx={fx} cy={FLOOR_Y - 46} r={11} fill={["#ff6b9a", GOLD, "#b28cff", WHITE][i]} strokeWidth={4} />
        </g>
      ))}

      {/* ---------- ROOM WALLS + FLOORS ---------- */}
      <RoomWall x0={ROOMS.hall.x0 - 30} x1={ROOMS.hall.x1} c={WALL_HALL} id={`${id}wh`} />
      <RoomFloor x0={1280} x1={ROOMS.hall.x1} color="#d9b48a" stripe="#c49d72" />
      <g clipPath={`url(#${id}office)`}>
        <g transform={`translate(${O.x0} 0)`}>
          <HomeOffice wall={WALL_OFFICE} clock={clock} iconsOrder={iconsOrder} lamp={deskLamp} chair={chair} screen={officeContent} screenColor={screenColor} />
        </g>
      </g>
      <RoomWall x0={ROOMS.kitchen.x0} x1={ROOMS.kitchen.x1} c={WALL_KITCHEN} id={`${id}wk`} />
      <RoomFloor x0={ROOMS.kitchen.x0} x1={ROOMS.kitchen.x1} color="#ffffff" stripe="#9ad8e8" tiles />
      <RoomWall x0={ROOMS.living.x0} x1={ROOMS.living.x1} c={WALL_LIVING} id={`${id}wl`} />
      <RoomFloor x0={ROOMS.living.x0} x1={ROOMS.living.x1} color="#c08f63" stripe="#a97a50" />
      <RoomWall x0={ROOMS.bedroom.x0} x1={ROOMS.bedroom.x1 + 30} c={WALL_BEDROOM} id={`${id}wb`} />
      <RoomFloor x0={ROOMS.bedroom.x0} x1={APT_W + 300} color="#f59ab9" stripe="#ec82a6" />
      <path d={`M 1280 ${FLOOR_Y} L ${APT_W + 300} ${FLOOR_Y}`} strokeWidth={6} />
      {back}

      {/* ---------- HALL ---------- */}
      <g>
        {/* coat hooks */}
        <rect x={HALL.hooksX - 110} y={330} width={220} height={22} rx={6} fill="#b06a3b" strokeWidth={5} />
        <path d={`M ${HALL.hooksX - 60} 352 Q ${HALL.hooksX - 120} 420 ${HALL.hooksX - 100} 560 L ${HALL.hooksX - 10} 560 Q ${HALL.hooksX} 430 ${HALL.hooksX - 60} 352 Z`} fill="#ffb02e" strokeWidth={6} />
        <path d={`M ${HALL.hooksX + 50} 352 Q ${HALL.hooksX + 10} 380 ${HALL.hooksX + 30} 410 L ${HALL.hooksX + 90} 410 Q ${HALL.hooksX + 100} 380 ${HALL.hooksX + 50} 352 Z`} fill="#4aa3ff" strokeWidth={5} />
        {/* framed picture */}
        <rect x={HALL.pictureX - 90} y={230} width={180} height={140} rx={8} fill="#fff7e0" strokeWidth={7} />
        <circle cx={HALL.pictureX + 30} cy={275} r={22} fill={GOLD} strokeWidth={4} />
        <path d={`M ${HALL.pictureX - 80} 360 L ${HALL.pictureX - 20} 300 L ${HALL.pictureX + 30} 340 L ${HALL.pictureX + 80} 310 L ${HALL.pictureX + 80} 360 Z`} fill="#7bc47f" strokeWidth={4} />
        {/* rug */}
        <ellipse cx={1980} cy={FLOOR_Y + 40} rx={250} ry={26} fill="#ff8a3d" strokeWidth={5} opacity={0.9} />
        {/* shoe rack */}
        <g transform={`translate(${HALL.shoeRackX + 120 * r} 0)`}>
          <rect x={-110} y={FLOOR_Y - 130} width={220} height={14} rx={4} fill="#b06a3b" strokeWidth={4} />
          <rect x={-110} y={FLOOR_Y - 60} width={220} height={14} rx={4} fill="#b06a3b" strokeWidth={4} />
          <path d={`M -100 ${FLOOR_Y - 130} L -100 ${FLOOR_Y} M 100 ${FLOOR_Y - 130} L 100 ${FLOOR_Y}`} strokeWidth={8} stroke="#8a5a3c" />
          <Shoe x={-50} y={FLOOR_Y - 130} c={RED} />
          <Shoe x={45} y={FLOOR_Y - 130} c={RED} />
          <Shoe x={-45} y={FLOOR_Y - 60} c="#4aa3ff" flip />
          <Shoe x={50} y={FLOOR_Y - 60} c="#4aa3ff" flip />
        </g>
        <Drawers x={HALL.drawersX} open={hallDrawer}>
          {hallDrawerChildren}
        </Drawers>
        <PendantLamp x={2010} color="#ff6b9a" />
      </g>

      {/* ---------- KITCHEN ---------- */}
      <g>
        {/* backsplash tiles */}
        <rect x={4360} y={380} width={720} height={KITCHEN.counterTop - 380} fill="#f4fdff" stroke="none" />
        {new Array(10).fill(true).map((_, i) => (
          <path key={`v${i}`} d={`M ${4360 + i * 72} 380 L ${4360 + i * 72} ${KITCHEN.counterTop}`} stroke="#bfe9f3" strokeWidth={4} />
        ))}
        {[440, 500, 560].map((y) => (
          <path key={y} d={`M 4360 ${y} L 5080 ${y}`} stroke="#bfe9f3" strokeWidth={4} />
        ))}
        {/* upper cabinets */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={4380 + i * 230} y={KITCHEN.cabinetsY} width={220} height={190} rx={10} fill="#ffd166" strokeWidth={6} />
            <circle cx={4380 + i * 230 + (i % 2 ? 30 : 190)} cy={KITCHEN.cabinetsY + 150} r={8} fill={INK} />
          </g>
        ))}
        {/* base cabinets + counter */}
        <rect x={4360} y={KITCHEN.counterTop + 30} width={720} height={FLOOR_Y - KITCHEN.counterTop - 30} fill="#ffd166" strokeWidth={6} />
        <rect x={4380} y={KITCHEN.counterTop + 60} width={170} height={220} rx={8} fill="#ffe08a" strokeWidth={5} />
        <rect x={4570} y={KITCHEN.counterTop + 60} width={170} height={220} rx={8} fill="#ffe08a" strokeWidth={5} />
        {/* dishwasher */}
        <g>
          <rect x={KITCHEN.dishwasherX - 100} y={KITCHEN.counterTop + 46} width={200} height={FLOOR_Y - KITCHEN.counterTop - 58} rx={8} fill="#5b6472" strokeWidth={6} />
          {dishwasherOpen > 0.02 &&
            [0, 1].map((k) => (
              <g key={k}>
                <path d={`M ${KITCHEN.dishwasherX - 85} ${KITCHEN.counterTop + 140 + k * 100} L ${KITCHEN.dishwasherX + 85} ${KITCHEN.counterTop + 140 + k * 100}`} stroke="#c9d1db" strokeWidth={6} />
                {[-60, -20, 20, 60].map((px) => (
                  <ellipse key={px} cx={KITCHEN.dishwasherX + px} cy={KITCHEN.counterTop + 110 + k * 100} rx={12} ry={30} fill={WHITE} strokeWidth={4} />
                ))}
              </g>
            ))}
          <g transform={`translate(0 ${FLOOR_Y - 12}) scale(1 ${1 - 0.86 * Math.min(1, dishwasherOpen)}) translate(0 ${-(FLOOR_Y - 12)})`}>
            <rect x={KITCHEN.dishwasherX - 100} y={KITCHEN.counterTop + 46} width={200} height={FLOOR_Y - KITCHEN.counterTop - 58} rx={8} fill="#dfe6ee" strokeWidth={6} />
            <rect x={KITCHEN.dishwasherX - 70} y={KITCHEN.counterTop + 64} width={140} height={20} rx={8} fill="#9aa7b5" strokeWidth={4} />
          </g>
        </g>
        <rect x={4340} y={KITCHEN.counterTop} width={760} height={34} rx={6} fill="#ff7a59" strokeWidth={6} />
        {/* coffee machine */}
        <g>
          <rect x={KITCHEN.coffeeX - 70} y={KITCHEN.counterTop - 190} width={140} height={190} rx={14} fill="#e8372c" strokeWidth={6} />
          <rect x={KITCHEN.coffeeX - 50} y={KITCHEN.counterTop - 110} width={100} height={110} fill="#3a3a44" strokeWidth={5} />
          <circle cx={KITCHEN.coffeeX + 34} cy={KITCHEN.counterTop - 156} r={10} fill={coffee ? "#7bff8a" : WHITE} strokeWidth={4} />
          <rect x={KITCHEN.coffeeX - 26} y={KITCHEN.counterTop - 54} width={52} height={54} rx={6} fill={WHITE} strokeWidth={5} />
          {coffee && <Steam x={KITCHEN.coffeeX} y={KITCHEN.counterTop - 60} now={now} start={0} />}
        </g>
        {/* cookie jar */}
        <g>
          <rect x={KITCHEN.cookieJarX - 70} y={KITCHEN.counterTop - 150} width={140} height={150} rx={30} fill="#e9fbff" fillOpacity={0.9} strokeWidth={6} />
          <Cookie x={KITCHEN.cookieJarX - 25} y={KITCHEN.counterTop - 40} s={0.5} />
          <Cookie x={KITCHEN.cookieJarX + 28} y={KITCHEN.counterTop - 50} s={0.5} />
          <Cookie x={KITCHEN.cookieJarX} y={KITCHEN.counterTop - 95} s={0.5} />
          <g transform={`translate(${KITCHEN.cookieJarX + 60 * cookieJarOpen} ${-80 * cookieJarOpen}) rotate(${20 * cookieJarOpen} 0 ${KITCHEN.counterTop - 160})`}>
            <rect x={-80} y={KITCHEN.counterTop - 172} width={160} height={28} rx={10} fill="#ff8fb1" strokeWidth={6} />
            <circle cx={0} cy={KITCHEN.counterTop - 182} r={14} fill="#ff8fb1" strokeWidth={5} />
          </g>
        </g>
        {/* fridge */}
        <rect x={KITCHEN.fridgeX - 150} y={330} width={300} height={FLOOR_Y - 330} rx={24} fill="#f4fbff" strokeWidth={7} />
        <path d={`M ${KITCHEN.fridgeX - 150} 540 L ${KITCHEN.fridgeX + 150} 540`} strokeWidth={6} />
        <rect x={KITCHEN.fridgeX - 120} y={420} width={14} height={80} rx={6} fill="#9aa7b5" strokeWidth={4} />
        <rect x={KITCHEN.fridgeX - 120} y={580} width={14} height={110} rx={6} fill="#9aa7b5" strokeWidth={4} />
        {[
          [KITCHEN.fridgeX + 40, 420, "#ff6b6b"],
          [KITCHEN.fridgeX + 90, 470, GOLD],
          [KITCHEN.fridgeX + 30, 620, "#4aa3ff"],
        ].map(([mx, my, c]) => (
          <circle key={`${mx}${my}`} cx={mx as number} cy={my as number} r={14} fill={c as string} strokeWidth={4} />
        ))}
        <PendantLamp x={4720} color="#4aa3ff" />
      </g>

      {/* ---------- LIVING ROOM ---------- */}
      <g>
        <rect x={5700} y={210} width={220} height={160} rx={10} fill="#fff7e0" strokeWidth={7} />
        <path d={`M 5720 350 L 5790 270 L 5840 320 L 5880 285 L 5900 350 Z`} fill="#ff8fb1" strokeWidth={4} />
        <rect x={6080} y={170} width={300} height={250} rx={12} fill="#bfe8ff" strokeWidth={8} />
        <path d={`M 6230 170 L 6230 420 M 6080 295 L 6380 295`} strokeWidth={6} />
        <ellipse cx={6050} cy={FLOOR_Y + 44} rx={380} ry={30} fill="#7b4bd6" strokeWidth={5} opacity={0.85} />
        {/* floor lamp */}
        <g transform={`translate(${LIVING.lampX + 300 * r} 0)`}>
          <path d={`M 0 ${FLOOR_Y} L 0 430`} strokeWidth={9} />
          <path d={`M -40 ${FLOOR_Y} L 40 ${FLOOR_Y}`} strokeWidth={10} />
          <path d="M -70 430 L 70 430 L 42 330 L -42 330 Z" fill={GOLD} strokeWidth={6} />
        </g>
        {/* sofa (+ glow) */}
        <g transform={`translate(${-160 * r} 0)`}>
          {sofaGlow > 0.01 && (
            <g opacity={sofaGlow}>
              <ellipse cx={LIVING.sofaX} cy={FLOOR_Y - 190} rx={420} ry={250} fill="#fff1a8" stroke="none" opacity={0.55 + 0.15 * Math.sin(now * 5)} />
              <ellipse cx={LIVING.sofaX} cy={FLOOR_Y - 190} rx={360} ry={200} fill="#ffe066" stroke="none" opacity={0.4} />
            </g>
          )}
          <Sofa x={LIVING.sofaX} w={600} color="#ff6b6b" />
        </g>
        {/* TV on a cabinet */}
        <rect x={LIVING.tvX - 170} y={800} width={340} height={FLOOR_Y - 800} rx={10} fill="#b06a3b" strokeWidth={6} />
        <rect x={LIVING.tvX - 150} y={830} width={140} height={90} rx={6} fill="#c98a4b" strokeWidth={4} />
        <rect x={LIVING.tvX + 10} y={830} width={140} height={90} rx={6} fill="#c98a4b" strokeWidth={4} />
        <rect x={LIVING.tvX - 20} y={760} width={40} height={40} fill="#3a3a44" strokeWidth={5} />
        <rect x={tv.x - 18} y={tv.y - 18} width={tv.w + 36} height={tv.h + 36} rx={16} fill="#2b2b33" strokeWidth={7} />
        <rect x={tv.x} y={tv.y} width={tv.w} height={tv.h} rx={tv.rx} fill="#3c4250" stroke="none" />
        {tvOn > 0 && (
          <g opacity={Math.min(1, tvOn)} clipPath={`url(#${id}tv)`}>
            <rect x={tv.x} y={tv.y} width={tv.w} height={tv.h} fill="#6fd3ff" stroke="none" />
            <g transform={`translate(${tv.x} ${tv.y}) scale(${tv.w / W})`}>
              {tvScreen ?? (
                <g>
                  <rect x={0} y={0} width={W} height={H} fill="#5ec8ff" stroke="none" />
                  <circle cx={1400} cy={300} r={160} fill="#fff1a8" stroke="none" />
                  <path d="M 0 800 Q 500 600 1000 780 T 1920 760 L 1920 1080 L 0 1080 Z" fill="#7bd389" stroke="none" />
                  <path d="M 860 380 L 860 700 L 1140 540 Z" fill={WHITE} strokeWidth={20} />
                </g>
              )}
            </g>
          </g>
        )}
        <rect x={tv.x} y={tv.y} width={tv.w} height={tv.h} rx={tv.rx} strokeWidth={5} />
        <Socket x={LIVING.socket.x} y={LIVING.socket.y} unplug={unplug} cableTo={[LIVING.tvX + 150, 790]} />
        <PendantLamp x={6150} color="#ff8fb1" />
      </g>

      {/* ---------- BEDROOM ---------- */}
      <g>
        <rect x={BEDROOM.windowX - 150} y={150} width={300} height={220} rx={12} fill="#9ed8ff" strokeWidth={8} />
        <circle cx={BEDROOM.windowX + 70} cy={210} r={30} fill="#fff1a8" stroke="none" />
        <path d={`M ${BEDROOM.windowX} 150 L ${BEDROOM.windowX} 370`} strokeWidth={6} />
        <path d={`M ${BEDROOM.windowX - 180} 140 Q ${BEDROOM.windowX - 150} 280 ${BEDROOM.windowX - 190} 400 L ${BEDROOM.windowX - 130} 400 Q ${BEDROOM.windowX - 110} 260 ${BEDROOM.windowX - 120} 140 Z`} fill="#b28cff" strokeWidth={5} />
        <path d={`M ${BEDROOM.windowX + 180} 140 Q ${BEDROOM.windowX + 150} 280 ${BEDROOM.windowX + 190} 400 L ${BEDROOM.windowX + 130} 400 Q ${BEDROOM.windowX + 110} 260 ${BEDROOM.windowX + 120} 140 Z`} fill="#b28cff" strokeWidth={5} />
        <BigBed x={BEDROOM.bedX} s={BED_S} />
        <g transform={`translate(${-40 * r} 0)`}>
          <rect x={BEDROOM.nightstandX - 60} y={FLOOR_Y - 190} width={120} height={190} rx={10} fill="#c98a4b" strokeWidth={6} />
          <circle cx={BEDROOM.nightstandX} cy={FLOOR_Y - 110} r={8} fill={INK} />
          <path d={`M ${BEDROOM.nightstandX} ${FLOOR_Y - 190} L ${BEDROOM.nightstandX} ${FLOOR_Y - 250}`} strokeWidth={7} />
          <path d={`M ${BEDROOM.nightstandX - 44} ${FLOOR_Y - 250} L ${BEDROOM.nightstandX + 44} ${FLOOR_Y - 250} L ${BEDROOM.nightstandX + 26} ${FLOOR_Y - 320} L ${BEDROOM.nightstandX - 26} ${FLOOR_Y - 320} Z`} fill="#ffd166" strokeWidth={6} />
        </g>
        <PendantLamp x={7300} color="#b28cff" />
      </g>

      {/* ---------- STRUCTURE: ceiling slab, cut walls, front wall + door, right outer wall ---------- */}
      <rect x={1280} y={-200} width={APT_W + 500 - 1280} height={CEILING_Y + 200} fill={WALL_CUT} stroke="none" />
      <path d={`M 1280 ${CEILING_Y} L ${APT_W + 300} ${CEILING_Y}`} strokeWidth={7} />
      <path d={`M 1240 ${CEILING_Y - 30} L 1280 ${CEILING_Y - 70} L 1680 ${CEILING_Y - 70} L 1680 ${CEILING_Y - 30}`} fill="#6d4c41" strokeWidth={6} />
      {WALLS.map((x) => (
        <CutWall key={x} x={x} />
      ))}
      {/* right outer wall */}
      <rect x={APT_W} y={-200} width={400} height={H + 400} fill={BRICK} strokeWidth={6} />
      {new Array(14).fill(true).map((_, i) => (
        <path key={i} d={`M ${APT_W} ${CEILING_Y + 70 * i} L ${APT_W + 400} ${CEILING_Y + 70 * i}`} stroke="#c4553b" strokeWidth={4} />
      ))}
      {/* front wall with the door */}
      <g>
        <rect x={1280} y={CEILING_Y} width={360} height={FLOOR_Y - CEILING_Y} fill={BRICK} strokeWidth={6} />
        {new Array(12).fill(true).map((_, i) => (
          <path key={i} d={`M 1280 ${CEILING_Y + 32 + 64 * i} L 1640 ${CEILING_Y + 32 + 64 * i}`} stroke="#c4553b" strokeWidth={4} />
        ))}
        {new Array(12).fill(true).map((_, i) =>
          [0, 1, 2].map((k) => (
            <path key={`${i}-${k}`} d={`M ${1320 + k * 120 + (i % 2) * 60} ${CEILING_Y + 32 + 64 * i} l 0 64`} stroke="#c4553b" strokeWidth={4} />
          )),
        )}
        {/* door opening: outdoors behind */}
        <rect x={FRONT_DOOR.x0} y={FRONT_DOOR.top} width={FRONT_DOOR.x1 - FRONT_DOOR.x0} height={FLOOR_Y - FRONT_DOOR.top} fill="#bfeaff" stroke="none" />
        <rect x={FRONT_DOOR.x0} y={FLOOR_Y - 110} width={FRONT_DOOR.x1 - FRONT_DOOR.x0} height={110} fill="#7cc36a" stroke="none" />
        <circle cx={FRONT_DOOR.x0 + 190} cy={FRONT_DOOR.top + 90} r={34} fill="#fff1a8" stroke="none" />
        <g transform={`translate(${FRONT_DOOR.x0} 0) scale(${1 - 0.86 * Math.min(1, frontDoor)} 1) translate(${-FRONT_DOOR.x0} 0)`}>
          <rect x={FRONT_DOOR.x0} y={FRONT_DOOR.top} width={FRONT_DOOR.x1 - FRONT_DOOR.x0} height={FLOOR_Y - FRONT_DOOR.top} fill="#16b3a6" strokeWidth={7} />
          <rect x={FRONT_DOOR.x0 + 40} y={FRONT_DOOR.top + 40} width={180} height={130} rx={10} fill="#bff3ee" strokeWidth={5} />
          <rect x={FRONT_DOOR.x0 + 40} y={FRONT_DOOR.top + 220} width={180} height={190} rx={10} fill="#12a39a" strokeWidth={5} />
          <circle cx={FRONT_DOOR.x1 - 30} cy={FRONT_DOOR.top + 270} r={13} fill={GOLD} strokeWidth={4} />
        </g>
        <path d={`M ${FRONT_DOOR.x0} ${FLOOR_Y} L ${FRONT_DOOR.x0} ${FRONT_DOOR.top} L ${FRONT_DOOR.x1} ${FRONT_DOOR.top} L ${FRONT_DOOR.x1} ${FLOOR_Y}`} strokeWidth={10} stroke="#f5f0e6" />
        <path d={`M ${FRONT_DOOR.x0 - 6} ${FLOOR_Y} L ${FRONT_DOOR.x0 - 6} ${FRONT_DOOR.top - 6} L ${FRONT_DOOR.x1 + 6} ${FRONT_DOOR.top - 6} L ${FRONT_DOOR.x1 + 6} ${FLOOR_Y}`} strokeWidth={5} />
        {/* porch light + number */}
        <rect x={FRONT_DOOR_X - 30} y={FRONT_DOOR.top - 110} width={60} height={70} rx={10} fill={WHITE} strokeWidth={5} />
        <text x={FRONT_DOOR_X} y={FRONT_DOOR.top - 58} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={INK} stroke="none">
          3
        </text>
        <rect x={FRONT_DOOR.x0 - 20} y={FLOOR_Y - 8} width={FRONT_DOOR.x1 - FRONT_DOOR.x0 + 40} height={16} rx={6} fill="#ff8a3d" strokeWidth={4} />
      </g>
      {children}
    </g>
  );
};
