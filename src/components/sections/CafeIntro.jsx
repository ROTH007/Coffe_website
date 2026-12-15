import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import PlaceholderImage from "../ui/PlaceholderImage";
import { cafe } from "../../data/cafe";
import { useLanguage } from "../../i18n/LanguageContext";
import { images } from "../../data/images";

const highlightImages = [images.homeCafeIntro, images.espressoMachinePour, images.coffeeBagSealing];

export default function CafeIntro() {
  const { t, lang } = useLanguage();

  return (
    <section className="bg-beige py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow={t("home.cafeIntro.eyebrow")} title={t("home.cafeIntro.title")} align="center" />

        <p className="mx-auto mt-6 max-w-2xl text-center font-body text-base text-coffee">{cafe.intro}</p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {cafe.highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
              className="flex flex-col gap-4"
            >
              <PlaceholderImage
                src={highlightImages[i].src}
                alt={highlightImages[i].alt[lang]}
                ratio="aspect-[4/3]"
              />
              <h3 className="font-display text-lg text-espresso">{item.title}</h3>
              <p className="font-body text-sm text-coffee">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button to="/our-cafe" variant="secondary">
            {t("home.cafeIntro.cta")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
