---
title: Publish your team's judgment, not just its components
date: 2026-12-02
slug: publish-your-teams-judgment
excerpt: Figma now lets teams publish agent skills to a department's workspace, the same way they publish templates. Most design systems ship the parts. Far fewer ship the judgment about how to use them.
tags: Design systems, Agents, AI workflows, Design ops
cover: /blog/publish-your-teams-judgment.jpg
sources:
- Publish templates and skills to a workspace, Figma Release Notes | https://www.figma.com/release-notes/
- Create and manage custom skills in Figma, Figma Learn | https://help.figma.com/hc/en-us/articles/40283639496599-Create-and-manage-custom-skills-in-Figma
- llms.txt for Design Systems: Data, Template, and MCP Limits, Supernova | https://www.supernova.io/blog/llms-txt-design-system
---

Every design team has two libraries. One is the component library: buttons, inputs, tokens, the parts everyone can see in the assets panel. The other is never published. It's the way your best reviewer reads a screen, the checklist your content designer runs before anything ships, the three questions a senior designer always asks in crit. That second library lives in people's heads, and it leaves when they do.

On November 30, Figma shipped a three-sentence release note that matters more than its length suggests. Enterprise teams can now publish templates for FigJam, Slides and Make, and skills, to a workspace, alongside the existing team and organization options. In practice, a department can hand its own teams a shared set of agent instructions without pushing them to the whole company.

A skill, in Figma's own description, packages a repeatable workflow into reusable instructions for an agent. It's a Markdown file. You call it with a slash command, and Figma's examples are telling: `/follow-ds-guidelines` and `/design-crit`. Paired with connectors, one skill can pull a design system from Notion and PRDs from Drive and apply both to the work in front of you. Figma even suggests asking the agent to "take this conversation we just had and turn it into a skill."

![A component library panel on the left and a panel of named review skills on the right, both with the same publish button](/blog/two-libraries.jpg "Components have had a publish button for years. Now the review that checks them does too.")

That's the second library getting a publish button.

The timing lines up with some useful data. Supernova scored 31 public design systems on how ready they are for AI agents, in an audit run October 5 and 6. Tokens as data scored 59 out of 62 possible points. Component APIs scored 52. Guidance for the teams and agents consuming the system scored 20, and documentation agents can actually read scored 9. Twenty-five of the 31 systems had no llms.txt file at all.

> We've made the parts machine-readable. The judgment is still mostly folklore.

That gap is the real story. An agent can already find your button. What it usually can't find is when not to use it, how your team writes an error message, or what "on brand" means for a pricing page. Those were never in the component library. They were in crit.

Here's how I'd approach it with a team this quarter.

**Write down one review you already run by hand.** Pick the most repeated one, usually content, accessibility or design system adherence. If you have a doc or a pile of old prompts, Figma's guidance is to have the agent distill them into a skill. Then have the person who does that review best edit it until they'd sign it.

**Publish it at the scope where the rules are true.** Workspace publishing exists because a payments team and a marketing team don't share every standard. Put the skill where its rules apply, not everywhere. A rule that's right for one product and wrong for another erodes trust in all of them.

**Name and own it like a component.** Figma recommends specific names over generic ones like "design-critique," with your team or company in the name. Give each skill an owner, a changelog and a review date. A skill nobody maintains is a stale style guide with a slash command.

![A skill card showing a name, an owner, a scope badge reading "Payments workspace," and a version history](/blog/skill-as-component.jpg "Treat a published skill like a component: a clear name, an owner, a scope and a history.")

**Expect a reviewer, not a rubber stamp.** Figma is upfront that results with a skill should be consistent but won't be identical on every run, because the models underneath are non-deterministic. A skill raises the floor of a review. It doesn't replace the person who knows why the rule exists.

None of this is about making designers less necessary. It's the opposite. The most valuable thing a senior designer brings is judgment, and until now there was no good way to share it beyond the people in the room. A well-written skill doesn't replace the crit. It means the crit's best questions get asked even when nobody senior is in the room.

![A single crit checklist flowing out to three product teams' files, each showing the same review notes in the margin](/blog/judgment-at-scale.jpg "One reviewer's checklist, published once, shows up in every team's files.")

So here's the audit I'd run this week. List the three things your team corrects most often in review. If none of them is written somewhere an agent can read, you've found your first three skills.
