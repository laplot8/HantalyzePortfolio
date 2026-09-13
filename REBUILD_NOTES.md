# Hantalyze Premium Rebuild Notes

## 1. Architecture

The rebuild uses a deliberately small Next.js App Router architecture:

- `src/app` — routes, metadata surfaces, contact server action
- `src/components/layout` — responsive header, mobile navigation, footer
- `src/components/motion` — reduced-motion-aware reveals and page transitions
- `src/components/sections` — custom liquid/refractive hero object
- `src/components/contact` — validated project inquiry form
- `src/components/analytics` — optional consent-gated analytics
- `src/content` — services, process, and verified/source-backed project content
- `src/config` — Hantalyze site/contact/social configuration
- `src/lib` — metadata, validation, rate limiting
- `public/brand` — real Hantalyze logo and social-preview assets supplied with the original project

The visual layer is a bespoke CSS system rather than a component-library/card template.

## 2. Visual transformation

The original site was reworked into a more editorial, cinematic studio experience with:

- large responsive typography and tighter display rhythm
- transparent initial navigation + refined sticky liquid-glass state
- correct real Hantalyze light/dark wordmarks per background
- custom CSS liquid/refraction hero object with pointer response
- dark cinematic selected-work chapter
- warm editorial service chapter
- saturated blue process chapter
- controlled glass only on navigation, selected CTA surfaces, and contact form
- oversized text-led portfolio presentation with no project screenshots
- masked hero text choreography, scroll reveals, hover lighting, arrow motion, page fade transitions
- responsive spacing tokens and `clamp()`-based typography
- reduced-motion support

No WebGL/Three.js, heavy 3D runtime, stock imagery, fake testimonials, or generic card-grid system was added.

## 3. Design research principles used

Before implementation, current premium agency/product-studio patterns were reviewed from references including Clay and Ramotion, plus contemporary award-oriented digital work. The rebuild borrows principles rather than layouts or assets:

- lead with a clear business proposition before decoration
- let typography and spacing carry brand character
- make portfolio work the strongest proof surface
- use motion to reinforce hierarchy rather than animate every element identically
- alternate visual density and background character to create chapters
- keep navigation and conversion actions obvious even inside highly art-directed pages

No third-party website copy, imagery, or exact composition was copied.

## 4. Page architecture — kept / removed

### Kept as primary pages

1. Home
2. Services
3. Work
4. About
5. Contact
6. Privacy
7. Terms

### Consolidated / removed

- `/process` → `/services#process`
- individual service pages → anchored sections on `/services`
- individual case-study pages → anchored text-led sections on `/work`
- legacy work slugs → permanent redirects to the relevant work anchor

This reduces navigation depth and prevents thin/repetitive pages.

## 5. Project-content sourcing

### Cross-checked against the supplied personal Portfolio project

- SmartMart
- Pharmacy POS
- APS School & College Kharian

### Retained from the supplied existing Hantalyze website source

- Dukanlo
- Spendexa
- EstateSync / housing-society real-estate project

For Dukanlo, Spendexa, and EstateSync, content was limited to details already present in the supplied Hantalyze project source. New clients, revenue, awards, user counts, testimonials, or unsupported outcome claims were not invented.

The Work page intentionally uses no project screenshots.

## 6. Brand assets

Real supplied assets are used:

- `public/brand/logo-light.png` — dark wordmark for light backgrounds
- `public/brand/logo-dark.png` — white wordmark for dark backgrounds
- `public/brand/logo-mark.png`
- `public/brand/logo.png`
- `public/brand/app-icon.png`
- `public/brand/og-image.png`
- `public/favicon.svg`
- `public/favicon.ico`

The corrupted supplied `og-image.jpg` was not carried into the rebuild. The valid `og-image.png` is used for Open Graph/social metadata.

## 7. Production fundamentals

Implemented or preserved:

- page-specific titles/descriptions/canonical URLs
- Open Graph and Twitter social metadata
- valid favicon + app icon + web manifest
- sitemap and robots metadata routes
- Organization JSON-LD
- custom 404
- security headers and CSP
- HSTS in production
- clickjacking/content-type/referrer/permissions headers
- semantic sections/headings/navigation
- visible keyboard focus
- accessible mobile navigation controls and Escape closing
- reduced-motion support
- responsive touch targets
- Zod contact-form validation
- server-only email credentials
- CR/LF sanitization for email header values
- honeypot spam defense
- request-rate limiting fallback
- optional consent-gated analytics
- no fake analytics IDs or credentials

## 8. Dependencies

Runtime dependencies are intentionally small:

- Next.js
- React / React DOM
- Framer Motion
- Geist font package
- Lucide React
- Zod

No shadcn, Bootstrap, Three.js, carousel library, or heavy animation framework was introduced.

## 9. Environment variables

See `.env.example`.

Required only for live contact email delivery (Brevo):

- `BREVO_API_KEY` (server-only API v3 key)
- `BREVO_SENDER_EMAIL` (verified sender address in Brevo)
- `BREVO_SENDER_NAME` (e.g. "Hantalyze Website")
- `CONTACT_EMAIL` (destination inbox, defaults to hantalyze@gmail.com)

Optional:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GA_ID`

## 10. Run

```bash
npm install
npm run dev
```

Full local verification after dependencies are installed:

```bash
npm run verify
```
