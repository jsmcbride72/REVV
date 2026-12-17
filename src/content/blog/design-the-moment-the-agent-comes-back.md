---
title: Design the moment the agent comes back
date: 2026-12-17
slug: design-the-moment-the-agent-comes-back
excerpt: We've spent three years polishing the prompt box. As agents start taking whole jobs and coming back later, the screen that matters is the one where they hand the work back, and most products haven't designed it yet.
tags: AI-assisted UX, Agent design, Interaction design, Product design
cover: /blog/design-the-moment-the-agent-comes-back.jpg
sources:
- AI still doesn't have an interface: What comes after the chat box?, Sorted Pixels by Tom Nervegna | https://nervegna.substack.com/p/ai-still-doesnt-have-an-interface
- Figma's agent is now in Slack, Figma Release Notes | https://www.figma.com/release-notes/
---

Most of the AI product work I've reviewed this year starts in the same place: the input. The prompt box, the suggested prompts, the empty state that tries to explain what the thing can do. It's the screen everyone mocks up first, because it's the one you see first.

It's also becoming the least important screen in the product.

Tom Nervegna made that case well in an essay published December 11, built around a short interview clip with Anthropic CEO Dario Amodei. Asked whether it feels like we have no real AI interfaces at all, Amodei agreed there's "something not quite right" about typing into a box. Nervegna's comparison stuck with me: the chat box is our stitched leather calendar. It's a skeuomorph, a familiar costume we put on a new kind of software so people would know where to put their hands.

The costume carries an assumption that's stopped being true. Chat assumes you're there for every turn. Agents increasingly aren't working that way. You hand one a brief, it goes away for forty minutes, and it comes back with something finished. Nobody manages a colleague by watching them type.

![A blinking cursor in an empty chat box on one side, and a finished piece of work arriving back on the other, with a long gap of time between them](/blog/agent-comes-back-the-gap.jpg "The prompt takes seconds. The work happens while you're somewhere else.")

You can see the shift in what shipped this week. On December 16, Figma put its agent into Slack. You mention @Figma in a thread and it can apply the team's feedback to a linked design file, build an interactive prototype from an idea you discussed, or turn the conversation into a FigJam board with decisions and next steps. The part I noticed is how it reports back: it posts updates in the thread as it works and shares links so the team can review together. The conversation is where you ask. The file is where you check.

That's the screen worth designing now. Not the ask, the return.

Nervegna pulls out the hard part of Amodei's brief. When the agent gets it right, which is most of the time, checking should be nearly invisible. When something looks off, you need to get into the details of exactly what happened. Amodei calls that gap an impedance mismatch, and he says he doesn't see a product that handles it yet. Most products today give you one of two things: a final answer you have to take on faith, or a scrolling log of every step that nobody is going to read.

> The design problem isn't the summary or the log. It's the path between them.

I'd call that path the descent. Something feels wrong in the one-line summary, and you need to get from there to the exact step where the agent took a bad turn, without wading through four hundred lines to find it. Very few products design that moment on purpose. It's usually whatever the engineering logs happened to produce.

![Four stacked layers, from a one-line verdict at the top down through a summary, the marked-up work, and a full trace at the bottom](/blog/agent-comes-back-layers.jpg "A glance when it's right, a clear way down when it isn't.")

Here's how I'd approach it with a product team this week.

**Start the flow at the return.** Before you design the prompt, sketch what the agent hands back first. What's the one decision it needs from you? Work backward from there.

**Give the work layers.** A one-line verdict. A short summary of what changed. The work itself, with the changes marked. Then the full trace for the rare day you need it. Each layer should be one tap from the next, and approving something routine should never mean reading all four.

**Design the way down.** When a summary line looks wrong, it should link straight to the step that produced it. That single link does more for trust than any amount of reassuring copy.

**Spend attention like money.** Ten agents working overnight produce more than anyone can read. Decide what earns an interruption: actions that can't be undone, anything that touches money or other people, places where the agent wasn't sure. Everything else can wait in a queue.

**Let people correct the work on the work.** If the only way to fix an agent's output is to type another paragraph into a chat box, we've rebuilt the terminal. A comment on a line, a mark on a screenshot, an accepted or rejected suggestion. Those are faster, and they carry their own context.

**Borrow review patterns that already work.** Pull requests, tracked changes, a proof from an editor, a director's dailies. Each one is a mature interface for a senior person checking a lot of someone else's work quickly. We don't need many new metaphors. We need the good ones in new places.

![A simple dark card with six lines: start at the return, layers, the way down, spend attention, correct on the work, borrow review](/blog/agent-comes-back-checklist.jpg "Design the handoff back with the same care as the ask.")

Skeuomorphism faded once people understood touchscreens well enough that the leather wasn't needed. The chat box will probably fade the same way, as people get used to handing off real work. When it does, the products that win won't be the ones with the best prompt box. They'll be the ones that made checking the work feel easy when it's right, and made finding the problem easy when it isn't.
