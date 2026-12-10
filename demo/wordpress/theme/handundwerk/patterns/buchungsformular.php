<?php
/**
 * Title: Buchungsformular (RequestHub)
 * Slug: handundwerk/buchungsformular
 * Categories: handundwerk
 * Keywords: buchen, buchung, requesthub, formular
 * Description: Für eine Buchungsseite /buchen/<angebot>/ (Vorlage: buchen-jga.html). Custom-HTML-Block mit dem RequestHub-Formular. In der Adresse je Store eine Service-ID: …/buchen?sv=<ID Soest>&amp;sv=<ID Bad Sassendorf> (beide Stellen: iframe und Link). Den Store wählt man im Formular. Der Hinweis-Absatz nennt die Stores, in denen das Angebot noch nicht online buchbar ist (sonst löschen).
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"className":"booking","layout":{"type":"default"}} -->
<div class="wp-block-group booking"><!-- wp:html -->
<div class="booking-embed">
  <iframe class="booking-embed__frame" src="https://handundwerk.requesthub.de/buchen?sv=1786987456779&amp;sv=1788766079057" title="Buchungsformular" loading="lazy"></iframe>
  <p class="booking-embed__fallback">Formular wird nicht angezeigt? <a href="https://handundwerk.requesthub.de/buchen?sv=1786987456779&amp;sv=1788766079057" target="_blank" rel="noopener">In neuem Tab öffnen</a></p>
</div>
<!-- /wp:html -->

<!-- wp:paragraph {"className":"booking__note"} -->
<p class="booking__note">In Menden und Dortmund kannst du dieses Angebot noch nicht online buchen. <a href="/kontakt/">Schreib uns</a>, dann klären wir deinen Termin persönlich.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->
