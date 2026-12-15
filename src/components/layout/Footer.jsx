import { Link } from "react-router-dom";
import { Link2 } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import Container from "../ui/Container";
import { contact } from "../../data/contact";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-sand/70 bg-espresso text-beige">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="font-display text-xl text-white">KAMPOT BREW</span>
          <p className="font-body text-sm text-sand">{t("footer.tagline")}</p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-sand">
            {t("footer.explore")}
          </h3>
          <Link to="/our-cafe" className="font-body text-sm text-beige/90 hover:text-white">
            {t("nav.ourCafe")}
          </Link>
          <Link to="/our-coffee" className="font-body text-sm text-beige/90 hover:text-white">
            {t("nav.ourCoffee")}
          </Link>
          <Link to="/our-story" className="font-body text-sm text-beige/90 hover:text-white">
            {t("nav.ourStory")}
          </Link>
          <Link to="/journal" className="font-body text-sm text-beige/90 hover:text-white">
            {t("nav.journal")}
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-sand">
            {t("footer.visit")}
          </h3>
          <address className="flex flex-col gap-1 font-body text-sm not-italic text-beige/90">
            <span>{contact.address}</span>
            <span>{contact.openingHours}</span>
            {contact.phone.startsWith("[") ? (
              <span>{contact.phone}</span>
            ) : (
              <a href={`tel:${contact.phone}`} className="hover:text-white">
                {contact.phone}
              </a>
            )}
            {contact.email.startsWith("[") ? (
              <span>{contact.email}</span>
            ) : (
              <a href={`mailto:${contact.email}`} className="hover:text-white">
                {contact.email}
              </a>
            )}
          </address>
          <Link to="/contact" className="font-body text-sm text-beige/90 hover:text-white">
            {t("footer.getInTouch")}
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-sand">
            {t("footer.follow")}
          </h3>
          <div className="flex flex-col gap-2">
            {["instagram", "facebook"].map((key) => {
              const social = contact.socialLinks[key];
              const label = key === "instagram" ? "Instagram" : "Facebook";
              return (
                <a
                  key={key}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  title={social.isPlaceholder ? t("common.placeholderTag") : label}
                  className="flex items-center gap-1.5 text-beige/90 hover:text-white"
                >
                  <Link2 className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span className="font-body text-sm">
                    {label}
                    {social.isPlaceholder && (
                      <span className="ml-1.5 text-xs text-sand">({t("common.placeholderTag")})</span>
                    )}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </Container>

      <div className="border-t border-beige/10 py-6">
        <Container>
          <p className="font-body text-xs text-sand">
            {t("footer.brandNote", { year: new Date().getFullYear() })}
          </p>
        </Container>
      </div>
    </footer>
  );
}
