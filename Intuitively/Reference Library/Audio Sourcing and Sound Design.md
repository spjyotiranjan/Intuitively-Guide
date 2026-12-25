---
title: Audio Sourcing and Sound Design
tags:
  - intuitively
  - intuitively/audio
kind: production-standard
updated: 2026-12-23
---

# Audio Sourcing and Sound Design

## Mix priority

> [!important] Overall level · 23 December 2026 · Shorts and long form
> The creator wants videos a little louder. Starting with S12, use **+1 dB on the complete mix** as the working increase over the previous level. Set speech, background music and accents as below, then raise them together once. Use either the output bus or an equal gain on every stem. Keep the music the same distance below the voice. Check the summed true peak before handoff, aiming for at least 1 dB of headroom. Use a smaller lift if needed. Record where the gain was applied so revisions and export keep the same level.

Lower music and ambience before applying EQ. Cross-check metering on the assembled mix. Preserve distinct movement, contact and release cues and record creator listening separately.

**All upcoming Shorts and long form · 19 December 2026.** Narration leads. Use well-timed movement, contact and result sounds to make the pictures feel tangible. The tune should be just audible. Keep location ambience equally discreet.

- **A1.** Keep the original take, spoken invitations, deliberate pauses, breaths and all speech at recorded speed. Repair spacing under [[#Dialogue spacing]]. Preserve [[Intuitively/Reference Library/Narration and Plugs#Performance direction|word-level expression]] and natural pitch. Keep a steady level.
- **A2.** Keep a sparse instrumental tune just audible and steady. Compare matching active-speech windows against the music at actual track gains. Start around 24–26 dB below active speech by section RMS, about 2 dB quieter than the previous working mix, then adjust for masking and creator listening. Avoid swells in the gaps.
- **A3–A5.** Apply the [[Intuitively/Reference Library/Audio Sourcing and Sound Design#Transitions and sound cues|sound effects standard]] to every scene and transition. Keep varied, professional movement, contact and result cues subtle, audible and clear of speech.
- **Optional A7.** Separate room or street sound from music. Reduce it at the location boundary and remove it under abstract diagrams when it has no role. Check A2 and A7 together for buildup.

See [[Intuitively/Studio/Intuitively Edit Standard#2. Arrange the timeline|track layout]].

> [!important] Start with the shared audio library
> The [Audio Library](file:///D:/Intuitively/Asset%20Library/Audio/) contains the starter assets, newer tracks and an original hook cue. The [source register](file:///D:/Intuitively/Asset%20Library/Audio/Intuitively%20Audio%20Starter%20Library.md) records the filenames, creators, durations and license links. Audition against the script and approved voice for each episode. Add useful finds as production needs arise.

## Find fresh ambient music for Shorts and long form

> [!important] Creator direction · 22 December 2026 · Shorts and long form
> Always find fresh, engaging instrumental music to match the episode. Search for every new video and whenever revising the score. Keep the music a little quieter under the voice, including the hook and spoken invitations. Use the [[#Mix priority|A2 level guide]] and leave listening to the creator.

- Check the library and recent episode notes for repeats. Search licensed catalogues for new choices. Choose an unused main track that suits the opening action, story and pace. A familiar shortlist is a reference for the sound. Continue searching if the choices repeat recent episodes.
- Compare at least two candidates at the same low level under the approved take. Choose a pulse or melody that helps the action while leaving speech clear. Check the busiest line, pauses and final words at the actual mix gains.
- Vary cues within an episode where the story changes mood or pace. Crossfade at natural chapter or story beats and keep A2 continuous, low and steady under narration.
- Record the chosen tracks, sources, licenses and cue placements in the episode note so the next editor can rotate them.

## Pick music for the hook

[Notion selection guide](https://app.notion.com/p/43990d4cab238182a83ec6e581274ea1) · [Cue measurements](file:///D:/Intuitively/Asset%20Library/Audio/Music%20cue%20points.csv)

Write down the opening question, what the viewer sees first and the moment the answer lands. Search by the feeling or motion that connects those beats. Start with these **audition points** in the original audio, shown in minutes and seconds. A later phrase can work better than the start of the file.

| What the viewer sees | Local candidate | Hook in | Steady in | Search if neither fits |
| --- | --- | --- | --- | --- |
| A familiar object behaving strangely | [Side Street](file:///D:/Intuitively/Asset%20Library/Audio/Score/Originals/Side%20Street%20-%20question.wav) · original | 0:00 | 0:11.37 | felt keys, curious pluck, short decay |
| A hidden cause | What it Takes | 4:03.05 | 3:20.10 | minimal suspense, muted synth |
| A race, countdown or comparison | Deep Techno Ambience | 0:00.05 | 0:52.35 | dry pulse, rhythmic bass |
| A personal story or callback | Finding Myself | 0:35.20 | 1:39.40 | warm keys, sparse instrumental |
| A technical process | Sonor 2 | 3:32.90 | 2:43.95 | airy, low movement, soft attack |

### Compare with narration

1. **Mark the first word and first visible change.** Put two candidates under the same opening. Match the music levels for comparison and keep narration fixed. Check the first second for silence. Keep the attack intact and use only enough edge fade to avoid a click. Leave space around the first spoken consonant.
2. **Follow the story.** For Shorts, compare the first three seconds and then the handoff from hook into explanation. For long form, carry the idea through the opening 30 seconds, check the post-hook invitation and vary the arrangement through later chapters. Try a subtle change in instrumentation at the same low level when the original image returns.
3. **Make room for speech.** Follow [[#Mix priority]]. Compare the busiest line, a quiet gap and the payoff with fixed narration. Thin the arrangement if a lead masks speech. Keep the tune discreet through word gaps and effects.
4. **Separate music and place.** Run A2 continuously. Keep room tone or street air on a free stereo track. Crossfade it with the location, ease it out of abstract diagrams and restore it on the return.

### Refresh the shortlist

Run [Find music cues.py](file:///D:/Intuitively/Asset%20Library/Audio/Find%20music%20cues.py) from the Audio Library. It refreshes Music cue points.csv after a successful scan. This workstation has Python 3.14, FFmpeg and a local NumPy copy in `.cue-tools`.

```powershell
python '.\Find music cues.py'
```

The script scans files directly in Score, or in a folder passed as the first argument. It looks for eight-second sections with a distinct entrance or a stable level. The 1–4 kHz column estimates how much of the signal falls in that band. A more negative value means a smaller share. Check thin bass-heavy options on a phone. Treat each suggested time as a starting point and adjust to the musical phrase. The scanner cannot assess taste, speech clarity or rights.

### Record the pick

- Episode, cut, feeling and visible cue
- Track, creator, original source, license and credit status
- Source in, first word, phrase changes and loop or tail
- Alternative and reason for choosing this cue
- Creator feedback on hook, speech and ambience, followed by reuse or revision notes

## Source audio

1. **Check the library for references and recent usage first.** Try a quiet score under an explanation, a pulse under a process, or room tone under a physical scene. The starter score candidates include **What it Takes** for curiosity, **Sonor #2** for explanation, **Deep Techno Ambience** for motion, and **Finding Myself** for a warmer beat. The durations and roles are audition guides.
2. **Search for what the scene needs.** In [YouTube Studio Audio Library](https://www.youtube.com/audiolibrary), start with instrumental ambient or cinematic tracks and filter for **Attribution not required** when available. Copy the supplied credit into the video description when a track requires it. Use [Mixkit](https://mixkit.co/license/) for free music and effects, [Freesound](https://freesound.org/people/mht23SD/sounds/707882/) for specific room tones and textures with item-level licenses, and [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds) for CC0 interface cues. [YouTube's Audio Library guide](https://support.google.com/youtube/answer/3376882)
3. **Save the original and its source.** Record the filename, creator, source URL, license, download date, required credit, and a short note on use. Keep shared score, ambience, transitions, and interface or Foley assets in the corresponding Audio Library folders. Keep episode-only trims and mixes with the episode. Check redistribution terms before bundling audio with a template or source package. Keep Mixkit effects as internal source media for finished videos. [Mixkit music license](https://mixkit.co/license/modal/musicFree/) · [Mixkit effects license](https://mixkit.co/license/modal/sfxFree/)

## Reusable ambient music

Use the existing library first. When a shared score role is missing after checking original and licensed sources, the vidIQ ambient allowance can fund loopable instrumental beds for curiosity, explanation, suspense or reveals. Audition at narration level with both dense speech and pauses. Record the rights, loop points and YouTube copyright check before adding a generated track to the shared score library. See [[Intuitively/Studio/vidIQ and YouTube Learning|vidIQ and YouTube Learning]] and the [local intake checklist](file:///D:/Intuitively/Asset%20Library/Reusable%20Ambient%20Assets.md).

## Dialogue spacing

Run the [[Intuitively/Reference Library/Narration and Plugs#Preserve the take in Remotion|recorded speech check]] on every edit. Check the opening 15 seconds and the full read at 100%. Correct only distracting gaps and rushed joins in clean quiet. Keep natural breaths, speech tails and deliberate pauses. Disable automatic silence removal.

Keep A2 continuous across every A1 split. Move picture, contacts, A3–A5, captions and markers with the words. Listen across each join for clipped consonants, clicks, missing breaths or a sudden change in the noise floor. Log all spacing changes under the [[Intuitively/Studio/Intuitively Edit Standard#5. Voice and sound|speech flow and A1 continuity check]].

## Spot the script and mix in Remotion

- **Time the approved voice first.** Mark the question, the first proof, a change in mechanism, the main reveal, and the payoff. Choose a bed that fits the idea and the narrator's pace. Audition a dense line and a pause at the same gain. Favor room tone or a sparse bed when the listener needs to follow a technical term or a chain of steps.
- **Use changes in texture and level to mark story beats.** Establish the space with room tone. Carry it across cuts within the same location or lead into the next location with its sound. Cue visible starts, contacts and state changes under [[#Transitions and sound cues]]. Let the bed recede under key terms, humor, and the answer.
- **Keep gain and timing editable.** Follow the track layout in [[Intuitively/Studio/Intuitively Edit Standard#2. Arrange the timeline|Intuitively Edit Standard]]. Keep score, room tone, movement, and interface or Foley cues independently adjustable. Use phrase-level volume adjustments or gentle ducking when needed. Keep the level stable through short gaps between words. [Remotion volume controls](https://www.remotion.dev/docs/audio/volume)
- **Review voice first.** The creator listens at normal speed in context and on a phone speaker. Check words at dips and rises, audible loops, cue tails, seams, and both invitation boundaries. Mute an effect as a quick comparison when its purpose is unclear.

## Transitions and sound cues

> [!important] Mandatory on every Short, long-form cut and revision
> Use detailed sound coverage across the video. Spot every meaningful visible movement, contact, interface change, reveal and transition, from the opening through the closing invitation. Choose professional, restrained Foley, interface sounds and motion textures. Keep each cue subtle and audible in the complete mix.

1. **Plan coverage and sync.** Mark the action, cue in, contact or peak frame, tail and gain in the existing cue map or timeline. Give distinct beats distinct cues. Use one continuous or layered cue for connected movement. Let existing sound carry a plain cut with no new action. Use gentle texture for related secondary movement. Preserve intentional silence for a story beat and identify it in the cue map.
2. **Choose a sound that fits what moves.** Match the material, weight, scale, direction and timing. Use natural cloth, paper, mechanical contact, clean interface feedback or restrained air as appropriate. Vary repeated sounds with suitable alternatives. Replace rubbery boings, comic squeaks, exaggerated zips, stock game-like sounds and oversized impacts. Use original or licensed audio under [[#Source audio]].
3. **Mix and check in context.** Keep cues editable on A3–A5 and under the narration. Keep enough presence for the action to register with music and speech at normal listening level. Trim tails before important words and avoid doubled transients. Check quiet and busy passages, transitions and spoken invitations in the focused cut and motion check. Missing coverage, inaudible cues, cartoon-like sounds, off-sync hits or effects that obscure speech block creator review. Replace, reposition or rebalance the cue and check the affected range again.

| Picture change | Sound rule |
| --- | --- |
| Cut on action or a shared-object match cut | Carry the action's sound across the cut. Use a tap, paper slide or latch where the visible contact calls for one. |
| Soft push or pull into another view | Use a short airy sweep or a movement texture tied to the subject. Align the peak with the fastest movement or cut and match the motion direction. |
| Major reveal or change of technical layer | Keep the bed low. Place a brief, distinct accent when the new state becomes clear. |
| Interface state change | Place the click at contact and a separate confirmation tone only when a distinct result needs emphasis. |

Use existing cues as starting points. One clear cue per distinct beat is usually enough. Start around 8–11 frames at 30 fps for a soft sweep, based on the passkeys edit. Trim the stock file to the useful part for creator listening against the voice. For reusable transition work, see the [[Intuitively/Graphics Pack/Graphics Pack Index#Modular asset candidates|Graphics Pack candidates]].
