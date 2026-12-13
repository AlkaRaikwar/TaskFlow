# Missing Features Report

| ID | Gap | Status |
|---|---|---|
| SV-013 | User session was not restored after refresh | Fixed with /api/auth/me and startup hydration |
| SV-014 | API host was hard-coded | Fixed with VITE_API_BASE_URL and Vite proxy |
| MF-001 | No dashboard UI for project creation/editing or member management | Not implemented; needs product/UI scope |
| MF-002 | No dashboard UI for task comments | Not implemented; backend endpoints exist |
| MF-003 | Task/project lists have no pagination | Not implemented; recommended before large datasets |

MF-001–MF-003 are product gaps observed in supplied UI, not confirmed security defects. Confirm requirements before treating them as acceptance failures.
