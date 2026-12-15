import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import JournalCard from "./JournalCard";
import { journal } from "../../data/journal";
import { useLanguage } from "../../i18n/LanguageContext";

export default function JournalPreview() {
  const { t } = useLanguage();
  const latest = journal.slice(0, 3);

  return (
    <section className="bg-beige py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow={t("home.journalPreview.eyebrow")} title={t("home.journalPreview.title")} />
          <Button to="/journal" variant="ghost">
            {t("home.journalPreview.readAll")}
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {latest.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
            >
              <JournalCard article={article} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
