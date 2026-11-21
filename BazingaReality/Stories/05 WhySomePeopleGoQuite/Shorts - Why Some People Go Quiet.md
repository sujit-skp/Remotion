# Bazinga Reality — Production Specification
**Project:** Why Some People Go Quiet When They're Hurt  
**Stack:** Claude (VS Code) + Remotion (React) + Azure Speech TTS + Python (`synth.py` SFX)  
**Audio Policy:** Zero BGM. High-clarity voiceover + synced procedural `synth.py` sound effects.

---

## 1. Global Remotion & Audio Rules for Claude

### Canvas & Safe Zones
- **Long-Form Canvas:** `1920x1080` (`16:9`), `30 fps` (or `60 fps` per project config).
- **Shorts Canvas:** `1080x1920` (`9:16`), `30 fps`.
  - **Shorts Safe Zone (CRITICAL):** Keep all character heads, UI cards, brain diagrams, and text badges inside **`X: 80px to 920px`** and **`Y: 220px to 1420px`**.
  - **Bottom UI Reserved (`Y: 1470px to 1920px`):** Covered by YouTube Shorts title, channel handle, and the **"Related Video"** link.
  - **Right Edge Reserved (`X: 930px to 1080px`):** Covered by Like, Comment, and Share buttons.
- **Shorts Split-Screen Rule:** Whenever Ethan and Maya appear in a split-screen inside a Short, use a **Top / Bottom vertical split** (`Top: Y 0–960`, `Bottom: Y 960–1920`) instead of a horizontal Left / Right split.

### Voiceover & Timing Rules
- **Long-Form Pauses:** `150ms–350ms` between normal lines; `400ms` after major scientific reveals.
- **Shorts Pauses:** Maximum **`0.15s` (`150ms`)** gap between lines to maintain high Viewed-vs-Swiped retention.
- **Captions (Shorts Only):** Render dynamic, high-contrast word-by-word or 2–3 word phrase captions centered at `Y: 1280px` (bold sans-serif, white fill with dark slate stroke `#0F172A`, active word highlighted in `#FACC15` or `#38BDF8`).

---

## 2. Long-Form Hook Refinements (`0:00–0:23` | `1920x1080`)

### Azure Speech Script (`0:00–0:23`)
```text
[tense curiosity] Why do you go silent when you're hurt, and never say why?
[quiet intensity] You look calm. But lab sensors caught your heart racing past one hundred. What does it cost?
[thoughtful reflection] Or maybe you're on the other end, staring at a message marked Seen, wondering why they went cold.
[calm wonder] In our last video, we sat with the person waiting, and saw why that silence hurts like a real injury.
[tense curiosity] Today, we flip the camera around.
```

### Timestamped Remotion & `synth.py` Fixes
- **`0:00–0:04` ("Why do you go silent…"):**
  - **Layout Fix:** Shift the `MAYA` chat card slightly left (or hide the bedroom window during this wide shot) so the chat card does not overlap the window frame.
  - **Typing Dots Animation (`0:01–0:02` on "never say why"):** Slightly scale up the chat input bar (`1.0 -> 1.06`), turn the pulsing typing dots red (`#EF4444`) for 4 frames, and backspace them out one by one (`• • •` → `• •` → `•` → empty) instead of showing a static dash.
  - **`synth.py`:** Crisp mechanical backspace/delete click synced to each dot disappearing.
- **`0:03–0:08` ("You look calm. But lab sensors…"):**
  - **Facial Expression Fix:** Keep Ethan's mouth and eyebrows **100% neutral/deadpan** from `0:00` through `0:08` so his face matches the `"OUTSIDE: CALM"` badge. Do not switch to a sad frown while `"OUTSIDE: CALM"` is visible.
  - **Connector Line Fix:** Change the dashed line linking Ethan's red chest sensor dot to the dark navy `"INSIDE"` panel from white to red (`#EF4444`) or dark slate (`#1E293B`) so it contrasts clearly against the light-blue wall.
  - **Gauge Needle Fix (`0:05–0:07`):** Inside the `"INSIDE"` panel, animate the top-left gauge needle sweeping smoothly from left to right into a red danger zone in sync with the BPM counter climbing `72` → `87` → `100+`.
  - **`synth.py`:** Replace the single heartbeat thump with **3 accelerating heartbeat thumps** synced to `72` (`0:05`), `87` (`0:06`), and `100+` (`0:07`), followed by a sharp UI tag pop on `"COST?"` (`0:08`).
