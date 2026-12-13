# index.html — Frontend HTML shell

**Source:** [index.html](index.html)

## Purpose
Provides the browser document shell Vite serves and React mounts into.

## Boot sequence
```mermaid
flowchart TD
 A[Browser opens /] --> B[index.html]
 B --> C[div#root]
 B --> D[module script /src/main.jsx]
 D --> E[React createRoot]
 E --> F[App UI]
```

## Important contract
The `id="root"` element must match the selector used by `src/main.jsx`. The module script points to the React entry file. The viewport meta tag enables mobile viewport sizing.

## Maintenance
Keep this file minimal. Put application behavior in React and visual rules in the stylesheet rather than adding inline application logic here.
