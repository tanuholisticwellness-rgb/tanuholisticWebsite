// ============================================
// SEO CONFIGURATION — Tanu Holistic Wellness
// Centralized SEO metadata for all pages
// ============================================

import { SITE_CONFIG } from './constants.js'

const BASE_URL = SITE_CONFIG.url
const SITE_NAME = SITE_CONFIG.name
const OG_IMAGE = `${BASE_URL}/Logo/meta-logo-test-removebg.png`
const DEFAULT_OG_IMAGE = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=630&fit=crop'

// ---- Schema Builders ----

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    '@id': `${BASE_URL}/#organization`,
    name: SITE_NAME,
    url: BASE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${BASE_URL}/Logo/test-logo.png`,
      width: 200,
      height: 200,
    },
    description: 'Expert yoga therapy for women dealing with PCOD, thyroid, fertility challenges, pregnancy, joint pain, and more. Drug-free, 100% natural methods. 5+ years of dedicated experience.',
    foundingDate: '2021',
    founder: {
      '@type': 'Person',
      name: 'Tanu',
      jobTitle: 'Yoga Therapist',
      description: 'Certified yoga therapist with 5+ years specializing in women\'s hormonal health — PCOD/PCOS reversal, thyroid balance, pregnancy yoga, and pain recovery.',
      url: `${BASE_URL}/about`,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-87963-77536',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
      areaServed: 'IN',
      email: SITE_CONFIG.email,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1-607, Gali no 1, Shiv Mandir Block D, Tigri Extension',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110062',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.instagram.com/tanuholisticwellness',
      'https://www.facebook.com/people/Tanuholisticwellness/61576516617594/',
      'https://www.youtube.com/@TanuholisticWellness',
    ],
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'City', name: 'Delhi' },
      { '@type': 'City', name: 'Gurugram' },
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Bangalore' },
      { '@type': 'City', name: 'Hyderabad' },
    ],
    medicalSpecialty: [
      { '@type': 'MedicalSpecialty', name: 'Women\'s Health' },
      { '@type': 'MedicalSpecialty', name: 'Pain Management' },
      { '@type': 'MedicalSpecialty', name: 'Preventive Medicine' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Yoga Therapy Programs',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_URL}/programs/pcod`,
            name: 'PCOD/PCOS Reversal Yoga Program',
            description: 'Natural hormone regulation through personalized yoga therapy — drug-free PCOD/PCOS management.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_URL}/programs/back-pain`,
            name: 'Back Pain, Cervical & Sciatica Yoga Therapy',
            description: 'Drug-free pain relief for cervical issues, sciatica, and chronic back pain through expert-guided yoga.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_URL}/programs/pregnancy`,
            name: 'Prenatal & Postnatal Pregnancy Yoga',
            description: 'Safe, expert-guided yoga for all trimesters of pregnancy and postpartum recovery.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_URL}/programs/arthritis`,
            name: 'Arthritis & Joint Pain Recovery Yoga',
            description: 'Gentle yoga therapy for arthritis, joint pain, and mobility improvement.',
          },
        },
      ],
    },
  }
}

export function buildFAQSchema(questions) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  }
}

export function buildArticleSchema({ title, description, slug, publishDate, author, image }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    image: image || DEFAULT_OG_IMAGE,
    author: {
      '@type': 'Person',
      name: author || 'Tanu',
      jobTitle: 'Certified Yoga Therapist',
      url: `${BASE_URL}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/Logo/test-logo.png`,
      },
    },
    datePublished: publishDate,
    dateModified: publishDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/blog/${slug}`,
    },
    about: {
      '@type': 'MedicalCondition',
      name: 'Hormonal Health',
    },
    keywords: title,
  }
}

export function buildServiceSchema({ name, description, slug, priceRange }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: name,
    description: description,
    url: `${BASE_URL}/programs/${slug}`,
    provider: {
      '@type': 'Person',
      name: 'Tanu',
      url: `${BASE_URL}/about`,
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${name} Pricing Plans`,
      itemListElement: [
        {
          '@type': 'Offer',
          priceCurrency: 'INR',
          description: 'Basic plan — 3 days/week live yoga sessions + expert guidance',
        },
        {
          '@type': 'Offer',
          priceCurrency: 'INR',
          description: 'Pro plan — 5 days/week + yoga kriya + diet plan + weekly tracking',
        },
        {
          '@type': 'Offer',
          priceCurrency: 'INR',
          description: 'Premium plan — Complete transformation with personalized diet + cleansing + advanced guidance',
        },
      ],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '5000',
      bestRating: '5',
    },
  }
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  }
}

