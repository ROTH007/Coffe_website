import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import PlaceholderImage from "../ui/PlaceholderImage";
import { useLanguage } from "../../i18n/LanguageContext";
import { images } from "../../data/images";

export default function BrandStory() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20 lg:py-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 flex flex-col gap-5 lg:order-1"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-coffee">
            {t("home.brandStory.eyebrow")}
          </span>
          <h2 className="font-display text-4xl text-espresso">{t("home.brandStory.title")}</h2>
          <p className="max-w-md font-body text-base text-coffee">{t("home.brandStory.text")}</p>
          <div>
            <Button to="/our-story" variant="secondary">
              {t("home.brandStory.cta")}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <PlaceholderImage
            src={images.roastedBeansDarkMoody.src}
            alt={images.roastedBeansDarkMoody.alt[lang]}
            ratio="aspect-[4/5]"
          />
        </motion.div>
      </Container>
    </section>
  );
}
