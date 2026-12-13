<?php
/**
 * Hand und Werk – Child-Theme von Extendable.
 *
 * - bindet das CSS und Script aus dem Prototyp ein (Frontend + Editor)
 * - registriert Button-Stile und die Vorlagen-Kategorie "Hand und Werk"
 *
 * CSS/JS in assets/ NICHT hier bearbeiten, sondern in demo/css bzw. demo/js
 * und dann `node build/sync-theme.js` ausführen (Ausnahme: assets/css/wp-blocks.css).
 *
 * @package handundwerk
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Extendable-CSS und -Scripts abschalten: Das Aussehen kommt komplett aus demo/css
 * (plus wp-blocks.css). Extendables Stylesheets, sein Header-Script und sein
 * Navigations-Script (klont Logo und Titel ins Handy-Menü) überschreiben sonst
 * Regeln aus der Demo. Extendable prüft mit function_exists(), darum reichen
 * hier leere Fassungen.
 */
function extendable_styles() {}
function extendable_enqueue_navigation_customizations() {}

function huw_remove_parent_scripts() {
	wp_dequeue_script( 'extendable-header' );
}
add_action( 'wp_enqueue_scripts', 'huw_remove_parent_scripts', 20 );

/**
 * Keine WordPress-Standardstile für Blöcke (Tabellenrahmen, Trennlinien usw.),
 * die Demo bringt eigene mit.
 */
function huw_remove_parent_support() {
	remove_theme_support( 'wp-block-styles' );
}
add_action( 'after_setup_theme', 'huw_remove_parent_support', 11 );

/**
 * Reihenfolge der Stylesheets: Tokens → Grundlagen → Bausteine → Seiten → WordPress-Anpassungen.
 */
function huw_stylesheets() {
	return array( 'tokens', 'base', 'components', 'pages', 'wp-blocks' );
}

/**
 * Version = Änderungsdatum der Datei, damit Browser nach Änderungen nicht die alte Fassung nutzen.
 */
function huw_asset_version( $relative_path ) {
	$file = get_stylesheet_directory() . '/' . $relative_path;
	return file_exists( $file ) ? (string) filemtime( $file ) : wp_get_theme()->get( 'Version' );
}

/**
 * Frontend: CSS und Script.
 */
function huw_enqueue_assets() {
	$uri      = get_stylesheet_directory_uri();
	$previous = array();

	foreach ( huw_stylesheets() as $name ) {
		$path = "assets/css/{$name}.css";
		wp_enqueue_style( "huw-{$name}", "{$uri}/{$path}", $previous, huw_asset_version( $path ) );
		$previous = array( "huw-{$name}" );
	}

	wp_enqueue_script(
		'huw-main',
		"{$uri}/assets/js/main.js",
		array(),
		huw_asset_version( 'assets/js/main.js' ),
		array(
			'strategy'  => 'defer',
			'in_footer' => true,
		)
	);
}
add_action( 'wp_enqueue_scripts', 'huw_enqueue_assets' );

/**
 * Editor: dasselbe CSS, damit Vorlagen im Editor wie auf der Seite aussehen.
 */
function huw_editor_styles() {
	add_theme_support( 'editor-styles' );
	$files = array();
	foreach ( huw_stylesheets() as $name ) {
		$files[] = "assets/css/{$name}.css";
	}
	add_editor_style( $files );
}
add_action( 'after_setup_theme', 'huw_editor_styles' );

/**
 * Button-Stile: nur "Standard" (Bordeaux) und "Kontur" (is-style-outline) aus WordPress.
 * Bewusst keine weiteren Farbvarianten, damit die Seite ruhig bleibt.
 */

/**
 * Buchungsformular (RequestHub): [hw_booking sv="<Service-ID>" title="JGA Soest"]
 * Gibt dasselbe iframe aus wie die Demo (booking-embed__frame), ohne loading="lazy".
 */
function huw_booking_shortcode( $atts ) {
	$atts = shortcode_atts(
		array(
			'sv'    => '',
			'title' => 'Buchungsformular',
		),
		$atts,
		'hw_booking'
	);
	if ( '' === $atts['sv'] ) {
		return '';
	}
	$url = 'https://handundwerk.requesthub.de/buchen?sv=' . rawurlencode( $atts['sv'] );
	return sprintf(
		'<iframe class="booking-embed__frame" src="%s" title="%s"></iframe>',
		esc_url( $url ),
		esc_attr( 'Buchungsformular ' . $atts['title'] )
	);
}
add_shortcode( 'hw_booking', 'huw_booking_shortcode' );

