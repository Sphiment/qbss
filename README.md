# QBS Labs Student Studio

A dependency-free static site for individual student idea canvases. It deploys directly to Vercel with no build command or backend.

## Structure

- `index.html` — public class landing page
- `student1.html`, `student2.html`, and `student3.html` — the three individual student pages
- `styles.css` and `app.js` — shared presentation and local-only editing
- `vercel.json` — enables extension-free URLs

## Add a student

1. Copy `student1.html` to a URL-safe filename, such as `maya-chen.html`.
2. Replace `student1`, `Student One`, and `Workspace 01` in that file.
3. Add the student to the list in `index.html` with `href="/maya-chen"`.

Each student's edits are saved in their own browser using `localStorage`. Nothing is uploaded, so students should use **Export notes** to keep a portable backup.

## Run locally

Because clean URLs are a Vercel feature, the most accurate local preview is:

```bash
npx vercel dev
```

The site itself has no package dependencies. After connecting this repository in Vercel, leave the framework preset as **Other** and deploy.
