# HANTALYZE PREMIUM REDESIGN — CONTINUATION BLUEPRINT
> Last updated: 2026-09-11 | Status: In Progress | Build: Passing
> Project: `C:\Users\IT\Desktop\Projects\HantalyzePortfolio`
> Dev server: `npm run dev` → `http://localhost:3000`
> Git remote: `https://github.com/umarazamdev/HantalyzePortfolio.git`

---

## 1. CURRENT WEBSITE STATE

### Visual Direction
The site uses a **studio/editorial design language** — similar in philosophy to Work.co, Linear.app, or Framer.com, but lighter and more content-focused. It is NOT SaaS-card-heavy. It is NOT neon or gaming. It is a premium independent software studio with clean, typographically-led design.

### Typography
- **Font stack**: `Plus_Jakarta_Sans` (variable: `--font-sans`) + `JetBrains_Mono` (variable: `--font-mono`)
- **Display size**: `clamp(3rem, 7.5vw, 6.5rem)` — used in hero `h1`
- **H1**: `clamp(2.25rem, 5vw, 4.5rem)`
- **H2**: `clamp(1.75rem, 3.5vw, 3rem)`
- **H3**: `clamp(1.25rem, 2vw, 1.75rem)`
- **Body**: `clamp(0.9375rem, 1.2vw, 1.0625rem)`
- **Eyebrow labels**: `0.6875rem`, `font-mono`, `uppercase`, `tracking-[0.12em]`
- **Italic serif accents**: Used inside h1/h2 for the `.serif` class — colored `--primary-blue`, italic
- **Letter spacing**: Very tight on headings (`-0.04em` display, `-0.025em` h2)
- **Line height**: `1.02` display, `1.65` body

### Colors (from `globals.css` `:root`)
```
--background:      #FAFAFA
--secondary-bg:    #F5F5F5
--soft-blue:       #EFF6FF
--primary-text:    #111111
--secondary-text:  #555555
--muted-text:      #888888
--border:          #E5E5E5
--border-strong:   #D1D1D1
--primary-blue:    #155EEF
--bright-blue:     #2563EB
--cyan-accent:     #06B6D4
--deep-navy:       #0A0E1A
```
Footer uses hardcoded `#080C18` (richer near-black, intentional).

### CSS Design System
All custom CSS lives in `src/app/globals.css`. The file (~600 lines) defines:
- Layout: `.wrap`, `.section-space`
- Typography: `.eyebrow`, `.serif`, `.muted`, `.display`, `.h1`, `.h2`, `.text-link`
- Header: `.site-header`, `.scrolled`, `.header-inner`, `.header-nav`, `.nav-link`, `.header-cta`, `.menu-toggle`
- Hero: `.studio-hero`, `.hero-topline`, `.hero-composition`, `.hero-bottom`, `.hero-disciplines`, `.scroll-cue`, `.fluid-art`, `.orbit-one/two/three`
- Buttons: `.studio-button`, `.round-link`
- Sections: `.studio-intro`, `.section-title`, `.work-section`, `.home-projects`, `.project-entry`, `.project-caption`, `.project-art`
- Project art: `.dashboard-art`, `.phone-art`, `.map-art`, `.chart-art`, `.flow-art`
- Service list: `.service-list`, `.service-row`
- Process: `.process-list`, `.process-row`, `.approach-section`, `.approach-grid`
- Closing: `.closing`, `.principle-band`
- Page intro: `.page-intro`
- Liquid glass: `.liquid-glass`, `.liquid-glass-subtle`, `.liquid-glass-dark`, `.liquid-glass-accent`
- Animations: `orbit-rotate`, `orbit-pulse`, `scroll-bob`, `fluid-drift-slow/reverse`, `shimmer-sweep`, `ping-gentle`, `fade-up`

