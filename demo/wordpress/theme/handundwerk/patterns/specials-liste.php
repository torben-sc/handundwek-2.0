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
<div class="wp-block-query specials-list"><!-- wp:post-template {"className":"card-grid card-grid--3"} -->
<!-- wp:group {"tagName":"article","className":"event-card special-card","layout":{"type":"default"}} -->
<article class="wp-block-group event-card special-card"><!-- wp:post-featured-image {"aspectRatio":"3/2","className":"event-card__media"} /-->

<!-- wp:group {"className":"event-card__body","layout":{"type":"default"}} -->
<div class="wp-block-group event-card__body"><!-- wp:post-title {"level":3,"className":"event-card__title"} /-->

<!-- wp:post-content {"layout":{"type":"default"}} /--></div>
<!-- /wp:group --></article>
<!-- /wp:group -->
<!-- /wp:post-template -->

<!-- wp:query-no-results -->
<!-- wp:paragraph {"className":"empty-state"} -->
<p class="empty-state">Gerade laufen keine Specials. Schau bald wieder vorbei oder folg uns auf Instagram, dann verpasst du keins.</p>
<!-- /wp:paragraph -->
<!-- /wp:query-no-results --></div>
<!-- /wp:query -->
