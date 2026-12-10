<?php
/**
 * Title: Special – Beitragsinhalt
 * Slug: handundwerk/special-inhalt
 * Categories: handundwerk
 * Keywords: special, workshop, aktion, beitrag
 * Post Types: post
 * Description: Inhalt für einen Special-Beitrag (Kategorie "Specials"). Titel = Beitragstitel, Bild = Beitragsbild. Hier nur: Zeitraum + Store, zwei Sätze Text, Preis und Button "Buchen" mit der RequestHub-Adresse des Specials (…/buchen?sv=<Service-ID>).
 *
 * @package handundwerk
 */

?>
<!-- wp:paragraph {"className":"special-card__meta"} -->
<p class="special-card__meta">[Zeitraum] · Soest</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"event-card__text"} -->
<p class="event-card__text">Gestaltet drei individuelle Weihnachtskugeln bei Punsch, Leckereien und Weihnachtsstimmung. Farben, Glasur und Brennen sind inklusive.</p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"event-card__footer","layout":{"type":"default"}} -->
<div class="wp-block-group event-card__footer"><!-- wp:paragraph {"className":"event-card__price"} -->
<p class="event-card__price">[Preis]</p>
<!-- /wp:paragraph -->

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button {"className":"btn--sm"} -->
<div class="wp-block-button btn--sm"><a class="wp-block-button__link wp-element-button" href="https://handundwerk.requesthub.de/buchen?sv=1791650759247" target="_blank" rel="noreferrer noopener">Buchen</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group -->