### Current Animation State
- **Framer Motion scroll reveals**: `FadeUp` component in `page.tsx` — `useInView`, `once:true`, `margin:"-80px"`, `opacity 0→1`, `y 28→0`, `duration 0.65s`
- **Orbital art**: CSS `orbit-rotate` (28s linear), `orbit-pulse` (5s ease-in-out)
- **Scroll cue**: CSS `scroll-bob` (2.4s, 5px)
- **Fluid drifts**: `fluid-drift-slow` (22s), `fluid-drift-reverse` (26s)
- **Map ping**: `ping-gentle` on location dot
- **Text shimmer**: `shimmer-sweep` (8s) on `.shimmer-text`

### Layout Patterns
- **Homepage**: Vertical editorial flow, numbered sections (01/02/03/04)
- **Hero**: 2-col grid (`1fr 440px` at 1024px+), large h1 left, orbital art right
- **Studio intro**: 2-col grid (`1fr 1.6fr` at 768px+)
- **Section title**: 2-col (`1fr 1fr` at 768px+)
- **Work grid**: 2-col equal, `1.5px` gap, `border-radius:20px`
- **Service rows**: 4-col horizontal (`3rem 1fr 1fr auto`)
- **Process/Approach**: 2-col (`380px 1fr` at 1024px+)
- **Footer**: 12-col grid: `4 / 3 / 2 / 3`

---

## 2. CHANGES ALREADY COMPLETED

### Critical Fixes This Session
- ✅ `src/app/globals.css` — completely rewritten with full studio design system (~600 lines). All missing CSS classes are now defined.
- ✅ `src/app/page.tsx` — converted to `"use client"`, added `FadeUp` scroll animations on every section
- ✅ `src/components/layout/footer.tsx` — upgraded: `#080C18` bg, SVG social icons, response pulse dot
- ✅ `src/components/layout/header.tsx` — confirmed working (was not compiling, file existed but had wrong module path context)
- ✅ Dev server running: all routes returning 200

### Previously Completed (Before This Session — Must Preserve)
- ✅ Privacy Policy page, Terms of Use page
- ✅ Security headers in `next.config.mjs`
- ✅ Cookie Consent component
- ✅ Meta titles/descriptions via `constructMetadata()`
- ✅ OG image, Favicon, Web App Manifest
- ✅ Sitemap, robots.txt
- ✅ Custom 404 page
- ✅ Form validation + spam protection
- ✅ Analytics consent gating
- ✅ JSON-LD structured data
- ✅ Authentic SVG circuit-bridge logo
- ✅ Work page with 3 case study cards + CSS mockups
- ✅ Services page with 5 cards, tech tags, FAQ
- ✅ About page with principles + team
- ✅ Process page
- ✅ Contact page with 2-col form layout

---

## 3. PARTIALLY COMPLETED WORK

### 3A. Hero Section
**Implemented**: Large display typography, orbital art, eyebrow topline, hero-bottom with CTA, disciplines bar
**Still weak**:
- `padding-top` too large — `.studio-hero` uses `clamp(5rem, 12vw, 10rem)`, reduce to `clamp(2.5rem, 6vw, 5rem)`
- Orbit rings too faint — increase to `2px` width, `rgba(21,94,239,0.3)` for orbit-one
- Mobile layout not visually tested
**Next improvement**: Fix padding-top in globals.css. Verify mobile collapse.

### 3B. Studio Intro Section ("Ambitious by nature")
**Implemented**: 2-col grid, eyebrow, h2 with accent
**Still weak**: Uses `<span className="muted">` for "Meticulous by design." — should be `<span className="serif">` to match the italic-blue pattern from hero
**Next improvement**: Change `muted` → `serif` in `page.tsx` line 10

### 3C. Service Rows
**Implemented**: `.service-row` horizontal list with eyebrow, h3, description, arrow
**Still weak**: Arrow has no hover animation. No visual accent on hover.
**Next improvement**: Add `class="service-row-arrow transition-all duration-200"` to ArrowUpRight in studio.tsx ServiceList, add CSS hover rule for `.service-row:hover .service-row-arrow { transform: translateX(4px); color: var(--primary-blue); }`

