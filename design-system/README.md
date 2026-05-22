# Ridgeline Foods — Design System

> *Premium snacks built for the long carry.*
> Trail mixes, nut butters, and protein bars from Denver, Colorado.

---

## 1. About this system

This is the canonical brand & product design system for **Ridgeline Foods**, a fictional mid‑market CPG company used in the Numeric *Finance Engineer Cup* Round 1 challenge (May 2026). Because the company is fictional, **every asset here is original work** — no codebase, Figma, or pre‑existing brand was provided. Everything visible was authored as part of building this system.

The system covers both customer‑facing surfaces (DTC website, packaging vocabulary) and **internal finance surfaces** (the *Ledger* app — what a Senior Accountant would actually use to book the freight accrual that the challenge centers on).

### Source inputs
- **Prompt:** "Create all the branding for the fictional company Ridgeline Foods." (Numeric Finance Engineer Cup Round 1 brief, May 2026.)
- **Provided assets:** none. No codebase, no Figma, no decks.
- **Story context used to ground the brand:** $28M revenue, 140 employees, Series C, NetSuite + Ramp + Stripe stack, three regional freight carriers (Peak / Heartland / Coastal), CFO Marcus, predecessor accountant Denise.

If you (a future agent or human) have been pointed at this system to do branded design work, **start with `SKILL.md`** for invocation instructions, then come back here.

---

## 2. Brand snapshot

| | |
|---|---|
| **Name** | Ridgeline Foods |
| **HQ** | Denver, CO |
| **Category** | Premium CPG — trail mix, nut butter, protein bars |
| **Channels** | DTC (Stripe) + wholesale (Whole Foods, REI, regional grocers) |
| **Stage** | Series C, ~$28M ARR, 140 employees |
| **Voice in one line** | *Confident, earned, outdoorsy — never crunchy.* |
| **Visual in one line** | *Editorial serif italics + topographic line art on warm bone backgrounds.* |

The brand sits in the same neighborhood as Patagonia Provisions, AND/OR Coffee, Olipop, and Magic Spoon: premium positioning, real ingredients, modern design — but rooted in Mountain West heritage rather than coastal minimalism.

---

## 3. Content fundamentals

### Voice
- **Confident, not cute.** "Built for the long carry." not "Yum 😋 trail mix time!"
- **Earned, not earnest.** We talk about ingredients and miles, not "wellness" or "vibes."
- **Outdoorsy without LARP.** We don't pretend every customer is summiting 14ers. They're commuting, packing lunches, and stashing bars in glove boxes. We respect that.
- **Specific.** Numbers, places, sourcing. "12g protein, 5g sugar, 6 ingredients" beats "packed with goodness."

### Person & casing
- **Second person ("you") for marketing, first‑person plural ("we") for the brand.** Never "I."
- **Sentence case for everything**, including buttons, headlines, and nav. Title Case only on legal/formal items (e.g. *Terms of Service*).
- **Oxford comma yes.** "Almonds, oats, and cacao."
- **Use the em‑dash — like this — not double hyphens.**

### Specific examples

**Hero copy ✅**
> *Made for the long carry.*
> Six ingredients. Twelve grams of protein. Zero rehydrated cardboard.

**Hero copy ❌ (avoid)**
> ✨ Discover the magic of premium snacks! 🌟 Crafted with love. ❤️

**Product description ✅**
> Almond, oat, cacao, and a pinch of Colorado sea salt. Cold‑pressed, never extruded. Wrapped in compostable film. Keeps in a glove box for about three months — though we doubt it'll last that long.

**Microcopy ✅**
> *Empty cart.* Looks like you haven't packed yet.
> *Subscribe & save 15%.* Ships every 4 weeks. Pause or skip anytime — no email gymnastics.

**Internal / finance tone ✅** (Ledger app, dashboards, emails to Marcus)
> *April freight accrual — provisional.* Estimate within $1,840 of trailing actuals (σ). Five line‑items flagged for review.

Finance copy stays plain, dense, and quantitative. No exclamation marks. Numbers are tabular and right‑aligned.

### Emoji
**No.** Not in marketing, not on packaging, not in the app. We use icons (line, single weight) or small SVG illustrations instead. The one exception: customer‑service replies may use a single 🏔 sign‑off in casual contexts — never in series.

### Vibe words (use)
*ridge, carry, mile, summit, season, batch, stash, cold‑pressed, slow‑roasted, fields, grove, basin, granite, oat, cacao, denver, mountain west*

### Anti‑vibe (don't use)
*magical, delicious, yummy, superfood, clean, guilt‑free, wellness journey, transform your life, game‑changer, OMG, AMAZING, 🔥*

---

## 4. Visual foundations

### Color
A warm earth palette grounded in stone, bone, and oxidized iron. The brand reads as *desaturated and warm* — never bright, never blue‑leaning. See `colors_and_type.css` for tokens.

