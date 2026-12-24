---
title: Design components that look right with zero props
date: 2026-12-24
slug: design-components-that-look-right-with-zero-props
excerpt: OpenAI's new engineering write-up on ChatGPT's Intelligent UI reveals a quiet shift for design systems: when a model assembles an interface in a single streaming pass, strong defaults matter more than flexible overrides.
tags: Design systems, Generative UI, Product design, Design engineering
cover: /blog/design-components-that-look-right-with-zero-props.jpg
sources:
- How we built Intelligent UI in ChatGPT, OpenAI | https://openai.com/index/how-we-built-intelligent-ui/
- ChatGPT outgrew Markdown, and HTML was too slow. So OpenAI built a compiler for a more intelligent UI, The New Stack | https://thenewstack.io/chatgpt-intelligent-ui-compiler/
---

Most design systems are built with a forgiving assumption: a human designer or engineer will look at the screen before anyone else does. If a card ships with cramped padding or an awkward default border, someone will spot it in Figma or localhost, add three utility classes, and clean it up before the pull request lands.

When an AI model composes an interface live inside a product, that safety net disappears.

On December 18, OpenAI engineers Andrew Chen and Ethan Kay published a detailed look at how they built Intelligent UI, the response system that has been powering ChatGPT's interactive answers since October. The engineering stack is impressive—a server-side streaming compiler, a sandboxed client runtime, and platform-native mobile renderers—but the most useful lessons in the post are pure product design and design-systems craft.

Before Intelligent UI, OpenAI tried the same three options almost every AI product team reaches for. Markdown was fast and streamable, yet too flat for comparisons, diagrams, or interactive calculators. Prebuilt answer cards looked polished for predictable queries like a single-city forecast, but broke down the moment a question shifted slightly—ask to compare Sunday's weather in Seattle and Portland, and ChatGPT could only stack two separate city cards instead of putting them side by side. Inline HTML solved expressivity, but burned tokens on boilerplate scaffolding, kept controls frozen until JavaScript arrived at the end, and risked crashing mobile apps when several embedded web views sat open in one thread.

![A dark charcoal three-column comparison card in Revv Studio's house style: "Prebuilt cards" (fast, polished, breaks on side-by-side comparisons), "Raw HTML" (expressive, slow to stream, heavy on mobile), and "Primitives + strong defaults" (composable, token-efficient, native feel)](/blog/zero-props-three-formats.jpg "Prebuilt cards are too rigid and raw HTML is too heavy; composable primitives with strong defaults sit in the sweet spot.")

So OpenAI landed in the middle: an MDX-like format combining Markdown, JSX, and JavaScript, built on a custom library of low-level primitives such as `box` and `text`, with inline HTML kept only as an escape hatch for specialized work like 3D scenes or Web Audio.

What caught my eye as a designer was the rule they set for those primitives: every component had to look good with no properties set, both on its own and in combination with the other components in an answer.

Think about why that rule matters. When an engineer builds a screen, they can run it, notice the rhythm feels off, and tweak the margin. An everyday AI response starts streaming in seconds, and people see the layout while the model is still writing it. There is no second pass to nudge a gap by four pixels. As Chen and Kay put it, the more layout, styling, and behavior each component supplies by default, the fewer decisions the model has to get right on a single pass—and the fewer tokens it wastes styling a container instead of answering the user's question.

> When an interface is assembled in one pass, your defaults stop being a starting point and become the actual design.

The same principle shaped where OpenAI drew the line on component granularity. For something like a carousel, they built the scrolling mechanics into the component library so the model could spend its attention on what belongs inside each card. Too coarse, and you are back to rigid templates that cannot compare two cities side by side. Too fine, and the model spends half its budget reinventing scroll behavior and spacing.

![A dark charcoal anatomy diagram of a single streaming UI response: left side labeled "Design system owns" (spacing, typography, card rhythm, carousel mechanics, native mobile rendering); right side labeled "Model owns" (structure of the answer, comparison layout, interactive state for the user's question)](/blog/zero-props-division-of-labor.jpg "Good component granularity lets the design system handle polish while the model focuses on the user's specific question.")

There is an interaction-design lesson buried in their runtime, too. Because Intelligent UI compiles and renders partial JSX as tokens arrive—auto-closing tags on the server and letting the model emit a control's JavaScript right before the control appears—people can start using an answer before it finishes generating. If someone drags a slider while the rest of the explanation is still streaming, the client runtime preserves component identity and local state so the slider never snaps back to zero on the next chunk. That is a subtle detail, and it is the exact kind of polish that separates a flashy demo from an interface people trust.

Even if your team is not building a custom UI compiler for millions of chat threads, the design-system lesson applies right now to any product where coding agents or AI assistants assemble screens from your library.

If you are maintaining a design system that humans and agents both pull from, here is what I would tighten first:

**Audit every component with zero props.** Drop each primitive onto a blank canvas with no overrides and stack three of them together. If the spacing, type hierarchy, or contrast looks broken until someone adds five props, fix the default.

**Hide mechanics, expose composition.** Keep scrolling, keyboard focus, touch targets, and responsive behavior baked into the component so the model—or a busy engineer—never has to re-implement them to build a new layout.

**Stick to syntax models already know.** OpenAI leaned on Markdown, JSX, and JavaScript instead of inventing a bespoke layout language so training could focus on taste and judgment; the same holds when your components use clear, conventional prop names instead of clever internal shorthand.

**Design for the half-built state.** If your product streams AI-generated views or progressive results, make sure early interactive controls hold their state while the rest of the answer arrives.

**Keep an escape hatch, but style it.** Specialized visualizations will always outgrow your core primitives; when you allow custom HTML or embeds, pass your shared tokens and styles into them so the seam stays invisible.

![A clean dark charcoal checklist card in Revv Studio's house style with five short lines: Audit every component with zero props / Bake mechanics into the library / Use familiar, conventional prop names / Preserve user state while UI streams / Share tokens with every escape hatch](/blog/zero-props-checklist.jpg "Five design-system habits that make components hold up when assembled in a single pass.")

Generative UI is often talked about as the end of design systems. OpenAI's own write-up points in the opposite direction: the freer a model gets to compose an interface in the moment, the more the whole experience depends on the quiet craft baked into every default.
