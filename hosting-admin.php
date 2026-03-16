<?php
/**
 * Plugin Name: Hosting Admin
 * Plugin URI: https://wordpress.org/plugins/hosting-admin/
 * Description: Provides a hosting administration panel at /wp-admin/hosting/ for hosting providers to build custom management interfaces.
 * Version: 0.1.0
 * Requires at least: 6.8
 * Requires PHP: 7.4
 * Author: WordPress Contributors
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Network: true
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'HOSTING_ADMIN_VERSION', '0.1.0' );
define( 'HOSTING_ADMIN_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'HOSTING_ADMIN_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

/**
 * Register the 'manage_hosting' capability for super admins.
 *
 * @since 0.1.0
 *
 * @param bool[]   $allcaps Array of key/value pairs where keys represent a capability name
 *                          and boolean values represent whether the user has that capability.
 * @param string[] $caps    Required primitive capabilities for the requested capability.
 * @param array    $args    Arguments that accompany the requested capability check.
 * @param WP_User  $user    The user object.
 * @return bool[] Modified array of capabilities.
 */
function hosting_admin_map_meta_cap( $allcaps, $caps, $args, $user ) {
	if ( in_array( 'manage_hosting', $caps, true ) ) {
		if ( is_multisite() ) {
			if ( is_super_admin( $user->ID ) ) {
				$allcaps['manage_hosting'] = true;
			}
		} else {
			if ( ! empty( $allcaps['manage_options'] ) ) {
				$allcaps['manage_hosting'] = true;
			}
		}
	}
	return $allcaps;
}
add_filter( 'user_has_cap', 'hosting_admin_map_meta_cap', 10, 4 );

/**
 * Register the hosting admin shell page.
 *
 * A single page is registered; the React app with TanStack Router
 * handles all client-side routing from here.
 *
 * @since 0.1.0
 */
function hosting_admin_register_menu() {
	add_menu_page(
		__( 'Hosting' ),
		__( 'Hosting' ),
		'manage_hosting',
		'hosting-admin',
		'hosting_admin_render_app',
		'dashicons-cloud',
		2
	);
}
add_action( 'hosting_admin_menu', 'hosting_admin_register_menu' );

/**
 * Render the hosting admin app container and enqueue the built assets.
 *
 * @since 0.1.0
 */
function hosting_admin_render_app() {
	$asset_file = HOSTING_ADMIN_PLUGIN_DIR . 'build/index.asset.php';

	if ( file_exists( $asset_file ) ) {
		$asset = require $asset_file;
	} else {
		$asset = array(
			'dependencies' => array( 'react', 'react-dom', 'wp-api-fetch' ),
			'version'      => HOSTING_ADMIN_VERSION,
		);
	}

	wp_enqueue_style(
		'hosting-admin-app',
		HOSTING_ADMIN_PLUGIN_URL . 'build/style-index.css',
		array(),
		$asset['version']
	);

	wp_enqueue_script(
		'hosting-admin-app',
		HOSTING_ADMIN_PLUGIN_URL . 'build/index.js',
		$asset['dependencies'],
		$asset['version'],
		true
	);

	wp_localize_script(
		'hosting-admin-app',
		'hostingAdminData',
		array(
			'restUrl'  => esc_url_raw( rest_url( 'hosting/v1/' ) ),
			'nonce'    => wp_create_nonce( 'wp_rest' ),
			'adminUrl' => hosting_admin_url(),
			'siteName' => get_bloginfo( 'name' ),
			'siteUrl'  => home_url(),
		)
	);

	echo '<div id="hosting-admin-app"></div>';
}

/**
 * Replace the WP admin sidebar with an empty container.
 *
 * The React app renders its own sidebar within the content area.
 *
 * @since 0.1.0
 *
 * @param string|null $output The sidebar HTML.
 * @return string Empty string when in hosting admin context.
 */
function hosting_admin_custom_sidebar( $output ) {
	if ( ! is_hosting_admin() ) {
		return null;
	}
	return '';
}
add_filter( 'admin_sidebar_output', 'hosting_admin_custom_sidebar' );

/**
 * Add the hosting-admin body class.
 *
 * @since 0.1.0
 *
 * @param string $classes Space-separated list of CSS classes.
 * @return string Modified class list.
 */