| Role | Token | Hex |
|---|---|---|
| Primary surface (page) | `--rf-bone-100` | `#F4EFE6` |
| Primary ink | `--rf-stone-900` | `#1F1D18` |
| **Accent (ochre)** | `--rf-ochre-500` | `#C9883B` |
| Pine (secondary) | `--rf-pine-600` | `#2D4A3A` |
| Rust (signal) | `--rf-rust-500` | `#A0451E` |
| Sky (data) | `--rf-sky-600` | `#4F6E89` |

Use ochre for one CTA per surface, not as a wash. Pine and rust never appear on the same surface as primary actions — they're for narrative accents and data viz.

### Type
Three families, no exceptions. See `colors_and_type.css`.

- **Display — Instrument Serif** (Google Fonts). Italic is the brand voice; the regular roman is a secondary register. Use for headlines, pull quotes, and brand moments.
- **UI / Body — Geist** (Google Fonts). Weights 400 / 500 / 600 / 700. Tight, modern, neutral — keeps the serif from feeling precious.
- **Numbers / Code / Data — JetBrains Mono** (Google Fonts). Always for tabular numbers, SKUs, dollar amounts in the Ledger app, and any kind of monospaced display.

The trio is the brand's tightest fingerprint. Never substitute Inter, Roboto, system serif, Fraunces, or PT Serif — they break the personality.

> ⚠️ **Font substitution note for the user:** I selected free Google Fonts that ship the brand's intended feeling because no proprietary font files were supplied for this fictional company. If you later license a custom display serif (e.g. *GT Sectra*, *Tobias*, *Editorial New*) and a paid grotesque (e.g. *Söhne*, *Suisse Int'l*), swap them in `colors_and_type.css` at the `--font-display` and `--font-sans` variables. Nothing else needs to change.

### Spacing
4 px base unit. Tokens `--s-1` … `--s-32`. Marketing surfaces breathe (use `--s-16` → `--s-32` between sections); finance/dashboard surfaces are denser (`--s-3` → `--s-6`).

### Backgrounds
The default surface is **bone** (`#F4EFE6`), not white. White is reserved for cards and elevated content sitting *on top of* bone. Section variety comes from:
1. **Bone → cream → sandstone** transitions, never gradients.
2. **Topographic contour line patterns** (see `assets/pattern-topo.svg`) at low opacity behind hero sections.
3. **Full‑bleed editorial photography** with a slight warm grade — placeholder-only in this system.
4. **Single‑weight illustrated ingredient clusters** for product cards (see `assets/illustration-*.svg`).

**Never:** purple/blue gradients, glassmorphism, neon, glow effects, animated grain. Static warm grain at 4% opacity is acceptable on hero modules.

### Animation
Restrained and physical. The brand walks; it does not bounce.
- **Default easing:** `--ease-out` `cubic-bezier(0.2, 0.7, 0.2, 1)` — quick start, soft settle.
- **Durations:** `--dur-fast` 140 ms for hover affordances, `--dur-base` 220 ms for layout shifts, `--dur-slow` 420 ms for hero reveals.
- **No spring/bounce overshoot.** No parallax. No marquees. A subtle 4 px vertical lift on card hover is the loudest motion we'll do.
- **Reduced motion:** all transitions collapse to `< 80 ms` when `prefers-reduced-motion: reduce`.

### Hover / press states
- **Hover:** primary buttons darken to `--accent-hover` (1 step). Tertiary surfaces gain a 1px inner border in `--border-strong` and lift 1 px via `box-shadow`.
- **Press:** scale `0.985`, no color flash. Active states use `--rf-stone-800` outline at 1.5 px.
- **Focus:** 2 px ring in `--rf-ochre-300` with 2 px offset. Never blue.

### Borders, shadows, elevation
- **Borders:** hairline `1px solid var(--border)` (which is `#DDD0B6`, a warm sand). Cards on cards get `--border-strong`.
- **Shadows:** warm, never blue. See `--shadow-xs/sm/md/lg` in CSS. Always tinted with `rgba(46, 43, 37, …)`.
- **No inner glows.** No frosted glass except in one place: the marketing site's sticky nav, which uses `backdrop-filter: blur(14px)` over bone at 80% opacity.

### Radii
Brand corner language is **soft but not pillowy**.
- Inputs / buttons: `--r-md` 8 px
- Cards: `--r-lg` 14 px
- Hero surfaces, jar cards: `--r-xl` 22 px
- Pills, tags, avatars: `--r-pill`

Hard corners (`--r-xs` 2 px) appear in the Ledger app's data tables — utility over warmth.

### Transparency & blur
Use sparingly. Only the sticky marketing nav blurs. Modal scrims are `rgba(31, 29, 24, 0.55)` — warm dim, never pure black.

### Imagery direction (when real photography is added)
- **Warm grade.** Slightly desaturated, slight magenta lift in shadows, +5 warmth in highlights. Think golden hour, Colorado September.
- **Real ingredients on linen, cutting boards, kraft paper.** Never floating gradients or studio white.
- **People shots:** documentary, not posed. Cooler colors fine if they're sky/water context.
- **No food‑porn close‑ups with glycerin/oil sheen.**

