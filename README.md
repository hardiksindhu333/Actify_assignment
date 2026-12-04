# Actify Business Account Management

A responsive CRM-style account dashboard for reviewing, searching, sorting, exporting, and maintaining business accounts. The project is built with React, TypeScript, Vite, Redux Toolkit, and TanStack Table.

## Features

- 42 fictional business account records with live account summary metrics.
- Global, case-insensitive search across every account field.
- Sortable data columns and 10-account pagination.
- Add and edit forms with React Hook Form and Zod validation.
- Delete confirmation and Redux-backed account updates.
- Excel export of the complete dataset or every record matching the active search.
- Responsive collapsible navigation and horizontally scrollable table on small screens.
- Accessible labels, inline form errors, status badges, and toast notifications.

## Technology

React, TypeScript, Vite, Tailwind CSS, Redux Toolkit, React Redux, TanStack React Table, React Hook Form, Zod, SheetJS (`xlsx`), Lucide React, Sonner, Vitest, and React Testing Library.

## Project structure

```text
src/
  app/                 Redux store and typed hooks
  components/accounts/ Reusable account form
  features/accounts/   Account models, seed records, selectors, slice, tests
  lib/                 Search, Excel export, and validation utilities
  test/                Vitest setup
  App.tsx              Dashboard layout and interactive table
  index.css            Responsive design system and Tailwind entry
```

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Tests and production build

```bash
npm test
npm run build
```

`npm run test:watch` runs Vitest in watch mode. `npm run lint` runs Oxlint.

## Deploy to Vercel

This is a static Vite single-page application. Import `https://github.com/hardiksindhu333/Actify_assignment` into Vercel and use the repository root as the project root. Vercel is configured to run `npm run build`, publish `dist`, and serve the app entry point for SPA routes. Node.js 24.x is specified in `package.json`.

Deployment URL: [Actify Business](https://actifyassignment-hardik7.vercel.app/). The URL currently redirects unauthenticated visitors to Vercel sign-in, so the deployed app UI and interactions could not be verified publicly. Adjust Vercel Deployment Protection or grant access to allow public verification.

The app currently uses fictional in-memory Redux data only; records added, edited, or deleted are not persisted across reloads. Connect a backend and database before using it for real business records.

## State and table behavior

The Redux Toolkit `accounts` slice is the single source of truth for all records. Typed selectors provide the account list and active/inactive totals; add, update, and delete actions update it immutably through `createSlice`. Search, sort, and pagination state is local to the dashboard table. TanStack Table applies filtering and sorting before pagination, with a fixed page size of 10; changing search returns the table to page one.

Excel export calls the same account search function as the table. It exports all matching rows rather than only the current page, excludes actions and internal IDs, and does not create a workbook when no records match.

## Screenshots

_Screenshots will be added here._

## Repository

GitHub repository: https://github.com/hardiksindhu333/Actify_assignment
