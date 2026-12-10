<?php
/**
 * Title: Event-Kachel
 * Slug: handundwerk/event-card
 * Categories: handundwerk
 * Keywords: event, kachel, karte, anlass, angebot
 * Description: Kachel für ein Event (Vorlage: eventCard() in build/components.js). Ganze Kachel klickbar über den Link im Titel. Für den Filter auf /events/ die Klassen filter-<store> und filter-<angebot|anlass> anpassen. Badge: "Angebot" = chip--accent, "Anlass" = chip--sand. Kurzfristige Specials nicht hiermit, sondern als Beitrag (Vorlage Special – Beitragsinhalt).
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"tagName":"article","className":"event-card js-filter-item filter-soest filter-bad-sassendorf filter-anlass","layout":{"type":"default"}} -->
<article class="wp-block-group event-card js-filter-item filter-soest filter-bad-sassendorf filter-anlass"><!-- wp:image {"sizeSlug":"large","className":"event-card__media"} -->
<figure class="wp-block-image size-large event-card__media"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/img_4618.jpeg' ) ); ?>" alt="Gast bemalt eine Schale in Rosa"/></figure>
<!-- /wp:image -->

<!-- wp:paragraph {"className":"event-card__badge chip chip--sand"} -->
<p class="event-card__badge chip chip--sand">Anlass</p>
<!-- /wp:paragraph -->

<!-- wp:group {"className":"event-card__body","layout":{"type":"default"}} -->
<div class="wp-block-group event-card__body"><!-- wp:heading {"level":3,"className":"event-card__title"} -->
<h3 class="wp-block-heading event-card__title"><a href="/events/jga/">JGA</a></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"event-card__text"} -->
<p class="event-card__text">Verbringt euren JGA kreativ bei uns, bemalt gemeinsam Keramik und gestaltet eure persönlichen Erinnerungsstücke an einen besonderen Tag.</p>
<!-- /wp:paragraph -->

<!-- wp:list {"className":"chip-list"} -->
<ul class="wp-block-list chip-list"><!-- wp:list-item -->
<li>Soest</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Bad Sassendorf</li>
<!-- /wp:list-item --></ul>
<!-- /wp:list -->

<!-- wp:group {"className":"event-card__footer","layout":{"type":"default"}} -->
<div class="wp-block-group event-card__footer"><!-- wp:paragraph {"className":"event-card__price"} -->
<p class="event-card__price">10 € p. P.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button {"className":"btn--sm card-action"} -->
<div class="wp-block-button btn--sm card-action"><a class="wp-block-button__link wp-element-button" href="/buchen/jga/">Buchen</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></article>
<!-- /wp:group -->
