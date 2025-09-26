# Quiz-app (quiz-app)

A single-page React application for taking and managing quizzes. The app was originally bootstrapped with Create React App and contains pages for browsing courses, selecting modules, taking timed tests, and viewing results. The frontend talks to a backend API (some endpoints currently hard-coded in source) and stores auth tokens in localStorage.

## Contents
- Project overview
- Quick start (development & production)
- Scripts
- Environment variables & feature flags
- Notes about API endpoints and auth
- Folder structure (high-level)
- Docker / deployment
- Contributing & commit guidelines

## Project overview

This repository implements the Quiz-app frontend using React. Key features:
- Browse course cards and modules
- Timed test experience with per-question navigation
- Admin screens for adding questions and modules
- Uses axios for HTTP requests and react-router for navigation

Tech stack
- React 18 + Create React App
- Axios for HTTP
- Bootstrap + react-bootstrap for styling

## Quick start

Prerequisites
- Node.js (16+ recommended)
- npm (comes with Node.js)

Install dependencies

```powershell
npm install
```

Run the development server

```powershell
npm start
```

Open the app at http://localhost:3000.

Build for production

```powershell
npm run build
```

Run tests

```powershell
npm test
```

## NPM scripts
The project `package.json` defines these scripts:
- `start` – runs the CRA dev server
- `build` – creates a production build in `build/`
- `test` – runs test runner in watch mode
- `eject` – ejects CRA config (one-way)

## API endpoints and auth notes

Files such as `src/Componenets/Services/Api.js`, `src/Componenets/StartTest/Test.jsx`, and `src/Componenets/StartTest/TestLevel/TestLevel.jsx` talk to backend endpoints. Examples found in the codebase:


Auth
- The frontend stores an authorization token in `localStorage` under the key `token` and attaches it to requests as a `Bearer` token. Example helper (found in multiple files):

```js
const getAuthToken = () => {
  const token = localStorage.getItem('token')
  return `Bearer ${token}`;
}
```

Recommendation
- Replace hard-coded endpoints with `process.env.REACT_APP_API_BASE_URL` and centralize API code in `src/Componenets/Services/Api.js` so you can change the backend without editing many files.

<!-- Feature flags and environment variable guidance intentionally removed by request -->

## Folder structure (high level)

Top-level
- `public/` – static files and `index.html`
- `src/` – React source code
- `Dockerfile`, `docker-compose.yaml` – container setup

Selected `src` layout
- `src/App.js` – root application component
- `src/index.js` – app entry
- `src/Componenets/Services/Api.js` – axios API helpers
- `src/Componenets/LoginSingup/` – login/signup pages
- `src/Componenets/StartTest/` – test pages, test levels, results
- `src/Componenets/Admin/` and `AdminModules/` – admin pages and contexts
- `src/Componenets/Assets/` – images and icons

This README does not enumerate every file; inspect the `src/Componenets` tree for details.

## Docker

This repo includes a `Dockerfile` and `docker-compose.yaml` to build and serve the static site (likely with nginx). Basic commands to build and run locally with Docker:

```powershell
docker build -t quizrt-frontend .
docker run -p 8080:80 quizrt-frontend
```

Or with docker-compose

```powershell
docker-compose up --build
```

Adjust ports and env as needed.

## Contribution & code style

- Fork or create a feature branch for changes: `feature/<short-description>`
- Commit messages: start with a concise subject line (imperative), e.g. `feat(api): use REACT_APP_API_BASE_URL` or `fix(auth): handle missing token`
- Open a pull request and include a short description of the change and any manual test steps.

## Troubleshooting

- If API requests fail, check the base URL in your `.env` (or replace hard-coded endpoints) and ensure `token` exists in `localStorage`.
- After changing `.env`, always restart the CRA server.

## Next steps (recommended)

1. Replace hard-coded API base URLs with `process.env.REACT_APP_API_BASE_URL` used from a central config.
2. Centralize auth header logic in `src/Componenets/Services/Api.js` and remove duplicate `getAuthToken` helpers.
3. Add a small feature-flag helper module if/when needed.

## Contact / Maintainers
For questions about this repository, contact the maintainer or open an issue in the source control platform.

---
Generated: updated README to include end-to-end project information.
