# Project Management Tool (React + TypeScript)

Production-style frontend project with:
- Kanban board (custom drag-and-drop, no DnD libraries)
- List view (manual virtual scrolling, no virtualization libraries)
- Timeline (Gantt-style month view)
- Shared global state across views (Zustand)
- URL-synced filters and simulated live collaboration

## Live Demo

- Deployed Link: `ADD_VERCEL_OR_NETLIFY_LINK_HERE`
- Repository: `ADD_PUBLIC_GITHUB_OR_GITLAB_LINK_HERE`

## Lighthouse

- Lighthouse Screenshot (Performance): `ADD_SCREENSHOT_PATH_OR_IMAGE_LINK_HERE`
- Note: run Lighthouse against production build (`npm run build` + `npm run preview`) or deployed URL, not dev server.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Zustand

## Setup Instructions

```bash
npm install
npm run dev
```

Production build and preview:

```bash
npm run build
npm run preview
```

## State Management Decision (Why Zustand)

I used Zustand because this app needs one shared in-memory dataset across three heavy views (Kanban, List, Timeline) with instant switching and no refetching. Zustand gives selector-based subscriptions, so components can subscribe only to the exact slice they need (`tasksById[taskId]`, `presenceByTaskId[taskId]`, `view`, `filters`). This reduces re-renders compared to broad context subscriptions. The store is normalized (`taskIds` + `tasksById`) to keep updates cheap and predictable, especially for status updates and view-level grouping.

## How Virtual Scrolling Was Implemented

Virtual scrolling is custom-built in `src/views/List/useVirtualScroll.ts` and used in `src/views/List/ListView.tsx`.

- Fixed row height (`rowHeight`) and viewport height are used to compute visible range.
- `startIndex` and `endIndex` are calculated from `scrollTop` with overscan buffer.
- Total scrollable height is preserved using a container with full height.
- Only visible rows are rendered and vertically positioned with `transform: translate3d(...)`.
- Scroll updates are throttled with `requestAnimationFrame` to avoid excessive state updates.

This keeps List view smooth with 500+ tasks.

## How Drag-and-Drop Was Implemented

Drag-and-drop is custom-built with Pointer Events in `src/views/Kanban/useKanbanDnD.ts`:

- Pointer capture starts drag for mouse/touch.
- Drag coordinates update via `requestAnimationFrame`.
- Drag ghost is rendered in a portal (`createPortal`) with `transform: translate3d(...)`.
- Original card position shows a placeholder to avoid layout shift.
- Columns expose drop zones via `data-drop-status`.
- Invalid drops revert by clearing drag state after a short snap-back delay.

No drag-and-drop libraries are used.

## Explanation Field (150-250 words)

The hardest UI problem was achieving smooth, custom Kanban drag-and-drop while keeping the rest of the board responsive with a large shared dataset. The key challenge was avoiding broad rerenders during pointer movement. I solved this by keeping drag state local to the Kanban hook, updating position with `requestAnimationFrame`, and rendering the dragged card in a portal layer using `transform: translate3d(...)`. This decouples pointer movement from normal layout flow and prevents costly layout thrashing.

For placeholder handling, I rendered a same-height placeholder in the original card slot while the drag ghost moves independently. Because the placeholder occupies the exact space of the source card, columns do not collapse or jump, so there is no layout shift. Drop zones are detected through lightweight DOM hit-testing (`elementFromPoint` + `data-drop-status`), and valid columns are highlighted without remounting large subtrees.

With more time, I would refactor the filtering/sorting pipeline into memoized selectors that can be cached per view and sort mode, potentially with background scheduling for expensive derivations. That would further reduce main-thread work under rapid filter changes and improve responsiveness on lower-end devices.
