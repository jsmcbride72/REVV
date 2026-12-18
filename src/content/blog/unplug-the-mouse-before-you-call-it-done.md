---
title: Unplug the mouse before you call it done
date: 2026-12-18
slug: unplug-the-mouse-before-you-call-it-done
excerpt: AI-generated prototypes look finished in seconds, which makes it dangerously easy to miss what breaks the moment someone leaves the mouse behind. A new empirical study and this week's Smashing Magazine breakdown show why accessibility debt is piling up fast, and how to catch it before it ships.
tags: Accessibility, AI-assisted UX, Design systems, Prototyping
cover: /blog/unplug-the-mouse-before-you-call-it-done.jpg
sources:
- The Accessibility Debt Of Vibe Coding, Smashing Magazine | https://www.smashingmagazine.com/2026/12/accessibility-debt-vibe-coding/
- Can Vibe Coding Produce Accessible Websites: An Empirical Study on LLM Coding Agents and Skills, arXiv | https://arxiv.org/abs/2611.29822
---

The fastest way to ship a broken interface right now is to judge an AI-generated prototype by how good it looks on your monitor.

You prompt a checkout flow or a dashboard, it renders in ten seconds with clean spacing and a convincing hover state, you click through the happy path with a mouse, and it feels ready. Underneath, the checkout button is a `<div>` with an `onclick` handler, the form fields use disappearing placeholder text instead of labels, and the modal traps keyboard focus the moment you open it. Visually, it passes. Functionally, it locks people out.

Two pieces of evidence make the scale of this hard to ignore. Yesterday, Eleanor Hecks broke down the problem in Smashing Magazine, tracing how "vibe coding" accelerates the exact habits that create accessibility debt. Models learn from public code repositories where accessibility was treated as an afterthought, so unless you ask for semantic markup and verify it, they happily hand you the same fragile patterns at ten times the speed.

![Two identical-looking Checkout buttons side by side: the left reveals a div with an onclick handler underneath, while the right reveals a native semantic button with an aria-hidden icon](/blog/mouse-unplugged-div-vs-button.jpg "Identical on screen. Completely different the moment someone uses a keyboard or screen reader.")

An empirical study published on arXiv late last month by researchers from UC Irvine and the University of Dhaka puts hard numbers on it. They generated 90 websites across three projects using three coding agents and four language models, then audited full interaction journeys across multiple accessibility checkers. Not one of the 90 baseline sites was fully accessible. The average site had 80.43 violated interface elements across 13 WCAG success criteria, led by color contrast, missing labels, broken semantic structure, and keyboard failures.

The part that caught my attention wasn't the baseline. It was what happened when the researchers tried to prompt their way out of it. They reran 24 matched configurations with dedicated accessibility Skills, including one focused specifically on contrast. Accessibility scores improved significantly, yet neither intervention eliminated violations, and functional correctness actually went down when the Skills were added. User testing with blind participants confirmed that the defects weren't theoretical—they broke real tasks.

> You can't prompt your way past a review step you skipped.

Teams also can't bolt a fix on after the fact. Hecks points to the Bloomsybox class-action lawsuit as a warning against "one line of code" AI accessibility widgets that promise to scan and repair broken markup automatically. And even legitimate automated checkers only catch a fraction of real issues—research cited in Smashing Magazine puts automated coverage at up to 40%, with some tools catching as little as 13%. A scanner can tell you an `alt` attribute is missing. It can't tell you whether the flow makes sense when you can't see the layout.

![A funnel showing AI-generated UI passing through three filters: automated linting and MCP checks at the top, a two-minute keyboard and zoom pass in the middle, and assistive-tech review at the bottom](/blog/mouse-unplugged-three-gates.jpg "Automated checks catch the floor. Human checks catch the experience.")

The good news is you don't need to slow prototyping back down to fix this. You just need to put accessibility in the same loop where the code gets generated and reviewed. Here's how I'd set that up with a product team this week.

**Point the agent at accessible primitives, not blank HTML.** When an agent builds from your design system's real buttons, modals, and form fields—or native HTML elements like `<button>`, `<label>`, `<nav>`, and `<main>`—it inherits focus management and keyboard behavior instead of inventing a `<div>` that fakes them.

**Wire automated checks into the editor, not a quarterly audit.** Deque Systems demonstrated this well by connecting an accessibility-testing MCP server directly to an AI coding assistant, letting the tool catch missing landmarks, broken heading hierarchies, and keyboard traps and remediate them before the code even leaves the branch.

**Treat accessibility Skills as a starting point, not a guarantee.** Adding rules to your system prompt or agent Skill helps, but as the UC Irvine study showed, extra instructions can occasionally break functional behavior while still leaving violations behind. Test both the feature and the markup after the agent finishes.

**Do a two-minute mouse-unplugged pass on every prototype.** Before you share a prototype for review, take your hand off the mouse. Tab through the whole flow. Open every menu and modal and hit Escape. Zoom to 200% and see what clips. You'll catch half the real-world failures in less time than it takes to write a Jira ticket.

**Keep a screen reader in the review loop.** Automated tools top out well below half of real barriers. Running a quick pass with VoiceOver or NVDA—and testing with people who actually rely on assistive tech on critical flows—catches the things no linter can see.

![A simple dark card with five lines: accessible primitives, checks in the editor, verify after Skills, two-minute keyboard pass, screen reader in the loop](/blog/mouse-unplugged-checklist.jpg "Speed is only an advantage if everyone can use what you shipped.")

AI made it effortless to produce interfaces that look finished. That raises the bar for what "finished" means. If a prototype only works for someone holding a mouse in good lighting, it isn't ready to ship—it's just a faster draft.
