---
tags: [intuitively, animation, production]
kind: standard
updated: 2026-12-19
---
# Animation Timing

Apply these timings directly to new and reused scenes.

Use [[Intuitively/Studio/2D Scenes and Transitions|2D scenes and transitions]] to plan the change of scale, moving background and still reading beat. Match position, direction and speed across both sides. Keep the pattern quiet while reading. Use [[Intuitively/Implementation/Caller ID - 2D Study#R09 · Mixed transitions and exports|R09]] as a timing example. Keep a motivated zoom in the repertoire. Vary the next move and allow a still comparison before leaving the diagram.

## Timing chart

Measure from the unchanged pose to the settled pose. At 30 fps a 6-frame change starting at frame 100 is complete at frame 106. Keep the rest of the phrase for reading. At another frame rate multiply seconds by the delivery rate and round to the nearest frame.

| Action | Frames at 30 fps | Milliseconds | Cue and finish |
| --- | ---: | ---: | --- |
| Short cursor move | 6–9 | 200–300 | Tip lands inside the target |
| Longer cursor move | 10–12 | 333–400 | Follow a clear path past faces and labels |
| Hover before a click | 2–4 | 67–133 | Hold still on the control. A narrated inspection can hold longer |
| Click, press or release | 3–6 | 100–200 | Feedback and sound begin on contact |
| Drag or reposition | 9–15 | 300–500 | Per leg. Keep the grab point attached through release |
| Inspector, menu or picker | 5–8 | 167–267 | Open after the trigger. Settle before a selection |
| Node, label or focus change | 4–7 | 133–233 | Activate on its word. Keep the centre fixed |
| Straight or elbow connector | 6–10 | 200–333 | One route, measured end to end |
| Return arc | 10–14 | 333–467 | Close the loop once. Leave the tip fixed |
| Bar, count or meter | 10–16 | 333–533 | Fill to the narrated value and hold |
| Annotation or underline | 9–15 | 300–500 | Finish clear of type and controls |
| Stagger within one group | 3–5 | 100–167 | Offset only related parts of one beat |
| Read a settled result | 18–36+ | 600–1,200+ | Give the viewer enough time to read the words or compare values |

A waveform, playback head, physical gesture or real-time process may follow its source. Split a longer explanation into meaningful states. Record any motion outside the chart with the timecode, reason and playback check. Review low-change intervals over two seconds. Keep a useful reading hold or add the next spoken step. Never pad time with drift, a spinning head or a looping effect.

## Cue sheet examples

Local frames in the 30 fps Edit Suite examples. Re-align these to each new recording. For every action record the cue word, start, settled frame, dependency, allowed visible state and remaining read time. Test the first instance before rendering all variants.

| Example | Move or reveal | Settled | What follows |
| --- | --- | ---: | --- |
| 7 · Caption | 88–100 | 100 | Select on 104 |
| 7 · Fill field | 123–135 | 135 | Open on 139 |
| 7 · Blue swatch | 156–164 | 164 | Select on 168 |
| 10–11 · Model | Dim through 28, activate 28–34 | 34 | Hold through the next shot |
| 122 · Ordinary operations | No label 42–48 | 48 | Only then start the route |
| 122 · Clear route | 48–58 | 58 | Keep the result absent until its word |
| 122 · Proceed | Check and label 74–80 | 80 | Read the completed decision |

## Timing in Fusion

1. **Board the visible action.** Apply [[Intuitively/Studio/Intuitively Edit Standard#Explaining a concept · 15 December 2026|the picture rules]] on every pass.
2. **Gate reveals.** Named context may start dim. Keep unintroduced outcomes, numbers, signals, labels, glows and branches fully hidden. Reveal on the spoken trigger and only after the incoming route completes. Preserve activation across cuts. A reset needs a narrated reason.
3. **Lock the diagram.** Reuse centres, baselines, ports and return curves. Clamp progress before easing, position, scale or opacity. Emphasise with colour or focus. Check boxes, icons and labels remain aligned, including repeats.
4. **Animate contact.** Land the cursor inside the target before triggering the click. Align the response and sound with contact.
5. **Vary motion.** Show the selection, screen update, waveform overlap or bar fill. Ban traveling glow arrows and consecutive decorative repeats. Use a fixed directional tip only where needed. Clear stray guides and idle dots, stop the signal on failure, and reject snapbacks.

## Three.js and GSAP · 17 December 2026

Use [[Intuitively/Studio/Intuitively Edit Standard#Resolve and Fusion workflow|Resolve and Fusion first]]. Apply [[Intuitively/Studio/Three.js and GSAP Fidelity]] when a shot benefits from custom code. Keep editable sources.
