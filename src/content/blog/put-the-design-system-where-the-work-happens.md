---
title: Put the design system where the work happens
date: 2026-12-16
slug: put-the-design-system-where-the-work-happens
excerpt: Seattle just moved its citywide design system out of a standalone app and into Seattle.gov itself, written for the 600 content editors who actually use it. It's a good reminder that a design system's biggest audience usually isn't the design team.
tags: Design systems, Content design, Design ops, Accessibility
cover: /blog/put-the-design-system-where-the-work-happens.jpg
sources:
- Seattle IT launches new Digital Design Resources, Seattle IT Tech Talk | https://techtalk.seattle.gov/2026/12/15/seattle-it-launches-new-digital-design-resources/
- December updates to the Figma agent, Figma Release Notes | https://www.figma.com/release-notes/
- 9 updates that change how you work with the Figma agent, Figma Blog | https://www.figma.com/blog/9-figma-agent-updates/
---

Ask a design team who uses their design system and you'll usually hear "designers and engineers." Ask the analytics and you'll often get a different answer. The people opening it most are the ones building pages, writing content and shipping small changes every day, and most of them don't have a design title.

The City of Seattle put a number on that this week. On December 15, Seattle IT's Digital Engagement team announced a rebuilt Digital Design Resources section on Seattle.gov. Their post lays out the scale: 600 content editors, 6,000 web pages, 14,000 email bulletins, 25,000 blog posts and 32,000 online documents. That's who the design system is really for.

What caught my eye wasn't the new name or the new architecture, though both are good. It was where they put it.

Since 2020, Seattle's style guide and design system lived as a standalone application in UXPin. By 2026, the team's leadership saw that keeping those resources in a separate app had become its own problem, both for the people using it and for the team maintaining it. So they rebuilt it inside Seattle.gov itself. At the same time, the how-to guides editors relied on moved from downloadable PDFs to searchable intranet pages.

![A design system sitting in its own separate app off to the side, while a crowd of content editors works on pages in a different place](/blog/work-happens-separate-app.jpg "A design system in its own app is one more place people have to remember to go.")

I've seen this pattern on a lot of teams. The design system starts in the design tool, because that's where the designers are. Then it grows a documentation site. Then a few PDFs for the folks who can't get into either. Each piece makes sense on its own. Together, they mean the person who needs an answer at 4:45 on a Friday has to know which of three places to look, and whether it's current.

> If people have to go looking for your design system, most of them won't.

The Seattle team was honest about how they got there, too. They wrote that as the 2020 resources grew, they "had lost sight of the users of our digital properties." In 2024 they reorganized the content around people, pulling accessibility, content strategy and user experience basics up front instead of burying them under color and type. The new version is organized into Foundations, Design System and Citywide Personas, and the old "style guide" is now just one part of a bigger system of styles, patterns and page and component libraries.

That last part is the one I'd steal. For the editors working in the city's content management system, the page and component libraries now explain the strategy behind each page and component type, not just what it looks like. That's the difference between a design system that shows you the parts and one that tells you which part to use, and why.

![A component library page showing a component alongside a short note on when to use it and when not to](/blog/work-happens-guidance-not-just-parts.jpg "Show the part, then explain when to use it. That's the part editors actually need.")

There's a newer reason this matters. More of the people using your design system aren't people. On December 15, Figma shipped agent updates that include importing skills from other agents through its MCP server and memory that carries design preferences and decisions across chats in a file. Agents are getting better at following your rules, but only the rules they can actually reach. A guideline stuck in a PDF or a separate app is just as invisible to an agent as it is to a busy editor.

Here's where I'd start with a product team this week.

**Find out who really uses it.** Look at who opens the docs, who asks questions in the support channel and who files the tickets. If most of them aren't designers, write for them.

**Put it where they already work.** Link guidance from inside the CMS, the component library and the code, not just from a docs homepage. Every extra click is a chance for someone to guess instead.

**Retire the PDFs.** A downloaded file is out of date the day someone saves it. Pages can be searched, linked and fixed once.

**Explain when, not just what.** For every pattern, add a line on when to use it and when not to. That's the guidance people and agents both struggle to infer on their own.

**Lead with the foundations.** Accessibility and plain language belong at the front door, not three levels down.

![A simple dark card with five lines: who uses it, where they work, no PDFs, when to use, foundations first](/blog/work-happens-checklist.jpg "Start with who uses it, then meet them where they already work.")

Seattle's team calls the new resource a living document that will keep changing, and that's the right way to think about it. A design system isn't finished when it's published. It's working when the person who needs it finds the answer without having to ask where it lives.
