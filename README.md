# Ledger

A minimal, ledger-inspired to-do list built with React. Tasks are written into a ruled paper page — check one off and it's stamped done, right in the margin.

**[Live Demo](#)** *(https://sirasanishivakiranreddy.github.io/task-ledger/)*

![Ledger app screenshot](#) *(<img width="1300" height="736" alt="image" src="https://github.com/user-attachments/assets/4da372f7-8b97-4764-976b-96fd5159189b" />
)*

## Features

- Add, complete, and delete tasks
- Filter by **All / Active / Completed**, synced to the URL hash (`#/active`, `#/completed`) so browser back/forward works
- Seeds initial tasks from a public REST API on first load
- Fully responsive, down to small mobile screens
- Keyboard-accessible: visible focus states on every interactive element, `aria-pressed` / `aria-current` / `aria-label` used throughout
- Respects `prefers-reduced-motion`

## Tech Stack

- **React 18** (via CDN, no build step) — hooks: `useState`, `useEffect`, `useCallback`, `memo`
- **Babel Standalone** for in-browser JSX
- Vanilla **CSS** (custom properties, no framework)
- **REST API integration** — [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for seed data

## Project Structure  
├── index.html
├── style.css
└── script.js   

## Running Locally

No build tools or dependencies required.

1. Clone the repo
```bash
   git clone https://github.com/<your-username>/<repo-name>.git
```
2. Open `index.html` directly in a browser, or serve it with a local server (e.g. VS Code's Live Server extension)

## Design Notes

The interface is styled as a paper ledger page: a ruled margin line down the left edge, hairline dividers between entries, and a circular ink-stamp checkbox that fills in when a task is marked done. Typography splits across three roles — a typewriter display face for the title, a clean sans-serif for body text, and a monospace face for the filter tabs and task counter.

## Author

Built by [shiva kiran reddy] as a front-end practice project.
