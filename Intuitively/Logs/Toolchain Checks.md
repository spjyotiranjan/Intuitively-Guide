---
tags:
  - intuitively
kind: log
---

# Toolchain Checks

Check dated versions and save test outputs on the laptop. Record the exact tool or command, result, artifact path and workaround where applicable.

## Verified on 7 December 2026

| Stack item | Result |
| --- | --- |
| HyperFrames / Three.js / GSAP | Installed locally at `D:/Intuitively/Animation Templates/Toolchain`. Versions 0.10.15 / 0.187.0 / 3.15.1 with a package lock, Node.js 26.7.0 and the pinned Chromium. Rendered `smoke-hyperframes.mp4` at 672×378 and 24 fps. FFprobe reported 72 frames over 3 seconds. The first, middle and last decoded frames differed. |
| Resolve Studio / Fusion | Resolve Studio 21.2.0.5, local MCP project `Intuitively - Toolchain Check`, timeline `Three.js and Fusion`. Imported the HyperFrames MP4, connected MediaIn → Transform → MediaOut, and confirmed the transformed image in Resolve. Export `smoke-resolve00000000.mp4` decoded at 1280×720, 24 fps, 72 frames. Project backup: `D:/Intuitively/Resolve Projects/Intuitively Toolchain Check.drp`. |
| FFmpeg / FFprobe | Windows user installation, Gyan essentials 9.0.2. Used FFprobe for stream metadata and FFmpeg to decode and compare sampled frames. |
| Transparent graphics | `smoke-alpha.mov` rendered at 24 fps as ProRes with a varying alpha plane. Resolve imported it and reported Straight alpha. Check the intended background, project color management and final composite on the first episode. |
| Notion and Obsidian | Studio Operations is reachable. This note and the runbook live in the existing vault’s Intuitively folder. |
| ElevenLabs | Narration voice catalog reachable. Narrator selection, pronunciation sample and any generation credits remain for the voice approval step. |
| vidIQ | Connector reachable. No YouTube channel is linked. Channel authorization was deferred at the creator’s request. |

### Rerun the smoke test

Open a fresh PowerShell window if it was already open when FFmpeg was installed. The sample uses the local npm dependencies and pinned browser.

```powershell
Set-Location -LiteralPath 'D:/Intuitively/Animation Templates/Toolchain'
.\node_modules\.bin\hyperframes.cmd doctor
.\node_modules\.bin\hyperframes.cmd render . --fps 24 --workers 1 --output smoke-repeat.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames smoke-repeat.mp4
```

Use one render worker for the first production test. HyperFrames measured hardware capture at 771 ms p95 and software capture at 50 ms p95 on this sample and selected software. The test ran with about 1.9 GB of free RAM. Measure a full-resolution pilot before deciding on worker counts or forcing hardware capture.

Use [[Intuitively/Templates/Implementation Note Template|Implementation Note Template]] for any check likely to matter across episodes.

## Animated diagrams · 14 December 2026

Installed `animated-svg` from [omkamal/animated-diagrams-skill](https://github.com/omkamal/animated-diagrams-skill) at `C:/Users/S P Work_Station/.codex/skills/animated-svg`. Updated HyperFrames to 0.10.43, applied dependency fixes and confirmed `npm audit` reported zero vulnerabilities at the time. The render wrapper invokes HyperFrames through Node on Windows. Use Git for Windows Bash for the project scaffold and Node for rendering, as documented in the skill.

A three-second 640 × 360 test on Windows generated MP4, GIF, SVG, interactive HTML and snapshots. The MP4 passed a full decode and snapshots showed the connected nodes appearing in sequence. The render used software capture. Complex diagrams and optional narration sync were not tested. Test project and outputs are under `C:/Users/S P Work_Station/Documents/Codex/2026-12-14/le/work/animated-svg-windows-test`.

See the [[Intuitively/Reference Library/Resolve Plugin Inventory|Resolve plug-in inventory]] for 21 Reactor packages, five dependencies, two OpenFX tools, one title script and two enabled VST3 effects.

## 2026-12-19 · Explainer tool verification

Installed Vonk FusionPoint, FusionArray, FusionGuide, Workflows, FusionImage and FusionMeta v3 from the existing Reactor revision b1cdde4. Verified 286 files and 81 new Fuses. The [[Intuitively/Reference Library/Resolve Plugin Inventory|inventory]] now covers 527 registered Fuses across 32 packages. Tested Inkscape 1.4.4 transparent layer placement, Typst 0.15.1 equation SVG, Shiki 4.6.1 HTML against executed source, and Mermaid CLI 12.2.0 with local Chrome. Direct PNG preserved label spacing better than the Inkscape import. See [[Intuitively/Reference Library/2D Explainers and Asset Sources|2D explainers and asset sources]]. Inkscape used a portable extraction of the package matching the WinGet SHA-256. Windows did not trust its self-signed certificate. Trust settings were unchanged. Typst uses WinGet. Node packages are local with a lockfile. No demo or episode was opened for functional testing.
