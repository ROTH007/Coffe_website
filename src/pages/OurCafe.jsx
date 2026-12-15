import SEO from "../components/SEO";
import PageHero from "../components/sections/PageHero";
import CafeGallery from "../components/sections/CafeGallery";
import CafeMenu from "../components/sections/CafeMenu";
import CafeVisit from "../components/sections/CafeVisit";
import { cafe } from "../data/cafe";
import { useLanguage } from "../i18n/LanguageContext";
import { pageSeo } from "../data/seo";
import { getLocalBusinessSchema } from "../data/structuredData";
import { images } from "../data/images";

export default function OurCafe() {
  const { t, lang } = useLanguage();
  const seo = pageSeo.ourCafe[lang];

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={pageSeo.ourCafe.path}
        structuredData={[getLocalBusinessSchema()]}
      />
      <PageHero
        eyebrow={t("ourCafe.hero.eyebrow")}
        title={t("ourCafe.hero.title")}
        description={cafe.intro}
        image={{ src: images.cafeWindowSeating.src, alt: images.cafeWindowSeating.alt[lang] }}
      />
      <CafeGallery />
      <CafeMenu />
      <CafeVisit />
    </>
  );
}
