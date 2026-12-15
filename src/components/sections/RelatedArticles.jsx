import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import JournalCard from "./JournalCard";
import { useLanguage } from "../../i18n/LanguageContext";

export default function RelatedArticles({ articles }) {
  const { t } = useLanguage();
  if (!articles?.length) return null;

  return (
    <section className="bg-beige py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow={t("journal.relatedEyebrow")} title={t("journal.relatedTitle")} />
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <JournalCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
}
