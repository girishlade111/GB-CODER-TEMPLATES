import json


def format_report(service_name: str, metrics: dict[str, float]) -> str:
    return json.dumps(
        {
            "service": service_name,
            "analytics": metrics,
        },
        indent=2,
    )
