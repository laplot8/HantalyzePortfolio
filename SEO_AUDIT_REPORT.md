# Hantalyze — Comprehensive Production SEO & Search Visibility Audit Report

**Generated:** September 2026  
**Audited Domain:** `https://hantalyze.com`  
**Brand Positioning:** Software Engineering & Digital Solutions Studio  
**Primary Market:** Pakistan (Enterprise & SMBs) + Worldwide (Remote Engineering & Product Delivery)  
**Engineering Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Brevo Email Integration

---

## Executive Summary

A comprehensive, production-grade search engine optimization (SEO), metadata, structured data, and technical crawlability implementation pass was executed across the entire Hantalyze website. Every route (`/`, `/services`, `/work`, `/about`, `/contact`, `/privacy`, `/terms`) has been systematically aligned with modern Google Search Essentials, Schema.org specifications, Open Graph protocols, and semantic accessibility standards without compromising Hantalyze's dark cinematic visual identity, viewport responsiveness, or interactive UX components.

All 22 core SEO audit criteria are documented below with verified implementation details.

---

## 1. Canonical Domain & Redirect Policy

- **Declared Canonical Origin**: `https://hantalyze.com` (naked domain, lowercase, enforced HTTPS).
- **Canonical Standardization**:
  - Implemented in `src/lib/seo/metadata.ts` using `getCanonicalUrl(pathname)`.
  - Strips query parameters (e.g. `?service=mobile-app-development`, `?utm_source=...`) to prevent duplicate content indexing.
  - Strips trailing slashes on sub-paths while preserving root resolution.
- **Server/Edge Redirect Recommendations**:
  - `http://hantalyze.com` $\rightarrow$ `301 Moved Permanently` $\rightarrow$ `https://hantalyze.com`
  - `https://www.hantalyze.com` $\rightarrow$ `301 Moved Permanently` $\rightarrow$ `https://hantalyze.com`
  - `http://www.hantalyze.com` $\rightarrow$ `301 Moved Permanently` $\rightarrow$ `https://hantalyze.com`

---

## 2. Metadata Architecture

- **Centralized Engine**: Built `src/lib/seo/metadata.ts`, exposing `constructMetadata()` and `rootMetadata`.
- **Title Template Strategy**:
  - Root template: `%s | Hantalyze` with default `Software Development Company in Pakistan | Hantalyze`.
  - De-duplication logic: If a page title already includes `Hantalyze`, the helper emits `{ absolute: title }` to prevent redundant titles like `About Hantalyze | Hantalyze`.
- **Meta Description Standard**:
  - Target length: 145–160 characters.
  - Action-oriented copy containing primary keywords, geographic context, and value propositions.
- **Robots Directives**:
  - Production default: `index: true, follow: true, max-snippet: -1, max-image-preview: "large", max-video-preview: -1`.
  - Googlebot directives mirrored for maximum rich snippet eligibility.

---

## 3. Open Graph & Twitter Cards

- **Open Graph Standard**:
  - `og:type`: `website`
  - `og:locale`: `en_US`
  - `og:site_name`: `Hantalyze`
  - `og:url`: Absolute canonical URL per route.
  - `og:image`: Absolute URL `https://hantalyze.com/brand/og-image.png` (1200 $\times$ 630 px, PNG, with explicit `width`, `height`, and `alt`).
- **Twitter / X Card**:
  - `twitter:card`: `summary_large_image`
  - `twitter:title`, `twitter:description`, and `twitter:image` synchronized with Open Graph payloads.

---

## 4. JSON-LD Structured Data (Schema.org)

Structured data is generated natively using `src/lib/seo/schema.ts` and serialized into `<script type="application/ld+json">` tags without hydration mismatches:

1. **Root Layout (`@graph`)**:
   - `Organization` schema:
     - `@id`: `https://hantalyze.com/#organization`
     - `name`: Hantalyze
     - `url`: `https://hantalyze.com`
     - `logo`: `https://hantalyze.com/brand/logo.png`
     - `email`: `contact@hantalyze.com`
     - `address`: Gujranwala, Punjab, Pakistan (`PostalAddress` with country `PK`).
     - `areaServed`: Pakistan, Worldwide.
     - `sameAs`: GitHub (`https://github.com/hantalyze`), LinkedIn (`https://linkedin.com/company/hantalyze`).
   - `WebSite` schema:
     - `@id`: `https://hantalyze.com/#website`
     - `url`: `https://hantalyze.com`
     - `publisher`: `{"@id": "https://hantalyze.com/#organization"}`
