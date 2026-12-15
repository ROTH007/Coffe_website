import SEO from "../components/SEO";
import Hero from "../components/sections/Hero";
import FeaturedCoffee from "../components/sections/FeaturedCoffee";
import CafeIntro from "../components/sections/CafeIntro";
import BrandStory from "../components/sections/BrandStory";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import Testimonials from "../components/sections/Testimonials";
import JournalPreview from "../components/sections/JournalPreview";
import Newsletter from "../components/sections/Newsletter";
import { useLanguage } from "../i18n/LanguageContext";
import { pageSeo } from "../data/seo";
import { getLocalBusinessSchema } from "../data/structuredData";

export default function Home() {
  const { lang } = useLanguage();
  const seo = pageSeo.home[lang];

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        path={pageSeo.home.path}
        structuredData={[getLocalBusinessSchema()]}
      />
      <Hero />
      <FeaturedCoffee />
      <CafeIntro />
      <BrandStory />
      <FeaturedProducts />
      <Testimonials />
      <JournalPreview />
      <Newsletter />
    </>
  );
}