### Cards
Three card recipes that cover ~90% of cases:

1. **Bone card** — surface `#FFFFFF`, border `1px var(--border)`, radius `--r-lg`, shadow `--shadow-sm`. Default everywhere.
2. **Sandstone card** — surface `--rf-bone-200`, no border, no shadow. For grouped/dense content.
3. **Granite card** — surface `--rf-stone-900`, fg `--rf-bone-50`. For marketing CTAs and pull quotes only.

### Layout rules
- **Content max‑width** `--container-w` 1240 px. **Reading max‑width** 720 px.
- **Sticky elements:** marketing nav (top, 64 px), Ledger sidebar (left, 240 px), Ledger workspace tab bar (top of main, 48 px). Never floating action buttons.
- **No carousels for primary content.** Horizontal scroll is fine for product rails.

---

## 5. Iconography

### Approach
**Single‑weight line icons, 1.5 px stroke, rounded caps and joins, 24×24 viewBox.** We use **Lucide** as our canonical icon set. Lucide's stroke style and proportions sit cleanly next to Instrument Serif italics and Geist; the corners are friendly without being cartoonish.

```html
<!-- via CDN -->
<script src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js"></script>
<i data-lucide="mountain"></i>
```

> ⚠️ **Icon set substitution flag:** Lucide is a substitution choice I (the agent building this) made because no proprietary icon set was provided. If your brand later commissions a custom set, replace via CDN swap or inline the SVGs into `assets/icons/`. The stroke characteristics to match: 1.5 px stroke, rounded caps, geometric but slightly warmed (24×24 grid, 2 px outer padding).

### Unicode characters
Used freely for typographic punctuation: em‑dash `—`, en‑dash `–`, hair space ` `, multiplication sign `×` (never lowercase x for dimensions), proper quotes `" "`. Arrows: prefer the actual arrow glyphs `→ ← ↑ ↓` only in editorial copy, never as functional UI affordance — those should be Lucide icons.

### Emoji
Don't use them. See *Content fundamentals → Emoji.*

### Custom brand glyphs
Three pieces live in `assets/`:
- `mark-ridge.svg` — the ridge silhouette used as a brand bug, separator, and section ornament
- `logo-monogram.svg` — circular monogram with topographic contour fill (favicon, app icon)
- `logo-wordmark.svg` — full lockup with tagline
- `pattern-topo.svg` — repeating contour line texture for backgrounds
- `illustration-trailmix.svg`, `illustration-jar.svg`, `illustration-bar.svg` — single‑weight ingredient/product illustrations

---

## 6. Repository index

```
.
├── README.md                  ← you are here
├── SKILL.md                   ← invocation contract for agents
├── colors_and_type.css        ← all tokens. Load on every page.
├── assets/                    ← logos, marks, patterns, illustrations
│   ├── logo-wordmark.svg
│   ├── logo-monogram.svg
│   ├── mark-ridge.svg
│   ├── pattern-topo.svg
│   ├── illustration-trailmix.svg
│   ├── illustration-jar.svg
│   └── illustration-bar.svg
├── preview/                   ← Design System tab cards (small, single-concept)
│   ├── color-primitives.html
│   ├── color-semantic.html
│   ├── type-display.html
│   ├── type-body.html
│   ├── type-mono.html
│   ├── spacing.html
│   ├── radii.html
│   ├── shadows.html
│   ├── buttons.html
│   ├── inputs.html
│   ├── badges.html
│   ├── cards.html
│   ├── logo.html
│   └── iconography.html
├── ui_kits/
│   ├── marketing/             ← DTC website kit
│   │   ├── README.md
│   │   ├── index.html         ← demo home page
│   │   └── *.jsx              ← components
│   └── ledger/                ← internal finance app (the Numeric challenge surface)
│       ├── README.md
│       ├── index.html
│       └── *.jsx
└── slides/                    ← deck template using brand foundations
    ├── index.html
    └── *.jsx
```

---

## 7. UI kits in this system

| Kit | Audience | What it covers |
|---|---|---|
| **`ui_kits/marketing/`** | DTC shoppers, wholesale buyers, press | Marketing site: nav, hero, product cards, story sections, footer |
| **`ui_kits/ledger/`** | Internal — accountants, CFO Marcus | Finance ops app: sidebar, freight accrual workspace, journal entry builder, data tables, anomaly drawer |

Both kits use the same tokens from `colors_and_type.css` — they're cousins, not strangers. The marketing site breathes; Ledger compresses.

---

## 8. Working in this system

If you're an agent picking up work here:
1. Always load `colors_and_type.css` first.
2. Prefer tokens (`var(--accent)`) over raw hex values.
3. Copy assets out of `/assets`; don't redraw SVGs.
4. Mirror the voice rules in §3 for any new copy.
5. When in doubt, choose the warmer, quieter option.
