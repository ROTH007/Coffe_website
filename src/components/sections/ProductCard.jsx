import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PlaceholderImage from "../ui/PlaceholderImage";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/our-coffee/${product.slug}`}
      className="group flex flex-col gap-4 rounded-sm border border-sand/70 bg-white p-4 transition-shadow duration-300 hover:shadow-lg"
    >
      <PlaceholderImage src={product.image.src} alt={product.image.alt} ratio="aspect-square" />
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-lg text-espresso">{product.name}</h3>
          <p className="font-body text-sm text-coffee">{product.category}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-espresso" />
      </div>
      <p className="font-body text-sm text-coffee">{product.price}</p>
    </Link>
  );
}
