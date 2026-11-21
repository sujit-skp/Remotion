import React from "react";
import { useCurrentFrame } from "remotion";
import { Pt } from "../../GaneshRace/theme";

// Colourful stick figure with clothes, in the BazingaReality family style:
// round head, dot eyes, bold ink limbs — dressed in dhoti, saree, tiger skin, sashes, crowns.
export const INK = "#1b1a2e";

export type Expr = "neutral" | "happy" | "shock" | "worried" | "determined" | "closed" | "blissful" | "gulp";
export type Bottom = "dhoti" | "saree" | "tiger" | "none";
export type Top = "sash" | "tunic" | "blouse" | "none";
export type Headwear = "crown" | "jata" | "horns" | "bunCrown" | "none";

export interface MythFigureProps {
  readonly x: number;
  readonly y: number; // feet
  readonly scale?: number;
  readonly facing?: 1 | -1;
  readonly skin?: string;
  readonly head?: string; // face colour (white in the classic style)
  readonly bottom?: Bottom;
  readonly bottomColor?: string;
  readonly top?: Top;
  readonly topColor?: string;
  readonly headwear?: Headwear;
  readonly headColor?: string;
  readonly expr?: Expr;
  // Hands in local coordinates (feet at 0, +x = the way the figure faces); shoulders are at (±40, -195)
  readonly handL?: Pt;
  readonly handR?: Pt;
  readonly lean?: number; // degrees, positive = lean back
  readonly stance?: number; // leg spread
  readonly walk?: number; // walk phase (radians), undefined = standing
  readonly throat?: string; // glow colour at the throat
  readonly throatAmount?: number;
  readonly necklace?: string;
  readonly look?: number; // pupils shift -1..1
  readonly blinkOffset?: number;
  readonly children?: React.ReactNode; // items drawn in the figure's local space
}

const MOUTH: Record<Exclude<Expr, "shock" | "gulp">, string> = {
  neutral: "M -14 -228 L 14 -228",
  happy: "M -20 -234 Q 0 -210 20 -234",
  worried: "M -16 -226 Q -8 -232 0 -226 Q 8 -220 16 -226",
  determined: "M -16 -226 Q 0 -232 16 -226",
  closed: "M -14 -228 Q 0 -222 14 -228",
  blissful: "M -20 -232 Q 0 -214 20 -232",
};

