// Checks the landing page against its publication rules. No dependencies.
//   node scripts/check-site.mjs
// - required identity lines are present; links go only to the specification, docs and GitHub organisation;
// - no third-party resources (scripts, fonts, images, trackers) and no inline script;
// - no adoption statistics, partners, testimonials, certifications or production/conformance claims;
// - the experimental warning and the "nothing on npm" statement stay on the page.
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const site =
  process.argv[2] ??
  join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const html = readFileSync(join(site, "index.html"), "utf8");
const css = readFileSync(join(site, "styles.css"), "utf8");
const text = html
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ")
  .trim();
const problems = [];
const must = (cond, msg) => cond || problems.push(msg);

for (const s of [
  "Tiwizi Protocol",
  "ⵜⵉⵡⵉⵣⵉ",
  "Founded in Morocco. Built for the world.",
  "Experimental.",
  "nothing is on npm",
  "independent security audit",
])
  must(text.includes(s), `required text missing: ${s}`);

const ALLOWED_LINKS = new Set([
  "https://github.com/TiwiziProtocol",
  "https://github.com/TiwiziProtocol/tiwizi-spec",
  "https://github.com/TiwiziProtocol/docs",
  "styles.css",
]);
for (const m of html.matchAll(/\b(?:href|src|action)="([^"]*)"/g))
  must(ALLOWED_LINKS.has(m[1]), `link or resource not allowed: ${m[1]}`);
for (const m of [
  "https://github.com/TiwiziProtocol/tiwizi-spec",
  "https://github.com/TiwiziProtocol/docs",
  'href="https://github.com/TiwiziProtocol"',
])
  must(html.includes(m), `required link missing: ${m}`);
must(
  !/<script|<iframe|<img|<object|<embed/i.test(html),
  "no scripts, frames or images",
);
must(
  !/@import|url\(/i.test(css),
  "stylesheet must not load external resources",
);

const FORBIDDEN = [
  [
    /\d[\d,.]*\s*(?:\+|k\b|%|volunteers|organi[sz]ations|users|downloads|credentials issued|countries)/i,
    "statistic",
  ],
  [/\bpartners?\b|\bpartnership\b|\bsponsor/i, "partner claim"],
  [
    /\btestimonial|\btrusted by\b|\bused by\b|\bloved by\b|“|”/i,
    "testimonial or adoption claim",
  ],
  [/\bcertified\b|\bcompliant\b|\baccredited\b/i, "certification claim"],
  [
    /\bproduction[- ]ready\b|\benterprise[- ]grade\b|\bbattle[- ]tested\b|\bsecure by design\b/i,
    "readiness claim",
  ],
  [/\bW3C[- ]conformant\b|\bconforms to\b/i, "conformance claim"],
  [
    /\bnpm (?:install|i|add)\b|\bnpx\b/i,
    "install instruction for an unpublished package",
  ],
];
for (const [re, what] of FORBIDDEN) {
  const m = re.exec(text);
  // "A W3C conformance claim or any certification" is in the "Does not exist yet" list.
  must(!m, `${what}: "${m?.[0]}"`);
}
must(
  readdirSync(site).sort().join(",") === "index.html,styles.css",
  "site/ holds only index.html and styles.css",
);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("site check: identity, links, resources and claims OK");
