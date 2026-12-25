# S10 · INTU-19 · Script v1
21 December 2026 · Approved including both invitations · [[INTU-19]] · [Notion review](https://app.notion.com/p/43c90d4cab238188a6b3d6f33356dd13?pvs=204)

## Narration

[puzzled] Same update. More work for your graphics card at two times, [slight lift] less at four times. How?

[warm, inviting] Hop in. We’ll figure it out intuitively.

[conversational] Watch this car. In one frame, it’s just before the lamppost. [light emphasis] In the next, it’s already past it.

[guiding] To double the frame rate, Lossless Scaling fills that gap with one extra picture. The car’s right beside the lamppost.

[measured] The developer says that first frame takes more work in the new version. [dryly] And at two times, that’s the entire job.

[curious] At four times, you need three frames in that gap. Even worse, right?

[confident] The new model makes the next two so cheaply, it [slight emphasis] more than makes up for the first.

[measured] In one Cyberpunk test, both versions worked harder at four times. [slight emphasis] But the new one put slightly less load on the graphics card.

[wry] Even frames get a bulk discount. [friendly, sincere] So, like and subscribe to understand tech more intuitively.

## Review notes

**Promise** Explain why the same Lossless Scaling update can raise GPU load at 2× and lower it at 4×.
**Prediction** If one extra picture costs more, three should make the problem worse.
**Proof** Track the same gap between two game frames and compare the two versions at each setting.
**Answer** In this test the savings on the next two frames outweigh the first frame’s extra cost.

**Hook passes** A raw FPS counter hid the version comparison. Asking which version wins left the metric unclear. The final hook names graphics card work and pairs each setting with a direction. Show LSFG 3.1 → 4.0 from the first word.

### Evidence and picture
- [Developer release notes](https://steamcommunity.com/app/993090/announcements/) report about 60% more GPU load on average for the first generated frame alone versus 3.1, varying by GPU. Later frames cost much less. Keep this separate from total load. The crossover varies with mode and hardware.
- [Cpt. Tombstone’s original graph in the release](https://clan.fastly.steamstatic.com/images/34089147/b2713cea45db184c3e83f02ebf287a0ce759618c.png) · Cyberpunk 2077, 60 FPS cap, 1440p, RT Overdrive, DLSS Quality, RTX 5090, Ryzen 7 9800X3D, WGC queue target zero, fixed mode. Clock-normalized GPU load for 3.1 → 4.0 at 2× was 55.7% → 59.1% (+3.4 points). At 4× it was 64.2% → 62.8% (−1.4 points). Going from 2× to 4× adds 8.5 points on the old model and 3.7 on the new. Published results only. No local test or claims about internals, latency or quality.
- Illustrate steady lateral motion with the front bumper equally far before and after a lamppost. Hold the endpoints. One midpoint at 2× becomes three intermediate positions at 4×. These represent display positions only. Show measured totals side by side by multiplier. Keep the old and new labels visible.

### Voice review
150 spoken words × 60 ÷ (145 × 1.2) + four scene gaps at 0.50 s and four line gaps at 0.25 s ≈ 54.7 s. Estimate only. Scene gaps after paragraphs 1, 2, 5 and 8. Count existing quiet once in Resolve.
15 cues across nine paragraphs cover the reversal, invitations, car movement, mechanism, first-frame cost, prediction, savings and test limitation. Longest span 20 words. Keep “Lossless Scaling” together and “two times” and “four times” distinct. Use Intuitively Professional, Drama 3, one continuous 1.2× read after approval. Keep the wry line level. Let the name land with the full mark legible through the last syllable. Creator listening check without captions — can you identify the channel and repeat the final ask? The bulk discount joke refers to the lower work per additional frame. Keep the rising totals visible. Closing eight words verified.
