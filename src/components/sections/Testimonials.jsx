import { MessageSquareQuote } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { testimonials } from "../../data/testimonials";
import { useLanguage } from "../../i18n/LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow={t("home.testimonials.eyebrow")} title={t("home.testimonials.title")} align="center" />

        <div className="mt-12">
          {testimonials.length === 0 ? (
            <div className="mx-auto flex max-w-xl flex-col items-center gap-3 border border-dashed border-sand bg-beige/50 px-8 py-14 text-center">
              <MessageSquareQuote className="h-7 w-7 text-muted" strokeWidth={1.5} />
              <p className="font-body text-sm text-coffee">{t("home.testimonials.empty")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {testimonials.map((item) => (
                <blockquote key={item.id} className="border border-sand/70 bg-white p-6">
                  <p className="font-body text-sm italic text-coffee">"{item.quote}"</p>
                  <footer className="mt-4 font-body text-xs font-semibold uppercase tracking-wide text-coffee">
                    {item.name}
                    {item.role ? `, ${item.role}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
