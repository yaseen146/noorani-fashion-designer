# Foundation checks

Use Node 22.19.0 and npm ci. Run npm test for Vitest, then npm run build and npm run test:e2e for Playwright. Windows uses installed Edge. Other platforms use Chromium (npx playwright install chromium).

The build runs Vite and renders each page through React StaticRouter. BrowserRouter hydrates matching documents. Keep English unprefixed. Explicit URLs win and the current language is remembered when storage works. The root offers a saved Hindi or Marathi preference without redirecting. Edit all three JSON files together. Page namespaces provide titles and descriptions for both HTML and client navigation. Keep outfit keys aligned with asset IDs and preserve interpolation tokens and plural forms. English is the fallback. All copy awaits native and owner review.

Serve directory index files for valid URLs. Configure the host to serve /hi/404.html and /mr/404.html for unknown paths within those prefixes and /404.html elsewhere with HTTP 404. The Vite preview plugin emulates this mapping locally. The client resolves the requested path. Verify HTTP status on the approved host. Indexing is disabled until production origin, metadata and content are approved.

Use npm run validate:i18n and npm run validate:assets during development. Put approved originals such as BL-02_actual.jpg and BL-02_model.png in ignored assets-original/. Run npm run optimize:images and review the WebP files before registering their paths, dimensions and translated alt keys. Verify visual fidelity and permission manually before enabling a pair. Only stage approved derivatives.

After npm run build, run npm run validate:release separately. This checks localization, generated output, required media and owner approvals. It is intentionally blocked. Record approvals in src/config/business.ts only after review. Replace draft copy and preview-only workflows, verify external links and the privacy policy, and approve an HTTPS origin before preparing a launch change. That separate change must coordinate HTML indexing, robots rules and release checks. Check the sitemap, redirects, metadata, sharing previews, HTTP codes, caching, HTTPS and field performance on the selected host.

Run npm run build:preview for a static design preview with labeled placeholders, then npm run preview. Development uses the same placeholder policy. npm run build excludes these placeholders. All builds remain noindex during development. Validate release output only after a production build. HERO slots inherit their outfit imagery unless a reviewed crop is ready.

## Regression workflow

Use npm run prerender to rebuild client and static HTML without type checking. Test both build modes separately since each replaces dist. Run npm run test:e2e after each build. For other Playwright engines install them with npx playwright install chromium firefox webkit and set REVIEW_BROWSER to chromium, firefox or webkit for that run. Run npm audit separately. Keep visual evidence outside version control.

## Effects

PageEntry handles focus and scroll restoration. Native Web Animations handle the session logo, hero and route entries. GSAP ScrollTrigger loads on homepage scroll and reverts on unmount. Native scrolling remains enabled. Reduced motion bypasses decorative effects.

HomeEffects observes the hero and waits 700 ms before a visible-tab WebGL2 probe on wide, capable devices. The deferred React Three Fiber canvas pauses when hidden or offscreen. Losing context or failing to load leaves static silk. React Three Fiber owns geometry, shader and renderer disposal. Check the network panel on a fresh page before scrolling and after scrolling away immediately, then check context loss and reduced motion.
