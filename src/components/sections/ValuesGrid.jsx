import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { story } from "../../data/story";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ValuesGrid() {
  const { t } = useLanguage();

  return (
    <section className="bg-beige py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow={t("ourStory.values.eyebrow")} title={t("ourStory.values.title")} align="center" />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {story.values.map((value) => (
            <div key={value.title} className="flex flex-col items-center gap-2 text-center">
              <h3 className="font-display text-xl text-espresso">{value.title}</h3>
              <p className="font-body text-sm text-coffee">{value.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
