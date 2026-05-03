# Tanu Holistic Wellness — Task List

Tracks all known fixes & improvements for the website.
Status legend: `[ ]` = pending · `[~]` = in progress · `[x]` = done

---

## Priority 1 — Critical (SEO + Performance + Stability)

### 1. Fix sitemap.xml (only 2 URLs currently)

**File:** [public/sitemap.xml](public/sitemap.xml)

**Problem:** Sitemap only has `/` and `/#pricing` (the `#pricing` entry is also wrong — search engines ignore hash fragments).

**Fix:**
- [ ] Remove the `/#pricing` URL (hash fragments are not indexable)
- [ ] Add all real routes from [src/config/routes.js](src/config/routes.js) and [src/App.jsx](src/App.jsx):
  - [ ] `/` (home)
  - [ ] `/programs`
  - [ ] `/programs/pcod`
  - [ ] `/programs/thyroid`
  - [ ] `/programs/fertility`
  - [ ] `/programs/pregnancy`
  - [ ] `/programs/pain-relief`
  - [ ] `/payment` (decide: should this be indexed? probably `noindex`)
- [ ] Set proper `<priority>`, `<changefreq>`, and `<lastmod>` per URL
- [ ] Verify the canonical domain matches `tanuholisticwellness.com` (no trailing slash inconsistency)
- [ ] Submit updated sitemap to Google Search Console after deploy

