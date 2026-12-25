# Tools and Assets

## Direct tool use
Use the applicable configured tool and reuse working commands, templates and editable outputs. Write only the custom code needed to achieve the visual result. Keep the artwork and motion at the episode’s quality standard.

| Task | Preferred route |
| --- | --- |
| Guide and tracker | Markdown in Intuitively-Guide for production records, Notion connector for ideas and script copies |
| Layered artwork and alpha exports | Inkscape CLI |
| Flows and relationships | Mermaid CLI, then restyle editable parts for the episode |
| Equations | Typst |
| Highlighted code | Shiki. Execute the example in Node or Python |
| Story scenes | Generate Flat Vector Science Cosmos picture clips in [[Intuitively/Studio/Explainer Video Styles\|explainer-video]]. The shared runtime serves both Codex setups. |
| Detail scenes and transitions | Python and layered SVG, Inkscape, Node.js with Sharp and FFmpeg. Keep editable sources with rendered shots. See [[Intuitively/Studio/Intuitively Edit Standard#Remotion workflow\|Remotion workflow]]. |
| Editorial and finishing | Remotion for the timeline, captions and sound. Handle minor finishing and overlays in Remotion or code. |
| Data and motion | Use one timing and data map across illustration, motion, captions and sound. Standalone Three.js with GSAP is a rare exception for a specific 3D detail. The Flat Vector Science Cosmos runtime uses Canvas for story artwork. |
| Media and sound | FFmpeg for preparation, Remotion for editing and mixing |

The Windows launchers for Inkscape, Mermaid and Shiki are in D:/Intuitively/Animation Templates/Toolchain/Explainers/bin. HyperFrames uses Toolchain/node_modules/.bin/hyperframes.cmd. The shared Windows Remotion install and npm lockfile are in `D:/Intuitively/Animation Templates/Toolchain/Remotion`. Primary and Beta share the local toolchain and Intuitively-Guide checkout. Keep account credentials separate.

## Commands and dependencies
- [[Intuitively/Reference Library/Resolve Plugin Inventory|Resolve and Reactor inventory]] records the tools used by existing Resolve projects. Keep the version and dependencies with any reusable sources that use them.
- [[Intuitively/Reference Library/2D Explainers and Asset Sources#Local preparation tools|Commands and source library]] covers wrappers, SVG preparation and licensed art. The same note has [[Intuitively/Reference Library/2D Explainers and Asset Sources#Connect data in code|data-driven examples]].
- [[Intuitively/Reference Library/Three.js and GSAP Fidelity|Three.js and GSAP techniques]] and [[Intuitively/Reference Library/Audio Sourcing and Sound Design|audio sourcing]] are optional references. Open the relevant section when needed.
- [[Intuitively/Graphics Pack/Asset Registry|Asset Registry]] holds reusable assets and versioned dependencies. Keep pinned versions, editable sources, formats and rights. Use the local audio library before commissioning reusable assets. [Ambient asset intake](file:///D:/Intuitively/Asset%20Library/Reusable%20Ambient%20Assets.md)
