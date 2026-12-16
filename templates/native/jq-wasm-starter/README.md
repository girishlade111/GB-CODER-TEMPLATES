# jq 1.8.2 JSON Processor (jq-wasm)

Runs upstream `jq 1.8.2` compiled to WebAssembly (`jq-wasm`) inside an isolated Web Worker.

## Files

- `filter.jq` - Primary jq filter expression executed against `input.json`
- `input.json` - Sample JSON dataset
- `examples/recipes.jq` - Additional filter examples

## Capabilities

- Genuine `jq 1.8.2` syntax, builtins (`group_by`, `map`, `select`, `sort_by`, `round`), and CLI flags (`-r`, `-c`, `-S`)
- Real `jq: error` syntax and compile diagnostics

## Limitations

- Single JSON document input inside the worker sandbox; OS shell pipes and filesystem globs outside workspace files are unsupported.
