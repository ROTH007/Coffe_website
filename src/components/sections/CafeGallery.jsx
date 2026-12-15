import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import PlaceholderImage from "../ui/PlaceholderImage";
import { cafe } from "../../data/cafe";
import { useLanguage } from "../../i18n/LanguageContext";

export default function CafeGallery() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20 lg:py-28">
      <Container>
        <SectionHeading eyebrow={t("ourCafe.gallery.eyebrow")} title={t("ourCafe.gallery.title")} align="center" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {cafe.gallery.map((photo) => (
            <PlaceholderImage key={photo.src} src={photo.src} alt={photo.alt[lang]} ratio="aspect-[4/3]" />
          ))}
        </div>
      </Container>
    </section>
  );
}
