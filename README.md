# Pedal With Poonch

Production-ready static site for the Pedal With Poonch cycling tour brand.

## Run locally

Because the site fetches JSON content, use a simple local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy on Netlify

1. Push this repository to GitHub.
2. In Netlify, click **Add new site** → **Import an existing project**.
3. Select the repo and keep settings:
   - **Build command:** _leave empty_
   - **Publish directory:** `.` (root)
4. Deploy the site.

## Connect a custom domain

1. In Netlify, open **Domain settings** for the site.
2. Click **Add custom domain** and follow the prompts.
3. Update DNS records to the values Netlify provides.

## CMS for content editors

This project uses **Netlify CMS** (git-based) for editing tours and testimonials.

- Admin UI: `/admin`
- Content files:
  - `content/tours.json`
  - `content/testimonials.json`
- Media uploads: `assets/`

### How it works for the client

1. An editor logs into `/admin` (Netlify Identity must be enabled on Netlify).
2. They update tours, pricing, difficulty, images, and testimonials.
3. Netlify CMS commits the changes directly to the Git repo.
4. Netlify automatically redeploys the site with the new content.

### Tradeoffs (why this solution)

Netlify CMS is the simplest option for a static site because it keeps everything in Git
with no build step. The tradeoff is that content changes are versioned (committed) and
require Netlify Identity for login, so it is not as real-time or flexible as a hosted
headless CMS API.
