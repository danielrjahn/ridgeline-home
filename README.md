# Ridgeline Foods — DTC website

> *Made for the long carry.*
> A full static marketing site for **Ridgeline Foods**, a fictional premium-CPG brand
> (trail mixes, nut butters, protein bars) out of Denver, Colorado.

Built on the `ridgeline-home/design-system` brand foundations — same tokens, same voice,
same iconography. No framework, no build step. Plain HTML, the design system's CSS, and
Lucide icons via CDN.

---

## What's in here

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, three featured products, founder quote, sourcing strip, subscribe, field-notes preview |
| Shop | `shop.html` | Full 9-SKU catalog with category filters, sort, variety-pack CTA |
| Product detail | `product.html` | Basin Trail Mix PDP — buy box, tabbed ingredients/nutrition/sourcing, reviews, related |
| Our story | `story.html` | Founder narrative, sourcing, 2021→2026 timeline, team, sustainability strip |
| Field notes | `field-notes.html` | Editorial journal — featured article + 9-post grid + newsletter signup |
| Wholesale | `wholesale.html` | B2B landing — three audiences, pricing tiers, stockist list, application form |
| FAQ &amp; help | `faq.html` | 10-item accordion + contact callout |
| 404 | `404.html` | Branded not-found page |

```
.
├── index.html
├── shop.html
├── product.html
├── story.html
├── field-notes.html
├── wholesale.html
├── faq.html
├── 404.html
├── .nojekyll
├── README.md
└── assets/
    ├── colors_and_type.css       (copied from design-system — tokens, type, motion)
    ├── site.css                  (site-wide layout, nav, footer, page-specific styles)
    ├── favicon.svg
    ├── logo-wordmark.svg
    ├── logo-monogram.svg
    ├── mark-ridge.svg
    ├── pattern-topo.svg
    ├── illustration-trailmix.svg
    ├── illustration-jar.svg
    └── illustration-bar.svg
```

All design tokens (`--accent`, `--bg`, `--font-display`, etc.) come from
`assets/colors_and_type.css`, which is a direct copy of the source of truth in
`../design-system/colors_and_type.css`. To rebrand or swap fonts, edit that file.

---

## Run locally

Any static-file server works. The simplest options:

**Python 3** (built into macOS/Linux, install on Windows):
```bash
python -m http.server 8000
```
Then open `http://localhost:8000/`.

**Node** (if you have `npx`):
```bash
npx serve .
```

**VS Code / Cursor:** install the *Live Server* extension and right-click `index.html` → *Open with Live Server*.

> You *can* double-click `index.html` to open it via `file://`, but the topo background pattern
> won't load in Chrome because of stricter security around `url()` references in local CSS.
> Use a real server.

---

## Launch on GitHub Pages

This site is plain HTML/CSS/JS — no build step, no framework, no Jekyll. GitHub Pages serves it as-is.

### Option A — push to a new repo (fastest, ~3 minutes)

1. **Create the repo on GitHub.** Go to <https://github.com/new>, name it something like
   `ridgeline-home` (or `<your-username>.github.io` if you want it served from a root URL).
   Leave it empty — no README, no `.gitignore`, no license.

2. **Initialize git locally and push.** From this directory:
   ```bash
   git init
   git add .
   git commit -m "Initial Ridgeline Foods site"
   git branch -M main
   git remote add origin git@github.com:<your-username>/<repo>.git
   git push -u origin main
   ```

3. **Enable Pages.** On the repo page → **Settings** → **Pages** (left sidebar). Under
   *Build and deployment*:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · folder: `/ (root)` · click **Save**

4. **Wait ~1 minute.** GitHub builds and publishes. The Pages settings page will show the
   live URL when ready — usually:
   - `https://<your-username>.github.io/<repo>/` (project repo), or
   - `https://<your-username>.github.io/` (if your repo is named `<your-username>.github.io`)

5. **Done.** Visit the URL. Subsequent `git push`es to `main` redeploy automatically.

### Option B — use the official GitHub Actions workflow

If you'd prefer a build pipeline (useful if you later add a static-site generator):

1. Create the repo and push as above.
2. **Settings → Pages → Source: GitHub Actions**.
3. Pick the **Static HTML** workflow GitHub suggests, or commit this file as
   `.github/workflows/pages.yml`:
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
     workflow_dispatch:
   permissions:
     contents: read
     pages: write
     id-token: write
   concurrency:
     group: pages
     cancel-in-progress: false
   jobs:
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/configure-pages@v5
         - uses: actions/upload-pages-artifact@v3
           with:
             path: '.'
         - id: deployment
           uses: actions/deploy-pages@v4
   ```
4. Push. The Action runs and publishes to the same `github.io` URL.

### Option C — already in a git worktree?

If you're reading this from inside `.claude/worktrees/<name>/`, the parent repo
(`ridgeline-home`) is a git repo, but this worktree is on a separate branch
(`claude/<name>`). To ship:

```bash
# from the worktree
git add .
git commit -m "Add Ridgeline DTC site"
git push -u origin <branch-name>
# then open a PR and merge into main, or push the branch directly to main:
git push origin HEAD:main
```

Then enable Pages on the parent repo (Option A, step 3).

### Custom domain (optional)

1. Add a `CNAME` file at the repo root containing your domain (e.g. `ridgeline.co`).
2. In your DNS, add either:
   - **Apex domain:** four `A` records pointing to GitHub's IPs
     (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`).
   - **Subdomain:** a `CNAME` record pointing to `<your-username>.github.io`.
3. In **Settings → Pages**, enter the domain and check **Enforce HTTPS** once DNS resolves
   (usually within 30 minutes).

---

## Notes about this implementation

- **`.nojekyll`** is committed at the root. Without it, GitHub Pages runs Jekyll over the
  site, which would ignore any future `_underscore` files. We don't need Jekyll — this is
  pre-rendered HTML.
- **The 404 page** uses absolute paths (`/assets/...`) so it renders correctly when GitHub
  Pages serves it from any URL depth. If you deploy under a project sub-path (e.g.
  `username.github.io/ridgeline-home/`), GitHub Pages handles 404s at the *site root*
  only — sub-path 404s fall back to the default GitHub page. To serve a custom 404 from a
  project sub-path, you need a root-served repo (option `username.github.io`).
- **Lucide icons** load via CDN (`unpkg.com/lucide@0.469.0`). No build step or local copy.
- **Fonts** (`Instrument Serif`, `Geist`, `JetBrains Mono`) load from Google Fonts via the
  `@import` at the top of `colors_and_type.css`.
- **No tracking, no analytics, no cookies.** Add what you need.

---

## Brand voice & content rules

This site follows the voice rules in `design-system/README.md` §3:
- Confident, earned, outdoorsy. Never crunchy.
- Sentence case everywhere. Em-dashes, not double hyphens.
- Numbers and specifics over adjectives. "12 g protein, 5 g sugar" beats "packed with goodness."
- No emoji. Lucide icons or unicode glyphs only.
- Second person ("you") for marketing, first-person plural ("we") for the brand.

When adding or editing copy, mirror those rules.

---

© 2026 Ridgeline Foods, PBC · Denver, CO (fictional)
