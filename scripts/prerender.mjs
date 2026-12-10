// Post-build pre-rendering (free, no headless browser).
// For each notes route it writes a static HTML file into dist/ that already
// contains the real SEO content (title, meta, headings, subject names) so
// Google indexes it immediately. The React app still boots and takes over on
// load. Runs automatically after `vite build`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { semesters } from "../src/data/notes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "..", "dist");
const SITE = "https://tirupati-535.github.io/Updated-Portfolio"; // TODO: replace with your live website link after you deploy

const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Shared crawlable content block (all semesters + subjects) so every notes URL
// ships real text. Screen-reader/SEO friendly; React replaces it on hydration.
function contentHtml(focusSlug) {
  const semBlocks = semesters
    .map((sem) => {
      const items = sem.subjects
        .map((s) => `<li>${esc(s.code)} — ${esc(s.title)}</li>`)
        .join("");
      const soon = sem.comingSoon ? " (Coming Soon)" : "";
      return `<section><h2>${esc(sem.title)}${soon}</h2><ul>${items}</ul></section>`;
    })
    .join("");
  return `<div id="root"><main>
    <h1>GyaanVault — Data Analytics &amp; Data Science Notes</h1>
    <p>Free, interview-ready notes on SQL, Python, MS Excel, Power BI, Tableau,
    Statistics and Probability, Machine Learning and Deep Learning, each ending with
    the most-asked interview questions. Prepared by a B.Tech AI &amp; Data Science student.</p>
    ${semBlocks}
  </main></div>`;
}

function pageMeta(title, description, canonical) {
  return { title, description, canonical };
}

const routes = [
  {
    out: "notes/index.html",
    ...pageMeta(
      "Data Analytics & Data Science Interview Notes (Free) | GyaanVault",
      "Free, interview-ready notes for Data Analytics and Data Science: SQL, Python, Excel, Power BI, Tableau, Statistics and Probability, Machine Learning and Deep Learning — each with interview questions.",
      `${SITE}/notes`
    ),
    focus: null,
  },
  ...semesters.map((sem) => ({
    out: `notes/${sem.slug}/index.html`,
    ...pageMeta(
      `${sem.title} Interview Notes | GyaanVault`,
      `Free, interview-ready ${sem.title} notes — ${sem.subjects
        .map((s) => s.title)
        .slice(0, 4)
        .join(", ")} and more, with interview questions. View & download.`,
      `${SITE}/notes/${sem.slug}`
    ),
    focus: sem.slug,
  })),
];

let count = 0;
for (const r of routes) {
  let html = template;
  // swap <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`);
  // swap meta description
  html = html.replace(
    /<meta\s+name="description"[^>]*>/,
    `<meta name="description" content="${esc(r.description)}" />`
  );
  // add canonical (before </head>)
  html = html.replace(
    "</head>",
    `  <link rel="canonical" href="${r.canonical}" />\n  </head>`
  );
  // inject crawlable content into #root
  html = html.replace(/<div id="root">\s*<\/div>/, contentHtml(r.focus));

  const outPath = path.join(DIST, r.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf8");
  count++;
  console.log("✓ prerendered", r.out);
}
console.log(`\nPre-rendered ${count} notes routes into dist/`);