/**
 * Filterleiste (Events nach Art, FAQ nach Store) wie filterBar() in build/components.js.
 * [hw_filter label="Nach Art filtern" werte="alle:Alle|angebot:Besondere Angebote|anlass:Feiern & Anlässe"]
 * Der erste Wert ist vorgewählt; main.js (.js-filter) übernimmt den Rest.
 */
function huw_filter_shortcode( $atts ) {
	$atts = shortcode_atts( array( 'label' => 'Filtern', 'werte' => '' ), $atts, 'hw_filter' );
	$out  = '<div class="filter js-filter" role="group" aria-label="' . esc_attr( $atts['label'] ) . '">';
	foreach ( array_filter( explode( '|', $atts['werte'] ) ) as $i => $pair ) {
		list( $value, $text ) = array_pad( explode( ':', $pair, 2 ), 2, '' );
		$out .= '<button class="filter__btn" type="button" value="' . esc_attr( trim( $value ) ) . '" aria-pressed="' . ( 0 === $i ? 'true' : 'false' ) . '">' . esc_html( trim( $text ) ) . '</button>';
	}
	return $out . '</div>';
}
add_shortcode( 'hw_filter', 'huw_filter_shortcode' );

/**
 * Aktuelles Jahr für die Copyright-Zeile im Footer: [hw_jahr]
 */
function huw_year_shortcode() {
	return esc_html( wp_date( 'Y' ) );
}
add_shortcode( 'hw_jahr', 'huw_year_shortcode' );

/**
 * Menü-Button für das Handy-Menü wie in der Demo: wird ans Ende der Gruppe
 * .site-header__actions (parts/header.html) gehängt. Öffnen/Schließen von
 * #mobile-menu übernimmt assets/js/main.js.
 */
function huw_header_burger( $html, $block ) {
	$class = $block['attrs']['className'] ?? '';
	if ( ! preg_match( '/(^|\s)site-header__actions(\s|$)/', $class ) ) {
		return $html;
	}
	$burger = '<button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="'
		. esc_attr__( 'Menü öffnen', 'handundwerk' ) . '"><span class="burger__bars"></span></button>';
	$pos = strrpos( $html, '</div>' );
	return false === $pos ? $html : substr_replace( $html, $burger . '</div>', $pos, 6 );
}
add_filter( 'render_block_core/group', 'huw_header_burger', 10, 2 );

/**
 * Handy-Menü (#mobile-menu) startet wie in der Demo mit hidden – main.js schaltet es um.
 */
function huw_mobile_menu_hidden( $html, $block ) {
	$class = $block['attrs']['className'] ?? '';
	if ( ! preg_match( '/(^|\s)mobile-menu(\s|$)/', $class ) ) {
		return $html;
	}
	return preg_replace( '/^(\s*<div\b)/', '$1 hidden', $html, 1 );
}
add_filter( 'render_block_core/group', 'huw_mobile_menu_hidden', 10, 2 );

/**
 * Menüpunkt bleibt auf seinen Unterseiten markiert wie in der Demo (aria-current):
 * /events/jga/ → "Events". WordPress markiert nur die exakte Seite (current-menu-item),
 * hier kommt current-menu-ancestor dazu, wenn die aktuelle Adresse mit der des Menüpunkts beginnt.
 */
function huw_nav_ancestor( $html, $block ) {
	$link = untrailingslashit( (string) wp_parse_url( $block['attrs']['url'] ?? '', PHP_URL_PATH ) );
	$here = untrailingslashit( (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH ) );
	if ( '' === $link || $here === $link || 0 !== strpos( $here . '/', $link . '/' ) ) {
		return $html;
	}
	return preg_replace( '/\bwp-block-navigation-item\b(?!__)/', 'wp-block-navigation-item current-menu-ancestor', $html, 1 );
}
add_filter( 'render_block_core/navigation-link', 'huw_nav_ancestor', 10, 2 );

/**
 * Eigene Kategorie für die Vorlagen in /patterns.
 */
function huw_pattern_category() {
	register_block_pattern_category(
		'handundwerk',
		array( 'label' => __( 'Hand und Werk', 'handundwerk' ) )
	);
}
add_action( 'init', 'huw_pattern_category' );