function hosting_admin_body_class( $classes ) {
	if ( is_hosting_admin() ) {
		$classes .= ' hosting-admin';
	}
	return $classes;
}
add_filter( 'admin_body_class', 'hosting_admin_body_class' );

/**
 * Add a Hosting link at the top of the WordPress logo dropdown.
 *
 * @since 0.1.0
 *
 * @param WP_Admin_Bar $wp_admin_bar The WP_Admin_Bar instance.
 */
function hosting_admin_wp_logo_item( $wp_admin_bar ) {
	if ( ! current_user_can( 'manage_hosting' ) || ! function_exists( 'hosting_admin_url' ) ) {
		return;
	}

	$wp_admin_bar->add_node(
		array(
			'parent' => 'wp-logo',
			'id'     => 'hosting-admin',
			'title'  => __( 'Hosting Admin' ),
			'href'   => hosting_admin_url( 'admin.php?page=hosting-admin' ),
		)
	);
}
add_action( 'wp_before_admin_bar_wp_logo_items', 'hosting_admin_wp_logo_item' );

/**
 * Add a site switcher dropdown to the admin bar.
 *
 * @since 0.1.0
 *
 * @param WP_Admin_Bar $wp_admin_bar The WP_Admin_Bar instance.
 */
function hosting_admin_admin_bar_menu( $wp_admin_bar ) {
	if ( ! current_user_can( 'manage_hosting' ) || ! function_exists( 'hosting_admin_url' ) ) {
		return;
	}

	// Site switcher dropdown.
	$current_name  = get_bloginfo( 'name' );
	$current_color = '#3858e9';
	$wp_admin_bar->add_node(
		array(
			'id'    => 'hosting-sites',
			'title' => '<span class="hosting-site-icon" style="background:' . esc_attr( $current_color ) . '"></span>'
				. esc_html( $current_name )
				. ' <span class="ab-icon dashicons dashicons-arrow-down-alt2"></span>',
		)
	);

	$sites = array(
		array( 'name' => $current_name, 'url' => home_url(), 'color' => '#3858e9' ),
		array( 'name' => 'Travel Blog', 'url' => 'https://travelblog.example.com', 'color' => '#e6730f' ),
		array( 'name' => 'Portfolio', 'url' => 'https://portfolio.example.com', 'color' => '#00a32a' ),
		array( 'name' => 'Client Store', 'url' => 'https://clientstore.example.com', 'color' => '#d63638' ),
	);

	foreach ( $sites as $i => $site ) {
		$wp_admin_bar->add_node(
			array(
				'parent' => 'hosting-sites',
				'id'     => 'hosting-site-' . $i,
				'title'  => '<span class="hosting-site-icon" style="background:' . esc_attr( $site['color'] ) . '"></span>'
					. esc_html( $site['name'] ),
				'href'   => esc_url( $site['url'] ),
			)
		);
	}
}
add_action( 'admin_bar_menu', 'hosting_admin_admin_bar_menu', 11 );

/**
 * Register REST API routes for the hosting admin.
 *
 * @since 0.1.0
 */
function hosting_admin_register_rest_routes() {
	register_rest_route(
		'hosting/v1',
		'/status',
		array(
			'methods'             => 'GET',
			'callback'            => 'hosting_admin_rest_status',
			'permission_callback' => function () {
				return current_user_can( 'manage_hosting' );
			},
		)
	);
}
add_action( 'rest_api_init', 'hosting_admin_register_rest_routes' );

/**
 * REST API callback for the /hosting/v1/status endpoint.
 *
 * @since 0.1.0
 *
 * @return WP_REST_Response
 */
function hosting_admin_rest_status() {
	return rest_ensure_response(
		array(
			'php_version' => PHP_VERSION,
			'wp_version'  => get_bloginfo( 'version' ),
			'multisite'   => is_multisite(),
			'site_count'  => is_multisite() ? get_blog_count() : 1,
			'server'      => isset( $_SERVER['SERVER_SOFTWARE'] ) ? sanitize_text_field( wp_unslash( $_SERVER['SERVER_SOFTWARE'] ) ) : 'Unknown',
		)
	);
}
