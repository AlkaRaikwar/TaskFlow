# TaskFlow Performance Analysis

| Area | Observation | Change/status |
|---|---|---|
| Task search | Raw regex input and no length cap | Escape regex and cap at 80 chars (SV-011) |
| Task list | Project/status/date filter and sort pattern | Added compound project/status/createdAt and project/createdAt indexes |
| Comments | Filter by task and sort by createdAt | Added task/createdAt index |
| Dashboard | Previously counted only user-created tasks | Now counts tasks in accessible projects |
| Pagination | Task/project lists are unpaginated | Remains a scaling limitation |
| Auth limiter | In-memory IP buckets | Prunes expired entries and caps map; shared store needed for multiple instances |

No load test or MongoDB benchmark was run. No latency/throughput improvement is claimed. Validate indexes with explain executionStats on representative local data.
