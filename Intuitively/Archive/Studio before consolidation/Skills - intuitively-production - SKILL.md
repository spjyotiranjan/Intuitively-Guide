---
name: intuitively-production
description: Produce, revise, review or package Intuitively Shorts, long-form episodes, reference edits and reusable assets. Apply the channel’s illustrated 2D direction, Resolve workflow and delivery settings.
---

# Intuitively production skill

Read [[Intuitively/Studio/Configured Tools|Configured Tools]] for every editorial and video task. When the creator starts a selected episode, use [[Intuitively/Skills/intuitively-narration/SKILL|the script-writing and narration guide]] for that video. Keep the shared instructions in this vault.

> [!important] In force for all upcoming videos · 19 December 2026
> Use **R03 for explaining**, **R06 for acting** and **R09 for mixing transitions**. A person encounters something surprising. Follow a detail into the mechanism. Show what changed and return to its consequence. Adapt the structure to the question and available time.

## Required workflow for Shorts and long form

Use the [[Intuitively/Studio/Configured Tools|configured tools]] directly for every applicable task. Use Inkscape CLI for layered SVG artwork and transparent exports, Mermaid CLI (`mmdc`) for flowcharts and relationships, Typst for formulas and Shiki for code highlighting. Run worked examples in Node or Python. Style diagram parts for the episode and animate them in Fusion. Use Vonk for data, FFmpeg for media preparation and Fairlight for sound.

**Prioritize the configured CLI for its intended asset task.** Reuse its existing commands, templates and editable output to reduce custom code and token use. Use custom code when the configured tool cannot achieve the needed result. Refine generated assets to the episode’s visual direction, with clear typography, original artwork and coherent colours. Preserve editable layers, animation quality and dynamic transitions in Fusion. Token savings must not lower video quality. Apply the final cut and motion check before handoff.

Build and revise the actual scenes in Resolve through Resolve MCP. Use native Fusion nodes for layered composites, masks, Text+, motion and dynamic transitions. Scripts may author native nodes. Keep the action editable. Never substitute a flattened custom render with a title overlay. Limit Three.js with GSAP or local HyperFrames to specialist elements. Use another route for a main scene or transition only at the creator’s explicit direction.

