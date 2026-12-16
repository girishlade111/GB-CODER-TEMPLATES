# PHP 8.3 Multi-File App with Forms & SQLite

Multi-page server-rendered PHP application executed via `@php-wasm/web`.

## Files

- `index.php` - Tracker listing, search query (`GET`), and creation form
- `submit.php` - Form handler (`POST`), SQLite persistence, and HTTP 302 redirects
- `about.php` - Multi-page navigation and PHP diagnostic summary
- `includes/layout.php` & `includes/storage.php` - Shared header/footer and PDO SQLite repository
- `assets/app.css` - Local styles

## Limitations

- SQLite database lives inside the active worker's temporary filesystem and resets when you reset the workspace or reload.
- External database servers, Composer installs, and outbound HTTP requests are unsupported in browser WASM.
