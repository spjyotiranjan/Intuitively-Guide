---
tags:
  - intuitively
kind: runbook
---

# Production Runbook

Follow [[Intuitively/Studio/Production Workflow|Production Workflow]] first. The creator handles playback and listening.

> [!important] All upcoming Shorts and long-form videos
> Start with the [[Intuitively/Skills/intuitively-production/SKILL|Intuitively production skill]]. Use R03 for explanations, R06 for character motion and [[Intuitively/Implementation/Caller ID - 2D Study#R09 · Mixed transitions and exports|R09]] for a mix of occasional zooms and other transitions. Apply these decisions to existing episode notes too.

Before boarding, read the [[Intuitively/Studio/Visual Direction#2D animation reference|2D reference and art direction]], [[Intuitively/Studio/Intuitively Edit Standard#Resolve and Fusion workflow|Resolve workflow]], [[Intuitively/Graphics Pack/Asset Registry|asset registry]] and [[Intuitively/Studio/Audio Sourcing and Sound Design#Mix priority|mix priority]].

Use [[Intuitively/Studio/2D Scenes and Transitions|2D scenes and transitions]] for original illustrated scenes, moving backgrounds and handoffs to the mechanism. For new effects, check the [[Intuitively/Studio/Resolve Plugin Inventory|Resolve plug-in inventory]].

For each technical explanation, use [[Intuitively/Studio/2D Explainers and Asset Sources|2D explainers and asset sources]] before boarding. Record whether the claim is measured, sourced or illustrative. Tie the drawing, displayed values and movement to the same checked source. Keep a working fallback and a record of asset rights.

Use the [[Intuitively/Graphics Pack/Asset Registry#Approved explainer library|approved explainer library]] as the standard starting point and extend it as we go. Preserve unsaved changes and leave the timeline stopped.

## Strict selected-pool numbering

Each selected episode takes the next available number in its own format sequence. Shorts use S01, S02 and onward. Long form uses a separate L sequence. Discovery idea labels are independent and never determine the selected episode number. Check the selected pool before assigning the number, then use it consistently in scripts, Resolve projects and timelines, folders, exports and notes. Preserve the source idea identifier and relation. GPS discovery idea S07 is selected Short S06, tracker ID INTU-15. The production root remains keyed by tracker ID.

## Read first

Follow [[Intuitively/Studio/Production Workflow#Production handoff and implementation|the production workflow]]. Work directly on the versioned timeline. Skip preflights, proofs, test edits, node readbacks, general technical reviews and QA logs. At the end of each edit or revision, run the [[Intuitively/Studio/Intuitively Edit Standard#Final cut and motion check|final cut and motion check]] and fix issues before handoff. Leave playback to the creator and the timeline stopped. Fix actual errors as they arise. Diagnose only the affected step if it fails or the creator requests it.

Use [[Intuitively/Studio Home#Read by task|the studio read order]]. The [[Intuitively/Studio/Intuitively Edit Standard|edit standard]] owns track, picture, voice and delivery rules. Open [[Intuitively/Studio/Animation Timing]] before boarding. Current episode approvals, exceptions and evidence belong in its note.

1. Check [[Intuitively/Studio/Editorial Handoff|Editorial Handoff]], the current Notion revision and production authorization. Follow [[Intuitively/Studio/Configured Tools]] and [[Intuitively/Skills/intuitively-narration/SKILL|the per-video script guide]]. Secure exact approval before voice generation. Create the note from [[Intuitively/Templates/Episode Note|Episode Note]]. Use the full tracker ID under `D:/Intuitively/Productions/<Episode ID>`. Keep narration, animation sources, required media and working project resources here.
2. The creator’s standing authorization (16 December 2026) covers one Fish Audio narration take per authorized Intuitively production. Verify the approved revision and check for an existing take first. Record the actual charge. A second paid take requires separate approval. Use Intuitively Professional in Fish Audio Drama 3. Generate the whole script in one request when possible. Use the fewest long sections if necessary, keep delivery conversational without whispers or sudden changes of intensity, and set spacing with dialogue cuts and shifts under [[Intuitively/Studio/Intuitively Edit Standard#5. Voice and sound]]. Allow 50–55 seconds of narration at 1.2× for Shorts or 10–11 minutes at 1× for long form, including both invitations. Scripts may include pause cues or omit them; when absent, shape dialogue spacing in the edit without requiring a script revision. Start around 0.25 seconds between dialogue lines and 0.50 seconds between scenes, adjusting for comprehension, cognitive load and transitions. Measure the take, count existing quiet and mark changes of idea before cutting pictures. Use the scene pause for the transition. Reuse that take on revisions. Keep the continuous score barely audible and edit sounds individually against their visible actions.
3. Block the action to narration in Resolve. Use the [[Intuitively/Studio/Configured Tools|configured tools]] directly for every applicable task. Use Inkscape CLI for layered SVG artwork and transparent exports, Mermaid CLI (`mmdc`) for flowcharts and relationships, Typst for formulas and Shiki for code highlighting. Run worked examples in Node or Python. Style diagram parts for the episode and animate them in Fusion. Use Vonk for data, FFmpeg for media preparation and Fairlight for sound. Build and revise the actual scenes in Resolve through Resolve MCP. Use native Fusion nodes for layered composites, masks, Text+, motion and dynamic transitions. Scripts may author native nodes. Keep the action editable. Never substitute a flattened custom render with a title overlay. Limit Three.js with GSAP or local HyperFrames to specialist elements. Use another route for a main scene or transition only at the creator’s explicit direction.
4. Build [[Intuitively/Studio/Narration and Plugs|both plugs]] inside this episode, using only its voice take, palette, scene transitions and editable circuit mark and lettering. Include the lines in captions. Preserve the narrator’s natural voice on A1. Place the action on the stressed word and keep the punchline clear of sound effects.
5. Save the timeline. No intermediate exports. Follow [[Intuitively/Studio/Intuitively Edit Standard#6. Review and deliver|delivery settings]] after cut approval and an export request. On an authorized export, render the approved timeline and use the render job’s completion or failure status. Do not verify the video during or after export. Skip playback, decoding, FFprobe, frame sampling, audio measurements and separate verification reports unless explicitly requested.
6. Record timeline, title, paths and actual decisions. Keep publishing separate.

## Shared assets and experiments

Start with the local Asset Library for score and visual plates. Prefer authored and licensed sources. Only consider vidIQ generation for an unmet reusable ambient illustration or music need under [[Intuitively/Studio/vidIQ and YouTube Learning|vidIQ and YouTube Learning]]. Follow [reusable ambient asset intake](file:///D:/Intuitively/Asset%20Library/Reusable%20Ambient%20Assets.md) before putting a new asset into rotation. Make episode-specific assets locally and record source rights for any licensed inserts.

If the episode carries a YouTube learning experiment, record the source observation, change and evaluation signal in the episode note. Bring results and the measurement window back to the weekly editorial review.

Use the production time budget as a planning estimate.

[Studio Operations](https://app.notion.com/p/42d90d4cab23816a9f15d8405e8afa2c) · [Fish Audio setup](https://app.notion.com/p/42d90d4cab238122a1a2d98855ba0024) · [Fish Audio MCP](https://docs.fish.audio/overview/mcp)
