# WordPress-Umsetzung – Notizen

## Ausgangslage

Die aktuelle Seite handundwerk-soest.de läuft auf IONOS. Dieses Setup bleibt:

| | |
|---|---|
| WordPress | 7.1, Apache, PHP 8.3 |
| Theme | **Extendable**, ein Block-Theme (alles im Block-Editor, kein Page-Builder) |
| Inhalte | normale Seiten aus Standardblöcken, auch jedes Event. Keine eigenen Seitentypen, keine Zusatzfelder |
| Plugins | Complianz (Cookies), Contact Form 7, Jetpack (inkl. Formulare, Boost), Ultimate FAQ, WPFront Notification Bar, WP Super Cache, Akismet |

## Ansatz in einem Satz

**Child-Theme von Extendable** mit den Farben, Schriften, dem CSS und dem Script aus diesem Prototyp. Die Seiten werden aus **Standardblöcken plus CSS-Klassen** gebaut, wiederkehrende Bausteine liegen als **Vorlagen (Block-Patterns)** bereit. Stores und Events bleiben normale Seiten, wie heute.

Bewusst **nicht**: eigene Seitentypen, ACF oder ein Page-Builder. Für 4 Stores und 9 Events lohnt sich das nicht, und das Team pflegt die Seite weiter so wie heute.

Der Prototyp ist dafür vorbereitet:
- Jeder Baustein besteht nur aus Elementen, die WordPress-Blöcke selbst erzeugen (Gruppe, Überschrift, Absatz, Bild, Liste, Tabelle, Details, Button).
- Das Script hängt nur an **CSS-Klassen**. Diese setzt man im Editor unter *Block → Erweitert → Zusätzliche CSS-Klasse(n)*.
- Das Kontaktformular hat schon das Markup von Contact Form 7.

---

## 1. Child-Theme

```
handundwerk/                 (Child-Theme, Template: extendable)
├─ style.css                 Theme-Kopf ("Template: extendable")
├─ functions.php             CSS + JS einbinden, Pattern-Kategorie, Button-Stile registrieren
├─ theme.json                Farben, Schriften, Größen, Abstände (aus css/tokens.css)
├─ assets/
│  ├─ css/                   base.css, components.css, pages.css (aus dem Prototyp)
│  ├─ js/main.js             unverändert aus dem Prototyp
│  └─ fonts/                 karla.woff2, noto-serif-display.woff2
├─ parts/                    header.html, footer.html
└─ patterns/                 eine PHP-Datei je Baustein (siehe Abschnitt 3)
```

`functions.php` bindet `tokens.css`, `base.css`, `components.css`, `pages.css` und `main.js` (mit `defer`) ein, im Frontend und im Editor (`add_editor_style`), damit die Vorschau im Editor stimmt.

Das Child-Theme wird als ZIP unter *Design → Themes → Hochladen* installiert. Am IONOS-Hosting ändert sich nichts.

### Farben, Schriften, Größen → `theme.json`

| tokens.css | theme.json |
|---|---|
| `--color-*` (bordeaux, blush, sand, cream, orange-strong …) | `settings.color.palette` (slug = Name ohne `--color-`) |
| `--font-heading`, `--font-body` + `@font-face` | `settings.typography.fontFamilies` mit `fontFace` (selbst gehostet, kein Google-CDN) |
| `--fs-xs` … `--fs-3xl` (inkl. `clamp()`) | `settings.typography.fontSizes` |
| `--space-1` … `--space-9`, `--space-section` | `settings.spacing.spacingSizes` |
| Containerbreite 1280 px | `settings.layout.wideSize` / `contentSize` |
| Breakpoints 600 / 900 / 1100 / 1280 | bleiben im CSS (theme.json kennt keine Breakpoints) |

### Buttons

Im Prototyp sitzt die Klasse direkt am Link (`<a class="btn btn--primary">`). Der Button-Block setzt eine Zusatzklasse dagegen an den äußeren Container (`<div class="wp-block-button btn--primary"><a class="wp-block-button__link">`).

