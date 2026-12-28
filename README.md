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
CSS variables can be defined there in `:root` as the design system evolves.

See [foundation checks](docs/foundation.md) for testing, prerendering and image preparation.
