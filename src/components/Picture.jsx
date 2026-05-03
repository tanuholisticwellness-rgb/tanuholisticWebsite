/**
 * <Picture> — drop-in replacement for <img> with automatic WebP support.
 *
 * Renders a <picture> element that serves WebP to modern browsers and falls back
 * to the original JPEG/PNG for older ones. All <img> attributes (alt, className,
 * width, height, loading, etc.) are forwarded to the inner <img>.
 *
 * Usage:
 *   <Picture src="/Logo/test-logo.png" alt="..." className="..." loading="lazy" />
 *
 * Convention: a sibling .webp file must exist at the same path
 * (e.g. /Logo/test-logo.png + /Logo/test-logo.webp).
 */
export default function Picture({ src, alt, className, ...rest }) {
  const webpSrc = src.replace(/\.(png|jpe?g|PNG|JPE?G)$/i, '.webp')

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} alt={alt} className={className} {...rest} />
    </picture>
  )
}