Work directly on the versioned timeline. Skip preflights, proofs, test edits, node readbacks, general technical reviews and QA logs. At the end of each edit or revision, run the [[Intuitively/Studio/Intuitively Edit Standard#Final cut and motion check|final cut and motion check]] and fix issues before handoff. Leave playback to the creator and the timeline stopped. Fix actual errors as they arise. Diagnose only the affected step if it fails or the creator requests it.

On an authorized export, render the approved timeline and use the render job’s completion or failure status. Do not verify the video during or after export. Skip playback, decoding, FFprobe, frame sampling, audio measurements and separate verification reports unless explicitly requested.

Start with [[Intuitively/Studio/Production Workflow|Production Workflow]] for the task, permissions and current episode. Apply the creator’s latest direction first. Preserve source files, project dependencies and licences.

## Choose the right reference

Open **Intuitively - TEST 01 - Call from Mom** in Resolve for the editable timelines. Keep further reference edits as new timelines in that project. The exported studies demonstrate individual techniques. Episode intros, captions, sound and delivery still follow the [[Intuitively/Studio/Intuitively Edit Standard|Edit Standard]].

**R03 · Explain by showing a difference**  
Give the viewer a moment to match the phone number before revealing the name. When the caller changes, hold the rest of the frame steady. Mark only the digits that changed. Use the same principle for code, diagrams and data.

**[R06 · Coffee in motion](file:///D:/Intuitively%20Final%20Videos/Reference%20Visuals/R06%20-%20Coffee%20in%20motion.mp4) · Acting and continuity · 38 s**  
![[Intuitively/Implementation/Reference Visuals/R06-04.png|322]] ![[Intuitively/Implementation/Reference Visuals/R06-11.png|322]]

At 4.4 s the eyes lead the lean. Around 7.2 s Mom’s glasses carry the portrait back into the room. Let the son and Mom register the surprise at different times. At 14–15.6 s the zero in the number opens onto the handset. Its position tells the viewer which number to follow.

**[R09 · Flight time](file:///D:/Intuitively%20Final%20Videos/Reference%20Visuals/R09%20-%20Flight%20time.mp4) · Transition mix · 41.6 s**  
![[Intuitively/Implementation/Reference Visuals/R09-01.png|322]] ![[Intuitively/Implementation/Reference Visuals/R09-13.png|322]]
![[Intuitively/Implementation/Reference Visuals/R09-21.png|322]] ![[Intuitively/Implementation/Reference Visuals/R09-25.png|322]]

| Elapsed | What carries the cut | Why it works |
| --- | --- | --- |
| 2.5–3.5 s | Push through the star on the mouse | Connect the player’s hand to the input device. |
| 8.1 s | Clouds cross the monitor | Follow one picture into the process that draws it. |
| 16.7–17.8 s | Reverse angle, reflection, blink | Return to the player before the eye becomes a diagram. |
| 26.9 s | Stopwatch hand sweeps the field | Switch from the full journey to a timed comparison. |
| 37.7 s | Filmstrips separate and one frame drops into the display | Put the measured interval back in context. |

Use [[Intuitively/Implementation/Caller ID - 2D Study#R09 · Mixed transitions and exports|R09]] to study continuity. Choose the transition that explains the relationship in this episode.

## Direct each sequence

**Continuous visual storytelling is a production priority for every format.** Design [[Intuitively/Studio/2D Scenes and Transitions#Continuous action across scenes|dynamic handoffs]] as part of each action. Follow a recognizable detail across the edit, vary the movement as in R06 and R09 and carry the action into the next beat.

1. **Write one line per beat.** Record the spoken cue, what viewers see first, the action, what changes, what carries across the cut and the first readable frame. For an analogy, state the real mapping and where it breaks. Rejoin the actual mechanism before drawing a conclusion.
2. **Stage a short original 2D scene.** Give the character a specific task and a readable silhouette. Layer foreground, room and background. Align gaze, hands, support, shadows and prop contact. Lead with the eyes, offset brows, head and shoulders, soften the wrist on release and let the pose settle. Give a second character time to react. Avoid rigid puppet motion, generic avatars and decorative loops.
3. **Choose a transition for the relationship.** Keep occasional decisive zooms for a change of scale. Mix them with cuts on action, foreground wipes, shape matches, reveals, reverses and quiet holds. Follow one visible object through the cut. Match its position, direction and speed. Reserve blur for rapid motion and land before introducing a label. If the connection is clearer with a simple cut, use it. No fixed order or quota.
4. **Make one process visible.** Trace a single image through CPU → GPU → display. Change the state where it arrives. Clear spent paths, pause on the result and return to the question. Replace idle dots, generic boxes, title cards and dashboard grids with the actual subject. Keep a readable hold on comparisons.
5. **Check the evidence.** Mark each example as measured, sourced or illustrative. Save inputs, version, units and limits. Derive picture, scale and labels from the same checked values. For steady cadence, 1,000 ÷ FPS gives milliseconds per interval. Over 50 ms draw three gaps at 60 FPS and six at 120 FPS, including both endpoints. Those 16.7 and 8.3 ms intervals alone cannot establish total input delay.

Use [[Intuitively/Studio/2D Scenes and Transitions|scene staging]] and [[Intuitively/Studio/Animation Timing|timing]] for the board and assembly.

## Give the scene and explanation one visual identity

- **Palette and surface.** Choose a distinct high-contrast palette for the episode. Carry one accent or silhouette from the environment to the diagram. Vary the matte paper, dark ink and fine printed motifs with the subject. Keep patterns away from type. Avoid neon, bloom, decorative gradients, QR codes and glowing paths.
- **Move the background separately.** Try a gentle 2–4% push or 8–20 px shift at 1080p with the action. Ease to rest for reading. Keep type, axes and measured distances steady.
- **Typography.** Start with Instrument Serif Italic for the concept and Manrope for labels, figures and units. Keep changing digits aligned. Check glyphs, licences, contrast and phone-size readability.
- **Artwork.** Use original layered illustrations, detailed props, licensed imagery and verified captures. Match perspective, edges, lighting and line weight. Keep generated material exceptional and reviewed. Never invent interfaces, code, labels, evidence or results.
- **Study with a purpose.** Use [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8) for composition and demonstrations and [Kurzgesagt](https://youtu.be/fEjvSbI_PT4) for character staging and spatial changes. Make original artwork, staging and motion. See [[Intuitively/Studio/Visual Direction|Visual Direction]] for annotated moments.

## Build, mix and deliver

1. **Confirm the brief.** Check the tracker ID, format, current revision and creator authorization. Write during production startup where needed. Verify the exact approved script, including both invitations, before synthesis. Use the [[Intuitively/Studio/Production Runbook|runbook]] and time to the take. Build [[Intuitively/Studio/Narration and Plugs|episode-specific plugs]] from just the logo and lettering after the hook and payoff.
2. **Start in the [[Intuitively/Graphics Pack/Asset Registry#Approved explainer library|approved library]].** EX-01 contains 48 matching SVG symbols. Reuse the verified compression example where relevant. Extend the library as we go. Log each tested addition’s ID, version, editable sources, rights, credits, evidence, formats and limitations in the registry and [[Intuitively/Graphics Pack/Pack Changelog|changelog]]. Preserve prior versions. Check [[Intuitively/Studio/2D Explainers and Asset Sources#Asset websites|asset websites]] for missing pieces.
3. **Compose in Fusion.** Follow the [[Intuitively/Studio/Intuitively Edit Standard#Resolve and Fusion workflow|Edit Standard]] and [[Intuitively/Studio/2D Explainers and Asset Sources#Local preparation tools|asset commands]]. Keep sources and controls editable.
4. **Mix around speech.** A1 holds narration. Keep A2 just audible and steady. Use A3 for interaction, A4 for selected transitions and A5 for material sounds. Place each transient on the visible action. Leave quiet cuts quiet. Keep the plug voice on A1. Preserve the original voice and timing of [[Intuitively/Studio/Narration and Plugs#Performance direction|word-level expression]]. Keep the recorded voice at its natural pitch. Follow [[Intuitively/Studio/Audio Sourcing and Sound Design#Mix priority|mix priority]].
5. **Package only as authorized.** For any cover, read the [[Intuitively/Skills/intuitively-thumbnails/SKILL|Intuitively thumbnail skill]] before starting. Apply [[Intuitively/Studio/Thumbnail Style|thumbnail rules]] and [[Intuitively/Studio/Thumbnail References|approved examples]]. Shorts need in-video captions. Long form needs a separate English.srt. Record [[Intuitively/Templates/Episode Note#Picture and sound decisions|episode decisions]]. Keep tests separate from release packages. A style choice grants no publishing approval.
