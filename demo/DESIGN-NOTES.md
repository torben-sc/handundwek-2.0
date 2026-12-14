# Design-Notes – Hand und Werk Prototyp

## Analyse der aktuellen Seite (handundwerk-soest.de)
- **Farben:** Hintergrund Blush `#FBEBE1`, Text/Akzent Bordeaux-Braun `#582A2F`, Sekundär Braun `#744F39`, helles Creme `#F9F8F1`. Das Logo bringt Sand `#F1DBAD` (Kreis) und ein kräftiges Orange `#E84B12` (handgeschriebene Schrift).
- **Schriften (alte Seite):** Überschriften *Noto Serif Display* (500, leicht negativer Zeichenabstand), Fließtext *Karla*. Seit Punkt 36 nutzt der Prototyp stattdessen *Hanken Grotesk*. Beide sind im WordPress-Theme „Extendable“ lokal eingebunden. Der Prototyp nutzt dieselben Dateien lokal (kein Google-Fonts-CDN, DSGVO-freundlich).
- **Logo:** runder Sand-Stempel mit handgeschriebenem Schriftzug, verspielt und handgemacht.
- **Bildsprache:** warme, natürliche Fotos aus den Studios: Hände beim Malen, Pinsel, Keramik in Pastelltönen, Tageslicht.
- **Schwächen:** 13 gleichrangige Menüpunkte in zwei Zeilen, kein klarer Haupt-CTA, auf dem Laptop schmale Inhalte mit sehr großen Abständen und uneinheitlich großen Bildern, Buttons als dünne Outline-Links, Öffnungszeiten auf einer eigenen Seite statt beim Standort.

## Referenzen
- **The Makery:** sehr sauberes 4-Spalten-Kartenraster, Bild oben mit fester Ratio, kleine Meta-Chips (Kategorie, Ort, Dauer), Filter als Pill-Chips über dem Raster, sanfter Schatten statt Rahmen.
- **Creative Space:** ruhiger, warmer Off-White-Hintergrund, viel Weißraum, abwechselnde Bild/Text-Splits, kleine Eyebrow-Labels in Versalien, Pill-Buttons, klare Paket-Infos („Inkludiert: …“, Preis).

