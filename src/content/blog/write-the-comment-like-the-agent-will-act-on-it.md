---
title: Write the comment like the agent will act on it
date: 2026-12-14
slug: write-the-comment-like-the-agent-will-act-on-it
excerpt: Webflow's agent now edits pages from a Slack thread, and Framer comments come with an "Apply with agent" button. Design feedback used to be a note to a teammate. Now it can also be the change itself, so how you write it matters more than it used to.
tags: AI-assisted UX, Design critique, Design ops, Agents
cover: /blog/write-the-comment-like-the-agent-will-act-on-it.jpg
sources:
- Webflow for Slack is now generally available, Webflow Updates | https://webflow.com/updates/webflow-for-slack
- Manage Webflow sites from Slack, Webflow Help Center | https://help.webflow.com/hc/en-us/articles/52485430132115-Manage-Webflow-sites-from-Slack
- Agent-Friendly Comments, Framer Updates | https://www.framer.com/updates
- Agents move into your team's shared spaces, SaaSFrame | https://www.saasframe.io/newsletter/issue-2
---

Every designer has gotten the comment. "Can we make this pop?" "The hero feels loose." "Not sure about the spacing here." For years that kind of note worked well enough, because a person picked it up. They knew the project, they could ask a follow-up, and they could usually tell what the reviewer meant even when the reviewer couldn't say it.

That person isn't always the one picking it up anymore.

On December 2, Webflow made Webflow for Slack generally available. You tag the Webflow agent in a channel or thread, and it reads the discussion first so it has context, then changes an existing page from a plain description. It can update styles, add sections and insert components without anyone opening the canvas, and it reports back in the same thread so the team can see what changed. Webflow's pitch is simple: decisions already get made in Slack, so act on them where they were made.

The same day, Framer shipped what it calls agent-friendly comments. Every comment now has an "Apply with agent" button, and the Framer Agent makes the change directly. Comments can also reach Framer's automations, its Slack agent and outside MCP clients.

![A Slack-style review thread on the left and a web page on the right, with a single vague comment drawing a line straight into the layout](/blog/comment-thread-to-page.jpg "The feedback thread and the edit now live in the same place.")

Put those two releases next to each other and the pattern is clear. The review comment used to be a note to a teammate. Now it can also be a prompt. SaaSFrame put it well in its newsletter last week: a vague comment was always a problem for the teammate who picked it up, and now it's also a vague prompt.

> A review comment used to be a note to a teammate. Now it's also the instruction.

A person who reads "make the hero tighter" will ask what you mean, or look at the rest of the site and make a sensible call. An agent will also make a call. It just won't tell you it was guessing. It might cut the padding, shrink the heading, trim the copy, or do all three. Each of those could be a reasonable reading. Only one of them was what you wanted.

None of this is a knock on the tools. Reading the thread before acting is the right design. It means the agent sees the back and forth, not just the last line. But it also means the whole thread is now input. The joke someone made, the option the team rejected three messages up, the client's offhand "maybe we try purple" all sit in the same context as the decision you actually made.

Here's how I'd adjust a team's review habits this week.

**Say what's wrong, then say what done looks like.** "The hero feels loose" is a reaction. "Cut the space above the headline to match the pricing page, and keep the copy as is" is something a teammate or an agent can finish. You don't need to write a spec. One sentence about the outcome is usually enough.

**Point at your system, not at pixels.** If your team has named spacing, type and color tokens, use them in the comment. "Use the large heading style" maps to something real. "Make it about 20 percent bigger" invites a one-off value that's now headed to production.

**Mark the decision in the thread.** When a discussion lands, write a short line that says what was decided, then tag the agent on that line. Don't make it work out the answer from fifteen messages of debate.

![A short review comment broken into three parts: the problem, the outcome, and the design system token to use](/blog/comment-anatomy.jpg "A good comment names the problem, the outcome, and the part of the system to use.")

**Keep a stage between the comment and the live site.** Webflow's help center describes the agent making edits and staging them so the team can review before publishing, and it all runs inside existing permissions. Use that. Decide who can tag the agent on which sites, and treat "staged for review" as the default, not an extra step. A comment that changes a live page in one move is convenient right up until it isn't.

**Review the change, not just the reply.** The agent will post a tidy summary of what it did. Read the summary, then look at the page anyway. A clean bullet list is not the same thing as the right result.

![A page change waiting in a staged review state, with a person checking it against the original comment before it goes live](/blog/comment-staged-review.jpg "Let the agent make the edit. Keep a person between the edit and the live site.")

This is a good thing for design teams, honestly. Fuzzy feedback has always cost time. A designer would read a vague note, guess, show the guess, get another vague note, and go around again. Agents just make that cost show up faster. The teams that learn to write clear, outcome-based comments will get more out of these tools, and their human reviews will get better too.

So try this in your next design review: before you post a comment, read it as if it will be applied exactly as written. If you wouldn't want that version to ship, rewrite it before anyone, or anything, acts on it.
