---
tags: [intuitively, resolve, production]
kind: edit-standard
approved: 2026-12-13
reference: INTU-1
updated: 2026-12-19
shorts_reference: INTU-5
---

# Intuitively edit standard

Plan [[Intuitively/Studio/Visual Direction#Scene variety|scene variety]]. Keep callbacks that reveal a changed outcome or meaning.

Follow [[Intuitively/Studio/Production Workflow|Production Workflow]]. The creator handles playback and listening.

> [!important] Start every episode here
> Edit in DaVinci Resolve. Save versioned timelines in the project and leave the current cut open for the creator. **No intermediate video exports, review MP4s, DRPs, DRTs or ZIPs during editing.** Deliver the final package when the creator approves the cut and asks for export. Production media needed by Resolve, such as a new animation or an individual sound, belongs with the working sources.

Use [[Intuitively/Skills/intuitively-production/SKILL|R03, R06 and R09]] for the visual treatment.

## 1. Set up the project

- Confirm the live approved script and production go-ahead. Keep the full tracker ID in the project notes and working folder. Start a new Resolve project for the episode. Use 1920 × 1080 (16:9) for long form and 1080 × 1920 (9:16) for Shorts, both at 30 fps with 48 kHz stereo. Match a different brief when supplied.
- Use `D:\Intuitively\Productions\<Episode ID>` for the working media. Bin narration, scenes, graphics, music, effects and shared elements separately. Keep the editable sources at their stable paths. Name scene clips for the action. Duplicate the timeline for substantial revisions and give each version a descriptive name.
- Start with the narration. Approve phrasing, energy, level and pauses before committing to pictures. Make separate duration markers for sections and short markers for changes in idea or action. Split speech at natural breaths. Plan 0.25 seconds of quiet between dialogue lines and 0.50 seconds at scene changes. Use one pause at a scene boundary. Count quiet already in the recording. Place the picture transition inside that pause. The creator checks the pacing by ear. Never cut off consonants or breaths.
- When a line goes, ripple the dialogue, picture, effects and markers together. Reuse the approved take for spacing, level and transition changes. Spend voice credits only when a different performance or wording is actually required and authorized.

## 2. Arrange the timeline

| Track | Contents | Editing rule |
| --- | --- | --- |
| V1 | Continuous picture | Scene clips, illustrated examples and diagram views, two scene-specific invitations. Check continuity even under V2. |
| V2 | Motion and transitions | Short bridges, alternate visual beats and corrections. Trim both edges against the underlying picture. |
| V3 | In-video captions for Shorts | Highlight the spoken word. Keep type clear of controls, faces, diagrams and the action. |
| A1 | Narration | The approved performance includes both invitations. Keep the whole track voice-only. |
| A2 | Ambient score | Keep a continuous, barely audible tune beneath speech, pauses, both spoken invitations. Fade the programme edges. Avoid swells between words. |
| A3 | Interface | Isolate the sounds of actions that actually appear in this episode. |
| A4 | Transitions | Use a short directional or material cue when it clarifies the move. Leave clean cuts quiet. |
| A5 | Foley and chimes | Object sounds, paper, ink, latch, water and other accents. |
| A6 | Optional | Reserve for additional isolated sounds when needed. Leave stock plug audio out. |
| A7 | Optional location ambience | Keep room tone barely perceptible. Ease it away under diagrams and keep it separate from the tune. |

Keep sounds independently removable. Use a timeline marker per major beat and name the clips so muting or replacing one accent is easy. Use extra tracks only when a specific composite or overlap needs them.

## 3. Shape the story

1. **Start inside the scene.** Let the first words and action establish the puzzle. Keep the tune barely audible. Reveal the premise immediately for Shorts. For long form give the hook time for its first proof.
2. **Finish the hook before the brand line.** Let the opening question land. Use the object already in view to motivate the next move.
3. **Write the invitation into the scene.** Carry an object or a line of motion into the circuit logo and lettering. Match the episode palette. Let the specific spoken line set the duration and reveal the mechanism as it ends.
4. **Follow one clear mechanism.** Establish a close-up, widen to show how the pieces relate, then carry a recognizable object into the technical explanation. Use an analogy when it helps, and show where it stops matching. Return to the opening question for the payoff.
5. **Close after the answer.** Return to the object or discovery, carry it into the approved spoken like-and-subscribe invitation and resolve the shot. Use humour only when the episode earns it.

Apply [[Intuitively/Studio/Narration and Plugs|Narration and Plugs]] to both formats. Use only the editable [[Intuitively/Graphics Pack/Channel Identity/Channel Identity|logo and lettering]]. Keep banner art, handles, badges, fixed clips and pre-recorded brand sounds out of new cuts.

## 4. Picture and pacing

### Resolve and Fusion workflow

> [!important] Fusion first applies to every new edit and revision
> Build and revise the actual scenes in Resolve through Resolve MCP. Use native Fusion nodes for layered composites, masks, Text+, motion and dynamic transitions. Scripts may author native nodes. Keep the action editable. Never substitute a flattened custom render with a title overlay. Limit Three.js with GSAP or local HyperFrames to specialist elements. Use another route for a main scene or transition only at the creator’s explicit direction.
>
> Use the [[Intuitively/Studio/Configured Tools|configured tools]] directly for every applicable task. Use Inkscape CLI for layered SVG artwork and transparent exports, Mermaid CLI (`mmdc`) for flowcharts and relationships, Typst for formulas and Shiki for code highlighting. Run worked examples in Node or Python. Style diagram parts for the episode and animate them in Fusion. Use Vonk for data, FFmpeg for media preparation and Fairlight for sound.
>
> Work directly on the versioned timeline. Skip preflights, proofs, test edits, node readbacks, general technical reviews and QA logs. Keep the [[#Final cut and motion check]]. Leave playback to the creator and the timeline stopped. Fix actual errors as they arise. Diagnose only the affected step if it fails or the creator requests it.

Use the [[Intuitively/Studio/Resolve Plugin Inventory|Resolve plug-in inventory]] to identify installed versions and test status. Keep a native fallback for each reusable effect. For new shots, use [[Intuitively/Studio/2D Scenes and Transitions|2D scenes and transitions]].

Use [[Intuitively/Studio/2D Explainers and Asset Sources#Connect data to Fusion|the Vonk data workflow]] for source-driven explanations and [[Intuitively/Studio/2D Explainers and Asset Sources#Local preparation tools|Inkscape, Typst, Shiki and Mermaid]] where relevant. Retain source files and editable controls.

Effective 19 December 2026 for all upcoming long form and Shorts. Apply [[Intuitively/Studio/Visual Direction#Visual standard for every new episode|the visual standard]] from storyboard to delivery.

1. **Start in the edit.** Mark narration, action and result. Search the [[Intuitively/Graphics Pack/Asset Registry|registry]], project bins, original artwork, licensed media and Resolve tools. Use proven elements first. Duplicate masters before adaptation. Record the version, dependencies, source and rights.
2. **Keep changes editable.** Use Resolve for timing and assembly, Fusion for layered art, Text+, masks, tracked labels, charts and transitions, and Fairlight for sound. Expose value, unit, position, colours, duration and safe area where useful. Use an editable composition if a preset cannot be controlled reliably.
3. **Assign specialist work deliberately.** Choose original layered illustration or verified source footage using [[Intuitively/Studio/Visual Direction#Build a convincing analogy|the analogy test]]. Use Three.js and GSAP or another configured specialist tool for a scoped 2D simulation or precise data behaviour under the Fusion-first rules above. Keep the main composite and editorial controls editable in Resolve. The artwork must look designed at final size.
4. **Reduce generation.** Prefer reusable, human-authored or licensed media and real captures. Generated imagery is an exception for a specific missing supporting element. Record the gap, source, rights and cleanup. Avoid generated sequences as the foundation of an analogy and never present a reconstruction as documentary evidence. Existing narration permissions and voice practices continue.
5. **Direct the transition.** Follow the [[Intuitively/Skills/intuitively-production/SKILL|Intuitively production skill]] and [[Intuitively/Implementation/Caller ID - 2D Study#R09 · Mixed transitions and exports|R09]]. Mix occasional pushes through a meaningful detail with cuts on action, wipes motivated by a prop, reverse angles, matched shapes and reading holds. Let the viewer see the connection before the next reveal. Keep sounds separate. Avoid repeated focus blurs and stock sweeps.

### Explaining a concept · 15 December 2026

Use **2D motion graphics on a 2D background** for a process, comparison, feedback loop or decision. Let a screen change, a signal travel, a branch open or a chart accumulate on the spoken cue. Give the result time to register. Keep direction, labels and colour roles consistent across the cut. Stop the path when its job is done.

**Give characters short, purposeful 2D scenes.** Animate a glance, decision, operation or reaction. Take the viewer from that action into an explanation through the same object, edge, gesture or motion. Pull back to the result. Use layered illustrations and masks in Fusion.

**No QR codes on screen.** Keep source links in the episode note and description. Avoid presentation slides, replay cards, logo walls and paragraphs that simply restate narration. Show the actual change. Integrate a brief source identity into the action. Label an illustrated demonstration clearly.

- Choose a distinct [[Intuitively/Studio/Visual Direction#Episode palette|episode palette]] for every video. Preserve clear silhouettes, coherent lighting and expressive illustrated characters where used. Keep colour roles consistent within each video and reinforce meaning with shape or words.
- Use restrained light or dark matte fields and subtle patterns for diagrams. Follow [[Intuitively/Studio/Visual Direction#Backgrounds, lettering and illustration|the background and typography rules]]. Show one cause and effect at a time. Keep type large enough for a phone. Preserve camera direction, object identity, labels and scale across a cut. Use the medium that best explains the physical action and finish the composite in Resolve.
- Keep entrances, reveals and exits crisp. Use purposeful acceleration, a small settle and enough still time to read. Move the viewer's attention when the spoken idea changes. Avoid unmotivated holds, repetitive zooms and slide-like text changes. A question deserves a visual beat.
- Link scenes and diagrams with a motivated push through a detail, foreground cover, matched action or pullback. Let the pattern follow more gently than the subject, then settle for comparisons. Maintain position and direction through the cut. Use clean cuts between the larger moves.

### Motion and interaction

Use [[Intuitively/Studio/Animation Timing#Timing chart|the timing chart]]. Carry a recognizable object through [[Intuitively/Studio/2D Scenes and Transitions#Continuous action across scenes|dynamic transitions]] with continuous position, direction and rhythm. Keep V1 and V2 aligned. Avoid duplicate wipes, flashes and stray sounds.

Lead gestures with the eyes, then head and shoulders. Give the other person time to respond. Align shoulder, elbow, wrist and fingertips. Animate reach, contact, response and release in that order. Anchor supporting hands and props. Trigger light, sound or interface response on contact.

Show each signal moving from its source to its destination. Stop at a break, hold the result and avoid accidental resets.

Keep hands, sleeves and the full forearm clear of solid objects throughout each reach.

## 5. Voice and sound

Follow [[Intuitively/Skills/intuitively-narration/SKILL|the episode script guide]]. Keep the existing narrator at natural pitch. Protect the [[Intuitively/Studio/Narration and Plugs#Performance direction|planned stress and pauses]] when trimming. Let the creator flag misplaced emphasis or unclear words in context.

Follow [[Intuitively/Studio/Audio Sourcing and Sound Design|Audio Sourcing and Sound Design]] for selecting score and ambience, timing effects, checking the mix, and logging new library sources.

Use the private Intuitively Professional voice in Fish Audio Drama 3. Verify the approved script and pronunciation first. The creator’s standing permission covers one Fish Audio take for each authorized production. Check the episode record before spending and request approval for additional paid takes. Reuse the authorized take for recuts.

| Format | Speed | Narration target including both invitations |
| --- | --- | --- |
| Short | 1.2× | 50–55 seconds |
| Long form | 1× | 10–11 minutes |

Time the actual recording before placing cuts. Keep long-form narration at its original speed in Resolve. If it runs long, check the spacing and flag any proposed script changes for approval. Start with the approved −2 dB voice trim, apply it once.

**Voice continuity · 17 December 2026.** Use the longest continuous Fish Audio read available. Check the current limit and quote on the approved text, then generate the whole script in one request whenever it fits. If a split is necessary, use the fewest large sections at natural breaks. Frequent restarts can change tone or exaggerate delivery.

Keep the same conversational voice and steady level throughout. Allow gentle inflection, including questions and humour. Avoid whispers, very quiet lines, abrupt changes of emotion or volume, and exaggerated emphasis. Discard cues that invite those shifts. Omit laughter and keep all directions out of captions.

**Pause timing · updated 18 December 2026.** Scripts may include pause cues or omit them. When cues are absent, shape dialogue spacing in the edit; their absence does not require a script revision. Use thought and scene boundaries to find natural edit points. Start around 0.25 seconds between lines and 0.50 seconds between scenes, adjusting for comprehension, cognitive load, visual action and transitions. A scene pause replaces the line pause. Protect the end of each thought and give viewers time to process it and register the next image. Place the transition within the available beat, count silence already present and keep the score continuous. See the [creator’s pause decision](https://app.notion.com/p/43990d4cab238135b590ccfd8ce77a2b).

Cut on clean pauses and shift dialogue clips to set line spacing. Tighten hesitation or open a beat for a question, discovery or transition. Protect breaths, word endings and connected phrases. Keep the untouched take, resync the picture, markers, effects and captions to the edited speech. See [[Intuitively/Studio/Audio Sourcing and Sound Design#Dialogue spacing]].

Apply [[Intuitively/Studio/Audio Sourcing and Sound Design#Mix priority|mix priority]] to the hook, diagrams, bridges, branding and payoff. Voice leads. Time a few distinctive, material-specific sounds to visible movement, contact and confirmation. Keep score and location ambience just perceptible. Protect consonants.

## 6. Review and deliver

### Final cut and motion check

At the end of every Short and long-form edit or revision, before creator handoff, make one focused pass on the assembled Resolve timeline. Use timeline timing and adjacent frames around clip boundaries, transitions and animated moves. Leave playback to the creator.

- Look for accidental abrupt cuts, clipped actions, gaps, one-frame flashes, stray inserts and duplicate frames. Preserve deliberate hard cuts and holds.
- Look for jitter, stutters, unintended freezes, position jumps, motion resets and uneven speed through transitions.
- Fix the affected trims, layer timing or Fusion keyframes and easing. Preserve narration sync. Recheck only the repaired sections and save the corrected timeline. Skip a repeat pass on an unchanged cut at export.

### Delivery

- Save the versioned timeline for the creator. Leave playback stopped.
- Render a single high-quality H.264 MP4 with stereo AAC. On an authorized export, render the approved timeline and use the render job’s completion or failure status. Do not verify the video during or after export. Skip playback, decoding, FFprobe, frame sampling, audio measurements and separate verification reports unless explicitly requested.
- Use `D:\Intuitively Final Videos\Long Form\L##\` for long-form packages and `D:\Intuitively Final Videos\Shorts\S##\` for Shorts. Number each selected format in its own continuous sequence after checking the selected pool. Discovery idea numbers are separate and never determine production numbering. Keep the approved title in the note and omit Windows-invalid filename characters on disk. For Shorts, store the title-named MP4 and `Thumbnail.png` or `Thumbnail.jpg`. For long form, also include `English.srt`. Keep scratch files and project history outside.
- For long form, time the UTF-8 SRT against the final speech, including both invitations, pauses and any cuts. The creator checks names and technical terms by ear. Use short natural phrases, preferably no more than two lines of 42 characters, ordered timestamps and no overlap. Keep captions separate for YouTube.
- Create a 9:16 cover for each Short and a 16:9 thumbnail for long form. Start from this episode’s opening question and the reveal the video actually delivers. Choose one focal idea and a short, high-contrast headline. Adapt the imagery, lettering and composition to the story. Apply [[Intuitively/Studio/Thumbnail Style]] for hierarchy, depth and mobile checks. Check at phone size and keep supporting symbols secondary. Make and refine covers locally. Use vidIQ for concepts and tests of locally made covers under [[Intuitively/Studio/vidIQ and YouTube Learning|vidIQ and YouTube Learning]].
- Record project, timeline and delivery paths. Scheduling and publication require separate authorization.

## 7. Shorts · 14 December 2026

The creator wants engaging in-video captions on every Short. Keep them on a separate visible track. Follow the actual speech in short phrases, emphasise the active word, use strong contrast and keep type clear of the right controls, lower interface and focal action. Leave out performance tags. A separate SRT is not required for Shorts.

### Cut to the voice

- Check the last syllable of the hook before the first invitation. Keep the answer clear before the final ask. Give both lines timed captions and scene-specific transitions within the Short.
- Choose one visible change for each turn in the explanation. Show the everyday situation and choose a physical scene when depth or contact helps the explanation. Carry the same object through the cut. Use flat diagrams for details that read better that way.
- A short licensed insert can identify an app or situation. Keep it replaceable, log the source and rights, and return to the animated explanation. Label simulated screens. A static image sequence or repeated push-ins cannot show the mechanism on their own.
- Bridge the outgoing and incoming shots on a shared movement or focus change. Keep important phrases together, especially a negation and the claim it qualifies.
