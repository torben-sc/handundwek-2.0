#!/usr/bin/env node
/* ==========================================================================
   Mini-Generator: liest data/*.json, rendert Seiten aus build/pages/*.js
   und schreibt statische HTML-Dateien in den demo-Ordner.
   Aufruf:  node build/build.js   (keine Abhängigkeiten nötig)
   ========================================================================== */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const readJson = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "data", f), "utf8"));

const ctx = {
  site: readJson("site.json"),
  stores: readJson("stores.json"),
  events: readJson("events.json"),
  specials: readJson("specials.json"),
  faq: fs.existsSync(path.join(ROOT, "data", "faq.json")) ? readJson("faq.json") : []
};

// Store-Menü fürs Buchen: Optionen je Event/Special einmal berechnen
const c = require("./components");
ctx.events.forEach((e) => (e.bookingOptions = c.bookingOptions(e.slug, e.bookingServices, e.stores, ctx.stores)));
ctx.specials.forEach((s) => (s.bookingOptions = c.bookingOptions(s.slug, s.bookingServices, s.stores, ctx.stores, { direct: true })));

const pageDir = path.join(__dirname, "pages");
const pageModules = fs.readdirSync(pageDir).filter((f) => f.endsWith(".js")).sort();

let count = 0;
for (const file of pageModules) {
  const render = require(path.join(pageDir, file));
  const out = render(ctx); // → [{ file, html }]
  for (const page of [].concat(out)) {
    fs.writeFileSync(path.join(ROOT, page.file), page.html);
    count++;
    console.log("  ✓", page.file);
  }
}
console.log(`\n${count} Seiten erzeugt.\n`);

// CSS, Script und Schriften ins WordPress-Child-Theme übernehmen
require("./sync-theme.js");
