import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = dirname(fileURLToPath(import.meta.url));

async function read(name) {
  return await readFile(join(ROOT, name), "utf8");
}

function idsIn(html) {
  return [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
}

function linkHrefsIn(html) {
  return [...html.matchAll(/<a\s+[^>]*href="([^"]+)"[^>]*>/gi)].map((m) => m[1]);
}

test("index.html exists and is readable", async () => {
  const html = await read("index.html");
  assert.ok(html.length > 0);
});

test("index.html has lang, charset, viewport", async () => {
  const html = await read("index.html");
  assert.ok(/<html[^>]*lang="en"/i.test(html));
  assert.ok(/<meta[^>]*charset="utf-8"/i.test(html));
  assert.ok(/<meta[^>]*viewport/i.test(html));
});

test("index.html links style.css and print.css", async () => {
  const html = await read("index.html");
  assert.ok(/<link[^>]*href="style\.css"/i.test(html));
  assert.ok(/<link[^>]*href="print\.css"[^>]*media=["']print["']/i.test(html));
});

test("print.css exists and is a print stylesheet", async () => {
  const css = await read("print.css");
  assert.ok(css.includes("@media print"));
});

test("all required sections are present", async () => {
  const html = await read("index.html");
  const ids = idsIn(html);
  const required = [
    "hours",
    "rules",
    "donations",
    "lost-books",
    "charter",
    "wish-list",
    "map",
    "volunteer-shifts",
    "book-care",
  ];
  for (const id of required) {
    assert.ok(ids.includes(id), `missing section with id "${id}"`);
  }
});

test("page has a main heading and section headings", async () => {
  const html = await read("index.html");
  assert.ok(/<h1[^>]*>/i.test(html));
  const h2Count = (html.match(/<h2[^>]*>/gi) || []).length;
  assert.ok(h2Count >= 8, `expected at least 8 h2 headings, found ${h2Count}`);
});

test("all internal anchor links resolve to existing ids", async () => {
  const html = await read("index.html");
  const ids = new Set(idsIn(html));
  const hrefs = linkHrefsIn(html);
  for (const href of hrefs) {
    if (href.startsWith("#")) {
      assert.ok(ids.has(href.slice(1)), `dangling link to #${href.slice(1)}`);
    }
  }
});

test("LICENSE exists with exact Asdale Dynamics copyright line", async () => {
  const license = await read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE missing exact copyright line",
  );
  assert.ok(/MIT License/i.test(license));
});

test("README exists with Usage section and copy-paste commands", async () => {
  const readme = await read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README missing Usage section");
  assert.ok(/```/s.test(readme), "README missing code block with commands");
  assert.ok(/Asdale Dynamics, LLC/i.test(readme));
});
