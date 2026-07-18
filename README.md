# QBS Labs Student Projects

A dependency-free gallery of eight distinct student websites. It deploys directly to Vercel with no build command or backend.

## Structure

- `index.html` — public project directory
- `dawaei.html`, `nat.html`, `mahertravel.html`, `aya.html`, `mhd.html`, `archtis.html`, `layan-halis.html`, and `fitplug.html` — individual project sites
- `styles.css` — eight distinct responsive visual systems
- `vercel.json` — enables extension-free URLs

## Run locally

Because clean URLs are a Vercel feature, the most accurate local preview is:

```bash
npx vercel dev
```

The site itself has no package dependencies. After connecting this repository in Vercel, leave the framework preset as **Other** and deploy.
