# styles.css — Global UI styling

**Source:** [styles.css](styles.css)

## Purpose
Provides the visual design system and layout styling for TaskFlow's login, navigation, dashboard, stats, panels, forms, task list, project rows, statuses and responsive behavior.

## Dependency
Imported once by `main.jsx`, so its rules are global to the React app. Class names are authored in App.jsx (for example `.topbar`, `.auth-card`, `.stats`, `.task-list`, `.status`).

## Change workflow
1. Find the JSX class name in App.jsx.
2. Update the matching selector here.
3. Check narrow and wide viewport layouts.
4. Confirm focus, hover, disabled and error states remain readable.

## Bug status
This file is presentation-only; the source audit did not assign one of SV-001–SV-014 directly to a CSS defect. Avoid documenting unverified visual bugs as fixed.
