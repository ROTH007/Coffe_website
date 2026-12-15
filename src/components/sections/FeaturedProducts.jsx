import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "./ProductCard";
import { products } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";

export default function FeaturedProducts() {
  const { t } = useLanguage();
  const featured = products.filter((p) => p.featured);

  return (
    <section className="bg-beige py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={t("home.featuredProducts.eyebrow")} title={t("home.featuredProducts.title")} />
          <Button to="/our-coffee" variant="ghost">
            {t("home.featuredProducts.viewAll")}
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