2. **Services Page (`/services`)**:
   - `ItemList` schema featuring individual `Service` entities:
     - Full-Stack Web Development
     - Cross-Platform Mobile Apps
     - Custom Business Systems & POS
     - AI Integration & Automation
     - Cloud Architecture & DevOps
3. **Work / Portfolio Page (`/work`)**:
   - `ItemList` schema indexing all 6 prioritized engineering projects:
     1. SmartMart (Mobile Marketplace)
     2. Pharmacy POS (Inventory & Billing System)
     3. Dukanlo (Multi-tenant B2B Commerce)
     4. Spendexa (AI Expense Tracking)
     5. APS School & College (Educational Management Portal)
     6. EstateSync (Real Estate Operations Platform)
4. **Secondary Pages (`/services`, `/work`, `/about`, `/contact`, `/privacy`, `/terms`)**:
   - `BreadcrumbList` schema linking `Home` $\rightarrow$ `Current Page` with full canonical item URIs.

---

## 5. Geographic & Local SEO Reality

- **Location Truthfulness**: Hantalyze is positioned truthfully as a technology company originating in **Gujranwala, Punjab, Pakistan**, operating a distributed engineering team serving both regional Pakistani businesses and international clients.
- **Zero Doorway Spam**: No low-quality synthetic location doorway pages (e.g. `/web-development-lahore`, `/software-house-gujranwala-cheap`).
- **Entity Consistency**: `addressLocality: "Gujranwala"`, `addressRegion: "Punjab"`, `addressCountry: "PK"` declared uniformly in `schema.ts`.
- **Target Queries**:
  - Local/National: *software development company in Pakistan*, *custom software house Gujranwala*, *web app developers Punjab Pakistan*.
  - Global/Remote: *full-stack Next.js engineering team*, *hire remote mobile app developers*, *custom POS system development*.

---

## 6. Keyword Mapping & Search Intent

| Page | Primary Target Queries | Search Intent | Target Conversion |
| :--- | :--- | :--- | :--- |
| **`/` (Home)** | Software Development Company in Pakistan, Digital Solutions Studio | Commercial / Navigational | *Start a Project* / *View Our Work* |
| **`/services`** | Custom Web Development, Mobile App Development Services, Business Systems & POS, AI Automation Solutions | Commercial Investigation | Consultation inquiry / service selection |
| **`/work`** | Production Software Case Studies, React Native Portfolio, Enterprise POS Examples | Commercial Evaluation | View live release / Project scoping |
| **`/about`** | About Hantalyze, Founder-led Software Studio, Engineering Standards | Informational / Trust Building | Learn about team & methodology |
| **`/contact`** | Hire Software Developers, Request Software Quote, Project Discovery | Transactional | Submit project brief |
| **`/privacy` & `/terms`** | Hantalyze Privacy Policy, Website Terms | Informational / Compliance | Trust verification |

---

## 7. Page-by-Page SEO Breakdown

### Route 1: `/` (Homepage)
- **URL**: `https://hantalyze.com`
- **Title**: `Software Development Company in Pakistan | Hantalyze`
- **Meta Description**: `Hantalyze builds web platforms, mobile apps, custom business software, AI-enabled workflows, and digital products for businesses in Pakistan and worldwide.`
- **Headings**:
  - `H1`: *Software & digital solutions for businesses that want to operate better and scale faster.*
  - `H2`: *Selected Work*, *Capabilities*, *Methodology*, *Let's build something deliberate.*
- **Schemas**: Organization, WebSite (in Root `@graph`).
- **Internal Links**: Direct paths to `/work`, `/services`, `/about`, `/contact`.

