# KAMS News — free static website

A responsive Hindi/English news portal starter for KAMS News.

## Preview locally
Open `index.html` in a browser. No build step or paid service is required.

## Publish free with Cloudflare Pages
1. Create a free GitHub account (if needed) and a new public or private repository.
2. Upload all files and folders in this package to the repository root.
3. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository. Choose **Framework preset: None**.
5. Leave the build command blank. Set the output directory to `/` (repository root).
6. Deploy. Cloudflare will provide a `*.pages.dev` preview URL.
7. In the Pages project, open **Custom domains** and add `kamsnews.com` and optionally `www.kamsnews.com`.
8. Follow Cloudflare's DNS instructions. Preserve existing MX, SPF, DKIM and DMARC records used by `contact@kamsnews.com`; do not delete mail records.

## Update stories
Edit the `stories` array near the top of `app.js`. For each item, update:
- `category` (India, Politics, Haryana, World, Ground Reports, Explainers)
- `date` (publication date)
- `hi` and `en` (headline in Hindi and English)
- `descHi` and `descEn` (short summary)
- `mark` (short visual label)

Commit the change to GitHub; Cloudflare Pages will redeploy automatically.

## Before public launch
- Replace every sample placeholder with verified reporting. Do not publish the sample cards as real news.
- Add article pages and source links for each report as your newsroom workflow grows.
- Review and customise Editorial Policy, Corrections Policy and Privacy Notice. The privacy page is only a starter placeholder.
- Add a real secure submission form only after choosing a form provider and publishing its privacy details.
- Test the site on mobile and verify domain, HTTPS, email and navigation.

## Notes
This is a static website. It does not include a login, CMS/admin dashboard, database, or live news feed. It uses no paid backend. Google Fonts is an optional external font; system fonts are fallback.
