// Genera public/CV_Marco_Huaman.pdf a partir de src/data/cv.js
// Uso: npm run cv   (necesita Microsoft Edge o Google Chrome instalado)

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  profile, jobs, personalProjects, stack, education,
} from "../src/data/cv.js";

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const short = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const link = (url) => `<a href="${url}">${short(url)}</a>`;

// "Nov 2025 – Nov 2026" -> "Noviembre 2025 – Noviembre 2026"
const MESES = {
  Ene: "Enero", Feb: "Febrero", Mar: "Marzo", Abr: "Abril", May: "Mayo", Jun: "Junio",
  Jul: "Julio", Ago: "Agosto", Sep: "Septiembre", Oct: "Octubre", Nov: "Noviembre", Dic: "Diciembre",
};
const fullDate = (when) => when.replace(/\b([A-Z][a-z]{2})\b/g, (m) => MESES[m] || m);

// "Sistema de..." -> "sistema de...", sin tocar siglas como "SAP" o "API"
const lowerFirst = (t) => (/^[A-ZÁÉÍÓÚ][a-záéíóúñ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

const resumen =
  "Desarrollador Full Stack con experiencia en sistemas web y móviles para empresas y entidades públicas. " +
  "Trabajo con Node.js, Vue y React, y con bases de datos como SQL Server y PostgreSQL. " +
  "He llevado proyectos de punta a punta, desde la reunión con el cliente y el análisis de flujos hasta el despliegue y el soporte. " +
  "He hecho desde sistemas de preventa integrados con SAP y de mantenimiento hasta plataformas de fiscalización, asistencia y monitoreo de cámaras.";

const experiencia = jobs.map((job) => `
  <div class="block">
    <div class="row"><b>${esc(job.role)} | ${esc(job.company)}</b><span>${esc(fullDate(job.when))}</span></div>
    <ul>${job.items.map((it) => `<li>${esc(it.title)}: ${esc(lowerFirst(it.cv || it.body))}</li>`).join("")}</ul>
  </div>`).join("");

const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8" />
<title>CV ${esc(profile.firstName)} ${esc(profile.lastName)}</title>
<style>
  @page { size: A4; margin: 12mm 15mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Arial, "Liberation Sans", Helvetica, sans-serif; font-size: 9.5pt; line-height: 1.28; color: #000; }
  a { color: inherit; text-decoration: none; }
  header { text-align: center; margin-bottom: 4pt; }
  h1 { margin: 0; font-size: 17pt; font-weight: 700; letter-spacing: 0.2pt; }
  .role { margin: 1pt 0; font-size: 11pt; }
  .contact { margin: 0; font-size: 9pt; }
  h2 { margin: 7pt 0 3pt; padding-bottom: 1pt; border-bottom: 1.3px solid #000; font-size: 10.5pt; font-weight: 700; text-transform: uppercase; break-after: avoid; }
  p { margin: 0; }
  .block { margin-bottom: 3pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 10pt; }
  .row span { white-space: nowrap; }
  ul { margin: 1pt 0 0; padding-left: 15pt; list-style: disc; }
  li { margin-bottom: 0.6pt; padding-left: 1pt; }
  li::marker { font-size: 8pt; }
</style></head>
<body>
  <header>
    <h1>${esc(profile.firstName.toUpperCase())} ${esc(profile.lastName.toUpperCase())}</h1>
    <p class="role">${esc(profile.role)}</p>
    <p class="contact">Lima, Perú | Celular: ${esc(profile.phone.replace(/^\+51\s*/, ""))} | Correo: <a href="mailto:${profile.email}">${profile.email}</a></p>
    <p class="contact">${profile.website ? `Portafolio: ${link(profile.website)} | ` : ""}GitHub: ${link(profile.links.github)}</p>
    <p class="contact">LinkedIn: ${link(profile.links.linkedin)}</p>
  </header>

  <h2>Resumen profesional</h2>
  <p>${esc(resumen)}</p>

  <h2>Experiencia laboral</h2>
  ${experiencia}

  <h2>Proyectos personales</h2>
  <ul>${personalProjects.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>

  <h2>Habilidades técnicas</h2>
  <ul>${stack.map(([k, v]) => `<li>${esc(k)}: ${esc(v)}.</li>`).join("")}</ul>

  <h2>Educación</h2>
  <div class="block">
    <div class="row"><b>${esc(education.degree)} en ${esc(education.title)} | ${esc(education.school)}</b><span>${esc(education.when)}</span></div>
    <ul>${education.points.map((p) => `<li>${esc(p)}.</li>`).join("")}</ul>
  </div>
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

rmSync(dir, { recursive: true, force: true });
console.log(`CV generado: ${out}`);
