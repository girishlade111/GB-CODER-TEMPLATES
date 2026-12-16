import numpy as np


def analyze_latency(samples: list[float]) -> dict[str, float]:
    arr = np.asarray(samples, dtype=np.float64)
    x = np.arange(arr.size, dtype=np.float64)
    slope = float(np.polyfit(x, arr, 1)[0]) if arr.size >= 2 else 0.0
    return {
        "count": int(arr.size),
        "mean_ms": round(float(np.mean(arr)), 2),
        "p95_ms": round(float(np.percentile(arr, 95)), 2),
        "trend_slope": round(slope, 3),
        "numpy_version": np.__version__,
    }
