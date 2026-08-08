# QBS Labs Student Projects

A dependency-free gallery of eight distinct student websites. It deploys directly to Vercel with no build command or backend.

## Structure

- `index.html` — public project directory
- `dawaei.html`, `nat.html`, `mahertravel.html`, `aya.html`, `mhd.html`, `archtis.html`, `layan-halis.html`, and `fitplug.html` — individual project sites
- `021.html` — Module 02.1 "Build Your AI Radar": a questionnaire that calls the DeepSeek API from the browser and returns a filled personal AI briefing prompt plus an AI Radar card. Self-contained (own styles, own script, inline QR for `/021`). The API key is hard-coded in the file by design — it is a classroom key, treat it as public and rotate it after the workshop.
- `styles.css` — eight distinct responsive visual systems
- `vercel.json` — enables extension-free URLs

## Run locally

Because clean URLs are a Vercel feature, the most accurate local preview is:

```bash
npx vercel dev
```

The site itself has no package dependencies. After connecting this repository in Vercel, leave the framework preset as **Other** and deploy.
