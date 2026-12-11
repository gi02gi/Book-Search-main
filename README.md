# Book Search

A responsive React app for discovering books, saving favorites, and keeping track of what you have read. Book data and cover art come from the [Open Library API](https://openlibrary.org/developers/api).

## Features

- Search Open Library by title or author
- View book covers, authors, and publication years
- Save and remove favorites
- Mark saved books as read and filter the reading list
- Create an account and sign in for a personalized local reading list
- Responsive layout, loading feedback, and accessible status messages

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- npm

### Install and run

```bash
git clone https://github.com/YOUR_USERNAME/book-search.git
cd book-search
npm install
npm run dev
```

Open the local URL printed by Vite. No API key or environment variables are required.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Tech stack

- React 19
- React Router 7
- Vite 8
- Oxlint
- Open Library Search and Covers APIs

## Project structure

```text
src/
  components/       Protected routes and reusable book covers
  pages/            Search, favorites, registration, and sign-in pages
  utils/            Open Library API and local storage helpers
  App.jsx           Routes and current session state
  styles.css        Responsive application styles
```

## Data and security

Book search uses the public Open Library API. Accounts, the current session, and favorites are stored in the browser's `localStorage`, so data stays in that browser and is not synced between devices. This client-side account flow is for demonstration only; it is not suitable for protecting real accounts or sensitive data. Use a trusted backend and secure authentication before deploying an app that handles real user credentials.

## License

No license has been selected yet. Add a `LICENSE` file before granting others permission to reuse this project.
