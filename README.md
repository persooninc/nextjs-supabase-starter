# Next.js + Supabase starter

[![ShipReady](https://shipreadymetrics.com/api/scan/badge/OWNER/REPO)](https://shipreadymetrics.com/scan)

A minimal Next.js + Supabase starter with secure defaults:

- Security headers (HSTS, CSP, frame and referrer policies) in `next.config.mjs`
- `.env.example` with placeholders only
- CI that runs lint, a dependency audit and a scan for suspected exposed-credential findings on each push and pull request

## Badge

Replace `OWNER/REPO` with your GitHub repository, then run a scan at shipreadymetrics.com/scan and share the report so the badge shows your grade:

```md
[![ShipReady](https://shipreadymetrics.com/api/scan/badge/OWNER/REPO)](https://shipreadymetrics.com/scan)
```

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev
```

## Track your readiness

Want ongoing scans and a readiness report for your team? Start trial at shipreadymetrics.com.
