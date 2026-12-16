# Group healthy services by region and compute summary latency
{
  total_services: (.services | length),
  healthy_services: [.services[] | select(.status == "healthy") | .name],
  by_region: (
    .services
    | group_by(.region)
    | map({
        region: .[0].region,
        count: length,
        avg_latency_ms: ((map(.latency_ms) | add / length) * 100 | round / 100),
        endpoints: [.[].name]
      })
    | sort_by(.avg_latency_ms)
  )
}
