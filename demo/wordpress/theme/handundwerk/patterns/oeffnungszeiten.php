<?php
/**
 * Title: Öffnungszeiten (Tabelle)
 * Slug: handundwerk/oeffnungszeiten
 * Categories: handundwerk
 * Keywords: öffnungszeiten, zeiten, store
 * Description: Öffnungszeiten als Tabelle (Vorlage: openingHours() in build/components.js). Erste Spalte = Tag, zweite = Zeiten oder "geschlossen". Der heutige Tag wird automatisch hervorgehoben. Ohne die Klasse hours--table erscheint die kompakte Variante für Kacheln.
 *
 * @package handundwerk
 */

?>
<!-- wp:table {"hasFixedLayout":false,"className":"hours js-hours hours--table"} -->
<figure class="wp-block-table hours js-hours hours--table"><table><tbody><tr><td>Montag</td><td>geschlossen</td></tr><tr><td>Dienstag</td><td>geschlossen</td></tr><tr><td>Mittwoch</td><td>18:00–20:30</td></tr><tr><td>Donnerstag</td><td>15:00–17:30<br>18:00–20:30</td></tr><tr><td>Freitag</td><td>15:00–17:30<br>18:00–20:30</td></tr><tr><td>Samstag</td><td>13:00–15:30<br>16:00–18:30</td></tr><tr><td>Sonntag</td><td>12:00–14:30<br>15:00–17:30</td></tr></tbody></table></figure>
<!-- /wp:table -->
