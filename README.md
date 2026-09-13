# Hantalyze Premium Website

A complete replacement website for **Hantalyze**, rebuilt as a premium, text-led software and digital solutions studio site.

## Stack

- Next.js 15.5.x App Router
- React 19
- TypeScript
- Framer Motion
- Geist Sans + Geist Mono
- Lucide icons
- Zod validation
- Bespoke CSS design system (no UI-kit dependency)

## Requirements

- Node.js 20.9 or newer
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production verification

```bash
npm run verify
```

That runs TypeScript checking, ESLint, and a production Next.js build.

To run the production server after a successful build:

```bash
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` when you want live contact-form email delivery or analytics.

```bash
cp .env.example .env.local
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

### Contact form (Brevo Transactional Email)

- `CONTACT_EMAIL` — destination email for project inquiries (default: `hantalyze@gmail.com`)
- `BREVO_SENDER_EMAIL` — verified sender identity configured in your Brevo account
- `BREVO_SENDER_NAME` — display name for outbound inquiry notifications (e.g. `"Hantalyze Website"`)
- `BREVO_API_KEY` — server-only Brevo API v3 key (never expose to client or Git)

Without `BREVO_API_KEY` or `BREVO_SENDER_EMAIL`, the form performs all validation, honeypot, and rate-limiting checks, logs a server warning, and returns a user-safe message without pretending the email was delivered.

### Analytics

- `NEXT_PUBLIC_GA_ID` — optional Google Analytics measurement ID

If the analytics ID is empty, **no analytics script and no cookie/analytics consent banner are rendered**.

## Main routes

- `/` — flagship homepage
- `/services` — all capabilities + process
- `/work` — text-led project portfolio
- `/about` — studio story, founders, principles
- `/contact` — project inquiry flow
- `/privacy`
- `/terms`

Legacy service and process URLs redirect to anchored sections. Legacy work case-study URLs permanently redirect to the matching project section on `/work`.

## CI/CD & Repository Architecture

- **Official GitHub Repository**: [https://github.com/hantalyze-admin/HantalyzePortfolio](https://github.com/hantalyze-admin/HantalyzePortfolio)
- **Production Branch**: `main`
- **Continuous Integration (CI)**: GitHub Actions (`.github/workflows/ci.yml`)
- **CI Automated Quality Gates**:
  1. `npm ci` (deterministic dependency installation)
  2. `npm run typecheck` (TypeScript validation)
  3. `npm run lint` (ESLint `--max-warnings=0`)
  4. `npm run build` (Next.js production static generation)
- **Deployment**: Vercel Git Integration (connected manually by the repository owner to the official `hantalyze-admin/HantalyzePortfolio` repository on branch `main`). GitHub Actions performs CI verification only and does not deploy.

## Deployment & Production Environment Variables

Set these environment variable names in your hosting provider's dashboard (e.g. Vercel):
- `BREVO_API_KEY` (server-only)
- `BREVO_SENDER_EMAIL` (e.g. `hantalyze@gmail.com`)
- `BREVO_SENDER_NAME` (e.g. `Hantalyze Website`)
- `CONTACT_EMAIL` (e.g. `hantalyze@gmail.com`)
- `NEXT_PUBLIC_SITE_URL` (canonical URL: `https://hantalyze.com`)
- `NEXT_PUBLIC_GA_ID` (optional)

