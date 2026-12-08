// npm run art: generates every drawing under public/art/ and src/app/art.json. Deterministic.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const out = path.join(root, "public/art");
fs.mkdirSync(out, { recursive: true });
const only = process.argv[2]; // optional: "specimen", "detail", "wordmark", "sword" or "photos"
const assert = (ok, msg) => { if (!ok) { console.error("FAIL", msg); process.exitCode = 1; } };

const BUDGET = { "specimen-1280.svg": 130, "specimen-720.svg": 110, "specimen-390.svg": 90, "detail.svg": 120, "wordmark-1280.svg": 60, "wordmark-390.svg": 60, "sword.svg": 20, "sword-sm.svg": 20, "unstained.svg": 70 };

function write(name, text) {
  fs.writeFileSync(path.join(out, name), text);
  const gz = zlib.gzipSync(text).length / 1024;
  const sha = crypto.createHash("sha256").update(text).digest("hex");
  console.log(`${name.padEnd(20)} ${(text.length / 1024).toFixed(0).padStart(5)} KB raw ${gz.toFixed(1).padStart(6)} KB gz  ${sha}`);
  if (BUDGET[name]) assert(gz <= BUDGET[name], `${name} is ${gz.toFixed(1)} KB gzip, budget ${BUDGET[name]} KB`);
}

function checkCounts(name, counts) {
  for (const [c, { N, n }] of Object.entries(counts)) assert(Math.abs(n - N) <= 0.15 * N, `${name} ${c}: ${n} dots vs N ${N}`);
}

if (!only || only === "specimen") {
  const { buildSpecimen, sourceRect } = await import("./specimen.mjs");
  for (const s of [
    { file: "specimen-1280.svg", width: 1280, pitch: { E: 1.5, H: 2.0, R: 2.0 }, rMin: 0.55, rMax: 1.3 },
    { file: "specimen-720.svg", width: 720, pitch: { E: 1.3, H: 1.7, R: 1.7 }, rMin: 0.5, rMax: 1.1 },
    { file: "specimen-390.svg", width: 358, pitch: { E: 1.1, H: 1.4, R: 1.4 }, rMin: 0.45, rMax: 0.9 },
  ]) {
    const { svg, dots, counts } = await buildSpecimen(s);
    assert(dots.every((d) => d.x >= 0 && d.x <= 1500 && d.y >= 0 && d.y <= 500), `${s.file}: dot outside the slide`);
    assert(dots.every((d) => d.inMask), `${s.file}: dot outside the tissue outline (${dots.filter((d) => !d.inMask).length})`);
    checkCounts(s.file, counts);
    write(s.file, svg);
  }
  const { buildUnstained } = await import("./specimen.mjs");
  const u = buildUnstained({ width: 1440, pitch: 4.6, rMin: 0.5, rMax: 1.25 });
  checkCounts("unstained.svg", u.counts);
  assert(u.dots.every((d) => d.x >= 0 && d.x <= 1500 && d.y >= 0 && d.y <= u.h), "unstained.svg: dot outside the field");
  write("unstained.svg", u.svg);
  fs.writeFileSync(path.join(root, "src/app/art.json"), JSON.stringify({ source: sourceRect() }, null, 2) + "\n");
}
if (!only || only === "detail") {
  const { buildDetail } = await import("./detail.mjs");
  const { svg, dots, counts } = await buildDetail();
  assert(dots.every((d) => d.x >= 0 && d.x <= 800 && d.y >= 0 && d.y <= 800), "detail: dot outside the field");
  checkCounts("detail.svg", counts);
  write("detail.svg", svg);
}
if (!only || only === "wordmark") {
  const { buildWordmark } = await import("./wordmark.mjs");
  for (const [file, width, pitch, r] of [["wordmark-1280.svg", 1280, 4.5, 1.15], ["wordmark-390.svg", 358, 2.6, 0.75]]) {
    const { svg, dots, counts, height } = await buildWordmark({ fontfile: path.join(root, "public/fonts/AvenirNextLTProDemi.otf"), width, pitch, r });
    assert(dots.every((d) => d.x >= 0 && d.x <= width && d.y >= 0 && d.y <= height), `${file}: dot outside the mark`);
    checkCounts(file, counts);
    write(file, svg);
  }
}
if (!only || only === "sword") {
  const { buildSword } = await import("./sword.mjs");
  for (const [file, o] of [
    ["sword.svg", { scale: 1, wk: 1, dotR: 0.8, dots: 260 }],
    ["sword-sm.svg", { scale: 2.8, wk: 2, dotR: 1.8, dots: 50 }],
  ]) {
    const { svg, count } = buildSword(o);
    assert(count > 0.8 * o.dots && count < 1.2 * o.dots, `${file}: ${count} pommel dots vs ${o.dots}`);
    write(file, svg);
  }
}
if (!only || only === "photos") {
  const { buildPhotos } = await import("./photos.mjs");
  for (const f of await buildPhotos(root)) {
    const m = await (await import("sharp")).default(f).metadata();
    assert(m.width && m.height, `${f}: unreadable`);
    console.log(`${path.relative(root, f).padEnd(40)} ${m.width}x${m.height} ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
  }
}
