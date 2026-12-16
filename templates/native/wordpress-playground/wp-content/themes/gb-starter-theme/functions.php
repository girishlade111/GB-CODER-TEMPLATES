<?php
declare(strict_types=1);

add_action('after_setup_theme', function (): void {
    add_theme_support('title-tag');
});

add_action('wp_enqueue_scripts', function (): void {
    wp_enqueue_style(
        'gb-starter-theme',
        get_stylesheet_uri(),
        [],
        '1.0.0'
    );
});
