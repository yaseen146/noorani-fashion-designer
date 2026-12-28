# Noorani Fashion Designer

Premium multilingual tailoring business website.

This repository is public with project owner approval.

## Local setup

Use Node.js 22.19.0 and npm 10.9.3. From the repository root, run:

1. `npm install` to install dependencies.
2. `npm run dev` to start Vite. Open the local URL it prints.

Run `npm run lint` for ESLint and `npm run build` to type-check and build into `dist/`.

## Styling

Tailwind CSS v4 runs through the official Vite plugin. Use utilities in JSX
and keep custom CSS after the Tailwind import in `src/index.css`. Shared
CSS variables can be defined there in `:root` as the design system evolves.