### 3D. Process Rows
**Implemented**: `.process-row` with eyebrow + content grid
**Still weak**: No hover interaction, no stagger animation
**Next improvement**: Add Framer Motion stagger to `ProcessList` component

### 3E. Contact Form Container
**Implemented**: Form is fully functional with validation
**Still weak**: Form card is plain white — no glass treatment
**Next improvement**: Add `liquid-glass-subtle rounded-2xl overflow-hidden` classes to the form container div in `contact-form.tsx`

---

## 4. FINAL VISUAL DIRECTION

### Must Feel Like
- Premium independent software studio (Metalab / Work.co / Superside energy)
- Typography-led: large, confident, tight-tracked headlines as primary visual element
- Restrained palette: near-white bg, charcoal text, selective blue accent
- Intentional whitespace: generous breathing room between sections
- Custom, not generic: every component feels bespoke

### Must NOT Become
- ❌ Generic SaaS card grid (no 3×4 feature card grids)
- ❌ Default shadcn styling
- ❌ Neon/gaming design
- ❌ Excessive glassmorphism (glass effects ONLY on header/overlays/selected interactive elements)
- ❌ Infinite loading animations (animation must have purpose)
- ❌ AI-generated lorem-ipsum copy
- ❌ Responsive-broken hero at 375px

---

## 5. LIQUID / GLASS DESIGN RULES

### DO Use On
- Header on scroll (`.site-header.scrolled` — already done)
- Mobile nav overlay backdrop
- Contact form card container
- Project card hover state (subtle border glow only)
- Cookie consent popup

### DO NOT Use On
- Regular content sections (service rows, process rows, principle band)
- Footer (dark and opaque — intentional)
- Body text areas

### Blur Rules
- Header: `blur(16px) saturate(160%)` — exact, do not increase
- Overlays: `blur(8px)` max
- **Never blur behind regular content**

### Mobile Fallbacks
```css
@media (max-width: 768px) {
  .site-header { backdrop-filter: none; background: rgba(250,250,250,0.98); }
}
```

### Performance Limits
- Maximum 2 `backdrop-filter` elements visible simultaneously
- `will-change: transform` only on actively animating elements
- No WebGL, no Three.js

---

## 6. TYPOGRAPHY RULES

| Element | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|
| Hero h1 | `clamp(3rem, 7.5vw, 6.5rem)` | 800 | 1.02 | -0.04em |
| H1 (page) | `clamp(2.25rem, 5vw, 4.5rem)` | 800 | 1.06 | -0.035em |
| H2 | `clamp(1.75rem, 3.5vw, 3rem)` | 700 | 1.12 | -0.025em |
| H3 | `clamp(1.25rem, 2vw, 1.75rem)` | 600 | 1.3 | -0.02em |
| Body | `clamp(0.9375rem, 1.2vw, 1.0625rem)` | 400 | 1.65 | 0 |
| Eyebrow | `0.6875rem` | 500 mono | – | 0.12em |

### Rules
- Eyebrows are ALWAYS `font-mono`, `uppercase`, muted color — never blue
- `.serif` appears ONLY inside h1/h2 — never in body
- Paragraph max-width: `52ch` lead paragraphs, `46ch` descriptive
- Never use Tailwind `text-4xl/5xl/6xl` for main headlines — use CSS clamp
- Never use `.container` — use `.wrap`

---

## 7. SPACING & LAYOUT RULES

```css
/* These values are INTENTIONAL — do not change without strong reason */
.wrap { max-width: 1320px; padding-inline: clamp(1.25rem, 5vw, 4rem); }
--section-space: clamp(5rem, 10vw, 9rem);
```

### Grid Rules
- 2-col editorial: `1fr 1.6fr` at 768px+ (studio-intro)
- Hero: `1fr 440px` at 1024px+
- Section title: `1fr 1fr` at 768px+
- Approach grid: `380px 1fr` at 1024px+
- Footer: Tailwind `grid-cols-12`, `col-span-4/3/2/3`

