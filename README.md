# Gowtham on Cloudflare Pages

Use a new private GitHub repository. Put public/, functions/ and build.mjs at its root. Connect the repository using Cloudflare Pages Git integration.

- Project name — itsgowtham (subject to availability)
- Production branch — main
- Framework — None
- Build command — node build.mjs
- Output directory — dist
- Root directory — leave blank

Keep functions/ at the repository root. Pages routes /api/contact to the function. Web3Forms uses the existing public form ID. You can override PUBLIC_WEB3FORMS_ID in Pages settings. Do not commit any private API tokens. If you use Web3Forms domain restrictions, add your new hostname there.

For local development with Node 24, run `node build.mjs` then `npx wrangler@4 pages dev dist`. Rebuild after editing public/. The Pages build reads CF_PAGES_URL to generate canonical and social links, robots.txt and sitemap.xml. Set PORTFOLIO_ORIGIN to the full HTTPS origin if you later add a custom domain.

After deployment, verify the assigned URL, resume, project navigation and actual form delivery before retiring the previous Worker.
