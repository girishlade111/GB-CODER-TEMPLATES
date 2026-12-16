# Recipe 1: Extract high-latency endpoints (> 25ms)
# [.services[] | select(.latency_ms > 25) | {name, region, latency_ms}]

# Recipe 2: Unique sorted list of all service tags
# [.services[].tags[]] | unique

# Recipe 3: Compact summary rows
# .services[] | "\(.region): \(.name) (\(.latency_ms)ms)"
