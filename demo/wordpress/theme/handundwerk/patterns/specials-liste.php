<?php
/**
 * Title: Specials-Liste (automatisch aus Beiträgen)
 * Slug: handundwerk/specials-liste
 * Categories: handundwerk
 * Keywords: specials, workshop, aktion, beiträge, abfrage
 * Description: Abfrage-Loop über alle Beiträge der Kategorie "Specials" als Kacheln (Vorlage: specialCard() in build/components.js). Nach dem Einfügen im Abfrage-Loop unter Filter die Kategorie "Specials" wählen. Für Seite /specials/, Startseite und /buchen/. Läuft nichts, erscheint der Leerhinweis.
 *
 * @package handundwerk
 */

?>
<!-- wp:query {"queryId":11,"query":{"perPage":12,"pages":0,"offset":0,"postType":"post","order":"asc","orderBy":"date","inherit":false,"taxQuery":{"category":[]}},"className":"specials-list"} -->
<div class="wp-block-query specials-list"><!-- wp:post-template {"className":"card-grid card-grid--3 card-grid--catalog"} -->
<!-- wp:group {"tagName":"article","className":"catalog-card catalog-card--static","layout":{"type":"default"}} -->
<article class="wp-block-group catalog-card catalog-card--static"><!-- wp:post-featured-image {"aspectRatio":"4/3","className":"catalog-card__media"} /-->

<!-- wp:post-title {"level":3,"className":"catalog-card__title"} /-->

<!-- wp:post-content {"layout":{"type":"default"}} /--></article>
<!-- /wp:group -->
<!-- /wp:post-template -->

<!-- wp:query-no-results -->
<!-- wp:paragraph {"className":"empty-state"} -->
<p class="empty-state">Diesen Monat gibt es keine Specials. Schau bald wieder vorbei oder folg uns auf Instagram, dann verpasst du keins.</p>
<!-- /wp:paragraph -->
<!-- /wp:query-no-results --></div>
<!-- /wp:query -->