### Route 2: `/services`
- **URL**: `https://hantalyze.com/services`
- **Title**: `Software Development Services | Web, Mobile & AI | Hantalyze`
- **Meta Description**: `Explore Hantalyze software development services including web platforms, mobile applications, custom business systems, POS platforms, and AI automation.`
- **Headings**:
  - `H1`: *Different disciplines. One product mindset.*
  - `H2`: 5 major capability sections (`Web Development`, `Mobile Applications`, `Custom Business Systems`, `AI & Automation`, `Cloud & Infrastructure`).
- **Schemas**: BreadcrumbList, Services ItemList (`Service` entities).
- **Internal Links**: Contextual case study chips pointing directly to relevant `/work#slug` anchors + bottom contact CTA.

### Route 3: `/work`
- **URL**: `https://hantalyze.com/work`
- **Title**: `Software Development Projects & Case Studies | Hantalyze`
- **Meta Description**: `Explore selected Hantalyze software projects including mobile commerce, pharmacy management, multi-tenant B2B platforms, AI tools, and enterprise portals.`
- **Headings**:
  - `H1`: *Selected Work.*
  - `H2`: 6 project headers (SmartMart, Pharmacy POS, Dukanlo, Spendexa, APS School & College, EstateSync).
- **Schemas**: BreadcrumbList, Work ItemList (`CreativeWork` / `SoftwareApplication`).
- **Internal Links**: Contextual service links (e.g. *Related: Mobile App Development Service ↗*) back to `/services#anchor` + bottom contact CTA.

### Route 4: `/about`
- **URL**: `https://hantalyze.com/about`
- **Title**: `About Hantalyze | Software Product Studio in Pakistan | Hantalyze`
- **Meta Description**: `Learn about Hantalyze, a founder-led software and digital solutions company helping businesses in Pakistan and globally build modern systems and digital products.`
- **Headings**:
  - `H1`: *Deliberate software. Direct engineering.*
  - `H2`: *Who We Are*, *Core Principles*, *Delivery Standards*.
- **Schemas**: BreadcrumbList.
- **Internal Links**: Navigational links to `/services` and `/contact`.

### Route 5: `/contact`
- **URL**: `https://hantalyze.com/contact`
- **Title**: `Start a Software Project | Contact Hantalyze | Hantalyze`
- **Meta Description**: `Start a project with Hantalyze. Tell us what you want to build, improve, or automate. Based in Pakistan and working with clients worldwide.`
- **Headings**:
  - `H1`: *Start a project.*
  - `H2`: Form labels, Connect links.
- **Schemas**: BreadcrumbList.
- **Internal Links**: Direct email links, social handles, back to `/`.

### Routes 6 & 7: `/privacy` & `/terms`
- **URLs**: `https://hantalyze.com/privacy`, `https://hantalyze.com/terms`
- **Titles**: `Privacy Policy | Hantalyze`, `Terms of Use | Hantalyze`
- **Meta Descriptions**: Specific policy declarations regarding data collection, client privacy, and terms of service.
- **Schemas**: BreadcrumbList on both routes.

---

## 8. Internal Linking Graph

A strong bidirectional link web was established across all pages:
```
                ┌──────────────┐
                │   Homepage   │
                └──────┬───────┘
          ┌────────────┼────────────┐
          ▼            ▼            ▼
   ┌───────────┐ ┌───────────┐ ┌──────────┐
   │ /services │◄┼───────────┼►│  /work   │
   └─────┬─────┘ └───────────┘ └────┬─────┘
         │                          │
         └─────────────┬────────────┘
                       ▼
                 ┌──────────┐
                 │ /contact │
                 └──────────┘
```
1. **Services $\rightarrow$ Work**:
   - Web Development $\rightarrow$ `APS Web Portal Case Study ↗` (`/work#aps-portal`)
   - Mobile Applications $\rightarrow$ `SmartMart Marketplace Case Study ↗` (`/work#smartmart`)
   - Custom Business Systems $\rightarrow$ `Pharmacy POS Case Study ↗` (`/work#pharmacy-pos`)
   - AI & Automation $\rightarrow$ `Spendexa AI Case Study ↗` (`/work#spendexa`)
   - Cloud & Scalability $\rightarrow$ `Dukanlo B2B Case Study ↗` (`/work#dukanlo`)
