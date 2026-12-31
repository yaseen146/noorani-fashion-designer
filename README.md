# Noorani Fashion Designer

Premium multilingual tailoring business website.

This repository is public with project owner approval.

## Local setup

Use Node.js 22.19.0 and npm 10.9.3. From the repository root, run:

1. `npm install` to install dependencies.
2. `npm run dev` to start Vite. Open the local URL it prints.

Use `npm ci` for a clean install from the committed lockfile.

## Development commands

- `npm run lint` checks TypeScript and TSX with ESLint.
- `npm run typecheck` checks the app and Vite configuration with TypeScript.
- `npm run format` applies Prettier to supported project files.
- `npm run format:check` checks formatting without rewriting files.
- `npm run build` type-checks and builds the application into `dist/`.
- `npm run preview` serves the latest production build locally.

## Code conventions

Keep strict TypeScript enabled. Use `@/` for imports rooted in `src/`, such as
`@/App`. Use PascalCase for React components and camelCase for functions.
Prettier uses single quotes in JavaScript and TypeScript where possible and
omits optional semicolons. It also formats TSX, JSON, Markdown and CSS.

## Styling

Tailwind CSS v4 runs through the official Vite plugin. Use utilities in JSX
and keep custom CSS after the Tailwind import in `src/index.css`. Shared
tokens live in `src/styles/tokens.css`.

See [foundation checks](docs/foundation.md) for testing, prerendering and image preparation.

## Project guide

React 19 and strict TypeScript run on Vite 7. React Router and i18next share route and language information between static rendering and hydration. No backend stores enquiries.

- `src/app`, `layouts`, `context` and `hooks` handle routes, SEO, locale and shell behavior.
- `src/pages`, `components` and `features` contain route modules and shared UI. Motion is isolated to Gallery.
- `src/config`, `data`, `integrations` and `utils` hold business facts, media records and enquiry logic.
- `src/i18n/locales`, `styles`, `animations` and `three` contain copy, typography, transitions and optional effects.
- `scripts` prepares assets and HTML. `tests` contains unit, integration and browser checks.

Branch from updated `develop`, use Conventional Commits and open a PR back to `develop`. Wait for CI and supervisor review. Merging and deployment require separate approval. Keep private briefs, originals and credentials out of this public repository.

See the [completion matrix](docs/completion.md) for evidence and release dependencies.