Deshalb im CSS auf den inneren Link zielen. Es gibt bewusst nur zwei Varianten (Standard und Kontur), beide bringt WordPress schon mit, eigene Block-Stile sind nicht nötig:

| Prototyp | Block-Stil | CSS-Ziel |
|---|---|---|
| `.btn--primary` (Bordeaux) | Standard | `.wp-block-button__link` |
| `.btn--outline` | `is-style-outline` (gibt es schon) | `.is-style-outline > .wp-block-button__link` |
| `.btn--sm` / `.btn--lg` | Zusatzklasse `btn--sm` / `btn--lg` am Block | `.btn--sm > .wp-block-button__link` |

`.card-action` (Button liegt über der klickbaren Karte) funktioniert am Container unverändert.

---

## 2. Header, Footer, Hinweisleiste

| Prototyp | WordPress |
|---|---|
| `siteHeader()` | Template-Part `header`: **schwebender Balken**. Aufbau: Gruppe (Tag `header`) `site-header js-header` → Gruppe `container` → Gruppe (Flex, kein Umbruch) `site-header__bar` mit Logo, **Navigation-Block** (Untermenü „Stores“) und Buttons „Kontakt“ (Stil Kontur, `btn--sm`) und „Buchen“ (Standard, `btn--sm`). Die äußere Gruppe ist durchsichtig und klebt oben (sticky), der Balken hat Containerbreite, Blush-Grund (leicht orange, leicht durchscheinend), feinen Rand und Pill-Rundung. Der Header **nimmt keinen eigenen Platz ein**, er liegt direkt auf dem Seitenanfang (Startseite: auf dem Hero-Bild). Dafür hat er unten eine negative Außenkante von `--header-height`, und Seitenkopf (`page-hero`) und Detailkopf (`detail-hero`) haben oben diese Höhe zusätzlich als Innenabstand. Darum muss **jede Seite mit Hero, Seitenkopf oder Detailkopf beginnen**, sonst rutscht der erste Block unter den Balken. Die Hinweisleiste bleibt darüber. In WordPress klebt der Wrapper des Header-Parts statt `.site-header` (siehe `wp-blocks.css`). Nicht über Block-Einstellungen färben, das macht das CSS. Menü, Dropdown und Mobilmenü übernimmt der Navigation-Block. Der Header-Teil von `main.js` wird dann nicht gebraucht, nur der Schatten beim Scrollen (Klasse `js-header` an der Header-Gruppe). Das Stores-Dropdown mit Bildern ist im Navigation-Block nicht möglich, dort reicht ein einfaches Untermenü |
| `siteFooter()` | Template-Part `footer`: Logo, Über-uns-Text, E-Mail, Social-Icons-Block, Links Impressum/Datenschutz. **Hell** (Blush `#FBEBE1`, ganz leicht orange), durch eine feine Linie oben abgesetzt, Text Bordeaux |
| `announcementBar()` | weiter über das vorhandene Plugin **WPFront Notification Bar** (Farben: Grund Blush `#FBEBE1`, Text Bordeaux) oder als Gruppe oben im Header-Part |

**Hauptmenü:** Stores (4 Stores + „Alle Stores“), Events, Specials des Monats (→ `/specials/`), Gutscheine, FAQ & Ablauf. Zwischen 1100 und 1279 px blendet das CSS den Schriftzug neben dem Logo aus, damit das Menü in eine Zeile passt.

---

## 3. Bausteine → Blöcke und Klassen

Spalte „Blöcke“ zeigt, woraus der Baustein im Editor besteht. Die Klassen werden in der Vorlage (Pattern) schon gesetzt. Wer eine Vorlage einfügt, muss nur Texte und Bilder tauschen.

