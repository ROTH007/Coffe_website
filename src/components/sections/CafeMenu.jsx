import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { cafe } from "../../data/cafe";
import { useLanguage } from "../../i18n/LanguageContext";

export default function CafeMenu() {
  const { t } = useLanguage();

  return (
    <section className="bg-beige py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow={t("ourCafe.menu.eyebrow")} title={t("ourCafe.menu.title")} align="center" />
        <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {cafe.menu.map((section) => (
            <div key={section.category} className="flex flex-col gap-5">
              <h3 className="border-b border-sand pb-3 font-display text-xl text-espresso">
                {section.category}
              </h3>
              <ul className="flex flex-col gap-4">
                {section.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-body text-sm font-semibold text-espresso">{item.name}</p>
                      <p className="font-body text-xs text-coffee">{item.description}</p>
                    </div>
                    <span className="shrink-0 font-body text-sm text-coffee">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
