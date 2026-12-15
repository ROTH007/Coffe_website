import Container from "../ui/Container";
import NewsletterForm from "../forms/NewsletterForm";
import { useLanguage } from "../../i18n/LanguageContext";

export default function Newsletter() {
  const { t } = useLanguage();

  return (
    <section className="bg-espresso py-16">
      <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-2xl text-white">{t("home.newsletter.title")}</h2>
          <p className="font-body text-sm text-beige/80">{t("home.newsletter.description")}</p>
        </div>
        <NewsletterForm />
      </Container>
    </section>
  );
}
