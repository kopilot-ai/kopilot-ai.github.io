# Kopilot brand

The identity comes from trust instruments — share certificates, notarial seals,
banknote engraving — because the product's one idea is *dual control*: the agent
may propose anything, a human countersigns anything destructive.

## The mark

`assets/brand/kopilot-mark.svg` — a **K whose upper arm breaks out through a
seal ring**. The ring is the guardrail; the escaping stroke is the agent's
reach; the gap is where a signature crosses the seal. Drawn on a 48 × 48 grid,
single-colour, `currentColor`, so it inherits ink from context.

| Asset | Use |
|---|---|
| `kopilot-mark.svg` | Primary. Header, docs, dark and light grounds alike. |
| `kopilot-mark-solid.svg` | Reversed in a rounded square. Favicon, app icon, avatars, anywhere under 24 px. |

**Lockup.** Mark + "Kopilot" set in Besley 680, optical size ≈ 1.22 rem, gap
0.6 rem, baselines aligned. Clear space on all sides equals the ring's stroke
gap (≈ ⅛ of the mark's width). Minimum size: 17 px for the outline mark, 16 px
for the solid one — below that the ring gap closes.

**Never**: recolour the K against the ring, fill the ring, add a drop shadow,
rotate it, set the wordmark in another face, or place the outline mark on a
mid-tone where the ring drops below 3:1.

## Palette

Named for the material, not the hue — every colour has one job.

| Token | Hex | Role |
|---|---|---|
| Vellum | `#FAF8F1` | Page ground. Warm, not white. |
| Deckle | `#F2EFE4` | Secondary ground: tinted sections, inline code. |
| Wash | `#E9EFE2` | The certificate's faint green field. |
| **Seal Green** | `#175C43` | **Primary.** Brand ink, links, primary action, the mark. |
| Deep Seal | `#0E4433` | Pressed and hover states, emphasis inside green text. |
| Verdant Wash | `#E3ECE2` | Green at page scale: callouts, active nav, the seal disc. |
| **Gilt** | `#8A6212` | **Attention only.** Risk stamps, cautions, honest-limits notes. Never decorative. |
| Gilt Wash | `#F4ECD9` | Ground beneath Gilt. |
| Ink | `#1B2A21` | Body text — a green-biased near-black, never neutral grey. |
| Ink Soft | `#44564A` | Secondary text, still ≥ 4.5:1 on Vellum. |
| Rule | `#D8DBC9` | Hairlines. |
| Rule Strong | `#B9BFA9` | Frames, table borders, guilloché line work. |
| Plate | `#12201A` | The one dark surface: terminals and code, like an inked printing plate. |
| Plate Ink | `#C6D9CB` | Text on Plate. |

Strategy is **restrained**: one saturated colour (Seal Green) carries the brand,
Gilt is reserved so that when something is risky it is the only warm thing on
the page. The page is light because the scene is a review — someone reading a
proposed change at a desk, deciding whether to sign.

## Typography

| Role | Face | Notes |
|---|---|---|
| Display | **Besley** (variable) | A Clarendon — the slab of engraved certificates and ledger headings. 620–680 weight, tight tracking, italic reserved for the phrase that carries the idea. |
| Text / UI | **Public Sans** (variable) | A civic-service face: plain, legible, unfashionable in the right way. |
| Data / serials | **JetBrains Mono** (variable) | Commands, serial numbers, stamps, table headers, eyebrow rules. |

All three are self-hosted in `assets/fonts/` as variable WOFF2 (176 KB total).
No CDN, no silent fallback. Body measure stays near 65–75 characters.

## Ornament

Guilloché line work is generated, not drawn by hand — `hypotrochoid` rosettes
and phase-shifted sine bands, the same maths that engraves banknotes:

- `assets/art/rosette.svg` — seal medallion and page watermark.
- `assets/art/band.svg` — the band across a certificate frame and under docs titles.
- `assets/art/corner.svg` — concentric corner arcs.

Ornament is always `currentColor` at low opacity, always behind content, and
never carries meaning on its own.

## Voice

Precise, honest, engineer to engineer. Name the mechanism, then state its
limits in the same breath — the in-memory approval queue and the RBAC boundary
are on the homepage, not buried. No hype, no emoji, no invented numbers, no
claim the code cannot back.
