import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { countdownParts } from "./demo.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));

test("splits a millisecond difference into days, hours, minutes and seconds", () => {
  const ms = ((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000;
  assert.deepEqual(countdownParts(ms), { days: 2, hours: 3, minutes: 4, seconds: 5, done: false });
});

test("clamps at zero once the date has passed", () => {
  assert.deepEqual(countdownParts(-1), { days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
});

test("floors partial seconds and marks the exact moment as done", () => {
  assert.deepEqual(countdownParts(1999), { days: 0, hours: 0, minutes: 0, seconds: 1, done: false });
  assert.equal(countdownParts(0).done, true);
});

test("hero photo is a local asset used by both heroes", () => {
  const css = fs.readFileSync(path.join(here, "styles.css"), "utf8");
  assert.ok(fs.existsSync(path.join(here, "assets", "couple-blur.jpg")));
  assert.match(css, /--hero-photo: url\("assets\/couple-blur\.jpg"\)/);
  assert.match(css, /\.hero::before\s*\{/);
  assert.match(css, /\.preview-inner::before\s*\{/);
});
