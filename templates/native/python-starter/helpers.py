import statistics
from typing import Iterable


def compute_summary(samples: Iterable[float]) -> dict[str, float]:
    values = list(samples)
    if not values:
        return {"count": 0, "total_ms": 0.0, "mean_ms": 0.0}
    return {
        "count": len(values),
        "total_ms": round(sum(values), 2),
        "mean_ms": round(statistics.mean(values), 2),
    }
