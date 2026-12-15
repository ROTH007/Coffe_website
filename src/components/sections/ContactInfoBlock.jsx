import { MapPin, Clock, Mail, Phone, Link2 } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { contact } from "../../data/contact";

const rows = [
  { Icon: MapPin, value: contact.address },
  { Icon: Clock, value: contact.openingHours },
  { Icon: Mail, value: contact.email },
  { Icon: Phone, value: contact.phone },
];

export default function ContactInfoBlock() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-4">
        {rows.map(({ Icon, value }) => (
          <li key={value} className="flex items-start gap-3">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-muted" strokeWidth={1.5} />
            <span className="font-body text-sm text-coffee">{value}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2 border-t border-sand/70 pt-5">
        <h3 className="font-body text-xs font-semibold uppercase tracking-wide text-coffee">
          {t("footer.follow")}
        </h3>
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
              className="flex items-center gap-1.5 text-sm text-coffee hover:text-espresso"
            >
              <Link2 className="h-4 w-4 text-muted" strokeWidth={1.5} />
              {label}
              {social.isPlaceholder && (
                <span className="text-xs text-coffee">({t("common.placeholderTag")})</span>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
