// Story 18.2 look sheet: the cast (IQ-Look-Cast) + every set with its people (IQ-Look-<n>). Stills only, for the user's OK.
import React from "react";
import { Bubble, FEET, Now, Room } from "./base";
import { Barista, Boss, Brain, CAST_S, Cowan, Doctor, Ethan, HOST_S, Kruger, NameTag, Newton, Nora, PAL, Vol } from "./cast";
import { Seat } from "./cards";
import { T } from "./common";
import { HostLive } from "./host";
import * as P from "./places";
import { L } from "./qa";
import { Body } from "./scene";

const Host: React.FC<Now & { readonly x: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, f = -1, wow }) => <HostLive now={now} x={x} y={FEET} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />;
const At: React.FC<{ readonly p: { x: number; y: number }; readonly children: React.ReactNode }> = ({ p, children }) => <L kind="props"><g transform={`translate(${p.x} ${p.y})`}>{children}</g></L>;

const Cast: Body = ({ now }) => {
  const s = 1.12;
  const row = (y: number, xs: readonly [string, React.ReactNode, number, string?][]) => xs.map(([n, el, x, sub]) => <g key={n}>{el}<NameTag x={x} y={y + 52} name={n} sub={sub} /></g>);
  return (
    <>
      <Room w={1920} wall="#e6f1ff" floor="#f7dcb4" />
      <L kind="bg"><rect x={-20} y={478} width={1960} height={18} fill="#c98b5c" /></L>
      {row(460, [
        ["ETHAN", <Ethan key="e" x={190} y={470} scale={s} facing={1} expression="happy" />, 190], ["NORA", <Nora key="n" x={500} y={470} scale={s} facing={-1} expression="happy" />, 500],
        ["PINK BRAIN", <Brain key="b" x={850} y={470} scale={1.35} mood="happy" />, 850], ["DOCTOR", <Doctor key="d" x={1180} y={470} scale={s} facing={-1} />, 1180], ["THE BOSS", <Boss key="o" x={1460} y={470} scale={s} facing={-1} />, 1460], ["BARISTA", <Barista key="r" x={1740} y={470} scale={s} facing={-1} expression="happy" />, 1740],
      ])}
      {row(980, [
        ["NELSON COWAN", <Cowan key="c" x={200} y={985} scale={s} facing={1} />, 200], ["ELIZABETH NEWTON", <Newton key="w" x={610} y={985} scale={s} facing={1} />, 610], ["JUSTIN KRUGER", <Kruger key="k" x={1010} y={985} scale={s} facing={-1} />, 1010],
        ["FRIENDS", <g key="v">{[0, 1, 3].map((n, i) => <Vol key={n} n={n} x={1270 + i * 165} y={985} scale={s} facing={-1} blinkOffset={i * 30} />)}</g>, 1435], ["TRUMP", <HostLive key="h" now={now} x={1800} y={985} scale={0.62} facing={-1} pose="free" rightArm={30} leftArm={22} mood="happy" />, 1800],
      ])}
    </>
  );
};
const S1: Body = ({ now }) => (<><P.Kitchen now={now} /><P.KitchenFlow now={now} /><Ethan x={P.KIT.ethan} y={FEET} scale={CAST_S} facing={1} expression="shock" leftArm={14} rightArm={16} sweat={2} /><At p={P.handOf(P.KIT.ethan, 1, 16)}><P.Towel /></At><Nora x={P.KIT.nora} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={14} /><Host now={now} x={P.KIT.host} /></>);
const S2: Body = ({ now }) => (<><P.Mind now={now} spin={-6} /><Bubble x={420} y={130} t="Too many tabs open!" p={1} tx={500} ty={330} size={44} /><Host now={now} x={P.MIND.host} wow /></>);
const S3: Body = ({ now }) => (<><P.Paris now={now} /><Host now={now} x={760} f={1} /></>);
const S4: Body = ({ now }) => (<><P.Curve now={now} /><Ethan x={150} y={1010} scale={1.5} facing={1} expression="neutral" /><Host now={now} x={1365} f={1} /></>);
const S5: Body = ({ now }) => (<><P.Workshop now={now} /><Ethan x={P.SHOP.ethan} y={FEET} scale={CAST_S} facing={-1} expression="worried" leftArm={30} /><Host now={now} x={1090} f={1} /></>);
const S6: Body = ({ now }) => (<><P.Office now={now} /><Ethan x={P.OFFICE.ethan} y={FEET} scale={CAST_S} facing={1} expression="worried" sweat={1} hold={<g transform="scale(0.55) translate(0 34)"><P.Forms n={4} /></g>} holdSpan={40} /><Host now={now} x={740} f={1} /></>);
const S7: Body = ({ now }) => (<><P.Cafe now={now} /><Barista x={P.CAFE.barista} y={FEET} scale={CAST_S} facing={-1} expression="happy" /><P.CafeCounter /><Ethan x={P.CAFE.ethan} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={48} /><Host now={now} x={250} f={1} /></>);
const S8: Body = ({ now }) => (<><P.PatternRoom now={now} /><Ethan x={P.PAT.ethan} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={96} /><Host now={now} x={880} f={-1} /></>);
const S9: Body = ({ now }) => (<><P.TapLab now={now} /><Seat x={P.TAP.a} s={CAST_S} facing={1} /><Seat x={P.TAP.b} s={CAST_S} facing={-1} /><Vol n={3} x={P.TAP.a} y={FEET} scale={CAST_S} sitting facing={1} expression="happy" rightArm={70} /><Vol n={4} x={P.TAP.b} y={FEET} scale={CAST_S} sitting facing={-1} expression="neutral" /><P.TapTable /><L kind="overlay"><P.Note x={300} y={210} c="#ff7f6e" /><P.Note x={420} y={170} c="#4d92f0" s={1.15} /><P.Note x={550} y={220} c="#ffb52e" /><T x={1120} y={250} t="?" size={120} c={PAL.navy} /></L><Host now={now} x={1500} /></>);
const S10: Body = ({ now }) => (<><P.GameNight now={now} />{[0, 1, 4].map((n, i) => <Vol key={n} n={n} x={740 + i * 235} y={FEET + 40} scale={1.55} facing={-1} blinkOffset={i * 30} expression="neutral" />)}<P.GameTable /><Ethan x={P.GAME.ethan} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={55} leftArm={30} /><Host now={now} x={1720} /></>);
const S11: Body = ({ now }) => (<><P.Edge now={now} /><Ethan x={P.EDGE.ethan} y={FEET} scale={CAST_S} facing={1} expression="shock" /><Host now={now} x={1760} wow /></>);
const S12: Body = ({ now }) => (<><P.Study now={now} /><Host now={now} x={590} f={1} /><Ethan x={1730} y={FEET} scale={CAST_S} facing={-1} expression="shock" /></>);
const S13: Body = ({ now }) => (<><P.Gallery now={now} /><Host now={now} x={790} f={1} /></>);
const S14: Body = ({ now }) => (<><P.Desk now={now} /><Seat x={P.DESK.ethan} s={CAST_S} facing={1} /><Ethan x={P.DESK.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression="happy" rightArm={60} /><P.DeskTop /><Host now={now} x={1720} /></>);
export const LOOKS: readonly (readonly [string, Body])[] = [["Cast", Cast], ["1", S1], ["2", S2], ["3", S3], ["4", S4], ["5", S5], ["6", S6], ["7", S7], ["8", S8], ["9", S9], ["10", S10], ["11", S11], ["12", S12], ["13", S13], ["14", S14]];
