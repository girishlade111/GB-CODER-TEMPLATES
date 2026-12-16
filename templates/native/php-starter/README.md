# PHP 8.3 WebAssembly Starter

Executes real PHP 8.3.37 in an isolated browser Web Worker using `@php-wasm/web`.

## Files

- `index.php` - Main entrypoint with live HTML rendering and `$_GET` handling
- `includes/functions.php` - PHP 8.3 enums, `match`, HTML escaping, diagnostics
- `public/styles.css` - Local stylesheet served from the virtual `/www` document root

## Limitations

- Composer remote package downloads (`composer install` over network), MySQL/PostgreSQL TCP servers, and outbound cURL calls are not supported inside the sandbox worker.
