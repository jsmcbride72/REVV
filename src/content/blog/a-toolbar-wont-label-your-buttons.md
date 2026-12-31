---
title: A toolbar won't label your buttons
date: 2026-12-31
slug: a-toolbar-wont-label-your-buttons
excerpt: With the ADA Title II web deadline four months out, cities are adding accessibility toolbars to their websites. A blind resident in Lake Charles, Louisiana tried two of them this week and still couldn't tell where to click. The fix lives in the interface, not on top of it.
tags: Accessibility, Design systems, UX research, Design engineering
cover: /blog/a-toolbar-wont-label-your-buttons.jpg
sources:
- Lake Charles websites add accessibility tools as federal deadline approaches, KPLC | https://www.kplctv.com/2026/12/31/lake-charles-websites-add-accessibility-tools-federal-deadline-approaches/
- Extension of Compliance Dates for Nondiscrimination on the Basis of Disability; Accessibility of Web Information and Services of State and Local Government Entities, Federal Register | https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web
- FTC Announces Claims Process for Companies Harmed by accessiBe's Deceptive Promises About its Automated Web Accessibility Tool, Federal Trade Commission | https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-announces-claims-process-companies-harmed-accessibes-deceptive-promises-about-its-automated-web
- 6 myths about web accessibility lawsuits, debunked by 2026 data, AudioEye via The North Platte Telegraph | https://nptelegraph.com/news/nation-world/business/article_5f957a59-256e-5145-87f3-25ac62716dfb.html
---

"My question is: how would I know where to click?"

That's Cody Fontenot, who has been blind since birth, talking to KPLC in Lake Charles, Louisiana this week. He uses the JAWS screen reader, and the problem he describes is painfully ordinary: buttons that aren't labeled, so his screen reader has nothing to say when it lands on them.

The story is about how local governments are getting ready for a federal deadline. Under the Justice Department's ADA Title II rule, state and local governments with 50,000 or more people have until April 26, 2027 to make their websites and mobile apps accessible. Smaller governments and special districts have until April 26, 2028. Both dates were pushed back a year in April. So cities are moving. Lake Charles added tools to its site for adjusting contrast, font size, and language, plus a tool for PDFs. Visit Lake Charles added a toolbar that can read text aloud, enlarge it, translate it, and define words.

Fontenot tried both sites. He found the tourism site more helpful, but still difficult. "It's very tough," he said, "and, like I said, it's frustrating." He added that online job applications can be worse.

![A dark charcoal diagram in Revv Studio's house style: a simple web page wireframe with a bright floating toolbar panel docked on its edge offering contrast, text size, and read-aloud icons, while three unlabeled buttons inside the page glow with small question-mark tags](/blog/toolbar-on-top-of-the-page.jpg "A toolbar sits on top of the page. The unlabeled buttons are still inside it.")

I don't think anyone in that story did something wrong. The city's spokesperson said the work started as compliance and turned into a real conversation about being an inclusive city, which is exactly the right instinct. And preference tools can help some people. But it's a useful picture of a trap a lot of teams fall into when a deadline shows up: adding something on top of the interface instead of fixing the interface.

A toolbar can make text bigger. It can't give a button a name. It can't tell a screen reader that a group of fields belongs to one question, that an error appeared, or where focus went after a dialog closed. Those things live in the markup and the components, and the only way to get them right is to design and build them right.

There's a reason to be skeptical of shortcuts here, too. Earlier this month the Federal Trade Commission opened a claims process for businesses that paid for accessiBe's accessWidget plug-in, after alleging the company falsely claimed its automated tool could make any website compliant with the Web Content Accessibility Guidelines. Meanwhile, AudioEye's 2026 litigation report counts 5,497 web accessibility lawsuits filed from January 1 through December 10, up 29.4% from the same period in 2024, with more than half now filed in state courts. AudioEye sells accessibility tools of its own, so read the framing with that in mind, but the direction is hard to argue with.

So if you're a designer or a team staring at that April date, here's where I'd put the effort.

**Name every control.** Every button, link, icon, and input needs an accessible name a screen reader can announce. An icon-only button with no label is the exact failure Fontenot described, and it's one of the easiest to fix.

**Fix it in the components, not the pages.** If the button component requires a label, every team that uses it inherits the fix. If it doesn't, you'll be chasing the same bug across hundreds of screens.

**Start with the tasks people can't skip.** Paying a bill, applying for a job, reporting a problem, finding a meeting. Test those end to end before you polish the homepage.

**Put forms in the page, not in a PDF.** A fillable PDF is rarely the best experience for anyone, and it's usually the worst one for screen reader users. If a form matters, build it in HTML.

**Test with the people who use assistive tech every day.** Run the key flows with a screen reader yourself, then pay people like Fontenot to try them. Ten minutes of watching someone get stuck teaches more than an automated score.

![A clean dark charcoal checklist card in Revv Studio's house style with five short lines: Name every control / Fix it in the components / Start with the tasks people can't skip / Put forms in the page / Test with daily assistive tech users](/blog/toolbar-checklist.jpg "Five places to put the effort before the deadline, and after it.")

The deadline is useful. It gets budgets approved and puts accessibility on agendas where it never showed up before. But the people using these sites don't experience a deadline. They experience a button that either says what it does or doesn't. Fontenot put it simply: "I think it should have been something happening a long time ago."

![A dark charcoal split illustration in Revv Studio's house style: on the left, labeled "On top," a layered toolbar floats over a page full of blank buttons; on the right, labeled "Built in," the same page with every button carrying a short clear label and a small screen-reader speech line beside it](/blog/toolbar-on-top-vs-built-in.jpg "Accessibility bolted on versus built in. Only one of them changes what a screen reader hears.")
