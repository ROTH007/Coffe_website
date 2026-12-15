import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "./ProductCard";
import { useLanguage } from "../../i18n/LanguageContext";

export default function RelatedProducts({ products }) {
  const { t } = useLanguage();
  if (!products?.length) return null;

  return (
    <section className="bg-beige py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow={t("productDetails.relatedEyebrow")}
          title={t("productDetails.relatedTitle")}
        />
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
