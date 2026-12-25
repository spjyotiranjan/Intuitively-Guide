---
tags: [intuitively, production]
kind: production-routing
---

# Intuitively Production Workflow

This is the starting map for local production, revisions, thumbnails, shared graphics and export delivery. Apply the creator's latest direction, then current vault standards. Check actual project files and live Notion records rather than assuming past status. Use `$intuitively-production` as the sole production skill entry point; use tools directly.

## Creator handles playback

Do not use Computer Use, UI automation or media playback. Work directly on the versioned timeline. Skip preflights, proofs, test edits, node readbacks, general technical reviews and QA logs. At the end of each edit or revision, run the [[Intuitively/Studio/Intuitively Edit Standard#Final cut and motion check|final cut and motion check]] and fix issues before handoff. Leave playback to the creator and the timeline stopped. Fix actual errors as they arise. Diagnose only the affected step if it fails or the creator requests it. These instructions supersede older review checklists in episode notes and linked guides. Record only approvals the creator gives.

## Start and route the work

Use the shared vault skills for style and production. Episode records establish script revisions, facts, evidence, rights and approvals. Keep episode-specific choices scoped to their tracker ID. Apply creator changes directly to the guide that owns the rule and check linked notes and templates in the same pass.

Use [[Intuitively/Studio/Configured Tools|Configured Tools]] across editorial, production and delivery on both accounts. At the creator’s request to start one video, open [[Intuitively/Skills/intuitively-narration/SKILL|the script-writing guide]]. Use the live Notion standard and existing revision. Keep the script in Review until approved, with both [[Intuitively/Studio/Narration and Plugs|episode invitations]] included. Discovery stays research-only.

> [!important] All upcoming Shorts and long-form videos
> Start with the [[Intuitively/Skills/intuitively-production/SKILL|Intuitively production skill]]. Use R03 for explanations, R06 for character motion and [[Intuitively/Implementation/Caller ID - 2D Study#R09 · Mixed transitions and exports|R09]] for a mix of occasional zooms and other transitions. Apply these decisions to existing episode notes too.

Before boarding, read the [[Intuitively/Studio/Visual Direction#2D animation reference|2D reference and art direction]], [[Intuitively/Studio/Intuitively Edit Standard#Resolve and Fusion workflow|Resolve workflow]], [[Intuitively/Graphics Pack/Asset Registry|asset registry]] and [[Intuitively/Studio/Audio Sourcing and Sound Design#Mix priority|mix priority]].

Use [[Intuitively/Studio/2D Scenes and Transitions|2D scenes and transitions]] for original illustrated scenes, moving backgrounds and handoffs to the mechanism. For new effects, check the [[Intuitively/Studio/Resolve Plugin Inventory|Resolve plug-in inventory]].

For each technical explanation, use [[Intuitively/Studio/2D Explainers and Asset Sources|2D explainers and asset sources]] before boarding. Record whether the claim is measured, sourced or illustrative. Tie the drawing, displayed values and movement to the same checked source. Keep a working fallback and a record of asset rights.

Use the [[Intuitively/Graphics Pack/Asset Registry#Approved explainer library|approved explainer library]] as the standard starting point and extend it as we go. Preserve unsaved changes and leave the timeline stopped.

1. Open [[Intuitively/Studio Home|Studio Home]] and [[Intuitively/Episodes/Episode Index|Episode Index]]. Resolve the release label to the full tracker ID, inspect the current episode note and linked Notion episode, approved script and creator authorization as needed. Identify the actual cut, format, assets and requested action before editing. An approved idea or Researching status alone does not authorize production.
2. For a production start read [[Intuitively/Studio/Production Runbook|Production Runbook]], [[Intuitively/Studio/Intuitively Edit Standard|Edit Standard]], [[Intuitively/Studio/Visual Direction|Visual Direction]], [[Intuitively/Studio/Animation Timing|Animation Timing]] and [[Intuitively/Studio/Thumbnail Style|Thumbnail Style]]. Follow additional required reading in Studio Home and the runbook. For a narrow revision, read Studio Home, the current episode, Edit Standard and relevant task notes.
3. For audio read [[Intuitively/Studio/Audio Sourcing and Sound Design|Audio Sourcing and Sound Design]]; for graphics read [[Intuitively/Graphics Pack/Graphics Pack Index|Graphics Pack Index]] and [[Intuitively/Graphics Pack/Asset Registry|Asset Registry]]; for packaging research read [[Intuitively/Studio/vidIQ and YouTube Learning|vidIQ and YouTube Learning]] and its linked Thumbnail Scout. Apply [[Intuitively/Studio/Three.js and GSAP Fidelity|Three.js and GSAP Fidelity]] to custom Three.js or GSAP work.
4. Before the first sketch or image prompt for every new or revised thumbnail, including Shorts and covers made during a full production, read the [[Intuitively/Skills/intuitively-thumbnails/SKILL|Intuitively thumbnail skill]], Thumbnail Style and [[Intuitively/Studio/Thumbnail References|Thumbnail References]]. Inspect one or two actual gallery images, including the closest approved illustrated study; use the linked original if a preview is missing. Follow the reference, vidIQ, approval, episode log and feed comparison steps in Thumbnail Style.
5. If a required source is unavailable, identify it, try the vault files and linked source, and continue independent work that can be verified. Keep production rules in the vault, with exceptions and approvals in the episode note.

## Production handoff and implementation

Build and revise the actual scenes in Resolve through Resolve MCP. Use native Fusion nodes for layered composites, masks, Text+, motion and dynamic transitions. Scripts may author native nodes. Keep the action editable. Never substitute a flattened custom render with a title overlay. Limit Three.js with GSAP or local HyperFrames to specialist elements. Use another route for a main scene or transition only at the creator’s explicit direction.

Use the [[Intuitively/Studio/Configured Tools|configured tools]] directly for every applicable task. Use Inkscape CLI for layered SVG artwork and transparent exports, Mermaid CLI (`mmdc`) for flowcharts and relationships, Typst for formulas and Shiki for code highlighting. Run worked examples in Node or Python. Style diagram parts for the episode and animate them in Fusion. Use Vonk for data, FFmpeg for media preparation and Fairlight for sound.

Treat [[Intuitively/Studio/2D Scenes and Transitions#Continuous action across scenes|continuous movement and dynamic transitions]] as a major part of both Shorts and long form. Plan the visual connection at each change of scene.

Reuse the episode note and `D:/Intuitively/Productions/<Episode ID>/` when present. Use the Episode Note template for a new note. Record the source script link and locked revision, agreed format and local paths. On resume inspect the last session, latest relevant output and unresolved blockers before repeating work.

Follow the runbook for narration authorization and credits. Align visual beats to the selected take. Match frame, colour and alpha settings. Preserve editable sources and versioned timelines.

Record implemented files, graphics versions, issues and next action in Obsidian. Update only relevant fields of the existing Notion episode when warranted, including Obsidian path and next action. Ground status and publication dates in the creator's decisions.

## Shared graphics

Start with the Asset Registry. Keep reusable assets versioned with editable inputs, dependencies, rights, source paths and format limits. Preserve versions pinned by episodes and record additions in the Pack Changelog.

## Delivery and learning

On an authorized export, render the approved timeline and use the render job’s completion or failure status. Do not verify the video during or after export. Skip playback, decoding, FFprobe, frame sampling, audio measurements and separate verification reports unless explicitly requested. Record the timeline, paths and actual status once. Keep publishing separate.

For post-release learning, use verified YouTube or vidIQ data when available, with source, measurement window, format and sufficient coverage. Compare like with like, link retention observations to the relevant beat and distinguish measurements from hypotheses. Record an actionable experiment in production notes and update existing Channel Analytics only when authorized; test and version graphics changes before reuse.
