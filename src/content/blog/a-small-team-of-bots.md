---
title: A small team of bots beats one overloaded chat
date: 2026-12-03
slug: a-small-team-of-bots
excerpt: How Revv Studio runs day-to-day studio work with a roster of focused Grok Bots, the tools they connect to, and the approval gates that keep a person in the director's seat.
tags: Agents, Workflow, Studio practice
cover: /blog/cover-a-small-team-of-bots.jpg
sources:
- Deploy Previews, Netlify Docs | https://docs.netlify.com/site-deploys/deploy-previews/
- About pull requests, GitHub Docs | https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests
---

Most people meet AI at work as one chat window that is supposed to know everything. You paste in a brief, then a spreadsheet, then a screenshot, and by the afternoon the thread is carrying six jobs at once. It forgets which one you meant. The answers get vaguer the longer it runs.

At Revv Studio I stopped asking one assistant to be the whole studio. I run a small roster of Grok Bots instead, and each one has a single job. That one change made the agentic setup feel less like a novelty and more like a team.

The roster looks like a studio org chart. One bot, called Revv Studio, looks after this website: the code on GitHub, the deploys on Netlify, the weekday drafts for this blog and LinkedIn, and a traffic summary from Google Analytics every Monday morning. Then there is a client-delivery squad. A Projects Manager runs work out of Notion, with one row per project and tasks the specialist bots can claim. A Product Manager turns client goals into a plan someone can actually execute. A UX Researcher handles user and market research. A UX Designer works on interaction and flow, a UI Designer takes that to high-fidelity mockups, and a UX Developer builds accessible front ends. A Stills & Clips Desk handles thumbnails, stills, and cleaned-up screenshots.

![A row of quiet, labeled cards, each a separate role](/blog/team-of-bots-roster.jpg "One job per bot, the way a studio staffs a project.")

Focus is what makes this work. A bot with one domain keeps durable context for that domain. The researcher remembers what we already learned about a client's users. The site bot knows the blog's conventions and what we posted last week. When work crosses a boundary, it gets handed off, the same way a researcher hands findings to a designer. Nobody has to hold the whole project in a single prompt.

The second piece is that the bots work in the tools the studio already lives in. They connect to Figma, Notion, Miro, GitHub, Google Drive, Google Analytics, Google Search Console, Gmail, and Google Calendar, plus a browser session for publishing to LinkedIn. Dropbox is connected read-only, on purpose. That boundary is a design decision, not a technical limit. Some places an assistant can look but not touch.

![Familiar tool icons arranged around a single workspace](/blog/team-of-bots-tools.jpg "The bots come to the tools, not the other way around.")

The third piece is time. Recurring work runs on routines while I am doing something else. Blog drafts show up on weekday mornings. The analytics summary is waiting on Monday. Bigger tasks run in the background and report back when they are done, instead of making me sit and watch a cursor.

None of that is worth much without the gate at the end.

> Nothing ships until I say so.

Code and content changes go up as real pull requests, so they can be reviewed, discussed, and checked before anything is merged. Netlify builds a deploy preview for each one, so I review the actual page, not a description of it. Nothing merges to production, and nothing goes out on LinkedIn, until I approve that specific change. A blog post like this one is a draft until I read it and say yes.

![A preview panel with a single, clearly marked approve control](/blog/team-of-bots-approval.jpg "Real pull requests, real previews, one human approval.")

For a design leader, that is the part that clicks. The studio's operations cover a lot of ground: research, design, front-end, content, analytics, distribution. Each step used to mean another tool, another tab, and another context switch. Now each step has an owner that stays in its lane, and the handoffs between them are calm and repeatable. I spend less time moving information around and more time on the decisions only I should make.

If you want to try this in your own practice, start small. Pick one recurring job you already do by hand, give it to a bot with a narrow brief and the two or three tools it needs, and decide up front where it has to stop and ask. Add the next role when the first one has earned it. The goal is not more automation. It is a team you can direct.