## Abgeleitete Entscheidungen
1. **Farbwelt bleibt:** Bordeaux für Text und Primär-Buttons, Blush und Sand als Sektionsflächen im Wechsel mit hellem Creme `#FFFAF5` für mehr Luft. Das Logo-Orange wird als Akzent genutzt. Für Buttons und Links gibt es eine dunklere, AA-konforme Variante `#C23B0C`.
2. **Typografie-Hierarchie:** Noto Serif Display für H1–H3 in einer fluiden Skala (clamp), Karla 400/500 für Fließtext mit 17–18 px. Eyebrow-Labels in Karla, Versalien, gesperrt.
3. **Raster:** Container mit max. 1280 px. Storekacheln 4-spaltig, Eventkacheln 3-spaltig ab 1024 px, 2-spaltig auf dem Tablet, 1-spaltig auf dem Handy. Bilder in fester Ratio (4:3 bzw. 3:2) mit `object-fit: cover`.
4. **Karten:** 16 px Radius, kein Rahmen, sanfter Schatten. Beim Hover hebt sich die Karte um 4 px und das Bild zoomt leicht (1.04). Meta-Chips für Ort, Dauer und Preis.
5. **Buttons:** einheitliche Pill-Buttons in zwei Varianten (Bordeaux, Kontur) und zwei Größen (seit Punkt 23 ohne Orange-Akzent).
6. **Navigation:** auf 4 Hauptpunkte reduziert (Stores ▾, Events, Gutscheine, FAQ & Ablauf). „Kontakt“ und „Reservieren“ stehen fest rechts. Der Header ist sticky, darüber sitzt eine schlanke Announcementbar.
7. **Filter:** Pill-Chips (wie bei Makery) für FAQ und Events nach Standort.
8. **Öffnungszeiten** nur in Storekacheln (kompakt) und auf den Standortseiten (Tabelle).
9. **Hero mit Text über dem Bild** (wie bei Creative Space): vollflächiges Foto mit Bordeaux-Verlauf für die Lesbarkeit. Das spart vor allem auf dem Handy viel Höhe auf der Startseite.
10. **Direkte Buchung aus den Kacheln:** Storekacheln und Eventkacheln haben einen Button „Buchen“ (seit Punkt 21: `buchen-keramik-bemalen.html` bzw. `buchen-<event>.html`). Die übrige Kachelfläche führt weiter zur Detailseite.
11. **Startseite reduziert:** Hero + 4 Sektionen. Store- und Eventkacheln gibt es als Kompakt-Varianten (`storeCardCompact`, `eventCardCompact`): Die Öffnungszeiten zeigen nur „Heute …“, die volle Liste klappt auf. Galerie, Gutscheine und Stempelkarte sind in einem Bento-Raster gebündelt (`bento`). „So funktioniert’s“ steht als eigene kompakte Sektion (`steps--compact`) mit Button zur FAQ. Auf dem Handy werden Stores und Events zu wischbaren Reihen (`.card-grid--swipe`). Das Abschluss-Banner entfällt, nur noch eine farbige Sektion, geringere Sektionsabstände.
12. **Storekacheln mit zwei Buttons:** „Mehr Infos“ (Store-Seite) und „Reservieren“ (Buchung mit vorausgewähltem Store) – so ist sichtbar, dass es eine eigene Store-Seite gibt.
13. **Begriff „Store“ durchgängig:** Navigation, Kacheln, Namen („Store Soest“), Texte und Alt-Texte nutzen einheitlich „Store“. Die Begriffe „Studio“ und „Standort“ werden auf der Website nicht verwendet.
14. **Kundenfeedback-Runde (Header, Hero, Bento, Footer).**
    - Header steht jetzt auf eigenem Bordeaux-Hintergrund. Das Logo (Sand-Kreis) hebt sich darauf ab. Die Ankündigungsleiste wurde zur Abgrenzung sandfarben.
    - Der Hero zeigt Text und Bild wieder getrennt: Text links, Bild rechts. Auf Tablet und Handy steht das Bild oben. Die Overlay-Variante aus Punkt 9 ist damit ersetzt.
    - „Schenken & stöbern“: Gutscheine ist die große Kachel (Bild oben, Text darunter), Galerie und Stempelkarte sind die kleinen Kacheln.
    - Der Footer zeigt nur noch, was weder im Header noch auf der Startseite verlinkt ist: Über uns, E-Mail, Social Media, Impressum, Datenschutz. Store-Liste und Navigationsspalte sind entfallen. `site.json → footerNav` wird nicht mehr verwendet.
15. **Hero als vollbreiter Bild-Slider.** Die Bilder blenden alle 5 Sekunden über. Verwendet werden die Galeriebilder im Querformat (`site.json → gallery[].landscape`). Auf den Bildern steht nur die Überschrift. Text und Buttons (Standardgröße statt `lg`) stehen darunter auf Rosé. Ein Pause-Button hält den Bildwechsel an (WCAG 2.2.2). Bei „Bewegung reduzieren“ läuft der Slider nicht automatisch. Für WordPress sollten die Slider-Bilder mindestens 1600 px breit sein, die aktuellen Bilder sind nur 1024 px breit.
16. **Schlichter: Buttons und Abschnitte zurückgenommen.**
    - Buttons haben 1 px Rand, mittleres Schriftgewicht, sind etwas kleiner und heben sich beim Hover nicht an.
    - `btn--primary` ist jetzt Bordeaux. Orange gibt es nur noch als `btn--accent`, und zwar einmal für „Reservieren“ im Header.
    - Abschnitte werden durch feine Linien getrennt statt durch Farbflächen. Kleine Überschriften (Eyebrows) sind grau statt orange.
    - Karten haben einen feinen Rahmen statt Schatten und heben sich beim Hover nicht an.
