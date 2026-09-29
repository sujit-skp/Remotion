// PART 2, sequences E–H (2:43.5 – 3:50.5): 3. THE TUNNEL & THE LIGHT
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, Bubble, ChapterTag, Draw, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { FLOOR_Y, GOLD, H, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { ease } from "../lib/camera";
import { HospitalBed, HospitalRoom, Patient } from "../lib/hospital";
import { TennisShoe } from "../lib/props";
import { CaseFolder, FloorPlan, OxygenGauge } from "../lib/props2";
import { BeingOfLight, Glow, LightRealm, Soul, Tunnel } from "../lib/spirit";

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";
const Wash: React.FC<{ readonly color: string; readonly o: number }> = ({ color, o }) =>
  o <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={o} />;

// E — "From this out of body state, the next stage often begins. Many describe a pull, a gentle but irresistible force
// that draws them away from the physical world. And this is where one of the most iconic elements appears, the tunnel."
export const E_Pull: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pull = ease(ramp(now, 168.4, 173.0));
  const cx = 1600;
  const cy = 380;
  const r = 70 + 150 * ramp(now, 166.8, 172) + 2200 * ease(ramp(now, 175.6, 176.9));
  const lines = ramp(now, 167.6, 168.2);
  return (
    <Stage>
      <HospitalRoom now={now} />
      <HospitalBed x={820} s={1.4}>
        <Patient />
      </HospitalBed>
      <Wash color="#0c0f2a" o={0.45 + 0.4 * ramp(now, 168.5, 172.5)} />
      {/* The pull: streams flowing toward the opening */}
      {lines > 0 &&
        [0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M -60 ${160 + i * 110} Q ${700} ${140 + i * 90} ${cx} ${cy}`}
            stroke="#b59cff"
            strokeWidth={5}
            strokeDasharray="40 50"
            strokeDashoffset={-now * 260}
            opacity={0.5 * lines}
          />
        ))}
      <defs>
        <clipPath id="p2e-portal">
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <g clipPath="url(#p2e-portal)">
        <Tunnel now={now} cx={cx} cy={cy} light={0.3} speed={1.4} />
      </g>
      <circle cx={cx} cy={cy} r={r} stroke="#b59cff" strokeWidth={10} opacity={0.8} />
      <Soul
        id="p2e-soul"
        x={330 + 1120 * pull}
        y={470 + 80 * pull + Math.sin(now * 2) * 10}
        scale={1.2 - 0.45 * pull}
        expression={now < 167.6 ? "blissful" : now < 169 ? "shock" : "blissful"}
        leftArm={now > 167.6 ? 100 : 25}
        rightArm={now > 167.6 ? 100 : 25}
      />
      <Tag x={W / 2} y={880} text="a gentle pull..." size={52} color="#7b4bd6" scale={popAt(now, 167.6) * ramp(now, 172.4, 172.7, 1, 0)} rotate={-3} />
      <Title x={W / 2} y={540} text="THE TUNNEL" size={150} color={WHITE} scale={popAt(now, 176.8, 10)} />
      <ChapterTag now={now} at={163.6} label="3. THE TUNNEL & THE LIGHT" color="#7b4bd6" hold={3.4} />
    </Stage>
  );
};

// F — "It's described as a vortex, a passageway, or just a dark void. But the experience is consistent: movement, often
// at great speed, through darkness. But this isn't usually frightening darkness. For most, it's just a transition zone.
// There's purpose and direction, because at the far end, there is light."
export const F_Tunnel: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const speed = 1.4 + 2.2 * ramp(now, 182.4, 183.5) - 1.4 * ramp(now, 185.5, 186.5);
  const light = ramp(now, 190.6, 194.3, 0.25, 1);
  const end = ease(ramp(now, 192.7, 194.6));
  const words = ramp(now, 181.8, 182.1, 1, 0);
  const x = (960 + 260 * Math.sin(now * 0.7)) * (1 - end) + 960 * end;
  const y = (820 + 30 * Math.sin(now * 1.3)) * (1 - end) + 560 * end;
  const fast = now > 182.4 && now < 186;
  return (
    <Stage>
      <Tunnel now={now} speed={speed} light={light} />
      <Soul
        id="p2f-soul"
        x={x}
        y={y}
        scale={1.35 - 1.1 * end}
        glow={0.6}
        expression={now < 185.5 ? (fast ? "shock" : "neutral") : "happy"}
        leftArm={fast ? 170 : 140}
        rightArm={fast ? 170 : 140}
      />
      {fast &&
        [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${x - 140 - i * 30} ${y - 300 + i * 70} L ${x - 320 - i * 40} ${y - 300 + i * 70}`} stroke={WHITE} strokeWidth={6} opacity={0.6} />
        ))}
      <Tag x={520} y={240} text="VORTEX" size={60} color="#7b4bd6" scale={popAt(now, 178.6) * words} rotate={-5} />
      <Tag x={1420} y={260} text="PASSAGEWAY" size={60} color="#7b4bd6" scale={popAt(now, 179.2) * words} rotate={4} />
      <Tag x={960} y={150} text="DARK VOID" size={60} color="#2a1450" scale={popAt(now, 180.9) * words} rotate={-2} />
      <Title x={W / 2} y={200} text="GREAT SPEED" size={100} color={GOLD} scale={popAt(now, 183.5) * ramp(now, 185.3, 185.6, 1, 0)} />
      <Tag x={W / 2} y={960} text="not frightening" size={52} color="#2f9e44" scale={popAt(now, 186.5) * ramp(now, 188.4, 188.7, 1, 0)} rotate={2} />
      <Tag x={W / 2} y={960} text="TRANSITION ZONE" size={56} color="#7b4bd6" scale={popAt(now, 188.9) * ramp(now, 190.4, 190.7, 1, 0)} rotate={-2} />
      {now > 190.8 && now < 192.8 && <Arrow from={[1500, 900]} to={[1080, 560]} progress={ramp(now, 190.9, 191.4)} color={GOLD} width={12} />}
      <Wash color="#fffbe8" o={ramp(now, 194.2, 194.83)} />
    </Stage>
  );
};