### Alignment
- All section headings: LEFT-aligned (never centered)
- Eyebrows: left-aligned
- Closing CTA: left-aligned h2 + right-side round link button

---

## 8. MOTION SYSTEM

### Primary Pattern: FadeUp (copy this exactly)
```tsx
function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
```

### Stagger Pattern (for lists)
```tsx
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22,1,0.36,1] } }
};
// Usage: <motion.ul variants={container} initial="hidden" whileInView="visible" viewport={{once:true}}>
//          <motion.li variants={item}>...</motion.li>
```

### Timing Reference
| Interaction | Duration | Easing |
|---|---|---|
| Hover states | 200ms | `ease-out` |
| Micro-transitions | 240ms | `cubic-bezier(0.16,1,0.3,1)` |
| Page reveals | 650ms | `[0.22,1,0.36,1]` |
| Stagger items | 70ms gap | – |

### Rules
- `once: true` in all `useInView` — never re-animate on scroll-up
- Max stagger delay: `0.3s`
- Animate only `transform` and `opacity` — never `width`, `height`, `top`, `left`
- `prefers-reduced-motion` is handled in globals.css with `!important` — preserve it

---

## 9. PAGE-BY-PAGE CONTINUATION PLAN

### Homepage (`/`)
**Status**: ✅ Mostly complete
**Still weak**: Hero padding-top too large, "Meticulous by design" should use `.serif` not `.muted`
**Remaining tasks**:
1. Fix `.studio-hero { padding-block: clamp(2.5rem, 6vw, 5rem) }` in globals.css
2. Change `className="muted"` → `className="serif"` in page.tsx studio-intro h2
3. Add stagger animation to ServiceList
4. Verify at 375px

### Services (`/services`)
**Status**: ✅ Strong
**Remaining tasks**:
1. Add `hover:shadow-elevated hover:-translate-y-0.5 transition-all` to service cards
2. Add FadeUp to each card grid section
3. Increase intro headline to display size

### Service Pages (`/services/[slug]`)
**Status**: ⚠️ Not yet inspected this session
**Required**: Screenshot each one, verify `.page-intro` pattern, add FadeUp animations

### Work (`/work`)
**Status**: ✅ Good
**Remaining tasks**:
1. Style filter pills with `.liquid-glass-subtle`
2. Add FadeUp to project grid
3. Project card hover: `box-shadow: 0 0 0 1.5px rgba(21,94,239,0.2), 0 16px 40px -10px rgba(21,94,239,0.1)`

### Case Studies (`/work/[slug]`)
**Status**: ⚠️ Not tested this session
**Required**: Screenshot all 3, verify architecture/gallery sections

### Process (`/process`)
**Status**: ✅ Built, not inspected
**Required**: Screenshot, add stagger to process rows

### About (`/about`)
**Status**: ✅ Comprehensive
**Remaining tasks**: Principle cards need `border rounded-2xl p-6 hover:border-[--border-strong]`

### Contact (`/contact`)
**Status**: ✅ Strong
**Remaining tasks**: Add `liquid-glass-subtle rounded-2xl overflow-hidden` to form container

### Privacy & Terms
**Status**: ✅ Complete — no changes needed

### 404 (`/not-found.tsx`)
**Status**: ✅ Exists but basic
**Remaining tasks**: Large display "404", studio-button home link, page-intro layout

---

## 10. COMPONENT-LEVEL CONTINUATION PLAN

