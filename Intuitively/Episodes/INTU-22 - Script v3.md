---
tags: [intuitively, script]
episode_id: INTU-22
revision: 3
status: Approved
---
# L08 · GPT-6.3 Astra vs. Claude Opus 5.6: Why the Benchmarks Disagree

[[Intuitively/Episodes/INTU-22|Episode and evidence]] · [Notion review](https://app.notion.com/p/43e90d4cab2381a3b292e9238cdd5383)

Join the fenced passages with one blank line for narration.

## Astra or Opus?

```text
[intrigued] Astra beats Claude Opus on Terminal Bench four point one, according to Vals A I. [slight lift] Open Anthropic’s table and <stress>Opus beats Astra</stress>. [pause]

[measured] Same models. G P T six point three Astra and Claude Opus five point six. [thoughtful] So if you’re picking an A I to fix a bug while you’re away from your desk, which result do you trust?

[guiding] Take the Vals results first. Astra scored seventy one point seven two percent. [measured] Opus scored sixty seven point one seven. [pause]

[curious] Now look at Anthropic’s table. Astra drops to sixty seven point three percent, [slight lift] while Opus climbs to seventy three. [pause]

[intrigued] So I went looking for a test that asks the question you’d face when you got back to your desk. [curious] Would you actually <emphasis>accept the fix</emphasis>? [pause]

[warm] Welcome to <slow>Intuitively</slow>. [inviting] Let’s see what counts as a fix.
```

## Vals AI · Can the models fix a duplicate alert?

```text
[conversational] Imagine you’re on the team at Vals A I, evaluating both models. [guiding] Here’s one of the jobs in their test. A payment takes your bank balance below zero. The software has five seconds to send you an alert, [slight emphasis] even during a software update.

[explaining] The program handling the payment is called a worker. During the update, one worker shuts down and another takes over. [curious] What if they both think it’s their job to send the alert?

[matter-of-fact] Say you get the message in two seconds. [pleased] Pretty good. [pause] [dryly] Then you get it <fast>again a second later</fast>. [steady] Both messages beat the deadline. The software still failed the job.

[guiding] Astra and Opus each get access to a computer through a program called Mini S W E Agent. [explaining] That’s the harness. It runs their commands and shows them what came back. [light lift] Either model can read the files, edit the code and try restarting the worker in the middle of a payment.

[steady] Once the model stops, a separate program checks the work it left behind. [slight emphasis] Miss one required check and the attempt gets <stress>zero</stress>. [measured] Vals averages three runs of sixty six jobs. That works out to a hundred and forty two passes for Astra and a hundred and thirty three for Opus. [pause]

[intrigued] We can even see how much the grading matters. When Vals moved from version four to four point one, it ran updated checks on Astra’s saved work. [thoughtful] Astra went from just under sixty nine percent to nearly seventy two. That’s six more passes overall, [slight emphasis] without changing <slow>a single line of code</slow>.

[guiding] Now switch to Anthropic’s table. Opus leads there. [curious] Did a change of grader do that too? [pause] [careful] Both tables already say four point one. A different set of tools, a different time allowance, even a different attempt can change the outcome. [steady] The published totals don’t isolate the cause.
```

## FrontierCode · Would you accept the fix?

```text
[conversational] So you’re back at your desk. The alerts arrive on time, exactly once. [pleased] Great. [curious] Would you let that change go out to everyone who uses the app?

[guiding] This is where I’d look at <emphasis>Frontier Code two point oh</emphasis>. Cognition worked with people who maintain open source projects to build this test. [explaining] They wrote jobs for their own projects and spelled out what would make them reject a change, even if it fixed the bug.

[interested] Take a real example from PostHog, a tool Android apps use to record what people do in the app. [guiding] Imagine you add a pair of shoes to your basket while your phone’s offline. The app saves that event to send later.

[conversational] You get your connection back, open the app and buy the shoes. [explaining] One part of the software starts sending the old events. Another sends the new ones. [curious] Which gets there first? [pause] [wry] According to the records, you may have <fast>bought the shoes</fast> before you put them in the basket.

[explaining] You could put everything in one queue so the older events go first. [thoughtful] Now there’s a piece of code that used to send those old events, sitting there with nothing to do. [curious] Would you delete it? [pause]

[careful] Other apps can refer to that piece of code by name. Take it away and those apps can break when they update. [slight emphasis] You fixed the order of the events and handed somebody else a bug. [explaining] That’s the kind of change a maintainer can block.

[measured] Across Frontier Code two point oh Main, Anthropic reports fifty seven point six percent for Opus and forty four point one for Astra. [pause] [clear] That’s a thirteen and a half point lead for Opus. [careful] The PostHog example explains the grading. Those scores don’t tell us how either model handled that job.

[thoughtful] I’d give Opus the first look for a project other developers depend on. [steady] I’d still read the changes. Anthropic labels that Opus result extra high effort, and the table doesn’t establish an equal computing budget.
```

## Scientific work · Can you trust the result?

```text
[curious] What if the person asking for code is a scientist? [conversational] They might be perfectly happy to throw the program away tomorrow. [slight emphasis] What they’re keeping is the <emphasis>result</emphasis>.

[guiding] Imagine you’ve recorded a pendulum swinging back and forth. You want to know how quickly it’s losing energy. [explaining] You hand over a file with the time and position of the pendulum, and ask for a graph showing how the swing dies away.

[interested] The code runs. The graph looks beautifully smooth. [pause] [curious] Did the model notice that the clock recorded time in milliseconds? [measured] Read those numbers as seconds and you can stretch the whole experiment by a factor of <slow>a thousand</slow>. The curve still looks just as convincing.

[explaining] That’s an illustration of why you’d want to check the analysis itself. [guiding] Terminal Bench Science is a separate set of jobs contributed by scientists. Depending on the job, the thing being checked might be a simulation, a proof or the data the program produced.

[clear] Look at the runs published by Artificial Analysis. Here <emphasis>Astra takes the lead</emphasis>, eighty three percent to seventy eight for Opus. [pause] [thoughtful] If you’d picked Opus from the coding score alone, you’d have missed that.

[curious] And does that lead hold up in Anthropic’s table? [pause] [measured] There, both models land around seventy nine percent, with Opus ahead by just four tenths of a point. [careful] I’d be wary of promising anyone a five point advantage on their research.

[guiding] There’s another way to look at it. Frontier Physics asks models to read papers, plan an investigation, run analyses and write up the results. [steady] Artificial Analysis puts Astra at thirty five point two percent and Opus at thirty four point four. [thoughtful] Less than a point apart, and both have plenty of room to improve.

[warm] I’d start with Astra for that pendulum analysis. [slight emphasis] My first question when the graph came back would still be, what’s one tick on that clock worth?
```

## Artificial Analysis · Where Opus earns its lead

```text
[curious] So how does Opus come out ahead overall at Artificial Analysis? [pause] [explaining] Their Intelligence Index combines nine evaluations. At Max effort, Opus scores sixty five points and Astra scores sixty one. [clear] Those are index points. Max is each company’s setting, with no guarantee of equal computing power.

[intrigued] Here’s a detail I like. Opus leads just <stress>three of the nine</stress> evaluations. [guiding] Alongside the terminal and coding tests, there’s one called Automation Bench. It measures how well an agent can get a job done across several business apps.

[conversational] Think of a support request about those shoes. You need to find the right order, check the returns policy and update the customer’s record. [slight emphasis] The refund has to reach the right customer.

[explaining] Artificial Analysis runs these workflows in simulated apps and gives Opus about ninety two percent. [thoughtful] That’s useful evidence if your team handles support tickets all day. [warm] If your entire week revolves around a physics simulation, you might happily trade away that strength.
```

## Time and cost · What does each attempt take?

```text
[guiding] Now let’s put both models back on the same jobs at Vals. [curious] What did it cost to get Astra’s higher pass rate? [pause] [measured] Five dollars and fifty three cents per attempt for Astra. Two dollars and fifty six cents for Opus.

[guiding] Compare the average time too. Astra took thirty two minutes and thirty one seconds. [slight lift] Opus took twenty minutes. [measured] Your particular bug could go either way.

[curious] Could you have worked out that bill from the price list? [pause] [explaining] For text at standard short context rates, Astra charges eight dollars per million input tokens, the little pieces of text it reads, and forty dollars per million it writes. [steady] For Opus, it’s four dollars for input and twenty for output, per million tokens.

[guiding] Remember the bank software? One short command can bring back thousands of lines of records. [slight emphasis] The command is output. Those records become <emphasis>input</emphasis>. [explaining] How much each model chooses to read changes the bill.

[thoughtful] If I’m paying for a queue of routine fixes, I’d start with Opus. [steady] If failures are costly and the jobs resemble this suite, I’d consider paying extra for Astra.
```

## Which model fits the job?

```text
[curious] What if a customer sends a screen recording of that double bank alert? [guiding] You want your app to find the moment it happened and listen to the customer’s explanation.

[explaining] I’d start with Astra for that. Through Open A I’s Responses A P I, your software can send audio directly and use a video tool to inspect the recording. [slight emphasis] That’s a way to build the feature into your own app.

[conversational] Now suppose you’re making a stand for the phone and the charging cable won’t fit. [warm] You’d like to widen the opening and export the design for printing. [guiding] I’d go straight to Claude’s three D Builds. It gives you an editable model inside Claude, currently in beta on Pro, Max and Ultra plans.

[clear] That’s a feature of the app. [slight emphasis] Access to Opus through an A P I doesn’t give you that editor.

[warm] So I’d try Opus first for a code change my team has to maintain, and Astra for the pendulum analysis. [thoughtful] For that bank update, I’d want to see one payment go through and count how many times my phone buzzes. [pause]

[friendly] And if you caught the second alert before the grader did, [warm, sincere] like and subscribe to understand tech more intuitively.
```