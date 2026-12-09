---
title: Earn trust with a button, not a mascot
date: 2026-12-09
slug: earn-trust-with-a-button-not-a-mascot
excerpt: Two AI gadgets went on sale in the past two weeks with two different answers to the trust problem. Meta gave its agent a cute character. Nothing gave its earbuds a record button and a light. Only one of those tells you what the machine is doing.
tags: Responsible AI, AI hardware, Interaction design, Product design
cover: /blog/earn-trust-with-a-button-not-a-mascot.jpg
sources:
- Meta's Muse Charm goes on sale as design team seeks to "build trust in the model", Dezeen | https://www.dezeen.com/2026/12/07/metas-muse-charm-design-team-interview/
- Brutalism and the Walkman inform design of Nothing's first AI product, Dezeen | https://www.dezeen.com/2026/12/09/nothing-ai-ear-note-earbuds-brutalism-walkman/
- Nothing's $199 notetaking earbuds are the company's first bet at AI productivity, TechCrunch | https://techcrunch.com/2026/12/08/nothings-199-notetaking-earbuds-are-the-companys-first-bet-at-ai-productivity/
---

Every AI product eventually runs into the same question from the people using it: what is this thing doing right now, and did I say it could?

In the past two weeks, two AI gadgets went on sale with very different answers.

The first is Meta's Muse Charm, a $299 wearable built for the company's Muse agent and designed to clip on like a bag charm. Its small screen shows a customizable Muse avatar, and its designers, Alan Dye and Billy Sorrentino, describe it as a "character-based interface." In an interview with Dezeen, Dye was clear about the goal: "Everything we're doing on the interface side has been to really encourage people to build trust in the model over time, such that they can eventually feel comfortable."

The second is Nothing's Ear (note), a $199 pair of earbuds whose aluminum case doubles as a tabletop recorder. Its answer to the same question is a lot less charming. There's a Record button and a Talk button on the side, borrowed from the Walkman. Per Dezeen, it only records when someone presses one. A light on the case shows when it's live. Before it records a call, a voice notification plays for everyone on the line.

![A friendly avatar on a small screen next to a physical record button with a red indicator light](/blog/trust-character-vs-control.jpg "A character makes you feel comfortable. A control tells you what's happening.")

I don't think the character approach is wrong. Making a new kind of product approachable matters, and a face is a fast way to do it. But a character is a feeling, and trust needs to rest on something you can check. A friendly avatar can't tell you whether the microphone is on. A light can.

> Comfort is a feeling. Trust is a state you can check.

That's the part of the Nothing design worth paying attention to, even if you never ship hardware. Its trust model is built from three ordinary things: a deliberate action to start, a visible signal while it's happening, and a notice for the people who didn't press the button.

The third one is the hardest, and Nothing hasn't fully solved it either. TechCrunch points out that the voice alert only covers calls. In a room, nothing stops someone from recording a conversation within range of the mic without asking, and the company says it will iterate on its warnings based on feedback. That gap is honest, and it's useful, because it names a user most AI products forget: the person on the other side of the table.

![A meeting table where one person's device glows with a recording light while others look toward it](/blog/trust-the-bystander.jpg "The person being recorded is a user too, even if they never open the app.")

Here's how I'd bring this into a product team this week, whatever you're building.

**Make starting a deliberate act.** If an AI feature listens, watches, records or sends, the moment it begins should come from a clear action, not a default someone forgot to turn off. A button is the strongest version of that. A toggle buried in settings is the weakest.

**Show the state while it's on.** People shouldn't have to remember what they agreed to. A persistent, unmistakable indicator does that work for them, on screen or on the device.

**Design for the person who didn't press the button.** List everyone your feature touches, not just the account holder. The colleague in the transcript. The customer in the shared doc. The client in the screen share. Then ask what each of them sees, and when.

**Treat personality as a layer, not the foundation.** Tone, character and warmth are worth designing. Put them on top of clear controls and visible state, never in place of them.

![Three stacked layers labeled control, visible state, and personality, with personality on top](/blog/trust-layers.jpg "Personality is the top layer. Control and visible state hold it up.")

Meta's own design leaders told Dezeen they want people to "deeply understand" that privacy is built into Muse. I hope they pull it off. But understanding doesn't come from a face that seems trustworthy. It comes from controls people can see, use and verify every time.

So here's the question I'd bring to your next design review: if your AI feature were doing something right now, how would the people around it know? If the honest answer is "they'd have to trust us," that's where to start.
