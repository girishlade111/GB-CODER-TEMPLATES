# Python 3.12 Starter (Pyodide WebAssembly)

Runs CPython 3.12 inside an isolated browser Web Worker using Pyodide (`v0.27.8`).

## Files

- `main.py` - Primary Python entry point
- `helpers.py` - Local helper module loaded from `/workspace`
- `tests/test_main.py` - Standard library `unittest` module
- `requirements.txt` - Optional Pyodide lockfile package dependencies

## Capabilities

- Genuine CPython 3.12 execution with standard library modules (`json`, `math`, `statistics`, `dataclasses`, `unittest`, `pathlib`)
- Real `stdout`, `stderr`, and formatted Python tracebacks
- Execution cancellation by terminating the active Web Worker

## Limitations

- Unsupported: native C-extension packages not packaged for Pyodide (e.g., `psycopg2`, `torch`, `lxml`), `subprocess`, `multiprocessing`, raw TCP/UDP sockets, and arbitrary outbound network calls
- Memory and output size are bounded by browser Web Worker sandbox limits
