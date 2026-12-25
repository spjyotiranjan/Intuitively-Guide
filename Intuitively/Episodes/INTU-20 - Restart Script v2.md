---
tags: [intuitively, script]
episode_id: INTU-20
revision: 2
status: Review
---
# Can a Code Map Help AI Change the Right Files? SpannerCG vs Search

[[Intuitively/Episodes/INTU-20|L07 · Fresh start]] · [Notion review](https://app.notion.com/p/43d90d4cab238128bc78c1e850c51392)

## Narration

[conversational] Google’s Spanner C G gives A I coding agents a map of which functions call each other. [curious] Say you change one function. [gentle emphasis] Where else in the program could that change cause trouble? [pause]

[explaining] One way to find out is to search for the function’s name. [slight lift] But another file can use the very same function under a different name. [interested] In our test, Spanner C G followed that connection and found the call. [pause] [thoughtful] What surprised us was the one it missed.

[inviting] See if you can spot the gap in the map. [warm, unhurried] Welcome to Intuitively. [pause]

[conversational] To try this out, we built a tiny online shop in just five files. [guiding] Imagine you run that shop. You want to be able to change your shipping prices in one place, [slight emphasis] and have the new prices show up everywhere they’re used.

[explaining] So we gave the shop one shipping calculator. It’s a function called shipping. [guiding] Give it the weight of a parcel and it tells you what to charge. [measured] Up to and including two kilos, that’s five dollars. Anything heavier costs nine. [pause]

[warm] Now I order a forty-dollar lamp from you. It weighs two kilos. [light lift] Your checkout asks the calculator how much to add, and I pay forty-five dollars. [measured] My receipt shows five dollars for shipping. [pause] [pleased] Everything adds up.

[thoughtful] Now suppose you want the calculator to work in cents. [gentle emphasis] I should still see the same prices in dollars. [curious] If you asked a coding agent to make that change, which files would it need to touch? [pause]

[confident] Well, we know where to start. Open the file called rates, find the two prices and multiply each one by a hundred. [slight emphasis] Five becomes five hundred. Nine becomes nine hundred. [thoughtful] And the next time I buy that lamp, checkout does exactly what it’s always done.

[guiding] It takes the forty dollars for the lamp and adds the number it gets back from shipping. [pause] [measured] Forty plus five hundred. [slight disbelief] Five hundred and forty dollars.

[explaining] The calculation worked. The two numbers were in different units. [slight emphasis] So before checkout adds that shipping charge, it needs to divide it by a hundred. [curious] Where else have we got code that still thinks it’s getting dollars?

[conversational] Checkout calls the shipping function. [light emphasis] That makes checkout a caller. [guiding] And if you want to find the callers, you could give your coding agent a simple instruction. [light emphasis] Search the project for the word shipping.

[measured] We did that across all five files. [pause] [interested] Six matching lines. Have a look at these two. They both use the name shipping followed by an opening parenthesis. [curious] Would you divide both answers by a hundred?

[guiding] One line’s in checkout. We know what that one does. [slight emphasis] The other one’s in a file called tracking. You run it to find out where your parcel is. [pause] [matter-of-fact] Its answer is “in transit.”

[explaining] There are two separate functions here with exactly the same name. Tracking defines its own shipping function right there in the file. [gentle emphasis] Checkout gets its version from rates. [thoughtful] You can tell them apart by reading the line at the top of checkout that says where shipping comes from.

[curious] Now look at the top of the receipt file. It gets shipping from rates too, [slight lift] with a little extra instruction. In this file, call it delivery. [pause] [guiding] Go down to the line that actually asks for the price. The word shipping has disappeared.

[conversational] It’s a bit like saving your dentist’s number under the name Doctor Lee. [curious] If I look through your contacts for the word dentist, will I find that number? [pause] [warm] I’d miss Doctor Lee. But tap that name and you’ll still ring the dentist.

[explaining] Here we can see exactly where the second name came from. The receipt imports shipping as delivery. [slight emphasis] A search for shipping still finds that import. A narrower search for shipping followed by an opening parenthesis skips it, [measured] and misses the call to delivery as well.

[guiding] Try counting just those narrower matches. [pause] [measured] Four lines. Two of them are the places where we define the functions. Of the two that actually make a call, [slight emphasis] only checkout asks for a price.

[curious] What if we search for delivery as well? [pleased] There’s the line on the receipt. [thoughtful] But we only knew to try that word because we’d already read the import. [light emphasis] We followed the name back to its source.

[thoughtful] So we’ve got a strange pair. The same name can lead to different functions. [light emphasis] Two that look different go to the same place. [curious] Could we work that out once and let the agent look up the answer?

[confident] That’s the idea behind a code graph. [guiding] Put the shipping function from rates in the middle. Give checkout its own dot. When the software reading the code works out that checkout calls this particular shipping function, [slight emphasis] it draws an arrow from checkout to shipping.

[explaining] Follow the name delivery back through that import, and the receipt gets an arrow to the same dot. [light lift] Tracking’s arrow goes off to the other shipping function. [pause] [curious] Now suppose you’re about to change the price. Which way do you follow the arrows?

[measured] Backwards. [pause] [guiding] Start at the function you’re changing and see which arrows point into it. The names at the other end tell you where to look next. [thoughtful] And you can ask the same question again. Who calls checkout? That’s how you start tracing how far a change might travel.

[explaining] With Spanner C G, a team can build that map and store it in Google’s Spanner database. [slight emphasis] Several coding agents can then ask questions about the same project without each having to build the map from scratch.

[curious] But suppose you add gift wrapping this afternoon. [guiding] It calls shipping to get a price for the heavier parcel. [curious] Will that arrow appear on this morning’s map? [pause] [matter-of-fact] Only after you update the index, the stored information behind the map.

[conversational] For our five files, we ran Spanner C G’s indexing and lookup code locally, without connecting to a Spanner server. [measured] We built a fresh index and picked the shipping function in rates. [guiding] Then we asked for the functions one step away. [pause] [clear, assured] Checkout and receipt. [slight lift] It picked up delivery and left tracking alone.

[guiding] If you’re counting along, you might have spotted four rows in the result. [pause] [explaining] Two describe files that bring shipping in. The other two describe functions that call it. [slight emphasis] A file can bring in a function and never use it. That’s why we counted only the rows marked “calls.”

[thoughtful] An agent reading the search results could reach exactly the same conclusion. [slight emphasis] The useful difference is what it gets to start with. Six lines to sort through, or two functions already connected to the price. [measured] We tested those tools directly. How much time or money an agent might save is a separate experiment.

[guiding] So we took those two functions and divided the shipping price by a hundred in each one. [pleased] Checkout came back down to forty-five dollars. The receipt showed five dollars for shipping. [pause] [curious] Now suppose the lamp arrives late, and you offer to refund my shipping. [warm] I’m expecting five dollars.

[measured] We ran the refund code. [pause] [slight disbelief] Five hundred dollars. [long pause] [thoughtful] There’s our missing call. [guiding] Search the entire refund file for the word shipping. [pause] [slight emphasis] Zero matches. [curious] So how did it get a price from our shipping calculator?

[guiding] Look at what refund brings in at the top. [slight lift] Everything the rates file makes available. Then, between a pair of square brackets, there’s a variable called key. [explaining] It holds a name. [curious] Which name? [pause] [explaining] Whoever asks for the refund gets to fill that in.

[conversational] In our test, we passed in two things. The word shipping and the weight of the lamp. [measured] While the program was running, it used shipping as the name in those brackets, looked up the function with that name in rates, and handed it the weight. [slight emphasis] Out came five hundred cents. Refund passed the number straight along as dollars.

[thoughtful] We supplied that word from outside the five files we indexed. [gentle emphasis] Spanner C G could read the instruction to look up a name. The name itself arrived when we ran the test. [curious] What would happen if we put it right there in the file?

[guiding] We went back to the original shop, with prices still in dollars. We changed just the lookup in refund to say rates dot shipping. [measured] Same two-kilo order. Same five-dollar refund. [pause] [curious] And when we rebuilt the graph?

[pleased] Three callers. [slight emphasis] Checkout, receipt, and now refund. [pause] [thoughtful] We’d made the relationship easier to see. We’d also taken away refund’s ability to choose a different function. [measured] That’s a useful experiment, but we’d like to keep that choice.

[curious] So how could our agent find the missing caller in the original code? [guiding] Search for the file the price comes from. [pause] [light lift] Rates. That brings up checkout, receipt and refund. [explaining] Now we can check which names go into those square brackets. [measured] In our tiny shop, the only rate we export is shipping. So we know what to test.

[curious] Here’s a fix that would pass the test with my lamp. [matter-of-fact] Have refund give everybody five dollars. [pause] [guiding] Buy the two-kilo lamp again. Forty-five dollars at checkout. Five dollars on the receipt. [pleased] Five dollars back. Every number we checked agrees.

[thoughtful] But what happens if I order a heavier lamp? [slight emphasis] Two kilos is the last weight that gets the cheaper rate. Go just over it and the price changes. [curious] Will the refund change with it? [pause] [measured] At three kilos, a flat five-dollar refund leaves the customer four dollars short. [gentle emphasis] The refund has to follow the price.

[confident] So we kept the lookup, converted the result back to dollars in refund too, and tested both weights. [measured] Two kilos, forty-five at checkout, five for shipping, five back. [pause] [slight lift] Three kilos, forty-nine at checkout, nine for shipping, nine back. [warm] And tracking still said “in transit.”

[thoughtful] So yes, a code map can help an A I coding agent choose where to look. [gentle emphasis] It even followed a name we’d changed. But if the program gets to choose who it calls while it’s running, [guiding] follow the data that makes that choice, and test what comes out the other end.

[warm] One heavier lamp caught a bug the first order couldn’t. [pause] [friendly, sincere] If you enjoyed tracking down that five-dollar refund, like and subscribe to understand tech more intuitively.
