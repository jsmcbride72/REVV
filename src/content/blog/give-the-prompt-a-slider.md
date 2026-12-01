---
title: Give the prompt a slider
date: 2026-12-01
slug: give-the-prompt-a-slider
excerpt: Framer's agent now answers a visual request with real design controls instead of another paragraph. Language is how you start a change, and a slider is how you get it right.
tags: AI-assisted UX, Interaction design, Design tools, Agents
cover: /blog/give-the-prompt-a-slider.jpg
sources:
- Agents: Design Controls, Framer Updates | https://www.framer.com/updates/agents-design-controls
- Introducing Framer 3.0 with Agents, Branching, and a new Community, Framer Blog | https://www.framer.com/blog/framer-3/
- How to use Agents, Framer Help | https://www.framer.com/help/articles/how-to-use-agents/
---

Anyone who has tried to fine-tune a layout through a chat box knows the loop. "A little more space above the headline." Too much. "Less than that." Now the button moved. "Put the button back." Each round takes a sentence, a wait, and a guess about how the model reads "a little." Words are a fine way to start a change and a poor way to finish one.

On November 30, Framer shipped a small update that goes straight at that loop. When you ask the Framer Agent for a visual change, it now shows interactive design controls in the chat. Spacing, colors, fonts, shadows and transitions come up as the same controls people already know from the Properties panel. You can also ask the Agent for custom controls that adjust several layers across a page at once, so related elements stay consistent.

![A chat thread where the assistant's reply contains a spacing slider, a color swatch row, and a shadow control instead of text](/blog/slider-in-chat.jpg "The reply to a visual request is a control you can drag, not another paragraph to reread.")

It sounds like a minor feature, but it says something bigger about how AI fits into design work. When Framer launched Agents in June with Framer 3.0, it made the point directly: most AI tools rely on chat, ask and receive and prompt again, and that works for exploration, but professional work needs more control. This update is that idea made small and concrete. The agent still does the interpreting. The person gets something to hold.

There is an old lesson in here that the industry is learning again. Direct manipulation won out over command lines for visual work for a simple reason: when you can see the result change as you move your hand, you stop describing and start judging. Prompting brought back the command line, in friendlier language. That's powerful when you don't know what you want yet. It's slow when you know exactly what you want and only need to find the value.

> Language is for intent. Controls are for precision.

The pattern we'd take from this applies well beyond website builders, to any product folding an assistant into an existing tool.

**Answer a fuzzy request with a precise instrument.** When someone asks for "more breathing room" or "a warmer color," the model's best first move is a sensible guess. The second is a control set to that guess, so the person can nudge it. Two seconds of dragging beats three rounds of rephrasing.

**Reuse the controls people already trust.** Framer didn't invent a new widget for chat. It brought over the Properties panel controls its users already know. An assistant that returns your product's own controls feels like part of the product. One that returns a novel interface each time becomes another thing to learn.

**Let one control speak for many layers.** The custom controls Framer describes, one control adjusting several layers at once, are the most interesting part. That's a design system decision made on the spot: these elements belong together, so they move together. Good assistants will expose those relationships instead of editing each element on its own and hoping they line up.

![A single "card padding" slider connected by thin lines to six cards on a page, all resizing together](/blog/slider-many-layers.jpg "A custom control that ties related layers together keeps a page consistent while it changes.")

**Keep scope visible.** Framer's own guidance for its Agent is to select a section first so changes stay focused there and don't spill across the page. Controls make that boundary even clearer. You can see exactly what a slider touches before you move it.

None of this makes chat worse. It makes chat the right tool for the right part of the job. A sentence is still the fastest way to say "make the pricing section feel calmer." A control is the fastest way to decide what calmer means, in pixels and hex values, with your own eyes as the judge.

![A three-step strip: a typed request, the assistant's first-pass change, and a hand adjusting a slider to the final value](/blog/slider-intent-to-precision.jpg "Ask in words, refine by hand: each step uses the input it's best at.")

If your team is designing an assistant into a product this quarter, try a quick audit. List the requests people make most often in your chat logs and mark the ones that are really requests for a value: a size, a color, a duration, a threshold. Each of those is a place where the best reply isn't text. It's a control already set to a good starting point, with the person's hand on it.