**Note:** The current `/programs/*` routes in [src/App.jsx:72-79](src/App.jsx#L72-L79) are placeholder `<div>` elements. Adding them to the sitemap before they have real content would hurt SEO. **Decide first:** build the program pages, OR keep sitemap to `/` until pages exist.

---

### 2. Add alt text to all images

**Problem:** Most `<img>` tags across the site lack descriptive `alt` attributes — bad for accessibility (screen readers) and SEO (Google Images).

**Files to audit:**
- [ ] [src/components/Hero.jsx](src/components/Hero.jsx) — hero carousel images
- [ ] [src/components/Programs.jsx](src/components/Programs.jsx) — program card images
- [ ] [src/components/Testimonials.jsx](src/components/Testimonials.jsx) — student photos
- [ ] [src/components/HowItWorks.jsx](src/components/HowItWorks.jsx) — step illustrations
- [ ] [src/components/About.jsx](src/components/About.jsx) — Tanu's photo
- [ ] [src/components/Header.jsx](src/components/Header.jsx) — logo
- [ ] [src/components/Footer.jsx](src/components/Footer.jsx) — logo
- [ ] [src/components/PaymentModal.jsx](src/components/PaymentModal.jsx) — UPI QR codes
- [ ] [src/components/Inclusions.jsx](src/components/Inclusions.jsx) — any inline images

**Rules for good alt text:**
- Describe what the image shows AND its purpose
- Include relevant keywords naturally (e.g. "Tanu teaching PCOD yoga pose")
- Decorative images (blobs, dividers) → `alt=""` (empty, NOT missing)
- Logos → `alt="Tanu Holistic Wellness logo"`

---

### 3. Image optimization (massive 179MB public folder)

**Current state:**
- `/public/videos/` — **162 MB** (6 MP4 files) ← biggest problem
- `/public/PositionForHero/` — 13 MB (8 hero images, unoptimized)
- `/public/Logo/` — 3 MB
- `/public/testemonials-images/` — 808 KB
- `/public/productImage/` — 292 KB

**Tasks:**
- [ ] **Videos (162 MB):** Either (a) move to YouTube/Vimeo and embed, or (b) compress with ffmpeg (`-crf 28 -preset slow`) — likely 70-80% size reduction. Currently these load from origin = slow on mobile.
- [ ] **Hero images (13 MB):** Compress + convert to WebP. Each image likely 1-2 MB → should be <200 KB each.
- [ ] **All other images:** Convert JPEG/PNG → WebP with a JPEG fallback (use `<picture>` element)
- [ ] Add `loading="lazy"` to all `<img>` tags **except** the first hero image (which should be eager + preloaded for LCP)
- [ ] Add `width` and `height` attributes to all `<img>` tags to prevent CLS (Cumulative Layout Shift)
- [ ] Add `<link rel="preload" as="image" fetchpriority="high">` for the first hero image in [index.html](index.html)
- [ ] Consider native lazy loading for videos: `<video preload="none">`

**Suggested tool:** `sharp` CLI or online tool like Squoosh.app for one-time conversion. Or set up a Vite plugin like `vite-imagetools` for build-time optimization.

---

### 4. Add React Error Boundary

**Problem:** No `ErrorBoundary` component exists. If any component throws, the entire app shows a white screen.

**Tasks:**
- [ ] Create `src/components/ErrorBoundary.jsx` (class component — error boundaries don't work as hooks)
- [ ] Wrap `<Routes>` in [src/App.jsx](src/App.jsx) with `<ErrorBoundary>`
- [ ] Show a friendly fallback UI: "Something went wrong. Please refresh." + WhatsApp CTA + "Reload" button
- [ ] Log errors to console (later: send to Sentry/LogRocket)

---

### 5. Add Analytics (Google Analytics 4)

**Problem:** No tracking — you have no data on traffic, conversions, drop-off, or which programs get clicks.

**Tasks:**
- [ ] Create GA4 property at https://analytics.google.com (if not done)
- [ ] Add the GA4 snippet to [index.html](index.html) `<head>` (before `</head>`)
- [ ] Track key conversion events from JS:
  - [ ] `whatsapp_click` (with message type: consultation/pcod/etc.)
  - [ ] `program_view` (when a program card is opened)
  - [ ] `registration_started` (modal opened)
  - [ ] `registration_submitted` (form sent to SheetMonkey)
  - [ ] `payment_initiated` (PaymentModal opened)
  - [ ] `payment_method_selected` (which UPI app)
- [ ] Add Google Search Console verification meta tag
- [ ] (Optional) Add Meta Pixel for Facebook/Instagram ad retargeting

**Decision needed:** GA4 only, or also Meta Pixel? See "Questions" section below.

---

## Priority 2 — Important (Quality + UX)

### 6. Tests (currently zero)

**Problem:** No unit, integration, or E2E tests. Risk of regressions.

**Tasks:**
- [ ] Set up Vitest (works natively with Vite) + React Testing Library
- [ ] Write unit tests for critical pure functions:
  - [ ] [src/utils/sheetMonkey.js](src/utils/sheetMonkey.js) — form data formatting
  - [ ] [src/utils/notifications.js](src/utils/notifications.js) — WhatsApp message templates
  - [ ] [src/config/constants.js](src/config/constants.js) → `openWhatsApp()` URL generation
- [ ] Write component tests:
  - [ ] `RegistrationModal` — validation logic (name, email, phone)
  - [ ] `PaymentModal` — plan selection + amount display
  - [ ] `PaymentContext` — state transitions
- [ ] (Optional) Add Playwright for E2E: full enrollment funnel happy path

**Decision needed:** How much test coverage? See "Questions" section.

---

## Notes

- Tasks above are scoped only to the four weaknesses you confirmed (sitemap, alt text, image optimization, tests/error boundaries/analytics).
- All other items from my earlier analysis (blog routes, real backend, payment gateway, mobile app, etc.) are treated as **future requirements**, not weaknesses, per your direction.
- After completing P1, re-run Lighthouse to measure LCP/CLS/INP improvements.

---

## Questions for you before I start

I need 4 quick decisions to do this well:

1. **Sitemap — placeholder routes:** The `/programs/pcod` etc. routes currently render `<div>PCOD Program page</div>` (placeholders). Should I:
   - (a) Add them to the sitemap as-is, OR
   - (b) Build real program pages first, THEN add to sitemap, OR
   - (c) Leave sitemap with just `/` until program pages exist?

2. **Videos (162 MB):** They're huge and slow. Should I:
   - (a) Move them to YouTube and embed (free, fast, but external dependency), OR
   - (b) Compress with ffmpeg locally and keep self-hosted, OR
   - (c) Leave them alone for now?

3. **Analytics:** GA4 only, or GA4 + Meta Pixel? Do you already have a GA4 Measurement ID I should use, or should I add a placeholder?

4. **Tests:** How deep should I go?
   - (a) Just the critical utils (small, fast), OR
   - (b) Utils + component tests for modals (medium effort), OR
   - (c) Full E2E coverage with Playwright (larger setup)?

Tell me your answers and I'll start checking off tasks.
