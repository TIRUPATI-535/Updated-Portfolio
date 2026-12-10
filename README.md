# Tirupati Kundagir — Data Analyst Portfolio

Personal portfolio built with **React + Vite + Tailwind CSS** (glassmorphism, dark/light mode,
framer-motion animations, typing hero effect and a live GitHub dashboard).

## Sections
Hero · GyaanVault Notes banner · About · Skills · Projects · Certifications · Education · Achievements · GitHub Stats · Blog · Contact

Plus a separate **Notes Section** page at `/notes` (study material PDFs in `public/study-material/`, listed in `src/data/notes.js`).

## Edit your information
Almost everything lives in **`src/data/profile.js`**. Search for `TODO` to find details
that still need filling in (location, years, polytechnic name, project repo links, skill levels).

- **Photo:** save your headshot as `public/profile.jpg` (until then your initials are shown).
- **Resume:** `public/resumes/Tirupati-Kundagir-Data-Analyst.pdf` (replace the file to update).
- **SEO:** meta tags in `index.html`. After deploying, replace `https://your-portfolio-url.vercel.app` in `src/pages/NotesPage.jsx` and `scripts/prerender.mjs` with your live link.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build      # output in /dist
npm run preview
```

## Deploy (Vercel)
Push to GitHub → import the repo on https://vercel.com → Framework: Vite → Deploy.