| Component | File | Status | Action |
|---|---|---|---|
| Header | `layout/header.tsx` | ✅ | Preserve |
| Footer | `layout/footer.tsx` | ✅ | Preserve SVG icons + pulse dot |
| MobileNav | `layout/mobile-nav.tsx` | ✅ | Test at 375px |
| Logo | `brand/logo.tsx` | ✅ | Preserve exactly |
| Hero | `home/hero.tsx` | ⚠️ | Reduce padding-top in CSS |
| Studio | `studio.tsx` | ⚠️ | Add arrow hover, stagger |
| Button | `ui/button.tsx` | ✅ | Preserve all variants |
| CookieConsent | `ui/cookie-consent.tsx` | ✅ | Preserve — in analytics.tsx only |
| ContactForm | `contact/contact-form.tsx` | ⚠️ | Add liquid-glass-subtle to container |
| Analytics | `analytics/analytics.tsx` | ✅ | Preserve — consent gating intact |

---

## 11. CSS / DESIGN SYSTEM RULES

### Intentional Values — Do NOT Change
```css
--primary-blue: #155EEF       /* all CTAs, active states, accents */
--bright-blue: #2563EB        /* hover of blue */
--primary-text: #111111       /* intentionally warm near-black */
--background: #FAFAFA         /* warmer than pure white */
--border: #E5E5E5             /* subtle divider */
--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1)  /* primary easing */
```

### Tailwind vs CSS Rule
- Layout/typography/section styles: USE CSS custom classes (`.wrap`, `.eyebrow`, `.studio-hero`, etc.)
- Small one-off adjustments: USE Tailwind (`flex`, `items-center`, `gap-2`, specific spacing)
- Main headings: NEVER use Tailwind `text-4xl/5xl/6xl` — use CSS clamp values
- Container: NEVER use Tailwind `.container` — always `.wrap`

---

## 12. SHADCN USAGE RULES

### Currently Installed
- None — `Button` and all UI components are custom-built

### Acceptable Additions
- `Accordion` — for FAQ sections
- `Dialog` / `Sheet` — for modals if needed
- `Tooltip` — for tech stack pills

### Mandatory
- ALWAYS override default shadcn styles before using
- Use design tokens from `:root` in all customizations

---

## 13. MCP USAGE PLAN

### Playwright
- After every change: `browser_navigate` → `browser_take_screenshot {fullPage: true}` → `view_file`
- Mobile test: `page.setViewportSize({width: 375, height: 812})`
- Scroll test: `page.keyboard.press('PageDown')` multiple times

### Chrome DevTools
- Lighthouse audit after major CSS changes
- Inspect computed styles for layout debugging

### Context7
- Framer Motion API reference
- Next.js App Router patterns

### shadcn
- Install primitives: `shadcn add accordion` etc.

### GitHub
- Commit after each working improvement: `git add -A && git commit -m "feat: ..."`

---

## 14. BROWSER QA RULES

After every significant change:
1. Navigate to changed page in Playwright
2. Take full-page screenshot + view it
3. Scroll through (4× PageDown, screenshot each)
4. Test at 375px viewport
5. Fix any issues before moving on
6. Run `npx tsc --noEmit` and `npm run lint`

---

## 15. RESPONSIVE RULES

| Breakpoint | Hero | Nav | Grids | Typography |
|---|---|---|---|---|
| 320px | Single col, `~3rem` h1 | Hamburger only | 1-col | Scale min |
| 375px | Single col, readable | Hamburger | 1-col | `3rem` display |
| 430px | Single col | Hamburger | 1-col | Comfortable |
| 768px | Single col | Hamburger | 2-col activates | Scaling |
| 1024px | 2-col activates | Desktop nav + CTA | Full layout | Full scale |
| 1280px | Full design | Full header | Full | Near max |
| 1600px+ | Capped at 1320px | Same | Same | At clamp max |

### Critical Mobile Rules
- Hero art panel (`.fluid-art`): must NOT show on mobile (hide with `display:none` at ≤767px)
- `.hero-composition` at mobile: `grid-template-columns: 1fr`
- `.hero-bottom` at mobile: single column, different order
- Footer at mobile: `grid-template-columns: 1fr`

---

## 16. PERFORMANCE RULES

