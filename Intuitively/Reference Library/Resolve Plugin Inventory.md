---
tags: [intuitively, production, resolve, plugins]
kind: toolchain
updated: 2026-12-19
---

# Resolve Plugin Inventory

**Installed 19 December 2026 on the Windows laptop · DaVinci Resolve Studio 21.2.** Inventory for existing Resolve projects. See [[Intuitively/Studio/Intuitively Edit Standard#Remotion workflow|the edit standard]] for current production. Keep narration, authored graphics, quiet backgrounds and precise action cues at the centre of the edit. A tool earns a place in the reusable pack after a working test.

## Verification

- [Reactor 4.1](https://gitlab.com/WeSuckLess/Reactor) installed per user from [official Git revision b1cdde4](https://gitlab.com/WeSuckLess/Reactor/-/tree/b1cdde4d18c23cedae25631a802b7160c74995d3). Fusion returned the Reactor, deployment and script paths. After adding the six Vonk packages, all 527 deployed Fuse files matched the live registry in Resolve Studio 21.2.0.5. The 32 installed packages comprise 27 selected packages and five dependencies.
- Find the manager under Workspace → Scripts → Reactor → Open Reactor, under Comp if grouped. GitLab’s API returned HTTP 429 during setup. Local installation used Git. Online refresh remains unverified. Use the installed tools directly while rate-limited. Wait for a successful API response before opening the manager. The launcher fetches Reactor.lua on every open and may save a rate-limit message over the local file. A verified copy is available in the [pinned source](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/System/Reactor.lua). Keep the existing deployment and preferences.
- The Resolve startup log showed both OpenFX effects loading. Fairlight listed both VST3 effects as enabled. Scripts, macros and templates were checked on disk. Individual controls, resulting frames, title insertion and sound still need a separate test.

## Five additional tools

| Tool and version | Where | First use |
| --- | --- | --- |
| [MagicAnimate Free](https://mralextech.com/magicanimate) 1.0.1 | OpenFX | Compare a short entrance and precise stop against Anim Utility. Use one treatment. |
| [MagicZoom Free](https://mralextech.com/magiczoom) 1.0.0 | OpenFX | Follow a small control into a close-up. Check the crop, sharpness and easing. |
| [Envy’s Text Animator](https://github.com/jxxlll/envys-text-animator) beta 0.0.4a | Workspace → Scripts → Utility → Envys_Text_Animator | Try a word or line reveal. **Lock underlying tracks first.** Insertion can split unlocked clips. Check fps, font, line breaks and retiming. |
| [TDR Nova Free](https://www.tokyodawn.net/tdr-nova/free/) 2.2.3 | Fairlight VST3 EQ | Lower the bed first. Apply dynamic EQ only to an identified clash with speech. Compare with bypass at matched level. |
| [Youlean Loudness Meter 2 Free](https://youlean.co/youlean-loudness-meter/) 2.5.15 | Fairlight VST3 metering | Cross-check the master against the edit standard. The creator judges whether words, contacts and the faint tune are balanced. |

## Reactor packages

For technical explanations use [[Intuitively/Reference Library/2D Explainers and Asset Sources|2D explainers and asset sources]]. The six additions below contributed 81 Fuses, three guides, examples and supporting files. The Workflows collection contains 71 example compositions. Check the needs of each example before opening a working copy. Some examples call scripts or external services. Prefer local files. The bundled Windows Clipboard2bmp helper is unsigned and was not run in these checks.

In Fusion, look up Fuses and macros by name in Select Tool. Check the script or template location for other items. Links point to package metadata. The order below is a test plan.

| Package and version | Type | Test order | Suggested use |
| --- | --- | --- | --- |
| [Anim Utility](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.AsherRoland.AnimUtility/com.AsherRoland.AnimUtility.atom) 1 | Scripts | First | Expose arrival, settle and exit timing on editable Fusion controls. Retest short and long clips. |
| [Follower In Time](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.wesuckless.FollowerInTime/com.wesuckless.FollowerInTime.atom) 1.0 | Macros | First | Fit the same type reveal into a fixed beat even as the word length changes. |
| [Simple Outline](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.BenjaminBobkin.SimpleOutline/com.BenjaminBobkin.SimpleOutline.atom) 1 | Macros | First | Keep consistent edges on cutouts and highlighted parts across formats. |
| [Real Shadow](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.LearnNowFX.RealShadow/com.LearnNowFX.RealShadow.atom) 2.0 | Fuse | First | Ground a cutout on a paper field. Use low opacity and a short shadow in the same light direction. |
| [FUI Rulers](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.DunnLewis.FUI_Rulers/com.DunnLewis.FUI_Rulers.atom) 1.00 | Fuse | First | Turn timings and memory limits into calibrated rulers. Remove decorative tick marks. |
| [Attach Mask to Path](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.wesuckless.AttachMaskToPath/com.wesuckless.AttachMaskToPath.atom) 2.1 | Scripts | First | Carry the clock hand’s tip into a diagram without the highlight jumping. |
| [FUI Grids](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.DunnLewis.FUI_Grids/com.DunnLewis.FUI_Grids.atom) 1.00 | Fuse | Second | Use a faint background grid. Ease the pattern to rest for reading. Hold measured axes fixed. Inspect for shimmer at phone size. |
| [FUI Circles](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.DunnLewis.FUI_Circles/com.DunnLewis.FUI_Circles.atom) 1.00 | Fuse | Second | Build a restrained dial or progress indicator tied to a value. |
| [Vonk FusionNumber](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionNumber/com.Vonk.FusionNumber.atom) 3 | Fuse | Second | Use one numeric control for a bar, cursor and displayed value. |
| [Vonk FusionText](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionText/com.Vonk.FusionText.atom) 3.01 | Fuse | Second | Build number strings and unit labels that update together. |
| [Vonk FusionJSON](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionJSON/com.Vonk.FusionJSON.atom) 3 | Fuse | Second | Feed verified benchmark data into a reusable diagram when manual entry becomes repetitive. |
| [Vonk FusionPoint](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionPoint/com.Vonk.FusionPoint.atom) 3 | 24 Fuses | First | Drive an X/Y marker from two verified numbers with vPointFromNumber. |
| [Vonk FusionArray](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionArray/com.Vonk.FusionArray.atom) 3 | 27 Fuses | First | Load a list from CSV or JSON. Check indexing and missing values. |
| [Vonk FusionGuide](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionGuide/com.Vonk.FusionGuide.atom) 3 | 5 Fuses | Second | Build framing and alignment guides for both aspect ratios. |
| [Vonk Workflows](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.Comps.Workflows/com.Vonk.Comps.Workflows.atom) 3 | Example comps | First | Inspect Demo CSVToPoint v001.comp on a copy. Check paths and dependencies. |
| [Vonk FusionImage](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionImage/com.Vonk.FusionImage.atom) 3 | 18 Fuses | Second | Use local image files and controlled image switches. |
| [Vonk FusionMeta](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionMeta/com.Vonk.FusionMeta.atom) 3 | 7 Fuses | Second | Inspect media or composition metadata against the source record. |
| [Vonk FusionMograph](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.Vonk.FusionMograph/com.Vonk.FusionMograph.atom) 3.2 | Fuse | Later · beta | Explore data-driven graphics only after simpler controls pass. |
| [hos_SplitEXR_Ultra](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.HouseOfSecrets.hos_SplitEXR_Ultra/com.HouseOfSecrets.hos_SplitEXR_Ultra.atom) 4.2 | Scripts | Second | Split multilayer EXR files when preparing artwork. Check alpha, channel names and colour. |
| [Depth Defocus](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.GregoryChalenko.DepthDefocus/com.GregoryChalenko.DepthDefocus.atom) 7.5 | Macros | Later | Use a depth pass for an adjustable focus pull. Inspect edges around transparent glass. |
| [hos_Macro2Group](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.HouseOfSecrets.hos_Macro2Group/com.HouseOfSecrets.hos_Macro2Group.atom) 0.3 | Scripts | Second | Open our own macros for revision and preserve an editable master. |
| [Bake Animation](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.wesuckless.BakeAnimation/com.wesuckless.BakeAnimation.atom) 3.3 | Scripts | Second | Freeze expensive modifiers on a duplicate after timing approval. Keep the original. |
| [Propagate](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.DominikBargiel.Propagate/com.DominikBargiel.Propagate.atom) 1.3 | Config + script | Later | Apply a controlled change to several nodes. Retest every affected instance. |
| [Position Helper](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.wesuckless.PositionHelper/com.wesuckless.PositionHelper.atom) 1.1 | Fuse | Later | Adjust or smooth a path while retaining the reference position. |
| [AudioWaveform](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.JiPi.AudioWaveform/com.JiPi.AudioWaveform.atom) 2.0 | Fuse | Later | Visualize actual audio for signal explanations. Use a 16-bit PCM WAV working copy within the tool’s size limit. |
| [Flow Character Rigger](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.FusionPixelStudios.FlowCharacterRigger/com.FusionPixelStudios.FlowCharacterRigger.atom) 1 | Templates | Later | Only if a new, professionally illustrated character needs a jointed gesture. |
| [Flux Super Transform](https://gitlab.com/WeSuckLess/Reactor/-/blob/b1cdde4d18c23cedae25631a802b7160c74995d3/Atoms/com.DunnLewis.Flux_Super_Transform/com.DunnLewis.Flux_Super_Transform.atom) 1.02 | Fuse | Later | Test easing on a reusable matched move if native controls are awkward. |

**Dependencies installed** · wesuckless.Switch 1.72, DunnLewis.Extended Wave 1.01, RXI.Flux 0.15, RXI.Lume 2.3, wesuckless.Wave 1.0. Retain these while dependent tools are in use. FusionMograph is experimental. Check Propagate’s I shortcut before use.

## Before adopting a preset

1. In a separate, authorized test project, compare one small editable composition with its native equivalent. Start with one title, one grounded cutout and one moving ruler. Change wording, duration, aspect ratio and value. Inspect hold, interpolation, action and handoff on stills.
2. Reopen the test. Check for missing media, fonts, disabled nodes, watermarks, unexpected clip edits and slow renders. Record dependencies, version, rights, fallback and controls in [[Intuitively/Graphics Pack/Asset Registry]]. Keep an editable master and a clean fallback. Exclude anything that fails.
3. Preserve a working version before updates. Recheck affected shots after upgrading. Keep older episode projects intact. Creator playback and listening remain separate.

## Local paths

- Fusion user root · `%APPDATA%\Blackmagic Design\DaVinci Resolve\Support\Fusion`. The manager uses `Config\Reactor.fu`, `Reactor\System` and `Reactor\Deploy`. Envy is in `Scripts\Utility`.
- Shared effects · `C:\Program Files\Common Files\OFX\Plugins` and `C:\Program Files\Common Files\VST3`.
- [Fairlight Sound Library](https://documents.blackmagicdesign.com/UserManuals/DaVinciResolveFairlightAudioPost.pdf#page=24) and [Mixkit templates](https://mixkit.co/free-davinci-resolve-templates/transitions/) are separate media resources. This installation covered plug-ins and scripts only. Check each asset’s terms before including it.