- **`0:09–0:14` ("Or maybe you're on the other end…"):**
  - **Split-Screen Framing Fix:** Hide the half-cropped bedroom window on the far-right edge of Ethan's panel for the entire duration of the split screen (`0:09–0:22`) so Ethan and the wall clock are cleanly framed.
  - **"Went Cold" Visual Boost (`0:13–0:14`):** Increase the icy-blue frost tint opacity on Ethan's right half, render 4–5 larger snowflakes with a visible cyan stroke (`#38BDF8` border on white fill) for contrast against the light wall, and add a quick 2-frame horizontal shiver (`translateX: -3px <-> +3px`) to Ethan on the word `"cold"`.
  - **`synth.py`:** Crystalline ice-freeze shimmer on `"went cold"`.
- **`0:15–0:21` ("In our last video…"):**
  - **Remove "PART 1" Friction:** Change the center card header from `"PART 1"` to `"SIDE A"` so first-time viewers from the YouTube Home feed do not feel like they missed a prerequisite episode.
  - **Remove Floor Spotlight:** Remove the yellow floor glow underneath Maya's shoes on the rug.
  - **Break the 5-Second Static Hold (Staggered Beats):**
    - `0:15` (*"In our last video"*): Center card pops in showing only the red Play icon.
    - `0:17` (*"we sat with the person waiting"*): Text `"SIDE A: THE ONE WAITING"` reveals next to the Play icon; Maya's orange torso alarm halo pulses outward.
    - `0:19` (*"and saw why that silence"*): A red crack line or muted-speaker icon animates across the card.
    - `0:21` (*"hurts like a real injury"*): The `"[+] INJURY"` badge slams onto the card with a subtle 2-frame camera shake.
- **`0:22–0:23` ("Today, we flip the camera around"):**
  - **Camera Flip Transition:** Remove the two yellow spinning arrows from the empty background wall. Instead, as Maya's panel slides out, animate a camera viewfinder bracket (`[ ]` with a `"SIDE B: THE SILENT ONE"` tag) locking directly onto Ethan while pushing the camera in (`scale: 1.0 -> 1.25`) toward his head and chest.

---

## 3. Short #1: The Heart-Rate Paradox (`1080x1920`)
- **Composition ID:** `Short01_HeartRateParadox`
- **Publish Slot:** Monday @ 6:00 PM Lisbon Time
- **Target Runtime:** ~38 seconds
- **Reused Assets:** Maya on green sofa + `"Seen 3:14 PM"` bubble, Ethan on bed + `MAYA` chat card, `"OUTSIDE: CALM"` pill, dark navy `"INSIDE"` panel with sweating Brain, gauge, and BPM counter.

### Azure Speech Script (`Short01_HeartRateParadox`)
```text
[tense curiosity] When someone goes completely silent during an argument, you think they don't care.
[quiet intensity] Lab sensors proved the exact opposite.
[calm wonder] Look at Ethan. On the outside, his face is blank. He stares at Maya's text and says nothing.
[tense curiosity] It looks like cold manipulation.
[quiet intensity] Flip on the biometric sensors from John Gottman's famous relationship lab.
[tense curiosity] While Ethan sits frozen like a statue, his heart rate spikes past one hundred beats per minute.
[quiet intensity] Cortisol floods his bloodstream. His brain registers the emotional conflict like a physical threat.
[thoughtful reflection] He isn't shutting you out to win. He's pulling the emergency brake because his nervous system is drowning.
[tense curiosity] Tap the related video below to see why his brain unplugs his ability to speak.
```

### Scene-by-Scene Remotion & `synth.py` Blueprint
1. **`0:00–0:04` ("When someone goes completely silent…"):**
   - **Visual:** Top/Bottom vertical split-screen (`Top: Y 0–960` Maya on green sofa with pulsing orange alarm halo and `"Seen 3:14 PM"` bubble; `Bottom: Y 960–1920` Ethan sitting deadpan on bed holding phone). On `"don't care"`, apply an icy-blue frost overlay and cyan-outlined snowflakes over Ethan's bottom panel.
   - **`synth.py`:** High-pitched crystalline freeze chime at `0:03`.
