---
title: Don't host your live site inside a beta canvas
date: 2026-12-22
slug: dont-host-your-live-site-inside-a-beta-canvas
excerpt: Figma is shutting down the Figma Sites beta on February 1, 2027, giving live sites less than seven weeks to migrate to Figma Make or move elsewhere. The lesson for product and studio teams isn't about one vendor—it's about keeping production websites separate from experimental design canvases.
tags: Product design, Design engineering, Web design, Design tools
cover: /blog/dont-host-your-live-site-inside-a-beta-canvas.jpg
sources:
- Figma Sites beta coming to a close, Figma Help Center | https://help.figma.com/hc/en-us/articles/45691199003799-Figma-Sites-beta-coming-to-a-close
- Migrate Figma Sites files to Figma Make, Figma Help Center | https://help.figma.com/hc/en-us/articles/45703522523287-Migrate-Figma-Sites-files-to-Figma-Make
- Figma kills Sites Beta—pulled from tabs, matrix, FAQ and seat notice, PricingSaaS Pulse | https://pricingsaas.com/companies/figma/diffs/2026W52
---

Every few years, a design tool promises the same shortcut: build the layout on the canvas, click publish, and skip the engineering step altogether.

It's an easy pitch to fall for, especially when you just want a portfolio, a product launch page, or a small studio site live by Friday. And this week, teams got a sharp reminder of what that shortcut actually costs. Figma announced that the Figma Sites beta is ending on February 1, 2027, and over the past few days pulled Figma Sites from its pricing page, product tabs, and feature matrix. Any Sites project that hasn't been moved by February 1 goes offline, and its owner won't even be able to open or edit the file.

To Figma's credit, the explanation in its Help Center is unusually candid. "Running a site takes more than building it," the team wrote, pointing out that real websites need SEO, localization, version history, and ongoing content updates after launch. Rather than keep bolting publishing features onto a visual canvas, Figma is folding website building into Figma Make—where sites run on open-source code backed by Payload CMS, a database, and an admin panel, and can pull in design system components directly.

![A split dark comparison diagram: left side labeled "Day-one canvas" showing a single artboard with a Publish button and a countdown clock; right side labeled "Day-two website" showing version history, CMS content, redirects, SEO metadata, and portable code](/blog/beta-canvas-day-one-vs-day-two.jpg "Publishing day one is the easy part; running the site on day two is the whole job.")

That strategic pivot makes complete sense. What's messy is being a team caught in the middle of it.

Figma's free migration tool zips up a Sites file and hands it to Figma Make with a prompt to rebuild the site, usually in three to fifteen minutes. Because an AI model is doing the reconstruction, Figma explicitly warns that the output may not match the original and that you need to review every page before publishing or transferring your custom domain. On top of that, Figma's own documentation flags a known issue as of December 15 for large sites with heavy images or video. If you still want to work visually on the Figma Design canvas, you have to copy and paste your frames into a separate Design file before February 1—knowing that some interactions won't carry over. And while the initial migration and CMS edits are free, future design changes in Make consume AI credits, and hosting for Payload-backed Make sites is itself still in beta with pricing yet to be announced.

> A beta product is a great place to prototype an idea. It's a terrible place to park a live domain you can't afford to rebuild on six weeks' notice.

None of this is unique to Figma. Designers have lived through this cycle before—with Muse, with early visual site builders, with proprietary hosting tiers that changed pricing or shut down right when a client asked for a quick copy edit. The pattern is always the same: when your design tool, your CMS, and your production host are fused into one experimental product, you aren't just choosing a workflow. You're inheriting that product's roadmap risk.

![A clean dark three-column architecture diagram showing "Design canvas (explore & decide)" feeding via a thin arrow into "Version-controlled repo (code & content)" feeding into "Boring production host (DNS & deploys)", with a clear separation line between them](/blog/beta-canvas-clean-separation.jpg "When canvas, code, and hosting stay decoupled, any one tool can change without taking your site down.")

Notice what's actually encouraging underneath this shutdown: even Figma concluded that serious websites belong in real, extendable code with a real CMS—not trapped inside a proprietary visual canvas. Whether you stay inside Figma Make's Payload setup or host a static or framework site in your own Git repository, the durable move is the same. Keep your creative exploration fast and fluid, and keep your live website boring, inspectable, and portable.

If you or a client have a site running on Figma Sites—or you're deciding where to host your next launch page—here is how I'd handle it this week:

**Audit every live domain tied to a beta tool.** Check whether any portfolio, campaign page, or client microsite is still pointing at a beta host, and move the highest-stakes domains first while there's still breathing room before February 1.

**Back up the visual source before the deadline.** If you have Figma Sites files you care about, copy the key frames into a standard Figma Design file now so you keep an editable visual record even if a migration drops an interaction.

**Test the rebuilt site like a brand-new launch.** If you use the Move to Make tool, treat the AI-rebuilt output as a draft—check mobile breakpoints, forms, fonts, accessibility, and links on every page before you touch your custom domain transfer.

**Separate content ownership from design-tool billing.** Know where your copy, images, and code live, and check what happens to your costs and access when a beta ends or a seat changes.

**Default to portable infrastructure for anything meant to last.** Use canvases and AI builders to explore and prove the direction, then ship lasting sites to a version-controlled repository and a host you can swap in an afternoon.

![A dark charcoal checklist card with five short lines: Audit beta-hosted domains / Back up editable frames / QA AI migrations page by page / Own your content and code / Keep production boring and portable](/blog/beta-canvas-checklist.jpg "The best website stack is one that outlives any single design tool.")

Design tools will keep evolving fast—and that's a good thing. Just make sure your live website doesn't disappear the next time one of them changes direction.
