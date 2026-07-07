# Vaibhavi Navander — Portfolio Site

A single-page, dark-themed developer portfolio with a custom cursor, scroll
reveals, and a telemetry-style "signal" animation in the hero.

## Files
- `index.html` — all page content
- `style.css` — design system + layout
- `script.js` — cursor, scroll reveals, nav highlighting, copy-to-clipboard
- `Vaibhavi_Navander_Resume.pdf` — downloadable resume (linked from the nav)
- `render.yaml` — Render Blueprint for one-click deploy

No build step, no dependencies — plain HTML/CSS/JS.

## Deploy on Render

### Option A — Blueprint (recommended, uses render.yaml)
1. Push this folder to a GitHub repo.
2. In the Render dashboard, click **New → Blueprint**.
3. Connect the repo. Render will detect `render.yaml` and configure the
   static site automatically.
4. Click **Apply** — you'll get a live `onrender.com` URL in a minute or two.

### Option B — Manual static site
1. Push this folder to a GitHub repo.
2. In the Render dashboard, click **New → Static Site**.
3. Connect the repo.
4. Build Command: *(leave blank)*
5. Publish Directory: `.`
6. Click **Create Static Site**.

## Before you go live — quick checklist
- [ ] Swap the "Code ↗" links on the Solanki Agencies / Civic Mitra project
      cards to their exact GitHub repo URLs (currently pointing at your
      profile: `github.com/3723011073`) if you want direct links.
- [ ] Add the live URL for Solanki Agencies if you want a "Live" link too.
- [ ] Double-check the resume PDF is your latest version.
- [ ] Add a custom domain in Render's dashboard if you have one.

## Customizing
- Colors, fonts, and spacing are all defined as CSS variables at the top of
  `style.css` under `:root` — change the `--accent` value to re-theme the
  whole site.
- Content lives directly in `index.html`, organized by section
  (`#about`, `#experience`, `#projects`, `#skills`, `#contact`).
