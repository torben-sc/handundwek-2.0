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
 * Button-Stile (zusätzlich zu "Kontur" / is-style-outline aus WordPress).
 * Standard-Button = Bordeaux. "Akzent" = Orange, nur für "Buchen" im Header.
 */
function huw_block_styles() {
	register_block_style(
		'core/button',
		array(
			'name'  => 'accent',
			'label' => __( 'Akzent (Orange)', 'handundwerk' ),
		)
	);
	register_block_style(
		'core/button',
		array(
			'name'  => 'outline-light',
			'label' => __( 'Kontur hell (auf Bordeaux)', 'handundwerk' ),
		)
	);
}
add_action( 'init', 'huw_block_styles' );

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
