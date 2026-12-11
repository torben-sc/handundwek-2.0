# Child-Theme „Hand und Werk“

Child-Theme von **Extendable** für handundwerk-soest.de. Gehört zu Phase 2–4 im [Umsetzungsplan](../../../UMSETZUNGSPLAN.md).

> **Stand: Grundgerüst, noch nicht in WordPress getestet.** Es gibt hier kein PHP und kein WordPress, deshalb sind `functions.php`, die Template-Parts und die Vorlagen nur von Hand geprüft. Beim ersten Aktivieren in der lokalen Seite (WordPress Studio) kontrollieren und anpassen.

## Inhalt

| Datei / Ordner | Inhalt | Bearbeiten? |
|---|---|---|
| `style.css` | Theme-Kopf (`Template: extendable`) | selten |
| `functions.php` | bindet CSS + Script ein (auch im Editor), Vorlagen-Kategorie (Buttons: nur Standard und Kontur aus WordPress) | ja |
| `theme.json` | Farben, Schriften, Schriftgrößen, Abstände, Grundstile aus `demo/css/tokens.css` | ja |
| `assets/css/tokens.css`, `base.css`, `components.css`, `pages.css` | **Kopie** aus `demo/css/` | **nein** – in der Demo ändern |
| `assets/js/main.js` | **Kopie** aus `demo/js/` | **nein** – in der Demo ändern |
| `assets/fonts/`, `assets/images/` | **Kopie** (Schriften, Logo, Beispielbild) | nein |
| `assets/css/wp-blocks.css` | Anpassungen an die WordPress-Blöcke (Buttons, Tabellen, Navigation …) | **ja**, nur hier |
| `parts/header.html`, `parts/footer.html` | Header und Footer aus Blöcken | ja |
| `patterns/*.php` | Vorlagen: Event-Kachel, Specials-Liste (Abfrage-Loop), Special-Beitragsinhalt, Öffnungszeiten, FAQ-Liste, Abschluss-Band, Buchungsformular (RequestHub, ein Service je Seite); Buchen-Menüs als Details-Block in Header, Event-Kachel und Special-Inhalt | ja, weitere ergänzen |

Kopien aktualisieren (läuft auch automatisch bei `node build/build.js`):

```bash
cd demo && node build/sync-theme.js
```

## In die lokale Seite einhängen

```bash
ln -s "<Pfad zum Repo>/demo/wordpress/theme/handundwerk" "<Studio-Seitenordner>/wp-content/themes/handundwerk"
```

Dann in WordPress unter *Design → Themes* „Hand und Werk“ aktivieren. Extendable muss installiert bleiben (Eltern-Theme).

## Nach dem Aktivieren

- [ ] Website-Logo setzen (*Design → Editor → Header* oder *Einstellungen → Allgemein → Website-Icon/Logo*)
- [ ] Hauptmenü im Navigation-Block anlegen: Stores (Untermenü: 4 Stores + Alle Stores), Events, Specials des Monats, Gutscheine, FAQ & Ablauf
- [ ] Beitragskategorie „Specials“ anlegen (*Beiträge → Kategorien*) und in der Vorlage „Specials-Liste“ als Filter wählen
- [ ] Social-Links im Footer: echte Instagram- und Facebook-Adressen eintragen (in der Demo noch Platzhalter)
- [ ] Prüfen, ob Extendable eigene Header/Footer-Parts unter anderem Namen nutzt. Falls ja, in den Templates auf `header`/`footer` umstellen
- [ ] Vorlagen einfügen (*Block hinzufügen → Vorlagen → Hand und Werk*) und mit der Demo vergleichen; Abweichungen in `wp-blocks.css` beheben

## Weitere Vorlagen

Fehlen noch (Liste und Klassen: WORDPRESS-NOTES.md, Abschnitt 3): Startseiten-Hero, Seitenkopf, Abschnitt mit Überschrift, Store-Kachel (normal und kompakt), Kartenraster, Detailkopf mit Faktenliste, Infokarten, hervorgehobener Bereich, Ablauf, Kennzahlen, Bild + Text, Bento, Filterleiste.

Vorlage für jede neue Datei: das Markup der Funktion in `demo/build/components.js`, umgesetzt in Block-Markup wie in `patterns/event-card.php`.
