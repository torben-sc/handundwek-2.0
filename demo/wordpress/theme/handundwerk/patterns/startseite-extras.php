<?php
/**
 * Title: Startseite: Gutschein & Co.
 * Slug: handundwerk/startseite-extras
 * Categories: handundwerk
 * Keywords: gutschein, stempelkarte, galerie, startseite
 * Description: Abgesetztes Band am Ende der Startseite: Gutschein groß in Bordeaux, Stempelkarte und Galerie als kleine Karten (Vorlage: voucherSection in build/pages/index.js). Bilder nach dem Einfügen in der Mediathek auswählen.
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"tagName":"section","className":"extras","ariaLabel":"Gutscheine, Stempelkarte und Galerie","layout":{"type":"default"}} -->
<section class="wp-block-group extras" aria-label="Gutscheine, Stempelkarte und Galerie"><!-- wp:group {"className":"container extras__grid","layout":{"type":"default"}} -->
<div class="wp-block-group container extras__grid"><!-- wp:group {"tagName":"article","anchor":"gutscheine","className":"voucher","layout":{"type":"default"}} -->
<article id="gutscheine" class="wp-block-group voucher"><!-- wp:image {"sizeSlug":"large","className":"voucher__media"} -->
<figure class="wp-block-image size-large voucher__media"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/images/gutschein.png" alt="Hand und Werk Geschenkgutschein in zwei Händen"/></figure>
<!-- /wp:image -->

<!-- wp:group {"layout":{"type":"default"}} -->
<div class="wp-block-group"><!-- wp:heading {"className":"voucher__title"} -->
<h2 class="wp-block-heading voucher__title">Verschenke kreative Zeit</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"voucher__text"} -->
<p class="voucher__text">Den Gutschein kaufst du online und bekommst ihn direkt per E-Mail. Einlösbar in all unseren Stores.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"className":"btn-group"} -->
<div class="wp-block-buttons btn-group"><!-- wp:button {"className":"btn--lg"} -->
<div class="wp-block-button btn--lg"><a class="wp-block-button__link wp-element-button" href="https://handundwerk.requesthub.de/gutscheine" target="_blank" rel="noreferrer noopener">Gutschein online kaufen</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></article>
<!-- /wp:group -->

<!-- wp:group {"tagName":"article","anchor":"stempelkarte","className":"extras__card","layout":{"type":"default"}} -->
<article id="stempelkarte" class="wp-block-group extras__card"><!-- wp:image {"sizeSlug":"large","className":"extras__card-media extras__card-media--contain"} -->
<figure class="wp-block-image size-large extras__card-media extras__card-media--contain"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/images/stempelkarte.png" alt="Hand und Werk Stempelkarte mit zehn Feldern"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3,"className":"extras__card-title"} -->
<h3 class="wp-block-heading extras__card-title">10 Stempel = 1 Teil gratis</h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"extras__card-text"} -->
<p class="extras__card-text">Für jedes Teil gibt es einen Stempel. Mit zehn Stempeln suchst du dir ein Teil bis 10 € kostenlos aus.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><a class="link-arrow" href="/gutscheine/#stempelkarte">Mehr zur Stempelkarte</a></p>
<!-- /wp:paragraph --></article>
<!-- /wp:group -->

<!-- wp:group {"tagName":"article","anchor":"galerie","className":"extras__card","layout":{"type":"default"}} -->
<article id="galerie" class="wp-block-group extras__card"><!-- wp:image {"sizeSlug":"large","className":"extras__card-media"} -->
<figure class="wp-block-image size-large extras__card-media"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/images/img_4815.jpeg" alt="Person hält eine rot-weiß bemalte Schale"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3,"className":"extras__card-title"} -->
<h3 class="wp-block-heading extras__card-title">Einfach kreativ werden</h3>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"extras__card-text"} -->
<p class="extras__card-text">Eindrücke aus unseren Stores: bemalte Tassen, Teller, Schalen und kreative Momente.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><a class="link-arrow" href="/galerie/">Zur Galerie</a></p>
<!-- /wp:paragraph --></article>
<!-- /wp:group --></div>
<!-- /wp:group --></section>
<!-- /wp:group -->
