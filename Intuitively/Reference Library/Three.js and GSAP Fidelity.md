---
tags: [intuitively, animation, threejs, gsap]
kind: production-standard
updated: 2026-12-19
---
# Three.js and GSAP fidelity

> [!important] Creator direction · 17 December 2026
> When custom code is justified, aim for the best visual fidelity achievable with Three.js and GSAP. Build an original scene, test it at delivery size, and refine what the viewer can see. Save the working approach, references and checks in the episode or implementation note in Intuitively-Guide.

For precise 2D motion or simulation, keep the artwork consistent with [[Intuitively/Studio/Visual Guide#Continuous action across scenes]] and the edit in Remotion.

Use this guide when the shot calls for custom rendering. Start with [[Intuitively/Studio/Intuitively Edit Standard#Remotion workflow|Remotion]] and [[Intuitively/Studio/Visual Guide#Evidence and analogies|the analogy test]]. Reuse proven 2D assets.

## Design the shot

- Draw a recognizable silhouette and establish one point of focus. Check the action, type and labels at phone size.
- Keep illustrations, type and backgrounds on editable layers. Check colour, alpha and texture at delivery resolution.
- For explanations follow [[Intuitively/Studio/Visual Guide]]. Use clear animated 2D diagrams on a 2D background. Carry the same object, colours and direction into the diagram. Show depth with overlap, framing and changes of scale.

## Direct the motion

Use a paused GSAP timeline driven by the exact render frame and narration cues. Choreograph looks, anticipation, movement, contact, response and a readable settle. Keep the camera motivated and preserve screen direction. Let physical constraints determine the motion. A turning wheel follows distance travelled. A blocked signal stops at the surface. Follow [[Intuitively/Studio/Visual Guide#Timing chart]] and [[Intuitively/Studio/Intuitively Edit Standard]].

Keep editable source media, dependencies and rights with the production. Composite the element in Remotion or code.