17. **Unterseiten im gleichen, schlichten Stil.**
    - Store- und Eventseiten teilen sich einen Kopfbereich: Bild links, Titel, Faktenliste und Buttons rechts (`detail-hero`, `fact-list`).
    - Darunter folgen Inhalt und Seitenspalte (`layout-aside`) mit Infokarten (`info-card`): Öffnungszeiten, Kontakt, Anfahrt, Leistungen.
    - Hervorgehoben wird nur das Kurgäste-Special in Bad Sassendorf. Es ist die einzige Fläche mit Rosé-Hintergrund (`highlight`).
    - Formulare sind in nummerierte Schritte gegliedert. Die Store-Auswahl erfolgt über Bildkarten (`choice-card`).
    - Jede Seite endet mit einer ruhigen Abschlussbox (`cta-band`, jetzt Rosé statt Bordeaux).
    - Alle Texte stammen von handundwerk-soest.de (FAQ, Gutscheine, Über uns, Rückerstattung). Fehlende Inhalte sind als Platzhalter markiert.
18. **Buchung über RequestHub.**
    - Der Menüpunkt heißt jetzt „Events & Specials“, wie die Seite.
    - Jedes Event hat unten auf seiner Seite einen eigenen Buchungsbereich (`#buchung`) mit dem eingebetteten RequestHub-Formular. Dort wählt man nur noch den Store. Alle Buttons „Buchen“ und „Anfragen“ springen dorthin.
    - Die separate Seite `buchung-event.html` entfällt.
    - Gutscheine: Nur noch ein Link „Gutschein online kaufen“, er führt direkt zu `handundwerk.requesthub.de/gutscheine`.
19. **Eine Buchungsseite für alles.**
    - Keramik bemalen und alle Events & Specials nutzen dasselbe RequestHub-Formular auf `buchen.html` (ersetzt `reservieren.html` und den Buchungsbereich auf den Eventseiten).
    - Was gebucht wird, steuert die URL (`?event=jga`, `?store=soest`). Oben auf der Seite steht „Du buchst: …“, darunter lässt sich das Angebot wechseln. (Abgelöst durch Punkt 21.)
    - Alle Buttons, die zum Formular führen, heißen einheitlich „Buchen“ (auch der Header-Button).
20. **Vorbereitet für WordPress (Block-Editor).**
    - Alle Bausteine bestehen nur noch aus Elementen, die Standardblöcke erzeugen: Gruppen statt Listen für Raster, Bilder in `figure`, Öffnungszeiten und Fakten als Tabellen, FAQ als aufklappbare Details-Elemente (ohne Script).
    - Das Script hängt nur noch an CSS-Klassen (`js-…`, `filter-…`) statt an `data-`-Attributen, weil man im Editor Klassen setzen kann, Attribute aber nicht.
    - Ganze Karten sind über den Link in der Überschrift klickbar; das geht auch mit einer normalen verlinkten Überschrift.
    - Das Kontaktformular hat das Markup von Contact Form 7, inklusive Fehlermeldungen und Erfolgsmeldung.
    - Ungenutzte Teile (Galerie-Slider, Auswahlkarten, alte Formularschritte) sind aus CSS und Script entfernt.
21. **Eine Buchungsseite je Angebot** (ersetzt die Angebotsauswahl aus Punkt 19).
    - `buchen.html` ist jetzt die Übersicht aller buchbaren Angebote. Jedes Angebot, also Keramik bemalen und jedes Event & Special, hat eine eigene Seite `buchen-<angebot>.html`.
    - Dort steht direkt das RequestHub-Formular mit den Services dieses Angebots aus allen Stores. Den Store wählt man im Formular, eine eigene Store-Auswahl auf der Seite gibt es nicht (wäre doppelt).
    - Das geht, weil RequestHub Services gezielt über `?sv=<ID>&sv=<ID>` laden kann. Die IDs je Store stehen in `stores.json` (Keramik bemalen) und `events.json` (`bookingServices`). Zuordnung am 10.12.2026 in RequestHub geprüft: erste ID Soest, zweite Bad Sassendorf.
    - Stores ohne Online-Buchung (Menden, Dortmund) stehen als Hinweis mit Kontakt-Link unter dem Formular. Babyfußabdruck hat noch gar keinen Service und zeigt nur den Hinweis.
    - Store-Kacheln und Storeseiten führen zur Keramik-Buchungsseite.
