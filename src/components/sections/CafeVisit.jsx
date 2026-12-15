import { MapPin, Clock, Navigation } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import PlaceholderImage from "../ui/PlaceholderImage";
import { cafe } from "../../data/cafe";
import { useLanguage } from "../../i18n/LanguageContext";
import { images } from "../../data/images";

export default function CafeVisit() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20 lg:py-28">
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow={t("ourCafe.visit.eyebrow")} title={t("ourCafe.visit.title")} />
          <ul className="flex flex-col gap-5">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-muted" strokeWidth={1.5} />
              <span className="font-body text-sm text-coffee">{cafe.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-muted" strokeWidth={1.5} />
              <span className="font-body text-sm text-coffee">{cafe.openingHours}</span>
            </li>
            <li className="flex items-start gap-3">
              <Navigation className="mt-0.5 h-5 w-5 shrink-0 text-muted" strokeWidth={1.5} />
              <span className="font-body text-sm text-coffee">{cafe.directions}</span>
            </li>
          </ul>
          <div>
            <Button to="/contact">{t("ourCafe.visit.cta")}</Button>
          </div>
        </div>

        <PlaceholderImage
          src={images.pourOverCloseup.src}
          alt={
            lang === "km"
              ? "រូបភាពកាហ្វេតុបតែង — ផែនទីទីតាំងពិតប្រាកដនឹងត្រូវបន្ថែមនៅពេលមានអាសយដ្ឋានពិតប្រាកដ"
              : "Decorative coffee photo — a real interactive map will be added once the café's real address is confirmed"
          }
          ratio="aspect-[4/3]"
        />
      </Container>
    </section>
  );
}
