# DESIGN.md — Kopilot site

Recorded from the built world. See `BRAND.md` for the identity system itself.

## The world

Trust instruments: share certificates, notarial seals, banknote engraving.
Chosen because the product's single idea is dual control — the agent proposes,
a human countersigns. The category default (dark dashboard hero, icon-card
grid, neon accent) is the anti-reference.

## Tokens

Defined once on `:root` in `assets/css/main.css`. Ground `--paper` #FAF8F1;
brand `--green` #175C43; attention `--gilt` #8A6212 (risk only); text `--ink`
#1B2A21 / `--ink-soft` #44564A; hairlines `--line` / `--line-strong`; the one
dark surface `--plate` #12201A for terminals. Light-only by decision: the scene
is a person at a desk reviewing a proposed change.

## Type

Besley (display, Clarendon), Public Sans (text/UI), JetBrains Mono (commands,
serials, stamps, eyebrow rules). Self-hosted variable WOFF2, `assets/fonts/`.
Display scale `clamp(2.15rem, 5.4vw, 4.05rem)`; docs titles step down to
`clamp(2rem, 3.4vw, 2.7rem)`; body 1.0625rem / 1.7.

## Components

- **`.certificate`** — double-ruled frame, guilloché band across the top,
  corner arcs, rosette watermark. Wraps the hero only.
- **`.stub`** — the approval request as a physical object: serial, command,
  risk stamp, signature rule, embossed seal. The page's one orchestrated
  moment lives here (signature, then seal; both respect reduced-motion).
- **`.ledger`** — numbered rows. Numbers are legitimate: the four steps are a
  real sequence.
- **`.papers` / `.codeblock`** — the Plate surface, an inked printing plate.
- **`.schedule`** — capabilities as a certificate schedule of powers, not a
  card grid. Icons are authored SVG in one 1.6px stroke weight.
- **`.provision`** — Gilt-ground note carrying honest limits.
- **`.docs-layout`** — sticky sidebar with mono group rules; content column
  44rem with an engraved band under each title.

## Ornament

Generated, not hand-drawn: `assets/art/{rosette,band,corner}.svg` from
hypotrochoid and phase-shifted sine maths (`scripts/` in the site history).
Always `currentColor`, low opacity, behind content.

## Rules

One accent; Gilt never decorative. No gradient text, no glass, no emoji, no
stock icons, no card-grid page scaffold. Every claim on the page is verifiable
against the product repository; honest limits appear beside the mechanism, not
in a footnote.