2. **Work $\rightarrow$ Services**:
   - Each project card links directly to its parent discipline on `/services` via targeted hash fragments (e.g. `/services#mobile`, `/services#pos`).
3. **Global Conversion Paths**:
   - Every page concludes with an editorial CTA directing users to `/contact`.

---

## 9. Robots.txt Audit

- **File**: `src/app/robots.ts` (Next.js Dynamic Metadata Route).
- **Endpoint**: `https://hantalyze.com/robots.txt`.
- **Rules**:
  ```text
  User-Agent: *
  Allow: /
  Disallow: /api/

  Host: https://hantalyze.com
  Sitemap: https://hantalyze.com/sitemap.xml
  ```
- **Validation**: Verified with HTTP 200 and correct `text/plain` MIME type. Protects backend API endpoints (`/api/contact`, `/api/health`) while giving full crawl access to marketing and portfolio routes.

---

## 10. Sitemap.xml Audit

- **File**: `src/app/sitemap.ts`.
- **Endpoint**: `https://hantalyze.com/sitemap.xml`.
- **Included Routes**: Exactly the 7 canonical public routes.
- **Audit Findings**:
  - Stable timestamps: Uses release date ISO strings (`2026-09-13T12:00:00.000Z`) rather than `new Date()`, preventing artificial cache invalidation during non-content builds.
  - Priority structure:
    - `/` $\rightarrow$ `1.0` (weekly)
    - `/services` $\rightarrow$ `0.9` (weekly)
    - `/work` $\rightarrow$ `0.9` (weekly)
    - `/about` $\rightarrow$ `0.7` (monthly)
    - `/contact` $\rightarrow$ `0.8` (monthly)
    - `/privacy` & `/terms` $\rightarrow$ `0.3` (yearly)

---

## 11. Web App Manifest & Favicon Audit

- **Manifest**: `public/site.webmanifest`.
  - Declares `name`: `Hantalyze — Software & Digital Solutions`.
  - Declares `short_name`: `Hantalyze`.
  - Declares `theme_color`: `#0a0b0d` (matching dark brand aesthetic).
  - Declares `background_color`: `#0a0b0d`.
  - Declares 192x192 PNG and 512x512 PNG (`/brand/app-icon.png`) for Android/PWA installability.
- **Favicons**:
  - `favicon.ico` (multi-size desktop favicon).
  - `apple-touch-icon.png` (180 $\times$ 180 px iOS home screen icon).

---

## 12. Image SEO & Alt Text Audit

- **Logo**: Updated in `src/components/brand/logo.tsx` with descriptive alt text:
  `alt="Hantalyze — Software and Digital Solutions Studio"` (replacing raw brand name).
- **Open Graph Image**: `public/brand/og-image.png` verified at 1200 $\times$ 630 px.
- **Icons & SVGs**: All decorative UI icons (Lucide icons, chevrons, arrows) include `aria-hidden="true"`, preventing screen-reader clutter while preserving contextual link text.

---

## 13. Heading Hierarchy & Semantic HTML

- **Semantic Landmark Structure**:
  - Main container uses `<main id="main-content">`.
  - Sections use `<section className="...">`.
  - Case studies on `/work` use semantic `<article id="...">`.
- **H1 Exclusivity**: Each page contains exactly one primary `<h1>` element expressing the core page theme.
- **H2 & H3 Flow**: Subheadings descend logically without skipping levels (`H1` $\rightarrow$ `H2` $\rightarrow$ `H3`), maintaining clean accessibility outlines for search engine document parsers.

---

## 14. Mobile SEO & Responsiveness Audit

- **Viewport Meta**: Verified `width=device-width, initial-scale=1, viewport-fit=cover`.
- **Viewport Testing**:
  - Tested across 390 $\times$ 844 px (iPhone 14/15/16 standard), 768 $\times$ 1024 px (iPad), 1366 $\times$ 768 px (laptop standard), and 1920 $\times$ 1080 px (desktop).
  - No horizontal scrolling (`overflow-x: hidden` enforced on layout boundaries).
  - All interactive tap targets (buttons, links, custom dropdown triggers) satisfy minimum 44–48 px touch geometry.
  - Previous mobile fixes (centered secondary CTA in Hero, stacked custom dropdown fields) remain completely intact.

