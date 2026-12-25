---
tags: [intuitively, script]
episode_id: INTU-20
revision: 3
status: Approved
---
# Can a Code Map Help AI Change the Right Files? SpannerCG vs Search

[[Intuitively/Episodes/INTU-20|L07]] · [Notion review](https://app.notion.com/p/43d90d4cab2381cc8f02dabb152e2d7c) · Headings are silent. Join the passages with one blank line for narration.

## Opening · The missing connection

[conversational] Google’s Spanner C G gives A I coding agents a map of which functions call each other. [curious] Say you change one function. Where else in the program could that change cause trouble? [pause]

[explaining] You could start by searching for its name. [slight lift] But what if another file uses the same function under a different name? [interested] In our test, Spanner C G followed that connection. [pause] [thoughtful] What surprised us was the one it missed.

[inviting] See if you can spot the gap in the map. [warm, unhurried] Welcome to Intuitively. [pause]

## 1 · Where does the five-dollar price come from?

[conversational] To try this out, we built a tiny online shop in just five files. [warm] Imagine you run the shop, and I’ve just ordered a lamp from you.

[guiding] The lamp costs forty dollars. At checkout, you add five dollars for shipping. [measured] I pay forty-five dollars, and a moment later, my receipt arrives. [light emphasis] There’s that five-dollar shipping charge again.

[curious] Where did those two fives come from? [pause] [explaining] You could write the price into checkout, then type it in again when you write the code for the receipt. [thoughtful] But what happens the day you put your prices up and forget to change the receipt?

[guiding] We gave the shop one place to work out the price. [slight emphasis] A shipping calculator. It lives in a file called rates, and it only needs to know one thing about my parcel. [gentle lift] How much does it weigh? [pause]

[measured] My parcel weighs two kilos. For a parcel that size, the calculator gives you back the number five. [explaining] Checkout uses that five to work out the total. The receipt asks the same calculator how much to show next to shipping. [pleased] That’s why the two amounts agree.

[thoughtful] Now you give your coding agent a job. [measured] Change the calculator so it gives prices in cents. Keep everything the customer sees in dollars. [pause] [curious] What happens if the agent changes just the calculator?

[guiding] For my lamp, the answer used to be five. Now it’s five hundred. [slight emphasis] Five hundred cents is still five dollars. [thoughtful] But checkout has no idea you’ve changed the units. It adds five hundred to forty. [pause] [slight disbelief] My forty-dollar lamp now costs five hundred and forty dollars.

[explaining] We can fix checkout by dividing the shipping price by a hundred before we add it. [gentle emphasis] We’ll need to do the same on the receipt. [curious] But how would the agent find every place that uses that price?

## 2 · What does a name search find?

[guiding] Start with the name we gave the calculator in the code. [slight emphasis] Shipping. We searched all five files for that word and got six matching lines. [pause] [curious] Which of those lines actually asks for a price?

[conversational] Checkout gives us an easy one. There’s the word shipping, and right beside it, in parentheses, is the weight of my lamp. [explaining] That’s how checkout asks the calculator to do its work. Programmers call that a function call. [light emphasis] Checkout is the caller.

[guiding] Now try the same word in the file that tracks my parcel. There’s another call to shipping. [curious] Should we divide that answer by a hundred too? [pause] [matter-of-fact] The answer it gives us is “in transit.”

[explaining] Tracking has its own function called shipping. It tells me where my lamp is. [slight emphasis] The one we want tells me what it cost to send. [guiding] To tell them apart, look at the top of checkout. There’s a line there that says to get shipping from the rates file. [warm] That’s our calculator.

[thoughtful] So we know what to look for on the receipt. [guiding] Start at the top. It gets shipping from rates too. [slight lift] But this time there’s a little extra instruction. In this file, call it delivery. [pause]

[curious] Now look at the line that works out the price. What name do you expect to see? [pause] [pleased] Delivery. [explaining] Our search for shipping found the line that gave it that name. To find the actual call, we had to follow the new name down the page.

[measured] So tracking said shipping and gave us a parcel update. [light emphasis] The receipt said delivery and gave us the price. [thoughtful] The useful clue in both cases was where the function came from. [curious] Could we give the agent those connections already worked out?

## 3 · Which calls can SpannerCG see?

[guiding] Picture the shipping calculator in the middle of a page. Put checkout off to one side. [light emphasis] Checkout calls the calculator, so draw an arrow from checkout to the calculator.

[conversational] Beside checkout, put the receipt. It calls delivery. [curious] Where should that arrow go? [pause] [confident] To the same calculator. We just followed delivery back to the rates file. [measured] Tracking goes off to its own function, so its arrow ends somewhere else.

[explaining] That little drawing is a code graph. Each dot in our drawing stands for a function, and the arrows we’ve drawn tell us who calls whom. [guiding] Now put your finger on the one thing we want to change. [slight emphasis] The calculator.

[curious] How do you find the code that depends on it? [pause] [measured] Follow the arrows backwards. [guiding] Start at the calculator, look for the arrows pointing into it, and trace each one back to its caller.

[explaining] Spanner C G can build those connections by reading the code. A team can store the graph in Google’s Spanner database, [light emphasis] so different agents can ask questions about the same map.

[conversational] We ran the part of Spanner C G that builds and reads the map locally, without a Spanner server. [guiding] We picked the shipping function in rates and asked one question. [curious] Which functions call this one directly? [pause]

[confident] Checkout and receipt. [pleased] It followed delivery all the way back to our calculator and left tracking out. [thoughtful] We got there with search too. The difference is that the map had already done that bit of detective work for us.

[measured] We tested the tools ourselves. We haven’t measured how much time an A I agent would save. [curious] What we can check is whether those two changes are enough.

[guiding] We divided the shipping amount by a hundred in checkout and on the receipt. Then I ordered the same lamp again. [pause] [pleased] Forty-five dollars at checkout. Five dollars for shipping on the receipt. [warm] Everything I’ve seen so far looks right.

## 4 · Where did the map lose the trail?

[conversational] A week goes by. [thoughtful] The lamp turns up late, and you kindly offer to refund my shipping. [curious] How much should I get back? [pause] [warm] The five dollars on my receipt.

[measured] We ran the refund code. [pause] [slight disbelief] Five hundred dollars. [long pause]

[thoughtful] That number’s familiar. [slight emphasis] It’s the price of shipping in cents. [explaining] We’d converted it back to dollars in checkout and on the receipt. Refund was still taking the calculator’s answer and treating it as dollars.

[curious] So where’s the arrow from refund to the calculator? [guiding] Open the refund file and search for shipping. [pause] [measured] No matches. [gentle lift] Try the name of the file the calculator lives in. Rates. [pleased] There it is.

[guiding] Put the receipt and the refund side by side. The receipt tells us exactly what to get from rates. [light emphasis] Get shipping and call it delivery. Both names are right there on the page.

[explaining] Refund gets access to everything in rates. But where you’d expect to see the name shipping, there’s a pair of square brackets with the word key inside. [curious] What’s a key doing there? [pause]

[conversational] Think of a blank on a form. [guiding] Which charge should we refund? [measured] Then there’s an empty line. [slight emphasis] You can read the instruction as many times as you like. Until somebody fills in the blank, you’re still missing a name.

[explaining] In our code, key holds that name. [guiding] When we ran the test, we gave refund the word shipping and the weight of my lamp. Now the program could look up shipping in rates and hand it the weight. [measured] That’s how it reached the very same calculator.

[thoughtful] The important bit is when the name arrived. [slight emphasis] On the receipt, it was written into the file. For the refund, it came from our test, outside the five files we’d given Spanner C G. [pause] [curious] Would the arrow appear if we wrote the name into the file?

[guiding] We took the original shop, back when everything was in dollars, and changed just that one line. [measured] Instead of asking refund to look up whatever name we gave it, we told it to call rates dot shipping directly.

[conversational] My refund was five dollars either way. [curious] But when we rebuilt the map and asked who calls the calculator? [pause] [pleased] Checkout, receipt, and now refund. [light emphasis] Same price. One more arrow.

## 5 · How do we know the fix works?

[thoughtful] Writing shipping into that line helped us see the connection. It also took away refund’s ability to choose a different function. [guiding] So let’s go back to the version with the brackets. [curious] How could our agent find that third call before I ever ask for a refund?

[explaining] We know the calculator lives in rates. [guiding] Search for every file that brings in rates, and we get checkout, receipt and refund. [light emphasis] That gives us a reason to inspect the one file missing from the map’s list of callers. [guiding] In refund, we can now follow the price back from the calculator and divide it by a hundred, just as we did in the other two places.

[pleased] This time I paid five dollars for shipping and got five dollars back. [pause] [curious] Is that enough to tell us the fix works?

[thoughtful] Suppose we’d simply told the shop to refund five dollars to everybody. [gentle emphasis] My order would pass that test too. [curious] How could you catch the difference? [pause]

[guiding] Send me a heavier lamp. [conversational] The first parcel weighed two kilos. That’s the most we can ship for five dollars. [slight lift] At three kilos, shipping goes up to nine.

[measured] With the flat refund, here’s what happened. I paid nine dollars for shipping and got five back. [pause] [slight emphasis] Four dollars short. [guiding] Then we let refund use the calculator and convert the answer to dollars. [pleased] Nine dollars out, nine dollars back.

[thoughtful] So when you ask a coding agent to change a function, give it two questions. [guiding] First, what calls this function? [warm] That’s where Spanner C G helped us. It found the receipt even though the receipt called our calculator delivery.

[curious] Then ask, who gets to choose what’s called? [explaining] If that choice happens while the program runs, follow the input that makes the choice. [slight emphasis] For us, that was the word shipping we handed to refund.

[warm] And before you trust a five-dollar refund, try the heavier lamp. [pause] [friendly, sincere] If you enjoyed finding that missing arrow, like and subscribe to understand tech more intuitively.