// ---- Per-Page SEO Config ----

export const SEO_PAGES = {
  home: {
    title: `${SITE_NAME} | PCOD, Thyroid & Women's Health Yoga | Drug-Free Healing India`,
    description: 'Expert yoga therapy for women dealing with PCOD, thyroid, fertility challenges, pregnancy, joint pain & more. Drug-free, 100% natural methods. 5+ years experience. 5000+ students transformed. Book free 15-min consultation.',
    keywords: 'PCOD yoga, PCOS treatment India, thyroid yoga, pregnancy yoga, arthritis yoga, joint pain relief, women health yoga, holistic wellness India',
    ogTitle: `${SITE_NAME} | Heal PCOD, Thyroid & Fertility Naturally`,
    ogDescription: 'Expert yoga therapy for women. Drug-free, 100% natural methods. PCOD, thyroid, fertility, joint pain, pregnancy. 5000+ students transformed.',
    ogImage: DEFAULT_OG_IMAGE,
    canonical: BASE_URL,
    type: 'website',
    schema: null,
  },

  pcod: {
    title: `PCOD/PCOS Reversal Yoga Program | Natural Hormone Balance | ${SITE_NAME}`,
    description: 'Clinically designed yoga for PCOD/PCOS reversal. Regulate periods, balance hormones, reduce weight naturally — no medication needed. Join 5000+ women who healed. Expert yoga therapist. Free consultation.',
    keywords: 'PCOD yoga program, PCOS reversal yoga, yoga for irregular periods, PCOD treatment India, hormonal imbalance yoga, PCOS natural cure, yoga for PCOS weight loss',
    ogTitle: 'PCOD/PCOS Reversal Program | Drug-Free Hormone Healing',
    ogDescription: 'Natural, drug-free PCOD/PCOS reversal through expert yoga therapy. Regulate periods, balance hormones, feel like yourself again.',
    ogImage: '/productImage/p1.jpeg',
    canonical: `${BASE_URL}/programs/pcod`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Programs', path: '/programs' },
      { name: 'PCOD/PCOS Reversal', path: '/programs/pcod' },
    ],
  },

  backpain: {
    title: `Back Pain, Cervical & Sciatica Yoga Therapy | Drug-Free Relief | ${SITE_NAME}`,
    description: 'Gentle, expert-guided yoga for cervical pain, sciatica & chronic back pain. 5+ years specializing in pain recovery. Live sessions + personalized plan. Drug-free relief. Start free consultation.',
    keywords: 'yoga for back pain, cervical pain yoga, sciatica yoga therapy, back pain relief India, yoga for slipped disc, natural pain relief yoga',
    ogTitle: 'Back Pain & Sciatica Yoga Therapy | Drug-Free Relief',
    ogDescription: 'Gentle yoga therapy for cervical pain, sciatica & chronic back pain. Expert guidance, no medication needed. Join today.',
    ogImage: '/productImage/p2.jpeg',
    canonical: `${BASE_URL}/programs/back-pain`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Programs', path: '/programs' },
      { name: 'Back Pain & Sciatica', path: '/programs/back-pain' },
    ],
  },

  pregnancy: {
    title: `Prenatal & Postnatal Pregnancy Yoga | Safe Pregnancy Classes | ${SITE_NAME}`,
    description: 'Gentle prenatal yoga for all trimesters — easier labor, less pain, faster recovery. Expert instructor with 5+ years in pregnancy yoga. Safe asanas for every stage. Postnatal recovery included. Join today.',
    keywords: 'prenatal yoga India, postnatal yoga, pregnancy yoga classes, safe yoga during pregnancy, yoga for normal delivery, postpartum recovery yoga, pregnancy back pain yoga',
    ogTitle: 'Prenatal & Postnatal Pregnancy Yoga | Expert, Safe & Gentle',
    ogDescription: 'Safe, expert prenatal yoga for all trimesters. Easier labor, less pain, faster postpartum recovery. Join our trusted program.',
    ogImage: '/productImage/p3.jpeg',
    canonical: `${BASE_URL}/programs/pregnancy`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Programs', path: '/programs' },
      { name: 'Pregnancy Yoga', path: '/programs/pregnancy' },
    ],
  },

  arthritis: {
    title: `Arthritis & Joint Pain Recovery Yoga | Natural Pain Relief | ${SITE_NAME}`,
    description: 'Drug-free yoga therapy for arthritis, joint pain & mobility issues. Gentle movements proven to reduce stiffness and pain. Expert guidance for all stages. Free 15-min consultation.',
    keywords: 'yoga for arthritis, joint pain yoga therapy, arthritis relief India, natural joint pain treatment, yoga for knee pain, gentle yoga for seniors',
    ogTitle: 'Arthritis & Joint Pain Recovery Yoga | Natural, Drug-Free Relief',
    ogDescription: 'Gentle yoga therapy for arthritis and joint pain. No medication, no side effects. Expert guidance for lasting relief.',
    ogImage: '/productImage/p4.jpeg',
    canonical: `${BASE_URL}/programs/arthritis`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Programs', path: '/programs' },
      { name: 'Arthritis & Joint Pain', path: '/programs/arthritis' },
    ],
  },

  about: {
    title: `About Tanu | Yoga Therapist for Women's Hormonal Health | ${SITE_NAME}`,
    description: 'Meet Tanu — certified yoga therapist with 5+ years helping women heal PCOD, thyroid, pregnancy & pain naturally. 5000+ students transformed. USA Alliance certified. Drug-free healing specialist. Book a free call.',
    keywords: 'yoga therapist India, women health yoga instructor, PCOD expert yoga, pregnancy yoga teacher, holistic wellness coach',
    ogTitle: 'About Tanu | Your Trusted Yoga Therapist',
    ogDescription: 'Certified yoga therapist with 5+ years helping women heal naturally. Meet the expert behind Tanu Holistic Wellness.',
    ogImage: '/WhatsApp Image 2026-03-30 at 19.07.44.jpeg',
    canonical: `${BASE_URL}/about`,
    type: 'profile',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },

  testimonials: {
    title: `Student Success Stories & Testimonials | ${SITE_NAME}`,
    description: 'Read real transformation stories from 5000+ women who healed PCOD, thyroid, pregnancy issues, and pain naturally through our yoga programs. Authentic reviews with photos.',
    keywords: 'yoga therapy testimonials, PCOD success stories, pregnancy yoga reviews, women wellness results, yoga healing stories India',
    ogTitle: 'Student Success Stories | Real Results from Real Women',
    ogDescription: '5000+ women transformed. Read authentic testimonials from students who healed PCOD, pain, and pregnancy challenges with our yoga therapy.',
    canonical: `${BASE_URL}/testimonials`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Testimonials', path: '/testimonials' },
    ],
  },

  faq: {
    title: `Yoga Therapy FAQs | PCOD, Pregnancy, Pain & More | ${SITE_NAME}`,
    description: 'Answers to your top questions about yoga for PCOD, pregnancy yoga safety, back pain relief, and more. Learn what to expect, how long results take, and how our programs work.',
    keywords: 'yoga therapy FAQ, PCOD yoga questions, pregnancy yoga safety, back pain yoga FAQ, arthritis yoga questions, yoga healing questions',
    ogTitle: 'Frequently Asked Questions | Yoga Therapy Answers',
    ogDescription: 'Everything you need to know about our yoga therapy programs. PCOD, pregnancy, pain relief and more — answered by our expert.',
    canonical: `${BASE_URL}/faq`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
  },

  blog: {
    title: `Yoga & Wellness Blog | Expert Guides for Women's Health | ${SITE_NAME}`,
    description: 'Expert guides on yoga for PCOD, thyroid balance, pregnancy wellness, and pain relief. Evidence-based articles written by certified yoga therapist Tanu. Start reading free.',
    keywords: 'yoga for women health, PCOD blog, thyroid yoga tips, pregnancy wellness, holistic health blog, natural healing yoga',
    ogTitle: `${SITE_NAME} Blog | Expert Yoga & Wellness Guides`,
    ogDescription: 'Expert yoga guides for PCOD, thyroid, pregnancy, and pain relief. Written by certified yoga therapist Tanu.',
    canonical: `${BASE_URL}/blog`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
  },

  pricing: {
    title: `Yoga Therapy Pricing Plans | Affordable Holistic Healing | ${SITE_NAME}`,
    description: 'Choose from Basic, Pro & Premium yoga plans for PCOD, pain relief, pregnancy & more. All plans include expert guidance & personalized diet. Drug-free healing starting at affordable prices. Enroll now.',
    keywords: 'yoga therapy pricing, PCOD program cost India, pregnancy yoga price, holistic wellness plans, yoga for women cost',
    ogTitle: 'Yoga Therapy Pricing Plans | Choose Your Healing Path',
    ogDescription: 'Affordable yoga therapy plans for PCOD, pain relief, pregnancy & more. Basic, Pro & Premium options. Expert guidance included.',
    canonical: `${BASE_URL}/pricing`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ],
  },

  contact: {
    title: `Contact Us | Book Free Consultation | ${SITE_NAME}`,
    description: 'Book a free 15-minute WhatsApp consultation with Tanu. Get your personalized yoga program recommendation for PCOD, thyroid, pregnancy, or pain. Available 24/7.',
    keywords: 'contact yoga therapist, book yoga consultation, free yoga call India, yoga program inquiry',
    ogTitle: 'Contact Us | Book Your Free Consultation',
    ogDescription: 'Book a free 15-minute consultation on WhatsApp. Get your personalized yoga program recommendation today.',
    canonical: `${BASE_URL}/contact`,
    type: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
}

