# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Familien und Freundinnen**, die in ihrer Freizeit einen Mal-Besuch planen (spontan oder geplant) und wissen wollen: welcher Store, wann offen, wie läuft es ab, was kostet es.
- **Gruppen und Anlässe**: Kindergeburtstag, JGA, Babyparty, Team- und Weihnachtsfeier. Sie suchen das passende Event und buchen es für einen Store.
- Nebenbei (nicht primär): Gutschein-Schenkende, Kurgäste in Bad Sassendorf.

## Product Purpose

Website des Keramik-Mal-Studios **Hand und Werk** mit Stores in Soest, Menden, Dortmund und Bad Sassendorf. Hauptziel: **Online-Buchungen**. Besucher sollen schnell den Store wählen und das passende Formular (pro Angebot und Store, RequestHub) erreichen. Erfolg = mehr Buchungen mit weniger Rückfragen.

## Positioning

Eine **entspannte kreative Auszeit**: Keramik bemalen ohne Vorkenntnisse, in gemütlicher Atmosphäre, allein, zu zweit oder als Gruppe.

## Operating Context

- Buchung läuft über RequestHub (`handundwerk.requesthub.de`): ein Service pro Angebot und Store, eingebettet als iframe. Gutscheine nur online über RequestHub.
- Live-Seite: WordPress (Child-Theme von Extendable) bei IONOS, gepflegt von der Inhaberin ohne Programmierkenntnisse. Prototyp in `demo/` ist die Quelle für Design und Texte.
- Kontakt nur per E-Mail und Kontaktformular (Contact Form 7), **keine telefonische Erreichbarkeit**.

## Capabilities and Constraints

- Begriffe: **Events** (dauerhafte Angebote/Anlässe mit eigener Seite), **Specials des Monats** (kurzfristige Aktionen, nur Kacheln), Buttons heißen immer „Buchen“.
- Markup muss 1:1 in WordPress-Standardblöcke passen (siehe `CLAUDE.md`).
- Menden und Dortmund noch ohne Online-Buchung („auf Anfrage“), Inhalte dort teils Platzhalter.
- Offen: Workshop-Preise, Inhalte Menden/Dortmund, echte Fotos.

## Brand Commitments

- Name „Hand und Werk“, Sprache Deutsch, du-Form, warm, ohne Werbesprech.
- Schlichtes Erscheinungsbild mit geringen Farbunterschieden; bestehende Farb-Tokens (Bordeaux, Blush, Sand, Creme, Orange) in `demo/css/tokens.css`, keine neuen Farben.

## Evidence on Hand

- Texte, Öffnungszeiten, Events, Specials, FAQ: `demo/data/*.json`.
- Bilder: `demo/assets/images/` (u. a. Gutschein, Stempelkarte); viele Fotos noch Platzhalter.
- Keine Bewertungen, Testimonials oder Zahlen vorhanden: nicht erfinden.

## Product Principles

1. Buchen ist der rote Faden: von jeder Seite in wenigen Klicks zum richtigen Formular für Angebot und Store.
2. Ruhig statt laut: die Seite soll sich wie die Auszeit anfühlen, die sie verkauft.
3. Pflegbar für Nicht-Profis: alles muss in WordPress-Standardblöcken bearbeitbar bleiben.
4. Nichts erfinden: fehlende Inhalte sichtbar als Platzhalter.
