<?php
/**
 * Title: Buchungsformular (RequestHub)
 * Slug: handundwerk/buchungsformular
 * Categories: handundwerk
 * Keywords: buchen, buchung, requesthub, formular
 * Description: Für eine Buchungsseite /buchen/<angebot>-<store>/ (Vorlage: buchen-jga-soest.html). Custom-HTML-Block mit dem RequestHub-Formular für GENAU EINEN Service: …/buchen?sv=<Service-ID dieses Stores> (an beiden Stellen: iframe und Link). Oben eine Kurzinfo-Tabelle (Preis, Dauer, Gruppengröße, Termine, Store – aus der Eventseite übernehmen) und Links zu den anderen Stores dieses Angebots, dann der Link „Direkt bei RequestHub öffnen“ und das Formular (ohne loading=lazy; der Ladehinweis kommt aus dem CSS).
 *
 * @package handundwerk
 */

?>
<!-- wp:group {"className":"booking","layout":{"type":"default"}} -->
<div class="wp-block-group booking"><!-- wp:group {"className":"booking__summary","layout":{"type":"default"}} -->
<div class="wp-block-group booking__summary"><!-- wp:table {"className":"fact-list"} -->
<figure class="wp-block-table fact-list"><table><tbody><tr><td>Preis</td><td>10 € p. P.<br>zzgl. Keramik, ein Getränk inklusive</td></tr><tr><td>Dauer</td><td>[Dauer folgt]</td></tr><tr><td>Gruppengröße</td><td>bis zu 30 Personen</td></tr><tr><td>Termine</td><td>auf Anfrage</td></tr><tr><td>Store</td><td><a href="/stores/soest/">Salzgasse 3, 59494 Soest</a></td></tr></tbody></table></figure>
<!-- /wp:table -->

<!-- wp:paragraph {"className":"booking__note"} -->
<p class="booking__note">Lieber in einem anderen Store? <a href="/buchen/jga-bad-sassendorf/">Bad Sassendorf</a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:html -->
<p class="booking-embed__fallback">Formular lädt nicht? <a href="https://handundwerk.requesthub.de/buchen?sv=1786987456779" target="_blank" rel="noopener">Direkt bei RequestHub öffnen</a></p>
<div class="booking-embed">
  <iframe class="booking-embed__frame" src="https://handundwerk.requesthub.de/buchen?sv=1786987456779" title="Buchungsformular"></iframe>
</div>
<!-- /wp:html --></div>
<!-- /wp:group -->