| Baustein (Klasse) | Blöcke | Klassen / Hinweise |
|---|---|---|
| Startseiten-Hero `.hero` | Gruppe `hero__stage js-hero-slider` mit mehreren **Bild**-Blöcken (`hero__slide`) und Gruppe `container hero__overlay` mit Überschrift `hero__title`; darunter Gruppe `hero__intro` mit Gruppe `hero__text` (zwei Absätze, der zweite mit Klasse `hero__text-more`) + Buttons (beim zweiten Button die Klasse `hero__more` am Button-Block) | Den Pause-Button erzeugt das Script. Bilder Querformat, mind. 1600 px. Auf dem Handy blendet das CSS `hero__text-more` und `hero__more` aus |
| Seitenkopf `.page-hero` | Gruppe (Abschnitt) + Überschrift H1 + Absatz | Brotkrumen über Yoast/Rank Math oder weglassen |
| Abschnitt `.section` + `.section-header` | Gruppe (Tag `section`) → Gruppe `container` → Gruppe `section-header` mit Überschrift (optional Absatz `section-header__intro`) | **Auf der ganzen Website ohne Eyebrow-Absatz** über Überschriften (bewusst, weniger Template-Look). Gilt auch für Seitenkopf, Detailkopf und Bild+Text-Bänder |
| Kartenraster `.card-grid` | Gruppe mit Klasse `card-grid card-grid--3` (bzw. `--2`, `--4`, mobil wischbar: `card-grid--swipe`) | Karten sind direkte Kinder |
| Store-Kachel `.store-card` | Gruppe (Tag `article`) `store-card`: Bild `store-card__media`, Absatz `store-card__badge chip chip--accent` (optional), Gruppe `store-card__body` mit Überschrift `store-card__title` (**Titel verlinkt** → ganze Karte klickbar), Absätze, Öffnungszeiten-Tabelle, Gruppe `store-card__actions` mit Button `card-action` | Kompakt: zusätzlich `store-card--compact`, Öffnungszeiten in einem **Details**-Block `store-card__hours-toggle js-today-hours` |
| Event-Kachel `.event-card` | wie Store-Kachel: Bild `event-card__media`, Absatz `event-card__badge chip chip--accent`, Gruppe `event-card__body`, Liste `chip-list` (Stores), Gruppe `event-card__footer` mit Absatz `event-card__price` + Button | Auf `events/`: Filterklassen ergänzen, z. B. `js-filter-item filter-soest filter-bad-sassendorf filter-angebot` |
| Special-Kachel `.special-card` | Vorlage **„Specials-Liste“**: Abfrage-Loop → Beitragsvorlage `card-grid card-grid--3` → Gruppe (Tag `article`) `event-card special-card` mit Beitragsbild `event-card__media`, Gruppe `event-card__body` mit Beitragstitel `event-card__title` (nicht verlinkt) und Beitragsinhalt | Inhalt je Beitrag aus Vorlage **„Special – Beitragsinhalt“**: Absatz `special-card__meta` (Zeitraum · Store), Absatz `event-card__text`, Gruppe `event-card__footer` mit Preis und Button „Buchen“ (RequestHub, neuer Tab). Abschnitt 7 |
| Öffnungszeiten `.hours` | **Tabelle**-Block mit Klasse `hours js-hours` (Store-Seite: zusätzlich `hours--table`); Spalte 1 Tag, Spalte 2 Zeiten | „geschlossen“ als Text eintragen. Der heutige Tag wird automatisch markiert |
| Faktenliste `.fact-list` | **Tabelle**-Block mit Klasse `fact-list` (Spalte 1 Bezeichnung, Spalte 2 Wert) | Kopf der Store- und Eventseiten |
| Detailkopf `.detail-hero` | Gruppe `detail-hero` → Spalten/Gruppe `detail-hero__grid`: Gruppe `detail-hero__media` (Bild + Absatz `detail-hero__badge chip`) und Gruppe mit H1, Absatz, Faktenliste, Buttons | |
| Infokarten `.info-grid` / `.info-card` | Gruppe `info-grid` mit Gruppen `info-card` (Überschrift `info-card__title`, Absätze) | **Ohne Rahmen**, nur feine Linie oben (Rahmen nur bei klickbaren Kacheln). Die kleinen Icons vor dem Titel entfallen im Editor oder kommen als Bild-Block |
| Bento `.bento` (wird nicht mehr verwendet) | Gruppe `bento` mit Gruppen `bento__tile bento__tile--large bento__tile--split` usw.; darin Bild `bento__image` + Gruppe `bento__content` (Absatz `bento__eyebrow`, verlinkte Überschrift `bento__title`, Absatz `bento__more link-arrow`) | |
| Startseite: Gutscheine, Stempelkarte, Galerie `.teaser` | je eine Gruppe (Tag `section`, `section section--flush-top`) → `container` → Gruppe `teaser` (bei Stempelkarte `teaser teaser--reverse`) mit Bild-Block `teaser__media` (Gutschein/Stempelkarte zusätzlich `teaser__media--contain`) und Gruppe mit Überschrift `teaser__title`, Absatz `teaser__text`, Buttons | Gutschein-Button Standard, die anderen Stil Kontur |
| Eventseite (Aufbau) | Detailkopf mit Faktentabelle, Buttons und bei Anfrage-Events dem Satz `detail-hero__note` „Termine auf Anfrage: …“; darunter Abschnitt „Was euch erwartet“ **nur wenn es einen eigenen Text gibt** (nicht den Teaser wiederholen), daneben „Das ist inklusive“; sonst nur „Das ist inklusive“. Keine zweite Buchen-Box in der Seitenleiste | Buttons stehen immer unter der Faktentabelle |
| Katalog-Kachel `.catalog-card` (**alle Kacheln**: Stores, Events, Buchen-Übersicht, Specials) | Vorlagen **„Store-Kachel“** (`patterns/store-card.php`), **„Event-Kachel“** (`patterns/event-card.php`) und für Specials „Specials-Liste“ + „Special – Beitragsinhalt“. Aufbau: Gruppe `catalog-card` → Bild `catalog-card__media`, Überschrift `catalog-card__title` mit Link, Absatz `catalog-card__meta` (Adresse bzw. Preis · Stores), optional Absatz `catalog-card__text`, bei Stores Details-Block `store-card__hours-toggle js-today-hours` mit Öffnungszeiten-Tabelle, unten `catalog-card__links` mit „Mehr Infos“ (`card-action`) und „Buchen“ (`card-action catalog-card__book`) bzw. Buchen-Menü `booking-menu--text booking-menu--up`. Specials: `catalog-card catalog-card--static` (keine Seite, nicht klickbar), Preis `catalog-card__price` | Kein Rahmen, keine Buttons; Rundung `--radius-image`. Raster: `card-grid card-grid--catalog` (+ `card-grid--swipe` für Wischen auf dem Handy). Auf `/events/` an jeder Kachel die Filter-Klassen |
| Ablauf `.steps` | Gruppe `steps` (bzw. `steps steps--compact`, Startseite `steps steps--plain` = ohne Kacheln, nur Linie oben und große Ziffer) mit Gruppen `steps__item` (optional Bild `steps__media`, Überschrift, Absatz) | Nummern macht das CSS |
| Kennzahlen als Tabelle `.fact-list.fact-list--prices` | Tabellen-Block mit Klassen `fact-list fact-list--prices` (links Wert, rechts Erklärung) | Ersetzt die Kennzahlen-Kästen (`stat-list`) auf FAQ und Events |
| Bild + Text `.teaser` | Gruppe `teaser` (`teaser--reverse` = Bild rechts) mit Bild `teaser__media` (`teaser__media--contain` für freigestellte Motive) und Gruppe mit Text | Alternativ Media-&-Text-Block, dann CSS anpassen |
| Hervorgehobener Bereich `.highlight` | Gruppe `highlight` mit Bild `highlight__image` und Gruppe mit Text, Faktenliste, Buttons | Kurgäste-Special auf der Bad-Sassendorf-Seite |
| FAQ `.faq-list` / `.faq-item` | Gruppe `faq-list` mit **Details**-Blöcken `faq-item` (Zusammenfassung = Frage, darin Absatz = Antwort) | FAQ-Seite: zusätzlich `js-filter-item filter-alle` bzw. `filter-soest` … und Gruppe `faq-group js-filter-group` je Kategorie |
| Filterleiste `.filter` | **Custom-HTML**-Block (siehe `filterBar()` in `build/components.js`) | einziges Stück HTML, die gefilterten Inhalte sind normale Blöcke |
| Abschluss `.cta-band` | Gruppe `cta-band` mit Überschrift, Absatz, Buttons | |
| Chips `.chip`, `.chip-list` | Absatz mit Klasse `chip` (+ `chip--accent`/`--sand`) bzw. Liste mit Klasse `chip-list` | |
| Galerie `.gallery-grid` | **Galerie**-Block mit Klasse `gallery-grid` | |
| Hinweis `.notice`, Leerzustand `.empty-state` | Absatz mit Klasse | |

