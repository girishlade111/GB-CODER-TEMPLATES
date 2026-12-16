# Native Languages & WASM Starters

Browser-executable WebAssembly starters powered by dedicated Web Worker runtime adapters in GB Coder:

| ID | Language / Stack | Runtime Adapter | Verification |
|---|---|---|---|
| `python-starter` | Python 3.12 | Pyodide `0.27.8` WebAssembly Worker | Verified |
| `python-multi-file` | Python 3.12 + NumPy | Pyodide `0.27.8` WebAssembly Worker | Verified |
| `php-starter` | PHP 8.3.37 | `@php-wasm/web` (`3.1.68`) Worker | Verified |
| `php-multi-file` | PHP 8.3.37 + PDO SQLite | `@php-wasm/web` (`3.1.68`) Worker | Verified |
| `wordpress-playground` | WordPress 6.7 + SQLite | `@wp-playground/wordpress` (`3.1.68`) Worker | Experimental |
| `jq-wasm-starter` | jq 1.8.2 JSON | `jq-wasm` (`3.0.0-jq-1.8.2`) Worker | Verified |

All starters remain outside the main application bundle and load WebAssembly engines dynamically inside isolated workers.
