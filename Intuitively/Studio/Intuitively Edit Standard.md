# Intuitively Edit Standard

Applies to every Short and long-form edit and revision. Use the approved narration and version the timeline. Start at 1920 × 1080 for long form and 1080 × 1920 for Shorts, both at 30 fps with 48 kHz stereo, unless the brief specifies different settings. Keep source files and dependencies at stable paths, bin media by use and duplicate the timeline for substantial revisions.

Before building or revising picture, complete the [[Intuitively/Studio/Production Workflow#Plan and approve visuals|visual plan and approval]] in Production Workflow. Use the corrected A1 timing.

## 2. Arrange the timeline
| Track | Contents                     | Editing rule                                                                                                                                  |
| ----- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| V1    | Continuous picture           | Scene clips, illustrated examples, diagrams and scene-specific invitation animation. Check continuity even under V2.                          |
| V2    | Motion and transitions       | Short bridges, alternate visual beats and corrections. Trim both edges against the underlying picture.                                        |
| V3    | In-video captions for Shorts | Highlight the spoken word. Keep type clear of controls, faces, diagrams and the action.                                                       |
| V4    | Shorts emblem                | One editable top-left overlay from the first through the final frame. Keep it above scene motion and transitions. |
| A1    | Narration                    | Keep all spoken content at 100%. Protect breaths, deliberate beats and spoken invitations. Repair distracting gaps and rushed joins in clean quiet. |
| A2    | Ambient score                | Keep a continuous, barely audible tune beneath speech and pauses, including spoken invitations. Fade the programme edges. Avoid swells between words. |
| A3    | Interface                    | Isolate the sounds of actions that actually appear in this episode.                                                                           |
| A4    | Transitions                  | Use a short directional or material cue when it clarifies the move. Leave clean cuts quiet.                                                   |
| A5    | Foley and chimes             | Object sounds, paper, ink, latch, water and other accents.                                                                                    |
| A6    | Optional                     | Reserve for additional isolated sounds when needed. Leave stock plug audio out.                                                               |
| A7    | Optional location ambience   | Keep room tone barely perceptible. Ease it away under diagrams and keep it separate from the tune.                                            |

Keep sounds independently removable. Use a timeline marker per major beat and name the clips so muting or replacing one accent is easy. Use extra tracks only when a specific composite or overlap needs them.


## 3. Shape the story
Start every Short and long-form video with a [[Intuitively/Studio/Visual Guide#Animate the opening from frame one|purposeful entry animation from frame one]]. Check the opening subject and its first landing against the dialogue in the existing motion pass. This also applies to recuts.

Open on the subject in action as the narrator states the first fact. For Shorts, go straight from the hook into the explanation. Keep the [[Intuitively/Studio/Visual Guide#Persistent Shorts emblem|Intuitively emblem]] visible in the top left from frame one through the final frame. For long form, integrate the spoken opening invitation after the complete hook. In either format, show the mechanism and payoff before the closing invitation. Stage the spoken invitations within their recorded timing and include them in captions.

For every Short and long-form video, check that the recording and captions end with “like and subscribe to understand tech more intuitively.” Follow the required [[Intuitively/Reference Library/Narration and Plugs#Required closing line|closing line]] even when reusing an older take.

Use only the editable [[Intuitively/Graphics Pack/Channel Identity/Channel Identity|circuit mark and lettering]]. Carry a prop, trace or detail into the mark. Retain separate paths, masks, timing and colour controls, use the episode palette and keep score continuous. Leave banners, handles, fixed brand clips and stock brand sounds out. Design fresh [[Intuitively/Studio/Visual Guide#Animate the Intuitively logo through the story|logo animation and transitions]] for the spoken channel invitations.

Follow [[Intuitively/Studio/Visual Guide#YouTube plugs and comment prompts|YouTube plugs and comment prompts]]. Animate Like and Subscribe on the closing words in every cut. When inviting comments, time the action to the narrator’s question and carry the motion into the next beat.

Check [[Intuitively/Reference Library/Narration and Plugs#Can a first-time viewer recognize the plug?|first-listen clarity]] at the closing invitation in both formats and at the opening invitation in long form. Align the spoken name, readable wordmark and caption. Allow the listener to hear the final syllable and recognize the brand before the camera leaves. Keep the next teaching point and any loud accent clear of this moment.

## 4. Picture and pacing

Plan new or changed picture against the [[Intuitively/Studio/Visual Guide#Required reference review|reference review]] and [[Intuitively/Studio/Visual Guide#Episode palette|episode palette]]. Use occasional [[Intuitively/Studio/Visual Guide#Subtle background movement and depth|contrasting matte backgrounds]] at meaningful beats. Plan entry, readable hold and exit for each [[Intuitively/Studio/Visual Guide#Authentic visuals for real subjects|authentic capture or asset]].

Apply [[Intuitively/Studio/Visual Guide#Animate individual elements to the dialogue|dialogue-driven animation]] to every scene. Give each teaching element an independent cue and action. Withhold later outcomes, show the change as it is spoken and clear spent elements. Vary the transitions to suit the action.

### Remotion workflow
**Default for Shorts and long form.** Generate Flat Vector Science Cosmos story scenes with [[Intuitively/Studio/Explainer Video Styles|explainer-video]]. Assemble their picture-only clips on the Remotion timeline. Keep existing detail scenes and cinematic transitions in the layered Python and SVG workflow, with Inkscape for source artwork, Sharp for rendering and FFmpeg for versioned clips. Author the [[Intuitively/Studio/Transition References#Liquid Transition naming|Liquid Transition]] between scene sources in Remotion or in the existing scene code. Keep editable sources, per-frame controls, fonts, cue maps and render commands in the episode folder. Use Remotion for editorial assembly, captions, timing, colour and sound. Handle minor finishing, masks, corrections and overlays in Remotion or code.

1. Place the complete approved take on A1 and mark words, actions and scripted rests. Fit each action to the performance. Rework the picture if the viewer lacks time to follow the movement or compare the result. Before timing the picture, complete the [[#5. Voice and sound|recorded speech check]] on a versioned cut. Keep the original file and source timings.
2. Animate both sides on a common frame clock. Separate depth planes, follow an identifiable object and change the scene behind a moving foreground shape when appropriate. Use short weighted subframe sampling for fast movement. Keep stationary type sharp. Split rendered scenes at matching frames and retain controls for revision.
3. Conform the scene renders and sound cues to the same timing map. Version affected scenes when revising. Preserve both original and revised timelines. Check adjacent frames at the seams and leave playback to the creator.

Outside the explainer-video runtime, standalone Three.js and GSAP detail work remains exceptional. Only consider them when a specific spatial mechanism needs real 3D and the standard 2D approach cannot explain it clearly. Keep such work confined to that element. Layered zooms, parallax and cinematic reveals belong in the ordinary 2D workflow.

Use the relevant configured asset CLIs directly and prefer reusable commands and editable outputs. Keep the episode’s visual quality and motion intact. See [[Intuitively/Studio/Tools and Assets|Tools and Assets]] for commands and [[Intuitively/Studio/Visual Guide|Visual Guide]] for staging, references and motion timing.

Direct major scene changes as one continuous cinematic action. Choose from the [[Intuitively/Studio/Visual Guide#Preferred transitions between scenes and explanations|preferred transition patterns]]. Name what carries the eye across the boundary and what it becomes or does on arrival. Use the [[Intuitively/Studio/Visual Guide#Continuous action across scenes|transition standard]] for new or revised picture. Apply the [[Intuitively/Reference Library/Audio Sourcing and Sound Design#Transitions and sound cues|sound effects standard]] to scene actions and transitions on the same cue map.

## 5. Voice and sound

**Natural flow comes first.** Check both directions before picture work. Preserve the space the listener needs and add a beat when a thought, example, question or invitation feels rushed. Shorten an actual interruption only. Check the phrase before, the join and the line after as a single thought. When a revised read feels rushed, return to the original and compare the two in context.

**Overall level · 23 December 2026.** Apply the [[Intuitively/Reference Library/Audio Sourcing and Sound Design#Mix priority|overall level guidance]] to Shorts and long form starting with S12. After balancing the tracks, lift the complete programme about **1 dB** once, preserving the relative levels. Check the summed peak and note the actual lift. Carry it through export without adding it again.

> [!important] Check recorded speech on every Short, long-form cut and revision · 22 December 2026
> Listen to the opening 15 seconds at normal playback speed, then follow the full narration through the closing invitation. In long form, check the opening invitation and its joins. Compare the last clause, the join and the next phrase by ear against the directed script and waveform. Inspect dead air before the first word, pauses within a thought, crowded answers and abrupt changes of subject. A scripted pause marks an intention. Check whether its recorded length serves that intention.

1. **Keep the idea together.** On a copy of the timeline, cut only the excess quiet that interrupts the thought. A name, number and unit, setup and qualifier, or verb and object should sound connected. Keep breaths, consonants, tails, emphasis, genuine thinking time and deliberate reveals. Never run automatic silence removal, splice through a syllable or change speech speed to meet a target duration.
2. **Give a new thought room.** When one phrase runs into the next, split in clean quiet after the outgoing sound ends. Move the following section later just enough to hear the change. Keep matching room tone if the gap would sound hollow. Shorten a slow picture move first if the picture alone is late. Without a safe split, flag the exact line for review.
3. **Conform the whole edit.** Keep the source unchanged and A1 at 100%. Update word times, foreground actions, continuous background motion, compositing contacts, sound effects, markers and captions from the revised timing. Keep the music continuous. Check the edit in context at normal speed, including both sides of each repair and the opening 15 seconds. Confirm the first fact and the question still land clearly.

**A1 continuity check before handoff.** Account for each source range and every change in spacing, including the heads and tails. Compare the original recording with the edited A1. Reject clipped or repeated speech, missing breaths, clicks, speed changes, hidden trims or unexplained gaps. Note each changed boundary, reason and signed frame count in the episode note or a linked edit list. Preserve the unedited source and previous cut. Creator playback and approval remain separate.

Use Intuitively Professional in Fish Audio Drama 3 with the exact approved script. Check for an existing take, current provider limit, quote and pronunciation before spending. Use the longest continuous read the service allows. One take is authorized per approved production. Get separate approval for additional paid takes and reuse the approved take on recuts.

| Format    | Speed | Narration target including invitations and pauses |
| --------- | ----- | ------------------------------------ |
| Short     | 1.1×  | 50–55 seconds                        |
| Long form | 1.1×  | 10–11 minutes                        |
 
Apply the full [[Intuitively/Reference Library/Narration and Plugs#Performance direction|performance pass]] before synthesis. Verify **speed 1.1** at generation for every future take. Keep the natural pitch and level. Start with −2 dB of gain once, keeping every spoken word intact. Keep comic delivery clear of effects.

Follow [[Intuitively/Reference Library/Narration and Plugs#Preserve the take in Remotion|the narration rule]]. Correct spacing at clean phrase boundaries. Flag missing words, poor articulation or delivery problems that spacing cannot solve. Use [[Intuitively/Reference Library/Audio Sourcing and Sound Design|audio sourcing]] to keep a quiet score under the voice and place distinct accents on visible action.

**Required effects for Shorts and long form.** Open the [[Intuitively/Reference Library/Audio Sourcing and Sound Design#Transitions and sound cues|sound effects standard]] when spotting and mixing scenes. Cue each meaningful movement, contact, interface change, reveal and transition. Use varied, professional sounds and keep them subtle, audible in the mix and clear of words.

**Ambient score for Shorts and long form.** [[Intuitively/Reference Library/Audio Sourcing and Sound Design#Find fresh ambient music for Shorts and long form|Find fresh, engaging music]] for each episode and every score revision. Match the opening action, pace and changes in the story. Check recent selections, search licensed sources and use a new main track. Start A2 around 24–26 dB below active speech by section RMS. Keep it low through gaps and spoken invitations. Record the source, rights, placements, level and why the selection fits.

## 6. Review and deliver

### Final cut and motion check

**Mandatory continuity check.** Apply the [[Intuitively/Studio/Visual Guide#Every movement has a cause and a destination|motion continuity rule]] to every moving layer, including motion inside a clip. Trace each element muted from its trigger through contact to the visible result. Confirm the detail carrying the transition is recognizable at the landing and participates in the next action. Check the surrounding frames at phone size. Unmotivated travel, a detached symbol, an unexplained disappearance or a scene that feels spliced in blocks handoff. Fix the source, recheck both sides and record the cue, frames and outcome.

**Every cut and revision must pass the [[Intuitively/Studio/Visual Guide#Check for slow moves and dead zones|slow motion and dead zone check]].** In one focused pass on the assembled timeline, trace each spoken change to the actual subject and compare travel, contact, landing and the next cue. Include motion inside scenes and during spoken invitations. A technically smooth transition that drags still fails. A pointer, highlight, background loop or camera move over a completed diagram cannot satisfy a spoken change.

**Reject empty handoffs.** At the midpoint and peak speed, the viewer must still be following a meaningful detail. Rebuild flat colour gaps, full-frame covers that erase the action, arbitrary foreground wipes and repeated transition devices. Check this during the same motion pass.

**Reject broken character poses.** Apply [[Intuitively/Studio/Visual Guide#Character rig integrity|character rig integrity]] during the same motion pass. Follow the body, face, joints, hands, props and their points of contact through motion extremes and adjacent frames. A single break fails the shot. Repair and recheck it before handoff.

**Required before handoff.** Apply the [[Intuitively/Studio/Visual Guide#Keep the layer change invisible|invisible handoff rule]] to each transition, including those within a clip or during a spoken invitation. Check consecutive frames from departure through the settled placement. Inspect the seam, fastest frames and corners with overlays enabled. Within the scene composite, show only the two scenes and their carried element. Verify that one identifiable symbol stays in frame throughout and reaches its exact position and role in the next sequence. Added graphics, mask artifacts, exposed layers, a visibility gap, doubling, a speed or position jump, or a missed landing blocks review. Repair and recheck the affected frames.

Require the [[Intuitively/Studio/Visual Guide#Subtle background movement and depth|background motion check]] even during reading holds. Verify subtle background elements run as **seamless continuous loops on one unbroken global clock** — zero modulo jumps, snap-back resets, abrupt position shifts or repositioned background layers across scene joins and palette changes. Check frame one through the first landing, every change within a clip and every join with the final composite visible. Review the cue map and elapsed frames alongside the picture. Inspect adjacent frames wherever movement stalls, wraps or changes direction. Use the [[#5. Voice and sound|A1 continuity check]] in this pass. Creator playback and listening remain separate.

- Check that each authentic capture or asset is recognizable and legible on cue and moves smoothly into and out of the scene.
- For Shorts, check that the top-left emblem is legible and stays fixed from the first frame through every transition and the final frame. Check phone-size framing with captions and player overlays visible.
- Check the closing invitation in both formats and the opening invitation in long form at phone size with captions and overlays in mind. Confirm that the thumb and Subscribe action land on their words. Follow the departing object through its last frame. Retract its trail and any lines, masks or guides with it. The settled wordmark must be clean. If the script includes a joke, align the reaction with its delivery.
- Check the [[Intuitively/Reference Library/Audio Sourcing and Sound Design#Transitions and sound cues|sound effects standard]] in the assembled mix. Fix and recheck uncovered actions, missed sync, cartoon-like or inaudible cues and any effect that masks a word. Include scene movements, transitions and spoken invitations.
- Look for accidental abrupt cuts, clipped actions, gaps, one-frame flashes, stray inserts and duplicate frames. Preserve deliberate hard cuts and holds.
- Look for jitter, stutters, unintended freezes, position jumps, motion resets and uneven speed through transitions.
- Repair picture timing, paths, layer order or easing at the source. Protect the corrected speech rhythm and deliberate pauses. Recheck the repaired range and its joins. Record the spoken cue, time range, defect and outcome in the episode note. A failed or unchecked required item blocks review. Save the corrected timeline. Skip a repeat pass on an unchanged cut at export.


Repeat the reference pass before another visual edit. Skip similarity tests and extra reference viewing when checking or exporting an unchanged timeline.

Skip routine preflights, proofs, test edits, node readbacks, broad technical reviews and QA logs. The creator handles playback. Leave the timeline stopped.

### Delivery

> [!important] Never export automatically · Creator direction · 23 December 2026
> Do **not** export or render a final MP4 automatically when asked to make, edit, revise or test a video (including adherence or style tests). Save the Remotion timeline source and leave the preview paused in Remotion Studio for creator playback. Run an export **only** after the creator explicitly says to export, and record that instruction and date before starting a Remotion render job.

- Export the approved named timeline only when the creator explicitly instructs to export. Use high-quality H.264 MP4 with stereo AAC and rely on Remotion's render status. Skip video checks during and after export, including decode, playback, FFprobe, sampled frames and audio measurements, unless explicitly requested.
- Keep edits and intermediate assets in the working project. Leave intermediate review MP4s, DRPs, DRTs and ZIPs out of the handoff.
- Place the title-named MP4 and Thumbnail.png or Thumbnail.jpg under D:/Intuitively Final Videos/Shorts/S## or D:/Intuitively Final Videos/Long Form/L##. Short captions are in-video. Long form includes separate UTF-8 English.srt timed to the final speech, including both cues. Use short phrases, up to two lines of about 42 characters, with ordered timestamps and no overlap.
- Record the timeline, actual paths and render outcome. Use the [[Intuitively/Studio/Thumbnail Guide|Thumbnail Guide]] when preparing a cover. Authorization to export is scoped to local delivery.

## 7. Shorts · 14 December 2026
Keep the premise immediate and use one visible change per turn in the explanation. Keep active-word captions on V3 in short, high-contrast phrases clear of interface controls, the lower overlay and the action. Caption actual speech without performance tags. Time both spoken cues to scene-specific transitions.
