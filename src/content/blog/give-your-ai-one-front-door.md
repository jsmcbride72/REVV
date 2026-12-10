---
title: Give your AI one front door
date: 2026-12-10
slug: give-your-ai-one-front-door
excerpt: Canva just replaced more than a dozen specialized AI agents with one. The lesson for product teams isn't about model architecture. It's that people shouldn't have to learn your org chart to get help.
tags: AI-assisted UX, Product design, Interaction design, Product strategy
cover: /blog/give-your-ai-one-front-door.jpg
sources:
- Meet Cora: your imagination has a new assistant, Canva Newsroom | https://www.canva.com/newsroom/news/cora-ai-creative-partner/
- Canva admits it 'jumped the gun' on AI. It's rebuilding its strategy around Cora, a single AI agent, and human-created templates, Fortune | https://fortune.com/2026/12/08/canva-jumped-the-gun-ai-cora-relaunch/
- Canva launches Cora, a new AI assistant, after layoffs and slowing growth, TechCrunch | https://techcrunch.com/2026/12/08/canva-launches-cora-a-new-ai-assistant-after-layoffs-and-slowing-growth/
---

Most AI features get built the way most companies are organized. One team owns writing help, another owns images, another owns layout, another owns search. Each ships its own assistant, with its own button, in its own corner of the product.

That makes sense from the inside. From the outside, it means the person using your product has to figure out which helper to ask before they can ask for help.

This week Canva admitted, pretty openly, that it had built it that way and that it didn't work. On Tuesday it began rolling out Cora, a single AI agent that builds and edits designs across its whole product. Per Canva's announcement, earlier versions of Canva AI "relied on many individual agents, each responsible for a different task." Fortune reports there were more than a dozen.

Cofounder Cliff Obrecht didn't sugarcoat the first attempt. "The product quality just wasn't there," he told Fortune. "We probably jumped the gun a bit early."

![A grid of a dozen small, separate assistant buttons scattered across an interface, next to a single input](/blog/front-door-dozen-agents.jpg "A dozen helpers is your org chart. One front door is your product.")

A lot of the coverage is about cost, and that matters. Canva says the rebuild cut the cost of delivering AI by up to 95%. But the line I keep coming back to is from Danny Wu, Canva's head of AI products, talking to TechCrunch. He said what Cora really unlocks is that "it brings together all the still somewhat separate AI experiences that we have had." He also pointed out that Canva can make whiteboards, presentations and code, but many users never discover that.

That's a design problem, not a model problem. If your capabilities are split across separate assistants, discoverability is split right along with them. People find the one helper they stumbled into and assume that's all there is.

> People shouldn't have to learn your org chart to get help.

A few other choices in Cora are worth stealing, whatever you build.

The first is what happens in the prompt box. Canva's own post puts it bluntly: "Everyone loves the efficiency of creating with AI, but no one likes receiving AI-generated work." So instead of a blank field, Cora surfaces creator-made templates as you type, and you can start from one or remix several. TechCrunch notes Canva is also putting templates in more prominent places and keeping the assistant off to the side, so designs don't all start to look alike. That's a smart answer to the blank prompt problem. Most people know what they want when they see it, not when they have to describe it.

![A prompt box with a half-typed idea and a row of human-made template thumbnails appearing beneath it](/blog/front-door-templates-as-you-type.jpg "Show people options while they type, so the prompt isn't a blank page.")

The second is where the work lands. Cora builds directly in the Canva Design Format, the structure behind Canva's editor, so everything it makes stays editable. The agent's output is the same kind of file a person would make, not a flat picture of one.

The third is being honest about capability and cost. Cora has three tiers, Standard, Premium and Ultra, so people can choose how much intelligence a task gets. You can argue about the pricing, but putting that tradeoff in front of the user is more honest than hiding it behind a generic credit meter.

![One input feeding into a single editable file, with layers visible and a person adjusting one of them](/blog/front-door-one-file.jpg "One agent, one file, and the person can still change any part of it.")

Here's how I'd bring this to a product team this week.

**Count your front doors.** Open your product and list every place a user can ask AI for something. If that list maps neatly onto your team structure, you've shipped your org chart.

**Route behind the scenes, not in the UI.** It's fine to have many specialized systems underneath. Picking the right one is your job, not the user's. Canva told TechCrunch it had to build internal tools and APIs so Cora could pick the right function for each request. That plumbing is the work.

**Replace the blank box with a starting point.** Show examples, templates or recent work while people type. Starting from something real beats describing something imaginary.

**Make the output the real thing.** If a person would deliver it as an editable file, the agent should too.

Canva isn't the first company to learn this, and it won't be the last. But it's rare to see a company this size say, in public, that its first version came too soon and then explain what it changed. The fix it landed on is one that any team can use: give people one place to ask, and do the sorting for them.

So here's the question for your next design review: if a new user wanted help with something your product can do, would they know where to ask? If the answer is "it depends which feature they're in," that's where to start.