**Wiederverwendung:** Store-Kacheln und Event-Kacheln als **synchronisierte Vorlagen** anlegen (eine je Store bzw. Event). Dann ändert man z. B. den Preis eines Events einmal, und er stimmt auf Startseite, Eventübersicht und Store-Seite. Dasselbe geht mit den Öffnungszeiten je Store. Dann zeigen auch die Kacheln alle Tage, inklusive der geschlossenen.

---

## 4. Script-Hooks (`js/main.js`)

Die Datei wird unverändert übernommen. Alles hängt an Klassen:

| Funktion | Klassen | Wo |
|---|---|---|
| Header-Schatten | `js-header` | Header-Gruppe |
| Buchen-Menü | `js-booking-menu` am Details-Block (+ `booking-menu`, Größe/Lage) | Header, Event-Kacheln, Eventseiten, Specials, `/buchen/` |
| Hero-Slider mit Pause | `js-hero-slider`, Bilder `hero__slide` | Startseite |
| Filter | Leiste `js-filter` (Custom HTML, Buttons mit `value`), Inhalte in `js-filter-items`, einzelne Elemente `js-filter-item filter-<wert>`, Gruppen `js-filter-group`, Leerhinweis `js-filter-empty` | Events (`angebot`/`anlass`), FAQ (Store-Slugs, `filter-alle` = immer sichtbar). `?store=soest` bzw. `?category=angebot` wählt vor |
| Heute geöffnet | Tabelle `js-hours`; Details-Block `js-today-hours` (Zusammenfassung wird zu „Heute 10:00–18:00“) | Store-Kacheln, Store-Seiten |
| Store-Vorauswahl | `select[name="store"]` | Kontaktformular, `?store=soest` |
| Demo-Formular | `js-demo-form` | **nur Prototyp**, in WordPress ungenutzt |

