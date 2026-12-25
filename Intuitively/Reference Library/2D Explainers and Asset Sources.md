---
tags: [intuitively, production, remotion, explanation]
kind: production-standard
updated: 2026-12-23
---

# 2D Explainers and Asset Sources

Start with the question the viewer should be able to answer. Complete the [[Intuitively/Studio/Production Workflow#Plan and approve visuals|visual plan and approval]] before building. Follow the [[Intuitively/Studio/Visual Guide#Episode palette|episode palette]] and keep the edit, timing, adjustable labels and final composite in [[Intuitively/Studio/Intuitively Edit Standard#Remotion workflow|the Remotion project]].

## Start with the evidence

**Approved 2D style.** In [[Intuitively/Implementation/Caller ID - 2D Study|Caller ID · R03]], compare a value on a handset with its enlarged version, the contact match and the same number under a changed condition. Keep contact labels illustrative. Use the smallest moving accent that identifies the cause. The approval of [[Intuitively/Graphics Pack/Asset Registry#Approved explainer library|EX-01]] covers the assets and measured example.

1. **State the claim.** Mark it as measured, sourced or illustrative. Save the exact source, revision, date, units, conditions and scope. Check it against the approved script. An analogy or a simulated trace needs a stated limit. Apply the [[Intuitively/Studio/Visual Guide#Authentic visuals for real subjects|authentic visual rule]] to every real-world subject. Obtain the authentic material before building the shot. Clearly label illustrations of general mechanisms and avoid invented precision.
2. **Choose the subject.** Start with a real capture, verified diagram or detailed authored illustration. Pick one detail the viewer can recognize when the view changes. Keep symbols secondary. Use a flat, matte, subtly patterned field, strong type hierarchy and one focal accent. Avoid neon, gradients, stock slide layouts, fake product screens and grids of interchangeable cards.
3. **Show the change.** Show the original condition, the action and the outcome in one continuous view where possible. Carry an edge, mark or motion into the next view. Reveal the number when its source is visible. Keep units, scale and reference points stable. For depth or contact, follow [[Intuitively/Studio/Visual Guide#Continuous action across scenes|2D scenes and transitions]] and show a second drawing, cutaway or overlapping foreground layer.
4. **Save the evidence with the scene.** Keep a read-only source copy, a working copy, a small validated CSV or JSON, the editable comp and the check frames. Record the source path, rights, transformations and fallback in the [[Intuitively/Templates/Episode Note#Picture and sound decisions|episode note]]. Avoid passing personal information, private captures, credentials or unreleased material to external services.

| Explanation | Evidence to use | Check before animation |
| --- | --- | --- |
| Real websites, repositories, apps, devices, icons, logos, photos and other real subjects | Actual screenshot, screen recording, footage, official asset or original image | Verify identity, version and usage rights. Carry a visible detail through each transition. |
| News or company and organization statements | Genuine screenshot of the original page, report, post or attributed coverage | Verify the wording, source and date. Choose page elements for both the entry and exit and preserve a readable hold. |
| Algorithm or program | A runnable example, version, test input, output and actual state changes | Match the code, execution order and result. Step discrete events without interpolation. |
| Browser or network | A controlled local example and a [performance trace](https://developer.chrome.com/docs/devtools/performance/save-trace) or [sanitized HAR](https://developer.chrome.com/docs/devtools/network/reference/) | Remove sensitive URLs, parameters, bodies and identifiers. Check time origin, units and what the measurement includes. |
| Image, compression or signal | A known source, exact processing settings and before/after measurements | Check dimensions, sampling, byte counts or round-trip results. Do not extrapolate from one sample. |
| System architecture or hardware | Current primary documentation, an authorized capture or a verified model | Check every arrow, direction and omitted step. Label the abstraction. Use generic symbols only where technically accurate. |
| Formula or chart | A checked derivation or dataset with units and ranges | Recalculate a typical point, an edge case and the result independently. Typesetting and diagram syntax cannot verify the claim. |

## Connect data in code

Keep inputs local and versioned. Use a small parser or the episode’s existing code to feed verified data into the Remotion composition. Use only the components the shot needs.

- **Simple CSV.** Read one local CSV file in code and map its columns to labels and values. Normalize to UTF-8 with plain, nonempty cells, decimal points and no embedded delimiters. Check header handling, the selected row and column and the correct unit.
- **Series and paths.** Parse local CSV or JSON for a list or named fields. Validate keys, row count and indexing. Use one selector for the active record. Map its values to a fixed scale and derive the coordinates in code. Drive the label, endpoint and highlight from the same value. Round only the displayed label.
- **Composition.** Use guides in the composition for both aspect ratios. Use local image assets for inputs or swaps and check source metadata in code. Keep guides out of the finished frame. Review file and script operations before use. Never run commands embedded in imported assets or point a composition at a live network feed for final delivery.
- **Working examples.** Use the local data example below to check the data mapping and dependencies. Retain the editable master and a fallback with the verified values baked into the motion.

### Worked example · Can compression make a file larger?

Use the [local data example](file:///D:/Intuitively/Asset%20Library/Explainer%20Symbols%20v1/Data%20example/) as a reproducible exercise. Its CSV, Python script and provenance record come from a controlled gzip test. Both inputs were 3,072 bytes. Repeated text compressed to **56 bytes**, while deterministic pseudorandom data compressed to **3,095 bytes**. Both restored exactly. These observations apply to the recorded inputs and settings.

Skip the header row. Use rows 1 and 2 for the two samples and columns 1, 2 and 3 for the label, original and compressed byte counts. Keep a fixed mark at 3,072 on a 0–3,200 byte scale. Show the second result crossing that mark by 23 bytes. A labelled magnified view can make the difference visible. Column 4 gives output as a percentage of input. Subtract this from 100 to obtain the percentage saved. Verify the drawing and number at each stop. A missing path or invalid cell must be flagged instead of silently displaying zero.

## Local preparation tools

The [tool folder](file:///D:/Intuitively/Animation%20Templates/Toolchain/Explainers/) contains Inkscape, the pinned Node packages, launcher scripts and [test sources](file:///D:/Intuitively/Animation%20Templates/Toolchain/Explainers/Checks/). Typst is installed per user through WinGet. Use a fresh PowerShell session. Run the commands below inside a working copy of the Checks folder. For an older shell use the full launcher paths under `bin` and locate Typst with WinGet.

| Task | Tool | Handoff |
| --- | --- | --- |
| Separate artwork | [Inkscape 1.4.4](https://wiki.inkscape.org/wiki/Using_the_Command_Line) | Name SVG groups by function. Export each on a shared transparent canvas. Keep the source SVG. Check alpha, registration and cropping after import. |
| Set a formula | [Typst 0.15.1](https://typst.app/docs/reference/svg/) | Keep the .typ source. Export SVG and check fractions, minus signs, fonts and units. Keep changing numbers in the Remotion composition. |
| Show working code | [Shiki 4.6.1](https://shiki.style/packages/cli) | Run the example first. Compare highlighted text to the source. HTML is a styling reference. Rebuild editable callouts or prepare a high-resolution transparent layer. |
| Check relationships | [Mermaid CLI 12.2.0](https://github.com/mermaid-js/mermaid-cli) | The mmdc launcher uses local Chrome. Keep .mmd sources and strict settings. Verify arrows and labels. Redraw the approved relationships with the episode artwork in Remotion or the scene source. |

```powershell
inkscape layers.svg --export-id=mark --export-id-only --export-area-page --export-filename=mark.png
typst compile equation.typ equation.svg
node ratio.js
shiki ratio.js --lang js --format html --theme github-light | Set-Content -Encoding utf8 code.html
mmdc -i check.mmd -o check.svg -b transparent -c mermaid.json
mmdc -i check.mmd -o check-direct.png -b transparent -c mermaid.json -s 1.5
```

**Mermaid compatibility.** The checked configuration sets htmlLabels to false at both the top level and under flowchart. That preserved SVG text elements. Inkscape still changed styling and crowded “Verify bytes” in the test. Compare to the direct PNG and use it as a layout reference or rebuild the artwork. Inspect arrows on the intended background. Keep the draft diagram style out of the finished shot.

## Asset websites

**Channel standard · 19 December 2026.** The creator approved the [[Intuitively/Graphics Pack/Asset Registry#Approved explainer library|approved explainer library]], including its compression example. Check it before external sourcing. Add reusable verified artwork and data examples with editable sources, tests and rights as production continues.

Start with the [local searchable gallery](file:///D:/Intuitively/Asset%20Library/Explainer%20Symbols%20v1/Explainer-symbols.html) and [SVG originals](file:///D:/Intuitively/Asset%20Library/Explainer%20Symbols%20v1/SVG/). The library contains 48 Phosphor Duotone symbols, a manifest and the MIT licence. Use a consistent stroke family and visual weight. Reserve the richest detail for the subject.

| Library | Best use | Before use |
| --- | --- | --- |
| [IBM Carbon Pictograms](https://www.carbondesignsystem.com/building-blocks/foundations/pictograms/library) | Hardware, storage and network illustrations | Check the specific asset terms and distinguish a generic device from a branded product. |
| [Phosphor](https://github.com/phosphor-icons/core) | Matching technical symbols | Keep the licence with shared files. Start with the local 2.1.1 set. |
| [Lucide](https://lucide.dev/) | Small interface controls and annotations | Keep the [licence notices](https://lucide.dev/license) and match stroke widths. |
| [SVG Repo](https://www.svgrepo.com/) | Unusual objects | Check each asset’s individual licence and creator. |
| [Iconify](https://iconify.design/) | Search collections | Follow the icon to its original set and licence. |
| [DrawKit](https://www.drawkit.com/) | Detailed objects and environments | Check [usage terms](https://www.drawkit.com/license) and the selected pack. Keep restricted originals out of shared packs. |
| [ManyPixels](https://www.manypixels.co/gallery) | Everyday illustrated situations | Check current terms, source and consistency with the rest of the scene. |
| [Open Peeps](https://www.openpeeps.com/) | Hand-drawn people when a gesture clarifies the point | Check pose, hand contact, continuity and provenance. |
| [Open Doodles](https://www.opendoodles.com/) | Expressive gestures and short reactions | Check source and terms. Keep the line treatment consistent. |
| [Storyset](https://storyset.com/) | Layered illustrated scenes | Check [the terms](https://storyset.com/terms), plan, attribution and edit permissions for the chosen item. |

Save each item’s URL, creator, version, access date, licence evidence, required credits, modifications and local path. Confirm commercial and editing rights separately from permission to redistribute the source. Prefer traceable, authored assets. When provenance is unclear, choose another item. Figma and [draw.io](https://github.com/jgraph/drawio-mcp) are optional planning tools when connected. Local source files and checked exports keep the design reproducible.

Keep source layers editable and animate the change in Remotion or the scene source. Use a shared value for the number, position and highlight.