- Max `backdrop-filter` elements: 2 simultaneously
- Disable `backdrop-filter` on mobile (add media query)
- `will-change: transform` only on `.animate-fluid-1`, `.animate-fluid-2`
- No WebGL, no Three.js
- All project art: pure CSS/SVG — maintain zero bitmap weight
- First-load JS target: stay under 120 kB (was 87.2 kB previously)
- Both fonts use `display: swap` — already configured

---

## 17. SEO / ACCESSIBILITY / SECURITY RULES

### Do Not Break
- `constructMetadata()` on all server pages
- Homepage metadata via root `layout.tsx` (page.tsx is client — no metadata export)
- `OrganizationJsonLd`, `WebSiteJsonLd` in `layout.tsx`
- Sitemap, robots, OG image at `/brand/og-image.png`

### Heading Hierarchy (per page)
- Exactly ONE `<h1>` per page
- `<h2>` for sections, `<h3>` for cards

### Contrast Rules
- `#111111` on `#FAFAFA`: ~15.5:1 ✅
- `#555555` on `#FAFAFA`: ~7.4:1 ✅
- `#155EEF` on white: ~5.3:1 ✅ (AA large text)

### Security (do not modify)
- `next.config.mjs`: X-Frame-Options, X-Content-Type-Options, HSTS, CSP
- Rate limiter: `src/lib/rate-limiter.ts`
- Cookie consent: renders in `analytics.tsx` ONLY (not layout.tsx)

---

## 18. EXACT NEXT STEPS (Priority Order)

### Priority 1 — Hero Padding Fix (15 min)
**File**: `src/app/globals.css`
```css
/* Change from: */
.studio-hero { padding-block: clamp(5rem, 12vw, 10rem); }
/* Change to: */
.studio-hero { padding-block: clamp(2.5rem, 6vw, 5rem); }

/* And thicken orbit rings: */
.orbit-one { border-width: 2px; border-color: rgba(21, 94, 239, 0.3); }
.orbit-two { border-color: rgba(6, 182, 212, 0.35); }
```

### Priority 2 — Studio Intro Serif Fix (5 min)
**File**: `src/app/page.tsx`
```tsx
/* Change: */
<span className="muted">Meticulous by design.</span>
/* To: */
<span className="serif">Meticulous by design.</span>
```

### Priority 3 — Service Row Arrow Hover (20 min)
**File**: `src/app/globals.css` — add to `.service-row` rules:
```css
.service-row:hover svg { transform: translateX(4px) translateY(-4px); color: var(--primary-blue); }
.service-row svg { transition: transform 200ms var(--ease-out-quint), color 200ms; }
```

### Priority 4 — Stagger Animations on Lists (30 min)
- Add Framer Motion stagger to `ServiceList` in `studio.tsx`
- Add Framer Motion stagger to `ProcessList` in `studio.tsx`
- Both need `"use client"` if not already

### Priority 5 — Contact Form Glass (15 min)
**File**: `src/components/contact/contact-form.tsx`
- Find outer container div, add `className="liquid-glass-subtle rounded-2xl overflow-hidden"`

### Priority 6 — Mobile QA Pass (45 min)
- Playwright: `page.setViewportSize({width: 375, height: 812})`
- Screenshot every page
- Fix hero collapse, nav, footer, form layout

### Priority 7 — Service Pages + Case Studies Inspection (30 min)
- Screenshot each `/services/[slug]` and `/work/[slug]`
- Add FadeUp animations, fix typography, improve layout

### Priority 8 — 404 Enhancement (15 min)
- Large "404" display number
- studio-button for home link
- page-intro layout

### Priority 9 — Production Build & Commit (15 min)
```bash
npm run typecheck
npm run lint
npm run build
git add -A
git commit -m "feat: premium redesign pass 2 — motion, typography, responsive polish"
git push
```

---

## 19. DO NOT REVERT LIST

