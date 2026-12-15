import Badge from "../ui/Badge";
import { productCategories } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ProductFilters({ selected, onSelect }) {
  const { t } = useLanguage();

  return (
    <div role="group" aria-label="Filter coffee by category" className="flex flex-wrap gap-3">
      {productCategories.map((category) => (
        <Badge
          key={category}
          as="button"
          type="button"
          active={category === selected}
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
        >
          {category === "All" ? t("common.all") : category}
        </Badge>
      ))}
    </div>
  );
}