2. **`0:04–0:07` ("Lab sensors proved the exact opposite"):**
   - **Visual:** A glowing red biometric laser line sweeps vertically from `Y: 0` to `Y: 1920`, dissolving the split-screen into a full-screen vertical close-up of Ethan sitting on his bed (`scale: 1.35`).
   - **`synth.py`:** Low-frequency sonar scan sweep.
3. **`0:07–0:12` ("Look at Ethan. On the outside…"):**
   - **Visual:** Ethan's face stays completely neutral. The `"OUTSIDE: CALM"` badge pops in at `Y: 780`. In the upper safe zone (`Y: 280`), the `MAYA` chat card appears (`"Hey, can we talk?"`). Ethan's typing dots (`• • •`) pulse, turn red, and backspace out on `"says nothing"`.
   - **`synth.py`:** Soft UI pop on `"OUTSIDE: CALM"`, rapid triple backspace click on `"says nothing"`.
4. **`0:12–0:15` ("It looks like cold manipulation"):**
   - **Visual:** A bold red rectangular stamp reading `"COLD?"` slams diagonally across the chat card.
   - **`synth.py`:** Heavy low-end stamp thud.
5. **`0:15–0:19` ("Flip on the biometric sensors…"):**
   - **Visual:** Camera pushes in toward Ethan's torso. A red sensor dot (`#EF4444`) pulses on his chest with a red dashed connector line drawing upward to open the dark navy `"INSIDE"` panel at `Y: 300–750`.
   - **`synth.py`:** Medical telemetry activation beep.
6. **`0:19–0:24` ("While Ethan sits frozen…"):**
   - **Visual:** Inside the `"INSIDE"` panel, the sweating Brain character panics. The BPM counter rapidly climbs `72 → 87 → 100+` while the top-left gauge needle sweeps into the red zone.
   - **`synth.py`:** 3 accelerating heartbeat thumps + rising pitch tension synth.
7. **`0:24–0:29` ("Cortisol floods his bloodstream…"):**
   - **Visual:** A translucent red liquid wave rises across the bottom 35% of the `"INSIDE"` panel. An orange warning pill `"THREAT DETECTED"` flashes above the sweating Brain.
   - **`synth.py`:** Double clinical alarm beep.
8. **`0:29–0:34` ("He isn't shutting you out to win…"):**
   - **Visual:** The `"COLD?"` badge shatters and fades. Inside the `"INSIDE"` panel, the sweating Brain grabs a heavy red industrial lever labeled `"EMERGENCY BRAKE"` and pulls it down hard.
   - **`synth.py`:** Metallic lever clank + hydraulic air release.
9. **`0:34–0:38` ("Tap the related video below…"):**
   - **Visual:** Background dims by 30%. A glowing white-and-red pill badge reading `"FULL STORY BELOW"` with a bouncing downward arrow animates at `Y: 1360`, pointing directly toward the YouTube Shorts Related Video link.
   - **`synth.py`:** Crisp double UI chime.

---