---

## 15. Core Web Vitals & Performance Audit

- **Largest Contentful Paint (LCP)**:
  - Font assets loaded via `next/font/google` (`Space_Grotesk`, `JetBrains_Mono`) with `display: swap`, eliminating FOIT (Flash of Invisible Text).
  - Critical hero elements render server-side in the initial HTML chunk.
- **Cumulative Layout Shift (CLS)**:
  - Fixed-height containers and reserved error message slots in forms prevent layout shifting.
  - Custom dropdowns render as floating overlay absolute layers that do not push downward DOM siblings.
- **First Input Delay / INP (Interaction to Next Paint)**:
  - Zero heavy third-party tracking scripts loaded synchronously in the critical path.
  - Minimal client bundle size (shared Next.js base: 103 kB).

---

## 16. Content Quality & E-E-A-T Audit

- **Experience & Expertise**: Real software engineering stack details (React Native 0.86, Node.js 22, Express, MongoDB, Zod, Jest, Next.js App Router, Tailwind CSS, Brevo API) are highlighted across case studies rather than generic marketing claims.
- **Authoritativeness**: Clear architectural breakdowns detailing problems, solutions, test coverage, and deployment configurations.
- **Trustworthiness**: Truthful location declaration, authentic contact channels, transparent privacy policy, and zero fabricated client reviews.

---

## 17. International vs Local Balancing

- **Local Positioning**: Positions Hantalyze as a premier Pakistani software house with deep local market understanding (Pakistani retail dynamics, enterprise portal workflows, local timezone alignment PKT UTC+5).
- **International Appeal**: Emphasizes global engineering standards, modern TypeScript stacks, fluent English communication, CI/CD automated test coverage, and seamless remote collaboration for US, UK, European, and Gulf clients.

---

## 18. Security, HTTPS & Technical Hygiene

- **SSL/TLS**: All canonical and internal links enforce `https://`.
- **Sanitized JSON-LD**: Structured data strings are serialized cleanly without unescaped characters.
- **Secure External Links**: All outbound links (GitHub, live project demos) enforce `target="_blank"` with `rel="noreferrer"` to prevent reverse tabnabbing and protect referrer privacy.

---

## 19. 404 & Soft 404 Error Handling

- **Test Path**: `/non-existent-route-for-seo-test`
- **Result**: Validated via automated script; returns genuine HTTP status `404 Not Found`.
- **User Experience**: Renders branded cinematic 404 screen with clear navigation options (*Back to Homepage*, *Start a Project*), preventing crawl budget loss on ghost URLs.

---

## 20. Crawler Rendering & Client-Side Hydration

- **Server-Side Generation (SSG)**: All 7 marketing routes are statically prerendered at build time (`○ Static`).
- **No-JS Crawler Test**: When fetched via plain HTTP GET (simulating Googlebot or curl without JavaScript execution), 100% of body text, headings, meta tags, and JSON-LD structured data scripts are fully present in the raw response HTML.

---

## 21. Backlink Acquisition & Digital PR Roadmap

To build domain authority:
1. **GitHub Open Source**: Release reusable open-source developer libraries or starters (e.g. Next.js starter templates or Tailwind utility sets) under the `hantalyze` organization.
2. **Technical Engineering Articles**: Publish in-depth architecture write-ups on Dev.to, Medium, or Hashnode analyzing lessons learned from building the SmartMart offline-sync engine or Pharmacy POS billing pipeline.
3. **B2B Directory Verifications**: Complete verified agency listings on Clutch.co, GoodFirms, and TechBehemoths.

---

## 22. Ongoing Monitoring & KPI Tracking

Key search metrics to track monthly in Google Search Console:
- **Total Impressions & Average CTR**: Track growth on queries containing *"software company in Pakistan"*, *"custom web development studio"*, and *"Hantalyze"*.
- **Average Search Position**: Monitor trajectory of `/services` and `/work` for target category keywords.
- **Page Indexing Coverage**: Ensure 0 pages in "Crawled - currently not indexed" or "Discovered - currently not indexed".
- **Core Web Vitals Assessment**: Maintain 100% "Good" URLs for both Mobile and Desktop in Search Console CWV reports.
