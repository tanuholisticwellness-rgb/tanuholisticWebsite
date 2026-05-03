# Tanu Holistic Wellness — Complete SEO Strategy
> Last updated: April 2026 | Target: Women seeking drug-free hormonal/pain healing

---

## Table of Contents
1. [Keyword Research](#1-keyword-research)
2. [Site Architecture](#2-site-architecture)
3. [On-Page SEO](#3-on-page-seo)
4. [Technical SEO](#4-technical-seo)
5. [Content Strategy](#5-content-strategy--30-blog-ideas)
6. [Schema Markup](#6-schema-markup)
7. [Conversion SEO](#7-conversion-seo)
8. [Competitor Analysis](#8-competitor-analysis)
9. [Backlink Strategy](#9-backlink-strategy)

---

## 1. KEYWORD RESEARCH

### 1.1 Primary Keywords (High Intent — Transactional/Comparison)

| Keyword | Intent | Difficulty | Monthly Volume Est. |
|---|---|---|---|
| PCOD yoga program | Transactional | Medium | 1K–3K |
| PCOS treatment without medicine | Transactional | Low-Medium | 500–1K |
| prenatal yoga classes near me | Transactional | High | 5K–10K |
| thyroid yoga therapy | Informational/Transactional | Medium | 800–2K |
| back pain yoga online classes | Transactional | High | 3K–8K |
| yoga for hormonal imbalance | Informational | Medium | 1K–2K |
| holistic wellness for women | Brand-adjacent | Low | 300–700 |
| yoga therapist for PCOD | Transactional | Low | 200–500 |
| arthritis yoga recovery | Transactional | Medium | 500–1.5K |
| natural PCOD cure yoga | Transactional | Low | 200–500 |

### 1.2 Long-Tail Keywords (Pain-Point Driven)

**PCOD/PCOS Cluster:**
- "how to cure PCOD permanently with yoga"
- "PCOS yoga to get periods back"
- "yoga asanas for PCOS weight loss"
- "best yoga for hormonal imbalance and irregular periods"
- "PCOD yoga online course India"
- "natural treatment for PCOS in women over 25"
- "can yoga reduce PCOS cysts"
- "yoga for PCOS belly fat reduction"
- "pranayama for PCOS hormones"
- "yoga for PCOS facial hair reduction"

**Thyroid Cluster:**
- "yoga for thyroid imbalance hypothyroidism"
- "yoga to improve thyroid function naturally"
- "best pranayama for thyroid health"
- "can yoga cure thyroid without medication"
- "thyroid yoga online consultation India"

**Pregnancy/Postpartum Cluster:**
- "safe yoga for first trimester pregnancy"
- "prenatal yoga for normal delivery"
- "postpartum yoga recovery after c-section"
- "yoga for pregnancy back pain relief"
- "postnatal yoga to lose belly fat"
- "best yoga for getting pregnant with PCOS"
- "yoga for fertility and ovulation"

**Pain Cluster:**
- "yoga for sciatica nerve pain relief"
- "cervical pain yoga treatment"
- "gentle yoga for arthritis in knees"
- "yoga for slipped disc recovery"
- "home yoga for chronic back pain"

**Emotional/Wellness Cluster:**
- "yoga for stress and anxiety hormonal balance"
- "meditation for women hormonal changes"
- "yoga for emotional healing women"
- "holistic healing for women's health issues"

### 1.3 Low Competition / Quick-Win Keywords

| Keyword | Intent | Competition | Notes |
|---|---|---|---|
| yoga for irregular periods naturally | Informational | Low | Huge search volume, low competition |
| PCOD diet and yoga plan | Informational | Very Low | Product-led keyword |
| yoga therapy for women's health problems | Informational | Low | Establishes authority |
| drug-free PCOD treatment India | Informational/Transactional | Very Low | High commercial intent |
| thyroid healing yoga online course | Transactional | Low | Clear product match |
| holistic yoga for anxiety and hormones | Informational | Low | Emotional + health |
| yoga for pregnancy nausea and fatigue | Informational | Very Low | Specific trimester pain points |
| prenatal yoga for normal delivery India | Transactional | Low | High-intent India market |

### 1.4 Search Intent Classification

| Intent | % of Strategy | Keywords |
|---|---|---|
| **Informational** | 40% | Blog posts, guides, FAQs |
| **Transactional** | 30% | Program pages, pricing |
| **Comparison** | 15% | vs. medicine, vs. gym, vs. other programs |
| **Emotional/Support** | 15% | Community, testimonials, healing journeys |

---

## 2. SITE ARCHITECTURE

### 2.1 Recommended URL Structure

Your current SPA with hash-based routing (`#home`, `#programs`) is **actively hurting SEO**. Switch to React Router with real paths. Here's the recommended structure:

```
/
├── / (Homepage)
├── /programs
│   ├── /programs/pcod-pcos-reversal
│   ├── /programs/back-pain-cervical-sciatica
│   ├── /programs/pregnancy-yoga
│   └── /programs/arthritis-joint-pain
├── /pricing
├── /about
├── /testimonials
├── /blog/                          ← NEW — Critical for SEO
│   ├── /blog/yoga-for-pcod-complete-guide
│   ├── /blog/prenatal-yoga-first-trimester-guide
│   └── ... (30 posts below)
├── /faq
├── /contact
└── /privacy-policy
```

**Why this matters:**
- Each program page gets its own keyword-rich URL
- `/blog/` creates a massive keyword surface area
- Clean hierarchy tells Google what matters most

### 2.2 Internal Linking Strategy

**Hub Pages (link FROM these):**
- Homepage → Programs, About, Pricing, Blog
- Program pages → 3-5 related blog posts each
- Blog posts → 2-3 product program links + related testimonials
- About page → Certifications page, testimonials, blog
- FAQ page → Program pages (natural anchor text)

**Example internal link flow for a blog post:**
```
Blog: "10 Yoga Poses for PCOD That Actually Work"
  → Link to: /programs/pcod-pcos-reversal (anchor: "our PCOD program")
  → Link to: /testimonials (anchor: "see student results")
  → Link to: /blog/pranayama-for-hormonal-balance (anchor: "complementary breathing practice")
```

**Rule:** Every blog post must link to at least 1 program page and 1 testimonial.

### 2.3 Page Hierarchy

```
1. Homepage (highest authority — all links point here)
   2. Programs (4 pages — hub for each niche)
      3. Blog posts (30+ pages — deep content)
   2. Pricing
   2. About
   2. Testimonials
   2. FAQ
```

---

## 3. ON-PAGE SEO

### 3.1 Meta Titles & Descriptions

**Homepage:**
```
Title: Tanu Holistic Wellness | Yoga for PCOD, Thyroid & Women's Health | Drug-Free Healing
Meta: Expert yoga therapy for women's hormonal health. PCOD/PCOS reversal, thyroid balance, pregnancy yoga & pain relief. 5+ years experience. Book a free 15-min call.
```

**PCOD Program Page:**
```
Title: PCOD/PCOS Reversal Yoga Program | Natural Hormone Balance | Tanu Holistic Wellness
Meta: Clinically designed yoga for PCOD/PCOS. Regulate periods, balance hormones, reduce weight naturally — no medication needed. Join 5000+ women who healed. Free consultation.
```

**Back Pain Program Page:**
```
Title: Back Pain & Sciatica Yoga Therapy | Drug-Free Relief | Tanu Holistic Wellness
Meta: Gentle, expert-guided yoga for cervical pain, sciatica & back pain. 5+ years specializing in pain recovery. Live sessions + personalized plan. Start free consultation today.
```

**Pregnancy Yoga Page:**
```
Title: Prenatal & Postnatal Yoga | Safe Pregnancy Yoga Classes | Tanu Holistic Wellness
Meta: Gentle prenatal yoga for all trimesters — easier labor, less pain, faster recovery. Expert instructor with 5+ years in pregnancy yoga. Postnatal recovery included. Join today.
```

**Arthritis Program Page:**
```
Title: Arthritis & Joint Pain Yoga Recovery | Natural Pain Relief | Tanu Holistic Wellness
Meta: Drug-free yoga therapy for arthritis, joint pain & mobility. Gentle movements proven to reduce stiffness and pain. Expert guidance for all stages. Free 15-min consultation.
```

**Pricing Page:**
```
Title: Yoga Therapy Pricing Plans | Affordable Holistic Healing | Tanu Holistic Wellness
Meta: Choose from Basic, Pro & Premium yoga plans for PCOD, pain relief, pregnancy & more. All plans include expert guidance & personalized diet plans. Starting at [price]. Enroll now.
```

**About Page:**
```
Title: About Tanu | Yoga Therapist for Women's Hormonal Health | Tanu Holistic Wellness
Meta: Meet Tanu — certified yoga therapist with 5+ years helping women heal PCOD, thyroid & pain naturally. 5000+ students transformed. USA Alliance certified. Book a free call.
```

**FAQ Page:**
```
Title: Yoga Therapy FAQs | PCOD, Pregnancy, Pain & More | Tanu Holistic Wellness
Meta: Answers to your top questions about yoga for PCOD, pregnancy yoga safety, back pain relief & more. Learn what to expect, how long results take & how our programs work.
```

### 3.2 Heading Structure Per Page

#### Homepage H1/H2/H3:
```
H1: Your PCOD is Not Your Fault. It's Healable.
     Gentle, science-backed yoga programs designed specifically for women's hormonal health.

H2: Programs Designed for Your Healing Journey
  H3: PCOD/PCOS Reversal
  H3: Back Pain, Cervical & Sciatica Relief
  H3: Prenatal & Postnatal Pregnancy Yoga
  H3: Arthritis & Joint Pain Recovery

H2: How It Works
  H3: Choose Your Path
  H3: Free 15-Min Consultation
  H3: Your Personalized Plan
  H3: Transform & Thrive

H2: What Women Are Saying
  H3: Real Stories. Real Results.

H2: Pricing Plans
  H3: Basic — Your Yog Journey Starts Here
  H3: Pro — Shape Your Results with Yog
  H3: Premium — Complete Lifestyle Transformation

H2: Frequently Asked Questions

H2: Start Your Healing Journey Today
```

#### Program Page (PCOD example):
```
H1: PCOD/PCOS Reversal Yoga Program
     Regulate periods. Balance hormones. Heal naturally.

H2: Why PCOD Happens & How Yoga Helps
  H3: The Hormonal Imbalance Behind PCOD
  H3: Why Medication Alone Doesn't Work
  H3: The Science-Backed Yoga Approach

H2: What You'll Experience in Our Program
  H3: Gentle Asanas for Hormone Regulation
  H3: Pranayama for Stress & Cortisol Reduction
  H3: Targeted Poses for PCOD Belly & Weight
  H3: Meditation for Emotional Balance

H2: What Results Can You Expect
  H3: Month 1: More Energy, Less Anxiety
  H3: Month 2-3: Periods Start Regulating
  H3: Month 3-6: Lasting Hormone Balance

H2: Student Transformation Stories
H2: Pricing
H2: Start Your PCOD Healing Journey
```

### 3.3 Content Outline for Program Pages

Each program page should contain:

1. **Problem acknowledgment** — "You're not broken. Your body needs support."
2. **How the condition works** — 2-3 paragraphs explaining the biology (accessible language)
3. **Why your approach is different** — drug-free, personalized, expert-guided
4. **What the program includes** — session frequency, diet, support
5. **Expected timeline/results** — honest, no false promises
6. **2-3 testimonial excerpts** with photos
7. **Pricing table** (inline or linked)
8. **CTA** — free call or enroll
9. **FAQ section** (3-5 questions specific to that condition)

---

## 4. TECHNICAL SEO

### 4.1 Rendering Strategy (Critical — You're Currently SPA)

**Current Issue:** React SPA with hash routing = Google sees a blank page.
**Fix Options:**

| Option | Effort | SEO Impact | Recommended |
|---|---|---|---|
| Add `react-router` with history mode + SSR via server | High | Maximum | **Long-term goal** |
| Add `nextjs` migration | Medium-High | Maximum | **Recommended** |
| Add Prerender.io or similar service | Low | Good | **Quick fix** |
| Static export + Netlify/Vercel hosting | Medium | Good | **Recommended** |

**Recommended:** Migrate to Next.js (App Router). Benefits:
- SSG for blog posts = blazing fast + SEO-friendly
- SSR for dynamic pages
- Built-in image optimization
- Easy API routes for forms
- Vercel deploys already configured

### 4.2 Core Web Vitals Targets

| Metric | Target | Current Issues to Fix |
|---|---|---|
| LCP (Largest Contentful Paint) | < 2.5s | Hero image is heavy; preload it |
| FID (First Input Delay) | < 100ms | Lazy load below-fold images |
| CLS (Cumulative Layout Shift) | < 0.1 | Set explicit `width`/`height` on all images |
| INP (Interaction to Next Paint) | < 200ms | Minimize JS blocking |

**Image Optimization (High Priority):**
- Convert all images to WebP/AVIF format
- Hero images: `loading="eager"`, rest: `loading="lazy"`
- Add `fetchpriority="high"` to hero image
- Compress images: target < 100KB for thumbnails, < 300KB for hero
- Use `srcset` for responsive images
- Add descriptive `alt` text on ALL images (currently missing on most)

### 4.3 Sitemap (`sitemap.xml`)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tanuholisticwellness.com/</loc>
    <lastmod>2026-04-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://tanuholisticwellness.com/programs/pcod-pcos-reversal</loc>
    <lastmod>2026-04-04</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Add all program pages, blog posts, static pages -->
  <url>
    <loc>https://tanuholisticwellness.com/blog/</loc>
    <lastmod>2026-04-04</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

### 4.4 Robots.txt

```txt
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /checkout/
Disallow: /*.json$

Sitemap: https://tanuholisticwellness.com/sitemap.xml
```

### 4.5 Canonical Tags

Add to every page's `<head>`:
```html
<link rel="canonical" href="https://tanuholisticwellness.com/current-page-path" />
```

### 4.6 Mobile Optimization

Your site already uses responsive Tailwind classes — **good**. Remaining issues:
- **Font legibility:** Body text should be minimum 16px (not 14px as in some mobile text)
- **Touch targets:** CTA buttons on mobile should be minimum 44px tall
- **Tap-friendly spacing:** Nav links should have 44px+ vertical padding on mobile
- **Viewport:** Ensure `<meta name="viewport" content="width=device-width, initial-scale=1">` is set

### 4.7 Speed Optimizations

- **Critical CSS:** Inline above-the-fold styles
- **Font loading:** Use `font-display: swap` and preload primary fonts
- **Bundle splitting:** Split vendor JS from app JS
- **Preconnect:** Add `<link rel="preconnect">` to Google Fonts, WhatsApp API
- **Gzip/Brotli compression:** Ensure Vercel has this enabled (it does by default)
- **Service worker:** Consider for returning visitors (cache testimonials, images)

---

## 5. CONTENT STRATEGY — 30 BLOG POST IDEAS

### PCOD/PCOS Cluster (10 posts)

| # | Blog Post Title | Emotional Trigger | User Intent |
|---|---|---|---|
| 1 | "I Was Diagnosed With PCOD at 19 — Here's How I Healed Naturally" | Shame → Hope | Emotional/informational |
| 2 | "10 Yoga Poses for PCOD That Actually Regulate Your Period" | Frustration → Action | Informational |
| 3 | "PCOD vs PCOS: What's the Difference & How Yoga Helps Both" | Confusion → Clarity | Informational |
| 4 | "How I Got My Periods Back After 8 Months of PCOD" | Desperation → Hope | Emotional/storytelling |
| 5 | "The PCOD Diet Plan That Changed Everything (Backed by Science)" | Confusion → Action | Informational/transactional |
| 6 | "Can pranayama cure PCOS? What research says" | Skepticism → Trust | Informational |
| 7 | "Yoga for PCOS Belly Fat: 6 Poses That Actually Work" | Frustration → Action | Informational |
| 8 | "PCOS and Infertility: Your Options Beyond IVF" | Fear → Hope | Emotional/high intent |
| 9 | "Signs Your PCOD is Improving (What to Look For Month by Month)" | Anxiety → Relief | Informational |
| 10 | "Morning Yoga Routine for Women With PCOD (20 Minutes)" | Overwhelm → Action | Transactional |

### Pregnancy/Postpartum Cluster (7 posts)

| # | Blog Post Title | Emotional Trigger | User Intent |
|---|---|---|---|
| 11 | "Is Prenatal Yoga Safe in First Trimester? A Expert Guide" | Fear → Trust | Informational |
| 12 | "Best Yoga Poses for Back Pain During Pregnancy (Trimester-Specific)" | Discomfort → Relief | Informational |
| 13 | "How Prenatal Yoga Helped Me Have an Easier Labor" | Fear → Empowerment | Emotional |
| 14 | "Postnatal Yoga: Recovering Your Body After C-Section" | Vulnerability → Hope | Informational/emotional |
| 15 | "Can Yoga Improve Egg Quality for Women Trying to Conceive?" | Hopelessness → Hope | Informational |
| 16 | "Yoga for Pregnancy Nausea: Gentle Relief That Actually Works" | Discomfort → Relief | Informational |
| 17 | "Prenatal Yoga vs Regular Yoga: Why You Need a Specialist" | Confusion → Trust | Comparison/trust-building |

### Thyroid Cluster (4 posts)

| # | Blog Post Title | Emotional Trigger | User Intent |
|---|---|---|---|
| 18 | "Hypothyroidism and Weight Gain: How Yoga Can Help" | Frustration → Action | Informational |
| 19 | "The Best Pranayama for Thyroid Health (According to Research)" | Skepticism → Trust | Informational |
| 20 | "Can You Stop Thyroid Medication With Yoga? A Honest Answer" | Hope/Fear → Clarity | Emotional/high intent |
| 21 | "Yoga Nidra for Thyroid: A Powerful Stress-Relief Practice" | Overwhelm → Action | Informational |

### Pain & Mobility Cluster (4 posts)

| # | Blog Post Title | Emotional Trigger | User Intent |
|---|---|---|---|
| 22 | "Yoga for Sciatica: What Works, What Doesn't, and Why" | Pain → Relief | Informational |
| 23 | "Gentle Yoga for Arthritis: 8 Pain-Free Poses to Start Today" | Fear → Action | Informational |
| 24 | "Cervical Pain Relief Yoga: A 15-Minute Daily Routine" | Urgency → Action | Transactional |
| 25 | "Why Your Back Pain Isn't Going Away (And What Actually Helps)" | Frustration → Hope | Emotional |

### Holistic Wellness Cluster (5 posts)

| # | Blog Post Title | Emotional Trigger | User Intent |
|---|---|---|---|
| 26 | "How Stress Worsens Your Hormonal Imbalance (And What to Do)" | Awareness → Agency | Informational |
| 27 | "The Connection Between Gut Health and Women's Hormones" | Confusion → Understanding | Informational |
| 28 | "Yoga for Women Over 30: Why Your Body Needs Different Practice" | Aging anxiety | Emotional |
| 29 | "Meditation for Hormonal Balance: A Beginner's Guide" | Overwhelm → Simplicity | Informational |
| 30 | "Why Drug-Free Healing is the Future of Women's Health" | Skepticism → Trust | Trust-building/authority |

### Content Pillar Strategy

Organize content around 4 pillars:
1. **Hormonal Healing** (PCOD, Thyroid, Fertility) — 14 posts
2. **Pain & Mobility** (Back, Sciatica, Arthritis, Cervical) — 8 posts
3. **Pregnancy & Motherhood** (Prenatal, Postnatal, Fertility) — 5 posts
4. **Mind-Body Wellness** (Stress, Meditation, General wellness) — 3 posts

**Publishing cadence:** 2 posts per week for first 3 months, then 1 per week maintain.

---

## 6. SCHEMA MARKUP (JSON-LD)

### 6.1 Organization Schema (Add to Homepage `<head>`)

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "name": "Tanu Holistic Wellness",
  "url": "https://tanuholisticwellness.com",
  "logo": "https://tanuholisticwellness.com/Logo/test-logo.png",
  "description": "Expert yoga therapy for women's hormonal health — PCOD, thyroid, pregnancy, and pain recovery through drug-free, natural methods.",
  "foundingDate": "2021",
  "founder": {
    "@type": "Person",
    "name": "Tanu",
    "jobTitle": "Yoga Therapist",
    "description": "Certified yoga therapist with 5+ years specializing in women's hormonal health, PCOD/PCOS, pregnancy yoga, and pain recovery."
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-87963-77536",
    "contactType": "customer service",
    "availableLanguage": ["English", "Hindi"],
    "areaServed": "IN"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1-607, Gali no 1, Shiv Mandir Block D, Tigri Extension",
    "addressLocality": "New Delhi",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.instagram.com/tanuholisticwellness",
    "https://www.facebook.com/people/Tanuholisticwellness/61576516617594/",
    "https://www.youtube.com/@TanuholisticWellness"
  ],
  "medicalSpecialty": [
    "https://schema.org/WomensHealth",
    "https://schema.org/PainManagement",
    "https://schema.org/PreventiveMedicine"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Yoga Therapy Programs",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "PCOD/PCOS Reversal Yoga Program",
          "description": "Natural hormone regulation through yoga therapy"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Back Pain & Sciatica Yoga Therapy",
          "description": "Drug-free pain relief for cervical and sciatic conditions"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Prenatal & Postnatal Pregnancy Yoga",
          "description": "Safe, expert-guided yoga for pregnancy and postpartum recovery"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Arthritis & Joint Pain Recovery Yoga",
          "description": "Gentle yoga therapy for arthritis and joint mobility"
        }
      }
    ]
  }
}
```

### 6.2 FAQ Schema (Add to FAQ page)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "I have PCOD - will yoga really help me?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! Yoga has been shown to significantly improve PCOD symptoms. Specific poses help regulate hormones, reduce insulin resistance, manage stress (which worsens PCOD), and can help regulate your menstrual cycle. Many of our students have seen their periods return and symptoms improve within 3-6 months of consistent practice."
      }
    },
    {
      "@type": "Question",
      "name": "Can yoga help with back pain and sciatica?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Our specialized back pain program targets cervical issues and sciatica through gentle yoga therapy. We focus on strengthening core muscles, improving posture, and releasing tension in specific areas. Most students experience significant pain relief within 2-4 months of consistent practice."
      }
    },
    {
      "@type": "Question",
      "name": "Is prenatal yoga safe during pregnancy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! Our prenatal yoga program is designed for all trimesters with safe, gentle poses. We focus on breathing techniques, pelvic floor strength, and preparing your body for labor. Postpartum recovery exercises help heal your body after delivery. Always consult your doctor before starting any exercise program during pregnancy."
      }
    },
    {
      "@type": "Question",
      "name": "How long before I see results?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most students start feeling better within 2-4 weeks — more energy, better sleep, less anxiety. Physical changes like pain relief typically take 2-4 months. For PCOD and hormonal issues, it may take 3-6 months for lasting changes."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a money-back guarantee?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! We offer a 7-day money-back guarantee. If you're not satisfied within the first week, you get a full refund. We're confident in our program because we've seen thousands of women transform their health."
      }
    }
  ]
}
```

### 6.3 Article/Blog Post Schema (Add to each blog post)

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "[Blog Post Title]",
  "description": "[Meta description for this post]",
  "image": "https://tanuholisticwellness.com/[featured-image].jpg",
  "author": {
    "@type": "Person",
    "name": "Tanu",
    "jobTitle": "Certified Yoga Therapist",
    "url": "https://tanuholisticwellness.com/about"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Tanu Holistic Wellness",
    "logo": {
      "@type": "ImageObject",
      "url": "https://tanuholisticwellness.com/Logo/test-logo.png"
    }
  },
  "datePublished": "[publish-date]",
  "dateModified": "[last-modified]",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://tanuholisticwellness.com/blog/[slug]"
  }
}
```

### 6.4 Service Schema (Add to Program pages)

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "PCOD/PCOS Reversal Yoga Program",
  "description": "Expert-guided yoga therapy program to naturally regulate periods and balance hormones for women with PCOD/PCOS.",
  "provider": {
    "@type": "Person",
    "name": "Tanu"
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "PCOD Program Pricing",
    "itemListElement": [
      {
        "@type": "Offer",
        "price": "[price]",
        "priceCurrency": "INR",
        "description": "Basic plan — 3 days/week live yoga sessions"
      },
      {
        "@type": "Offer",
        "price": "[price]",
        "priceCurrency": "INR",
        "description": "Pro plan — 5 days/week + diet + kriya"
      },
      {
        "@type": "Offer",
        "price": "[price]",
        "priceCurrency": "INR",
        "description": "Premium plan — Complete transformation package"
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "5000"
  }
}
```

### 6.5 Testimonial/Review Schema (Add to Testimonials page)

```json
{
  "@context": "https://schema.org",
  "@type": "Review",
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": "5",
    "bestRating": "5"
  },
  "author": {
    "@type": "Person",
    "name": "[Student Name]"
  },
  "reviewBody": "[Testimonial text]",
  "itemReviewed": {
    "@type": "Service",
    "name": "PCOD/PCOS Reversal Yoga Program"
  }
}
```

---

## 7. CONVERSION SEO

### 7.1 Funnel Structure

```
AWARENESS (Top of Funnel)
├── Blog posts (30) → Emotional connection + problem recognition
├── YouTube videos → Free value → Trust building
├── Instagram reels → Quick wins → Link to blog → Link to free call
└── Pinterest → Recipe pins → Link to programs

TRUST (Middle of Funnel)
├── Testimonials page → Social proof
├── About page → E-E-A-T signals
├── FAQ page → Objection handling
├── Program pages → Detailed value proposition
└── Blog posts → Deep content → Internal links

CONVERSION (Bottom of Funnel)
├── Pricing page → Clear value comparison
├── Free 15-min WhatsApp call CTA
├── Contact form → Low-commitment entry
└── WhatsApp direct chat → High-touch close
```

### 7.2 CTA Placement Strategy

**Every page needs a CTA. Placement rules:**

| Location | CTA Type | Copy | Reason |
|---|---|---|---|
| **Hero section** | Primary | "Book Free 15-Min Call" | Maximum visibility |
| **After first scroll** | Secondary | "Explore Programs" | Navigation aid |
| **After testimonials** | Primary | "Start Your Journey" | Peak trust moment |
| **Program pages** | Primary | "Enroll in [Program Name]" | High intent page |
| **Blog posts** (end) | Primary | "Want a Personalized Plan? Book a Free Call" | Post-value conversion |
| **FAQ page** | Primary | "Still Have Questions? Let's Talk" | Objection resolution |
| **Pricing page** | Primary | "Choose Your Plan" | Decision point |
| **Mobile sticky** | Primary | "Book Free Call" | Always accessible |
| **Footer** | Secondary | "Contact Us" + social links | Utility |

**CTA copy variations to A/B test:**
- "Book Free 15-Min Call" (current)
- "Get Your Free Health Consultation"
- "Start Your Healing Journey — Free Call"
- "Talk to Tanu Before You Decide"

### 7.3 Landing Page Optimization

For the **Free 15-Min Call** landing page:

1. **Hero:** "Not Sure Which Program Is Right for You? Let's Figure It Out Together — Free."
2. **Pain checklist:** Let them self-identify (repurpose PROBLEM_CHECKLIST from constants)
3. **What happens on the call:** 3-4 bullet points (no sales pressure, just guidance)
4. **Social proof:** 2-3 short testimonials with photos
5. **About Tanu:** 2-3 sentences + photo + certifications
6. **CTA:** "Book Your Free Call on WhatsApp"
7. **FAQ:** 3-4 common objections ("Is this actually free?", "Will you pressure me to buy?")

### 7.4 WhatsApp Integration (Already in Place — Optimize)

Current WhatsApp flow is solid. Improvements:
- Track UTM parameters on all WhatsApp clicks → know which page converts
- Add a **"Booked a call"** event in analytics when WhatsApp opens
- Create **message templates** in WhatsApp Business for faster response

---

## 8. COMPETITOR ANALYSIS

### 8.1 Top Competitors to Analyze

| Competitor | Type | URL (search) |
|---|---|---|
| Yoga with Adriene | YouTube | youtube.com/c/yogawithadrien |
| Glo | Online yoga platform | glo.com |
| Cult.fit | Fitness + yoga | cult.fit |
| Art of Living (PCOD/thyroid) | Spiritual + yoga | artofliving.org |
| Isha Foundation | Spiritual yoga | ishafoundation.org |
| Cypert (local yoga therapists) | Local competition | google.com |
| YouTube yoga for PCOD channels | Free competition | youtube.com |

### 8.2 Competitive Gaps to Exploit

**Gap 1 — India-specific, women-focused, condition-specific**
Most competitors are generic (Adriene) or male-focused (Sri Sri Ravi Shankar). No one owns "yoga for PCOD for Indian women" with a personal brand.

→ **Your advantage:** Personal brand (Tanu) + hyper-specific niches + Indian market focus + WhatsApp accessibility

**Gap 2 — Honest, no-false-promises content**
Most wellness sites overpromise ("cure your PCOS in 30 days!"). You can stand out with honest timelines.

**Gap 3 — Student testimonials with real photos/names**
Many competitors use stock images for testimonials. Real student photos with names build massive trust.

**Gap 4 — Program-specific pricing transparency**
Many yoga sites hide pricing. Having clear tiers (Basic/Pro/Premium) is a competitive advantage.

### 8.3 Ways to Outperform

1. **First-mover on "PCOD yoga India"** — create the definitive guide before larger competitors do
2. **YouTube content strategy** — post 2 videos/week answering top Google questions
3. **Pinterest SEO** — pin every blog post image; yoga/health Pinterest has massive reach
4. **Google Business Profile** — claim and optimize (currently unverified, appears to be missing)
5. **Local SEO** — Delhi-specific keywords ("yoga therapy Delhi", "PCOD treatment Delhi")
6. **Reddit presence** — r/PCOS, r/TwoXChromosomes, r/India — helpful answers, link to blog

---

## 9. BACKLINK STRATEGY

### 9.1 High-Quality Backlink Opportunities

**Tier 1 — Health & Wellness Directories (High Authority):**
- Healthgrades (if you list as wellness practitioner)
- Practo (India's #1 doctor/health practitioner directory)
- Lybrate (India health Q&A + directory)
- Justdial / Sulekha (local India directories)

**Tier 2 — Women's Health & Wellness Blogs:**
- Write guest posts for:
  - Women's health blogs accepting contributors
  - PCOS awareness blogs (many are run by patients)
  - Pregnancy/parenting blogs
  - Natural wellness / Ayurveda blogs
  - Indian women-focused publications

**Tier 3 — Local & Community:**
- Local news websites (Delhi/NCR)
- Women's chamber of commerce listings
- Health startup directories
- Startup India listing

**Tier 4 — Social Proof & Citations (Easy Wins):**
- Google Business Profile (claim + optimize with photos, posts, services)
- Apple Maps / Bing Places
- Wikipedia page (if notable coverage exists)
- Crunchbase / Startup listing

### 9.2 Outreach Strategy

**Month 1-2: Quick Wins (30 backlinks)**
1. Claim all business directories (15 directories)
2. Social profiles with website links (Instagram, Facebook, YouTube, Pinterest, LinkedIn)
3. Submit to wellness app directories

**Month 3-4: Content-Led Link Building (20 backlinks)**
1. "Best yoga for PCOD in India" listicle contributions
2. Guest post on 3-4 women health blogs
3. Contributor on Quora (link to blog answers), Reddit
4. Pinterest → drives referral traffic + some backlinks

**Month 5-6: Authority Building (10 backlinks)**
1. Interview/written for local news
2. Podcast appearances (search "yoga podcasts India" on Google)
3. Resource page links — create a free guide, pitch as a resource
4. Reach out to PCOD/TTC support communities to be listed as a resource

### 9.3 E-E-A-T Signal Building

**Experience:**
- Add "5+ years of experience helping women heal" prominently
- Show student count (5000+) as social proof
- Include before/after stories
- Add video testimonials (not just text)

**Expertise:**
- Publish the 30 blog posts (demonstrates subject knowledge)
- Add author bios with certifications on every blog post
- Get quoted in articles / news
- Consider publishing a free e-book or guide

**Authority:**
- Guest posts on established health sites
- Podcast appearances
- Awards or features (even local press counts)
- Certifications prominently displayed

**Trust:**
- Add genuine testimonials (real names + photos)
- Money-back guarantee displayed prominently
- Clear contact information on every page
- Privacy policy and terms page
- No spammy pop-ups or dark patterns

---

## IMPLEMENTATION PRIORITY

### Phase 1 — Quick Wins (Week 1-2)
- [ ] Add `alt` text to all images (accessibility + SEO)
- [ ] Add meta descriptions to all pages
- [ ] Add Open Graph tags (`og:title`, `og:description`, `og:image`)
- [ ] Create `sitemap.xml` and submit to Google Search Console
- [ ] Set up Google Business Profile (if not done)
- [ ] Add FAQ schema to FAQ page
- [ ] Add Organization schema to homepage

### Phase 2 — High Impact (Week 3-6)
- [ ] Migrate from hash routing to history routing (react-router)
- [ ] Create dedicated program pages with proper H1/H2 structure
- [ ] Add Schema markup (Organization, FAQ, Service, Article)
- [ ] Optimize image formats and sizes
- [ ] Add canonical tags
- [ ] Write first 10 blog posts
- [ ] Set up Google Search Console + Analytics

### Phase 3 — Growth (Month 2-3)
- [ ] Write remaining 20 blog posts
- [ ] Build first backlinks (directories + guest posts)
- [ ] Create YouTube content answering blog post topics
- [ ] Set up Pinterest account and pin all content
- [ ] A/B test CTA copy and placement
- [ ] Add testimonial schema with real reviews
- [ ] Consider Next.js migration for full SSR/SSG

### Phase 4 — Authority (Month 4-6)
- [ ] Publish e-book / free guide for lead generation
- [ ] Pursue press/media coverage
- [ ] Expand to Hindi content (massive untapped market)
- [ ] Build podcast appearances
- [ ] Launch email newsletter for blog subscribers

---

## QUICK REFERENCE: Your Brand SEO Advantages

| Your Asset | SEO Value |
|---|---|
| Personal brand (Tanu) | Trust + differentiation from generic sites |
| 5000+ students | Massive testimonial pool + social proof |
| 5+ years experience | E-E-A-T expertise signal |
| USA Alliance Certified | Trust + authority marker |
| WhatsApp accessibility | Low-friction conversion in India market |
| 4 hyper-specific niches | Low competition, high intent keywords |
| Drug-free positioning | Clear differentiation from medical industry |
| Geographic focus (Delhi/India) | Local SEO opportunity |
| Multiple programs/pricing tiers | Multiple entry points for different search intents |

---

*This strategy document is designed for immediate implementation. Prioritize Phase 1 items first — they require no code changes to your routing architecture and can be done in 1-2 weeks. Each phase compounds the next.*
