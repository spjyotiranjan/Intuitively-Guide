# YouTube delivery

Use vidIQ to schedule each finished Intuitively video directly on the connected YouTube channel. Prepare the package after the cut passes review. When the creator approves the finished cut for delivery, render the approved Remotion timeline. Before scheduling, show the creator the exact saved package and get their approval for that version.

## Publishing calendar

Use India Standard Time (`Asia/Kolkata`, UTC+05:30).

| Days | Time (IST) | Format |
| --- | --- | --- |
| Every day | 12:30 PM | Short |
| Monday, Wednesday, Friday, Sunday | 5:00 PM | Long form |
| Tuesday, Thursday, Saturday | 6:00 PM | Short |

1. Check the connected channel's scheduled videos, relevant vidIQ post history and [release queue](../Episodes/Release%20Queue.md). Treat another episode's approved reservation or confirmed schedule as occupied. Reconcile pending submissions before choosing their slot again. Verify visibility of the live schedule before calling a slot free.
2. Choose the earliest future unoccupied slot for the episode's format. Pass each occupied instant to the slot helper. Use the returned timestamp with its offset.

   ```sh
   node scripts/next-slot.mjs short
   node scripts/next-slot.mjs long 2026-12-28T17:00:00+05:30
   ```

3. Recheck immediately before submission. If another video took the slot or the time passed, choose the next matching slot and get approval for the replacement timestamp.

## Package the episode

1. Use the final cut and script to identify what viewers will actually learn. In vidIQ, check the channel's Creator Blueprint and research search volume and competition for relevant queries in the target market and language. Rank for subject fit first, then prioritize the strongest measured demand among relevant terms. Record the primary phrase, useful supporting phrases, the evidence and its date. Follow the [vidIQ credit guidance](vidIQ%20and%20YouTube%20Learning.md).
2. Write a description that explains the payoff in the opening lines and uses the primary phrase naturally. Add supporting phrases, accurate chapters and relevant links where they help. Check that each term describes something the video actually covers. Put relevant variants in the tags when the destination exposes a tags field. Remove keyword stuffing and off-topic high-volume terms.
3. Ask vidIQ for engaging title alternatives for the correct format. Compare them with the working title for clarity, search intent, curiosity and whether the video delivers the promise. Use the stronger option and treat scores as directional. If a better title changes the angle or the existing cover needs a better pairing, revise our own editable thumbnail under the [Thumbnail Guide](Thumbnail%20Guide.md). Use vidIQ for title suggestions and evaluation. Create and edit every cover in-house.

## Schedule through vidIQ

1. Confirm the exact Intuitively YouTube destination and publishing access. Use the exact approved files in Google Drive’s `Intuitively Final Video/<code>/`. Match the S or L code in the Notion idea name. Import the Remotion MP4 and the in-house thumbnail through vidIQ's supported media import. Attach the thumbnail where YouTube supports it for the format. Check the saved Short's cover support and caption options. Keep the English SRT with long-form delivery and record any attachment the integration cannot apply.
2. Save one vidIQ draft for the episode. Inspect its issues and show the creator the channel, final title, description, keywords and tags, selected artwork and video version, audience and visibility settings, exact timestamp with offset, and any quoted credits. Get explicit approval of that version before scheduling.
3. Submit the approved vidIQ draft revision for the chosen YouTube destination using native YouTube scheduling. Check the result and record the episode, publish time, vidIQ identifiers and YouTube URL when available in the [release queue](../Episodes/Release%20Queue.md) and episode note. Mark a release scheduled only when confirmed. After release, update to live only on confirmation. On interruption, check the existing draft/publication status before retrying so one episode creates one upload.