22. **Events und Specials getrennt.**
    - Navigation: „Events“ und „Specials“ statt „Events & Specials“, jeweils mit eigener Seite (`events.html`, `specials.html`).
    - **Events** sind dauerhaft und haben eine eigene Seite plus Buchungsseite: Anlässe (Kindergeburtstag, JGA …) und feste Angebote (Babyfußabdruck, Kurgäste-Special; Filter „Besondere Angebote“, Badge „Angebot“).
    - **Specials** sind kurzfristige Aktionen (z. B. Weihnachtskugel-Workshop) und bestehen nur aus einer Kachel: Bild, Label, Titel, Zeitraum + Store, Kurztext, Preis, Button „Buchen“ direkt zu RequestHub. Keine eigene Seite, keine Buchungsseite. Grund: Sie wechseln oft, so ist nur eine Stelle zu pflegen und es entstehen keine toten Links.
    - Startseite: eigene Sektion „Specials – Nur für kurze Zeit“ (entfällt, wenn keins läuft) und darunter „Events – Besondere Momente in Keramik“.
    - `buchen.html` zeigt unter den Angeboten zusätzlich die aktuellen Specials.
23. **Schlichter, weniger Kontrast.**
    - Header: kein vollbreiter Bordeaux-Streifen mehr, sondern ein **schwebender, abgerundeter Balken** in Containerbreite (Creme, leicht durchscheinend, feiner Rand, kleiner Schatten, beim Scrollen etwas stärker). Logo 44 px.
    - Buttons im Header: „Kontakt“ als Kontur, „Buchen“ in Bordeaux. Kein Orange-Button mehr, die Varianten „Akzent“ und „Kontur hell“ sind entfernt.
    - Footer: hell wie die Seite statt Bordeaux, nur durch eine feine Linie getrennt.
    - Hinweisleiste: Blush statt Sand. Badges „Angebot“/„Special“: Blush statt Orange. Zeitraum auf Special-Kacheln in gedämpftem Text statt Orange.
    - Orange bleibt nur noch für Textlinks und das Logo.
24. **Header liegt direkt auf der Seite.** Kein eigener Streifen mehr zwischen Hinweisleiste und Seitenanfang: Der Balken schwebt auf dem Hero-Bild bzw. über dem Seitenkopf. Seitenköpfe bekommen oben die Header-Höhe als Abstand, damit nichts verdeckt wird. Die Hinweisleiste bleibt ganz oben. Mobil (unter 600 px) ist der Balken flacher: 52 statt 64 px, Logo 36 px, kleinere Buttons.
25. **Header und Footer leicht wärmer:** Balken und Footer in Blush (`#FBEBE1`, ganz leicht orange) statt Creme. Aktiver Menüpunkt, Hover und Menü-Button in Blush-Deep, damit sie sich vom Balken abheben.
26. **Ein Formular pro Angebot und Store** (ersetzt die Store-Wahl im Formular aus Punkt 21).
    - Jede Buchungsseite `buchen-<angebot>-<store>.html` lädt genau einen RequestHub-Service, im Formular muss man nichts mehr auswählen.
    - Den Store wählt man vorher: Der Header-Button „Buchen“ öffnet ein kleines Menü mit den vier Stores und führt zu Keramik bemalen im gewählten Store. Event-Kacheln, Eventseiten, Kacheln auf `buchen.html` und Specials haben dasselbe Menü mit den Stores des Angebots (Specials direkt zu RequestHub).
    - Store-Kacheln und Storeseiten führen ohne Menü direkt zur Keramik-Seite ihres Stores.
    - Stores ohne Online-Buchung stehen im Menü als „(auf Anfrage)“ und führen zum Kontaktformular mit vorgewähltem Store.
    - Das Menü ist ein Details-Block (kein eigenes Script nötig), in Kacheln öffnet es nach oben, damit es nicht abgeschnitten wird.
27. **Feinschliff Inhalte.**
    - „Specials“ heißen jetzt **„Specials des Monats“** (Menü, Seite, Startseite, Buchungsübersicht). Die Adresse bleibt `specials.html`.
    - **Gutscheine:** nur noch ein erklärender Text und der Button „Gutschein online kaufen“, keine getrennten Kacheln für Online- und Papiergutschein.
    - **Keine Telefonnummern** mehr (Storeseiten, Kontaktseite), da es keine telefonische Erreichbarkeit gibt.
    - **Storeseiten:** Abschnitt „Gut zu wissen“ (Beschreibung und Besonderheiten) entfernt, der Text im Kopf reicht. Anfahrt & Parken, Barrierefreiheit, Öffnungszeiten und Kontakt bleiben.
    - Zwischen 1100 und 1279 px wird der Schriftzug neben dem Logo ausgeblendet, damit das längere Menü in eine Zeile passt.
