---
title: Script and Narration Review
tags: [intuitively, voice, writing]
kind: production-reference
updated: 2026-12-21
---
# Script and narration review

Use the [[Intuitively/Skills/intuitively-narration/SKILL#Explain the engineering|writing guide]] for each draft and [[Intuitively/Reference Library/Narration and Plugs#Write the pauses into the script|scripted pauses at 1.1×]] for timings. For either format, apply the [[Intuitively/Skills/intuitively-narration/SKILL#Choose the story and detail mix|story and detail mix for the idea]]. This study covers the script and narration only. The sample lines below illustrate choices. Write fresh lead-ins under the [[Intuitively/Reference Library/Narration and Plugs#Channel plugs by format|channel plug rules]].

**Give away the subject. Keep the reason surprising.** A listener should know what we're investigating from the opening sentence. By the end they should be able to predict what would happen if we changed one condition.

## What the reference does

[Prompt Engineering · Gemini Neon Made Gemma 7x Faster on Its Own](https://www.youtube.com/watch?v=N5BlCkiw7HQ)

| Listen from | What happens in the narration | What we can use |
| --- | --- | --- |
| [0:00](https://youtu.be/N5BlCkiw7HQ?t=0) | Gemini is the first word. Hill climbing arrives around eight seconds in. By 26 seconds we know the rule. The agent changes one thing, scores the result, keeps improvements and repeats. | Name the subject early. A technical term can arrive immediately if its next sentence tells us what somebody actually does. |
| [0:41](https://youtu.be/N5BlCkiw7HQ?t=41) | The sevenfold claim arrives, followed by a warning about the experiment. The subscription request comes after the listener has learned the basic method. | In long form, give the opening invitation a useful idea to follow. Attach the condition that matters to the headline result immediately. Here that condition is short prompts. |
| [1:36](https://youtu.be/N5BlCkiw7HQ?t=96) | A coding agent gets the tests to pass. The speaker asks what the agent was trying to achieve. The point where that task ends becomes the starting point for optimization. | Keep the same working program and change the goal. The listener can feel the difference between completion and improvement without memorizing two definitions. |
| [2:29](https://youtu.be/N5BlCkiw7HQ?t=149) | A climber in fog takes a step and checks the altitude. A downhill step gets reversed. | For a direct explanation, give the listener the decision using the actual program. Run one change, compare its score and restore the previous version if it scores worse. An improvement over one version doesn’t prove it’s the best possible version. |
| [5:52](https://youtu.be/N5BlCkiw7HQ?t=352) | A baseline tells you where you started. Change five things together and you lose track of which helped. Record only successes and the agent can repeat failures. | Introduce each new piece of engineering at the moment the listener has a reason to want it. |
| [7:13](https://youtu.be/N5BlCkiw7HQ?t=433) | A search system could respond faster by returning fewer documents. The answer might get worse. | Make the listener catch a bad solution. Now a second test for answer quality feels necessary. |
| [11:07](https://youtu.be/N5BlCkiw7HQ?t=667) | The speaker revisits the speedup, questions the tiny prompts and tries long documents. One fast configuration misses facts. On very long inputs the tuned server can even lose to the original. | This is the payoff to the earlier warning. The test changes which implementation the engineer would choose. Bring a small version of this discovery forward. |

The reference spends time praising the model and previewing the agenda. We can use those seconds for a sharper question. Its most interesting claim is that changing the test can change the winner. The sevenfold figure is the speaker's reported result for a particular workload.

## How the delivery carries the explanation

The first minute contains about 191 caption words. The minute beginning at [11:07](https://youtu.be/N5BlCkiw7HQ?t=667) contains about 149. Average audio levels across those minutes are within half a decibel of each other. The difference in pace is much larger than the difference in level.

At [0:17](https://youtu.be/N5BlCkiw7HQ?t=17), listen for the space after the instruction to change a single thing. About half a second separates it from the rule for keeping a change. At [11:07](https://youtu.be/N5BlCkiw7HQ?t=667), roughly six tenths of a second separates the speed claim from the speaker's second thoughts. Those are useful places to let a listener finish an idea.

For Intuitively, keep the familiar voice and existing speed settings. Write a fluent setup. Give the decision or reversal its own short clause. Put the emphasis on the changed quantity. Avoid making every line sound like a fresh reveal. Keep the gaps short and carry connected thoughts across scenes. The measured gaps above belong to the reference speaker.

## Choose the explanation that fits the idea

For information-heavy topics, start with the actual system and give most of the time to product evidence and the mechanism. For explanation-heavy topics, a sustained story or analogy can carry the causal sequence. In a mixed topic, use the story to set up what the detail will answer. This applies to Shorts and long form. Return to the actual mechanism while the comparison is fresh.

For each long-form section, read the last line of one explanation and the first line of the next together. Cut any restart. When several new terms pile up, return to the same test and change one condition. When two comparisons run together, keep the one that helps the listener predict the outcome. Use the remaining time to explain why.

> [!example] A faster handoff
> “The weights stayed the same. So what filled the rest of the GPU memory?” leads straight into the cache. A recap of model size and an announcement of the next topic would delay the answer.

## Three changes to our scripts

These are sample passages for discussion. The approved scripts remain intact.

### S09 · Gemini billing

In the earlier [[Intuitively/Episodes/INTU-18 - Script v4|script v4]], the first 20 words cover the hook and an opening invitation before we hear Gemini. The sample below names Gemini first and follows what the bill actually counts.

> [curious] Gemini Hydrogen and Helium charge the same rate per output token. Both answer “yes.” [slight emphasis] Why could one answer cost more?
>
> [conversational] The word you see is only part of what Gemini bills as output. The thinking tokens it generated to work out the answer count too. Two identical replies can use different numbers of billable tokens.
>
> [measured] Say the input costs the same. If one model uses forty percent fewer billable output tokens, the output part of your bill falls forty percent. [light emphasis] Your total bill falls by less, because you’re still paying for the input.

That last sentence assumes a positive input charge and the same output rate. The example is hypothetical. Keep a reported benchmark separate. For the full Short, choose either the worked price calculation or the percentage demonstration if both crowd out the explanation.

**Listener test** · If the input is expensive, will a forty percent cut in output tokens save forty percent of the whole bill? Why?

### S10 · Lossless Scaling

[[Intuitively/Episodes/INTU-19 - Script v1|Script v1]] first says Lossless Scaling at word 47. The car and lamppost show what an inserted frame contains. The sample below uses the gap between the same two game frames to explain why the measured load changes in opposite directions.

> [curious] In one Cyberpunk test, the Lossless Scaling update made the GPU work harder at two times frame generation. [slight lift] At four times, the update actually saved work. How?
>
> [conversational] Between two frames from the game, two times frame generation inserts one extra frame. The developer says the first generated frame takes more GPU work in the new version. At two times, that’s the only frame Lossless Scaling inserts.
>
> [guiding] At four times, it inserts three frames in that same gap. The second and third cost less to generate in the new version. In the Cyberpunk test, those savings covered the extra work on the first frame.
>
> [measured] Four times still put more load on the GPU than two times in both versions. At four times, the new version measured lower than the old one.

Keep the developer’s per-frame cost explanation separate from the published total-load measurements. Attribute both and keep the result tied to the tested hardware and settings.

**Story option.** For an explanation-led version, follow a single print order. Its first copy gets more expensive and later copies get cheaper. A one-copy order costs more. A three-copy order can cost less if the savings on the later copies cover the increase. Then map those three copies to the generated frames and test the idea against the published GPU load. Use the direct version above when the story is the update and its benchmark.

**Listener test** · Suppose a future update cuts the cost of later frames in half but leaves the first one alone. Would two times benefit? It never asks for a second generated frame.

### L06 · Which AI model fits your laptop?

[[Intuitively/Episodes/INTU-10|L06]] [script v5](https://app.notion.com/p/43790d4cab2381858ccbf2a59f5c7fde) already has the technical depth. The delivered narration introduces llmfit immediately, moves to a cluster release, then reaches the laptop dilemma around 0:13. It explains prefill and decode at 5:31 and reports our laptop test at 7:47. By 8:02, we're back to clusters. Let the test drive the explanation.

> [conversational] LLM Fit estimated our laptop could run a seven-billion-parameter AI model at about thirty-three tokens a second. With six gigabytes of graphics memory, we measured about fifty.
>
> [curious] Then we gave it the same question with sixty-four lines of logs. It still wrote at about fifty tokens a second. [slight emphasis] So why did we wait nearly twelve times as long for the answer to start?
>
> [warm] Let’s time that first word, Intuitively.
>
> [guiding] Think of a translator. Hand her a paragraph to read before she speaks. Now hand her three pages. She can speak just as quickly both times. You’ll still wait longer for the first word.
>
> [measured] On our laptop, the model first processes the prompt. That stage is called prefill. It saves information about the input so it can use it again as it generates the answer. That next stage is decoding.
>
> [confident] We timed both ends of that experience. The first bit of text took sixty-five milliseconds to arrive. With the logs, it took seven hundred and fifty-two. Once the answer got going, the two rates were almost identical.
>
> [curious] Now, where does the model keep all that information about the prompt? And how much of our six gigabytes is left for it?

That last question earns the explanation of the key-value cache. Return to the estimate once the listener understands what “fits” must include. The estimate used a CUDA path and the measured run used Vulkan. Treat the estimate as a planning aid. The stronger comparison is between two prompt lengths on the same running model.

**Where to go deeper** · At 2:45 the original includes a long multiplication. Give the listener the unit they can reason with first. “In our example, every token adds 128 kibibytes of saved keys and values. At 8,192 tokens, that’s one gibibyte. Double the context and you’ve spent another gibibyte. The model file is exactly the same size.” Then explain why each layer has its own entries. This is the episode's simplified full-cache example, separate from the Qwen measurements.

**Listener test** · A model writes quickly but hesitates before its first word on long documents. Which measurement would you check first? What might grow in memory even though the model file never changes?

## A revision pass for the next draft

1. **Read only the first sentence.** Can someone name the subject and tell us what happened? Keep a mystery about the cause.
2. **Underline the verbs.** Find the line that says what the system reads, stores, compares, rejects or changes. If the paragraph only tells us something is faster or smarter, supply the missing operation.
3. **Find the hardest inference.** Choose a demonstration, worked example or analogy that helps the listener predict what the actual system will do. Check that the story and detail balance fits the idea and that any analogy maps back to the mechanism.
4. **Change one condition.** Ask what should happen next. Use a measured result, a clearly labeled example or a counterexample. State the baseline and the limit alongside the claim.
5. **Check the transition.** Finish the sentence “That still leaves us wondering…” If the next paragraph answers a different question, move it or cut it.
6. **Read without directions.** Cut jokes that slow the explanation. Keep humour occasional and optional. For each retained joke, [[Intuitively/Reference Library/Narration and Plugs#Direct each joke|tag the setup, comic turn and recovery]] with subtle changes in delivery.
7. **Run the [[Intuitively/Skills/intuitively-narration/SKILL#Check the flow before approval|flow check]] at 1.1×.** Read across paragraphs, scene changes and invitations. Apply [[Intuitively/Reference Library/Narration and Plugs#Write the pauses into the script|punctuation and scripted pauses]] and keep conversational bracket direction throughout. Enforce the [[Intuitively/Reference Library/Narration and Plugs#Drama 3 paired delivery tags|paired-tag rules]] and use mid-sentence pairs only in rare cases. Before visuals, run the [[Intuitively/Reference Library/Narration and Plugs#Preserve the take in Remotion|recorded speech check]] on the first 15 seconds and full take. Repair interruptions and rushed joins, preserve deliberate beats and refresh the timing.
8. **Check understanding.** Ask a first-time listener to explain why the result happened and predict a new case. If they can repeat the hook but can’t explain why the result follows, find the missing step in the middle and rewrite it.

For a Short, go directly from the hook into a story or technical explanation. Build interest through the middle, answer the opening question and keep the closing invitation after the payoff. For long form, let each discovery create the next question. Give the viewer a useful idea before the opening invitation and keep the closing invitation after the payoff.

## Evidence and scope

The reference was assessed using its English captions and audio only. Word counts use timed caption entries and include fillers. Quiet intervals are approximate, measured in 10 ms windows below −45 dBFS. Average levels are whole-minute RMS. These measurements describe pacing and level. They do not establish audience retention or speaker intent.

The channel examples use the linked drafts, the delivered L06 English captions and the [[Intuitively/Implementation/INTU-10 Local AI|L06 laptop measurements]]. For Qwen2.5 7B, the short and long inputs were 45 and 1,388 tokens. Three warm trials per input gave median generation rates of 51.2 and 50.3 tokens per second and median times to first nonempty text of 65 and 752 ms. This client timing includes overhead. It does not isolate prefill. The translator analogy describes the wait, while the model can process many input tokens in parallel. See [NVIDIA on time to first token](https://docs.nvidia.com/nim/benchmarking/llm/metrics) and [prefill and decoding](https://docs.nvidia.com/cutlass/latest/media/docs/cpp/efficient_blackwell_attention_decode.html).
