<?php
/**
 * Title: FAQ-Liste
 * Slug: handundwerk/faq-liste
 * Categories: handundwerk
 * Keywords: faq, fragen, details, accordion
 * Description: Aufklappbare Fragen als Details-Blöcke (Vorlage: faqList() in build/components.js). Für den Store-Filter auf der FAQ-Seite: jede Frage mit filter-alle oder filter-<store>, die Kategorie-Gruppe mit faq-group js-filter-group.
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"className":"faq-list","layout":{"type":"default"}} -->
<div class="wp-block-group faq-list"><!-- wp:details {"className":"faq-item js-filter-item filter-alle"} -->
<details class="wp-block-details faq-item js-filter-item filter-alle"><summary>Ab welchem Alter ist das Bemalen geeignet?</summary><!-- wp:paragraph -->
<p>Für Jung und Alt! Wenn Eltern merken, dass ihr Kind Spaß am Malen hat und eine Weile stillsitzen kann, ist es herzlich willkommen.</p>
<!-- /wp:paragraph --></details>
<!-- /wp:details -->

<!-- wp:details {"className":"faq-item js-filter-item filter-alle"} -->
<details class="wp-block-details faq-item js-filter-item filter-alle"><summary>Muss ich vorher reservieren?</summary><!-- wp:paragraph -->
<p>Wir empfehlen eine Reservierung, aber du kannst es gerne als Walk-in versuchen – je nach Verfügbarkeit freuen wir uns über spontane Besuche!</p>
<!-- /wp:paragraph --></details>
<!-- /wp:details --></div>
<!-- /wp:group -->
