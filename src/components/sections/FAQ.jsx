import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../i18n/LanguageContext";
import { faq } from "../../data/faq";

export default function FAQ() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20 lg:py-28" aria-labelledby="faq-heading">
      <Container>
        <div id="faq-heading">
          <SectionHeading eyebrow={t("faq.eyebrow")} title={t("faq.title")} />
        </div>
        <div className="mt-10 flex flex-col divide-y divide-sand/70 border-y border-sand/70">
          {faq.map((item) => (
            <details key={item.question.en} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-body text-base font-semibold text-espresso focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee">
                {item.question[lang]}
                <span className="shrink-0 font-body text-xl text-coffee group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 font-body text-sm text-coffee">{item.answer[lang]}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
