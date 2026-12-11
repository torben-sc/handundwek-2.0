<?php
/**
 * Title: Event-Kachel
 * Slug: handundwerk/event-card
 * Categories: handundwerk
 * Keywords: event, kachel, karte, anlass, angebot
 * Description: Katalog-Kachel für ein Event (Vorlage: eventCardCatalog() in build/components.js): kein Kasten, Bild, Titel mit Link (ganze Kachel klickbar), Infozeile Preis · Stores, Kurztext (nur auf /events/), Links „Mehr Infos“ und Buchen-Menü als Text-Link. Für den Filter auf /events/ die Klassen filter-<store> und filter-<angebot|anlass> anpassen. Buchen-Menü (Details-Block, booking-menu--text): je Store ein Link auf /buchen/<event>-<store>/, Stores ohne Online-Buchung auf /kontakt/?store=<store> mit "(auf Anfrage)". Kein Kategorie-Badge (der Filter auf /events/ reicht). Kurzfristige Specials nicht hiermit, sondern als Beitrag (Vorlage Special – Beitragsinhalt).
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"tagName":"article","className":"catalog-card js-filter-item filter-soest filter-bad-sassendorf filter-anlass","layout":{"type":"default"}} -->
<article class="wp-block-group catalog-card js-filter-item filter-soest filter-bad-sassendorf filter-anlass"><!-- wp:image {"sizeSlug":"large","className":"catalog-card__media"} -->
<figure class="wp-block-image size-large catalog-card__media"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/img_4618.jpeg' ) ); ?>" alt="Gast bemalt eine Schale in Rosa"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3,"className":"catalog-card__title"} -->
<h3 class="wp-block-heading catalog-card__title"><a href="/events/jga/">JGA</a></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"catalog-card__meta"} -->
<p class="catalog-card__meta">10 € p. P. · Soest · Bad Sassendorf</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph {"className":"catalog-card__text"} -->
<p class="catalog-card__text">Verbringt euren JGA kreativ bei uns, bemalt gemeinsam Keramik und gestaltet eure persönlichen Erinnerungsstücke an einen besonderen Tag.</p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"catalog-card__links","layout":{"type":"default"}} -->
<div class="wp-block-group catalog-card__links"><!-- wp:paragraph {"className":"card-action"} -->
<p class="card-action"><a href="/events/jga/">Mehr Infos</a></p>
<!-- /wp:paragraph -->

<!-- wp:details {"className":"booking-menu js-booking-menu booking-menu--sm booking-menu--text booking-menu--up card-action"} -->
<details class="wp-block-details booking-menu js-booking-menu booking-menu--sm booking-menu--text booking-menu--up card-action"><summary>Buchen</summary><!-- wp:list {"className":"booking-menu__list"} -->
<ul class="wp-block-list booking-menu__list"><!-- wp:list-item -->
<li><a href="/buchen/jga-soest/">Soest</a></li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li><a href="/buchen/jga-bad-sassendorf/">Bad Sassendorf</a></li>
<!-- /wp:list-item --></ul>
<!-- /wp:list --></details>
<!-- /wp:details --></div>
<!-- /wp:group --></article>
<!-- /wp:group -->
