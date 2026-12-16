from dataclasses import asdict, dataclass
import json
import sys
from helpers import compute_summary


@dataclass
class TaskMetric:
    name: str
    duration_ms: float
    passed: bool


def main() -> None:
    print(f"Python Runtime: {sys.version.split()[0]} (Pyodide WASM)")
    tasks = [
        TaskMetric("parse-ast", 12.4, True),
        TaskMetric("type-check", 28.1, True),
        TaskMetric("run-suite", 19.7, True),
    ]
    summary = compute_summary([t.duration_ms for t in tasks])
    payload = {
        "tasks": [asdict(t) for t in tasks],
        "summary": summary,
    }
    print(json.dumps(payload, indent=2))


if __name__ == "__main__":
    main()
