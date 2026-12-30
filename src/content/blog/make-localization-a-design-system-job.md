---
title: Make localization a design system job
date: 2026-12-30
slug: make-localization-a-design-system-job
excerpt: Meta's year-end look back at its open-source Astryx design system includes a small story with a big lesson. One developer building an Arabic- and Kurdish-language app ran into hardcoded English strings, and the fix became a capability of the whole system instead of cleanup for one product.
tags: Design systems, Localization, Accessibility, Design engineering
cover: /blog/make-localization-a-design-system-job.jpg
sources:
- Astryx: Building a Design System With the Community, Meta Engineering | https://engineering.fb.com/2026/12/28/open-source/astryx-building-a-design-system-with-the-community/
- meta/astryx, GitHub | https://github.com/meta/astryx
- Astryx in 6 Months, Astryx | https://astryx.atmeta.com/blog/astryx-in-6-months
- Structural markup and right-to-left text in HTML, W3C | https://www.w3.org/International/questions/qa-html-dir
- CSS logical properties and values, MDN | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values
---

Most teams find out their product isn't ready for another language the same way. Someone tries to ship it in one, and the cracks show up all at once: labels baked into components, buttons that can't fit a longer word, icons and layouts pointing the wrong way, dates that only make sense in one country. Then a product team spends a sprint patching its own screens, and the next team that goes international hits the same walls.

That's why one part of Meta's year-end post about Astryx, the open-source design system it released in June, stuck with me. Meta says the system grew out of eight years of internal lessons, and that it has since passed 36,000 GitHub stars and more than 12 million combined npm downloads of its core and CLI packages. Those numbers are impressive. The story I keep thinking about is smaller.

A developer building an Arabic- and Kurdish-language application filed a request. Hardcoded English strings in the components were blocking localization. Instead of fixing that one problem for that one app, the Astryx team used it to start a broader internationalization effort: message catalogs, locale-aware text, and checks of rendered right-to-left layouts. In Meta's words, it helped them "treat localization as a system capability rather than cleanup left to individual products."

![A dark charcoal split diagram in Revv Studio's house style: the left side, labeled "Product cleanup," shows three separate app screens each with its own patch marker; the right side, labeled "System capability," shows a single component layer feeding all three screens, with small "EN," "AR," and "KU" tags flowing out](/blog/localization-product-vs-system.jpg "Fix it in each product and you fix it forever, over and over. Fix it in the system and every product inherits it.")

That sentence is a good test for any design system. If a component ships with a word baked into it, every team that uses it inherits a translation problem. If a layout assumes text runs left to right, every right-to-left market becomes a redesign. The design system is the one place where fixing it once actually means fixing it once.

It also matters more now that agents are building interface. Meta notes that coding agents use the Astryx CLI to find components, inspect their APIs, and start from templates. Whatever a component assumes, an agent will repeat at speed. A hardcoded string in one button used to be one bug. Generated across fifty screens, it's fifty.

Here's how I'd make localization part of the system instead of a fire drill:

**Keep words out of components.** Labels, placeholders, and error messages should come in as content or from a message catalog, never be typed into the component itself.

**Design with logical directions.** Think in start and end, not left and right. CSS logical properties make that real in code, and the same habit in your design files keeps mirrored layouts from becoming a separate project.

![A dark charcoal component card in Revv Studio's house style shown twice, mirrored: the top version reads left to right with a back arrow on the left; the bottom version reads right to left with the arrow flipped to the right and the text aligned to the start edge, with thin labels reading "start" and "end" instead of "left" and "right"](/blog/localization-logical-directions.jpg "Design in start and end, and a right-to-left layout becomes a mirror instead of a rebuild.")

**Give text room to grow.** Test components with your longest likely translation, not just English, so buttons, tabs, and table headers don't break the first time they meet German or Finnish.

**Check the rendered result in right-to-left.** Meta specifically added checks of rendered RTL layouts. Looking at the real screen in Arabic or Hebrew catches what a spec won't, from icon direction to the order of a breadcrumb.

**Treat the first request as a signal, not a ticket.** When one team reports a localization gap, ask where else it lives. That one request is usually a preview of every team that comes next.

![A clean dark charcoal checklist card in Revv Studio's house style with five short lines: Keep words out of components / Design with logical directions / Give text room to grow / Check the rendered result in RTL / Treat the first request as a signal](/blog/localization-checklist.jpg "Five ways to make localization part of the system instead of a fire drill.")

There's a broader point here about who a design system is for. It's easy to build one around the language, screen size, and reading direction of the team that built it. The Astryx story is a reminder that the most useful feedback often comes from someone whose product looks nothing like yours. One developer's Arabic and Kurdish app made the system better for everyone using it. That's what a shared foundation is supposed to do.