Der Teil für Burger-Menü und Dropdown (`.burger`, `.js-dropdown`) gehört zum Demo-Header und bleibt in WordPress einfach wirkungslos.

---

## 5. Inhalte und Seiten

Alles normale Seiten. Was pro Store bzw. Event gepflegt wird, steht im Prototyp in `data/stores.json` und `data/events.json` und dient als Checkliste:

- **Store:** Name, Kurztext (steht oben im Kopf der Storeseite), Foto + Alt-Text, Adresse, Google-Maps-Link, E-Mail, Öffnungszeiten, Anfahrt & Parken, Barrierefreiheit, RequestHub-Service (siehe Buchung). **Keine Telefonnummer**, es gibt keine telefonische Erreichbarkeit. Unter dem Kopf nur noch die Karten Anfahrt & Parken, Barrierefreiheit, Öffnungszeiten und Kontakt (kein Abschnitt „Gut zu wissen“ mehr).
- **Gutscheine:** ein erklärender Text und der Button „Gutschein online kaufen“ (keine getrennten Kacheln für Online- und Papiergutschein), darunter Stempelkarte und Fragen.
- **Event** (dauerhaft, eigene Seite): Titel, Art (Angebot/Anlass), Teaser, Beschreibung, Foto, Preis + Hinweis, Dauer, Gruppengröße, Termine, „Das ist inklusive“, Stores, je Store eine Buchungsseite `/buchen/<slug>-<store>/` mit der RequestHub-Service-ID (Abschnitt 6).
- **Special** (kurzfristig, nur Kachel): Beitrag in Kategorie „Specials“ mit Titel, Beitragsbild, Zeitraum + Store, zwei Sätzen Text, Preis, RequestHub-Link (Abschnitt 7).
- **FAQ:** Details-Blöcke direkt auf der FAQ-Seite. Damit wird das Plugin Ultimate FAQ überflüssig; vorhandene Fragen einmal übertragen.

