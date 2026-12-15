import { Link } from "react-router-dom";
import PlaceholderImage from "../ui/PlaceholderImage";
import Badge from "../ui/Badge";

export default function JournalCard({ article }) {
  return (
    <Link to={`/journal/${article.slug}`} className="group flex flex-col gap-4">
      <PlaceholderImage
        alt={article.coverImage.alt}
        src={article.coverImage.src}
        webpSrc={article.coverImage.webpSrc}
        avifSrc={article.coverImage.avifSrc}
        ratio="aspect-[16/10]"
      />
      <div className="flex items-center gap-3">
        <Badge as="span">{article.category}</Badge>
        <span className="font-body text-xs uppercase tracking-wide text-coffee">{article.publishDate}</span>
      </div>
      <h3 className="font-display text-lg text-espresso group-hover:text-coffee">{article.title}</h3>
      <p className="font-body text-sm text-coffee">{article.excerpt}</p>
    </Link>
  );
}
