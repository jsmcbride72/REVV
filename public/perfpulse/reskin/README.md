# Performance Pulse — Staging Visual Reskin Handoff

Self-contained HTML/CSS reskin aligned 1:1 with `staging.perfpulse.ai` routes and the **PerformancePulse-Brand-202611** guidelines (WCAG 2.2 AA verified across 1440px desktop and 390px mobile).

## Files Included
- `index.html` — Unified interactive clickthrough with 4 top tabs (**Pulse Check**, **Portfolio Check**, **Operator Console**, **Style Guide**); supports `←`/`→` keyboard nav and URL hashes (`#pulse/results`, `#portfolio/workspace`, `#operator/login`, `#operator/quality`, `#operator/reports`, `#guide`).
- `pulse-check-reskin.html` — Modular Pulse Check flow (`?step=verify|scan|systems|facts|questions|results`).
- `portfolio-check-reskin.html` — Modular Portfolio Check Steps 1–3a (`?step=verify|firm|discover`).
- `portfolio-workspace-reskin.html` — Modular Portfolio Footprint + full-height App Shell (`?mode=populated|empty`).
- `operator-console-reskin.html` — Modular **Sign-In + Operator & Consultant Console** (`?view=login|home|add|companies|firms|operations|pulse-check|engagements|scoping|evidence|interviews|analysis|scoring|quality|reports|consoles`).
- `reskin-style-guide.html` — One-page visual design system, contrast tokens, and all 15 inline SVG vendor marks.
- `tokens.css` — Standalone CSS custom properties ready to drop into the production stylesheet.

## 1:1 Staging Screen Mapping
| Staging Route / Step | Reskin File & View | Key Visual / Polish Updates |
|---|---|---|
| `/pulse-check` (6 steps) | `pulse-check-reskin.html` | Split Navy/Paper landing, inline SVG vendor logos, 4.0 target ticks, Navy CTA bar |
| `/portfolio-check` (Steps 1–3a) | `portfolio-check-reskin.html` | Fixed `L.P..` double period, fixed lock spacing, 6-option role selector |
| `/portfolio/<firm-slug>` | `portfolio-workspace-reskin.html` | Paper sidebar, Navy Readiness Hero with vendor pills, Populated & Empty states |
| `/login` & `/login/code` | `operator-console-reskin.html?view=login` | Split Navy/Paper auth shell, Google SSO + 6-digit OTP step |
| `/` (`Admin home`) | `operator-console-reskin.html?view=home` | Navy status banner + entry cards (flags `/demo` & `/demo/requests` as Staging 404) |
| `/consultant/setup`, `/admin/companies`, `/admin/groups`, `/admin/operations`, `/admin/pulse-check` | `operator-console-reskin.html` (Directory & Ops group) | Grouped sidebar, inline SVG OpenAI/Anthropic/GitHub/Okta/Salesforce pills, 8-stage funnel, review queue |
| `/consultant/engagements` → `scoping`, `evidence`, `interviews`, `analysis`, `scoring`, `quality`, `reports` | `operator-console-reskin.html` (Assessment Workflow group) | Active Engagement Context Bar in top header, numbered 01–08 pipeline nav, Orange `#FA4616` Major/Conflict flags, Navy Report Cover + 6-chapter outline |
| `/admin` (`Operator consoles`) | `operator-console-reskin.html?view=consoles` | Collapsible Consoles footer + 7 Workspaces & 4 Diagnostics cards |

## Staging Notes (Out of Scope / 404)
- `/demo` and `/demo/requests` currently return `Not found` (404) on `staging.perfpulse.ai`; both are left uninvented and flagged cleanly on `Admin home` until engineering wires up the seeded Demo Co portal.