28. **Startseite entschlackt (weniger Template-Look, nach Impeccable-Kritik).**
    - Keine kleinen Eyebrow-Zeilen mehr über den Überschriften und in den Kacheln von „Schenken & stöbern“. Die Überschriften heißen direkt „Unsere Stores“, „Specials des Monats“, „Events“, „So funktioniert’s“.
    - Kategorie-Chips („Angebot“/„Anlass“) auf den kompakten Event-Kacheln und das doppelte „Kurgäste-Special“-Chip an der kompakten Store-Kachel entfernt.
    - Hero: höchstens drei Bilder; Haltung und Einladung in **einem** Text zusammengefasst („Ein kreatives Wohnzimmer ohne Leistungsdruck: …“).
    - Alle vier Stores bleiben als Kacheln auf der Startseite, auch Menden und Dortmund mit Platzhaltern.
    - Ablauf ohne Kacheln (`steps--plain`): feine Linie oben, große Ziffer, Text.
    - Gutscheine, Stempelkarte und Galerie als drei Bild-Text-Bänder (`teaser`, Bildseite wechselt) mit je einem Button, statt Bento-Kacheln.
29. **Feinschliff Startseite (Impeccable polish).**
    - „Zum Inhalt springen“-Link: beim Hover kein Orange mehr auf Bordeaux (Kontrast 1,7:1 → weiß).
    - Weihnachtsleiste ohne 🎄-Emojis.
    - Geprüft: Kontrast aller Texte, Abstände, kein horizontales Scrollen bei 1440/1280/768/390 px. Die übrigen Detektor-Meldungen (enge Abstände an Sektionslinien, Creme-Hintergrund, kursive Serif-Überschrift) sind Fehlalarme bzw. bewusste Markenentscheidungen.
30. **Keine Eyebrows mehr auf der ganzen Website.**
    - Die Bausteine `sectionHeader()`, `pageHero()` und `detailHero()` geben keine kleine Zeile über der Überschrift mehr aus. Das betrifft Store-, Event-, Buchungs-, FAQ-, Gutschein-, Events- und Über-uns-Seite.
    - Buchungsseiten: der Store steht jetzt im Titel („JGA in Soest buchen“) statt in der Zeile darüber.
    - Eventseiten: kein Kategorie-Chip („Angebot“/„Anlass“) mehr auf dem Kopfbild.
    - Hinweisboxen (`notice`, z. B. Impressum/Datenschutz): feiner Rahmen rundum statt dickem Balken links.
31. **Unterseiten nach Impeccable-Kritik (Store, Event, Buchung, Events, FAQ).**
    - Buchungsseite: Kurzinfo-Tabelle (Preis, Dauer, Gruppengröße, Termine, Store) und Store-Wechsel **über** dem Formular, kein wiederholter Teaser. „Formular lädt nicht? Direkt bei RequestHub öffnen“ steht über dem Formular, hinter dem Formular der Hinweis „Formular wird geladen …“, kein Lazy-Load.
    - Eventseite: Der Teaser wird nicht mehr wiederholt. „Was euch erwartet“ erscheint nur bei eigenem Text (zurzeit Babyfußabdruck, Kindergeburtstag, Kurgäste-Special, Gruppen & Teams), sonst nur „Das ist inklusive“. Statt zweiter Buchen-Box ein Satz unter den Buttons („Termine auf Anfrage: …“).
    - Event-Kacheln auf `events.html` ohne Kategorie-Chip (der Filter nach Art bleibt).
    - Info-Karten ohne Rahmen, nur Linie oben; Rahmen bleiben klickbaren Kacheln vorbehalten.
    - Kennzahlen-Kästen (FAQ-Preise, „Feiern bei Hand und Werk“) als ruhige Tabelle.
    - FAQ: Ablauf ohne Kacheln (Ziffer über dem Bild), Sprunglinks zu den Fragen-Gruppen.
    - Handy: Im Header ist „Hand und Werk“ neben dem Logo wieder zu sehen.
    - Bewusst nicht geändert: Kontakt-Karte auf der Storeseite (soll laut Vorgabe bleiben), Filter auf `events.html` (nach Art wie bisher).
