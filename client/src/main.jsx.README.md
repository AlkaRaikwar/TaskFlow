# main.jsx — React entry point

**Source:** [main.jsx](main.jsx)

## Purpose
Bootstraps the React application into the HTML root element.

## Render tree
```mermaid
flowchart TD
 A[index.html #root] --> B[ReactDOM.createRoot]
 B --> C[React.StrictMode]
 C --> D[BrowserRouter]
 D --> E[App]
 E --> F[styles.css]
```

## Dependencies
React, ReactDOM, React Router's BrowserRouter, App component and global stylesheet.

## Important detail
BrowserRouter provides routing context consumed by App's Routes, Route, Link, Navigate and useNavigate calls. StrictMode is enabled for development checks; effects may be invoked in development more than once to expose unsafe side effects.

## Maintenance
Keep this file limited to application bootstrap. Put page behavior in App/components and global styling in styles.css.
