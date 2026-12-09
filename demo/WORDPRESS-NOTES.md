# WordPress-Umsetzung – Notizen

Der Prototyp ist so gebaut, dass er sich als **Block-Theme** (Full Site Editing) mit zwei Custom Post Types umsetzen lässt.

Grundprinzip:
- `data/*.json` beschreibt die pflegbaren Felder.
- `build/components.js` beschreibt die Bausteine. Daraus werden Patterns und Template-Parts.
- `css/tokens.css` liefert die Design-Tokens. Sie kommen in die `theme.json`.

Empfohlener Aufbau:
- eigenes schlankes Block-Theme, z. B. als Child-Theme von Twenty Twenty-Five oder komplett eigen
- **ACF** (Advanced Custom Fields) für die Felder
- ein Formular-Plugin, z. B. WPForms, Fluent Forms oder Contact Form 7
- das bestehende bzw. gewünschte Buchungssystem

---

## 1. Design-Tokens → `theme.json`

| tokens.css | theme.json |
|---|---|
| `--color-*` (bordeaux, blush, sand, cream, orange-strong …) | `settings.color.palette` (slug = Name ohne `--color-`) |
| `--font-heading`, `--font-body` + `@font-face` (woff2 in `assets/fonts/`) | `settings.typography.fontFamilies` mit `fontFace` (selbst gehostet, kein Google-CDN) |
| `--fs-xs` … `--fs-3xl` (inkl. `clamp()`) | `settings.typography.fontSizes` (fluid-Werte übernehmen) |
| `--space-1` … `--space-9`, `--space-section` | `settings.spacing.spacingSizes` |
| `--container-max` (1280px), `--container-narrow` | `settings.layout.wideSize` / `contentSize` |
| `--radius-*`, `--shadow-*` | `settings.custom.radius` / `settings.shadow.presets` |
| Button-Stile (`.btn--primary`, `--outline`, `--accent` …) | `styles.elements.button` + Block-Styles für `core/button` |
| Breakpoints 600 / 900 / 1100 / 1280 | bleiben im Theme-CSS (theme.json kennt keine Breakpoints) |

---

## 2. Template-Parts (global)

| Prototyp | WordPress |
|---|---|
| `announcementBar()` | Template-Part `announcement-bar`. Text, Kurztext für Mobil und Link als Theme-Option (ACF Options Page) |
| `siteHeader()` inkl. Stores-Dropdown und Mobile-Menü | Template-Part `header`. Navigation-Block, Submenü „Stores“, Buttons „Kontakt“ und „Buchen“ als feste Buttons |
| `siteFooter()` | Template-Part `footer`. Über-uns-Kurztext, E-Mail, Social-Icons-Block, Menü „Rechtliches“ |

**Menüs:**
- **Hauptmenü:** Stores (mit 4 Stores und Übersicht), Events & Specials, Gutscheine, FAQ & Ablauf
- **Rechtliches:** Impressum, Datenschutz

---

## 3. Custom Post Type „Store“ (`store`)

Quelle: `data/stores.json`. Archiv: `/stores/` (= `stores.html`). Single-Template: `store-*.html`.

| Feld | Typ (ACF) | Hinweis |
|---|---|---|
| `name` | Titel | „Store Soest“ |
| `slug` | Slug | wird für `?store=` in Buchung, FAQ und Kontakt genutzt |
| `city` | Text | Kurzname in Filtern und Kacheln |
| `shortInfo` | Textarea | Kachel und Kopfbereich |
| `description` | WYSIWYG | „Gut zu wissen“ |
| `image`, `imageAlt` | Beitragsbild | Alt-Text in der Mediathek pflegen |
| `address.street / zip / city` | Gruppe | |
| `mapsUrl` | URL | „Route planen“. Die Karte selbst nur mit Consent (Google Maps) |
| `bookingServiceId` | Text | RequestHub-Service „Keramik bemalen“ dieses Stores, für `/buchen/?store=` |
| `email`, `phone` | E-Mail, Text | |
| `openingHours` | Repeater: `day`, `dayLong`, `slots` (Repeater Text) | leere `slots` = geschlossen. Das JS markiert „heute“ |
| `hoursNote` | Text | z. B. Hinweis auf Google Maps |
| `parking`, `accessibility` | Textarea | Infokarten |
| `features` | Repeater/Checkbox | Chips |
| `hasKurgaesteSpecial` | True/False | blendet den Bereich „Kurgäste-Special“ ein (nur Bad Sassendorf) |
| `isPlaceholder` | True/False | nur Prototyp, entfällt |

