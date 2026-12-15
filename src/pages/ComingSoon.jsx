import SEO from "../components/SEO";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { useLanguage } from "../i18n/LanguageContext";

export default function ComingSoon() {
  const { t } = useLanguage();

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-24 text-center">
      <SEO title="Page not found | KAMPOT BREW" description="This page could not be found." noindex />
      <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
        {t("common.comingSoonTag")}
      </span>
      <h1 className="font-display text-3xl text-espresso">404</h1>
      <p className="max-w-md font-body text-sm text-coffee">{t("common.comingSoonBody")}</p>
      <Button to="/" variant="secondary">
        {t("common.backToHome")}
      </Button>
    </Container>
  );
}
