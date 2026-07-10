# Task Manager Pro

A simple task manager web app built with plain HTML, CSS, and JavaScript.

## Features

- **Add / Edit / Delete** tasks
- **Complete tasks** (toggle done/undo)
- **Priority** levels: low, medium, high (shown as a colored side stripe)
- **Due date** per task
- **Search** tasks by title (debounced)
- **Filter** by status (all / active / completed) and priority
- **Local Storage** — tasks persist automatically in the browser
- **JSON Import / Export** — download your tasks as a `.json` file, or load one back in
- **Dark mode** toggle
- **Statistics bar** — total, active, completed, and counts by priority
- **Modules** — small, single-purpose JS files (ui, storage, validator, logger, debounce, throttle, api)
- **Async fetch** — "Load Sample Tasks" button uses `async/await fetch()` to pull sample data from `js/data/sample.json`

## How to run

Just open `index.html` in your browser. No build tools, no server, no dependencies.

## Project structure

- `index.html` — main page
- `css/` — styles (base, layout, dark mode, responsive)
- `js/config.js` — app settings
- `js/app.js` — core app logic (add, edit, filter, search, import/export, stats, async fetch)
- `js/main.js` — entry point, wires up event listeners
- `js/modules/` — reusable helpers:
  - `ui.js` — renders tasks and stats to the page
  - `storage.js` — localStorage save/load
  - `validator.js` — input validation
  - `logger.js` — console logging helper
  - `debounce.js` / `throttle.js` — timing utilities (search input is debounced)
  - `api.js` — async fetch wrapper for loading sample data
- `js/classes/` — `Task`, `TaskManager`, `User`
- `js/data/sample.json` — sample task data with priority and due dates

## Notes

Still kept intentionally simple — no frameworks, no build step, no complex architecture. Everything above is implemented with plain functions, classes, and a handful of small files that are easy to read and extend.
