// Story 18.3 look sheet: the cast (HL-Look-Cast) + every set with its people (HL-Look-<n>). Stills only, for the user's OK.
import React from "react";
import { Bubble, FEET, Now, Quilt, Room } from "./base";
import { Brain, CAST_S, Ethan, Gent, HOST_S, Hadjikhani, Hebb, Heron, Lady, Luhrmann, Lullin, Lying, Metzger, NameTag, Patient, Rees, Shade, Student, Trekker, Wear, Widow } from "./cast";
import { Mug } from "./common";
import { Seat } from "./cards";
import { HostLive } from "./host";
import * as P from "./places";
import { L } from "./qa";
import { Body } from "./scene";

const Host: React.FC<Now & { readonly x: number; readonly f?: 1 | -1; readonly wow?: boolean; readonly y?: number }> = ({ now, x, f = -1, wow, y = FEET }) => <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />;

const Cast: Body = ({ now }) => {
  const s = 1.12;
  const row = (y: number, xs: readonly [string, React.ReactNode, number, string?][]) => xs.map(([n, el, x, sub]) => <g key={n}>{el}<NameTag x={x} y={y + 52} name={n} sub={sub} /></g>);
  return (
    <>
      <Room w={1920} wall="#e6f1ff" floor="#f7dcb4" />
      <L kind="bg"><rect x={-20} y={478} width={1960} height={18} fill="#c98b5c" /></L>
      {row(460, [
        ["ETHAN", <Ethan key="e" x={160} y={470} scale={s} facing={1} expression="happy" />, 160], ["PINK BRAIN", <Brain key="b" x={480} y={470} scale={1.35} mood="happy" />, 480],
        ["THE SHADOW", <Shade key="s" x={800} y={470} scale={s} />, 800], ["THE PATIENT", <Patient key="p" x={1090} y={470} scale={s} facing={-1} />, 1090],
        ["THE STUDENT", <g key="v"><Student x={1390} y={470} scale={s} facing={-1} /><Wear x={1390} y={470} scale={s} facing={-1} kind="goggles" /></g>, 1390], ["THE WIDOW", <Widow key="w" x={1690} y={470} scale={s} facing={-1} expression="happy" />, 1690],
      ])}
      {row(970, [
        ["HADJIKHANI", <Hadjikhani key="h" x={140} y={975} scale={s} facing={1} />, 140], ["METZGER", <Metzger key="m" x={390} y={975} scale={s} facing={1} />, 390], ["HEBB", <Hebb key="d" x={600} y={975} scale={s} facing={1} />, 600], ["HERON", <Heron key="r" x={800} y={975} scale={s} facing={1} />, 800],
        ["LULLIN", <g key="l"><Lullin x={1010} y={975} scale={s} facing={-1} /><Wear x={1010} y={975} scale={s} kind="cravat" /></g>, 1010], ["REES", <Rees key="z" x={1215} y={975} scale={s} facing={-1} />, 1215], ["LUHRMANN", <Luhrmann key="t" x={1450} y={975} scale={s} facing={-1} />, 1450],
        ["TRUMP", <HostLive key="o" now={now} x={1740} y={975} scale={0.62} facing={-1} pose="free" rightArm={30} leftArm={22} mood="happy" />, 1740],
      ])}
    </>
  );
};
const S1: Body = ({ now }) => (<><P.LivingRoom now={now} /><P.Armchair x={P.ROOM.ethan} c="#5b9bd5" c2="#8fc1ee" /><Ethan x={P.ROOM.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression="neutral" /><Wear x={P.ROOM.ethan} y={FEET} sitting kind="balls" phones /><Host now={now} x={P.ROOM.host} /></>);
const S2: Body = ({ now }) => (<><P.Lids now={now} /><Brain x={P.LIDS.brain} y={FEET - 6} scale={1.6} mood="happy" leftArm={30} rightArm={96} /><Host now={now} x={1750} /></>);
const S3: Body = ({ now }) => (<><P.Climb now={now} /><Ethan x={P.CLIMB.ethan} y={FEET + 20} scale={1.5} facing={1} expression="happy" rightArm={100} /><Host now={now} x={P.CLIMB.host} y={FEET + 20} /></>);
const S4: Body = ({ now }) => (<><P.Street now={now} /><Ethan x={P.STREET.ethan} y={FEET + 30} scale={CAST_S} facing={-1} expression="shock" /><Host now={now} x={P.STREET.host} y={FEET + 30} /></>);
const S5: Body = ({ now }) => (<><P.Mars now={now} /><Host now={now} x={P.MARS.host} y={FEET + 30} /></>);
const S6: Body = ({ now }) => (<><P.Yard now={now} /><Brain x={P.YARD.brain} y={FEET} scale={1.45} mood="scared" leftArm={78} rightArm={40} /><Host now={now} x={P.YARD.host} wow /></>);
const S7: Body = ({ now }) => (<><P.Bedroom now={now} /><Shade x={P.BEDR.shade} y={FEET + 4} scale={1.95} o={0.82} /><Lying x={P.BEDR.bed - 20} floor={719}>{(p) => <Ethan {...p} leftArm={-3} rightArm={-3} facing={1} expression="shock" />}</Lying><Quilt now={now} x={P.BEDR.bed} /><Host now={now} x={P.BEDR.host} wow /></>);
const S8: Body = ({ now }) => (<><P.Void now={now} /><Metzger x={P.VOID.metzger} y={FEET} scale={CAST_S} facing={1} /><NameTag x={P.VOID.metzger} y={FEET + 60} name="METZGER" sub="1930" /><Ethan x={P.VOID.ethan} y={FEET} scale={CAST_S} facing={1} expression="shock" /><Host now={now} x={P.VOID.host} f={1} /></>);
const S9: Body = ({ now }) => (<><P.Cubicle now={now} /><Lying x={P.CUB.bed - 20} floor={719}>{(p) => <><Student {...p} leftArm={8} rightArm={8} facing={1} /><Wear x={p.x} y={p.y} scale={p.scale} kind="goggles" cuffs={8} /></>}</Lying><Hebb x={1130} y={FEET} scale={CAST_S} facing={-1} /><NameTag x={1130} y={FEET + 60} name="DONALD HEBB" /><Host now={now} x={P.CUB.host} /></>);
const S10: Body = ({ now }) => (<><P.Ridge now={now} />{P.RIDGE.men.map((x, i) => <Trekker key={x} n={i} x={x} y={FEET + 20} scale={1.42} facing={1} walkPhase={now * 4 + i} />)}<Shade x={P.RIDGE.fourth} y={FEET + 20} scale={1.42} line c="#5a6fd0" /><Host now={now} x={P.RIDGE.host} y={FEET + 20} /></>);
const S11: Body = ({ now }) => (<><P.Lab now={now} /><Shade x={P.LAB.ghost} y={FEET} o={0.55} /><P.Robots /><Ethan x={P.LAB.man} y={FEET} scale={CAST_S} facing={1} expression="worried" rightArm={62} leftArm={4} /><Wear x={P.LAB.man} y={FEET} kind="blindfold" /><Host now={now} x={P.LAB.host} wow /></>);
const S12: Body = ({ now }) => (<><P.Salon now={now} /><P.Armchair x={P.SALON.man} c="#3f9d8b" c2="#74c9b8" /><P.Bird x={P.SALON.man - 152} y={424} c="#4d92f0" /><Lullin x={P.SALON.man} y={FEET} scale={CAST_S} sitting facing={1} expression="happy" /><Wear x={P.SALON.man} y={FEET} sitting kind="cravat" />{[[690, 0], [770, 3], [900, 1], [985, 3]].map(([x, n], i) => (n === 3 ? <Lady key={x} x={x} y={975} scale={0.34} facing={-1} /> : <Gent key={x} x={x} y={980} scale={0.34} facing={i % 2 ? 1 : -1} />))}<P.Carriage x={1160} y={1000} now={now} /><Host now={now} x={P.SALON.host} /></>);
const S13: Body = ({ now }) => (<><P.Cottage now={now} /><Seat x={P.COT.widow} s={CAST_S} facing={1} c="#a86f42" /><Widow x={P.COT.widow} y={FEET} scale={CAST_S} sitting facing={1} expression="happy" /><P.TeaTable /><P.Armchair x={P.COT.chair} c="#d9825a" c2="#f0a987" dir={-1} /><Shade x={P.COT.chair} y={FEET} scale={CAST_S} line sitting facing={-1} c="#b06a1e" /><Host now={now} x={P.COT.host} /></>);
const S14: Body = ({ now }) => (<><P.Vault now={now} /><Brain x={P.VAULT.brain} y={FEET - 4} scale={1.9} mood="neutral" leftArm={30} rightArm={60} /><Host now={now} x={P.VAULT.host} f={1} /></>);
const S15: Body = ({ now }) => (<><P.MugRoom now={now} /><Seat x={P.MUG.ethan} s={CAST_S} facing={1} c="#d9825a" /><Ethan x={P.MUG.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression="worried" rightArm={66} /><P.MugTable /><Mug x={P.MUG.mug} y={672} s={1.35} /><Brain x={P.MUG.brain} y={718} scale={1.15} mood="happy" leftArm={30} rightArm={30} /><Bubble x={520} y={210} t="Is this mug real?" p={1} tx={440} ty={330} size={42} /><Host now={now} x={P.MUG.host} /></>);
export const LOOKS: readonly (readonly [string, Body])[] = [["Cast", Cast], ["1", S1], ["2", S2], ["3", S3], ["4", S4], ["5", S5], ["6", S6], ["7", S7], ["8", S8], ["9", S9], ["10", S10], ["11", S11], ["12", S12], ["13", S13], ["14", S14], ["15", S15]];
