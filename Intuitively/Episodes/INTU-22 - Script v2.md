---
tags: [intuitively, script]
episode_id: INTU-22
revision: 2
status: Review
---
# L08 · GPT-6.3 Astra vs. Claude Opus 5.6: Why the Benchmarks Disagree

[[Intuitively/Episodes/INTU-22|Episode and evidence]] · [Notion review](https://app.notion.com/p/43e90d4cab2381a9b5b7c53ed17fb1e1)

Join the fenced passages with one blank line for narration.

## The same test, two winners

```text
[intrigued] Astra beats Claude Opus on Terminal Bench four point one, according to Vals A I. [slight lift] Open Anthropic’s table and <stress>Opus beats Astra</stress>. [pause]

[measured] Same models. G P T six point three Astra and Claude Opus five point six. [thoughtful] So if you’re picking an A I to fix a bug while you’re away from your desk, which result do you trust?

[guiding] Take the Vals results first. Astra scored seventy one point seven two percent. [measured] Opus scored sixty seven point one seven. [pause]

[curious] Now look at Anthropic’s table. Astra drops to sixty seven point three percent, [slight lift] while Opus climbs to seventy three. [pause] [intrigued] And here’s the part that got me. At Vals, Astra once picked up six extra passes without changing <slow>a single line of code</slow>.

[warm] Welcome to <slow>Intuitively</slow>. [inviting] Let’s find out what it takes to earn one of those passes. [pause]
```

## Inside Vals AI · The five-second alert

```text
[conversational] Imagine you’re on the team at Vals A I, evaluating Astra and Opus. [guiding] You give each of them a copy of the same banking software and ask them to fix one problem.

[explaining] In this task, when a payment takes your balance below zero, the bank has five seconds to send you an alert. [curious] The tricky part is what happens during a software update. [steady] The program that processes payments, called a worker, has to shut down so a new one can take over.

[guiding] Say you tap your card just as the old worker shuts down, and that payment tips you into overdraft. [slight concern] The replacement has to start up, pick up the work and get that alert out in time. [slight emphasis] And it has to send it <stress>once</stress>.

[matter-of-fact] Say you get the message in two seconds. [pleased] Pretty good. [pause] [dryly] Then you get it <fast>again a second later</fast>. [steady] Both messages beat the deadline. The software still failed the job.
```

## What the model can do

```text
[guiding] Now imagine you’re watching one of the models work. [curious] Where would it start? [pause] [thoughtful] It might look for what’s slowing the worker down.

[clear] At Vals, the software connecting the model to a test computer is called Mini S W E Agent. [reassuring] You’ll see the word <emphasis>harness</emphasis> for this. [conversational] Think of it as the part that gives the model a keyboard and hands it back whatever appeared on the screen.

[explaining] The model gets one tool, a command interpreter called Bash. The model can type a command to list the files. [light lift] It might see a folder for the worker, ask to read the startup code, then use another command to edit it. [measured] Each time, the harness runs what the model asked for and feeds the result back into the conversation.

[guiding] Imagine it delays loading something the worker won’t need straight away. [pleased] The worker starts in a second. [curious] Would you stop there? [pause] [thoughtful] We still haven’t seen what happens to a payment that’s halfway through when the worker disappears.

[explaining] The model could try restarting the worker during a payment, look through the records for a duplicate and go back to the code. [slight emphasis] Or it could decide it’s done. [steady] Those are possible paths through the published task. We don’t know which path either model took on this particular job.
```

## How Vals counts a pass

```text
[guiding] Back in your seat at Vals, you’ve got two submissions to grade. [curious] Close both conversations. What’s left? [pause] [plainly] The files each model changed and the system it left behind.

[explaining] A separate program called a verifier checks that work. Each task has its own set of checks. [measured] At Vals, miss even one required check and the whole attempt gets <stress>zero</stress>. [reflective] That’s why the second alert matters so much. You can fix the startup delay and earn exactly as much credit as someone who never found the file.

[curious] So how do you get a score like seventy one point seven two percent out of a pile of ones and zeroes? [pause] [guiding] Vals has sixty six jobs in this test. Each model gets three runs through the set. [slight emphasis] How you count those runs matters.

[conversational] Suppose the fix works the first time, then misses the alert on the next two attempts. [curious] Did the model manage to solve that problem? [pause] [warm] Yes. You’ve got a working fix right there. [thoughtful] How often did it solve it? <slow>Once in three tries</slow>.

[explaining] Vals averages the three runs. So that one good fix counts once, and both failures count too. [measured] Across the whole test, that gives you a hundred and ninety eight attempts per model. [slight lift] Astra’s score works out to a hundred and forty two passes. Opus’s works out to a hundred and thirty three. [pause]

[thoughtful] That’s a difference of nine passes. [slight emphasis] Nine passes can come from fewer than nine distinct jobs, because the same job comes round three times. [curious] And can you tell from either total which model did better on our bank alert? [pause] [plainly] You can’t.
```

## Vals 4.0 and 4.1 · Same work, new grades

```text
[intrigued] Remember those six extra passes? [pause] [guiding] Stay with Vals, but go back one version, to Terminal Bench four point oh. [measured] Astra had already done the same sixty six jobs. Its score was sixty eight point six nine percent.

[explaining] When four point one came along, the instructions stayed the same. The people maintaining the benchmark had changed some of the programs that checked the work. [slight lift] And Vals had saved what the agents left behind.

[conversational] It’s like handing your exam paper back to the teacher after they’ve corrected the answer key. [curious] How much extra time do you need to sit the exam? [pause] [plainly] None. [explaining] Vals ran the updated checks on the saved work. Where there was nothing saved to check, the old grade stood.

[measured] Astra’s score went up to seventy one point seven two percent. [slight surprise] That’s a net gain of <emphasis>six passes</emphasis> from work it had already done. [pause] [guiding] Look at the cost beside those two scores. Five dollars and fifty three cents per test, both times. Even the time is identical, down to the second.
```

## Anthropic’s table · Why the lead changes hands

```text
[guiding] Now switch over to <emphasis>Anthropic’s table</emphasis>. Opus is ahead by five point seven percentage points. [curious] Could that new grader explain the flip? [pause] [careful] Check the labels. Both tables already say four point one.

[measured] At Vals we compared <stress>two versions</stress> of the test on the same saved work. [slight emphasis] Here we’re comparing two published results for the same version. [thoughtful] The benchmark tells us which jobs the models had to do. It doesn’t tell us how they went about doing them.

[curious] Did the models get the same tools and the same amount of time? Did both scores count every attempt the same way? [explaining] Even with identical instructions, one run might catch that duplicate alert and another might miss it. [steady] The tables alone can’t tell us which of those things, if any, flipped the ranking.
```

## Back to Vals · Cost and time

```text
[guiding] So let’s go back to Vals. [curious] Astra finished nine passes ahead of Opus there. What did each attempt cost? [pause] [matter-of-fact] Astra averaged five dollars and fifty three cents a test. Opus averaged two dollars and fifty six cents. [pause] [slight surprise] So the model that came second cost <slow>less than half as much</slow>.

[conversational] And if you’re sitting there waiting for the fix, Astra took thirty two minutes and thirty one seconds on average. [slight lift] Opus took twenty minutes. [thoughtful] That’s twelve and a half minutes you’d notice if you were waiting to ship an update. [measured] These are averages across the suite. Your particular bug could go either way.

[curious] Could you have worked out that bill from the price list? [pause] [explaining] For text at standard short context rates, Astra charges eight dollars per million input tokens, the little pieces of text it reads, and forty dollars per million it writes. [steady] For Opus, it’s four dollars for input and twenty for output, per million tokens.

[guiding] Now think back to the worker. One short command can bring back thousands of lines of records. [slight emphasis] The command is output. All those lines coming back become <emphasis>input</emphasis>. [explaining] What the model chooses to read, how many times it goes back and how much of that text can be reused at a discount all affect what you pay.
```

## Artificial Analysis · A broader test

```text
[curious] What if fixing code is only part of your day? [guiding] That’s where a third scorecard comes in. [explaining] Artificial Analysis combines nine evaluations into its Intelligence Index. At their Max settings, Opus scores sixty five and Astra scores sixty one. [pause] [clear] Those are index points. A sixty five here doesn’t mean the model finished sixty five percent of the jobs.

[thoughtful] And Max is a setting each company offers. It doesn’t guarantee equal computing power. [intrigued] Even inside that index, Astra leads on Frontier Physics while Opus leads on Terminal Bench. [guiding] Which of those would you want to carry more weight in your day?
```

## Choosing a tool for the job

```text
[conversational] Now put the scores aside for a moment. [curious] What do you actually need the software to do? [guiding] Say a customer sends you a screen recording of the double alert. You want your app to find the moment it happened and listen to what the customer said.

[explaining] I’d start with Astra for that. Through Open A I’s Responses A P I, your software can send audio directly and use a video tool to inspect the recording. [slight emphasis] That’s a way to build the feature into your own app.

[conversational] Now suppose you’re making a stand for the phone and the charging cable won’t fit. [warm] You’d like to widen the opening and export the design for printing. [guiding] I’d go straight to Claude’s three D Builds. It gives you an editable model inside Claude, currently in beta on Pro, Max and Ultra plans.

[clear] That’s a feature of the app. [slight emphasis] Access to Opus through an A P I doesn’t give you that editor.
```

## Back to the alert

```text
[thoughtful] So for a queue of routine fixes that someone will review, I’d start with Opus, given the time and cost at Vals. [measured] If my jobs looked like that whole suite and I could afford the extra time for a higher pass rate in that setup, I’d start with Astra.

[warm] But if I’m responsible for that one bank alert, I want to see what happens when the worker restarts halfway through a payment. [slight emphasis] Both scoreboards leave that question open. [pause]

[friendly] And if you caught the second alert before the grader did, [warm, sincere] like and subscribe to understand tech more intuitively.
```