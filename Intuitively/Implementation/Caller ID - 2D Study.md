---
tags: [intuitively, implementation, fusion, study]
kind: implementation
status: style-approved
references: [R03, R06, R09]
updated: 2026-12-19
---
# Caller ID · 2D study

**Current references** · [[#R06 · Coffee in motion|R06]] for acting and [[#R09 · Mixed transitions and exports|R09]] for mixed transitions. Both MP4s are exported. See the [[Intuitively/Skills/intuitively-production/SKILL|Intuitively production skill]] for application to new work.

**Test only.** Open **Intuitively - TEST 01 - Call from Mom** in DaVinci Resolve, then **R03 - Caller ID - 2D only**. [Compare ten timeline stills](file:///D:/Intuitively/Productions/Tests/Mom-R01/Checks/Caller-ID-2D.html). The creator chose the R03 style for upcoming videos. Cut approval, playback and listening are separate. L02 and its delivery stay unchanged.

## What to judge

Start with the [Kind of Burgundy sequence](https://youtu.be/0BIG-x3I6X8?t=185) and [[Intuitively/Studio/Visual Guide#External references|our visual reference]]. Compare legibility, image detail and the transition from a familiar object into a technical explanation. No frames from the reference appear in the study.

| Elapsed | Watch for | Working treatment |
| --- | --- | --- |
| 00:00.00 | The display expands into a legible example. The same digits stay in place at the first cut. | Warm paper #F7F4ED, handset and a single red leader. |
| 00:04.53 | Can you find the full match before Mom appears? The number identifies the saved entry. A closer crop lands the nickname joke. | Near black #121116. One focus mark moves between portrait prints. |
| 00:13.77 | The person facing away stays fixed. The number presented to the receiver changes from 0198 to 0142 at the end. The phone now shows Mom. | Claret #300C18. The changed digits use rose #FA6682 and a moving underline. |

![[Intuitively/Implementation/Caller ID R03 124.jpg|720]]
![[Intuitively/Implementation/Caller ID R03 220.jpg|720]]
![[Intuitively/Implementation/Caller ID R03 653.jpg|720]]

The inputs are illustrative 202-555 numbers and fictional contact labels. The full display number matches the saved contact. Only four digits vary in the example. The handset is an original illustration. The sequence simplifies caller ID for the existing L02 narration. It makes no claim about a particular OS, actual call logs or the source number of a real call.

## Reproduce

- [Working folder](file:///D:/Intuitively/Productions/Tests/Mom-R01/) · 1920 × 1080, 30 fps, 699 frames. Resolve 21.2. The working edit has native Fusion animation and separate dialogue, music, interface, movement and paper tracks. No cut approval or export.
- Use a duplicate timeline for edits. Open the three compositions from V1. Plate nodes load the artwork. Stage nodes carry position, size and opacity. Adjust timing in the Spline editor. PushIn controls the portrait crop. The text is drawn from licensed fonts and outlined in SVG. Change text in Source/edition.py and regenerate the affected plates with Python and Inkscape. Version files before replacement. Preserve the original three base clips.
- [Artwork source](file:///D:/Intuitively/Productions/Tests/Mom-R01/Source/Edition/) · [Fusion setup](file:///D:/Intuitively/Productions/Tests/Mom-R01/Source/R03_Fusion.py) · [Timeline and source inventory](file:///D:/Intuitively/Productions/Tests/Mom-R01/Checks/2D-Clips.json) · [Sound measurements](file:///D:/Intuitively/Productions/Tests/Mom-R01/Checks/2D-measurements.txt). The Resolve project is the current edit. Keep the study root in place for linked plates.
- Use the local OFL typefaces in Assets/Fonts. [Instrument Serif Italic](https://github.com/google/fonts/tree/main/ofl/instrumentserif) for names and ideas. [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) for numbers and interface text. Use this pairing as a starting point for the approved hierarchy.
- Portrait credits and full file pages follow. [John Singer Sargent, Lady Agnew](https://commons.wikimedia.org/wiki/File:Edinburgh_NGS_Singer_Sargent_Lady_Agnew.JPG) · [Rembrandt, Self-Portrait](https://commons.wikimedia.org/wiki/File:Rembrandt_van_Rijn,_Self-Portrait,_1659,_NGA_79.jpg) · [Joseph Ducreux, Self-Portrait in a Mocking Pose](https://commons.wikimedia.org/wiki/File:Joseph_Ducreux_-_Self-portrait_of_the_artist_as_a_mocker.jpg) · [Caspar David Friedrich, Wanderer above the Sea of Fog](https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg). See Assets/Prints/art.json for the source files, checksums and rights. The archived Commons pages identify public domain or CC0 sources. The illustrations use crops. The score and narration come from INTU-2. The short cues use L02 and the existing channel audio library. See Source/audio.json for provenance. Turn print and Turn print back use the paper movement sample. Resolve name uses the select click.

## Verify

Checked all 36 Fusion image links, the three carrier durations, stills across cuts, the digit replacement and phone-size legibility. Measured the assembled source audio at about −18.2 LUFS and −2.4 dBTP. Music was 22.1 and 23.1 dB below active speech in the two narration sections by RMS. Recheck in playback before choosing the mix. The study covers landscape only.

## Current direction

The creator selected R03’s explainer style. Keep matte patterned fields, a finely drawn device, detailed imagery, clear numerals and expressive italics. Adapt the palette to the episode.

## R06 · Coffee in motion

Open **Intuitively - TEST 01 - Call from Mom** → **R06 - Coffee in motion**. Follow the eyes and hands through the change of scale.

| Elapsed at 30 fps | What to watch |
| --- | --- |
| 00:00:00–00:04:11 | He takes a sip, lowers the mug and relaxes his fingers after it lands. Check the rim against his lip and the delay in his wrist. |
| 00:04:12–00:07:05 | His eyes drop before he leans. The camera tips over the table. The cup turns with the phone and his thumb stops short of Answer. |
| 00:07:06–00:10:09 | Follow the glasses from the contact photo to Mom on the couch. Her thumb operates the remote and light briefly crosses her lenses. |
| 00:10:10–00:14:01 | Her phone stays dark. The son looks over first, then she turns and her smile fades. |
| 00:14:02–00:15:16 | Follow the zero in 0142. The handset appears inside it on the paper field. The air cue peaks at F455 as the zero clears the frame. |
| 00:15:17 onward | The original three editable Fusion explanations continue. Check the shadow and handset position across F466–467. |

[Animation source and rebuild notes](file:///D:/Intuitively/Productions/Tests/Mom-R01/Source/Motion06/Readme.md) · [Resolve track and layer readback](file:///D:/Intuitively/Productions/Tests/Mom-R01/Checks/Motion06/project.json) · [Checks and source audio measurements](file:///D:/Intuitively/Productions/Tests/Mom-R01/Checks/Motion06/verification.txt)

## Reference Visuals · Flight time

**Same test project** · Open **Intuitively - TEST 01 - Call from Mom** → **R09 - Reference Visuals - Flight time mixed transitions**.

R09 uses nine original [[Intuitively/Episodes/INTU-7|L04 · Input lag]] narration clips from Cut 03, sections 009–014 and 022–024. The game image is an original animated example. The same star links the player, mouse and clock. Manrope carries values and Instrument Serif Italic carries the topic. Matte ivory, spruce, mint and aubergine separate the beats. Use new palettes and details for new stories.
## R09 · Mixed transitions and exports

The star on the mouse carries the first push. The cloud wipe, reverse angle, blink, clock sweep and filmstrip reveal change the viewpoint and preserve the viewer’s place. See [[Intuitively/Studio/Visual Guide#Internal references|the reference table]] for timings and the comparison with S07.

| Reference MP4 | Frames at 30 fps | Duration | Integrated | True peak |
| --- | ---: | ---: | ---: | ---: |
| [R06 · Coffee in motion](file:///D:/Intuitively%20Final%20Videos/Reference%20Visuals/R06%20-%20Coffee%20in%20motion.mp4) | 1,140 | 38.0 s | −18.5 LUFS | −2.4 dBTP |
| [R09 · Flight time](file:///D:/Intuitively%20Final%20Videos/Reference%20Visuals/R09%20-%20Flight%20time.mp4) | 1,248 | 41.6 s | −18.4 LUFS | −3.0 dBTP |