### Seitenstruktur

```
/                         Startseite
/stores/                  Übersicht, darunter /stores/soest/ … (Unterseiten)
/events/                  Events, darunter /events/babyfussabdruck/ …
/specials/                Specials (Abfrage-Loop über Beiträge der Kategorie „Specials“)
/buchen/                  (Entwurf, keine eigene Seite: nur Eltern der Buchungsseiten)
/buchen/keramik-bemalen-soest/   eine Buchungsseite je Angebot UND Store (RequestHub),
/buchen/jga-bad-sassendorf/ …    Unterseiten von /buchen/, Slug = <angebot>-<store>
/gutscheine/              (#stempelkarte)
/faq/                     Ablauf, Preise, FAQ
/galerie/  /kontakt/  /ueber-uns/  /impressum/  /datenschutz/
```

Weiterleitungen von den alten Adressen (z. B. mit dem Plugin „Redirection“ oder über `.htaccess`):

| alt | neu |
|---|---|
| `/reservierung/` | `/buchen/` |
| `/1644-2/`, `/events-gruppen/` | `/events/` |
| `/specials-workshops/`, `/workshops/` | `/specials/` |
| `/babyfussabdruecke/` | `/events/babyfussabdruck/` |
| `/kurgaeste-special/`, `/kindergeburtstag/`, `/weihnachtsfeier/` | `/events/<slug>/` |
| `/ablauf-preise/` | `/faq/` |
| `/standorte-anfahrt/`, `/anfahrt/`, `/oeffnungszeiten/` | `/stores/` |
| `/ueber/` | `/ueber-uns/` |

---

## 6. Buchung (RequestHub)

Grundsatz: **ein Buchungsformular pro Angebot UND Store.** Jede Buchungsseite lädt genau einen RequestHub-Service (`…/buchen?sv=<ID>`), im Formular muss man nichts mehr auswählen.

- **Buchen-Menü** (überall, wo nicht schon feststeht, welcher Store gemeint ist): **Details-Block** mit den Klassen `booking-menu js-booking-menu` plus Größe/Lage (`booking-menu--sm`, `--lg`, `--right`, `--up` in Kacheln, `--block` volle Breite). Zusammenfassung = „Buchen“, darin ein **Listen-Block** `booking-menu__list` mit einem Link je Store. Funktioniert ohne Script; `main.js` schließt das Menü zusätzlich bei Klick daneben und mit Esc. Stores ohne Online-Buchung stehen als „Menden (auf Anfrage)“ mit Link `/kontakt/?store=menden` in der Liste.
  - **Header-Button „Buchen“** → Menü mit allen vier Stores → Keramik bemalen im gewählten Store (`/buchen/keramik-bemalen-<store>/`). Im Header-Part sitzt das Menü neben dem Kontakt-Button in der Gruppe `site-header__actions`.
  - **Event-Kacheln, Eventseiten (Kopf)** → Menü mit den Stores des Events → `/buchen/<event>-<store>/`.
  - **Specials** → Menü mit den Stores des Specials → direkt zu RequestHub `…/buchen?sv=<ID>` (neuer Tab), keine Buchungsseite.