// Blog posts SEO config
export const BLOG_POSTS = [
  {
    slug: 'yoga-poses-for-pcod-that-actually-work',
    title: '10 Yoga Poses for PCOD That Actually Regulate Your Period',
    description: 'Evidence-based yoga poses that help regulate menstrual cycles, balance hormones, and reduce PCOS symptoms. Step-by-step guide with photos.',
    excerpt: 'Discover the 10 most effective yoga poses for PCOD that have helped thousands of women regulate their periods and balance hormones naturally.',
    category: 'PCOD/PCOS',
    categorySlug: 'pcod',
    readTime: '8 min read',
    publishDate: '2026-03-15',
    author: 'Tanu',
    image: '/productImage/p1.jpeg',
    keywords: 'yoga poses for PCOD, yoga for irregular periods, PCOS yoga, yoga for hormonal imbalance',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Yoga Poses for PCOD', path: '/blog/yoga-poses-for-pcod-that-actually-work' },
    ],
    tableOfContents: [
      'Why Yoga Works for PCOD',
      'The 10 Most Effective Poses',
      'How to Practice Safely',
      'Expected Timeline for Results',
      'Sample 20-Minute Routine',
    ],
  },
  {
    slug: 'prenatal-yoga-first-trimester-guide',
    title: 'Is Prenatal Yoga Safe in First Trimester? Expert Guide for Expecting Mothers',
    description: 'Everything you need to know about prenatal yoga in the first trimester. Safety tips, best poses, what to avoid, and how it helps with nausea, fatigue, and early pregnancy wellness.',
    excerpt: 'Expert guide to safe prenatal yoga in the first trimester. Which poses help, what to avoid, and how it supports a healthy early pregnancy.',
    category: 'Pregnancy',
    categorySlug: 'pregnancy',
    readTime: '6 min read',
    publishDate: '2026-03-10',
    author: 'Tanu',
    image: '/productImage/p3.jpeg',
    keywords: 'prenatal yoga first trimester, safe yoga pregnancy, yoga for morning sickness, pregnancy yoga guide',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Prenatal Yoga First Trimester', path: '/blog/prenatal-yoga-first-trimester-guide' },
    ],
    tableOfContents: [
      'Is Prenatal Yoga Safe in First Trimester?',
      'Benefits of Yoga in Early Pregnancy',
      'Poses to Practice (And What to Avoid)',
      'Breathing Techniques for First Trimester',
      'Tips for Managing Morning Sickness',
    ],
  },
  {
    slug: 'yoga-for-sciatica-nerve-pain-relief',
    title: 'Yoga for Sciatica: What Works, What Doesn\'t, and Why',
    description: 'A science-backed guide to yoga for sciatica nerve pain. Which poses provide real relief, which to avoid, and the exact routine that works based on 5+ years of clinical experience.',
    excerpt: 'What really works for sciatica pain relief through yoga. An expert breakdown of poses, techniques, and a 15-minute daily routine.',
    category: 'Pain Relief',
    categorySlug: 'pain',
    readTime: '7 min read',
    publishDate: '2026-03-05',
    author: 'Tanu',
    image: '/productImage/p2.jpeg',
    keywords: 'yoga for sciatica, sciatica nerve pain relief, yoga for back pain, natural sciatica treatment',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'Yoga for Sciatica', path: '/blog/yoga-for-sciatica-nerve-pain-relief' },
    ],
    tableOfContents: [
      'Understanding Sciatica and Yoga',
      'Poses That Provide Real Relief',
      'Poses to Strictly Avoid',
      'The 15-Minute Daily Sciatica Routine',
      'When to Seek Medical Help',
    ],
  },
  {
    slug: 'pcod-diet-plan-that-changed-everything',
    title: 'The PCOD Diet Plan That Changed Everything (Backed by Science)',
    description: 'A practical, evidence-based PCOD diet plan that complements yoga therapy. Foods that balance hormones, what to avoid, and a sample weekly meal plan for PCOD reversal.',
    excerpt: 'The PCOD diet plan that actually works alongside yoga therapy. Science-backed nutrition for hormone balance and PCOD reversal.',
    category: 'PCOD/PCOS',
    categorySlug: 'pcod',
    readTime: '10 min read',
    publishDate: '2026-02-28',
    author: 'Tanu',
    image: '/productImage/p1.jpeg',
    keywords: 'PCOD diet plan, PCOS diet, foods for hormonal balance, PCOD nutrition, PCOS reversal diet',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'PCOD Diet Plan', path: '/blog/pcod-diet-plan-that-changed-everything' },
    ],
    tableOfContents: [
      'Why Diet Matters for PCOD',
      'Foods That Balance Hormones',
      'Foods to Avoid Completely',
      'Sample Weekly Meal Plan',
      'Diet + Yoga: The Winning Combination',
    ],
  },
  {
    slug: 'diagnosed-with-pcod-at-19-how-i-healed-naturally',
    title: 'I Was Diagnosed With PCOD at 19 — Here\'s How I Healed Naturally',
    description: 'A personal story of PCOD diagnosis at 19 and the natural healing journey through yoga, diet, and holistic practices. Honest, raw, and full of practical tips.',
    excerpt: 'A personal story of healing PCOD naturally at 19 through yoga and holistic practices. Honest insights and practical advice for young women.',
    category: 'PCOD/PCOS',
    categorySlug: 'pcod',
    readTime: '9 min read',
    publishDate: '2026-02-20',
    author: 'Tanu',
    image: '/productImage/p1.jpeg',
    keywords: 'PCOD diagnosis, PCOD healing story, young women PCOD, natural PCOD cure, hormonal healing journey',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: 'My PCOD Healing Story', path: '/blog/diagnosed-with-pcod-at-19-how-i-healed-naturally' },
    ],
    tableOfContents: [
      'The Day I Was Diagnosed',
      'Why Medication Wasn\'t the Answer',
      'My First Yoga Class for PCOD',
      'The Diet Changes That Made a Difference',
      'What I Wish I Knew at 19',
    ],
  },
]

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export function getBlogPostsByCategory(categorySlug) {
  return BLOG_POSTS.filter((post) => post.categorySlug === categorySlug)
}
