# Philippe Shangti — Fine Art Portfolio

A redesigned, category-driven fine-art portfolio for the photographer Philippe Shangti.
Static site: no build step, no dependencies.

## Contents
- `index.html` — the full site (HTML + CSS + JS, single file)
- `data.js` — the catalogue: 301 works across 23 real collections
- `favicon.svg` — site icon
- `vercel.json` — Vercel static config

## Run locally
Just open `index.html` in a browser, or serve the folder:
```bash
npx serve .
```

## Deploy to Vercel (via GitHub)

1. **Create the GitHub repo and push** (from this folder):
   ```bash
   git remote add origin https://github.com/<your-username>/philippe-shangti.git
   git branch -M main
   git push -u origin main
   ```
   (If you don't have the repo yet, create it on github.com first — empty, no README.)

2. **Import into Vercel:**
   - Go to https://vercel.com/new
   - Select your GitHub repo `philippe-shangti`
   - Framework Preset: **Other** (it's a static site)
   - Build Command: *(leave empty)*
   - Output Directory: *(leave empty / root)*
   - Click **Deploy**

That's it — Vercel serves `index.html` from the root. Every push to `main` redeploys automatically.

## Notes
- Artwork images load directly from `philippeshangti.com`. If you want a fully
  self-contained build, the 301 originals can be downloaded into a local `/assets`
  folder and the URLs swapped to relative paths.
- All works shown courtesy of the artist's studio.
