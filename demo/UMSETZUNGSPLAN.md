# Umsetzungsplan: Demo → WordPress (IONOS)

Ziel: Die Demo in `demo/` wird 1:1 auf die bestehende WordPress-Seite handundwerk-soest.de übertragen. IONOS, WordPress und das Theme Extendable bleiben; dazu kommt ein eigenes Child-Theme.

Technische Details zu jedem Baustein stehen in [WORDPRESS-NOTES.md](WORDPRESS-NOTES.md). Dieser Plan beschreibt die **Reihenfolge**.

**Grundprinzip:** Alles wird **lokal auf dem Mac** gebaut, an einer Kopie der echten Seite. Die Live-Seite wird erst am Ende ersetzt, mit Sicherung davor.

---

## Phase 0 – Zugänge und Inhalte besorgen

### Was du von deiner Freundin brauchst

| Was | Wofür | Wie sie es anlegt |
|---|---|---|
| **Eigenes WordPress-Konto mit Rolle „Administrator“** | Plugins, Theme, Seiten, Formulare, Export | WordPress → Benutzer → Neu hinzufügen → deine E-Mail, Rolle *Administrator*. Du setzt dein Passwort selbst über den Link in der Mail. Sie gibt dir **nicht** ihr eigenes Passwort |
| **SFTP-Zugang** (Server, Benutzername, Passwort, Port 22) | Theme-Dateien hochladen, Notfall-Zugriff, falls WordPress nach einem Fehler nicht mehr lädt | IONOS-Konto → WordPress-Installation → *Erweiterte Einstellungen* → *SFTP & SSH* → *Neues Konto erstellen* ([IONOS-Hilfe](https://www.ionos.de/hilfe/wordpress/administration-von-wordpress/sftp-benutzer-fuer-wordpress-anlegen/)). Am besten ein eigenes Konto nur für dich |
| **Zugang zu RequestHub** (`handundwerk.requesthub.de`) | Services für Menden, Dortmund und Babyfußabdruck anlegen; prüfen, ob das Formular automatisch seine Höhe anpasst | eigener Benutzer, falls RequestHub das anbietet, sonst gemeinsam einrichten |

**Nicht nötig:** ihre IONOS-Hauptzugangsdaten. Die Dinge, die nur dort gehen (PHP-Version, IONOS-Backups, Domain), macht ihr zusammen an ihrem Rechner. Eine Funktion, mit der IONOS einer weiteren Person Zugriff auf den Vertrag gibt, habe ich in der IONOS-Hilfe nicht gefunden.

**Sicher übertragen:** Zugangsdaten nicht per WhatsApp oder Mail, sondern über einen Passwortmanager (z. B. geteilter Eintrag in Bitwarden oder 1Password) oder mündlich. Für das WordPress-Konto Zwei-Faktor-Anmeldung einschalten.

### Inhalte, die noch fehlen

- [ ] Menden und Dortmund: Adresse, Öffnungszeiten, Fotos, kurzer Text
- [ ] Weihnachtskugel-Workshop (Special): Preis und Zeitraum; Dauer der Anlass-Events
- [ ] Impressum und Datenschutz (von der aktuellen Seite übernehmen, Abschnitt zum Buchungstool ergänzen)
- [ ] Empfänger-Adresse für das Kontaktformular
- [ ] Klären: Was ist der „EventRaum Soest“ (Jakobistraße 20)?
- [ ] Termin für den Livegang und ab wann auf der Live-Seite nichts mehr geändert wird (siehe Phase 7)

---

## Phase 1 – Entwicklungsumgebung auf dem Mac

### 1.1 Programme

| Programm | Wofür |
|---|---|
| **[WordPress Studio](https://developer.wordpress.com/studio/)** (kostenlos, von Automattic) | lokale WordPress-Seiten per Klick, ohne Docker. Enthält WP-CLI. Alternative: **Local** (von WP Engine), falls der Import in Studio hakt |
| **Claude Code** (diese App) | Theme bauen, Vorlagen erzeugen, Seiten per WP-CLI anlegen, im Browser prüfen |
| **Git** (schon vorhanden) | Versionen des Themes, dieses Repository |
| **FileZilla** oder **Cyberduck** | SFTP zu IONOS |
| optional **VS Code** | Dateien selbst ansehen und bearbeiten |

### 1.2 Kopie der Live-Seite holen

1. Auf der Live-Seite (mit deinem Admin-Konto) das Plugin **All-in-One WP Migration** oder **Duplicator** installieren und eine **vollständige Sicherung** exportieren. Datei lokal speichern.
2. Zusätzlich gemeinsam mit deiner Freundin im IONOS-Konto prüfen, ob es eine automatische Sicherung gibt. So gibt es zwei unabhängige Sicherungen.
3. In Studio eine neue Seite anlegen und die Sicherung importieren (bzw. das Migrations-Plugin dort installieren und importieren).
4. Prüfen: Die lokale Seite sieht aus wie die Live-Seite, Anmeldung mit deinem Konto klappt.

### 1.3 Projekt verbinden

- Das Child-Theme liegt **in diesem Repository**, z. B. `demo/wordpress/theme/handundwerk/`.
- Ordner per Symlink in die lokale Seite einhängen:

  ```bash
  ln -s "/Users/…/handundwerk-2.0/demo/wordpress/theme/handundwerk" "<Studio-Seitenordner>/wp-content/themes/handundwerk"
  ```

  So bearbeiten du und Claude dieselben Dateien, und alles steht in Git.
- In der lokalen Seite für Testmails ein Plugin wie **WP Mail Logging** nutzen, damit keine echten Mails rausgehen.

---

## Phase 2 – Child-Theme bauen

> **Grundgerüst liegt bereit:** [wordpress/theme/handundwerk/](wordpress/theme/handundwerk/README.md) mit `theme.json`, `functions.php`, Header, Footer und vier Beispiel-Vorlagen. CSS, Script und Schriften kopiert `node build/build.js` automatisch hinein. Noch nicht in WordPress getestet.

- [ ] Ordnergerüst: `style.css` (Template: extendable), `functions.php`, `theme.json`, `assets/`, `parts/`, `patterns/`
- [ ] `theme.json` aus `css/tokens.css`: Farben, Schriften (selbst gehostet), Schriftgrößen, Abstände, Inhaltsbreite
- [ ] CSS und `main.js` aus der Demo übernehmen und einbinden, auch im Editor (`add_editor_style`)
- [ ] Button-Stile für den Button-Block registrieren (siehe WORDPRESS-NOTES, Abschnitt Buttons)
- [ ] Schriften (`assets/fonts`) und Logo übernehmen
- [ ] Theme lokal aktivieren. Die bestehende Seite sieht danach schon in den neuen Farben und Schriften aus.

**Fertig, wenn:** Theme aktiv ist, keine Fehler auftauchen und Farben/Schriften im Editor auswählbar sind.

---

## Phase 3 – Header, Footer, Navigation

- [ ] Template-Part **Header** als schlichte weiße Leiste mit Linie unten (`site-header` → `container` → `site-header__bar`, siehe WORDPRESS-NOTES Abschnitt 2; prüfen, dass er beim Scrollen klebt): Logo, Navigation-Block mit Hauptmenü (Stores ▾, Events, Specials des Monats, Gutscheine, FAQ & Ablauf), Button „Kontakt“ und Buchen-Menü (Details-Block mit den vier Stores → Keramik bemalen)
- [ ] Mobilmenü des Navigation-Blocks prüfen und gestalten
- [ ] Template-Part **Footer** (weiß, Linie in Tinte oben): Über-uns-Text, E-Mail, Social-Icons, Impressum/Datenschutz
- [ ] Hinweisleiste: WPFront Notification Bar umfärben (Grund Weiß, Text `#6C6264`, Link Bordeaux) oder als Gruppe in den Header
- [ ] Vergleich mit der Demo in 1440, 1280, 768 und 390 px

---

## Phase 4 – Vorlagen (Block-Patterns)

Jede Vorlage entspricht einem Baustein aus `build/components.js`. Die Klassen stehen in WORDPRESS-NOTES, Abschnitt 3.

- [ ] Seitenkopf, Abschnitt mit Überschrift, Abschluss-Band
- [ ] Startseiten-Hero (Bild-Slider über die volle Breite + „Schild“ mit Überschrift, Text, Buttons)
- [x] Startseite: Gutschein & Co. (`patterns/startseite-extras.php`) – im Editor prüfen
- [ ] Store-Kachel (normal + kompakt), Event-Kachel (normal + kompakt), Kartenraster
- [ ] Detailkopf mit Faktenliste (Store, Event)
- [ ] Öffnungszeiten-Tabelle, Infokarten, hervorgehobener Bereich
- [ ] Ablauf (Bildfolge), Kennzahlen, Bild + Text
- [ ] FAQ-Liste, Filterleiste
- [ ] **Synchronisierte Vorlagen** je Store-Kachel und je Event-Kachel (einmal pflegen, überall aktuell)

**Fertig, wenn:** Jede Vorlage im Editor eingefügt genauso aussieht wie in der Demo.

---

## Phase 5 – Seiten aufbauen

Reihenfolge so gewählt, dass Bausteine früh getestet werden:

1. [ ] **Stores**: Übersicht `/stores/` und vier Unterseiten
2. [ ] **Events**: Übersicht mit Filter und acht Unterseiten
   **Specials**: Kategorie „Specials“ anlegen, je Special ein Beitrag (Vorlage „Special – Beitragsinhalt“), Seite `/specials/` mit der Vorlage „Specials-Liste“ (WORDPRESS-NOTES, Abschnitt 7)
3. [ ] **Startseite**
4. [ ] **Buchen**: keine Übersicht (`/buchen/` nur als Eltern-Seite im Entwurf); je Angebot und Store eine Unterseite `/buchen/<angebot>-<store>/` mit der Vorlage „Buchungsformular“ (zurzeit 15 Seiten, Liste: Demo-Dateien `buchen-*-*.html`; WORDPRESS-NOTES, Abschnitt 6)
5. [ ] **FAQ & Ablauf** mit Store-Filter (Fragen aus Ultimate FAQ übernehmen)
6. [ ] **Gutscheine**, **Galerie**, **Über uns**
7. [ ] **Kontakt** mit Contact Form 7 (Vorlage `wordpress/cf7-kontakt.txt`, `WPCF7_AUTOP` auf `false`)
8. [ ] **Impressum**, **Datenschutz**
9. [ ] Alte Seiten, die es nicht mehr gibt, als Entwurf zurückstellen (noch nicht löschen)
10. [ ] Weiterleitungen anlegen (Plugin „Redirection“, Liste in WORDPRESS-NOTES, Abschnitt 5)
11. [ ] Startseite und Menüs zuweisen, Permalinks prüfen

---

## Phase 6 – Testen (lokal)

- [ ] Jede Seite in 1440, 1280, 768 und 390 px, im Vergleich mit der Demo
- [ ] Alle Links und „Buchen“-Buttons (`/buchen/`, `/buchen/<angebot>-<store>/`, alle Buchen-Menüs): jeder Menüeintrag führt zum richtigen Store, jede Seite lädt genau den richtigen RequestHub-Service
- [ ] Filter (Events, FAQ mit `?store=`), Slider-Pause, „Heute geöffnet“
- [ ] Kontaktformular: Fehlermeldungen, Testversand (Mail-Log)
- [ ] Complianz: Banner, Google Maps erst nach Zustimmung, RequestHub-Formular sichtbar
- [ ] Alte Adressen leiten richtig weiter
- [ ] Barrierefreiheit: Tastaturbedienung, Alt-Texte, Kontraste
- [ ] Ladezeit: Bilder komprimiert (WebP), Jetpack Boost / WP Super Cache aktiv
- [ ] **Abnahme durch deine Freundin**, Korrekturen einarbeiten

---

## Phase 7 – Livegang

**Ab hier keine Änderungen mehr auf der Live-Seite**, bis der Umzug fertig ist (z. B. Abend vor einem Ruhetag).

1. [ ] Frische Sicherung der Live-Seite (Migrations-Plugin **und** IONOS-Sicherung)
2. [ ] Lokale Seite exportieren (All-in-One WP Migration / Duplicator)
3. [ ] Export auf der Live-Seite importieren. Die Adressen (`localhost` → `handundwerk-soest.de`) ersetzt das Plugin automatisch
4. [ ] Permalinks einmal speichern, Cache leeren
5. [ ] Schnelltest live: Startseite, Buchen, Kontaktformular mit echter Mail, Weiterleitungen, Handy
6. [ ] Suchmaschinen: In der Demo steht `noindex`. **Auf der Live-Seite muss die Indexierung an sein** (Einstellungen → Lesen)
7. [ ] Migrations-Plugin wieder deaktivieren, Exportdateien vom Server löschen

**Falls etwas schiefgeht:** die Sicherung aus Schritt 1 einspielen. Damit ist der alte Stand in wenigen Minuten zurück.

**Alternative zum Komplett-Umzug:** Nur das Theme per SFTP hochladen und die Seiten auf der Live-Seite neu anlegen, gestützt auf die Vorlagen. Das ist sicherer, falls in der Zwischenzeit doch auf der Live-Seite gearbeitet wurde, aber deutlich mehr Handarbeit.

---

## Phase 8 – Danach

- [ ] Kurze Anleitung für deine Freundin: Öffnungszeiten ändern, Event anlegen (Vorlage einfügen, je Store eine Buchungsseite `/buchen/<event>-<store>/` aus einer bestehenden kopieren, Service-ID tauschen und im Buchen-Menü verlinken), Hinweisleiste ändern
- [ ] Nicht mehr benötigte Plugins entfernen (Ultimate FAQ, Jetpack-Formulare)
- [ ] Nach zwei Wochen: Weiterleitungen und 404-Fehler prüfen (Redirection-Log)

---

## Claude als Hilfe in WordPress

### Empfohlen: Claude Code + WP-CLI (lokal)

Das bringt das meiste Wissen aus dieser Session mit, ohne Zusatz-Plugin:

- **Projekt-Gedächtnis:** Die [`CLAUDE.md`](../CLAUDE.md) im Repository fasst die Regeln aus dieser Session zusammen (Bausteine, Klassen, Buchung, Kontaktformular, Verweis auf WORDPRESS-NOTES). Claude liest sie in jeder neuen Session automatisch.
- **Theme-Dateien:** Claude Code erzeugt `theme.json`, `functions.php` und die Vorlagen direkt aus `build/components.js` und den JSON-Daten der Demo.
- **Seiten anlegen:** Studio bringt WP-CLI mit. Damit kann Claude Code Seiten mit fertigem Block-Markup anlegen und aktualisieren (`wp post create …`), statt dass du jeden Block von Hand klickst.
- **Prüfen:** Claude öffnet die lokale Seite im Browser-Fenster dieser App und vergleicht sie mit der Demo.

### Optional: WordPress MCP Adapter

Das offizielle Plugin [MCP Adapter](https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/) verbindet Claude über einen Anwendungs-Passwort-Zugang direkt mit einer WordPress-Seite. Es braucht WordPress 6.9 oder neuer (ihr habt 7.1).

- Es ist noch **experimentell** (vor Version 1.0).
- Welche Aktionen Claude ausführen darf, hängt von zusätzlichen Plugins ab, z. B. [Enable Abilities for MCP](https://wordpress.org/plugins/enable-abilities-for-mcp).
- Im Claude-Plugin-Verzeichnis gibt es dafür Community-Plugins („wordpress-mcp“, „WordPress DevKit“). Sie stammen nicht von Anthropic oder WordPress.

**Empfehlung:** Wenn überhaupt, nur an der **lokalen** Seite nutzen, nicht an der Live-Seite. Für dieses Projekt reicht WP-CLI.
