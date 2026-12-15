// Ready for real photography: once an image replaces a PlaceholderImage, swap it
// for this component instead of a bare <img>. Pass avifSrc/webpSrc as imported
// sibling files (Vite content-hashes each import independently, so these must be
// given explicitly rather than guessed from the `src` URL).
export default function OptimizedImage({ src, avifSrc, webpSrc, alt, width, height, className = "", priority = false }) {
  return (
    <picture>
      {avifSrc && <source srcSet={avifSrc} type="image/avif" />}
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