1. **`globals.css` complete rewrite** — every class is intentional
2. **`page.tsx` as `"use client"`** — required for FadeUp/useInView
3. **Footer SVG social icons** — correct, replaced broken Lucide imports
4. **Footer `#080C18` background** — intentionally richer than slate-950
5. **Footer response pulse dot** — authentic, adds personality
6. **Header `.site-header.scrolled` glass pattern** — premium scroll effect
7. **`--ease-out-quint` CSS variable** — use this for all transitions
8. **Cookie consent in `analytics.tsx` ONLY** — never add to `layout.tsx`
9. **All 20 production fundamentals** (security, privacy, sitemap, OG, etc.)
10. **`orbit-rotate` CSS animation on fluid art** — do not simplify
11. **`--wrap-padding-x: clamp(1.25rem, 5vw, 4rem)`** — critical responsive padding
12. **`.serif` = `font-style:italic; color:var(--primary-blue)`** — the editorial accent
13. **`scroll-behavior: smooth` on html** — needed for anchor navigation
14. **`constructMetadata()` in root layout** — homepage metadata handled here
15. **`motionTokens` in `motion.ts`** — used by MobileNav

---

## 20. DEFINITION OF DONE

### Visual Quality ✅ Required
- [ ] Hero: editorial, confident, large typography, no excess whitespace
- [ ] Every homepage section has scroll-reveal animation
- [ ] Service rows have hover arrow animation
- [ ] Work page project cards feel premium, not generic
- [ ] Contact form has glass container treatment
- [ ] About page principles have border/hover
- [ ] Footer looks rich (dark, intentional, not just text on black)
- [ ] No page has large blank white areas

### Responsive ✅ Required
- [ ] 375px: hero single col, large readable typography, no overflow
- [ ] 375px: mobile nav opens/closes smoothly
- [ ] 375px: footer single col, readable
- [ ] 768px: 2-col layouts activate
- [ ] 1280px+: full design, max-width contained

### Technical ✅ Required
- [ ] `npm run typecheck` → exit 0
- [ ] `npm run lint` → exit 0
- [ ] `npm run build` → exit 0
- [ ] No console errors in browser
- [ ] No broken internal links
- [ ] Lighthouse Performance ≥ 85 desktop

### Not Done When
- Any page looks like a default template
- Mobile breaks at 375px
- TypeScript errors exist
- metadata missing on any public page
- Cookie consent duplicated or missing

---

## QUICK REFERENCE: KEY FILES

```
src/app/globals.css                  ← COMPLETE design system CSS (~600 lines) — source of truth
src/app/layout.tsx                   ← Root layout: metadata, Header, Footer, Analytics
src/app/page.tsx                     ← Homepage (client) with FadeUp animations
src/components/layout/header.tsx     ← Sticky glass header, scroll-aware
src/components/layout/footer.tsx     ← Dark footer, SVG social icons, pulse dot
src/components/layout/mobile-nav.tsx ← Slide-in mobile drawer
src/components/brand/logo.tsx        ← SVG circuit-bridge logo
src/components/studio.tsx            ← Hero, Closing, ServiceList, ProcessList, ProjectArt
src/components/home/hero.tsx         ← Hero (orbital art, topline, disciplines)
src/components/ui/cookie-consent.tsx ← Consent banner
src/components/analytics/analytics.tsx ← Analytics + CookieConsent rendering
src/components/contact/contact-form.tsx ← Contact form
src/lib/metadata.ts                  ← constructMetadata()
src/lib/motion.ts                    ← motionTokens, Framer variants
src/content/services.ts              ← Service data
src/content/projects.ts              ← Project/case study data
src/content/navigation.ts            ← Nav items + primaryCta
src/config/site.ts                   ← siteConfig (name, email, phone, etc.)
tailwind.config.ts                   ← Design tokens mapped to CSS vars
next.config.mjs                      ← Security headers
```

---

*This file is the single source of truth for any model continuing this work.*
*Read it fully before making any changes. Start with Priority 1 above.*
