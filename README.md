# Next.js + Supabase starter

[![ShipReady](https://shipreadymetrics.com/api/scan/badge/persooninc/nextjs-supabase-starter)](https://shipreadymetrics.com/scan)
[![CI](https://github.com/persooninc/nextjs-supabase-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/persooninc/nextjs-supabase-starter/actions/workflows/ci.yml)

A small Next.js (App Router, TypeScript) starter wired to Supabase through `@supabase/ssr`, with secure defaults in place from the first commit.

## What's included

- Security headers in `next.config.ts`: Content-Security-Policy (with `frame-ancestors 'none'`), Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy
- `.env.example` that lists variable names only
- Supabase browser and server clients built on `@supabase/ssr`, which stores the session in cookies
- GitHub Actions CI that runs lint, `next build`, a dependency audit and a [gitleaks](https://github.com/gitleaks/gitleaks) scan for suspected exposed-credential findings
- MIT licence

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpersooninc%2Fnextjs-supabase-starter&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)

You can also click **Use this template** on GitHub to create your own copy first.

## Setup

1. Create your repository from this template (or clone it), then install dependencies:

   ```bash
   npm install
   cp .env.example .env.local
   ```

2. Start the dev server:

   ```bash
   npm run dev
   ```

3. In `.env.local`, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your Supabase project's API settings. The browser client lives in `lib/supabase/client.ts` and the server client in `lib/supabase/server.ts`.

Environment variables used by this template:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Before you deploy, run the checks that CI runs:

```bash
npm run lint
npm run build
```

## ShipReady badge

The badge above points at this template repository. Point it at yours by replacing the owner and repository name:

```md
[![ShipReady](https://shipreadymetrics.com/api/scan/badge/OWNER/REPO)](https://shipreadymetrics.com/scan)
```

Then run a scan of your public repository at [shipreadymetrics.com/scan](https://shipreadymetrics.com/scan) so the badge shows your grade. The scan reads public repositories only.

## Track your readiness

Want ongoing scans and a readiness report for your team? [Start trial](https://shipreadymetrics.com/signup)

Questions: [hello@shipreadymetrics.com](mailto:hello@shipreadymetrics.com)

## Licence

MIT. See [LICENSE](./LICENSE). Copyright (c) 2026 Persoon.ai Inc.