## 4. Short #2: The Speech-Center Shutdown (`1080x1920`)
- **Composition ID:** `Short02_BrocasShutdown`
- **Publish Slot:** Wednesday @ 6:00 PM Lisbon Time
- **Target Runtime:** ~40 seconds
- **Reused Assets:** Ethan bedroom scene, dark navy `"INSIDE"` panel, sweating Brain character, 2D side-profile brain scan diagram (Amygdala + Broca's Area nodes).

### Azure Speech Script (`Short02_BrocasShutdown`)
```text
[tense curiosity] Have you ever been hurt so badly that you physically couldn't form words?
[quiet intensity] You know what you want to say, but your throat locks up.
[calm wonder] You aren't failing at communication. Your brain literally just unplugged your mouth.
[tense curiosity] In 1996, Harvard researchers put overwhelmed brains inside a PET scanner.
[quiet intensity] When emotional distress hits a breaking point, the amygdala pulls the fire alarm.
[tense curiosity] At that exact second, Broca's area—the region that turns thoughts into speech—goes completely dark.
[thoughtful reflection] Your brain redirects every drop of energy toward survival, leaving you with zero bandwidth for sentences.
[calm wonder] So when someone asks "Why won't you just talk to me?", the truth is: their speech center is offline.
[tense curiosity] Tap the related video right here to learn how to bring a frozen brain back online.
```

### Scene-by-Scene Remotion & `synth.py` Blueprint
1. **`0:00–0:04` ("Have you ever been hurt so badly…"):**
   - **Visual:** Medium close-up on Ethan sitting on his bed holding his phone (`Y: 700–1350`). A white speech bubble pops up near his mouth filled with scrambled symbols (`#@!&?`), then fractures down the middle and drops off-screen on `"couldn't form words"`.
   - **`synth.py`:** UI pop followed by a sharp glass/ceramic crack.
2. **`0:04–0:08` ("You know what you want to say…"):**
   - **Visual:** A thought cloud appears above Ethan's head (`Y: 320`) containing clear text: `"That really hurt me."` Simultaneously, a heavy red padlock icon snaps shut right over Ethan's throat/mouth.
   - **`synth.py`:** Heavy mechanical padlock click.
3. **`0:08–0:12` ("You aren't failing… unplugged your mouth"):**
   - **Visual:** Camera zooms into Ethan's head. Inside the dark navy `"INSIDE"` panel, the sweating Brain character yanks a thick yellow power plug out of a wall socket labeled `"VOICE"`. Sparks fly and the socket light turns off.
   - **`synth.py`:** Electrical unplug spark + descending power-down hum.
4. **`0:12–0:16` ("In 1996, Harvard researchers…"):**
   - **Visual:** The `"INSIDE"` panel expands to display a clean 2D side-profile brain scan diagram with a clinical header tag: `"HARVARD PET SCAN (1996)"`.
   - **`synth.py`:** Soft medical scanner pulse.
5. **`0:16–0:20` ("When emotional distress hits…"):**
   - **Visual:** The almond-shaped node in the center of the brain diagram (**Amygdala**) turns bright neon red (`#EF4444`) and emits concentric pulsing alarm rings.
   - **`synth.py`:** Urgent double alarm pulse.
6. **`0:20–0:26` ("At that exact second, Broca's area…"):**
   - **Visual:** The frontal speech node (**Broca's Area**) flickers twice in cyan and then goes completely dark grey (`#1E293B`). A status badge pops out: `"BROCA'S AREA: OFFLINE"`.
   - **`synth.py`:** Heavy circuit-breaker snap.
7. **`0:26–0:31` ("Your brain redirects every drop…"):**
   - **Visual:** Glowing yellow energy particles drain out of the dark `"SPEECH"` region along a neural pathway and flood into the glowing red `"SURVIVAL"` region.
   - **`synth.py`:** Fast whooshing energy transfer sweep.
8. **`0:31–0:36` ("So when someone asks…"):**
   - **Visual:** Top/Bottom split-screen: Top half shows Maya with a speech bubble `"Why won't you talk?!"`; Bottom half shows Ethan with a dark `"404: SPEECH OFFLINE"` badge over his mouth.
   - **`synth.py`:** Error buzz tone.
9. **`0:36–0:40` ("Tap the related video right here…"):**
   - **Visual:** A bright green-and-white pill badge `"HOW TO BREAK THE FREEZE"` with a bouncing downward arrow animates at `Y: 1360`, pointing to the Related Video link.
   - **`synth.py`:** Crisp ascending double chime.

---

## 5. Short #3: Fight vs. The Silence Vacuum (`1080x1920`)
- **Composition ID:** `Short03_SilenceVacuum`
- **Publish Slot:** Friday @ 7:00 PM Lisbon Time
- **Target Runtime:** ~39 seconds
- **Reused Assets:** Maya sofa scene + `"Seen 3:14 PM"` card, Ethan bedroom scene + `"OUTSIDE: CALM"` & `"INSIDE"` 100+ BPM sensor panel, `[+] INJURY` badge.

### Azure Speech Script (`Short03_SilenceVacuum`)
```text
[tense curiosity] Why does being ignored hurt way worse than a screaming argument?
[quiet intensity] In a normal fight, even an angry reply gives your brain one crucial thing: data.
[calm wonder] You know where they stand, your nervous system peaks, and the storm passes.
[tense curiosity] But when someone goes completely silent, it creates a psychological vacuum.
[quiet intensity] Staring at "Seen 3:14 PM", your brain has zero data—so it invents the worst possible story.
[tense curiosity] Meanwhile, the silent partner isn't winning either.
[quiet intensity] Swallowing your words keeps the room quiet, but forces your own body to absorb the entire shockwave.
[thoughtful reflection] One person starves for a signal, while the other drowns in noise.
[tense curiosity] Tap the related video below to see how both sides can break the loop.
```

### Scene-by-Scene Remotion & `synth.py` Blueprint
1. **`0:00–0:04` ("Why does being ignored hurt way worse…"):**
   - **Visual:** Two stacked comparison cards appear in the upper half: `"LOUD FIGHT"` (orange) vs. `"TOTAL SILENCE"` (icy blue). On `"hurt way worse"`, the `"TOTAL SILENCE"` card scales up (`1.15x`) and the red `"[+] INJURY"` badge slams onto it.
   - **`synth.py`:** Heavy impact thud + subtle camera shake.
2. **`0:04–0:09` ("In a normal fight…"):**
   - **Visual:** Maya and Ethan face each other with jagged orange speech bubbles bouncing rapidly between them. On `"data"`, the jagged bubbles transform into green data packets labeled `"SIGNAL RECEIVED ✓"`.
   - **`synth.py`:** Clean digital confirmation ping.
3. **`0:09–0:12` ("You know where they stand…"):**
   - **Visual:** A clean white stress-curve line graph rises to a peak and smoothly settles back down to a green baseline labeled `"RESOLVED"`.
   - **`synth.py`:** Soft descending resolution chord/chime.
4. **`0:12–0:16` ("But when someone goes completely silent…"):**
   - **Visual:** The line graph snaps off a cliff. Maya sits alone on her green sofa while the background darkens and a deep navy circular void (`"VACUUM"`) expands behind her.
   - **`synth.py`:** Low reverse-suction vacuum whoosh.
5. **`0:16–0:22` ("Staring at Seen 3:14 PM…"):**
   - **Visual:** Maya's `"Seen 3:14 PM"` card pops in above her. Because there is no reply, three dark storm-cloud bubbles sprout upward from the card reading: `"THEY HATE ME?"`, `"IT'S OVER?"`, `"MY FAULT?"`.
   - **`synth.py`:** Three rapid escalating UI pops.
6. **`0:22–0:31` ("Meanwhile, the silent partner… absorb the entire shockwave"):**
   - **Visual:** Fast vertical whip-pan down to Ethan sitting deadpan on his bed. The `"OUTSIDE: CALM"` tag appears to his left, while inside his chest a red internal shockwave ring pulses rapidly alongside the `"100+ beats / min"` counter.
   - **`synth.py`:** Muffled, heavy internal bass shockwave thump synced to the chest rings.
7. **`0:31–0:35` ("One person starves for a signal…"):**
   - **Visual:** Top/Bottom vertical split-screen:
     - **Top Half (Maya):** Searching with a blinking red `"NO SIGNAL"` icon.
     - **Bottom Half (Ethan):** The `"INSIDE"` panel showing the sweating Brain overwhelmed by red static waves (`"TOO MUCH NOISE"`).
   - **`synth.py`:** Short radio-static burst.
8. **`0:35–0:39` ("Tap the related video below…"):**
   - **Visual:** A bright white-and-cyan badge `"BREAK THE SILENCE LOOP"` with a bouncing downward arrow animates at `Y: 1360`, pointing directly to the Related Video link.
   - **`synth.py`:** Crisp double UI pop.

---

## 6. Weekly Publishing & Funnel Checklist (Lisbon Time)

| Asset | Day | Lisbon Time | UK Time | US East (ET) | US West (PT) | YouTube Studio Action |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Long-Form Video (10+ min)** | **Saturday** | **2:00 PM** | 2:00 PM | 9:00 AM | 6:00 AM | Upload Friday night; schedule for Saturday 14:00 Lisbon. Enable mid-roll ads once monetized. |
| **Short #1 (`Short01_HeartRateParadox`)** | **Monday** | **6:00 PM** | 6:00 PM | 1:00 PM | 10:00 AM | Link Saturday's 10-min video in the **"Related Video"** box inside YouTube Studio. |
| **Short #2 (`Short02_BrocasShutdown`)** | **Wednesday** | **6:00 PM** | 6:00 PM | 1:00 PM | 10:00 AM | Link Saturday's 10-min video in the **"Related Video"** box inside YouTube Studio. |
| **Short #3 (`Short03_SilenceVacuum`)** | **Friday** | **7:00 PM** | 7:00 PM | 2:00 PM | 11:00 AM | Link Saturday's 10-min video in the **"Related Video"** box inside YouTube Studio. |