import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import PlaceholderImage from "../ui/PlaceholderImage";
import { products } from "../../data/products";
import { useLanguage } from "../../i18n/LanguageContext";
import { images } from "../../data/images";

export default function FeaturedCoffee() {
  const { t, lang } = useLanguage();
  const spotlight = products[0];
  if (!spotlight) return null;

  return (
    <section className="py-20 lg:py-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <PlaceholderImage
            src={images.pourOverCloseup.src}
            alt={images.pourOverCloseup.alt[lang]}
            ratio="aspect-square"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex flex-col gap-5"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-coffee">
            {t("home.featuredCoffee.eyebrow")}
          </span>
          <h2 className="font-display text-4xl text-espresso">{spotlight.name}</h2>
          <p className="max-w-md font-body text-base text-coffee">{spotlight.shortDescription}</p>
          <dl className="grid grid-cols-2 gap-4 py-2">
            <div>
              <dt className="font-body text-xs uppercase tracking-wide text-coffee">
                {t("home.featuredCoffee.roastLabel")}
              </dt>
              <dd className="font-body text-sm text-espresso">{spotlight.roastLevel}</dd>
            </div>
            <div>
              <dt className="font-body text-xs uppercase tracking-wide text-coffee">
                {t("home.featuredCoffee.flavorLabel")}
              </dt>
              <dd className="font-body text-sm text-espresso">{spotlight.flavorNotes.join(", ")}</dd>
            </div>
          </dl>
          <div>
            <Button to={`/our-coffee/${spotlight.slug}`}>{t("home.featuredCoffee.cta")}</Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
