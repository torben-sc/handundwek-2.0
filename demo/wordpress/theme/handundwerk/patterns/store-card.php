<?php
/**
 * Title: Store-Kachel
 * Slug: handundwerk/store-card
 * Categories: handundwerk
 * Keywords: store, kachel, karte, öffnungszeiten
 * Description: Katalog-Kachel für einen Store (Vorlage: storeCardCatalog() in build/components.js): kein Kasten, Bild, Titel mit Link (ganze Kachel klickbar), Adresse, aufklappbare Öffnungszeiten (Details-Block mit Tabelle; die Zeile "Heute …" setzt das Script), Links „Mehr Infos“ und „Buchen“ (direkt zu /buchen/keramik-bemalen-<store>/; ohne Online-Buchung /kontakt/?store=<store>). Auf /stores/ zusätzlich den Kurztext (catalog-card__text). Am besten als synchronisierte Vorlage je Store anlegen.
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"tagName":"article","className":"catalog-card","layout":{"type":"default"}} -->
<article class="wp-block-group catalog-card"><!-- wp:image {"sizeSlug":"large","className":"catalog-card__media"} -->
<figure class="wp-block-image size-large catalog-card__media"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/img_4618.jpeg' ) ); ?>" alt="[Foto des Stores ersetzen]"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3,"className":"catalog-card__title"} -->
<h3 class="wp-block-heading catalog-card__title"><a href="/stores/soest/">Store Soest</a></h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"catalog-card__meta"} -->
<p class="catalog-card__meta">Salzgasse 3, 59494 Soest</p>
<!-- /wp:paragraph -->

<!-- wp:details {"className":"store-card__hours-toggle js-today-hours"} -->
<details class="wp-block-details store-card__hours-toggle js-today-hours"><summary>Öffnungszeiten</summary><!-- wp:table {"className":"hours js-hours"} -->
<figure class="wp-block-table hours js-hours"><table><tbody><tr><td>Mi</td><td>18:00–20:30</td></tr><tr><td>Do</td><td>15:00–17:30, 18:00–20:30</td></tr><tr><td>Fr</td><td>15:00–17:30, 18:00–20:30</td></tr><tr><td>Sa</td><td>13:00–15:30, 16:00–18:30</td></tr><tr><td>So</td><td>12:00–14:30, 15:00–17:30</td></tr></tbody></table></figure>
<!-- /wp:table --></details>
<!-- /wp:details -->

<!-- wp:paragraph {"className":"catalog-card__links"} -->
<p class="catalog-card__links"><a class="card-action" href="/stores/soest/">Mehr Infos</a> <a class="card-action catalog-card__book" href="/buchen/keramik-bemalen-soest/">Buchen</a></p>
<!-- /wp:paragraph --></article>
<!-- /wp:group -->