- **Direkt ohne Menü:** Store-Kacheln und Storeseiten → `/buchen/keramik-bemalen-<store>/` (ohne Online-Buchung: `/kontakt/?store=<store>`). Kurgäste-Special auf der Bad-Sassendorf-Seite → `/buchen/kurgaeste-special-bad-sassendorf/`.
- **Keine Übersicht:** `/buchen/` ist nur Eltern-Seite (Entwurf). Alle Buttons öffnen direkt das Store-Menü; Keramik bemalen heißt „Maltermin buchen“ (Header, Startseite, FAQ, Galerie, Über uns: Store-Menü; Store-Kacheln und Storeseiten: direkt).
- **Menü-Markierung auf Unterseiten:** `functions.php` → `huw_nav_ancestor` setzt `current-menu-ancestor` an den Menüpunkt, dessen Adresse die aktuelle Adresse beginnt (z. B. `/events/jga/` → „Events“), wie `aria-current` in der Demo.
- **Buchungsseiten** `/buchen/<angebot>-<store>/` (Seiten-Eltern: „Buchen“), z. B. `/buchen/keramik-bemalen-soest/`, `/buchen/jga-bad-sassendorf/`. Nur für Stores mit Service-ID. Aufbau wie `buchen-jga-soest.html`:
  1. Seitenkopf nur mit Titel „<Angebot> in <Store> buchen“ (kein Teaser, keine Eyebrow).
  2. Vorlage **„Buchungsformular“** (`patterns/buchungsformular.php`):
     - oben Gruppe `booking__summary` mit Tabelle `fact-list` (Preis, Dauer, Gruppengröße, Termine, Store-Adresse – nur was es gibt, Werte von der Eventseite) und Absatz `booking__note` „Lieber in einem anderen Store?“,
     - dann Custom-HTML-Block: Zeile „Formular lädt nicht? Direkt bei RequestHub öffnen“ **über** dem iframe und das iframe ohne `loading="lazy"` (Service-ID an beiden Stellen). Der Hinweis „Formular wird geladen …“ kommt aus dem CSS.
  3. Darunter Link zur Detailseite.
- **Neues Event:** je Store eine Buchungsseite anlegen (eine bestehende duplizieren, Titel, Store und Service-ID tauschen) und im Buchen-Menü der Event-Kachel und der Eventseite die Links eintragen.
- Ein Custom-HTML-Block darf nur von **Administratoren** gespeichert werden.
- Service-IDs (geprüft am 10.12.2026 in RequestHub, jeweils Soest / Bad Sassendorf):

  | Angebot | Soest | Bad Sassendorf |
  |---|---|---|
  | Keramik bemalen | `s_neuer_service_7676` | `s_demo_group` |
  | Kindergeburtstag | `s_kindergeburtstag_soest_40598c2` | `s_kindergeburtstag_soest_640866c` |
  | JGA | `1786987456779` | `1788766079057` |
  | Weihnachtsfeier | `1786689254382` | `1786978092069` |
  | Babyparty | `1787669799651` | `1787669875212` |
  | Geburtstag | `s_demo_per_person` | `1788767083846` |
  | Gruppen & Teams | `1777352874932` | `1788767307084` |
  | Kurgäste-Special | – | `1791552205583` |
  | Babyfußabdruck | fehlt | fehlt |

- Für Menden und Dortmund fehlen die Services in RequestHub noch.
- Für den Babyfußabdruck muss in RequestHub noch ein Service angelegt werden.
- Gutscheine: Link direkt auf `https://handundwerk.requesthub.de/gutscheine`.
- Specials haben **keine** Buchungsseite: Ihr Buchen-Menü führt je Store direkt zu `…/buchen?sv=<ID>` (Abschnitt 7). Weihnachtskugel-Workshop: `1791650759247` (Soest).

---

## 7. Specials des Monats (kurzfristige Aktionen)

Auf der Seite heißen sie überall **„Specials des Monats“** (Menü, Seitentitel, Startseite, `/buchen/`). Adresse und Kategorie-Name im Backend bleiben kurz: `/specials/`, Kategorie „Specials“.

Specials wechseln oft. Damit deine Freundin sie ohne Seitenbau pflegen kann, sind sie **Beiträge** statt Seiten:

