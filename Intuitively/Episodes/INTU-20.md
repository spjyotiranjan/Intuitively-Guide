---
tags: [intuitively, production]
kind: episode
episode_id: INTU-20
status: Review
idea_url: https://app.notion.com/p/43d90d4cab23816b9826c3f1ab130f0a
notion_episode: https://app.notion.com/p/43d90d4cab2381f1bc5efc7ece6ea3f5
---

# L07 · SpannerCG vs Search

**Cut 02 exported · 21 December 2026.** See [[#Local delivery complete · Cut 02|local delivery and thumbnail]]. Package review pending. The creator liked Cut 01. See [[#Cut 02 · cost insert · 21 December 2026|the new passage]] for the separate token-cost recording. The creator restarted L07 for a fresh script. Earlier work and approvals remain withdrawn. Review [[Intuitively/Episodes/INTU-20 - Restart Script v3|the directed script including both invitations]] or its [exact Notion copy](https://app.notion.com/p/43d90d4cab2381cc8f02dabb152e2d7c). Creator approved restart v3 including both invitations on 21 December 2026 and authorized production. Cut 01 uses a complete new v3 take on A1. Fish succeeded in a single paid submission. All earlier layouts used estimated timing and are superseded.

Evidence folder — D:/Intuitively/Productions/INTU-20/Script/Experiment

## A fresh brief

**Promise** — Show how SpannerCG helps a coding agent trace a price change and where search earns a second look.
**Misconception** — Two incoming arrows mean only two functions can ask for that price.
**Proof** — Change just the refund lookup and rebuild the index. The same $5 refund now has a visible third caller.
**Answer** — Follow the graph to the known callers, search for imports of the source module and test the runtime choice at both prices.

V3 keeps the tool and the shop separate, following one price through five linked questions. Earlier versions remain in [[INTU-20 - Restart Script v1]] and [[INTU-20 - Restart Script v2]]. The revised cover reads “SpannerCG MISSED A CALL?” over the three relationships from the experiment.

## Evidence

We ran [SpannerCG 0.1.19 at b4f3013](https://github.com/cloudspannerecosystem/spannercg/tree/b4f30132ff1c80596efc96154861bfd3c344b17d) with Node 26.7.0. See the [library implementation](https://github.com/cloudspannerecosystem/spannercg/blob/b4f30132ff1c80596efc96154861bfd3c344b17d/src/index.ts) and [team deployment guide](https://github.com/cloudspannerecosystem/spannercg/blob/b4f30132ff1c80596efc96154861bfd3c344b17d/README.md). Local library only, no SCIP artifact. No Docker or WSL distribution available. Resolve owns port 15000. No Omni instance, cloud deployment, paid inference, paired agent runs or token claims. These are results for our five JavaScript files. No actual payments. Gift wrapping is hypothetical.

Use fresh copies of shop/src per variant. Run CodeGraph.initSync, indexAll, resolveReferences, then getCallers(f.id) for shipping in rates.js at default depth one. Count function rows with calls. Checkout and receipt appear beside two file imports. Tracking calls a different shipping. Change only rates[key] to rates.shipping in the original, rebuild and refund joins the list. This changes what other keys could do. The runner supplies 'shipping' outside src. Fixed-string ripgrep gives six lines for shipping, four for shipping( and three consuming files for rates. Searching delivery finds the receipt call. An agent could follow imports manually.

| Version | 2 kg total / shipping / refund in dollars | 3 kg total / shipping / refund in dollars |
| --- | --- | --- |
| Original or explicit lookup | 45 / 5 / 5 | 49 / 9 / 9 |
| Rates in cents only | 540 / 500 / 500 | 940 / 900 / 900 |
| Two mapped callers converted | 45 / 5 / 500 | 49 / 9 / 900 |
| Flat refund | 45 / 5 / 5 | 49 / 9 / 5 |
| All three converted | 45 / 5 / 5 | 49 / 9 / 9 |

Every run returned In transit for tracking. For reproduction clone the pinned repository into spcg alongside experiment.py, run npm ci --ignore-scripts --no-audit --no-fund and npm run build there, then python experiment.py from the experiment folder with rg on PATH.

## Read and flow

V3 · 1,668 words at 145 × 1.1 plus 25 pauses at 0.45 s and one long pause at 1 s. Estimated 10:40. Intuitively Professional · Drama 3 · 1.1×. Use one continuous take and silent headings. See production state below.

| Approximate start | What carries the viewer forward |
| --- | --- |
| 0:00 | SpannerCG follows a renamed call. Which one did it miss? |
| 0:33 | One order establishes the $5 price on the receipt and at checkout. Who uses it? |
| 2:26 | Search finds the word. The receipt points back to the source under a new name. |
| 4:14 | Follow those two arrows backwards. The receipt looks right. |
| 6:14 | The late delivery gives the customer a reason to ask for that $5 back. The name for this call only arrives during the test. |
| 8:36 | Search for the source file, then use a heavier lamp to rule out a constant refund. |

Checked clean and directed flow across 47 paragraphs. Let “Welcome to Intuitively” land before the shop enters. Use the same receipt through the turn from “Everything I’ve seen so far looks right” to “A week goes by.” Reserve the longest beat for “[slight disbelief] Five hundred dollars.” Compare receipt and refund side by side while the blank is filled. Introduce the $9 rate only when the heavier parcel arrives. No comedy break. Listen for the name, Spanner C G, A I and the final ask after approval.

## Reference review · 21 December

- R09 at 1.7–4.3 s pulls rapidly into the star, then the mouse lands beside the monitor. Around 3.7 s the diagram takes over. R06 around 6–9 s brings a fingertip to the phone before the portrait expands into the room. Start with the first incoming call arrow on frame one. Introduce prices after the invitation. Keep the digits anchored as the receipt opens into the code.
- [Kurzgesagt](https://youtu.be/ujkD4SxPKOI?t=9) at 9–19 s pulls away from lit windows, then shifts to a high view with converging dark shapes over one light. Keep the rates function fixed as the caller files spread out.
- [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8?t=445) around 7:25 shifts the red connection from a face to the landscape label. The portrait contracts and a field of cards builds out. Move the highlight from delivery to its import, then let the same file take its place in the graph.
- Use actual local code, command output and [project documentation](https://github.com/cloudspannerecosystem/spannercg) for real subjects. Label the original animated graph as an explanation. No invented product screen. Use the studio mark for the invitations.


## Layout 03 · Reference review before revision · 21 December

The creator rejected the gradient background and palette in Layout 02. Use flat colours and review the actual references before every edit. Read the Visual Guide, Transition References and Edit Standard.

- [x] R09 Flight time 1.65–4.4 s, 7.55–10.3 s and 26–28.75 s. The red mouse keeps a gold contact through the scale change around 3.4 s. The next diagram rests on warm cream with very fine curved lines near the edges. At 26 s a centred dark italic heading sits above thin teal arrows. Let the L07 calculator carry the price. Keep light edges, thin routes and an open centre. Lose the navigation strip.
- [x] R06 Coffee in motion 6.35–9.1 s and 14.1–16.85 s. The phone portrait opens into a room. Flat rust and ochre planes under the phone make its dark outline readable. The zero then contains the phone as it becomes an illustration on warm paper. Use separate flat planes for lamp, parcel and receipt, with a crisp footprint at contact.
- [x] [Kurzgesagt](https://youtu.be/ujkD4SxPKOI?t=7) at 7–19 s. From nearby windows the viewpoint pulls out until many eyes surround one object. Carry one central point of attention into the wider call graph. Keep colours flat.
- [x] [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8?t=445) around 7:25. The connection follows the face and then the landscape word against pale paper. Give delivery and its import a shared colour and isolate the coral break. A dark serif question precedes the answer.
- Rechecked the saved L07 Thumbnail Scout comparison and L02 and L06 studies. Keep the broken connection primary with ample negative space. No paid research.

The creator clarified the palette during this pass. Use only matte earth colours. Keep the cream paper of R09, sage, deep green, warm charcoal, clay and ochre. Omit off-palette icons and product branding. The plain name comes from the actual README heading and the visible code and results remain the evidence. Preserve native colours in full website and interface captures.

### Production state

- The approved restart v3 was checked against Notion, Obsidian and the submitted text. All 47 paragraphs, both invitations, 25 pauses and the one long pause match. Pronunciation uses Spanner C G and A I. The private Intuitively Professional voice, Drama 3, 1.1× and timestamps are in Source/voice-request.json. Fish quoted 11,172 package credits against a 15,000-byte limit. The connection failed without returning a task ID. History has only the withdrawn L07 script and earlier episodes. The displayed balance remained 215,162. No automatic retry. Recheck history before a creator-confirmed resubmission.
- Project folder D:/Intuitively/Productions/INTU-20. Source/beats.txt sets the word cues and object positions. Source/cues.json contains the target phrase, action, entry and reading intervals, state, next cue and scene boundaries. These are projected positions only. Source/conform.py prepares the full v3 take once available. Rebuild all timings, captions, sound, media, markers and composites against the recorded words in a separate cut.
- The local JavaScript, receipts and result lines come from Script/Experiment. The README heading and team graph description come from Artwork/README.md and its licence at the pinned commit. At the opening, the plain project name sits over the first incoming call. Follow that function into the search example. On “get shipping from the rates file” the checkout import leads to rates. At “call it delivery” hold the receipt import and resolve the alias in the next line. On “Which functions call this one directly?” use the recorded function rows only. The third row appears on the explicit lookup. No standalone product logo, external icon pack illustration or invented product screen.
- The animated circuit and lettering use Intuitively Identity v3 paths with flat fills. The closing thumb uses the [Google Material thumb up path](https://github.com/google/material-design-icons/blob/master/src/action/thumb_up/materialicons/24px.svg) in charcoal, with the licence in Artwork/Material-LICENSE. Other illustrations are original. The shop and diagram are illustrative. No character or isolated hand rig appears.
- A2 uses [What it Takes](https://mixkit.co/free-stock-music/ambient/) and Sonor 2 by Eugenio Mininni plus Finding Myself by Michael Ramir C. from the local Mixkit starter library, IDs 616, 570 and 993. Sound/Layout/mix.json lists the source offsets, joins, movement, contact and decay of the 72 original generated accents on A3–A5. Mix target remains subject to comparison with active recorded speech. No creator listening or claim check is inferred.
- Layout 02 repaired collisions at the first invitation, shop reveal, form entry, third caller and closing contact. The setup was timed approximately at frames 925–985, 13203–13216, 15408–15421 and 19017–19162. Kept the trace visible, delayed the title and form, split the plate movement from the caller reveal and removed double sampling at the circuit swap. Checked neighbouring frames in Resolve. Layout 03 preserves those controls and replaces the art.

### Layout 03 saved · 21 December

Resolve project **Intuitively - L07 - INTU-20 - SpannerCG vs Search**. Superseded working timeline **L07 - Layout 03 - Earth palette - Awaiting voice**. Earlier layouts retained. All 17 V1 files point to Layout 03. The 16 clip joins meet exactly. Resolve reports 11 V2 finishing clips, 47 markers, one A2 score, 24 interface sounds, nine movement sounds and 39 Foley or chime cues. A1 is empty. Stopped at 01:00:00:00. 1920 × 1080 at 30 fps with 48 kHz audio. The 19,191-frame estimate is 10:39.7. The 192 working captions are provisional.

- [x] Checked the 357 staged compositions and cover, then scanned all 5,466 referenced SVG samples and cover combined for gradients, embedded images and purple hues. Checked frame one, travel, first landing and representative composites in all five sections and both logo holds in Resolve. No standalone product logo remains. Numbered headings, routes, shop illustrations, invitations and the finishing accents use matte earth colours.
- [x] Cover/L07 - SpannerCG - v3.svg and PNG. Core subjects are SpannerCG and function calls. At 320 and 168 px with the title hidden, the headline names the tool and missing call. A broken terracotta route sits between two solid green callers facing the function. No lamp or analogy is needed to read it. The version remains a proposal.
- [x] The original submission disconnected. After a history check and fresh creator direction, a single paid submission succeeded for v3. The withdrawn take remains unused.
- Superseded checklist from Layout 03. Match the recorded performance, check all pauses and words including both invitations, set A1 gain once and verify full coverage and speech-to-score levels. Align captions, every action, sound, contact and transition to that audio and complete the final motion check. Creator playback and approval are outstanding. No final export or publication.

## Cut 01 · narration first and reference review · 21 December 2026
The approved v3 take is complete. Fish task `e2b0d83e65724d499ee077ed282980e9`, Intuitively Professional, Drama 3, 1.1×, one submission, 11,172 credits. The provider word list matches all 1,673 normalized tokens. All 47 paragraphs and 26 directed rests have timings. The unconstrained local recognizer is unreliable on this recording. Creator listening is still needed for diction and delivery. Decoded source and A1 match sample for sample, followed by 431 samples of digital silence to finish the last frame. A1 was placed first at 30 fps, 16,506 frames, one clip, source 0–16,505, no fades or trims, −2 dB. Only then did the picture review begin.

### Reference decisions before fitting to voice
- R09 Flight time 01.65–04.40, 07.55–10.30 and 26.00–28.75. The mouse leads the eye to the star and the star becomes an input. The plane carries the next move and the clock pivot becomes the next axis. Keep the parcel or price visible through the change of context. Give the code map fine green connections, compact labels and generous space on flat cream. Use a larger serif line for a question.
- R06 Coffee in motion 06.35–09.10. The finger lands, then the portrait stays centred while the room opens around it. Use the calculator as the fixed point when its callers appear.
- [Kurzgesagt](https://youtu.be/ujkD4SxPKOI?t=7) 00.07–00.19. Subjects leave the grid and the camera pulls back to the centre. Let the callers open around the centre only when named. Keep the light ground, dark ink and matte moss, ochre and clay. Exclude purple, gradients, standalone product logos and off-palette icons.
- [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8?t=445) around 07.25. A fine line gives way to one strong connection to the relevant word. The selected text survives the wider change of scale. Let the delivery alias lead into the shipping function. Time each connection to its own verb and settle the result for comparison.

### Motion direction for this pass
After A1 placement, the creator requested subtle animated backgrounds and more depth. Extend the R09 paper contours into independently moving near and far lines. Their direction follows each change of focus. Keep the central page quiet. Use the shop window, paired prices, source files and caller paths as separate depth planes with staggered contacts. Hold the receipt through the calendar turn and pull the third arrow from the refund result. The S07 phone move also shows how a detail can lead without losing the subject.

### Cut 01 · focused repairs during the motion check
Reopened the R09 clock (26.00–28.75) and plane (07.55–10.30), R06 portrait (06.35–09.10), [Kurzgesagt](https://youtu.be/ujkD4SxPKOI?t=7) (00.07–00.19) and [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8?t=445) (07.25 onward) with the standards. The clock pivot stays visible and the portrait stays registered while the surround changes. Keep the function node large as it opens, like the central reveal in Kurzgesagt. Use the travelling coloured connection from the text study on the two graph paths and run it back from the function as each caller resolves. Carry the magnifying glass into the test question. Keep the coin face readable through the flat-rate change. Retain the matte ground, subdued margin lines and existing scale of the labels.

### Last seam adjustments within Cut 01
Rechecked the R09 pivot at 26.00–28.75 and plane at 07.55–10.30, the R06 portrait at 06.35–09.10, [Kurzgesagt](https://youtu.be/ujkD4SxPKOI?t=7) at 00.07–00.19 and [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8?t=445) around 07.25. Carry the check between the two $9 values into the face of the shipping function. Keep the centre fixed while the function opens, following the clock and portrait. Contract the outgoing paths onto their moving node as the two files recede. Preserve the thin lettering and solid matte margin treatment.

## Cut 01 · The Missing Call · 21 December 2026
Resolve project **Intuitively - L07 - INTU-20 - SpannerCG vs Search**. Timeline **L07 - Cut 01 - The Missing Call**. The earlier layouts are retained for history only. Working files are in D:/Intuitively/Productions/INTU-20/. Use [the cue map](file:///D:/Intuitively/Productions/INTU-20/Source/cues.json), [the cut list](file:///D:/Intuitively/Productions/INTU-20/Source/Cut%2001.json) and [narration timings](file:///D:/Intuitively/Productions/INTU-20/01-Narration/words.json). The alignment correction for “work” is in score.py. The original [Fish take](file:///D:/Intuitively/Productions/INTU-20/01-Narration/L07-v3.mp3) is unchanged.

- [x] **Voice.** 09:10.2 in Resolve. The take came in about 90 seconds under the earlier estimate. One 100% clip from start to end. Zero added transition gaps, no fades and −2 dB once. All 26 directed rests were retained, measured at 0.56–1.18 seconds. Source coverage is 26,409,169 decoded samples per channel plus 431 silent samples at the very end for the frame boundary.
- [x] **Opening and staging.** The word SpannerCG and the function are already in motion on frame one. The caller links up as they settle. The shop opens after the invitation. Reference decisions and the palette are above. There is no actor or hand rig. The closing Like graphic is a flat palette control. Function calls and authentic source excerpts stay readable on a small screen.
- [x] **Pacing.** Inspected the action and settled positions across 365 cues, 67 with staggered layers. Reviewed the 16 scene boundaries, 11 Fusion accents and their associated contacts. The six search results stay up as the viewer works out which line actually asks for a price. The refund form waits for its missing name. The five files remain together for comparison with the outside test input. The rim contours move in response to the current focus, with a quieter field during reading. No additional voice spacing.
- [x] **Repairs.** At 03:36 the files fold away while the node opens into the shipping function. The connecting lines now retract to that moving node. At 04:05 and 04:21–04:23 the arrows trace the call direction and return to the two callers. At 05:01–05:05 the question stays inside the glass as it moves. At 08:04 the flat-rate coin keeps its face visible. At 08:35 the matched $9 amounts contract around the check as the calculator opens. Rechecked these frames and neighbouring joins in Resolve.
- [x] **Sound and captions.** A2 follows the complete take with three five-second music crossfades. Active speech above score measured 21.6–22.4 dB in 20-second windows. 72 separate accents on A3–A5. The stereo source sum peaks at about −5.3 dBFS before bus processing. The [English SRT](file:///D:/Intuitively/Productions/INTU-20/Captions/English.srt) is a sidecar containing 180 cues. Fixed the two standalone “Spanner” mentions in the database and server lines. A full comparison passed with spoken letters combined for AI and SpannerCG.
- [x] **Invitations.** The full first wordmark is present for “Intuitively” at 00:26.74. Like at frame 16,405 and Subscribed at 16,418 match their spoken cues and quiet clicks. Coin, connector and controls clear before the closing wordmark, which remains through the final syllable and tail. No extra outro.
- [x] **Cover proposal.** At feed size, “SpannerCG” and “MISSED A CALL?” read alongside two working connections and a broken refund route. The actual subject leads. The cover remains unapproved.

Playback, pronunciation and final listening are for the creator. Approval of the edit, export and publication are separate. No delivery render or publication has been requested.

## Cut 02 · cost insert · 21 December 2026
The creator liked Cut 01 and requested a short AI cost comparison with only the new lines generated. [Google Cloud's internal comparison](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner) reported up to 50% fewer tokens versus file search on large projects. The $10 to $5 comparison illustrates constant pricing at that upper bound. It excludes the cost of the graph. Our own test measured no financial result.

> [conversational] And that can save money. [explaining] You can be billed for every chunk of text the model reads, called a token. In Google's tests on large projects, switching from file search to the map cut token use by [slight emphasis] up to fifty percent. [pause] [guiding] At the same price per token, that could turn a ten dollar charge into five. [measured] Running the graph has its own cost.

One new Fish request, task `906e2606c9a04053b05678ee9714c609`, same Intuitively Professional voice, Drama 3, 1.1×. 401 credits. Verified all 63 words and the 0.86-second pause, then placed all three A1 regions before editing the picture. The original take divides at frame 8965 in the quiet after “for us.” Both original ranges stay at −2 dB. The new recording uses −1.8 dB to match local speech.

### Reference review before the edit
Reopened the editing and visual standards, R09 Flight time (07.55–10.30 and 26.00–28.75), R06 Coffee in motion (06.35–09.10), [Kurzgesagt](https://youtu.be/ujkD4SxPKOI?t=7) (00.07–00.19) and [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8?t=445) (07.25 onward). Carry the caller path through the change of scale like the clock pivot and the plane trail. Follow the existing function as an anchor, like the portrait. Reorganize short text fragments around the centre and group them into a comparison, then let one row contract on the spoken percentage. Keep the flat cream, fine contour motion, moss and ochre, restrained italic headings and a large readable amount. Return to the existing magnifier and five-file test.

Reopened the same four studies at the recorded timings and the visual standards for the join correction. As with the clock pivot, carry the full ochre row through the change of scale. Keep its centre visible as the other row retracts and the heading changes. Move its ten pieces into the $10 coin and use the centre of the graph as the magnifier focus.

### Cut 02 ready for creator review
Saved **L07 - Cut 02 - The Missing Call - Token costs** at 01:04:51:00, just before the new explanation. Cut 01 is unchanged. 17,067 frames at 30 fps, 9:28.9. The insert occupies 04:58.833–05:17.533. Source spelling and timing are in [the insert receipt](file:///D:/Intuitively/Productions/INTU-20/01-Narration/Cost-Fish.json) and [assembled script](file:///D:/Intuitively/Productions/INTU-20/Script/L07%20-%20Cut%2002%20-%20Directed.txt). The existing v3 script and approval remain attached to the original take.

- [x] A1 source readback in half-open frame ranges. Original [0,8965), insert [0,561), original [8965,16506). The insert includes 1,077 trailing silent samples to finish its last frame. All audio is at 100% with zero trims to the performance, zero fades and zero gaps. The split lies in quiet around −103 dBFS. Insert active speech is 22.1 dB above the score. Sonor 2 continues without a break and the following score change moves with the scene.
- [x] Verified all 108 timeline items against [the revised cut list](file:///D:/Intuitively/Productions/INTU-20/Source/Cut%2002.json), 81 markers and all 189 sidecar captions against the words. Both invitations retain their timing relative to the original speech. The three new accents mark the token, comparison and price. No changes to the cover or character artwork.
- [x] Checked the matched caller diagram and returning magnifier at both joins, plus the new transitions and comparison holds. Separated two overlapping heading changes near 05:01 and 05:11. Carried the ochre row into the $10 example at 05:11 and held the outgoing price through the graph entrance at 05:15. Confirmed the revised sequence on Resolve frames. The original picture and finishing clips outside this region retain the same source timing. No final export. Creator playback and listening are pending.

## Export and thumbnail · Cut 02
The creator liked Cut 02 and authorized local export and a cover. The v3 cover remained a proposal. Read the thumbnail, visual and edit guidance again. The free vidIQ channel check returned no Blueprint. Used the saved [neural network](https://youtu.be/aircAruvnKk) and [GPU](https://youtu.be/h9Z4oGN89MU) examples, L02 A and the L04–L06 technology studies. No paid research. L02 separates paths by colour and L06 makes one device the landing point. The network example shows how several connections can be read together. Make one break dominate between the named callers and a single function.

The R09 plane and clock sequences (07.55–10.30 and 26.00–28.75) led to curved travel around a fixed point. The R06 portrait (06.35–09.10) and [Kurzgesagt](https://youtu.be/ujkD4SxPKOI?t=7) (00.07–00.19) keep the landing large and clear. [Kind of Burgundy](https://youtu.be/0BIG-x3I6X8?t=445) around 07.25 uses one contrasting path against a quieter network. Carry this eye movement into the cover with the name in Manrope, a single broken clay route and two intact green routes. Test the original paper and a flat forest ground. No standalone product logo or borrowed thumbnail artwork.

### Local delivery complete · Cut 02
The creator approved the edit for local export. The export used the Episode Tracker title **Can a Code Map Help AI Change the Right Files? SpannerCG vs Search**, with the question mark replaced by a separator for Windows. Resolve completed **L07 - Cut 02 - The Missing Call - Token costs** at 100%, job `dad93b85-ae59-4b14-96e1-13495ca4aa84`. Full timeline frames 108000–125066, 9:28.9, 1920 × 1080 at 30 fps, H.264 NVIDIA High profile with 48 kHz AAC. Resolve declined the explicit quality override, so its encoder rate control was retained. Used the Resolve completion status. No additional playback or media inspection.

- Folder — D:/Intuitively Final Videos/Long Form/L07/
- Can a Code Map Help AI Change the Right Files - SpannerCG vs Search.mp4
- English.srt · Cut 02, 189 captions including both invitations.
- Thumbnail.png · 1920 × 1080. Editable master at D:/Intuitively/Productions/INTU-20/Cover/L07 - SpannerCG - v4 Forest.svg. Original Manrope outlines and illustrated function graph. No external artwork incorporated.
- Core keywords **SpannerCG** and **function calls**. With the video title hidden, the cover names the tool and asks “MISSED A CALL?” With the headline covered, two connected callers, a broken refund path and the function remain legible at 320 × 180 and distinguishable at 168 px. The cream and ochre header against matte forest preserved the strongest contrast. Spaced out the plug ends and sparks to keep the break visible. No shop prop is needed. The creator has yet to approve this thumbnail and review the exported package. No publication authorized.
