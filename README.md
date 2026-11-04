# Yifei Shao — Academic Homepage

A fancy, dark-tech personal academic website. Pure HTML/CSS/JS — no build step, no dependencies.

```
academic-site/
├── index.html    # content (edit your text here)
├── styles.css    # theme & animations
└── script.js     # starfield, counters, reveal-on-scroll, theme toggle
```

## Run locally

```bash
cd academic-site
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages

**Option A — user site (recommended, gives you `frankshal.github.io`):**

1. Create a repo named exactly `Frankshal.github.io`.
2. Put these files at the repo root and push:
   ```bash
   git init
   git add .
   git commit -m "Academic homepage"
   git branch -M main
   git remote add origin https://github.com/Frankshal/Frankshal.github.io.git
   git push -u origin main
   ```
3. Your site is live at `https://frankshal.github.io` in ~1 minute.

**Option B — project site:**

1. Push to any repo (e.g. `academic-site`).
2. Repo → **Settings → Pages** → Source: `Deploy from a branch` → Branch `main` / `/ (root)`.
3. Live at `https://frankshal.github.io/academic-site/`.

## Customize

- **Text / publications / news:** edit `index.html`.
- **Colors:** edit the `--c1 / --c2 / --c3` variables at the top of `styles.css`.
- Light/dark toggle is in the top-right; the choice is remembered.

## Visitor statistics

The footer shows public **Total views** (PV) and **Visitors** (UV), provided by
[Busuanzi](https://busuanzi.ibruce.info/). Tracking was added on November 4, 2026;
earlier visits cannot be recovered. Refreshes count as additional views. Visitors
are the service's estimate of unique visitors, not an exact count of people.

The counters are loaded asynchronously from the shared service, so they persist
across browsers and deployments without a backend or API key. Until the service
responds, or when it is blocked or unavailable, the counters show `—` (the provider
may also hide them on an error). The rest of the page works independently.
