---
tags: [intuitively, production, visual]
---
# Explainer Video Styles

The single Explainer Video style for Intuitively is **Flat Vector Science Cosmos** (`kurzgesagt-cosmos`). Use the `explainer-video` Codex skill to generate story scenes in this style for Shorts and long form. Both Codex installations share the local engine at `D:/Intuitively/Animation Templates/Toolchain/Explainers/explainer-video`.

## Choose the treatment for each shot

For Shorts, apply the [[Intuitively/Studio/Visual Guide#Episode palette|vibrant Shorts palette]] to the story scene, detail layers and transitions. Replace blue in template artwork and use the same colours for the same objects across shots. Check the result at phone size.

- **Story scenes in Shorts and long form.** Generate every story scene in **Flat Vector Science Cosmos** (`kurzgesagt-cosmos`). This includes character action, scenes that show the viewer’s situation, illustrated analogies, narrative hooks and returns to the story. Use the template’s rounded vector shapes, expressive posing, layered depth and continuous movement with original episode artwork in the [[Intuitively/Studio/Visual Guide#Episode palette|Intuitively palette]]. A technical hook can open on actual evidence as a detail shot.
- **Detail scenes in Shorts and long form.** Keep the [[Intuitively/Studio/Intuitively Edit Standard#Remotion workflow|current studio treatment]] for genuine captures, diagrams, code, equations, benchmarks and mechanism close-ups. Use the episode’s established framing, illustration, type and palette.
- **Between scenes.** Keep the existing [[Intuitively/Studio/Transition References#Liquid Transition naming|Liquid Transition]] edit. Match a recognizable object, contour or motion across the outgoing and incoming views. Choose **Liquid Wipe**, **Shape Morph** or **Displacement** according to what carries the action. Plan timing on corrected A1 and follow the [[Intuitively/Studio/Visual Guide#Keep the layer change invisible|invisible handoff rule]]. Choose transitions using the studio continuity rules for each handoff.

Choose the number and length of story and detail scenes under [[Intuitively/Skills/intuitively-narration/SKILL#Choose the story and detail mix|the story and detail mix]]. In the cue map, record the spoken cue, Story or Detail, what changes on screen, and what carries through the next transition.

## Generate picture for Remotion

1. Complete the [[Intuitively/Studio/Production Workflow#Plan and approve visuals|normal narration, reference and visual approvals]]. Use the corrected A1 cue map to time the scene. Open `styles/kurzgesagt-cosmos/STYLE.md` and its demo for story-scene staging.
2. Keep an editable scene HTML file and its art and timing in the episode folder. Use the installed scene runtime with the episode’s original characters, assets and narration timings. Compose natively at **1080 × 1920 for Shorts** or **1920 × 1080 for long form**, using the timeline frame rate. Open the top-left safe area for the [[Intuitively/Studio/Visual Guide#Persistent Shorts emblem|Shorts emblem]].
3. Render the scene’s picture with `core/render/render-video.mjs`. Point it to the episode HTML and set the aspect, frame rate and intermediate clip path. Leave the audio argument unset. Handle voice, effects, score, captions and branding through the established Intuitively workflow. For an approved Short scene, run this PowerShell command from the episode folder.

   ```powershell
   $engine = 'D:/Intuitively/Animation Templates/Toolchain/Explainers/explainer-video'
   node (Join-Path $engine 'core/render/render-video.mjs') 'scene.html' --aspect 9:16 --fps 30 --out 'scene-picture.mp4'
   ```

4. Assemble the source clips on corrected A1 in Remotion. Apply the existing Liquid Transition edit where planned. Check the matched element and timing through the assembled transition in the normal focused motion pass. Follow the existing approval and export steps.

