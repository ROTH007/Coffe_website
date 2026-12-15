import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import PlaceholderImage from "../ui/PlaceholderImage";
import { useLanguage } from "../../i18n/LanguageContext";
import { images } from "../../data/images";

export default function Hero() {
  const { t, lang } = useLanguage();
  const [line1, line2] = t("home.hero.title");

  return (
    <section className="relative overflow-hidden bg-beige">
      <Container className="grid grid-cols-1 items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-coffee">
            {t("home.hero.eyebrow")}
          </span>
          <h1 className="font-display text-5xl leading-[1.1] text-espresso sm:text-6xl">
            {line1}
            <br />
            {line2}
          </h1>
          <p className="max-w-md font-body text-base text-coffee">{t("home.hero.description")}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button to="/our-coffee">{t("home.hero.ctaShop")}</Button>
            <Button to="/our-cafe" variant="secondary">
              {t("home.hero.ctaVisit")}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <PlaceholderImage
            src={images.homeHero.src}
            alt={images.homeHero.alt[lang]}
            ratio="aspect-[4/5] lg:aspect-[4/5]"
            priority
          />
        </motion.div>
      </Container>
    </section>
  );
}
