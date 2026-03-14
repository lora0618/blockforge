<?php
/**
 * BlockForge Loader Class
 *
 * Automatically scans build/ directory for block.json files and registers all blocks
 *
 * @package BlockForge
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Main loader class for BlockForge plugin
 */
class BlockForge_Loader {

	/**
	 * Single instance of the class
	 *
	 * @var BlockForge_Loader
	 */
	private static $instance = null;

	/**
	 * Registered blocks
	 *
	 * @var array
	 */
	private $blocks = array();

	/**
	 * Get class instance
	 *
	 * @return BlockForge_Loader
	 */
	public static function get_instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Constructor
	 */
	private function __construct() {
		add_action( 'init', array( $this, 'register_blocks' ) );
		add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_editor_assets' ) );
	}

	/**
	 * Scan build directory for block.json files and register all blocks
	 */
	public function register_blocks() {
		$build_dir = BLOCKFORGE_BUILD_DIR;

		if ( ! is_dir( $build_dir ) ) {
			return;
		}

		$block_folders = $this->scan_build_directory( $build_dir );

		foreach ( $block_folders as $block_folder ) {
			$block_json_path = $block_folder . '/block.json';

			if ( file_exists( $block_json_path ) ) {
				$registered = register_block_type( $block_folder );

				if ( $registered ) {
					$block_name = $registered->name;
					$this->blocks[] = $block_name;

					error_log( sprintf( 'BlockForge: Registered block %s', $block_name ) );
				}
			}
		}
	}

	/**
	 * Recursively scan build directory for folders containing block.json
	 *
	 * @param string $directory Directory to scan.
	 * @return array Array of directory paths containing block.json files.
	 */
	private function scan_build_directory( $directory ) {
		$block_folders = array();

		if ( ! is_dir( $directory ) ) {
			return $block_folders;
		}

		$items = new RecursiveIteratorIterator(
			new RecursiveDirectoryIterator( $directory, RecursiveDirectoryIterator::SKIP_DOTS ),
			RecursiveIteratorIterator::SELF_FIRST
		);

		foreach ( $items as $item ) {
			if ( $item->isFile() && 'block.json' === $item->getFilename() ) {
				$block_folders[] = dirname( $item->getPathname() );
			}
		}

		return $block_folders;
	}

	/**
	 * Enqueue editor assets
	 */
	public function enqueue_editor_assets() {
		wp_localize_script(
			'wp-block-editor',
			'blockforgeSettings',
			array(
				'version'    => BLOCKFORGE_VERSION,
				'pluginUrl'  => BLOCKFORGE_PLUGIN_URL,
				'isRtl'      => is_rtl(),
			)
		);
	}

	/**
	 * Get registered blocks
	 *
	 * @return array
	 */
	public function get_registered_blocks() {
		return $this->blocks;
	}
}
