# Foundation checks

Use Node 22.19.0 and npm ci. Run npm test for Vitest, then npm run build and npm run test:e2e for Playwright. Windows uses installed Edge. Other platforms use Chromium (npx playwright install chromium).

The build runs Vite and renders each page through React StaticRouter. BrowserRouter hydrates matching documents. Keep English unprefixed. Explicit URLs win and the current language is remembered when storage works. Foundation copy awaits review.

Serve directory index files for valid URLs. Configure the host to serve /hi/404.html and /mr/404.html for unknown paths within those prefixes and /404.html elsewhere with HTTP 404. The Vite preview plugin emulates this mapping locally. The client resolves the requested path. Verify HTTP status on the approved host. Indexing is disabled until production origin, metadata and content are approved.

Use npm run validate:i18n and npm run validate:assets during development. Put approved originals such as BL-02_actual.jpg and BL-02_model.png in ignored assets-original/. Run npm run optimize:images and review the WebP files before registering their paths, dimensions and translated alt keys. Verify visual fidelity and permission manually before enabling a pair. Only stage approved derivatives.

npm run validate:release currently checks translation coverage and requires approved hero media. Full business content, hosting, privacy and SEO checks remain future release work.

Run npm run build:preview for a static design preview with labeled placeholders, then npm run preview. Development uses the same placeholder policy. npm run build excludes these placeholders. All builds remain noindex during development. Validate release output only after a production build. HERO slots inherit their outfit imagery unless a reviewed crop is ready.