Auf der Store-Seite werden automatisch gezogen:
- **passende Events:** Query auf Events, deren Feld `stores` den Store enthält
- **FAQ-Teaser:** Fragen mit diesem Store, danach allgemeine Fragen

---

## 4. Custom Post Type „Event“ (`event`)

Quelle: `data/events.json`. Archiv: `events.html`. Single-Template: `event-*.html`.

| Feld | Typ (ACF) | Hinweis |
|---|---|---|
| `title`, `slug` | Titel, Slug | |
| `category` | Taxonomie `event_kategorie` | `special` (Specials & Workshops) / `anlass` (Feiern & Anlässe). Steuert den Filter |
| `categoryLabel` | Text oder Term-Name | Etikett auf der Kachel (Special, Workshop, Anlass) |
| `teaser` | Textarea | Kachel + Intro |
| `description` | WYSIWYG | „Darum geht’s“ |
| `image`, `imageAlt` | Beitragsbild | |
| `price`, `priceNote` | Text | „10 € p. P.“ / „zzgl. Keramik …“ |
| `duration`, `groupSize`, `dates` | Text | Faktenliste |
| `includes` | Repeater | „Das ist inklusive“ |
| `stores` | Beziehung → Store (mehrfach) | Store-Links, Store-Auswahl in der Buchung, Events auf Store-Seiten |
| `bookingType` | Auswahl `direct` / `request` | Button „Buchen“ oder „Anfragen“, Formulartext |
| `bookingUrl` | URL | RequestHub-Link des Events (`…/buchen?sv=<Service Store A>&sv=<Service Store B>`). Wird auf `/buchen/?event=<slug>` als iframe eingebettet. Die Services sind die Store-Varianten, im Formular wählt man also nur noch den Store. Leer = Hinweis + Kontakt-Link |
| `featured` | True/False | erscheint auf der Startseite |

---

## 5. Weitere Inhalte

| Inhalt | Quelle im Prototyp | WordPress |
|---|---|---|
| FAQ | `data/faq.json` (Kategorie, Frage, Antwort, Stores) | CPT `faq` mit Taxonomie `faq_kategorie` und Beziehungsfeld `stores` (leer = alle) **oder** ACF-Repeater auf der FAQ-Seite. Ausgabe als Details-Block / Accordion |
| Ablauf (4 Schritte) | `site.json → process` | Pattern „Ablauf“, genutzt auf Startseite (kompakt) und FAQ (mit Bildern) |
| Preise | `site.json → priceFacts` | Pattern „Kennzahlen“ |
| Galerie | `site.json → gallery` | Galerie-Block. `landscape: true` = auch im Startseiten-Slider |
| Über uns | `site.json → about` | normale Seite mit Pattern „Bild + Text“ |
| Gutscheine, Stempelkarte | `site.json → vouchers` | normale Seite. Online-Kauf über Shop-Link oder Gutschein-Plugin |

---

## 6. Bausteine → Gutenberg-Patterns / Blöcke

| Komponente (CSS-Klasse) | Umsetzung |
|---|---|
| `.hero` (Bild-Slider + Intro) | Pattern „Startseiten-Hero“. Slider als kleiner Custom-Block oder Cover-Block + leichtes JS. Pause-Button behalten (WCAG 2.2.2) |
| `.page-hero` | Pattern „Seitenkopf“ (Breadcrumb über Yoast/Rank Math) |
| `.detail-hero` + `.fact-list` | Teil der Single-Templates Store/Event, Felder per Block Bindings oder ACF-Blöcke |
| `.store-card`, `.store-card--compact` | ACF-Block oder Query-Loop-Variante „Store-Kachel“ |
| `.event-card`, `.event-card--compact` | Query-Loop-Variante „Event-Kachel“ |
| `.card-grid` (+ `--swipe` mobil) | Query Loop / Grid-Block mit Klasse |
| `.bento` | Pattern „Mehr entdecken“ (Gruppe aus Cover-Blöcken) |
| `.steps` | Pattern „Ablauf“ |
| `.info-card`, `.info-grid` | Gruppe-Block mit Block-Style „Infokarte“ |
| `.highlight` | Pattern „Hervorgehobener Bereich“ (Kurgäste-Special) |
| `.faq-item` / `.faq-list` | Core-Details-Block mit Block-Style. Filter nach Store per JS (`data-stores`) |
| `.filter` | kleines JS + Buttons; filtert `data-stores` bzw. `data-category` |
| `.teaser` | Media-&-Text-Block mit Block-Style |
| `.cta-band` | Pattern „Abschluss-CTA“ |
| `.stat-list` | Pattern „Kennzahlen“ |
| `.gallery-grid` | Galerie-Block (Masonry per Block-Style) |
| `.form`, `.field`, `.choice-card` | Styling für das Formular-Plugin. Die Store-Auswahlkarten als Radio-Feld mit eigenem CSS |
| `.booking`, `.booking-embed` | Buchungsseite: Kopf mit Angebotsauswahl + Rahmen um das RequestHub-iframe (Custom-HTML-Block) |
| `.notice`, `.chip`, `.btn` | Block-Styles für Absatz / Button |

