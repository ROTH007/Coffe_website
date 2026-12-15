import SEO from "../components/SEO";
import PageHero from "../components/sections/PageHero";
import Container from "../components/ui/Container";
import Badge from "../components/ui/Badge";
import JournalCard from "../components/sections/JournalCard";
import { journal, journalCategories } from "../data/journal";
import { useLanguage } from "../i18n/LanguageContext";
import { pageSeo } from "../data/seo";

export default function CoffeeJournal() {
  const { t, lang } = useLanguage();
  const seo = pageSeo.journal[lang];

  return (
    <>
      <SEO title={seo.title} description={seo.description} path={pageSeo.journal.path} />
      <PageHero
        eyebrow={t("journal.hero.eyebrow")}
        title={t("journal.hero.title")}
        description={t("journal.hero.description")}
        imageAlt={t("journal.hero.imageAlt")}
      />
      <section className="py-20 lg:py-28">
        <Container>
          <div className="flex flex-wrap gap-3">
            {journalCategories.map((category) => (
              <Badge key={category} active={category === "All"}>
                {category === "All" ? t("common.all") : category}
              </Badge>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {journal.map((article) => (
              <JournalCard key={article.id} article={article} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
