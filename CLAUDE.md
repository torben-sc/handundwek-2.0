# Hand und Werk – Projektregeln für Claude

Website für das Keramik-Mal-Studio **Hand und Werk** (Stores: Soest, Menden, Dortmund, Bad Sassendorf).
Antworten und Texte auf **Deutsch** (du-Form, warm, ohne Werbesprech).

## Aufbau

- `demo/` – statischer Prototyp, **die einzige Quelle** für Design, Texte, CSS und JS.
  - Daten: `demo/data/*.json` · Bausteine: `demo/build/components.js` · Seiten: `demo/build/pages/*.js`
  - Bauen: `cd demo && node build/build.js` (erzeugt 39 HTML-Seiten und kopiert CSS/JS/Schriften ins Theme)
  - Erzeugte `*.html` nie von Hand ändern, immer Daten/Bausteine ändern und neu bauen.
- `demo/wordpress/theme/handundwerk/` – Child-Theme von **Extendable** für die Live-Seite (WordPress bei IONOS).
  - `assets/css/{tokens,base,components,pages}.css` und `assets/js/main.js` sind **Kopien** (`node build/sync-theme.js`) → nie im Theme ändern.
  - Nur im Theme: `functions.php`, `theme.json`, `assets/css/wp-blocks.css`, `parts/`, `patterns/`.
- Doku: `demo/UMSETZUNGSPLAN.md` (Reihenfolge), `demo/WORDPRESS-NOTES.md` (Bausteine → Blöcke, Klassen, Plugins, Weiterleitungen), `demo/DESIGN-NOTES.md` (Designentscheidungen).

## Regeln für Markup (damit es 1:1 in WordPress-Blöcke passt)

- Nur Elemente, die Standardblöcke erzeugen: Gruppe (`div`/`section`/`article`/`header`/`footer`), Überschrift, Absatz `p`, Bild `figure > img`, Liste (`li` **ohne** Klassen), Tabelle `figure > table`, Details `details > summary`, Button.
- Script-Hooks nur über **Klassen** (`js-*`, `filter-*`), keine `data-`-Attribute. Ausnahme: Buchungsformular (Custom HTML) und Contact Form 7.
- Klickbare Kacheln: Link im Titel, `::after` streckt ihn über die Kachel; Buttons darin mit `card-action`.
- In WordPress sitzt eine Button-Klasse am Container `.wp-block-button`, nicht am Link. Nur zwei Varianten: Standard (Bordeaux) und Block-Stil `is-style-outline`. Größen = `btn--sm`/`btn--lg`.
- CSS: BEM, nur Tokens aus `tokens.css` (Tinte `#231A1B`, Wand `#FDFDFC`, Leinen `#F8F2EE`, Ton `#E8D9C5`, Bordeaux `#582A2F`, Rosé `#F2DCD8`). Keine neuen Farben. Schrift: nur *Hanken Grotesk* (lokal).

## Inhalte und Begriffe

- Navigation: Stores ▾ · Events · Specials des Monats · Gutscheine · FAQ & Ablauf · Buttons „Kontakt“ (Kontur) und „Buchen“ (Bordeaux).
- Design „Galerie“ (DESIGN-NOTES 36): weiße Wand, Text in Tinte, Bordeaux nur für Buttons, Links und den Gutschein. Bilder und Flächen eckig, rund nur Buttons/Chips. Header = schlichte weiße Leiste mit feiner Linie unten (sticky, nimmt normalen Platz ein). Abschnitte: viel Luft oben, Linie in Tinte unter der Abschnittsüberschrift. Footer weiß mit Linie in Tinte oben, keine orangen Flächen.
- Buchung: **ein Formular pro Angebot UND Store**: `buchen-<angebot>-<store>.html` (WordPress `/buchen/<angebot>-<store>/`) lädt genau einen Service (`…/buchen?sv=<ID>`). Eine Übersichtsseite `/buchen/` gibt es **nicht** mehr. Event-Kacheln, Eventseiten und Specials: Button **„Buchen“** öffnet ein **Store-Menü** (Details-Block `booking-menu`, Bausteine `bookingMenu()`/`bookingOptions()`). Keramik bemalen heißt überall **„Maltermin buchen“** (`KERAMIK_LABEL`): Header, Startseite, FAQ, Galerie und Über uns öffnen das Store-Menü (`keramikMenu()`), Store-Kacheln und Storeseiten führen direkt zur Keramik-Seite des Stores. Stores ohne Service-ID → `kontakt.html?store=<slug>` („auf Anfrage“). Specials-Menü führt direkt zu RequestHub. Service-IDs je Store: `demo/data/stores.json` (`bookingServiceId`, Keramik bemalen) und `demo/data/events.json` (`bookingServices`).
- Events vs. Specials: **Events** (`data/events.json`, Kategorien `angebot`/`anlass`) sind dauerhaft und haben eine eigene Seite plus Buchungsseite. **Specials** (`data/specials.json`) sind kurzfristige Aktionen: nur eine Kachel mit Buchen-Menü (je Store direkt zu RequestHub, `bookingServices`), keine eigene Seite. In WordPress = Beiträge der Kategorie „Specials“, ausgegeben per Abfrage-Loop. Startseite: Specials-Sektion (entfällt, wenn keins läuft) und Events-Sektion getrennt.
- Gutscheine: nur der Link „Gutschein online kaufen“ → `https://handundwerk.requesthub.de/gutscheine`.
- Kontaktformular = Contact Form 7, Vorlage `demo/wordpress/cf7-kontakt.txt`.
- **Keine Telefonnummern** (keine telefonische Erreichbarkeit), Kontakt nur per E-Mail und Formular.
- Specials heißen auf der Seite immer **„Specials des Monats“** (Adresse bleibt `/specials/`).
- Fehlende Inhalte (Menden/Dortmund, Workshop-Preis …) nie erfinden, sondern als Platzhalter kennzeichnen.

## Arbeitsweise

- Änderungen erst in der Demo, bauen, im Browser prüfen (1440 / 1280 / 768 / 390 px, kein horizontales Scrollen), dann ins Theme.
- WordPress zuerst nur **lokal** (WordPress Studio) ändern, nie direkt an der Live-Seite. Keine Zugangsdaten in Dateien oder Commits.
- Commits nur auf Anfrage.
