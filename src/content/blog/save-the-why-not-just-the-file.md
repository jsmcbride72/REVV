---
title: Save the why, not just the file
date: 2026-12-15
slug: save-the-why-not-just-the-file
excerpt: Anthropic closed the standalone Claude Design site on Monday. Projects could move or be downloaded, but the chats and comments behind them couldn't. In AI-assisted design, the conversation is where the reasoning lives, so it shouldn't be the only place it's kept.
tags: AI workflows, Design ops, Design tools, Product design
cover: /blog/save-the-why-not-just-the-file.jpg
sources:
- Claude Design is now built into Claude, Claude Changelog | https://claude.com/changelog/claude-design-built-into-claude
- Claude Design has moved into Claude, Claude Changelog | https://claude.com/changelog/claude-design-has-moved-into-claude
- Move from standalone Claude Design to Claude, Claude Help Center | https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude
- Discover connectors in the Community, Figma Release Notes | https://www.figma.com/release-notes/
---

Every design team has had this meeting. Someone new joins, looks at a screen that's been live for a year, and asks why it works that way. Everyone in the room is pretty sure there was a good reason. Nobody can find it.

For most of my career, the answer was buried somewhere you could at least dig for. An old deck, a long email thread, a comment pinned to a frame in whatever tool we used back then. It was messy, but it was there.

AI-assisted design moves a lot of that reasoning into a new place: the chat. And this week was a good reminder that the chat isn't always yours to keep.

On Monday, December 14, Anthropic closed the standalone Claude Design site at claude.ai/design. Design now works inside Claude itself, so you can start a design in any conversation, in Claude Code or from the Artifacts page. That's a sensible product move, and Anthropic handled it in the open. It announced the change on December 1, gave people two weeks, and offered two ways to keep their work: move a project into Claude, or download it as a ZIP of its files.

But one line in both notices stood out to me. Chats and comments weren't included either way. Anthropic's December 14 note puts it plainly: chats and comments from claude.ai/design "don't move over and can no longer be read." The help center adds that a move can't be undone.

![A finished design file carried safely across a gap, while the chat thread that produced it stays behind and fades out](/blog/why-file-moves-chat-stays.jpg "The file made it across. The conversation that shaped it didn't.")

I'm not writing this to pick on one company. Tools change, merge and shut down. Over 25 years I've moved teams through more design tools than I can count, and every migration loses something. What's new is how much is in the part that gets lost.

Think about what actually happens in a design chat with an agent. You explain who the product is for. You paste in the client's feedback. You say "no, not that, the last version felt too corporate." You rule out a layout because of an accessibility issue or a technical constraint someone mentioned in standup. The agent tries three directions and you pick one. The file at the end shows the direction you picked. The chat is the only record of the two you didn't, and why.

> The file shows what you decided. The chat is often the only record of why.

That's the part a design team needs most a year later. Not the pixels, which you can see on the live product, but the constraints, the tradeoffs and the options you already tested and dropped. Without that, the next person, or the next agent, will try them again.

And comments are the same story. Review feedback that lived in a tool's comment layer goes wherever that layer goes.

The good news is that the tools are starting to push the other way. On the same day, Figma made its featured connectors browsable in the Figma Community. Its release note describes pulling in customer research, product data, team discussions, project tickets and PRs, and sending updates back to your tools directly from Figma. That last part is the important bit. The decision can leave the design tool and land somewhere your team already keeps its records.

![A design session in the middle, with short decision notes flowing out to a ticket, a pull request and a team decisions page](/blog/why-decisions-flow-out.jpg "Let the decision leave the tool and land where your team keeps its records.")

Here's how I'd set this up with a product team this week.

**End every working session with a decision note.** Before you close the chat, ask the agent to write a short summary: what you decided, what you ruled out and why, and any constraint that shaped the result. Read it, fix it, then put it somewhere permanent. Two minutes, and the reasoning outlives the session.

**Keep the record where your team already looks.** The ticket, the pull request description, a decisions page that sits next to the design file. Chat history is a feature of a tool. It isn't your archive.

**Write down the options you rejected.** This is the part that disappears first and costs the most. "We tried a bottom sheet and it hid the total on small screens" saves somebody a week.

**Promote repeat decisions into the system.** If the same rule keeps coming up in chats, like how you handle empty states or which tone you use for errors, it doesn't belong in a chat. Put it in your design system docs, where people and agents can both find it.

![A simple checklist on a dark card: decided, ruled out, why, where it's recorded](/blog/why-decision-note.jpg "Two minutes at the end of a session: what you decided, what you ruled out, and why.")

Then run a quick drill. Pick one tool your team designs in every day and ask: if it gave us two weeks' notice tomorrow, what would we walk away with? If the answer is "the files, but not the thinking," that's the gap to close. You'll probably find the files were never the hard part.

None of this is anti-AI. Designing in conversation with an agent is a real step forward, partly because it pulls reasoning out of people's heads and into words. That's exactly why it's worth saving. The chat finally captures the why. Don't leave it in the chat.