---

## 7. Seitenstruktur

```
/                         Startseite (Front Page)
/stores/                  Archiv CPT store
/stores/soest/ …          Single store
/events/                  Archiv CPT event
/events/babyfussabdruck/  Single event
/buchen/                  Seite: RequestHub-iframe für alles (?store= / ?event= wählen das Formular)
/gutscheine/              Seite (#stempelkarte)
/faq/                     Seite (Ablauf, Preise, FAQ)
/galerie/                 Seite
/kontakt/                 Seite (Formular, Stores per Query)
/ueber-uns/               Seite
/impressum/, /datenschutz/
```

Redirects von den alten URLs nicht vergessen, z. B.:
- `/ablauf-preise/` → `/faq/`
- `/standorte-anfahrt/` → `/stores/`
- `/babyfussabdruecke/` → `/events/babyfussabdruck/`
- `/kurgaeste-special/` → `/events/kurgaeste-special/`
- `/ueber/` → `/ueber-uns/`
- `/reservierung/` → `/buchen/`

---

## 8. JavaScript (`js/main.js`)

Alles Vanilla und ohne Abhängigkeiten. Das Script lässt sich als ein Theme-Script übernehmen:
- Sticky-Header-Schatten, Burger-Menü, Stores-Dropdown (Maus, Tastatur, Touch)
- Accordion, Galerie-Slider, Hero-Slider mit Pause
- Filter (`data-filter`, `data-filter-key`), Vorauswahl über `?store=` und `?event=`
- „Heute geöffnet“ in Store-Kacheln
- Demo-Formulare: in WordPress entfernen, weil die Formulare dann echt sind

## 9. Offene Punkte für die Umsetzung

- **Buchungssystem = RequestHub** (`handundwerk.requesthub.de`). Es läuft schon heute für Reservierung, Events und Gutscheine.
  - Es gibt **eine** Buchungsseite `/buchen/` für Keramik bemalen und alle Events & Specials. Alle Buttons dorthin heißen „Buchen“.
  - Die Seite enthält ein RequestHub-iframe (Custom-HTML-Block). Ein kleines Script wählt die Formular-URL: `?event=<slug>` → ACF-Feld `bookingUrl` des Events, `?store=<slug>` → `…/buchen?sv=<bookingServiceId>` des Stores, ohne Parameter → Keramik bemalen in allen Stores (`…/buchen?sv=s_neuer_service_7676&sv=s_demo_group`). Ein Plugin ist nicht nötig.
  - Store-Feld `bookingServiceId` (RequestHub-Service „Keramik bemalen“ des Stores): Soest `s_neuer_service_7676`, Bad Sassendorf `s_demo_group`, Menden/Dortmund fehlen noch.
  - Gutscheine laufen über `…/gutscheine`.
  - Für den Babyfußabdruck muss in RequestHub noch ein Service angelegt werden.
  - Die iframe-Höhe ist fest (980 px, mobil 1100 px). Falls RequestHub eine automatische Höhenanpassung anbietet, diese nutzen.
- **Google Maps** nur nach Einwilligung laden (Consent-Tool ist auf der aktuellen Seite vorhanden).
- **„EventRaum Soest“** (Jakobistraße 20) steht auf der aktuellen Seite unter Standorte. Klären, ob er ein eigener Store, ein Teil von Soest oder nur ein Eventort ist.
