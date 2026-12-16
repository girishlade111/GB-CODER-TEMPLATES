import json
from pathlib import Path
from src.analytics.formatter import format_report
from src.analytics.metrics import analyze_latency


def main() -> None:
    raw = json.loads(Path("data/telemetry.json").read_text(encoding="utf-8"))
    summary = analyze_latency(raw["latencies_ms"])
    print(format_report(raw["service"], summary))


if __name__ == "__main__":
    main()
