import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-body text-xs text-coffee">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <ChevronRight className="h-3 w-3" strokeWidth={1.5} />}
          {item.to ? (
            <Link to={item.to} className="hover:text-espresso">
              {item.label}
            </Link>
          ) : (
            <span className="text-espresso">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
