import { ImageIcon } from "lucide-react";
import OptimizedImage from "./OptimizedImage";

export default function PlaceholderImage({
  alt,
  ratio = "aspect-[4/3]",
  className = "",
  src,
  avifSrc,
  webpSrc,
  priority = false,
}) {
  if (src) {
    return (
      <OptimizedImage
        src={src}
        avifSrc={avifSrc}
        webpSrc={webpSrc}
        alt={alt}
        priority={priority}
        className={`${ratio} w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex ${ratio} w-full flex-col items-center justify-center gap-2 border border-sand bg-beige/60 p-6 text-center ${className}`}
    >
      <ImageIcon className="h-7 w-7 text-muted" strokeWidth={1.5} />
      <span className="font-body text-xs leading-snug text-coffee">{alt}</span>
    </div>
  );
}
