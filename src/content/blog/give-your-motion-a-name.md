---
title: Give your motion a name before the agent wires it
date: 2026-12-11
slug: give-your-motion-a-name
excerpt: Figma's agent can now wire a prototype from a sentence and apply your team's motion variables. That's only useful if your team has decided what its motion is. Most haven't.
tags: Design systems, Prototyping, AI-assisted UX, Interaction design
cover: /blog/give-your-motion-a-name.jpg
sources:
- Prototype with more creative control, Figma Release Notes | https://www.figma.com/release-notes/
- Prototype with the Figma agent, Figma Learn | https://help.figma.com/hc/en-us/articles/24004778051479-Prototype-with-the-Figma-agent
- Figma Adds Agent-Built Prototypes and Motion Variables, UX News | https://ux-news.com/figma-agent-prototyping-motion-variables/
---

Most design systems have a color scale, a type scale and a spacing scale. Ask about motion and you usually get a shrug, a Slack thread from two years ago, or a developer who says "we use 300 milliseconds for most things."

That gap used to be survivable. Prototypes were wired by hand, one connection at a time, and the designer doing the wiring carried the motion rules in their head. If the timing drifted from screen to screen, a careful reviewer might catch it. Usually nobody did, because the prototype was going to be thrown away anyway.

That changed a little this week. On Thursday Figma shipped an update that lets its agent connect frames into a working prototype from a plain description. Select the screens, describe the journey, and the agent adds the connections. Figma's help article uses a ticket booking flow as the example: "Connect these frames into a ticket booking flow, from choosing an event to confirming a purchase." The same update lets outside agents like Codex and Cursor create, read and edit wired prototypes through Figma's MCP, then turn those interactions into code.

![A row of app screens being connected by an agent, with every arrow carrying a different timing value](/blog/motion-name-unnamed-arrows.jpg "An agent can wire twenty connections in seconds. Without named motion, that's twenty guesses.")

The part I'd pay the most attention to is quieter. Duration, easing and delay can now use motion variables, so a team can apply shared transition settings across a prototype instead of typing values into each connection. And one of the example prompts in Figma's documentation is simply: "Apply our team's motion variables to the transitions in this booking flow."

Read that prompt again. It assumes your team has motion variables. It assumes someone already decided what a standard transition feels like, what a quick one is, and what an entrance should do differently from an exit. The agent can apply your decisions. It can't make them for you.

> The agent can apply your motion decisions. It can't make them for you.

This is the same pattern we keep seeing with AI in design tools. Speed moves the bottleneck. When wiring a prototype took an afternoon, the bottleneck was labor. When it takes one sentence, the bottleneck is whether your system has answers for the agent to use. Teams with named tokens get consistent output for free. Teams without them get a fast way to make inconsistent work look finished.

There's also a handoff angle that's easy to miss. If an external agent can read a wired prototype and translate its interactions into code, then whatever values live in that prototype are headed for production. A one-off 280 millisecond ease that a designer typed in a hurry is no longer a prototype detail. It's a spec. A named variable like motion/standard gives the code something to map to. A raw number just gets copied.

![A small motion token panel with a handful of named timing and easing values, mirrored in a matching code file](/blog/motion-name-tokens-to-code.jpg "Name the motion once, and the prototype and the code can both point at it.")

Here's how I'd act on this with a product team this week.

**Write down the motion you already have.** Open your live product and note how long the common transitions actually take and how they ease. You probably already have a system. It just isn't written anywhere.

**Keep the set small.** A handful of durations and two or three easing curves covers most products. Name them by intent, like standard, quick and emphasized, not by number, so people can pick the right one without memorizing values.

**Put them where the agent and the code can both find them.** Motion variables in your design file, matching tokens in your codebase, same names in both. That's what makes "apply our team's motion" a real instruction instead of a hopeful one.

**Review the wiring, not just the screens.** Figma notes that the agent's connections stay visible in the Prototype tab. Use that. Preview the flow, check that it uses your variables, and treat a stray raw value the way you'd treat a hard-coded hex color.

![A designer previewing a phone prototype while the Prototype tab shows each connection tied to a named motion variable](/blog/motion-name-review-the-wiring.jpg "Let the agent do the wiring. Keep the review.")

Motion has always been the part of the system that felt optional, because it was hard to see in a static mockup and easy to fix later. Agents that build prototypes on their own make it a lot less optional. They will move things on screen whether you've decided how things should move or not.

So here's a question for your next design system review: if someone asked an agent to "use our standard transition," would it find an answer? If not, that's a short, cheap piece of work, and it's worth doing before the agent starts guessing.