32. **Katalog-Kacheln auf der Startseite (Variante A aus dem Kachel-Test).**
    - Stores und Events ohne Kasten und Rahmen: Bild mit leicht unregelmäßiger Rundung (`--radius-image`), darunter Titel, Adresse bzw. Preis frei stehend.
    - Stores behalten das Öffnungszeiten-Dropdown („Heute …“ / „Alle Zeiten“) und haben die Links „Mehr Infos“ und „Buchen →“; Events „Mehr Infos“ und „Buchen“ als Text-Link mit Store-Menü (`booking-menu--text`).
    - Ganze Kachel klickbar, auf dem Handy weiter zum Wischen.
    - Danach auf **alle Kacheln** übertragen: Stores-Übersicht (mit Kurztext und „Mit Kurgäste-Special“), Events-Übersicht (mit Kurztext, Preis · Stores statt Chips), Buchen-Übersicht, „Weitere Events“, Events auf den Store-Seiten und Specials (nicht klickbar, Art · Zeitraum · Store als Infozeile, Preis und Buchen-Menü). Die alten Bausteine `storeCard`, `storeCardCompact`, `eventCard`, `eventCardCompact` und `specialCard` sind entfernt.
33. **Dezentere Bildrundungen.** Alle Bilder (Kacheln, Bild-Text-Bänder, Detailköpfe, Ablauf, Galerie, Karte) nutzen ein gemeinsames Token `--radius-image` (7/10/6/9 px, leicht unregelmäßig) statt 16–30 px. Buttons, Header-Balken und Menüs behalten ihre Rundung.
34. **Feinschliff Detailseiten.**
    - Handy: Auf Store- und Eventseiten stehen „Buchen“ und „Frage stellen“ wieder **unter** der Faktentabelle (Preis, Stores …), wie auf dem Desktop.
35. **Buchen ohne Übersichtsseite, Feinschliff Header und Eventseiten.**
    - `buchen.html` entfällt. Jeder Buchen-Button öffnet direkt das Store-Menü; Keramik bemalen heißt überall „Maltermin buchen“ (Header, Hero, FAQ, Galerie, Über uns, Store-Kacheln, Storeseiten). Brotkrumen der Buchungsseiten: Angebot › Store.
    - Handy unter 480 px: Schriftzug neben dem Logo ausgeblendet, damit „Maltermin buchen“ und der Menü-Button Platz haben (der Logo-Stempel trägt den Namen).
    - Header-Hover: `--color-nav-hover` ist ein leichter warmer Schleier (Orange-Strong 5,5 %). Er dunkelt den Balken überall gleich stark ab, auf dem Foto der Startseite genauso sichtbar wie auf hellen Unterseiten. Der aktuelle Reiter bleibt kräftiger (Blush-Deep).
    - Eventseiten: „Was euch erwartet“ und „Das ist inklusive“ gleichwertig nebeneinander (`.layout-split`, gleiche Überschrift, keine eigene Linie). Ohne eigenen Text steht „Das ist inklusive“ allein im Abschnitt.
    - Öffnungszeiten in Kachelreihen: Aufklappen verschiebt die Nachbarkacheln nicht mehr (`main.js` hält deren Höhe).
35. **Ruhigere Handy-Ansicht** (nur unter 600 px, Desktop unverändert).
    - Hero: nur der erste Satz und nur „Maltermin buchen“; „Stores ansehen“ entfällt, weil die Stores direkt folgen.
    - „So funktioniert’s“: knappe Liste mit Ziffer links, Titel und Satz rechts.
    - Gutscheine, Stempelkarte, Galerie: Bilder im Breitformat 16:9 statt 4:3.
    - Abschnitte ohne Trennlinien und mit weniger Abstand; „Alle … →“ steht rechts neben der Überschrift.
    - Store-Kacheln: ohne „Mehr Infos“ (der Name verlinkt schon), Öffnungszeiten als schlichte Zeile „Heute …“ mit kleinem Pfeil statt „Alle Zeiten ▾“ zwischen Linien.
    - Specials-Kachel: Bild im Breitformat 16:9.
    - Storeseiten: Sobald die Infos einspaltig stehen (unter 900 px), kommen Öffnungszeiten und Kontakt zuerst, danach Anfahrt & Parken und Barrierefreiheit (`.layout-aside--side-first`).
    - WordPress: Dort steckt „Alle … →“ in einem Absatz. Die Regel für „rechts neben der Überschrift“ steht deshalb zusätzlich in `wp-blocks.css`.
