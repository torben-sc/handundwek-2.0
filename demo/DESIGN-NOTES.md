# Design-Notes – Hand und Werk Prototyp

## Analyse der aktuellen Seite (handundwerk-soest.de)
- **Farben:** Hintergrund Blush `#FBEBE1`, Text/Akzent Bordeaux-Braun `#582A2F`, Sekundär Braun `#744F39`, helles Creme `#F9F8F1`. Das Logo bringt Sand `#F1DBAD` (Kreis) und ein kräftiges Orange `#E84B12` (handgeschriebene Schrift).
- **Schriften:** Überschriften *Noto Serif Display* (500, leicht negativer Zeichenabstand), Fließtext *Karla*. Beide sind im WordPress-Theme „Extendable“ lokal eingebunden. Der Prototyp nutzt dieselben Dateien lokal (kein Google-Fonts-CDN, DSGVO-freundlich).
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