- Kategorie **„Specials“** (*Beiträge → Kategorien*), einmalig anlegen.
- **Neues Special:** *Beiträge → Erstellen*, Kategorie „Specials“, Titel, **Beitragsbild** (Querformat), als Inhalt die Vorlage **„Special – Beitragsinhalt“** einfügen und Zeitraum, Text, Preis und den RequestHub-Link am Button anpassen. Den Service vorher in RequestHub anlegen. Veröffentlichen oder für ein Datum planen.
- **Special vorbei:** Beitrag auf *Entwurf* stellen (nicht löschen). Fürs nächste Jahr einfach wieder veröffentlichen.
- **Ausgabe:** Vorlage **„Specials-Liste“** (Abfrage-Loop, Filter: Kategorie „Specials“) auf `/specials/`, auf der Startseite (Abschnitt „Specials des Monats“) und unten auf `/buchen/`. Läuft gerade nichts, zeigt der Loop den Leerhinweis. Auf der Startseite kann die Sektion dann auch ganz ausgeblendet werden.
- Die Beiträge haben technisch eine eigene Adresse, sie wird aber nirgends verlinkt. In Yoast/Rank Math für die Kategorie „Specials“ *noindex* setzen, damit Google sie nicht einzeln zeigt.
- Dauerhafte Angebote wie Kurgäste-Special und Babyfußabdruck bleiben **Events** mit eigener Seite.
- Die iframe-Höhe ist fest (980 px, mobil 1100 px). Falls RequestHub eine automatische Höhenanpassung anbietet, diese nutzen.
- **Complianz:** prüfen, dass das RequestHub-iframe nicht bis zur Cookie-Zustimmung blockiert wird bzw. ein klarer Hinweis erscheint.

---

## 8. Kontaktformular (Contact Form 7)

- Vorlage: [`wordpress/cf7-kontakt.txt`](wordpress/cf7-kontakt.txt). Einfach in ein neues CF7-Formular kopieren und den Shortcode auf `/kontakt/` einfügen.
- In `wp-config.php`: `define( 'WPCF7_AUTOP', false );`, sonst fügt CF7 zusätzliche Absätze ein.
- Das Styling (Felder, Fehlermeldungen, Datenschutz-Checkbox, Erfolgsmeldung) steht in `components.css` im Abschnitt „Contact Form 7“ und ist im Prototyp auf `kontakt.html` getestet (Absenden ohne Eingaben zeigt die Fehlermeldungen).
- Jetpack-Formulare werden dann nicht gebraucht.

---

## 9. Plugins

| Plugin | Empfehlung |
|---|---|
| Complianz | behalten (Cookie-Banner, Google Maps erst nach Zustimmung) |
| Contact Form 7 | behalten (Kontaktformular) |
| WPFront Notification Bar | behalten oder durch eine Gruppe im Header ersetzen |
| WP Super Cache, Jetpack Boost, Akismet | behalten |
| Jetpack Formulare | nicht mehr nötig |
| Ultimate FAQ | nach Übertragung der Fragen in Details-Blöcke entbehrlich |
| Redirection (neu, optional) | für die Weiterleitungen |

---

## 10. Vorgehen

1. Kopie der Seite anlegen (Staging, falls im IONOS-Tarif vorhanden, sonst lokal) und dort arbeiten.
2. Child-Theme anlegen: `theme.json`, CSS, Script, Schriften einbinden.
3. Header- und Footer-Part bauen, Hauptmenü anlegen.
4. Vorlagen (Patterns) für die Bausteine aus Abschnitt 3 anlegen; Store- und Event-Kacheln als synchronisierte Vorlagen.
5. Seiten aufbauen bzw. umbauen, Inhalte aus dem Prototyp übernehmen.
6. `/buchen/` (Übersicht) und die Buchungsseiten je Angebot und Store, Kontaktformular mit CF7.
7. Weiterleitungen einrichten, Complianz testen, auf Handy und Desktop prüfen.
8. Live schalten.

## 11. Offene Punkte

- RequestHub-Services für Menden, Dortmund und den Babyfußabdruck.
- Inhalte Menden und Dortmund (Adresse, Zeiten, Fotos).
- **„EventRaum Soest“** (Jakobistraße 20) steht auf der aktuellen Seite unter Standorte. Klären, ob er ein eigener Store, ein Teil von Soest oder nur ein Eventort ist.
- Impressum und Datenschutz von der aktuellen Seite übernehmen.
