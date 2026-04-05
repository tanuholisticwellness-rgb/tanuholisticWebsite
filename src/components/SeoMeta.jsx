import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * SeoMeta — Dynamic SEO tags component
 * Injects page-specific title, description, OG tags, canonical, and JSON-LD schema.
 * Place this inside each page's JSX.
 */
export default function SeoMeta({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  canonical,
  type = 'website',
  schema,
  breadcrumbs,
}) {
  const location = useLocation()

  useEffect(() => {
    const updateTag = (selector, content, property = null) => {
      const existing = document.querySelector(selector)
      if (existing) existing.textContent = content
    }

    // Title
    updateTag('title', title)

    // Meta tags
    document.title = title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', description)
    const metaKeywords = document.querySelector('meta[name="keywords"]')
    if (metaKeywords) metaKeywords.setAttribute('content', keywords || '')
    const metaAuthor = document.querySelector('meta[name="author"]')
    if (metaAuthor) metaAuthor.setAttribute('content', 'Tanu Holistic Wellness')

    // Canonical
    let canonicalTag = document.querySelector('link[rel="canonical"]')
    if (!canonicalTag) {
      canonicalTag = document.createElement('link')
      canonicalTag.rel = 'canonical'
      document.head.appendChild(canonicalTag)
    }
    canonicalTag.href = canonical || window.location.href

    // Open Graph
    const ogTitleTag = document.querySelector('meta[property="og:title"]')
    if (ogTitleTag) ogTitleTag.setAttribute('content', ogTitle || title)
    const ogDescTag = document.querySelector('meta[property="og:description"]')
    if (ogDescTag) ogDescTag.setAttribute('content', ogDescription || description)
    const ogImageTag = document.querySelector('meta[property="og:image"]')
    if (ogImageTag) ogImageTag.setAttribute('content', ogImage || '')
    const ogUrlTag = document.querySelector('meta[property="og:url"]')
    if (ogUrlTag) ogUrlTag.setAttribute('content', canonical || window.location.href)
    const ogTypeTag = document.querySelector('meta[property="og:type"]')
    if (ogTypeTag) ogTypeTag.setAttribute('content', type)

    // Twitter
    const twTitle = document.querySelector('meta[property="twitter:title"]')
    if (twTitle) twTitle.setAttribute('content', ogTitle || title)
    const twDesc = document.querySelector('meta[property="twitter:description"]')
    if (twDesc) twDesc.setAttribute('content', ogDescription || description)
    const twImage = document.querySelector('meta[property="twitter:image"]')
    if (twImage) twImage.setAttribute('content', ogImage || '')

    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, canonical, type])

  // Schema injection (handles single schema or array of schemas)
  useEffect(() => {
    if (!schema) return

    // Remove existing app schemas
    const existing = document.querySelectorAll('script[data-seo-schema]')
    existing.forEach((el) => el.remove())

    // Normalize to array
    const schemas = Array.isArray(schema) ? schema : [schema]

    schemas.forEach((schemaObj, index) => {
      if (!schemaObj) return
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-schema', `page-${index}`)
      script.textContent = JSON.stringify(schemaObj)
      document.head.appendChild(script)
    })

    return () => {
      const els = document.querySelectorAll('script[data-seo-schema]')
      els.forEach((el) => el.remove())
    }
  }, [schema])

  return null
}
