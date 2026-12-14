#!/usr/bin/env node
/* ==========================================================================
   Kopiert CSS, Script, Schriften und Bilder aus der Demo ins WordPress-Child-Theme.
   Die Demo bleibt die einzige Quelle: Änderungen immer in demo/css bzw. demo/js
   machen und danach dieses Skript ausführen (läuft auch automatisch am Ende von build.js).

   Aufruf:  node build/sync-theme.js

   Nicht überschrieben wird assets/css/wp-blocks.css (WordPress-spezifisch, nur im Theme).
   ========================================================================== */
const fs = require("fs");
const path = require("path");

const DEMO = path.join(__dirname, "..");
const THEME = path.join(DEMO, "wordpress", "theme", "handundwerk");
const HEADER = "/* Automatisch kopiert aus demo/ durch build/sync-theme.js – hier nicht bearbeiten. */\n";

const copy = (from, to, transform) => {
  const src = path.join(DEMO, from);
  const dest = path.join(THEME, to);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (transform) fs.writeFileSync(dest, transform(fs.readFileSync(src, "utf8")));
  else fs.copyFileSync(src, dest);
  console.log("  →", to);
};

// CSS: Schriften lädt im Theme die theme.json, daher @font-face aus tokens.css entfernen
const stripFontFace = (css) => css.replace(/@font-face\s*\{[^}]*\}\s*/g, "");
copy("css/tokens.css", "assets/css/tokens.css", (css) => HEADER + stripFontFace(css));
for (const name of ["base", "components", "pages"]) {
  copy(`css/${name}.css`, `assets/css/${name}.css`, (css) => HEADER + css);
}

// Script
copy("js/main.js", "assets/js/main.js", (js) => HEADER + js);

// Schriften
for (const font of fs.readdirSync(path.join(DEMO, "assets", "fonts"))) {
  copy(`assets/fonts/${font}`, `assets/fonts/${font}`);
}

// Bilder, die Vorlagen und Template-Parts direkt verwenden.
// Alle übrigen Fotos gehören in WordPress in die Mediathek, nicht ins Theme.
for (const img of ["logo.png", "img_4618.jpeg", "gutschein.png", "stempelkarte.png", "img_4815.jpeg"]) {   // letzte drei: Muster „Startseite: Gutschein & Co.“
  copy(`assets/images/${img}`, `assets/images/${img}`);
}

console.log("\nTheme-Dateien aktualisiert.");
