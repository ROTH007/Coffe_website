import { Coffee } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

export default function BrewGuide({ recommendations }) {
  const { t } = useLanguage();
  if (!recommendations?.length) return null;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-display text-xl text-espresso">{t("productDetails.brewGuideTitle")}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {recommendations.map((rec) => (
          <div key={rec.method} className="flex flex-col gap-2 border border-sand/70 p-5">
            <div className="flex items-center gap-2">
              <Coffee className="h-4 w-4 text-muted" strokeWidth={1.5} />
              <h3 className="font-body text-sm font-semibold text-espresso">{rec.method}</h3>
            </div>
            <p className="font-body text-xs text-coffee">
              {t("productDetails.ratioLabel")}: {rec.ratio}
            </p>
            <p className="font-body text-xs text-coffee">{rec.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
