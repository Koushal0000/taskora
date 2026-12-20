# Taskora

Taskora is a clean, focused, single-page task manager built with React, Vite, and Tailwind CSS. It emphasizes visual clarity, smooth micro-interactions, accessibility, and reliable client-side persistence with zero unnecessary complexity.

## Features

- **Add Tasks**: Create new tasks with a required title and an optional description via an accessible modal dialog with inline validation.
- **Edit Tasks**: Update existing task titles and descriptions using the same reusable modal, with changes reflected immediately.
- **Delete Tasks**: Remove tasks safely through a compact confirmation dialog with Cancel and Delete actions.
- **Complete & Reopen**: Toggle tasks between complete and incomplete states with animated checkbox feedback and muted strikethrough styling.
- **Overview & Progress**: View live Total, Pending, and Completed task counts alongside a dynamic completion progress bar.
- **Filter Tabs**: Quickly filter between **All**, **Pending**, and **Completed** tasks, with contextual empty states.
- **LocalStorage Persistence**: All changes persist across page refreshes and browser sessions.
- **Accessible & Responsive**: Keyboard navigation, focus trapping in dialogs, `Escape` key closing, `prefers-reduced-motion` support, semantic HTML, ARIA attributes, and responsive layouts across desktop, tablet, and mobile.

## Technology Stack

- [React](https://react.dev/) (ES6+ with Hooks)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- Browser `localStorage` API
- CSS transitions and keyframe animations

## Installation

Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) installed, then install dependencies:

```bash
npm install
```

## Running Locally

Start the development server:

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

## Production Build

Create an optimized production bundle in the `dist/` directory:

```bash
npm run build
```

You can preview the production build locally with:

```bash
npm run preview
```

To run ESLint across the codebase:

```bash
npm run lint
```

## LocalStorage Persistence

Taskora stores tasks locally in the browser under the `taskora_tasks_v1` key using the custom `useLocalStorage` hook.

- First-time visitors start with an empty task list (no fake seed data).
- Each task receives a stable unique ID generated via `crypto.randomUUID()` (with a safe fallback if unavailable).
- Missing, corrupted, or malformed `localStorage` values are handled gracefully by `sanitizeTasks`, ensuring the application recovers cleanly without crashing.
- Every create, edit, delete, and completion toggle is persisted immediately.

## Project Structure

```text
src/
  components/
    DeleteConfirmation.jsx
    EmptyState.jsx
    Header.jsx
    TaskCard.jsx
    TaskFilters.jsx
    TaskList.jsx
    TaskModal.jsx
    TaskStats.jsx
    Toast.jsx
    WelcomeBanner.jsx
  hooks/
    useLocalStorage.js
  utils/
    taskUtils.js
  App.jsx
  index.css
  main.jsx
```
