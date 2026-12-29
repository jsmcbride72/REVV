---
title: Prototype the feel, not just the flow
date: 2026-12-29
slug: prototype-the-feel-not-just-the-flow
excerpt: Meta has open-sourced Origami Studio, the prototyping tool it has used for over a decade. In a year when AI can hand you a clickable flow in minutes, it's a good reminder that the part users actually notice is how a product feels in the hand.
tags: Prototyping, Product design, Interaction design, Design tools
cover: /blog/prototype-the-feel-not-just-the-flow.jpg
sources:
- Origami Studio is now open source, Origami | https://origami.design/
- Origami Studio is now open source, AlternativeTo | https://alternativeto.net/news/2026/12/origami-studio-is-now-open-source/
- Meta Unfolds Origami Studio as Open Source, Including the Full macOS Editor and iOS Viewer, LockerGnome | https://lockergnome.com/meta-open-sources-origami-studio-macos-ios-viewer/
- facebookincubator/origami-oss, GitHub | https://github.com/facebookincubator/origami-oss
---

This year, getting to a clickable flow stopped being the hard part. You can describe a checkout, an onboarding sequence, or a settings screen, and a tool will hand you something you can tap through before lunch. That's genuinely useful. But a flow you can click through and a product that feels right in someone's hand are two very different things.

That's why one quieter piece of news from the last couple of weeks caught my attention. Meta has open-sourced Origami Studio, the prototyping tool it says has shaped products at Meta and across the industry for over a decade. It's out under the Apache 2.0 license, and the repository includes the macOS editor, its Core Animation renderer, a cross-platform C++ engine, and the iOS Origami Viewer app.

Alongside the release, Origami introduced Canvas, a new way to lay out prototypes visually with freeform drawing, text editing, and components whose layouts respond automatically as you change them. You build the look on the Canvas and wire up the behavior in the Patch Editor.

![A dark charcoal side-by-side diagram in Revv Studio's house style: left column labeled "The flow" (screens, taps, happy path, next button); right column labeled "The feel" (gesture, timing, haptics, interruption). A thin line beneath both reads "Users notice the right column first."](/blog/feel-vs-flow.jpg "A clickable flow proves the steps connect. A feel prototype proves the product is pleasant to use.")

What I like about Origami has never been the screens. It's that it treats interaction as the material. As LockerGnome described it, you wire up gestures, logic, and animation in a visual patch editor, and the engine evaluates that graph every frame. Instead of clicking through static mockups and pretending a transition feels smooth, you test the live interaction on your Mac or mirror it straight to an iPhone or iPad.

The hardware access is the part I'd point most teams toward. Origami's patches can reach the photo library, live audio metering, the haptic engine, GPS, and the accelerometer and gyroscope. Those are exactly the details that tend to get decided late, by whoever happens to be building the screen, because nobody could easily try them earlier.

> AI can get you to the flow fast. The feel still has to be designed on purpose, on a real device, by someone paying attention.

That's the real opportunity in the gap AI tools have opened up. If the flow comes cheap, the time we used to spend wiring up screens can go into the questions that decide whether a product feels considered. How fast should this sheet settle? Does that swipe need a little resistance? Should a successful save buzz, or stay quiet? What happens if someone gets a call halfway through the gesture?

![A dark charcoal process card in Revv Studio's house style titled "Where the time goes now": a short bar labeled "Generate the flow" followed by a longer bar labeled "Tune the feel on device," with small icons for a phone, a haptic wave, and a stopwatch](/blog/feel-where-the-time-goes.jpg "When generating the flow takes minutes, spend the saved time tuning how it behaves in the hand.")

There are a few honest caveats. Building Origami from source currently means an Apple silicon Mac with Xcode, and the open-source release is a macOS editor with an iOS viewer. It isn't a replacement for your design file or your production code. It's a place to answer interaction questions before they get answered by accident.

The open-source part matters too, even if most designers never read a line of it. A mature, frame-accurate prototyping engine is now something teams can inspect and build on rather than a black box. For design engineering teams thinking about their own internal tools, that's a rare reference point.

Here's how I'd fold this into everyday product work:

**Pick the moments that deserve a feel prototype.** Not every screen needs one. The gestures, transitions, and confirmations people repeat every day do.

**Test on the device, not the monitor.** Timing and touch feel different in the hand. Mirror the prototype to a phone and hold it the way a customer would.

**Decide haptics and motion on purpose.** Treat a buzz, a bounce, or a settle as a design decision with a reason behind it, not a default someone left on.

**Prototype the interruption.** Try the gesture half-finished, the network slow, and the user distracted. That's where the feel usually breaks.

**Record it and share it.** Origami can capture and export video of a prototype and share it nearby through Origami Live. A short clip settles a timing debate faster than a paragraph in a ticket.

![A clean dark charcoal checklist card in Revv Studio's house style with five short lines: Pick the moments that matter / Test in the hand / Decide haptics and motion on purpose / Prototype the interruption / Record it and share it](/blog/feel-checklist.jpg "Five ways to make sure the feel gets designed instead of decided by accident.")

AI is going to keep making the flow cheaper. I think that's good news for designers, as long as we spend the time it gives back on the part people actually notice. Nobody remembers that a checkout had four steps. They remember whether it felt quick, calm, and sure of itself in their hand.
