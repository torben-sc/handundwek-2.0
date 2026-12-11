<?php
/**
 * Title: Special – Beitragsinhalt
 * Slug: handundwerk/special-inhalt
 * Categories: handundwerk
 * Keywords: special, workshop, aktion, beitrag
 * Post Types: post
 * Description: Inhalt für einen Special-Beitrag (Kategorie "Specials"). Titel = Beitragstitel, Bild = Beitragsbild. Hier nur: Art · Zeitraum · Store, zwei Sätze Text, Preis und Buchen-Menü (Details-Block): je Store ein Listeneintrag mit der RequestHub-Adresse dieses Stores (…/buchen?sv=<Service-ID>), öffnet in neuem Tab.
 *
 * @package handundwerk
 */

?>
<!-- wp:paragraph {"className":"catalog-card__meta"} -->
<p class="catalog-card__meta">Workshop · [Zeitraum] · Soest</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"catalog-card__text"} -->
<p class="catalog-card__text">Gestaltet drei individuelle Weihnachtskugeln bei Punsch, Leckereien und Weihnachtsstimmung. Farben, Glasur und Brennen sind inklusive.</p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"catalog-card__links","layout":{"type":"default"}} -->
<div class="wp-block-group catalog-card__links"><!-- wp:paragraph {"className":"catalog-card__price"} -->
<p class="catalog-card__price">[Preis]</p>
<!-- /wp:paragraph -->

<!-- wp:details {"className":"booking-menu js-booking-menu booking-menu--sm booking-menu--text booking-menu--up"} -->
<details class="wp-block-details booking-menu js-booking-menu booking-menu--sm booking-menu--text booking-menu--up"><summary>Buchen</summary><!-- wp:list {"className":"booking-menu__list"} -->
<ul class="wp-block-list booking-menu__list"><!-- wp:list-item -->
<li><a href="https://handundwerk.requesthub.de/buchen?sv=1791650759247" target="_blank" rel="noreferrer noopener">Soest</a></li>
<!-- /wp:list-item --></ul>
<!-- /wp:list --></details>
<!-- /wp:details --></div>
<!-- /wp:group -->
