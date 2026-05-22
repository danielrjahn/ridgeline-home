# Ridgeline Foods — Ledger (Internal Finance App)

The internal monthly-close workspace used by accountants and the CFO. Built around the challenge's freight accrual workflow: estimate → review → book.

## Structure
- `index.html` — demo with a working freight-accrual workspace (April 2026, period-end).
- `Sidebar.jsx` — left nav with workspaces (Close, Accruals, Carriers, Journal Entries, Reports).
- `TopBar.jsx` — period selector, search, status pill.
- `AccrualWorkspace.jsx` — main content: KPI band, per-carrier breakdown, anomaly drawer.
- `CarrierCard.jsx` — single-carrier accrual card with estimate, drivers, confidence interval.
- `ShipmentTable.jsx` — line-level shipments feeding the accrual.
- `JournalEntry.jsx` — preview of the JE that would post.

## Visual conventions
- Dense, utility-leaning. Spacing tokens stay in `--s-2`/`--s-3`/`--s-4`.
- Numbers ALWAYS in `var(--font-mono)` with tabular figures and right alignment.
- Variance coloring: positive green (pine), negative red (rust), zero neutral.
- Cards: bone-200 backgrounds for grouped data, white for primary cards.
- No emoji. Lucide icons only.

## Coverage note
This kit is a *visual* recreation of the surface a Senior Accountant would actually use to close freight. The underlying numbers are illustrative (matching the challenge story) rather than computed from real data. A working accrual engine would slot behind these screens.