36. **Neuer Look „Galerie“ auf der ganzen Website** (aus Entwurf C, `entwurf-c-galerie.html`). Aufbau, Inhalte, Buchungslogik und Abläufe bleiben gleich, nur das Aussehen ändert sich.
    - **Idee:** Die Website ist eine helle Galeriewand, die Keramik und die Fotos sind die Werke. Wenig Farbe, viel Luft, klare Linien; Bordeaux nur dort, wo gehandelt wird (Buttons, Links, Gutschein).
    - **Farben:** Grund Weiß `#FDFDFC` (Wand), Text Tinte `#231A1B` (warmes Schwarz), gedämpft `#6C6264`, Linie `#E7E2DF`. Neu: Leinen `#F8F2EE` (abgesetzte Bänder), Ton `#E8D9C5` (Grund hinter Bildern und Platzhaltern), Rosé `#F2DCD8` (statt Blush `#FBEBE1`). Links Bordeaux statt Orange. Orange bleibt nur im Logo und als Warnrahmen.
    - **Schrift:** eine Schrift für alles, *Hanken Grotesk* (variabel, lokal eingebunden, ersetzt Noto Serif Display und Karla). Überschriften 600 mit engem Zeichenabstand, Fließtext 16 px, Navigation und Links 14 px.
    - **Header:** keine schwebende Pille mehr, sondern eine schlichte weiße Leiste mit Linie unten (76 px, Handy 62 px), sticky. Navigation gedämpft, aktiver Reiter unterstrichen. „Kontakt“ (Kontur in Tinte) und „Maltermin buchen“ (Bordeaux) bleiben. Handy-Menü klappt als weißes Feld unter der Leiste auf. Seiten beginnen unter dem Header, nicht mehr darunter geschoben.
    - **Startseite:** Hero-Bild über die volle Breite ohne Text darauf, darunter das „Schild“ (Überschrift links, Text und Buttons rechts). Stores versetzt gehängt (Hoch- und Querformate), ein laufendes Special groß, Events quadratisch, „So funktioniert’s“ als Bildfolge, Gutschein & Co. als eigenes Leinen-Band mit großem Bordeaux-Gutschein und zwei kleinen Karten (Stempelkarte, Galerie).
    - **Abschnitte:** viel Abstand nach oben (72–120 px), keine Linien zwischen Abschnitten; dafür eine Linie in Tinte unter jeder Abschnittsüberschrift, „Alle …“ klein und gedämpft daneben.
    - **Bilder und Flächen:** eckig (`--radius-image: 0`, Flächen 2 px), Bilder auf Tongrund, langsamer Zoom (1,2 s) beim Darüberfahren. Rund bleiben nur Buttons, Chips, Burger und Social-Icons.
    - **Unterseiten:** Seitenkopf wie ein Ausstellungsschild (große Überschrift, gedämpfter Text, feine Linie), Detailkopf mit großem Bild links, auf dem Handy über die volle Breite. Faktenlisten, Infokarten und FAQ beginnen mit einer Linie in Tinte. Abschluss-Bänder, Hervorhebungen und Bild-Text-Bänder auf Leinen mit feiner Linie statt Blush.
    - Die Handy-Regeln aus Punkt 35 gelten weiter (ein Satz und ein Button im Hero, Store-Kacheln ohne „Mehr Infos“, Wischreihen jetzt 72 % breit). Punkt 33 (unregelmäßige Rundung) ist damit ersetzt.
    - Die Entwürfe A, B und C bleiben als Testseiten (`entwurf-*.html`, erzeugt von `entwuerfe/build-entwuerfe.js`).
