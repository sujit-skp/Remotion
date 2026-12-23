// Part 6 (12:30–15:00) = Mehmed's capital and its communities, the fratricide law, Selim the Grim, the Safavids and Chaldiran,
// the Mamluks, Cairo, the holy cities, the caliph story (chapter 7 "The grim sultan" opens at 13:10).
// Archive: Topkapi's Gate of Salutation, the Safavid Chaldiran miniature, "Selim I before Cairo", Bab Zuweila.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  BellChurch, Cannon, Chip, Fig, Hills, Horse, MiniMosque, Narrator, Paving, Photo, Sky, Smoke, Stage, Synagogue, Tag, INK,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b150: he wanted a capital (Topkapi gate photo)
const topkapi = (c: Ctx) => (
  <Photo c={c} img="topkapi_gate.jpg" cap="TOPKAPI PALACE · MEHMED'S NEW SEAT" sub="Gate of Salutation · Photo: Premeditated, CC BY-SA 4.0" w={1000} h={680} x={800} focus={[0.5, 0.45]} zoom={1.1} mood="happy">
    <Tag x={800} y={1046} text="HE WANTED A CAPITAL" o={ramp(c.abs, c.from + 0.2)} size={28} />
  </Photo>
);

// ---------------------------------------------------------------- b151: a new Greek Orthodox patriarch
const patriarch = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={960} y={150} text="A NEW GREEK ORTHODOX PATRIARCH · 1454" o={ramp(c.abs, wf(151, "patriarch") - 0.4)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c6a0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <Fig x={700} y={1010} scale={0.62} {...look("mehmed")} holdR="none" rightArm={osc(s, 2, 70, 90)} mood="calm" />
      <Fig x={1120} y={1012} scale={0.62} {...look("gennadios")} facing={-1} holdR="book" lean={12} nod={8} rightArm={60} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b152: each faith community runs its own courts, schools, charities
const communities = (c: Ctx) => {
  const s = c.sec;
  const tax = wf(152, "taxes");
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 600]} over={<>
      <Tag x={960} y={120} text="OWN COURTS · SCHOOLS · CHARITIES" o={ramp(c.abs, wf(152, "courts") - 0.3)} size={30} />
      <Tag x={960} y={190} text="UNDER THE SULTAN · PAYING HIS TAXES" o={ramp(c.abs, tax - 0.5)} size={26} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} c="#d8cdb6" />
      <MiniMosque x={360} y={880} s={0.8} />
      <BellChurch x={900} y={880} s={0.55} />
      <Synagogue x={1520} y={880} s={0.85} />
      <Fig x={300} y={1012} scale={0.5} {...look("drinker")} holdR="book" rightArm={osc(s, 2, 40, 70)} mood="calm" />
      <Fig x={860} y={1012} scale={0.5} {...look("greekPriest")} rightArm={osc(s, 2, 40, 70)} mood="calm" />
      <Fig x={1430} y={1012} scale={0.5} {...look("sinan")} coat="#2a3a6a" hatColor="#2a3a6a" holdR="scroll" rightArm={osc(s, 2, 40, 70)} mood="calm" />
      {popIn(c.abs, tax) > 0 && [0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${480 + i * 540} ${960 + Math.sin(s * 3 + i) * 6}) scale(${popIn(c.abs, tax + i * 0.15)})`}>
          <circle r={20} fill={P.gold} stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b157: Selim, "Yavuz", the Grim
const selimIntro = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[900, 600]} over={<>
      <Chip text="SELIM I · 'YAVUZ'" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={900} y={170} text="OFTEN TRANSLATED: 'THE GRIM'" o={ramp(c.abs, wf(157, "Grim") - 0.4)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#3a2a2a" />
      <rect x={-60} y={880} width={2040} height={300} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
      <Fig x={900} y={1010} scale={0.72} {...look("selim")} rightArm={osc(s, 2.4, 60, 80)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b158: 1512 — forces his own father to abdicate
const forceOut = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(158, "forcing"), 2.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<Tag x={960} y={150} text="1512 · HE FORCED HIS FATHER TO ABDICATE" o={ramp(c.abs, wf(158, "1512") - 0.3)} size={30} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c6a0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <path d="M 820 880 L 820 520 Q 960 430 1100 520 L 1100 880" fill="#7a2a2a" stroke={INK} strokeWidth={6} />
      <rect x={860} y={760} width={200} height={120} rx={10} fill={P.gold} stroke={INK} strokeWidth={5} />
      <Fig x={lerp(960, 1550, k)} y={1012} scale={0.58} {...look("murad2")} beard="long" beardColor="#e8e2d4" coat="#5a6a7a" facing={1} walk={k > 0 && k < 1 ? s * 3 : undefined} lean={10} mood="worried" />
      <Fig x={lerp(500, 820, k)} y={1010} scale={0.62} {...look("selim")} walk={k > 0 && k < 1 ? s * 4 : undefined} rightArm={c.abs > wf(158, "forcing") ? 90 : 30} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b161: the Kizilbash, red caps, in Anatolia
const kizilbash = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={150} text="THE KIZILBASH · 'RED HEADS'" o={ramp(c.abs, wf(161, "Kizilbash") - 0.3)} size={32} />}>
      <Sky id="cxDay" />
      <Hills y={900} c="#c8b47a" c2="#b0a068" />
      {[0, 1].map((i) => {
        const x = lerp(1900 + i * 200, 700 + i * 520, Math.min(1, s / 3.5));
        return (
          <g key={i}>
            <Horse x={x} y={990 + i * 12} s={0.62} c={i ? "#7a5a3a" : "#4a3a2a"} facing={-1} gait={s < 3.5 ? s * 9 : undefined} cloth={P.crimson} />
            <Fig x={x - 6} y={990 + i * 12 - 155} scale={0.38} {...look("kizilbash")} facing={-1} pose="sit" rightArm={osc(s + i, 1, 60, 120)} />
          </g>
        );
      })}
      <Fig x={300} y={1012} scale={0.52} {...look("byzFarmer")} beard="moustache" hat="turban" hatColor="#f2e6c8" hair="none" holdR="hoe" rightArm={40} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b164: the Safavid cavalry (Safavid miniature)
const chaldiranMini = (c: Ctx) => (
  <Photo c={c} img="chaldiran_fresco.jpg" cap="SHAH ISMAIL AT CHALDIRAN · A SAFAVID VIEW" sub="Muin Musavvir, 1600s · Commons, public domain" w={680} h={880} x={780} focus={[0.5, 0.5]} zoom={1.15} mood="surprised">
    <Tag x={780} y={1050} text="BRAVE AND FAST CAVALRY" o={ramp(c.abs, wf(164, "brave") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b165–b166: cannons and muskets behind chained carts
const wagonFort = (c: Ctx) => {
  const s = c.sec;
  const flash = Math.max(0, 1 - ((s % 1.4) / 0.3));
  const shattered = ramp(c.abs, wf(166, "shattered") - 0.3, 1);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="CHALDIRAN · AUGUST 1514" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="CANNONS · MUSKETS · CHAINED CARTS" o={ramp(c.abs, wf(165, "cannons") - 0.3)} size={28} />
      <Tag x={1240} y={230} text="THE SHAH'S ARMY SHATTERED" o={shattered} size={30} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={860} width={2040} height={280} fill="#c8b07a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${560 + i * 120} ${880 - (i % 2) * 10})`}>
          <rect x={-55} y={-70} width={110} height={60} fill="#8a5a32" stroke={INK} strokeWidth={4} />
          <circle cx={-30} cy={-8} r={18} fill="#6a4426" stroke={INK} strokeWidth={4} />
          <circle cx={30} cy={-8} r={18} fill="#6a4426" stroke={INK} strokeWidth={4} />
          {i < 3 && <path d="M 55 -40 Q 62 -30 65 -40" fill="none" stroke="#3a3a3a" strokeWidth={6} />}
        </g>
      ))}
      <Cannon x={420} y={960} s={0.6} fire={flash} />
      {[0, 1, 2].map((i) => <Fig key={i} x={160 + i * 140} y={1015} scale={0.46} {...look("janissary")} rightArm={osc(s + i, 1.2, 60, 90)} />)}
      {c.abs > wf(165, "cannons") && <Smoke x={760} y={780} s={0.7} sec={s} />}
      {[0, 1].map((i) => {
        const x = lerp(1950 + i * 200, 1300 + i * 260, Math.min(1, s / 2.5)) + shattered * 500;
        return (
          <g key={i}>
            <Horse x={x} y={990 + i * 10} s={0.6} c={i ? "#7a5a3a" : "#4a3a2a"} facing={shattered > 0.1 ? 1 : -1} gait={s * 9} cloth={P.crimson} />
            <Fig x={x - 6} y={990 + i * 10 - 150} scale={0.37} {...look("kizilbash")} facing={shattered > 0.1 ? 1 : -1} pose="sit" rightArm={osc(s + i, 0.8, 90, 150)} mood={shattered > 0.1 ? "worried" : "angry"} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b169: Cairo, January 1517 (illustration)
const selimCairo = (c: Ctx) => (
  <Photo c={c} img="selim1_portrait.png" cap="SELIM I BEFORE CAIRO" sub="Book illustration · Commons, public domain" w={1000} h={640} x={800} focus={[0.5, 0.5]} zoom={1.12} mood="grumpy">
    <Tag x={800} y={1046} text="JANUARY 1517 · OUTSIDE CAIRO" o={ramp(c.abs, wf(169, "1517") - 0.3)} size={28} />
  </Photo>
);

// ---------------------------------------------------------------- b170: Bab Zuweila (CC photo)
const babZuweila = (c: Ctx) => (
  <Photo c={c} img="cairo_babzuweila.jpg" cap="BAB ZUWEILA · CAIRO" sub="Photo: Rahmnaj, CC BY-SA 4.0" w={1000} h={660} x={800} focus={[0.6, 0.45]} zoom={1.1} mood="grumpy">
    <Tag x={800} y={1046} text="THE LAST MAMLUK SULTAN WAS HANGED AT A CITY GATE" o={ramp(c.abs, wf(170, "hanged") - 0.3)} size={22} />
  </Photo>
);

export const p6: Shot[] = [
  { b: 150, kind: "draw", note: "Archive: Topkapi Palace's Gate of Salutation (CC BY-SA), framed; host; HE WANTED A CAPITAL", draw: topkapi, sfx: [[0.02, "archive"]] },
  { b: 150, w: 4, kind: "card", note: "Host card: icons MUSLIMS · CHRISTIANS · JEWS — brought in to repopulate the city", title: "A CAPITAL TO FILL", host: "r", mood: "happy", body: { icons: [["people", "MUSLIMS"], ["church", "CHRISTIANS"], ["scroll", "JEWS"]] } },
  { b: 151, kind: "draw", note: "Mehmed receives the new Greek Orthodox patriarch, who bows with a book; A NEW GREEK ORTHODOX PATRIARCH · 1454; host", draw: patriarch },
  { b: 152, kind: "draw", note: "A small mosque, a church and a synagogue side by side, each with its leader; gold coins pop on 'taxes'; OWN COURTS · SCHOOLS · CHARITIES / UNDER THE SULTAN · PAYING HIS TAXES", draw: communities, sfx: [[0.85, "card"]] },
  { b: 153, kind: "close", note: "Host close-up: THE DYNASTY'S HARDEST RULE", heading: "THE DYNASTY'S HARDEST RULE", mood: "grumpy" },
  { b: 154, kind: "card", note: "Host quote card: Mehmed II's law code on fratricide (paraphrased)", title: "MEHMED II'S LAW CODE", host: "r", mood: "grumpy", body: { quote: "Whichever of my sons comes to the throne may put his brothers to death, for the order of the world.", who: "Mehmed II's law code, as usually translated" } },
  { b: 155, kind: "close", note: "Host close-up: NO MORE CIVIL WARS BETWEEN BROTHERS", heading: "NO MORE WARS BETWEEN BROTHERS", mood: "grumpy" },
  { b: 156, kind: "text", note: "Text card (grave): the price — paid by boys in the palace", lines: ["The price", "would be paid, for generations, by boys in the palace."] },
  { b: 157, kind: "draw", note: "Selim I alone against a dark background, stern, hand on his sword; SELIM I · 'YAVUZ' / OFTEN TRANSLATED: 'THE GRIM'; host", draw: selimIntro },
  { b: 158, kind: "draw", note: "The throne room: Selim strides up to the throne while his old father (Bayezid II) walks away; 1512 · HE FORCED HIS FATHER TO ABDICATE", draw: forceOut },
  { b: 159, kind: "close", note: "Host close-up: THEN HE TURNED EAST", heading: "THEN HE TURNED EAST", mood: "smug" },
  {
    b: 160,
    kind: "terrain",
    note: "3D map: Safavid Iran (with Iraq) in green beside the Ottoman lands; Tabriz capital; SAFAVID IRAN · SHIA ISLAM; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 42.0, lat: 36.5, dist: 2700, pitch: 58 },
      { at: 1, lon: 44.0, lat: 37.0, dist: 2450, pitch: 60 },
    ],
    date: "c. 1510",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "e1402", fill: "rgba(220,59,51,0.42)", at: 0 },
      { region: "safavid1510", fill: "rgba(40,140,90,0.5)", stroke: "#c8f0d0", t: wf(160, "Safavid") - 0.3 },
      { city: PL.tabriz, text: "TABRIZ", capital: true, t: wf(160, "Ismail") },
      { label: [48.0, 35.6], text: "SAFAVID IRAN", size: 46, t: wf(160, "Safavid") },
      { label: [48.0, 34.2], text: "SHIA ISLAM AS STATE FAITH", size: 28, small: true, t: wf(160, "Shia") - 0.2 },
    ],
  },
  { b: 161, kind: "draw", note: "Two Kizilbash riders in red turbans gallop into an Anatolian village; a farmer watches, worried; THE KIZILBASH · 'RED HEADS'", draw: kizilbash },
  { b: 162, kind: "card", note: "Host card: icons A RELIGIOUS CHALLENGE · A REBELLION WAITING TO HAPPEN", title: "TO SELIM, A DOUBLE THREAT", host: "r", mood: "grumpy", body: { icons: [["star", "A RELIGIOUS CHALLENGE"], ["fire", "A REBELLION WAITING"]] } },
  {
    b: 163,
    kind: "terrain",
    note: "3D map: Chaldiran pinned east of Lake Van; red arrow from Anatolia meets the Safavids; 23 AUGUST 1514; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 41.0, lat: 38.8, dist: 1300, pitch: 58 },
      { at: 1, lon: 42.5, lat: 39.0, dist: 1150, pitch: 62 },
    ],
    date: "23 AUGUST 1514",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "safavid1510", fill: "rgba(40,140,90,0.45)", stroke: "#c8f0d0", at: 0 },
      { route: [[36.0, 39.6], [39.5, 39.4], [43.6, 39.15]], color: P.crimson, dash: false, w: 11, at: 0.05, dur: 1.4 },
      { pin: PL.chaldiran, title: "CHALDIRAN", sub: "Selim vs Shah Ismail · 1514", t: wf(163, "Chaldiran") - 0.2 },
    ],
  },
  { b: 164, kind: "draw", note: "Archive: Safavid miniature of Shah Ismail at Chaldiran by Muin Musavvir (PD), framed; host; BRAVE AND FAST CAVALRY", draw: chaldiranMini, sfx: [[0.02, "archive"]] },
  { b: 165, kind: "draw", note: "Chaldiran: a line of chained carts, a cannon firing, Janissaries with muskets; Kizilbash riders charge, then turn and flee; CANNONS · MUSKETS · CHAINED CARTS / THE SHAH'S ARMY SHATTERED", draw: wagonFort },
  {
    b: 167,
    kind: "terrain",
    note: "3D map: the Mamluk Sultanate (Egypt, Syria, the Hejaz) in gold beside the Ottoman lands; Cairo capital; THE MAMLUK SULTANATE; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 34.0, lat: 31.0, dist: 2600, pitch: 58 },
      { at: 1, lon: 34.5, lat: 29.5, dist: 2400, pitch: 60 },
    ],
    date: "c. 1515",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "e1402", fill: "rgba(220,59,51,0.42)", at: 0 },
      { region: "mamluk1500", fill: "rgba(230,180,40,0.5)", stroke: "#fff0b0", t: wf(167, "Mamluk") - 0.4 },
      { city: PL.cairo, text: "CAIRO", capital: true, t: wf(167, "Egypt") - 0.2 },
      { label: [30.0, 26.5], text: "MAMLUK SULTANATE", size: 44, t: wf(167, "Mamluk") },
    ],
  },
  {
    b: 168,
    kind: "terrain",
    note: "3D map: a red arrow from Anatolia down to Marj Dabiq near Aleppo; MARJ DABIQ · 1516; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 36.5, lat: 37.6, dist: 1100, pitch: 60 },
      { at: 1, lon: 37.0, lat: 36.8, dist: 980, pitch: 62 },
    ],
    date: "AUGUST 1516",
    host: "r",
    mood: "smug",
    layers: [
      { route: [[34.5, 39.0], [36.0, 37.8], [37.2, 36.6]], color: P.crimson, dash: false, w: 11, at: 0.05, dur: 1.4 },
      { pin: PL.margDabiq, title: "MARJ DABIQ", sub: "the Mamluk sultan dies in battle · 1516", t: wf(168, "Marj") - 0.2 },
      { city: PL.aleppo, text: "ALEPPO", t: wf(168, "Aleppo") - 0.2 },
    ],
  },
  { b: 169, kind: "draw", note: "Archive: book illustration of Selim I looking upon Cairo (PD), framed; host; JANUARY 1517 · OUTSIDE CAIRO", draw: selimCairo, sfx: [[0.02, "archive"]] },
  { b: 170, kind: "draw", note: "Archive: Bab Zuweila gate, Cairo (CC BY-SA), framed; host; THE LAST MAMLUK SULTAN WAS HANGED AT A CITY GATE", draw: babZuweila, sfx: [[0.02, "archive"]] },
  {
    b: 171,
    kind: "terrain",
    note: "3D map: the empire of 1520 in red — Syria, Egypt and the Hejaz now inside it; Mecca and Medina pinned; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 33.0, lat: 33.0, dist: 3200, pitch: 58 },
      { at: 1, lon: 35.0, lat: 28.0, dist: 3000, pitch: 60 },
    ],
    date: "1517",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "e1520", fill: "rgba(220,59,51,0.45)", at: 0.02 },
      { city: PL.damascus, text: "SYRIA", t: wf(171, "Syria") - 0.2 },
      { city: PL.cairo, text: "EGYPT", t: wf(171, "Egypt") - 0.2 },
      { city: PL.medina, text: "MEDINA", t: wf(171, "Medina") - 0.4 },
      { city: PL.mecca, text: "MECCA", t: wf(171, "Mecca") - 0.2 },
    ],
  },
  { b: 172, kind: "card", note: "Host card: SERVANT OF THE TWO HOLY SANCTUARIES", title: "A NEW TITLE", host: "r", mood: "smug", body: { num: "SERVANT", caption: "of the Two Holy Sanctuaries", still: true } },
  { b: 173, kind: "card", note: "Host card list: the caliph story — a claim told much later", title: "A CONVENIENT STORY?", host: "r", mood: "smug", body: { list: ["Claim: Cairo's last caliph handed his title to Selim", "Historians: mostly told much later", "…when the claim became useful"] } },
  { b: 174, kind: "card", note: "Host card bars: 1512 → 1520, nearly double (by some measures)", title: "IN EIGHT YEARS", host: "r", mood: "surprised", body: { bars: [{ label: "1512", v: 1, shown: "1×" }, { label: "1520", v: 1.9, shown: "nearly 2×", c: P.crimson }], caption: "the empire's size, by some measures" } },
  {
    b: 175,
    kind: "terrain",
    note: "3D map: the 1520 empire; gold routes for east-Mediterranean trade, Nile grain and the pilgrim road to Mecca; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 31.0, lat: 33.5, dist: 3100, pitch: 58 },
      { at: 1, lon: 32.5, lat: 31.5, dist: 2900, pitch: 60 },
    ],
    date: "1520",
    host: "r",
    mood: "happy",
    layers: [
      { region: "e1520", fill: "rgba(220,59,51,0.42)", at: 0 },
      { route: [[29.0, 41.0], [27.0, 37.5], [30.5, 33.0], [31.2, 31.4]], color: P.gold, t: wf(175, "trade") - 0.3, dur: 1.4 },
      { route: [[32.3, 24.2], [31.6, 27.5], [31.2, 30.0]], color: "#8ae0ff", t: wf(175, "Nile") - 0.3, dur: 1.2 },
      { route: [[36.3, 33.5], [36.5, 30.0], [38.5, 26.5], [39.8, 21.5]], color: P.gold, t: wf(175, "pilgrim") - 0.3, dur: 1.4 },
      { label: [26.0, 35.0], text: "TRADE", size: 34, small: true, t: wf(175, "trade") },
      { label: [29.6, 26.0], text: "NILE GRAIN", size: 34, small: true, t: wf(175, "Nile") },
      { label: [41.0, 27.5], text: "PILGRIM ROAD", size: 34, small: true, t: wf(175, "pilgrim") },
    ],
  },
  { b: 176, kind: "close", note: "Host close-up: 1520 · SELIM DIES", heading: "1520 · SELIM DIES", mood: "grumpy" },
];

void Hills; void Narrator;
