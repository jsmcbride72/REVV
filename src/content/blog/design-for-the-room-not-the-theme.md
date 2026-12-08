---
title: Design for the room, not the theme
date: 2026-12-08
slug: design-for-the-room-not-the-theme
excerpt: OpenBridge, an open-source design system for ship bridges, ships four brightness modes instead of light and dark. It's a useful reminder that a theme is a preference, but light is an environment, and the environment is a design input.
tags: Design systems, Accessibility, Product design, Interface design
cover: /blog/design-for-the-room-not-the-theme.jpg
sources:
- OpenBridge: A modern standard for industrial user interfaces | https://www.openbridge.no/
- openbridge-webcomponents, Ocean Industries Concept Lab on GitHub | https://github.com/Ocean-Industries-Concept-Lab/openbridge-webcomponents
- OpenBridge, a modern standard for industrial UIs, Hacker News | https://news.ycombinator.com/item?id=50778049
- OpenBridge Design System Has 4 Light Modes. Steal That Idea, Ayoub Kada | https://www.ayoubka.com/post/openbridge-design-system-brightness-modes
---

Most products ship with two themes, and we talk about them as if they were a matter of taste. Light or dark. Pick the one you like, and the system remembers.

That framing works fine until the screen leaves the office.

Last Saturday, a design system most product people had never heard of hit the front page of Hacker News. OpenBridge is an open-source system for the screens on ship bridges and in industrial control rooms, run out of the Ocean Industries Concept Lab at the Oslo School of Architecture and Design. It's been in development since 2017 through research projects funded by the Research Council of Norway and the EU. Its coded components just reached version 2.0, adding close to 60 components, from depth instruments to hydraulic automation symbols, along with about 100 fixes.

The part designers kept quoting wasn't the component count. It was the light. The OpenBridge demo doesn't offer light and dark. It offers four palettes, day, dusk, night and bright, plus a screen brightness control built right into the interface.

![A single navigation instrument shown four times, in day, dusk, night and bright palettes](/blog/room-four-palettes.jpg "Same instrument, four rooms. The palette follows the light, not the user's taste.")

The reason is simple once you picture the room. A bridge at noon and a bridge at three in the morning are different workplaces. At night the crew needs to see out the window, so a screen that glows too bright isn't a style problem. It's a safety problem. In full sun, the opposite is true. OpenBridge's own site makes the case plainly: consistent, user-centered interfaces reduce human error.

> A theme is a preference. Light is an environment.

That's the idea worth stealing, and it travels well beyond ships. A delivery driver checking a route in direct sun. A nurse on a night shift. Someone checking their bank balance in bed with the lights off. A dashboard bolted to a warehouse wall. None of those people are expressing a preference when they squint at a screen. They're working in a room we never designed for.

The Hacker News thread is worth reading in full, because the pushback was specific. One commenter who knows marine hardware called the interface "dark grey on light grey," and argued that real instruments have to be readable "from bright sunlight to storms at night." Another compared it to aircraft cockpit standards, which have favored high contrast and heavy lines for decades: readable first, pretty second. Others pointed back to the four brightness modes as the answer to exactly that complaint.

Both sides have a point, and that's the lesson. You can't settle a contrast argument from a desk. You settle it on the actual screen, in the actual light, with the person who has to read it.

![A designer holding a tablet outdoors in harsh sunlight next to the same screen in a dark room](/blog/room-test-in-the-light.jpg "Contrast that passes on your monitor can fail in the room the product actually lives in.")

Here's how I'd bring this into a product team this week.

**Name the rooms, not the themes.** Before anyone opens a color picker, list the real places people use the product and how much light is in each one. You'll usually find two or three conditions that light and dark don't cover.

**Make light a token decision.** If your system already maps color to meaning, adding an environment is a mode, not a redesign. A night palette is the same semantic tokens resolved for a dark room, not a pile of one-off overrides.

**Test contrast where it will fail.** Take the build outside at noon. Read it in a dark room after ten minutes away from a screen. A contrast checker tells you whether you passed a ratio, not whether someone can read the number they need.

**Keep the system honest after launch.** OpenBridge now tests keyboard navigation and accessibility on every change, next to visual snapshots, so what works keeps working. Every mode you add is another surface that can quietly break, so it needs the same checks.

![One set of semantic color tokens branching into day, dusk, night and bright values](/blog/room-tokens-per-environment.jpg "One set of meanings, resolved for each room. That's the whole trick.")

You'll probably never design a ship console. I won't either. But almost every product we build is used somewhere other than the well-lit room where we designed it, and we rarely ask what that room looks like.

So here's the question I'd bring to your next design review: where is the darkest, brightest or most tired place someone will use this screen? If nobody on the team has been there, that's where to start.
