# Performance Pulse — Staging Visual Reskin Handoff

Self-contained HTML/CSS reskin aligned 1:1 with `staging.perfpulse.ai` routes and the **PerformancePulse-Brand-202611** guidelines (WCAG 2.2 AA verified across 1440px desktop and 390px mobile).

## Files Included
- `index.html` — Unified interactive clickthrough (all 12 screens across Pulse Check, Portfolio Check + App Shell, and Style Guide; supports `←`/`→` keyboard nav and URL hashes like `#pulse/results`, `#portfolio/workspace`, `#guide`).
- `pulse-check-reskin.html` — Modular Pulse Check flow (`?step=verify|scan|systems|facts|questions|results`).
- `portfolio-check-reskin.html` — Modular Portfolio Check Steps 1–3a (`?step=verify|firm|discover`).
- `portfolio-workspace-reskin.html` — Modular Portfolio Footprint + full-height App Shell (`?mode=populated|empty`).
- `reskin-style-guide.html` — One-page visual design system, contrast tokens, and all 15 inline SVG vendor marks.
- `tokens.css` — Standalone CSS custom properties ready to drop into the production stylesheet.

## 1:1 Staging Screen Mapping
| Staging Route / Step | Reskin File & View | Key Visual / Polish Updates |
|---|---|---|
| `/pulse-check` (Landing + Verify) | `pulse-check-reskin.html?step=verify` | Split Navy/Paper desktop shell replacing narrow 640px strip |
| `/pulse-check` (6-check scan) | `pulse-check-reskin.html?step=scan` | Branded live scan progress rows with active state |
| `/pulse-check` (`What we found`) | `pulse-check-reskin.html?step=systems` | 13 detected systems grouped by 6 business areas with inline SVG vendor logos |
| `/pulse-check` (`Before we continue`) | `pulse-check-reskin.html?step=facts` | 6 editable public facts with Orange `#FA4616` missing-fact badges & `Fix` buttons |
| `/pulse-check` (15-question check) | `pulse-check-reskin.html?step=questions` | Sticky 4-section progress rail + crisp `1–5` maturity-ladder cards |
| `/pulse-check` (`Your results`) | `pulse-check-reskin.html?step=results` | Luminous Navy hero + radial ring, `Evidence sources` logo pills, 4.0 benchmark ticks, `Today → Next` moves, Navy CTA bar (`Book a time to talk` + `Save as PDF`), `Clear this browser session` demoted to footer |
| `/portfolio-check` (Landing + Firm + Discovery) | `portfolio-check-reskin.html` | Fixed `L.P..` double period, fixed `🔒` URL spacing, interactive 6-option role selector, branded discovery state |
| `/portfolio/<firm-slug>` (Footprint + App Shell) | `portfolio-workspace-reskin.html` | Full-height Paper sidebar, Navy Readiness Hero with vendor logo pills, horizontal area filter strip with counts, clean empty state leading to `Portfolio setup` |
