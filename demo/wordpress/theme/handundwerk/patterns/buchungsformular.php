<?php
/**
 * Title: Buchungsformular (RequestHub)
 * Slug: handundwerk/buchungsformular
 * Categories: handundwerk
 * Keywords: buchen, buchung, requesthub, formular
 * Description: Für eine Buchungsseite /buchen/<angebot>-<store>/ (Vorlage: buchen-jga-soest.html). Custom-HTML-Block mit dem RequestHub-Formular für GENAU EINEN Service: …/buchen?sv=<Service-ID dieses Stores> (an beiden Stellen: iframe und Link). Darunter Links zu den anderen Stores dieses Angebots.
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"className":"booking","layout":{"type":"default"}} -->
<div class="wp-block-group booking"><!-- wp:html -->
<div class="booking-embed">
  <iframe class="booking-embed__frame" src="https://handundwerk.requesthub.de/buchen?sv=1786987456779" title="Buchungsformular" loading="lazy"></iframe>
  <p class="booking-embed__fallback">Formular wird nicht angezeigt? <a href="https://handundwerk.requesthub.de/buchen?sv=1786987456779" target="_blank" rel="noopener">In neuem Tab öffnen</a></p>
</div>
<!-- /wp:html -->

<!-- wp:paragraph {"className":"booking__note"} -->
<p class="booking__note">Lieber in einem anderen Store? <a href="/buchen/jga-bad-sassendorf/">Bad Sassendorf</a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->
