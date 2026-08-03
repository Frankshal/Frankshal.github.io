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