export const MythFigure: React.FC<MythFigureProps> = ({
  x,
  y,
  scale = 1.5,
  facing = 1,
  skin = "#ffffff",
  head = "#ffffff",
  bottom = "dhoti",
  bottomColor = "#f4ead0",
  top = "none",
  topColor = "#d8343f",
  headwear = "none",
  headColor = "#f2c24a",
  expr = "neutral",
  handL = [-58, -110],
  handR = [58, -110],
  lean = 0,
  stance = 1,
  walk,
  throat,
  throatAmount = 0,
  necklace,
  look = 0,
  blinkOffset = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const sw = 8;
  const swing = walk === undefined ? 0 : Math.sin(walk);
  const bob = walk === undefined ? 0 : -Math.abs(Math.sin(walk)) * 6;
  const legA = swing * 0.45;
  const legs =
    walk === undefined
      ? [`M -12 -97 L ${-34 * stance} 0`, `M 12 -97 L ${34 * stance} 0`]
      : [legA, -legA].map((a) => `M 0 -97 L ${Math.sin(a) * 100} ${-97 + Math.cos(a) * 100}`);
  const blink = (frame + blinkOffset) % 97 < 4 || expr === "closed" || expr === "blissful";
  const ex = look * 5 + 4;
  const raisedL = handL[1] < -200;
  const raisedR = handR[1] < -200;
  const arm = (sx: number, h: Pt) => (
    <>
      <path d={`M ${sx} -195 L ${h[0]} ${h[1]}`} fill="none" />
      <circle cx={h[0]} cy={h[1]} r={9} fill={skin} strokeWidth={4} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      <g transform={`translate(0 ${bob}) rotate(${-lean} 0 0)`} stroke={INK} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        {/* Legs */}
        {legs.map((d) => (
          <path key={d} d={d} fill="none" />
        ))}
        {/* Bottom garment */}
        {bottom === "dhoti" && <path d="M -34 -104 L 34 -104 L 42 -44 L 8 -52 L 0 -70 L -8 -52 L -42 -44 Z" fill={bottomColor} strokeWidth={5} />}
        {bottom === "tiger" && (
          <>
            <path d="M -36 -106 L 36 -106 L 46 -40 Q 0 -30 -46 -40 Z" fill={bottomColor} strokeWidth={5} />
            {[-26, -8, 12, 30].map((sx) => (
              <path key={sx} d={`M ${sx} -98 q 5 14 -2 30`} fill="none" strokeWidth={5} />
            ))}
          </>
        )}
        {bottom === "saree" && (
          <>
            <path d="M -30 -110 L 30 -110 L 58 0 L -58 0 Z" fill={bottomColor} strokeWidth={5} />
            <path d="M -52 -12 L 52 -12" stroke="#f2c24a" strokeWidth={7} />
            {[-20, 0, 20].map((sx) => (
              <path key={sx} d={`M ${sx * 0.5} -104 L ${sx} -16`} fill="none" strokeWidth={3} opacity={0.5} />
            ))}
          </>
        )}
        {/* Spine */}
        <path d="M 0 -97 L 0 -205" fill="none" />
        {/* Top garment */}
        {top === "tunic" && <path d="M -40 -200 L 40 -200 L 34 -100 L -34 -100 Z" fill={topColor} strokeWidth={5} />}
        {top === "blouse" && (
          <>
            <path d="M -34 -200 L 34 -200 L 30 -150 L -30 -150 Z" fill={topColor} strokeWidth={5} />
            <path d="M -36 -202 L 30 -104" stroke={INK} strokeWidth={22} />
            <path d="M -36 -202 L 30 -104" stroke={topColor} strokeWidth={14} />
            <path d="M -36 -202 L 30 -104" stroke="#f2c24a" strokeWidth={3} />
          </>
        )}
        {top === "sash" && (
          <>
            <path d="M -30 -200 L 26 -104" stroke={INK} strokeWidth={18} />
            <path d="M -30 -200 L 26 -104" stroke={topColor} strokeWidth={11} />
          </>
        )}
        {necklace && (
          <path d="M -26 -202 Q 0 -168 26 -202" fill="none" stroke={necklace} strokeWidth={6} strokeDasharray="1 9" />
        )}
        {/* Throat glow */}
        {throat && throatAmount > 0 && <circle cx={0} cy={-192} r={15} fill={throat} strokeWidth={3} opacity={throatAmount} />}
        {/* Arms (raised ones are drawn again over the head, below) */}
        <path d="M -40 -195 L 40 -195" fill="none" />
        {!raisedL && arm(-40, handL)}
        {!raisedR && arm(40, handR)}
        {/* Hair behind the head */}
        {headwear === "bunCrown" && <path d="M -44 -250 C -60 -210 -50 -170 -40 -160 L 40 -160 C 50 -170 60 -210 44 -250 Z" fill="#1a1216" strokeWidth={4} />}
        {headwear === "jata" && (
          <>
            <path d="M -46 -250 C -64 -214 -58 -180 -48 -168" fill="none" stroke="#1a1216" strokeWidth={14} />
            <path d="M 46 -250 C 64 -214 58 -180 48 -168" fill="none" stroke="#1a1216" strokeWidth={14} />
          </>
        )}
        {/* Head */}
        <circle cx={0} cy={-250} r={46} fill={head} />
        {/* Face */}
        {blink ? (
          <>
            <path d={`M ${ex - 22} -258 Q ${ex - 16} -252 ${ex - 10} -258`} fill="none" strokeWidth={5} />
            <path d={`M ${ex + 10} -258 Q ${ex + 16} -252 ${ex + 22} -258`} fill="none" strokeWidth={5} />
          </>
        ) : (
          <>
            <circle cx={ex - 16} cy={-258} r={expr === "shock" ? 8 : 6} fill={INK} stroke="none" />
            <circle cx={ex + 16} cy={-258} r={expr === "shock" ? 8 : 6} fill={INK} stroke="none" />
          </>
        )}
        {(expr === "determined" || expr === "worried") && (
          <>
            <path d={expr === "determined" ? `M ${ex - 26} -276 L ${ex - 8} -270` : `M ${ex - 26} -270 L ${ex - 8} -276`} fill="none" strokeWidth={5} />
            <path d={expr === "determined" ? `M ${ex + 26} -276 L ${ex + 8} -270` : `M ${ex + 26} -270 L ${ex + 8} -276`} fill="none" strokeWidth={5} />
          </>
        )}
        {expr === "shock" ? (
          <ellipse cx={ex} cy={-226} rx={10} ry={13} fill={INK} stroke="none" />
        ) : expr === "gulp" ? (
          <ellipse cx={ex} cy={-228} rx={12} ry={7} fill={INK} stroke="none" />
        ) : (
          <path d={MOUTH[expr]} transform={`translate(${ex} 0)`} fill="none" strokeWidth={5} />
        )}
        {/* Headwear */}
        {headwear === "crown" && <path d="M -30 -284 L -34 -318 L -16 -304 L 0 -330 L 16 -304 L 34 -318 L 30 -284 Z" fill={headColor} strokeWidth={4} />}
        {headwear === "horns" && (
          <>
            <path d="M -40 -272 C -70 -300 -60 -330 -44 -334 C -48 -310 -34 -296 -24 -290" fill="#efe3c6" strokeWidth={4} />
            <path d="M 40 -272 C 70 -300 60 -330 44 -334 C 48 -310 34 -296 24 -290" fill="#efe3c6" strokeWidth={4} />
            <path d="M -40 -270 C -30 -300 30 -300 40 -270" fill="none" stroke="#1a1216" strokeWidth={10} />
          </>
        )}
        {headwear === "jata" && (
          <>
            <path d="M -40 -272 C -44 -300 44 -300 40 -272" fill="#1a1216" strokeWidth={4} />
            <path d="M -26 -290 C -36 -330 -18 -366 0 -372 C 18 -366 36 -330 26 -290 Z" fill="#1a1216" strokeWidth={4} />
            <path d="M -22 -300 Q 0 -292 22 -300" fill="none" stroke="#8a4a24" strokeWidth={5} strokeDasharray="1 7" />
            <path d="M 12 -352 A 14 14 0 1 0 26 -330 A 10 10 0 1 1 12 -352 Z" fill="#fff4d0" strokeWidth={3} />
            <path d="M -20 -282 Q 0 -288 20 -282 M -20 -276 Q 0 -282 20 -276" fill="none" stroke="#ffffff" strokeWidth={3} />
            <path d="M 0 -290 L 0 -278" stroke="#d11f32" strokeWidth={4} />
          </>
        )}
        {headwear === "bunCrown" && (
          <>
            <path d="M -42 -262 C -46 -300 46 -300 42 -262 C 30 -280 -30 -280 -42 -262 Z" fill="#1a1216" strokeWidth={4} />
            <path d="M -26 -290 L -28 -318 L -14 -308 L 0 -330 L 14 -308 L 28 -318 L 26 -290 Z" fill={headColor} strokeWidth={4} />
            <circle cx={0} cy={-272} r={5} fill="#d11f32" stroke="none" />
            <circle cx={-44} cy={-232} r={6} fill="#f2c24a" strokeWidth={3} />
          </>
        )}
        {raisedL && arm(-40, handL)}
        {raisedR && arm(40, handR)}
        {children}
      </g>
    </g>
  );
};
