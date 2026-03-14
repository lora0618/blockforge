<?php
/**
 * Plugin Name:       BlockForge
 * Plugin URI:        https://petruskevich.com
 * Description:       Advanced Gutenberg blocks for modern WordPress sites with RTL Hebrew support
 * Version:           1.0.0
 * Requires at least: 6.5
 * Requires PHP:      8.1
 * Author:            Petruskevich.com
 * Author URI:        https://petruskevich.com
 * License:           GPL v2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       blockforge
 * Domain Path:       /languages
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'BLOCKFORGE_VERSION', '1.0.0' );
define( 'BLOCKFORGE_PLUGIN_FILE', __FILE__ );
define( 'BLOCKFORGE_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'BLOCKFORGE_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'BLOCKFORGE_BUILD_DIR', BLOCKFORGE_PLUGIN_DIR . 'build/' );
define( 'BLOCKFORGE_BUILD_URL', BLOCKFORGE_PLUGIN_URL . 'build/' );

/**
 * Load the BlockForge loader class
 */
require_once BLOCKFORGE_PLUGIN_DIR . 'includes/class-blockforge-loader.php';

/**
 * Initialize the plugin
 */
function blockforge_init() {
	BlockForge_Loader::get_instance();
}
add_action( 'plugins_loaded', 'blockforge_init' );

/**
 * Activation hook
 */
function blockforge_activate() {
	if ( version_compare( PHP_VERSION, '8.1', '<' ) ) {
		wp_die(
			esc_html__( 'BlockForge requires PHP version 8.1 or higher.', 'blockforge' ),
			esc_html__( 'Plugin Activation Error', 'blockforge' )
		);
	}

	if ( version_compare( get_bloginfo( 'version' ), '6.5', '<' ) ) {
		wp_die(
			esc_html__( 'BlockForge requires WordPress version 6.5 or higher.', 'blockforge' ),
			esc_html__( 'Plugin Activation Error', 'blockforge' )
		);
	}
}
register_activation_hook( __FILE__, 'blockforge_activate' );

/**
 * Load plugin textdomain
 */
function blockforge_load_textdomain() {
	load_plugin_textdomain( 'blockforge', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'blockforge_load_textdomain' );
