# Repo Explorer

A simple and fast GitHub repository discovery app built with Next.js App Router.

Search for repositories by keyword and view the top results sorted by stars.

## Features

- Server-rendered repository search using GitHub Search API
- Query-driven search (`?q=...`) for shareable URLs
- Top 10 repositories sorted by stars
- Basic repository cards with:
  - Full name
  - Description
  - Star count
  - Fork count
  - External GitHub link
- Cached API responses with incremental revalidation (60 seconds)

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint 9

## Project Structure

```text
app/
	components/
		RepoCard.tsx      # UI for a single repository result
		SearchBar.tsx     # Client component for updating the query string
	globals.css         # Global styles + Tailwind import
	layout.tsx          # Root HTML layout and font setup
	page.tsx            # Server component: fetches and renders repository results
public/               # Static assets
```

## How It Works

1. `app/components/SearchBar.tsx` updates the URL query parameter (`q`) via Next.js navigation.
2. `app/page.tsx` reads `searchParams`, defaults to `React Js`, and fetches from:

   `https://api.github.com/search/repositories?q=<query>&sort=stars&order=desc&per_page=10`

3. Results are cached by Next.js with `revalidate: 60`.
4. Each repository is rendered using `RepoCard`.

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or another package manager)

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API and Rate Limits

The app currently calls the public GitHub API without authentication.

- Unauthenticated requests are rate-limited and may fail under heavy usage.
- For higher limits, add authenticated requests (for example with a GitHub token) in `app/page.tsx`.

## Known Limitations

- No loading/skeleton UI for searches
- No explicit empty-state UI for no matches
- No pagination beyond the first 10 results
- Error handling is basic (`throw new Error` on non-OK response)

## Suggested Improvements

- Add a dedicated error boundary (`error.tsx`) and loading state (`loading.tsx`)
- Add query validation and input sanitization
- Support pagination or infinite scroll
- Add tests for `SearchBar` and `RepoCard`
- Improve metadata in `app/layout.tsx` for SEO/social previews

## License

No license file is currently defined in this repository.
