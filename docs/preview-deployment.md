# Temporary client preview

After supervisor approval, use [the public repository](https://github.com/yaseen146/noorani-fashion-designer) and branch `feature/external-integrations`. The tested application commit is `c2fbe34765a49691d70487cf54656602d81bab37`. The subsequent documentation commit leaves the application unchanged.

## Owner setup

1. In the Vercel dashboard choose Add New → Project and import the linked GitHub repository into a separate temporary project. Check which revision will build. The default branch may lack the website. Do not change GitHub's default branch. If import starts a default-branch build, keep it unshared and use the project’s Deployments → Create Deployment to [select the exact commit](https://vercel.com/changelog/manually-create-deployments-by-commit-or-branch-in-the-dashboard).
2. Set **Vite**, root **repository root** (`./`), install **npm ci**, build **npm run build:preview**, output **dist**, Node **22.x**. Confirm the Node setting under project settings before building the selected revision. No environment variables, keys or custom domain are needed. Keep these overrides exclusive to this temporary project.
3. Review deployment protection for both the initial deployment and preview. Use available access controls and an authorized sharing link if needed. Test access as the recipient in a private window. The repository is public and crawler directives do not restrict access. Check Git auto-deploy settings to avoid publishing unapproved changes.
4. Verify the deployment source SHA and successful build, then copy the unique HTTPS deployment URL from the deployment detail page. Keep the generated domain out of site configuration.

## Before sharing

- Verify `/build-mode.txt` reads `preview`, the multilingual notice and pending photographs appear, robots.txt disallows crawling and HTML has noindex. No production canonical or sitemap should be advertised.
- Refresh the home, services, gallery, pricing, about, contact, FAQ and privacy paths in English and under `/hi` and `/mr`. Verify 200 responses, native language headings, assets, hydration, history, service anchors and language changes.
- Check unknown URLs under each locale return localized HTML and HTTP 404. Verify slash normalization, asset paths and response status on Vercel. [Routing rules](https://vercel.com/docs/project-configuration/vercel-json) map content to static files, then check the filesystem before scoped errors. Host behavior remains unverified.
- Check small phones and desktop, keyboard menu, gallery, reduced motion and static silk fallback. Inspect phone and WhatsApp destinations without calling or sending. Load Google Maps on Home and Contact, test the direct alternative, Directions and Reviews. The pin is provisional. Review writing, Instagram and analytics remain pending.

## Updates and removal

For new approved code, create a deployment from the new SHA and rerun the checklist. Redeploy an existing deployment only to rebuild that same revision. Share the new URL after verification. When finished, revoke shared access and remove all temporary deployments or delete the dedicated temporary project in Settings after checking its name. Verify old URLs no longer serve the preview. Leave GitHub and production settings intact.
