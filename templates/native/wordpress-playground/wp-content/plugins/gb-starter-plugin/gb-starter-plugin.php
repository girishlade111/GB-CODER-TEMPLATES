<?php
/**
 * Plugin Name: GB Starter Plugin
 * Description: Demonstrates shortcodes, REST API endpoints, and SQLite status inside WordPress Playground WASM.
 * Version: 1.0.0
 * Author: GB Coder
 * License: GPL-2.0-or-later
 */

if (!defined('ABSPATH')) {
    exit;
}

add_shortcode('gb_status', function (): string {
    global $wpdb, $wp_version;
    $post_count = (int) wp_count_posts('post')->publish;
    $db_engine = defined('DB_ENGINE') ? DB_ENGINE : 'sqlite';

    return sprintf(
        '<div class="gb-status-card"><strong>WordPress %s</strong> | PHP %s | DB %s | Published Posts: %d</div>',
        esc_html((string) $wp_version),
        esc_html(PHP_VERSION),
        esc_html($db_engine),
        $post_count
    );
});

add_action('rest_api_init', function (): void {
    register_rest_route('gb/v1', '/info', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function (): array {
            global $wp_version;
            return [
                'wordpress' => $wp_version,
                'php' => PHP_VERSION,
                'runtime' => '@wp-playground/wordpress WASM',
                'posts' => (int) wp_count_posts('post')->publish,
            ];
        },
    ]);
});
