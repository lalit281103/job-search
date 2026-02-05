# Job Search – Web Application

A minimal, professional job search UI (similar to LinkedIn Jobs / Indeed) built with React. Fetches real job data from a public API and supports search, filters, saved jobs, and responsive layout.

## Features

- **Job listing** – Search by keyword, filter by location and job type
- **Job details** – Full description, company info, skills, apply link
- **Saved jobs** – Persisted in `localStorage`
- **Responsive** – Desktop-first, mobile-friendly
- **Loading & error states** – Spinner and empty/error UIs

## Tech Stack

- React 19 (functional components, hooks)
- React Router 7
- Vite 7

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## API Configuration

- **Config file:** `src/config/api.js` – base URL, endpoints, default params
- **Env (optional):** Copy `.env.example` to `.env` and set:
  - `VITE_JOB_API_BASE_URL` – default: Remotive API
  - `VITE_JOB_API_KEY` – required only for APIs that use a key

The app uses [Remotive's public API](https://remotive.com/remote-jobs/api) by default (no key required). Search and filters update the API query parameters; location and job type are also applied client-side when the API doesn’t support them.

## Project Structure

```
src/
  config/     api.js
  api/        jobsApi.js
  hooks/      useSavedJobs.js
  components/ Header, JobCard, Filters, JobList, LoadingSpinner, EmptyState
  pages/      JobListingPage, JobDetailsPage, SavedJobsPage
  App.jsx, App.css, main.jsx, index.css
```

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run preview` – preview production build
