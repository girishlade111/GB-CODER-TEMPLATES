# WordPress Playground Starter (SQLite + PHP WASM)

Runs WordPress 6.7 Core backed by SQLite (`sqlite-database-integration`) inside an isolated `@wp-playground/wordpress` + PHP 8.3 WebAssembly Web Worker.

## Workspace Files

- `blueprint.json` - Selects initial site title, starter theme, and starter plugin
- `wp-content/plugins/gb-starter-plugin/gb-starter-plugin.php` - Custom plugin adding `[gb_status]` shortcode and `/?rest_route=/gb/v1/info`
- `wp-content/themes/gb-starter-theme/` - Custom starter theme rendered in the preview iframe

## Admin & Isolation

- Ephemeral WordPress Playground login: username `admin`, password `password` (predefined Playground sandbox credentials only).
- SQLite data and WordPress cookies live strictly inside the active Web Worker memory and never touch GB Coder authentication, cookies, or localStorage.

## Limitations

- Requires initial download of WordPress 6.7 (`wp-6.7.tar.zst`) and SQLite integration archives inside the Web Worker.
- Remote WordPress.org plugin/theme installs, outbound SMTP mail, cron background workers, and persistent database storage across browser reloads are unsupported.
