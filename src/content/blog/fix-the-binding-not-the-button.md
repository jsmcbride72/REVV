---
title: Fix the binding, not the button
date: 2026-12-07
slug: fix-the-binding-not-the-button
excerpt: Figma's new guide to design system drift makes a simple point. Generated code can look right and still be wrong. Agents don't create messy libraries. They copy the mess faster, so the fix belongs at the source.
tags: Design systems, Design engineering, Agents, Design tokens
cover: /blog/fix-the-binding-not-the-button.jpg
sources:
- How to prevent drift in your design system, Figma Blog | https://www.figma.com/blog/how-to-prevent-drift-in-your-design-system/
- Teaching agents your design system, Sam Rose | https://samrose.me/blog/ds-harness/
---

Every design system I've inherited had a button that looked fine and wasn't. Somewhere in the variants, a fill had come loose from its token and turned into a hex value. Nobody noticed, because nobody had to. The people using the system knew what the color was supposed to mean, and they fixed it in their heads on the way to production.

Agents don't do that quiet repair work.

On December 3, Figma published a piece by TJ Pitre, a product manager there, called "How to prevent drift in your design system." It's one of the most practical things I've read on design-to-code this year, and its core example is almost embarrassingly small. Two instances of the same button look identical. One has its background bound to `var(--color-bg-brand)`. The other has lost the binding and carries `#0DFFCF`. Hand that set to an agent through Figma's MCP server and it can carry the hardcoded value straight into a React component.

![Two identical teal buttons side by side, one labeled with a token name and one with a raw hex value](/blog/binding-two-buttons.jpg "Same button, same color. Only one of them still knows what the color is for.")

The problem isn't the hex value. It's what the hex value forgot. Pitre points out that a primary action and a selected navigation item can share a color today and change independently later. Matching the color tells the agent nothing about which role was intended. Only the binding does.

> The mess was always there. The agent just moves it faster.

Pitre is clear this isn't a warning against the workflow. Missing bindings have probably been in your library for years. What's new is speed. A person copies a broken button once and someone catches it in review. An agent can copy it into every banner and dialog it builds this afternoon, and once those copies exist, fixing the original doesn't fix them.

He frames the agent as a new engineer who never asks questions. In their first week, a new hire asks when to use the warning state, or why a dialog only gets one primary button, and somebody answers from memory. An agent only knows what's written down. Pitre organizes what it needs in five layers: tokens and what they mean, components and their states, composition rules, product policy, and engineering conventions. Most teams have the first two in decent shape. The last three mostly live in old review comments and people's heads.

Sam Rose, writing about teaching agents a design system, comes at the same problem from the code side and lands in the same place. His example repo generates its agent-facing docs straight from component source, because hand-written docs drift the moment a prop is renamed. It even lists the components that don't exist, like `Box`, `Grid` and `Flex`, so the agent stops reaching for what other systems taught it to expect. One source of truth, and everything else generated from it.

Here's how I'd start with a team this week.

**Pick one component, and pick the one agents touch most.** Usually that's the button. Check its token bindings across every variant and state, including the states you never open, and confirm nested buttons are still real instances.

**Fix drift where it started.** When generated code shows a raw color, trace it back. If the binding is broken in Figma, fix it in Figma. Patching the output means the same mistake comes back on the next run.

**Read the imports, not just the screen.** A generated button can look exactly like the shared component and still be a brand-new implementation. Even a correct import can have its colors overridden with raw values.

![A generated banner on the left and its code on the right, with the Button import and a token reference highlighted](/blog/binding-read-the-imports.jpg "Before trusting what's on screen, check what the code actually imports.")

**Turn repeat corrections into checks.** If you keep fixing the same thing, the rule is either undocumented, not reaching the agent, or being ignored. Pitre's list of what a machine can catch is short and real: types that reject unsupported props, lint rules that flag raw colors, tests that enforce one primary action per dialog. What a test can't tell you is whether interrupting someone with that dialog was the right call. That still takes a person who understands the product.

**Run the broken-binding test.** This is Pitre's best suggestion. Copy a component set, break one binding on purpose, and generate. Then restore it and generate again with the same prompt. Compare the token references and imports. You'll learn quickly whether your agent catches the mistake or carries it.

![A single source component with a repaired token binding flowing cleanly into several generated components](/blog/binding-fix-the-source.jpg "Fix it once at the source and every component generated after it inherits the fix.")

None of this is glamorous. It's the cleanup work most teams have meant to get to for years. The difference now is that the payoff is immediate. A clean binding used to save an engineer a question. Now it saves every component the agent writes after it.

So here's the question I'd bring to your next design system sync: if an agent built a screen from your library today, which hardcoded value would it copy first? If nobody knows, that's where to start.
