// Genera public/CV_Marco_Huaman.pdf a partir de src/data/cv.js
// Uso: npm run cv   (necesita Microsoft Edge o Google Chrome instalado)

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  profile, summary, jobs, personalProjects, stack, education,
} from "../src/data/cv.js";

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const short = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const contact = [
  profile.location.split("·")[0].trim(),
  profile.phone,
  `<a href="mailto:${profile.email}">${profile.email}</a>`,
].join('<span class="sep">|</span>');

const links = [
  profile.website && `<a href="${profile.website}">${short(profile.website)}</a>`,
  `<a href="${profile.links.github}">${short(profile.links.github)}</a>`,
  `<a href="${profile.links.linkedin}">${short(profile.links.linkedin)}</a>`,
].filter(Boolean).join('<span class="sep">|</span>');

const experience = jobs.map((job) => `
  <div class="job">
    <div class="row">
      <h3>${esc(job.role)} <span class="at">· ${esc(job.company)}</span></h3>
      <span class="date">${esc(job.when)}</span>
    </div>
    <ul>
      ${job.items.map((it) => `<li><b>${esc(it.title)}:</b> ${esc(it.cv || it.body)}</li>`).join("")}
    </ul>
  </div>`).join("");

const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8" />
<title>CV ${esc(profile.firstName)} ${esc(profile.lastName)}</title>
<style>
  @page { size: A4; margin: 10mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Segoe UI", Arial, Helvetica, sans-serif; font-size: 9.1pt; line-height: 1.32; color: #1c1c1a; }
  a { color: inherit; text-decoration: none; }
  header { border-bottom: 2px solid #1c1c1a; padding-bottom: 6pt; margin-bottom: 4pt; }
  h1 { margin: 0; font-size: 20pt; letter-spacing: -0.3pt; line-height: 1.1; }
  h1 span { color: #e2501a; }
  .role { margin: 2pt 0 5pt; font-size: 11pt; font-weight: 600; color: #444; }
  .contact { font-size: 8.8pt; color: #333; }
  .sep { margin: 0 6pt; color: #aaa; }
  h2 { font-size: 9.4pt; text-transform: uppercase; letter-spacing: 0.3pt; color: #e2501a;
       margin: 8.5pt 0 4pt; padding-bottom: 2pt; break-after: avoid; border-bottom: 1px solid #ddd; }
  p { margin: 0; }
  .job { margin-bottom: 5pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
  h3 { margin: 0 0 2pt; font-size: 10.2pt; }
  .at { font-weight: 400; color: #444; }
  .date { font-size: 8.8pt; color: #555; white-space: nowrap; }
  ul { margin: 0; padding-left: 13pt; }
  li { margin-bottom: 1.6pt; }
  li::marker { color: #e2501a; }
  .skills { display: grid; grid-template-columns: 42mm 1fr; gap: 1pt 8pt; break-inside: avoid; }
  .skills dt { font-weight: 600; }
  .skills dd { margin: 0; }
</style></head>
<body>
  <header>
    <h1>${esc(profile.firstName.toUpperCase())} ${esc(profile.lastName.toUpperCase())}</h1>
    <p class="role">${esc(profile.role)}</p>
    <p class="contact">${contact}</p>
    <p class="contact">${links}</p>
  </header>

  <h2>Perfil</h2>
  <p>${esc(summary)} Trabajo con Node.js, Vue y React, y con bases de datos como SQL Server y PostgreSQL; tengo experiencia integrando sistemas con SAP Business One.</p>

  <h2>Experiencia laboral</h2>
  ${experience}

  <h2>Formación</h2>
  <div class="job">
    <div class="row">
      <h3>${esc(education.degree)} en ${esc(education.title)} <span class="at">· ${esc(education.school)}</span></h3>
      <span class="date">${esc(education.when)}</span>
    </div>
    <ul>${education.points.map((p) => `<li>${esc(p)}.</li>`).join("")}</ul>
  </div>

  <h2>Proyectos personales</h2>
  <ul>${personalProjects.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>

  <h2>Habilidades técnicas</h2>
  <dl class="skills">
    ${stack.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}.</dd>`).join("")}
  </dl>
</body></html>`;

// Busca un navegador para imprimir el PDF
const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No encontré Edge ni Chrome. Define CHROME_PATH con la ruta del navegador.");
  process.exit(1);
}

const dir = mkdtempSync(join(tmpdir(), "cv-"));
const htmlPath = join(dir, "cv.html");
writeFileSync(htmlPath, html, "utf8");
const out = resolve("public", profile.cv);

execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--user-data-dir=${join(dir, "profile")}`,
  `--print-to-pdf=${out}`,
  pathToFileURL(htmlPath).href,
], { stdio: "ignore" });

if (process.argv.includes("--html")) writeFileSync(resolve("cv-preview.html"), html, "utf8");
rmSync(dir, { recursive: true, force: true });
console.log(`CV generado: ${out}`);
