// Proves the site check rejects what it must reject (it cannot pass vacuously).
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = (dir) =>
  spawnSync(process.execPath, [join(root, "scripts/check-site.mjs"), dir], {
    encoding: "utf8",
  });
function variant(edit) {
  const dir = mkdtempSync(join(tmpdir(), "tiwizi-site-"));
  copyFileSync(join(root, "site/styles.css"), join(dir, "styles.css"));
  writeFileSync(
    join(dir, "index.html"),
    edit(readFileSync(join(root, "site/index.html"), "utf8")),
  );
  return dir;
}

test("the committed page passes", () => {
  const r = check(join(root, "site"));
  assert.equal(r.status, 0, r.stderr);
});

const BAD = {
  "adoption statistic": (h) =>
    h.replace("</main>", "<p>Trusted by 10,000 volunteers</p></main>"),
  "partner claim": (h) => h.replace("</main>", "<p>Our partners</p></main>"),
  "certification claim": (h) =>
    h.replace("</main>", "<p>Certified secure</p></main>"),
  "unlisted link": (h) =>
    h.replace("</nav>", '<a href="https://example.org">x</a></nav>'),
  "third-party script": (h) =>
    h.replace(
      "</body>",
      '<script src="https://cdn.example/t.js"></script></body>',
    ),
  "missing experimental warning": (h) => h.replaceAll("Experimental.", ""),
  "missing identity line": (h) =>
    h.replace("Founded in Morocco. Built for the world.", ""),
  "install instruction": (h) =>
    h.replace("</main>", "<p>npm install @volunteer-protocol/sdk</p></main>"),
};
for (const [name, edit] of Object.entries(BAD))
  test(`rejects: ${name}`, () => {
    assert.notEqual(check(variant(edit)).status, 0);
  });