// G — "And it's not just any light. It's described as brilliance that doesn't hurt the eyes. It radiates overwhelming,
// unconditional love and acceptance. People feel known, understood, and loved in a way they've never felt before. The
// light is often perceived as a being of light, a conscious entity that communicates not with words, but with pure
// thought and feeling. For many, this is the moment they feel they have truly come home."
export const G_Light: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const being = ramp(now, 208.4, 209.4);
  const lx = 1300;
  const ly = 400;
  return (
    <Stage>
      <LightRealm now={now} cy={ly} />
      <Wash color="#fffbe8" o={ramp(now, 194.83, 195.4, 1, 0)} />
      <Glow id="p2g-ball" x={lx} y={ly} r={320 + Math.sin(now * 2) * 20 + 120 * ramp(now, 195.5, 196.2) * ramp(now, 196.2, 197, 1, 0)} color="#ffffff" opacity={1 - 0.7 * being} />
      <circle cx={lx} cy={ly} r={120 * (1 - being)} fill="#ffffff" stroke="none" />
      {/* Love streaming from the light */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const k = ramp(now, 199.2 + i * 0.35, 200.6 + i * 0.35);
        if (k <= 0 || k >= 1) return null;
        const hx = lx + (520 - lx) * k;
        const hy = ly + (600 - ly) * k - Math.sin(k * Math.PI) * 120 + (i % 2) * 40;
        return <path key={i} d={HEART} transform={`translate(${hx} ${hy}) scale(${1.8 + 0.6 * Math.sin(k * Math.PI)})`} fill={RED} strokeWidth={4} opacity={Math.sin(k * Math.PI) * 1.2} />;
      })}
      <BeingOfLight id="p2g-being" x={lx} y={900} s={1.7} now={now} opacity={being} arm={now > 213 ? 60 : 30} />
      <Soul
        id="p2g-soul"
        x={500}
        y={900 + Math.sin(now * 2) * 10}
        scale={1.4}
        shades={now < 197.7}
        expression={now < 197.7 ? "neutral" : now > 214.7 ? "blissful" : "happy"}
        rightArm={now > 196.3 && now < 197.9 ? 150 : now > 213 ? 70 : 30}
        leftArm={now > 214.7 ? 60 : 30}
        heart={ramp(now, 201.2, 201.8)}
      />
      {now > 197.7 && now < 199 && [0, 1, 2].map((i) => <Sparkle key={i} x={470 + i * 50} y={420} size={24} now={now} phase={i} color={GOLD} />)}
      <Tag x={500} y={170} text="doesn't hurt the eyes" size={46} color="#b8860b" scale={popAt(now, 197.9) * ramp(now, 199.9, 200.2, 1, 0)} rotate={-3} />
      <Tag x={290} y={330} text="KNOWN" size={52} color="#1f63c6" scale={popAt(now, 203.3) * ramp(now, 207.2, 207.5, 1, 0)} rotate={-5} />
      <Tag x={520} y={240} text="UNDERSTOOD" size={52} color="#7b4bd6" scale={popAt(now, 203.5) * ramp(now, 207.2, 207.5, 1, 0)} rotate={3} />
      <Tag x={760} y={330} text="LOVED" size={52} color={RED} scale={popAt(now, 204.5) * ramp(now, 207.2, 207.5, 1, 0)} rotate={-2} />
      {/* Not with words... */}
      <Bubble x={1000} y={260} w={260} h={120} tx={1180} ty={400} text="words" size={56} scale={popAt(now, 211.4) * ramp(now, 212.9, 213.1, 1, 0)} />
      {now > 212.3 && now < 213.1 && <Draw d="M 890 210 L 1110 310 M 1110 210 L 890 310" progress={ramp(now, 212.3, 212.6)} stroke={RED} strokeWidth={12} />}
      {/* ...but pure thought and feeling */}
      {now > 213.0 &&
        [0, 1, 2].map((i) => {
          const k = (((now - 213.0) * 0.8 + i / 3) % 1 + 1) % 1;
          return <path key={i} d={HEART} transform={`translate(${1240 + (560 - 1240) * k} ${470 + (500 - 470) * k - Math.sin(k * Math.PI) * 90}) scale(1.4)`} fill="#ff8fb1" strokeWidth={3} opacity={Math.sin(k * Math.PI)} />;
        })}
      <Title x={900} y={200} text="HOME" size={140} color={GOLD} scale={popAt(now, 217.3, 10)} />
    </Stage>
  );
};

