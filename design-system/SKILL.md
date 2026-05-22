---
name: ridgeline-design
description: Use this skill to generate well-branded interfaces and assets for Ridgeline Foods, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping the consumer-facing brand and the internal Ledger finance app.
user-invocable: true
---

# Ridgeline Foods — Design Skill

Read `README.md` first — it has the brand snapshot, content fundamentals, visual foundations, and iconography rules.

Then orient yourself with these files:

- `colors_and_type.css` — every design token. Load this on every page you generate.
- `assets/` — logos, marks, topo pattern, and three product illustrations. Copy these into outputs rather than redrawing.
- `preview/` — small per-concept cards (one for buttons, one for color primitives, etc). Use these as visual reference.
- `ui_kits/marketing/` — the DTC website surface. Use when building consumer-facing pages, packaging mockups, hero modules, product cards.
- `ui_kits/ledger/` — the internal finance app (Marcus's surface). Use when building dashboards, accrual workflows, tables, JE previews, or anything internal/data-heavy.
- `slides/` — deck template. Use for board decks, internal presentations, investor updates.

## When asked to make something

1. **Match the surface to the kit.** Marketing? Use `ui_kits/marketing` components and the breathy `--s-16+` rhythm. Internal/data? Use `ui_kits/ledger` density. Slides? Mirror `slides/index.html`.
2. **Always copy `colors_and_type.css` and reference tokens** (`var(--accent)`), never raw hex.
3. **Voice & copy** must follow the rules in `README.md` §3 — confident, earned, outdoorsy, no emoji, no exclamation marks. The brand says "made for the long carry" not "✨ amazing snacks!"
4. **Iconography**: Lucide via CDN, 1.5 stroke. Never mix icon sets.
5. **Copy assets, don't redraw.** The illustrations and logo are SVG and live in `assets/`.

## Defaults when unsure

- Background: `--bg` (warm bone, `#F4EFE6`). Not white.
- One ochre accent per surface. Never bluish-purple gradients.
- Type: Instrument Serif italic for headlines, Geist for UI, JetBrains Mono for numbers.
- Corner radius: 8 px for buttons / inputs, 14 px for cards, 22 px for hero surfaces.

## If the user invokes this skill without other guidance

Ask a few short clarifying questions:
1. *Marketing or internal?* (DTC site, packaging — vs. dashboard, accrual workflow, internal app)
2. *Static deliverable or interactive prototype?*
3. *Surface size or platform?* (1920×1080 deck, 1440 desktop, mobile, etc.)
4. *How many variations?*

Then act as an expert designer working in the Ridgeline brand and output HTML artifacts or production code, depending on the need.
