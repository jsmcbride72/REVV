---
title: Test it with live users, not just in a lab
date: 2026-11-29
slug: test-it-with-live-users-not-just-in-a-lab
excerpt: At the 2026 Senior PGA Championship, live spectators showed us what a quiet lab would miss. They wanted a fast, good-enough answer, and the first accurate one is how they decided to keep asking.
tags: User testing, Live events, Product design
cover: /blog/test-it-with-live-users-not-just-in-a-lab.jpg
sources:
- EventPulse at the Senior PGA Championship, The Concession | https://revvstudio.com/work/senior-pga-concession/
- EventPulse: one concierge platform for live events of very different shapes | https://revvstudio.com/work/eventpulse-platform/
---

In 2026 I led product strategy, design, UX, and management on EventPulse, a FuzeBox product, and put it in front of spectators at the Senior PGA Championship at The Concession. The question was straightforward: could an AI concierge answer real course questions faster than a map or a generic event app?

Championship golf is a hard wayfinding problem. Spectators move between 18 holes spread across hundreds of acres, and player groups keep changing position through the day. Paper maps, static signage, and basic event apps fall behind. The information is already stale by the time someone uses it, or it takes too much effort to find. A lab can tell you whether people understand a screen. It cannot fully recreate that condition.

So we did the testing on-site. About 50 people came into our setup area at the event, and we tested them before and after they toured the event with the app. They used the product in the real conditions, then came back. That is the part a lab cannot stand in for: the tour in the middle was the championship itself.

## People at a live event are in a hurry

The concierge had to know the championship, not just a venue map: player positions, tee times, facility locations, food options, and real-time course conditions. People asked in ordinary language — “Where is Bernhard Langer right now?” or “What’s the closest food stand to hole 7?” — and got an answer they could use while they were moving.

Users preferred a fast answer that covered about 80% of what they needed over a slower, more complete one. Speed beat completeness. The tradeoff is that you leave some detail out so the person can keep moving.

If you only test people in a room, a longer answer can look more helpful. On the course, the person is already walking. A good-enough answer that arrives quickly is more useful than a thorough one that arrives late. Average response time during the four-day event was 4.2 seconds. That number only means something when you picture the person who is waiting on it.

## The question they valued most was not an exact one

If you only test exact tasks — find this player, find this stand — you will optimize for exact answers. The most valued behavior at the championship was different. People wanted the concierge to handle implicit questions like “Where should I go next?”, using time, location, and preferences. That was the top-rated feature.

A scripted task in a lab rarely starts with uncertainty. After someone has already been out on the course, it often does. They are already in a time, a place, and a set of preferences, and they expect the product to use that context.

This is also why the attendee’s first move in EventPulse is a question, not a menu. The Senior PGA deployment showed why that pattern holds: people preferred a fast, contextual answer to digging through an app. EventPulse is built as one platform that can be reused across very different events, and it also went live at the SEAT 2026 conference and Atlanta’s 404 Day. The same idea travels: start with the question the person is already trying to ask.

## The first accurate answer is how trust starts

2,016 people used the product during the four-day event in 2026. The query satisfaction rate was 89%, from live user testing and feedback.

Users who got an accurate answer on the first try were 3x more likely to come back with more questions during the day. That kind of pattern is hard to see if people have only used the product in a room. Accuracy was not only a quality bar. It was how people decided whether to keep using the product.

> The first accurate answer is not a one-off success. It is the start of trust.

A test at the start of a session can tell you whether a task succeeds. It is harder to see whether someone will come back later in the day, from a different hole, with a different question, because the first answer was good enough to trust. That pattern shows up when the product has been used in the place it was built for, over the length of the event.

## What I take from it

If you are building a product people will use while they are already moving, do not stop at a lab. Set up where the product will actually be used, and test people before and after they use it in those conditions. Let that feedback set the bar.

For us, that bar was clear. Be fast enough that someone can keep walking. Handle the question they did not fully spell out. Get the first answer right, because that is what brings them back.

The Senior PGA deployment is told in more detail in the [case study](https://revvstudio.com/work/senior-pga-concession/). If you are shipping something into a live, messy setting this year, test it there — not only in a room that stays still.
