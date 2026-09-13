# Hantalyze — Production SEO Deployment & Launch Checklist

This document provides step-by-step instructions for completing search engine verification, indexing, local business setup, and off-page citation building for **Hantalyze** (`https://hantalyze.com`).

---

## 1. Domain & DNS Pre-Flight Checklist

Before submitting to search engines, confirm production DNS settings at your domain registrar (e.g., Cloudflare, Namecheap, GoDaddy):

- [ ] **Enforce Non-WWW Canonical**: Ensure `https://www.hantalyze.com` redirects with a **permanent HTTP 301** to `https://hantalyze.com`.
- [ ] **Enforce HTTPS**: Redirect all HTTP requests (`http://hantalyze.com`) to `https://hantalyze.com` with a 301 redirect.
- [ ] **HSTS (HTTP Strict Transport Security)**: Enable HSTS headers with `max-age=31536000; includeSubDomains; preload` once SSL is confirmed.
- [ ] **DNS Propagation**: Confirm `A` / `AAAA` / `CNAME` records have fully propagated worldwide via DNS checker tools.

---

## 2. Google Search Console (GSC) Setup

### Step 2.1: Domain Property Verification (Recommended)
1. Navigate to [Google Search Console](https://search.google.com/search-console).
2. Select **Add Property** > Choose **Domain** (not URL prefix).
3. Enter `hantalyze.com`.
4. Copy the provided `google-site-verification=...` DNS TXT record value.
5. Add the TXT record to your DNS management panel (Cloudflare / Namecheap) with `@` host.
6. Click **Verify** in Search Console.

*(Optional Alternative: If using URL-prefix verification, add the verification token to your environment variables as `GOOGLE_SITE_VERIFICATION=your_token_here` or in your hosting provider's build settings).*

### Step 2.2: Submit Canonical XML Sitemap
1. In Search Console left sidebar, click **Sitemaps** (under *Indexing*).
2. Under "Add a new sitemap", enter:
   ```text
   https://hantalyze.com/sitemap.xml
   ```
3. Click **Submit**.
4. Confirm status changes to **Success** and all 7 URLs are discovered:
   - `https://hantalyze.com`
   - `https://hantalyze.com/services`
   - `https://hantalyze.com/work`
   - `https://hantalyze.com/about`
   - `https://hantalyze.com/contact`
   - `https://hantalyze.com/privacy`
   - `https://hantalyze.com/terms`

### Step 2.3: URL Inspection & Live Test
Use the **URL Inspection tool** (top search bar in GSC) for each key route:
1. Test `https://hantalyze.com/` -> Click **Test Live URL**.
   - Verify: "URL is available to Google"
   - Check: Canonical selected by Google matches user-declared canonical (`https://hantalyze.com`).
   - Check: Page is mobile-friendly with zero crawling errors.
2. Click **Request Indexing** for:
   - `/`
   - `/services`
   - `/work`
   - `/about`
   - `/contact`

---

## 3. Bing Webmaster Tools & IndexNow Setup

### Step 3.1: Bing Webmaster Tools
1. Navigate to [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Sign in and select **Import from Google Search Console**.
3. Authorize Google account access; Bing will instantly import the verified domain and sitemap.

### Step 3.2: IndexNow Protocol (Instant Indexing)
IndexNow instantly notifies Bing, Yandex, Seznam, and Naver whenever URLs are published or updated.
1. Generate an IndexNow API key (or use Cloudflare's 1-click IndexNow integration).
2. Host the key text file at root: `https://hantalyze.com/<apiKey>.txt`.
3. Submit updated URLs via HTTP POST to `https://api.indexnow.org/indexnow`.

---

## 4. Google Business Profile (GBP) — Local SEO Strategy

Because Hantalyze is a software studio located in **Gujranwala, Punjab, Pakistan** serving both local enterprises and international remote clients:

### Setting Up as a Service Area Business (SAB)
> [!IMPORTANT]
> To avoid suspension or verification rejection, do not display a public residential address if there is no exterior commercial storefront signage. Register as a **Service Area Business (SAB)** where the physical address is hidden from the public profile.

1. **Business Name**: `Hantalyze` (Avoid spamming keywords like "Hantalyze Software House Best Web Dev Gujranwala" which violates Google guidelines).
2. **Primary Category**: `Software Company`
   - Secondary Categories: `Website Designer`, `Computer Consultant`, `Information Technology Services`.
3. **Service Areas**:
   - Primary city: `Gujranwala, Punjab, Pakistan`
   - Secondary regional hubs: `Lahore, Punjab, Pakistan`, `Islamabad, Pakistan`
   - Country level: `Pakistan`, `Worldwide (Remote Delivery)`
4. **Website URL**: `https://hantalyze.com`
5. **Contact Method**: Include business email (`contact@hantalyze.com` / `hantalyze@gmail.com`) and business phone number.
6. **Business Hours**: Specify active consultation hours (e.g., Monday – Saturday, 09:00 – 18:00 PKT).
7. **Description**:
   > *"Hantalyze is a software engineering and digital solutions company founded in Gujranwala, Pakistan. We design and develop production-grade web applications, mobile platforms, enterprise management systems, and AI automation solutions for businesses in Pakistan and international clients globally."*
8. **Products / Services Tab**: Add key service categories matching `https://hantalyze.com/services`:
   - Full-Stack Web Development
   - Cross-Platform Mobile Applications
   - Enterprise Systems & POS Software
   - AI Integrations & Automated Workflows
   - Cloud Infrastructure & Scalability
9. **Review Generation Plan**:
   - Request truthful, authentic reviews from past enterprise and commercial software clients.
   - Never buy or post fake reviews; Google algorithms actively penalize review velocity anomalies.

---

## 5. Off-Page Signals & Authoritative Citations

To build domain authority and establish E-E-A-T entity recognition:

### 5.1 Tech Industry Profiles
- [ ] **GitHub Organization**: Verify `https://github.com/hantalyze` profile with website link, description, and public repositories.
- [ ] **LinkedIn Company Page**: Complete profile at `https://linkedin.com/company/hantalyze` with HQ location (Gujranwala, Pakistan), industry (IT Services and IT Consulting), and link to `https://hantalyze.com`.
- [ ] **Founder Profiles**: Link founder LinkedIn and personal GitHub profiles to the Hantalyze organization.

### 5.2 Business & Agency Directories
- [ ] **Clutch.co**: Create a verified profile under *Software Development Companies in Pakistan*.
- [ ] **GoodFirms**: Register company profile under *Custom Software Developers*.
- [ ] **TechBehemoths**: Register profile under *Web Development Companies in Pakistan*.
- [ ] **Crunchbase**: Create company entry with founding date, location, and service focus.

### 5.3 Developer Ecosystem & Portfolio Showcases
- [ ] **Product Hunt**: Create Maker profile and post project launches.
- [ ] **Devpost**: Showcase hackathon and open-source contributions.
- [ ] **Dribbble / Behance**: Showcase UI/UX system design case studies referencing `hantalyze.com`.

---

## 6. Ongoing Maintenance & Audit Schedule

| Frequency | Task | Owner |
| :--- | :--- | :--- |
| **Weekly** | Review GSC *Performance* (clicks, impressions, queries, CTR, average position). | Lead Developer |
| **Weekly** | Check GSC *Page Indexing* report for crawl errors, excluded URLs, or redirect issues. | Lead Developer |
| **Monthly** | Run Lighthouse / PageSpeed Insights audit to ensure Core Web Vitals remain in the "Good" green threshold. | Engineering |
| **Monthly** | Review and reply to Google Business Profile customer reviews and inquiries. | Operations |
| **Quarterly** | Update `sitemap.xml` with newly launched client case studies or dedicated service landing pages. | Engineering |