// H — "While skeptics dismiss these visions as simple oxygen deprivation, there are rare cases where patients reported
// seeing real objects rooms away. Details they had no physical way of knowing. We'll examine that evidence shortly."
export const H_Skeptic: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const plan = popAt(now, 221.9, 14);
  const found = ramp(now, 226.2, 226.6);
  const teaser = popAt(now, 228.9, 13);
  const dim = ramp(now, 228.7, 229.1, 1, 0.3);
  return (
    <Stage>
      <Gradient id="p2h-bg" top="#dfe8ff" bottom="#c4d3f5" />
      <Floor color="#8e9ab8" />
      <g opacity={dim}>
        <Scientist x={300} y={FLOOR_Y} scale={1.6} shirt="#5b6472" crossedArms expression={now > 226.4 ? "shock" : "neutral"} />
        <Tag x={300} y={300} text="SKEPTIC" size={52} color="#5b6472" scale={popAt(now, 218.7)} rotate={-4} />
        <OxygenGauge x={640} y={760} s={0.9 * popAt(now, 220.3)} level={ramp(now, 220.4, 221.2, 0.85, 0.2)} />
        <Tag x={640} y={430} text="LOW OXYGEN?" size={48} color={RED} scale={popAt(now, 220.8)} rotate={3} />
        <FloorPlan x={1360} y={520} s={0.95 * plan}>
          <Soul id="p2h-soul" x={-320} y={110} scale={0.45} expression="neutral" glow={0.8} />
          <Glow id="p2h-found" x={320} y={40} r={160 * found} color="#fff1a8" />
          <TennisShoe x={320} y={60} s={0.55} />
          <Draw d="M -300 -40 Q 0 -140 280 20" progress={ramp(now, 224.4, 225.2)} stroke="#1f63c6" strokeWidth={8} />
          <Title x={-160} y={-120} text="?" size={80} color={GOLD} scale={popAt(now, 227.3)} />
          <Title x={160} y={-120} text="?" size={80} color={GOLD} scale={popAt(now, 227.5)} />
        </FloorPlan>
        <Tag x={1360} y={850} text="rooms away" size={52} color="#1f63c6" scale={popAt(now, 226.3)} rotate={-2} />
      </g>
      <CaseFolder x={960} y={520} s={1.05 * teaser} title="EVIDENCE" rotate={-3} />
      <Tag x={960} y={780} text="COMING UP" size={56} color={RED} scale={popAt(now, 229.4)} rotate={3} />
    </Stage>
  );
};
