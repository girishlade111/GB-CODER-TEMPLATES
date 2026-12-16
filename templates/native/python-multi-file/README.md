# Multi-File Python Project with NumPy (Pyodide)

Demonstrates modular Python package imports (`src.analytics`) alongside verified WebAssembly scientific package loading (`numpy` from the Pyodide distribution).

## Structure

- `main.py` - Loads `data/telemetry.json` and runs analytics pipeline
- `src/analytics/metrics.py` - NumPy percentile and linear trend analysis
- `src/analytics/formatter.py` - JSON report formatting
- `requirements.txt` - Declares `numpy` for Pyodide wheel resolution

## Unsupported Native Features

- Packages requiring native OS C libraries or non-Pyodide wheels (`torch`, `psycopg2`, `scipy` native extensions outside Pyodide, or arbitrary Git/PyPI tarballs) are blocked by the network/sandbox policy.
- System calls (`os.fork`, `subprocess`), raw network sockets, and host filesystem access remain unavailable.
