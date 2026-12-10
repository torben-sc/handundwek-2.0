# Hand und Werk – klickbarer Website-Prototyp

Statischer Demo-Prototyp für die Überarbeitung von handundwerk-soest.de. Er zeigt **Layout, Aufbau und Inhalte**. Er ist keine fertige Website.

> **Wichtig:** Das Kontaktformular ist **nur eine Layout-Demo**. Beim Absenden erscheint ein Hinweis, es wird nichts verschickt oder gespeichert.
>
> **Ausnahme – echte Formulare:**
> - Die Buchungsseiten (`buchen-*.html`) betten das **echte RequestHub-Buchungsformular** ein (`handundwerk.requesthub.de`). Buchungen, die dort abgeschickt werden, kommen wirklich an. Beim Vorführen bitte nicht absenden.
> - „Gutschein online kaufen“ führt zum echten Gutschein-Formular.

## Ansehen

**Variante A – Doppelklick:** `index.html` im Ordner `demo/` im Browser öffnen. Alle Seiten funktionieren ohne Server.

**Variante B – lokaler Server** (empfohlen, verhält sich wie eine echte Website):

```bash
cd demo
python3 -m http.server 8080
```

Dann http://localhost:8080 öffnen.

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite |
| `stores.html` | Übersicht der 4 Stores |
| `store-soest.html`, `store-menden.html`, `store-dortmund.html`, `store-bad-sassendorf.html` | Store-Seiten (ein Template, Kurgäste-Special nur Bad Sassendorf) |
| `events.html` | Events (dauerhafte Angebote und Anlässe) mit Filter |
| `specials.html` | Specials: kurzfristige Aktionen, nur Kacheln mit direktem Buchungslink (Daten: `data/specials.json`) |
| `event-*.html` | 8 Eventseiten, z. B. `event-babyfussabdruck.html`, `event-kurgaeste-special.html` |
| `buchen.html` | Übersicht: alle buchbaren Angebote, „Buchen“ öffnet das Store-Menü |
| `buchen-<angebot>-<store>.html` | Eine Buchungsseite je Angebot und Store (15 Stück, z. B. `buchen-keramik-bemalen-soest.html`, `buchen-jga-bad-sassendorf.html`) mit dem RequestHub-Formular genau dieses Services |
| `gutscheine.html` | Gutscheine + Stempelkarte (`#stempelkarte`) |
| `faq.html` | Ablauf, Preise, FAQ mit Storefilter (`?store=menden`) |
| `galerie.html` | Bildergalerie |
| `kontakt.html` | Kontaktformular + Kontaktdaten aller Stores |
| `ueber-uns.html` | Über uns |
| `impressum.html`, `datenschutz.html` | Platzhalter |

## Inhalte ändern

Die HTML-Dateien werden **generiert**. Bitte nicht direkt bearbeiten, sondern:

1. Inhalte in `data/` ändern:
   - `stores.json`: Stores
   - `events.json`: Events
   - `faq.json`: FAQ
   - `site.json`: Navigation, Ankündigung, Galerie, Ablauf, Über uns, Gutscheine
2. Neu erzeugen (Node.js nötig, keine weiteren Pakete):

```bash
cd demo
node build/build.js
```

Layout-Bausteine stehen in `build/components.js`, die Seitenaufbauten in `build/pages/*.js`.

## Ordner

```
demo/
  css/     tokens.css (Design-Tokens), base.css, components.css (BEM-Bausteine), pages.css
  js/      main.js (Menü, Dropdown, Slider, Accordion, Filter, Demo-Formulare)
  data/    Inhalte als JSON → späteres WordPress-Datenmodell
  build/   Node-Generator + Templates
  assets/  Bilder (von der aktuellen Website) und Schriften (selbst gehostet)
```

## Platzhalter

Mit `[…]` oder dem Etikett „folgt“ markiert. Offen sind:

- Adresse, Öffnungszeiten, Fotos und Texte der Stores **Menden** und **Dortmund**
- Telefonnummern aller Stores
- Preis und Zeitraum des Weihnachtskugel-Workshops (Special) sowie die Dauer der Anlass-Events
- RequestHub-Formular für den Babyfußabdruck und Keramik bemalen in Menden/Dortmund (gibt es noch nicht; Babyfußabdruck zeigt vorerst einen Kontakt-Link, Menden/Dortmund das allgemeine Formular)
- Impressum und Datenschutz

Weitere Dokumente: [UMSETZUNGSPLAN.md](UMSETZUNGSPLAN.md) (Ablauf der Übertragung nach WordPress), [DESIGN-NOTES.md](DESIGN-NOTES.md) (Designentscheidungen), [WORDPRESS-NOTES.md](WORDPRESS-NOTES.md) (Umsetzung in WordPress) und [wordpress/cf7-kontakt.txt](wordpress/cf7-kontakt.txt) (Vorlage für das Kontaktformular in Contact Form 7). Das WordPress-Child-Theme liegt in [wordpress/theme/handundwerk/](wordpress/theme/handundwerk/README.md).
